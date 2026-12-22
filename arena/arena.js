(()=>{var Nm=Object.defineProperty;var Mf=(r,t)=>{for(var e in t)Nm(r,e,{get:t[e],enumerable:!0})};/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var km=0,bf=1,Fm=2;var Bd=0,Hd=1,Lh=2,ci=3,_n=0,Ke=1,le=2,Xn=0,Bs=1,Ze=2,wf=3,Sf=4,$r=5,hi=100,Om=101,zm=102,Bm=103,Hm=104,Vm=200,jr=201,Gm=202,Wm=203,wl=204,hs=205,qm=206,Xm=207,Ym=208,Km=209,Zm=210,$m=211,jm=212,Jm=213,Qm=214,Sl=0,Tl=1,El=2,Ws=3,Al=4,Rl=5,Cl=6,Il=7,Vd=0,t0=1,e0=2,Yn=0,n0=1,i0=2,s0=3,r0=4,o0=5,a0=6,c0=7,Tf="attached",l0="detached",Gd=300,qs=301,Xs=302,Pl=303,Ll=304,Pa=306,hn=1e3,fi=1001,Or=1002,ke=1003,Dh=1004;var Os=1005;var we=1006,Ur=1007;var ln=1008;var Mn=1009,Wd=1010,qd=1011,zr=1012,Uh=1013,mi=1014,zn=1015,Tn=1016,Nh=1017,kh=1018,Ys=1020,Xd=35902,Yd=1021,Kd=1022,sn=1023,Zd=1024,$d=1025,Hs=1026,Ks=1027,ar=1028,Fh=1029,La=1030,Oh=1031;var zh=1033,Qo=33776,ta=33777,ea=33778,na=33779,Dl=35840,Ul=35841,Nl=35842,kl=35843,Fl=36196,Ol=37492,zl=37496,Bl=37808,Hl=37809,Vl=37810,Gl=37811,Wl=37812,ql=37813,Xl=37814,Yl=37815,Kl=37816,Zl=37817,$l=37818,jl=37819,Jl=37820,Ql=37821,ia=36492,th=36494,eh=36495,jd=36283,nh=36284,ih=36285,sh=36286;var Zs=2300,$s=2301,qc=2302,Ef=2400,Af=2401,Rf=2402,h0=2500;var Jd=0,Da=1,Jr=2,u0=3200,Bh=3201;var Qd=0,f0=1,Ni="",Ie="srgb",ze="srgb-linear",Ua="linear",ce="srgb";var ws=7680;var Cf=519,d0=512,p0=513,m0=514,tp=515,g0=516,v0=517,x0=518,y0=519,rh=35044,Be=35048;var If="300 es",di=2e3,sa=2001,Fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},Xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pf=1234567,Nr=Math.PI/180,js=180/Math.PI;function Bn(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xe[r&255]+Xe[r>>8&255]+Xe[r>>16&255]+Xe[r>>24&255]+"-"+Xe[t&255]+Xe[t>>8&255]+"-"+Xe[t>>16&15|64]+Xe[t>>24&255]+"-"+Xe[e&63|128]+Xe[e>>8&255]+"-"+Xe[e>>16&255]+Xe[e>>24&255]+Xe[n&255]+Xe[n>>8&255]+Xe[n>>16&255]+Xe[n>>24&255]).toLowerCase()}function Ve(r,t,e){return Math.max(t,Math.min(e,r))}function Hh(r,t){return(r%t+t)%t}function _0(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function M0(r,t,e){return r!==t?(e-r)/(t-r):0}function kr(r,t,e){return(1-e)*r+e*t}function b0(r,t,e,n){return kr(r,t,1-Math.exp(-e*n))}function w0(r,t=1){return t-Math.abs(Hh(r,t*2)-t)}function S0(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function T0(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function E0(r,t){return r+Math.floor(Math.random()*(t-r+1))}function A0(r,t){return r+Math.random()*(t-r)}function R0(r){return r*(.5-Math.random())}function C0(r){r!==void 0&&(Pf=r);let t=Pf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function I0(r){return r*Nr}function P0(r){return r*js}function L0(r){return(r&r-1)===0&&r!==0}function D0(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function U0(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function N0(r,t,e,n,i){let s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+n)/2),h=o((t+n)/2),f=s((t-n)/2),d=o((t-n)/2),u=s((n-t)/2),m=o((n-t)/2);switch(i){case"XYX":r.set(a*h,c*f,c*d,a*l);break;case"YZY":r.set(c*d,a*h,c*f,a*l);break;case"ZXZ":r.set(c*f,c*d,a*h,a*l);break;case"XZX":r.set(a*h,c*m,c*u,a*l);break;case"YXY":r.set(c*u,a*h,c*m,a*l);break;case"ZYZ":r.set(c*m,c*u,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function On(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ae(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var ep={DEG2RAD:Nr,RAD2DEG:js,generateUUID:Bn,clamp:Ve,euclideanModulo:Hh,mapLinear:_0,inverseLerp:M0,lerp:kr,damp:b0,pingpong:w0,smoothstep:S0,smootherstep:T0,randInt:E0,randFloat:A0,randFloatSpread:R0,seededRandom:C0,degToRad:I0,radToDeg:P0,isPowerOfTwo:L0,ceilPowerOfTwo:D0,floorPowerOfTwo:U0,setQuaternionFromProperEuler:N0,normalize:ae,denormalize:On},At=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gt=class r{constructor(t,e,n,i,s,o,a,c,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,c,l)}set(t,e,n,i,s,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],d=n[2],u=n[5],m=n[8],v=i[0],g=i[3],p=i[6],y=i[1],_=i[4],x=i[7],P=i[2],T=i[5],E=i[8];return s[0]=o*v+a*y+c*P,s[3]=o*g+a*_+c*T,s[6]=o*p+a*x+c*E,s[1]=l*v+h*y+f*P,s[4]=l*g+h*_+f*T,s[7]=l*p+h*x+f*E,s[2]=d*v+u*y+m*P,s[5]=d*g+u*_+m*T,s[8]=d*p+u*x+m*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*s*h+n*a*c+i*s*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,d=a*c-h*s,u=l*s-o*c,m=e*f+n*d+i*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=f*v,t[1]=(i*l-h*n)*v,t[2]=(a*n-i*o)*v,t[3]=d*v,t[4]=(h*e-i*c)*v,t[5]=(i*s-a*e)*v,t[6]=u*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*s)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Xc.makeScale(t,e)),this}rotate(t){return this.premultiply(Xc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Xc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Xc=new Gt;function np(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Br(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function k0(){let r=Br("canvas");return r.style.display="block",r}var Lf={};function Lr(r){r in Lf||(Lf[r]=!0,console.warn(r))}function F0(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function O0(r){let t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function z0(r){let t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Kt={enabled:!0,workingColorSpace:ze,spaces:{},convert:function(r,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ce&&(r.r=pi(r.r),r.g=pi(r.g),r.b=pi(r.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ce&&(r.r=Vs(r.r),r.g=Vs(r.g),r.b=Vs(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ni?Ua:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,e){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function pi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Vs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Df=[.64,.33,.3,.6,.15,.06],Uf=[.2126,.7152,.0722],Nf=[.3127,.329],kf=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ff=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Kt.define({[ze]:{primaries:Df,whitePoint:Nf,transfer:Ua,toXYZ:kf,fromXYZ:Ff,luminanceCoefficients:Uf,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:Df,whitePoint:Nf,transfer:ce,toXYZ:kf,fromXYZ:Ff,luminanceCoefficients:Uf,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}});var Ss,oh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ss===void 0&&(Ss=Br("canvas")),Ss.width=t.width,Ss.height=t.height;let n=Ss.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ss}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Br("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=pi(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(pi(e[n]/255)*255):e[n]=pi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},B0=0,ra=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=Bn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Yc(i[o].image)):s.push(Yc(i[o]))}else s=Yc(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function Yc(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?oh.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var H0=0,Fe=class r extends Fi{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=fi,i=fi,s=we,o=ln,a=sn,c=Mn,l=r.DEFAULT_ANISOTROPY,h=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=Bn(),this.name="",this.source=new ra(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case hn:t.x=t.x-Math.floor(t.x);break;case fi:t.x=t.x<0?0:1;break;case Or:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case hn:t.y=t.y-Math.floor(t.y);break;case fi:t.y=t.y<0?0:1;break;case Or:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Fe.DEFAULT_IMAGE=null;Fe.DEFAULT_MAPPING=Gd;Fe.DEFAULT_ANISOTROPY=1;var Jt=class r{constructor(t=0,e=0,n=0,i=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,c=t.elements,l=c[0],h=c[4],f=c[8],d=c[1],u=c[5],m=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,x=(u+1)/2,P=(p+1)/2,T=(h+d)/4,E=(f+v)/4,R=(m+g)/4;return _>x&&_>P?_<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(_),i=T/n,s=E/n):x>P?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=T/i,s=R/i):P<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(P),n=E/s,i=R/s),this.set(n,i,s,e),this}let y=Math.sqrt((g-m)*(g-m)+(f-v)*(f-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(f-v)/y,this.z=(d-h)/y,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ah=class extends Fi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Jt(0,0,t,e),this.scissorTest=!1,this.viewport=new Jt(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:we,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Fe(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ra(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends ah{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},oa=class extends Fe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ke,this.minFilter=ke,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Hr=class extends Fe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ke,this.minFilter=ke,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $e=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],f=n[i+3],d=s[o+0],u=s[o+1],m=s[o+2],v=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=u,t[e+2]=m,t[e+3]=v;return}if(f!==v||c!==d||l!==u||h!==m){let g=1-a,p=c*d+l*u+h*m+f*v,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let P=Math.sqrt(_),T=Math.atan2(P,p*y);g=Math.sin(g*T)/P,a=Math.sin(a*T)/P}let x=a*y;if(c=c*g+d*x,l=l*g+u*x,h=h*g+m*x,f=f*g+v*x,g===1-a){let P=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=P,l*=P,h*=P,f*=P}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],f=s[o],d=s[o+1],u=s[o+2],m=s[o+3];return t[e]=a*m+h*f+c*u-l*d,t[e+1]=c*m+h*d+l*f-a*u,t[e+2]=l*m+h*u+a*d-c*f,t[e+3]=h*m-a*f-c*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),f=a(s/2),d=c(n/2),u=c(i/2),m=c(s/2);switch(o){case"XYZ":this._x=d*h*f+l*u*m,this._y=l*u*f-d*h*m,this._z=l*h*m+d*u*f,this._w=l*h*f-d*u*m;break;case"YXZ":this._x=d*h*f+l*u*m,this._y=l*u*f-d*h*m,this._z=l*h*m-d*u*f,this._w=l*h*f+d*u*m;break;case"ZXY":this._x=d*h*f-l*u*m,this._y=l*u*f+d*h*m,this._z=l*h*m+d*u*f,this._w=l*h*f-d*u*m;break;case"ZYX":this._x=d*h*f-l*u*m,this._y=l*u*f+d*h*m,this._z=l*h*m-d*u*f,this._w=l*h*f+d*u*m;break;case"YZX":this._x=d*h*f+l*u*m,this._y=l*u*f+d*h*m,this._z=l*h*m-d*u*f,this._w=l*h*f-d*u*m;break;case"XZY":this._x=d*h*f-l*u*m,this._y=l*u*f-d*h*m,this._z=l*h*m+d*u*f,this._w=l*h*f+d*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],d=n+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-c)*u,this._y=(s-l)*u,this._z=(o-i)*u}else if(n>a&&n>f){let u=2*Math.sqrt(1+n-a-f);this._w=(h-c)/u,this._x=.25*u,this._y=(i+o)/u,this._z=(s+l)/u}else if(a>f){let u=2*Math.sqrt(1+a-n-f);this._w=(s-l)/u,this._x=(i+o)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+f-n-a);this._w=(o-i)/u,this._x=(s+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ve(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-s*c,this._y=i*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let u=1-e;return this._w=u*o+e*this._w,this._x=u*n+e*this._x,this._y=u*i+e*this._y,this._z=u*s+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=i*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Of.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Of.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-s*i),f=2*(s*n-o*e);return this.x=e+c*l+o*f-a*h,this.y=n+c*h+a*l-s*f,this.z=i+c*f+s*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-s*a,this.y=s*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Kc.copy(this).projectOnVector(t),this.sub(Kc)}reflect(t){return this.sub(Kc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kc=new I,Of=new $e,bn=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Nn):Nn.fromBufferAttribute(s,o),Nn.applyMatrix4(t.matrixWorld),this.expandByPoint(Nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Eo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Eo.copy(n.boundingBox)),Eo.applyMatrix4(t.matrixWorld),this.union(Eo)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Nn),Nn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Sr),Ao.subVectors(this.max,Sr),Ts.subVectors(t.a,Sr),Es.subVectors(t.b,Sr),As.subVectors(t.c,Sr),Ci.subVectors(Es,Ts),Ii.subVectors(As,Es),es.subVectors(Ts,As);let e=[0,-Ci.z,Ci.y,0,-Ii.z,Ii.y,0,-es.z,es.y,Ci.z,0,-Ci.x,Ii.z,0,-Ii.x,es.z,0,-es.x,-Ci.y,Ci.x,0,-Ii.y,Ii.x,0,-es.y,es.x,0];return!Zc(e,Ts,Es,As,Ao)||(e=[1,0,0,0,1,0,0,0,1],!Zc(e,Ts,Es,As,Ao))?!1:(Ro.crossVectors(Ci,Ii),e=[Ro.x,Ro.y,Ro.z],Zc(e,Ts,Es,As,Ao))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ni=[new I,new I,new I,new I,new I,new I,new I,new I],Nn=new I,Eo=new bn,Ts=new I,Es=new I,As=new I,Ci=new I,Ii=new I,es=new I,Sr=new I,Ao=new I,Ro=new I,ns=new I;function Zc(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){ns.fromArray(r,s);let a=i.x*Math.abs(ns.x)+i.y*Math.abs(ns.y)+i.z*Math.abs(ns.z),c=t.dot(ns),l=e.dot(ns),h=n.dot(ns);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var V0=new bn,Tr=new I,$c=new I,fn=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):V0.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Tr.subVectors(t,this.center);let e=Tr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Tr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($c.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Tr.copy(t.center).add($c)),this.expandByPoint(Tr.copy(t.center).sub($c))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ii=new I,jc=new I,Co=new I,Pi=new I,Jc=new I,Io=new I,Qc=new I,Js=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ii.copy(this.origin).addScaledVector(this.direction,e),ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){jc.copy(t).add(e).multiplyScalar(.5),Co.copy(e).sub(t).normalize(),Pi.copy(this.origin).sub(jc);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Co),a=Pi.dot(this.direction),c=-Pi.dot(Co),l=Pi.lengthSq(),h=Math.abs(1-o*o),f,d,u,m;if(h>0)if(f=o*c-a,d=o*a-c,m=s*h,f>=0)if(d>=-m)if(d<=m){let v=1/h;f*=v,d*=v,u=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=s,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d=-s,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d<=-m?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-c),s),u=-f*f+d*(d+2*c)+l):d<=m?(f=0,d=Math.min(Math.max(-s,-c),s),u=d*(d+2*c)+l):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-c),s),u=-f*f+d*(d+2*c)+l);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(jc).addScaledVector(Co,d),u}intersectSphere(t,e){ii.subVectors(t.center,this.origin);let n=ii.dot(this.direction),i=ii.dot(ii)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),f>=0?(a=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ii)!==null}intersectTriangle(t,e,n,i,s){Jc.subVectors(e,t),Io.subVectors(n,t),Qc.crossVectors(Jc,Io);let o=this.direction.dot(Qc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Pi.subVectors(this.origin,t);let c=a*this.direction.dot(Io.crossVectors(Pi,Io));if(c<0)return null;let l=a*this.direction.dot(Jc.cross(Pi));if(l<0||c+l>o)return null;let h=-a*Pi.dot(Qc);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Rt=class r{constructor(t,e,n,i,s,o,a,c,l,h,f,d,u,m,v,g){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,c,l,h,f,d,u,m,v,g)}set(t,e,n,i,s,o,a,c,l,h,f,d,u,m,v,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=d,p[3]=u,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Rs.setFromMatrixColumn(t,0).length(),s=1/Rs.setFromMatrixColumn(t,1).length(),o=1/Rs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let d=o*h,u=o*f,m=a*h,v=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=u+m*l,e[5]=d-v*l,e[9]=-a*c,e[2]=v-d*l,e[6]=m+u*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,u=c*f,m=l*h,v=l*f;e[0]=d+v*a,e[4]=m*a-u,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-m,e[6]=v+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,u=c*f,m=l*h,v=l*f;e[0]=d-v*a,e[4]=-o*f,e[8]=m+u*a,e[1]=u+m*a,e[5]=o*h,e[9]=v-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,u=o*f,m=a*h,v=a*f;e[0]=c*h,e[4]=m*l-u,e[8]=d*l+v,e[1]=c*f,e[5]=v*l+d,e[9]=u*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,u=o*l,m=a*c,v=a*l;e[0]=c*h,e[4]=v-d*f,e[8]=m*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*f+m,e[10]=d-v*f}else if(t.order==="XZY"){let d=o*c,u=o*l,m=a*c,v=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=d*f+v,e[5]=o*h,e[9]=u*f-m,e[2]=m*f-u,e[6]=a*h,e[10]=v*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(G0,t,W0)}lookAt(t,e,n){let i=this.elements;return an.subVectors(t,e),an.lengthSq()===0&&(an.z=1),an.normalize(),Li.crossVectors(n,an),Li.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),Li.crossVectors(n,an)),Li.normalize(),Po.crossVectors(an,Li),i[0]=Li.x,i[4]=Po.x,i[8]=an.x,i[1]=Li.y,i[5]=Po.y,i[9]=an.y,i[2]=Li.z,i[6]=Po.z,i[10]=an.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],d=n[9],u=n[13],m=n[2],v=n[6],g=n[10],p=n[14],y=n[3],_=n[7],x=n[11],P=n[15],T=i[0],E=i[4],R=i[8],w=i[12],M=i[1],L=i[5],F=i[9],O=i[13],G=i[2],K=i[6],X=i[10],Q=i[14],W=i[3],ot=i[7],dt=i[11],wt=i[15];return s[0]=o*T+a*M+c*G+l*W,s[4]=o*E+a*L+c*K+l*ot,s[8]=o*R+a*F+c*X+l*dt,s[12]=o*w+a*O+c*Q+l*wt,s[1]=h*T+f*M+d*G+u*W,s[5]=h*E+f*L+d*K+u*ot,s[9]=h*R+f*F+d*X+u*dt,s[13]=h*w+f*O+d*Q+u*wt,s[2]=m*T+v*M+g*G+p*W,s[6]=m*E+v*L+g*K+p*ot,s[10]=m*R+v*F+g*X+p*dt,s[14]=m*w+v*O+g*Q+p*wt,s[3]=y*T+_*M+x*G+P*W,s[7]=y*E+_*L+x*K+P*ot,s[11]=y*R+_*F+x*X+P*dt,s[15]=y*w+_*O+x*Q+P*wt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],d=t[10],u=t[14],m=t[3],v=t[7],g=t[11],p=t[15];return m*(+s*c*f-i*l*f-s*a*d+n*l*d+i*a*u-n*c*u)+v*(+e*c*u-e*l*d+s*o*d-i*o*u+i*l*h-s*c*h)+g*(+e*l*f-e*a*u-s*o*f+n*o*u+s*a*h-n*l*h)+p*(-i*a*h-e*c*f+e*a*d+i*o*f-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],d=t[10],u=t[11],m=t[12],v=t[13],g=t[14],p=t[15],y=f*g*l-v*d*l+v*c*u-a*g*u-f*c*p+a*d*p,_=m*d*l-h*g*l-m*c*u+o*g*u+h*c*p-o*d*p,x=h*v*l-m*f*l+m*a*u-o*v*u-h*a*p+o*f*p,P=m*f*c-h*v*c-m*a*d+o*v*d+h*a*g-o*f*g,T=e*y+n*_+i*x+s*P;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/T;return t[0]=y*E,t[1]=(v*d*s-f*g*s-v*i*u+n*g*u+f*i*p-n*d*p)*E,t[2]=(a*g*s-v*c*s+v*i*l-n*g*l-a*i*p+n*c*p)*E,t[3]=(f*c*s-a*d*s-f*i*l+n*d*l+a*i*u-n*c*u)*E,t[4]=_*E,t[5]=(h*g*s-m*d*s+m*i*u-e*g*u-h*i*p+e*d*p)*E,t[6]=(m*c*s-o*g*s-m*i*l+e*g*l+o*i*p-e*c*p)*E,t[7]=(o*d*s-h*c*s+h*i*l-e*d*l-o*i*u+e*c*u)*E,t[8]=x*E,t[9]=(m*f*s-h*v*s-m*n*u+e*v*u+h*n*p-e*f*p)*E,t[10]=(o*v*s-m*a*s+m*n*l-e*v*l-o*n*p+e*a*p)*E,t[11]=(h*a*s-o*f*s-h*n*l+e*f*l+o*n*u-e*a*u)*E,t[12]=P*E,t[13]=(h*v*i-m*f*i+m*n*d-e*v*d-h*n*g+e*f*g)*E,t[14]=(m*a*i-o*v*i-m*n*c+e*v*c+o*n*g-e*a*g)*E,t[15]=(o*f*i-h*a*i+h*n*c-e*f*c-o*n*d+e*a*d)*E,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,h=o+o,f=a+a,d=s*l,u=s*h,m=s*f,v=o*h,g=o*f,p=a*f,y=c*l,_=c*h,x=c*f,P=n.x,T=n.y,E=n.z;return i[0]=(1-(v+p))*P,i[1]=(u+x)*P,i[2]=(m-_)*P,i[3]=0,i[4]=(u-x)*T,i[5]=(1-(d+p))*T,i[6]=(g+y)*T,i[7]=0,i[8]=(m+_)*E,i[9]=(g-y)*E,i[10]=(1-(d+v))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=Rs.set(i[0],i[1],i[2]).length(),o=Rs.set(i[4],i[5],i[6]).length(),a=Rs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],kn.copy(this);let l=1/s,h=1/o,f=1/a;return kn.elements[0]*=l,kn.elements[1]*=l,kn.elements[2]*=l,kn.elements[4]*=h,kn.elements[5]*=h,kn.elements[6]*=h,kn.elements[8]*=f,kn.elements[9]*=f,kn.elements[10]*=f,e.setFromRotationMatrix(kn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=di){let c=this.elements,l=2*s/(e-t),h=2*s/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i),u,m;if(a===di)u=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===sa)u=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=di){let c=this.elements,l=1/(e-t),h=1/(n-i),f=1/(o-s),d=(e+t)*l,u=(n+i)*h,m,v;if(a===di)m=(o+s)*f,v=-2*f;else if(a===sa)m=s*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=v,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Rs=new I,kn=new Rt,G0=new I(0,0,0),W0=new I(1,1,1),Li=new I,Po=new I,an=new I,zf=new Rt,Bf=new $e,rn=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],f=i[2],d=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(Ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ve(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ve(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return zf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bf.setFromEuler(this),this.setFromQuaternion(Bf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rn.DEFAULT_ORDER="XYZ";var aa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},q0=0,Hf=new I,Cs=new $e,si=new Rt,Lo=new I,Er=new I,X0=new I,Y0=new $e,Vf=new I(1,0,0),Gf=new I(0,1,0),Wf=new I(0,0,1),qf={type:"added"},K0={type:"removed"},Is={type:"childadded",child:null},tl={type:"childremoved",child:null},xe=class r extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=Bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new I,e=new rn,n=new $e,i=new I(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Rt},normalMatrix:{value:new Gt}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new aa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.multiply(Cs),this}rotateOnWorldAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.premultiply(Cs),this}rotateX(t){return this.rotateOnAxis(Vf,t)}rotateY(t){return this.rotateOnAxis(Gf,t)}rotateZ(t){return this.rotateOnAxis(Wf,t)}translateOnAxis(t,e){return Hf.copy(t).applyQuaternion(this.quaternion),this.position.add(Hf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vf,t)}translateY(t){return this.translateOnAxis(Gf,t)}translateZ(t){return this.translateOnAxis(Wf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Lo.copy(t):Lo.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(Er,Lo,this.up):si.lookAt(Lo,Er,this.up),this.quaternion.setFromRotationMatrix(si),i&&(si.extractRotation(i.matrixWorld),Cs.setFromRotationMatrix(si),this.quaternion.premultiply(Cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qf),Is.child=t,this.dispatchEvent(Is),Is.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(K0),tl.child=t,this.dispatchEvent(tl),tl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),si.multiply(t.parent.matrixWorld)),t.applyMatrix4(si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qf),Is.child=t,this.dispatchEvent(Is),Is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,t,X0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,Y0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];s(t.shapes,f)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(s(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),u=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};xe.DEFAULT_UP=new I(0,1,0);xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fn=new I,ri=new I,el=new I,oi=new I,Ps=new I,Ls=new I,Xf=new I,nl=new I,il=new I,sl=new I,rl=new Jt,ol=new Jt,al=new Jt,cs=class r{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Fn.subVectors(t,e),i.cross(Fn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Fn.subVectors(i,e),ri.subVectors(n,e),el.subVectors(t,e);let o=Fn.dot(Fn),a=Fn.dot(ri),c=Fn.dot(el),l=ri.dot(ri),h=ri.dot(el),f=o*l-a*a;if(f===0)return s.set(0,0,0),null;let d=1/f,u=(l*c-a*h)*d,m=(o*h-a*c)*d;return s.set(1-u-m,m,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(t,e,n,i,s,o,a,c){return this.getBarycoord(t,e,n,i,oi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,oi.x),c.addScaledVector(o,oi.y),c.addScaledVector(a,oi.z),c)}static getInterpolatedAttribute(t,e,n,i,s,o){return rl.setScalar(0),ol.setScalar(0),al.setScalar(0),rl.fromBufferAttribute(t,e),ol.fromBufferAttribute(t,n),al.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(rl,s.x),o.addScaledVector(ol,s.y),o.addScaledVector(al,s.z),o}static isFrontFacing(t,e,n,i){return Fn.subVectors(n,e),ri.subVectors(t,e),Fn.cross(ri).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fn.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Fn.cross(ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;Ps.subVectors(i,n),Ls.subVectors(s,n),nl.subVectors(t,n);let c=Ps.dot(nl),l=Ls.dot(nl);if(c<=0&&l<=0)return e.copy(n);il.subVectors(t,i);let h=Ps.dot(il),f=Ls.dot(il);if(h>=0&&f<=h)return e.copy(i);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Ps,o);sl.subVectors(t,s);let u=Ps.dot(sl),m=Ls.dot(sl);if(m>=0&&u<=m)return e.copy(s);let v=u*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(Ls,a);let g=h*m-u*f;if(g<=0&&f-h>=0&&u-m>=0)return Xf.subVectors(s,i),a=(f-h)/(f-h+(u-m)),e.copy(i).addScaledVector(Xf,a);let p=1/(g+v+d);return o=v*p,a=d*p,e.copy(n).addScaledVector(Ps,o).addScaledVector(Ls,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ip={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},Do={h:0,s:0,l:0};function cl(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Kt.workingColorSpace){if(t=Hh(t,1),e=Ve(e,0,1),n=Ve(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=cl(o,s,t+1/3),this.g=cl(o,s,t),this.b=cl(o,s,t-1/3)}return Kt.toWorkingColorSpace(this,i),this}setStyle(t,e=Ie){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){let n=ip[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pi(t.r),this.g=pi(t.g),this.b=pi(t.b),this}copyLinearToSRGB(t){return this.r=Vs(t.r),this.g=Vs(t.g),this.b=Vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return Kt.fromWorkingColorSpace(Ye.copy(this),t),Math.round(Ve(Ye.r*255,0,255))*65536+Math.round(Ve(Ye.g*255,0,255))*256+Math.round(Ve(Ye.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.fromWorkingColorSpace(Ye.copy(this),e);let n=Ye.r,i=Ye.g,s=Ye.b,o=Math.max(n,i,s),a=Math.min(n,i,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(i-s)/f+(i<s?6:0);break;case i:c=(s-n)/f+2;break;case s:c=(n-i)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.fromWorkingColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=Ie){Kt.fromWorkingColorSpace(Ye.copy(this),t);let e=Ye.r,n=Ye.g,i=Ye.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Di),this.setHSL(Di.h+t,Di.s+e,Di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Di),t.getHSL(Do);let n=kr(Di.h,Do.h,e),i=kr(Di.s,Do.s,e),s=kr(Di.l,Do.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ye=new xt;xt.NAMES=ip;var Z0=0,dn=class extends Fi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=Bn(),this.name="",this.blending=Bs,this.side=_n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wl,this.blendDst=hs,this.blendEquation=hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ws,this.stencilZFail=ws,this.stencilZPass=ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Bs&&(n.blending=this.blending),this.side!==_n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==wl&&(n.blendSrc=this.blendSrc),this.blendDst!==hs&&(n.blendDst=this.blendDst),this.blendEquation!==hi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ws&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Cf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ws&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ws&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ws&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Oe=class extends dn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Vd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ui=$0();function $0(){let r=new ArrayBuffer(4),t=new Float32Array(r),e=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:o,offsetTable:a}}function j0(r){Math.abs(r)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),r=Ve(r,-65504,65504),ui.floatView[0]=r;let t=ui.uint32View[0],e=t>>23&511;return ui.baseTable[e]+((t&8388607)>>ui.shiftTable[e])}function J0(r){let t=r>>10;return ui.uint32View[0]=ui.mantissaTable[ui.offsetTable[t]+(r&1023)]+ui.exponentTable[t],ui.floatView[0]}var Vh={toHalfFloat:j0,fromHalfFloat:J0},Re=new I,Uo=new At,Ot=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=rh,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Uo.fromBufferAttribute(this,e),Uo.applyMatrix3(t),this.setXY(e,Uo.x,Uo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=On(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=On(e,this.array)),e}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=On(e,this.array)),e}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=On(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=On(e,this.array)),e}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),i=ae(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),i=ae(i,this.array),s=ae(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==rh&&(t.usage=this.usage),t}};var ca=class extends Ot{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var la=class extends Ot{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var _e=class extends Ot{constructor(t,e,n){super(new Float32Array(t),e,n)}},Q0=0,yn=new Rt,ll=new xe,Ds=new I,cn=new bn,Ar=new bn,Ne=new I,he=class r extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=Bn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(np(t)?la:ca)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Gt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return yn.makeRotationFromQuaternion(t),this.applyMatrix4(yn),this}rotateX(t){return yn.makeRotationX(t),this.applyMatrix4(yn),this}rotateY(t){return yn.makeRotationY(t),this.applyMatrix4(yn),this}rotateZ(t){return yn.makeRotationZ(t),this.applyMatrix4(yn),this}translate(t,e,n){return yn.makeTranslation(t,e,n),this.applyMatrix4(yn),this}scale(t,e,n){return yn.makeScale(t,e,n),this.applyMatrix4(yn),this}lookAt(t){return ll.lookAt(t),ll.updateMatrix(),this.applyMatrix4(ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _e(n,3))}else{for(let n=0,i=e.count;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];cn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ne.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Ne),Ne.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Ne)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(cn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Ar.setFromBufferAttribute(a),this.morphTargetsRelative?(Ne.addVectors(cn.min,Ar.min),cn.expandByPoint(Ne),Ne.addVectors(cn.max,Ar.max),cn.expandByPoint(Ne)):(cn.expandByPoint(Ar.min),cn.expandByPoint(Ar.max))}cn.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Ne.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ne));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ne.fromBufferAttribute(a,l),c&&(Ds.fromBufferAttribute(t,l),Ne.add(Ds)),i=Math.max(i,n.distanceToSquared(Ne))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ot(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new I,c[R]=new I;let l=new I,h=new I,f=new I,d=new At,u=new At,m=new At,v=new I,g=new I;function p(R,w,M){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,w),f.fromBufferAttribute(n,M),d.fromBufferAttribute(s,R),u.fromBufferAttribute(s,w),m.fromBufferAttribute(s,M),h.sub(l),f.sub(l),u.sub(d),m.sub(d);let L=1/(u.x*m.y-m.x*u.y);isFinite(L)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(f,-u.y).multiplyScalar(L),g.copy(f).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(L),a[R].add(v),a[w].add(v),a[M].add(v),c[R].add(g),c[w].add(g),c[M].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,w=y.length;R<w;++R){let M=y[R],L=M.start,F=M.count;for(let O=L,G=L+F;O<G;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let _=new I,x=new I,P=new I,T=new I;function E(R){P.fromBufferAttribute(i,R),T.copy(P);let w=a[R];_.copy(w),_.sub(P.multiplyScalar(P.dot(w))).normalize(),x.crossVectors(T,w);let L=x.dot(c[R])<0?-1:1;o.setXYZW(R,_.x,_.y,_.z,L)}for(let R=0,w=y.length;R<w;++R){let M=y[R],L=M.start,F=M.count;for(let O=L,G=L+F;O<G;O+=3)E(t.getX(O+0)),E(t.getX(O+1)),E(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ot(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new I,s=new I,o=new I,a=new I,c=new I,l=new I,h=new I,f=new I;if(t)for(let d=0,u=t.count;d<u;d+=3){let m=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,m),s.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),h.subVectors(o,s),f.subVectors(i,s),h.cross(f),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,s),f.subVectors(i,s),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ne.fromBufferAttribute(t,e),Ne.normalize(),t.setXYZ(e,Ne.x,Ne.y,Ne.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,d=new l.constructor(c.length*h),u=0,m=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?u=c[v]*a.data.stride+a.offset:u=c[v]*h;for(let p=0;p<h;p++)d[m++]=l[u++]}return new Ot(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,f=l.length;h<f;h++){let d=l[h],u=t(d,n);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let u=l[f];h.push(u.toJSON(t.data))}h.length>0&&(i[c]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let s=t.morphAttributes;for(let l in s){let h=[],f=s[l];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yf=new Rt,is=new Js,No=new fn,Kf=new I,ko=new I,Fo=new I,Oo=new I,hl=new I,zo=new I,Zf=new I,Bo=new I,Dt=class extends xe{constructor(t=new he,e=new Oe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){zo.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],f=s[c];h!==0&&(hl.fromBufferAttribute(f,t),o?zo.addScaledVector(hl,h):zo.addScaledVector(hl.sub(e),h))}e.add(zo)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(s),is.copy(t.ray).recast(t.near),!(No.containsPoint(is.origin)===!1&&(is.intersectSphere(No,Kf)===null||is.origin.distanceToSquared(Kf)>(t.far-t.near)**2))&&(Yf.copy(s).invert(),is.copy(t.ray).applyMatrix4(Yf),!(n.boundingBox!==null&&is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,is)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,d=s.groups,u=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=d.length;m<v;m++){let g=d[m],p=o[g.materialIndex],y=Math.max(g.start,u.start),_=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let x=y,P=_;x<P;x+=3){let T=a.getX(x),E=a.getX(x+1),R=a.getX(x+2);i=Ho(this,p,t,n,l,h,f,T,E,R),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,u.start),v=Math.min(a.count,u.start+u.count);for(let g=m,p=v;g<p;g+=3){let y=a.getX(g),_=a.getX(g+1),x=a.getX(g+2);i=Ho(this,o,t,n,l,h,f,y,_,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,v=d.length;m<v;m++){let g=d[m],p=o[g.materialIndex],y=Math.max(g.start,u.start),_=Math.min(c.count,Math.min(g.start+g.count,u.start+u.count));for(let x=y,P=_;x<P;x+=3){let T=x,E=x+1,R=x+2;i=Ho(this,p,t,n,l,h,f,T,E,R),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,u.start),v=Math.min(c.count,u.start+u.count);for(let g=m,p=v;g<p;g+=3){let y=g,_=g+1,x=g+2;i=Ho(this,o,t,n,l,h,f,y,_,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function tg(r,t,e,n,i,s,o,a){let c;if(t.side===Ke?c=n.intersectTriangle(o,s,i,!0,a):c=n.intersectTriangle(i,s,o,t.side===_n,a),c===null)return null;Bo.copy(a),Bo.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo(Bo);return l<e.near||l>e.far?null:{distance:l,point:Bo.clone(),object:r}}function Ho(r,t,e,n,i,s,o,a,c,l){r.getVertexPosition(a,ko),r.getVertexPosition(c,Fo),r.getVertexPosition(l,Oo);let h=tg(r,t,e,n,ko,Fo,Oo,Zf);if(h){let f=new I;cs.getBarycoord(Zf,ko,Fo,Oo,f),i&&(h.uv=cs.getInterpolatedAttribute(i,a,c,l,f,new At)),s&&(h.uv1=cs.getInterpolatedAttribute(s,a,c,l,f,new At)),o&&(h.normal=cs.getInterpolatedAttribute(o,a,c,l,f,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new I,materialIndex:0};cs.getNormal(ko,Fo,Oo,d.normal),h.face=d,h.barycoord=f}return h}var Qs=class r extends he{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],f=[],d=0,u=0;m("z","y","x",-1,-1,n,e,t,o,s,0),m("z","y","x",1,-1,n,e,-t,o,s,1),m("x","z","y",1,1,t,n,e,i,o,2),m("x","z","y",1,-1,t,n,-e,i,o,3),m("x","y","z",1,-1,t,e,n,i,s,4),m("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new _e(l,3)),this.setAttribute("normal",new _e(h,3)),this.setAttribute("uv",new _e(f,2));function m(v,g,p,y,_,x,P,T,E,R,w){let M=x/E,L=P/R,F=x/2,O=P/2,G=T/2,K=E+1,X=R+1,Q=0,W=0,ot=new I;for(let dt=0;dt<X;dt++){let wt=dt*L-O;for(let Bt=0;Bt<K;Bt++){let re=Bt*M-F;ot[v]=re*y,ot[g]=wt*_,ot[p]=G,l.push(ot.x,ot.y,ot.z),ot[v]=0,ot[g]=0,ot[p]=T>0?1:-1,h.push(ot.x,ot.y,ot.z),f.push(Bt/E),f.push(1-dt/R),Q+=1}}for(let dt=0;dt<R;dt++)for(let wt=0;wt<E;wt++){let Bt=d+wt+K*dt,re=d+wt+K*(dt+1),Y=d+(wt+1)+K*(dt+1),tt=d+(wt+1)+K*dt;c.push(Bt,re,tt),c.push(re,Y,tt),W+=6}a.addGroup(u,W,w),u+=W,d+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function tr(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Je(r){let t={};for(let e=0;e<r.length;e++){let n=tr(r[e]);for(let i in n)t[i]=n[i]}return t}function eg(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function sp(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var ng={clone:tr,merge:Je},ig=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ue=class extends dn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ig,this.fragmentShader=sg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=tr(t.uniforms),this.uniformsGroups=eg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ha=class extends xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=di}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ui=new I,$f=new At,jf=new At,Pe=class extends ha{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=js*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Nr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return js*2*Math.atan(Math.tan(Nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z)}getViewSize(t,e){return this.getViewBounds(t,$f,jf),e.subVectors(jf,$f)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Nr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Us=-90,Ns=1,ch=class extends xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Pe(Us,Ns,t,e);i.layers=this.layers,this.add(i);let s=new Pe(Us,Ns,t,e);s.layers=this.layers,this.add(s);let o=new Pe(Us,Ns,t,e);o.layers=this.layers,this.add(o);let a=new Pe(Us,Ns,t,e);a.layers=this.layers,this.add(a);let c=new Pe(Us,Ns,t,e);c.layers=this.layers,this.add(c);let l=new Pe(Us,Ns,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,c]=e;for(let l of e)this.remove(l);if(t===di)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===sa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ua=class extends Fe{constructor(t,e,n,i,s,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:qs,super(t,e,n,i,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},lh=class extends un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ua(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:we}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Qs(5,5,5),s=new ue({name:"CubemapFromEquirect",uniforms:tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:Xn});s.uniforms.tEquirect.value=e;let o=new Dt(i,s),a=e.minFilter;return e.minFilter===ln&&(e.minFilter=we),new ch(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}},ul=new I,rg=new I,og=new Gt,li=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=ul.subVectors(n,e).cross(rg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ul),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||og.getNormalMatrix(t),i=this.coplanarPoint(ul).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ss=new fn,Vo=new I,us=class{constructor(t=new li,e=new li,n=new li,i=new li,s=new li,o=new li){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=di){let n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],f=i[6],d=i[7],u=i[8],m=i[9],v=i[10],g=i[11],p=i[12],y=i[13],_=i[14],x=i[15];if(n[0].setComponents(c-s,d-l,g-u,x-p).normalize(),n[1].setComponents(c+s,d+l,g+u,x+p).normalize(),n[2].setComponents(c+o,d+h,g+m,x+y).normalize(),n[3].setComponents(c-o,d-h,g-m,x-y).normalize(),n[4].setComponents(c-a,d-f,g-v,x-_).normalize(),e===di)n[5].setComponents(c+a,d+f,g+v,x+_).normalize();else if(e===sa)n[5].setComponents(a,f,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(t){return ss.center.set(0,0,0),ss.radius=.7071067811865476,ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Vo.x=i.normal.x>0?t.max.x:t.min.x,Vo.y=i.normal.y>0?t.max.y:t.min.y,Vo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Vo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function rp(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function ag(r){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,f=l.byteLength,d=r.createBuffer();r.bindBuffer(c,d),r.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=r.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=r.HALF_FLOAT:u=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=r.SHORT;else if(l instanceof Uint32Array)u=r.UNSIGNED_INT;else if(l instanceof Int32Array)u=r.INT;else if(l instanceof Int8Array)u=r.BYTE;else if(l instanceof Uint8Array)u=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let h=c.array,f=c.updateRanges;if(r.bindBuffer(l,a),f.length===0)r.bufferSubData(l,0,h);else{f.sort((u,m)=>u.start-m.start);let d=0;for(let u=1;u<f.length;u++){let m=f[d],v=f[u];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,f[d]=v)}f.length=d+1;for(let u=0,m=f.length;u<m;u++){let v=f[u];r.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(r.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:s,update:o}}var pn=class r extends he{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,f=t/a,d=e/c,u=[],m=[],v=[],g=[];for(let p=0;p<h;p++){let y=p*d-o;for(let _=0;_<l;_++){let x=_*f-s;m.push(x,-y,0),v.push(0,0,1),g.push(_/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let _=y+l*p,x=y+l*(p+1),P=y+1+l*(p+1),T=y+1+l*p;u.push(_,x,T),u.push(x,P,T)}this.setIndex(u),this.setAttribute("position",new _e(m,3)),this.setAttribute("normal",new _e(v,3)),this.setAttribute("uv",new _e(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},cg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lg=`#ifdef USE_ALPHAHASH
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
#endif`,hg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ug=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pg=`#ifdef USE_AOMAP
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
#endif`,mg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gg=`#ifdef USE_BATCHING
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
#endif`,vg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_g=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mg=`#ifdef USE_IRIDESCENCE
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
#endif`,bg=`#ifdef USE_BUMPMAP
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
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ag=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Rg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Cg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ig=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Pg=`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Lg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Dg=`vec3 transformedNormal = objectNormal;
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
#endif`,Ug=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ng=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Og="gl_FragColor = linearToOutputTexel( gl_FragColor );",zg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bg=`#ifdef USE_ENVMAP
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
#endif`,Hg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Vg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wg=`#ifdef USE_ENVMAP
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
#endif`,qg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zg=`#ifdef USE_GRADIENTMAP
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
}`,$g=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qg=`uniform bool receiveShadow;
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
#endif`,tv=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,ev=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,iv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rv=`PhysicalMaterial material;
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
#endif`,ov=`struct PhysicalMaterial {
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
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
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
}`,av=`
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
#endif`,cv=`#if defined( RE_IndirectDiffuse )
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
#endif`,lv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,uv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vv=`#if defined( USE_POINTS_UV )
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
#endif`,xv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_v=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wv=`#ifdef USE_MORPHTARGETS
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
#endif`,Sv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ev=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Av=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Iv=`#ifdef USE_NORMALMAP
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
#endif`,Pv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Uv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ov=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xv=`float getShadowMask() {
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
}`,Yv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kv=`#ifdef USE_SKINNING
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
#endif`,Zv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$v=`#ifdef USE_SKINNING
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
#endif`,jv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ex=`#ifdef USE_TRANSMISSION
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
#endif`,nx=`#ifdef USE_TRANSMISSION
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
#endif`,ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ox=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ax=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cx=`uniform sampler2D t2D;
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
}`,lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dx=`#include <common>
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
}`,px=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,mx=`#define DISTANCE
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
}`,gx=`#define DISTANCE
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
}`,vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yx=`uniform float scale;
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
}`,_x=`uniform vec3 diffuse;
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
}`,Mx=`#include <common>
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
}`,bx=`uniform vec3 diffuse;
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
}`,wx=`#define LAMBERT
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
}`,Sx=`#define LAMBERT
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
}`,Tx=`#define MATCAP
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
}`,Ex=`#define MATCAP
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
}`,Ax=`#define NORMAL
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
}`,Rx=`#define NORMAL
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
}`,Cx=`#define PHONG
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
}`,Ix=`#define PHONG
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
}`,Px=`#define STANDARD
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
}`,Lx=`#define STANDARD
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
}`,Dx=`#define TOON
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
}`,Ux=`#define TOON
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
}`,Nx=`uniform float size;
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
}`,kx=`uniform vec3 diffuse;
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
}`,Fx=`#include <common>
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
}`,Ox=`uniform vec3 color;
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
}`,zx=`uniform float rotation;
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
}`,Bx=`uniform vec3 diffuse;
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
}`,Ft={alphahash_fragment:cg,alphahash_pars_fragment:lg,alphamap_fragment:hg,alphamap_pars_fragment:ug,alphatest_fragment:fg,alphatest_pars_fragment:dg,aomap_fragment:pg,aomap_pars_fragment:mg,batching_pars_vertex:gg,batching_vertex:vg,begin_vertex:xg,beginnormal_vertex:yg,bsdfs:_g,iridescence_fragment:Mg,bumpmap_pars_fragment:bg,clipping_planes_fragment:wg,clipping_planes_pars_fragment:Sg,clipping_planes_pars_vertex:Tg,clipping_planes_vertex:Eg,color_fragment:Ag,color_pars_fragment:Rg,color_pars_vertex:Cg,color_vertex:Ig,common:Pg,cube_uv_reflection_fragment:Lg,defaultnormal_vertex:Dg,displacementmap_pars_vertex:Ug,displacementmap_vertex:Ng,emissivemap_fragment:kg,emissivemap_pars_fragment:Fg,colorspace_fragment:Og,colorspace_pars_fragment:zg,envmap_fragment:Bg,envmap_common_pars_fragment:Hg,envmap_pars_fragment:Vg,envmap_pars_vertex:Gg,envmap_physical_pars_fragment:tv,envmap_vertex:Wg,fog_vertex:qg,fog_pars_vertex:Xg,fog_fragment:Yg,fog_pars_fragment:Kg,gradientmap_pars_fragment:Zg,lightmap_pars_fragment:$g,lights_lambert_fragment:jg,lights_lambert_pars_fragment:Jg,lights_pars_begin:Qg,lights_toon_fragment:ev,lights_toon_pars_fragment:nv,lights_phong_fragment:iv,lights_phong_pars_fragment:sv,lights_physical_fragment:rv,lights_physical_pars_fragment:ov,lights_fragment_begin:av,lights_fragment_maps:cv,lights_fragment_end:lv,logdepthbuf_fragment:hv,logdepthbuf_pars_fragment:uv,logdepthbuf_pars_vertex:fv,logdepthbuf_vertex:dv,map_fragment:pv,map_pars_fragment:mv,map_particle_fragment:gv,map_particle_pars_fragment:vv,metalnessmap_fragment:xv,metalnessmap_pars_fragment:yv,morphinstance_vertex:_v,morphcolor_vertex:Mv,morphnormal_vertex:bv,morphtarget_pars_vertex:wv,morphtarget_vertex:Sv,normal_fragment_begin:Tv,normal_fragment_maps:Ev,normal_pars_fragment:Av,normal_pars_vertex:Rv,normal_vertex:Cv,normalmap_pars_fragment:Iv,clearcoat_normal_fragment_begin:Pv,clearcoat_normal_fragment_maps:Lv,clearcoat_pars_fragment:Dv,iridescence_pars_fragment:Uv,opaque_fragment:Nv,packing:kv,premultiplied_alpha_fragment:Fv,project_vertex:Ov,dithering_fragment:zv,dithering_pars_fragment:Bv,roughnessmap_fragment:Hv,roughnessmap_pars_fragment:Vv,shadowmap_pars_fragment:Gv,shadowmap_pars_vertex:Wv,shadowmap_vertex:qv,shadowmask_pars_fragment:Xv,skinbase_vertex:Yv,skinning_pars_vertex:Kv,skinning_vertex:Zv,skinnormal_vertex:$v,specularmap_fragment:jv,specularmap_pars_fragment:Jv,tonemapping_fragment:Qv,tonemapping_pars_fragment:tx,transmission_fragment:ex,transmission_pars_fragment:nx,uv_pars_fragment:ix,uv_pars_vertex:sx,uv_vertex:rx,worldpos_vertex:ox,background_vert:ax,background_frag:cx,backgroundCube_vert:lx,backgroundCube_frag:hx,cube_vert:ux,cube_frag:fx,depth_vert:dx,depth_frag:px,distanceRGBA_vert:mx,distanceRGBA_frag:gx,equirect_vert:vx,equirect_frag:xx,linedashed_vert:yx,linedashed_frag:_x,meshbasic_vert:Mx,meshbasic_frag:bx,meshlambert_vert:wx,meshlambert_frag:Sx,meshmatcap_vert:Tx,meshmatcap_frag:Ex,meshnormal_vert:Ax,meshnormal_frag:Rx,meshphong_vert:Cx,meshphong_frag:Ix,meshphysical_vert:Px,meshphysical_frag:Lx,meshtoon_vert:Dx,meshtoon_frag:Ux,points_vert:Nx,points_frag:kx,shadow_vert:Fx,shadow_frag:Ox,sprite_vert:zx,sprite_frag:Bx},rt={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},qn={basic:{uniforms:Je([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.fog]),vertexShader:Ft.meshbasic_vert,fragmentShader:Ft.meshbasic_frag},lambert:{uniforms:Je([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new xt(0)}}]),vertexShader:Ft.meshlambert_vert,fragmentShader:Ft.meshlambert_frag},phong:{uniforms:Je([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30}}]),vertexShader:Ft.meshphong_vert,fragmentShader:Ft.meshphong_frag},standard:{uniforms:Je([rt.common,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.roughnessmap,rt.metalnessmap,rt.fog,rt.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag},toon:{uniforms:Je([rt.common,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.gradientmap,rt.fog,rt.lights,{emissive:{value:new xt(0)}}]),vertexShader:Ft.meshtoon_vert,fragmentShader:Ft.meshtoon_frag},matcap:{uniforms:Je([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,{matcap:{value:null}}]),vertexShader:Ft.meshmatcap_vert,fragmentShader:Ft.meshmatcap_frag},points:{uniforms:Je([rt.points,rt.fog]),vertexShader:Ft.points_vert,fragmentShader:Ft.points_frag},dashed:{uniforms:Je([rt.common,rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ft.linedashed_vert,fragmentShader:Ft.linedashed_frag},depth:{uniforms:Je([rt.common,rt.displacementmap]),vertexShader:Ft.depth_vert,fragmentShader:Ft.depth_frag},normal:{uniforms:Je([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,{opacity:{value:1}}]),vertexShader:Ft.meshnormal_vert,fragmentShader:Ft.meshnormal_frag},sprite:{uniforms:Je([rt.sprite,rt.fog]),vertexShader:Ft.sprite_vert,fragmentShader:Ft.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ft.background_vert,fragmentShader:Ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Ft.backgroundCube_vert,fragmentShader:Ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ft.cube_vert,fragmentShader:Ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ft.equirect_vert,fragmentShader:Ft.equirect_frag},distanceRGBA:{uniforms:Je([rt.common,rt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ft.distanceRGBA_vert,fragmentShader:Ft.distanceRGBA_frag},shadow:{uniforms:Je([rt.lights,rt.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:Ft.shadow_vert,fragmentShader:Ft.shadow_frag}};qn.physical={uniforms:Je([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag};var Go={r:0,b:0,g:0},rs=new rn,Hx=new Rt;function Vx(r,t,e,n,i,s,o){let a=new xt(0),c=s===!0?0:1,l,h,f=null,d=0,u=null;function m(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function v(y){let _=!1,x=m(y);x===null?p(a,c):x&&x.isColor&&(p(x,1),_=!0);let P=r.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(y,_){let x=m(_);x&&(x.isCubeTexture||x.mapping===Pa)?(h===void 0&&(h=new Dt(new Qs(1,1,1),new ue({name:"BackgroundCubeMaterial",uniforms:tr(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),rs.copy(_.backgroundRotation),rs.x*=-1,rs.y*=-1,rs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Hx.makeRotationFromEuler(rs)),h.material.toneMapped=Kt.getTransfer(x.colorSpace)!==ce,(f!==x||d!==x.version||u!==r.toneMapping)&&(h.material.needsUpdate=!0,f=x,d=x.version,u=r.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Dt(new pn(2,2),new ue({name:"BackgroundMaterial",uniforms:tr(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Kt.getTransfer(x.colorSpace)!==ce,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||d!==x.version||u!==r.toneMapping)&&(l.material.needsUpdate=!0,f=x,d=x.version,u=r.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,_){y.getRGB(Go,sp(r)),n.buffers.color.setClear(Go.r,Go.g,Go.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:v,addToRenderList:g}}function Gx(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,o=!1;function a(M,L,F,O,G){let K=!1,X=f(O,F,L);s!==X&&(s=X,l(s.object)),K=u(M,O,F,G),K&&m(M,O,F,G),G!==null&&t.update(G,r.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,x(M,L,F,O),G!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return r.createVertexArray()}function l(M){return r.bindVertexArray(M)}function h(M){return r.deleteVertexArray(M)}function f(M,L,F){let O=F.wireframe===!0,G=n[M.id];G===void 0&&(G={},n[M.id]=G);let K=G[L.id];K===void 0&&(K={},G[L.id]=K);let X=K[O];return X===void 0&&(X=d(c()),K[O]=X),X}function d(M){let L=[],F=[],O=[];for(let G=0;G<e;G++)L[G]=0,F[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:O,object:M,attributes:{},index:null}}function u(M,L,F,O){let G=s.attributes,K=L.attributes,X=0,Q=F.getAttributes();for(let W in Q)if(Q[W].location>=0){let dt=G[W],wt=K[W];if(wt===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(wt=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(wt=M.instanceColor)),dt===void 0||dt.attribute!==wt||wt&&dt.data!==wt.data)return!0;X++}return s.attributesNum!==X||s.index!==O}function m(M,L,F,O){let G={},K=L.attributes,X=0,Q=F.getAttributes();for(let W in Q)if(Q[W].location>=0){let dt=K[W];dt===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(dt=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(dt=M.instanceColor));let wt={};wt.attribute=dt,dt&&dt.data&&(wt.data=dt.data),G[W]=wt,X++}s.attributes=G,s.attributesNum=X,s.index=O}function v(){let M=s.newAttributes;for(let L=0,F=M.length;L<F;L++)M[L]=0}function g(M){p(M,0)}function p(M,L){let F=s.newAttributes,O=s.enabledAttributes,G=s.attributeDivisors;F[M]=1,O[M]===0&&(r.enableVertexAttribArray(M),O[M]=1),G[M]!==L&&(r.vertexAttribDivisor(M,L),G[M]=L)}function y(){let M=s.newAttributes,L=s.enabledAttributes;for(let F=0,O=L.length;F<O;F++)L[F]!==M[F]&&(r.disableVertexAttribArray(F),L[F]=0)}function _(M,L,F,O,G,K,X){X===!0?r.vertexAttribIPointer(M,L,F,G,K):r.vertexAttribPointer(M,L,F,O,G,K)}function x(M,L,F,O){v();let G=O.attributes,K=F.getAttributes(),X=L.defaultAttributeValues;for(let Q in K){let W=K[Q];if(W.location>=0){let ot=G[Q];if(ot===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(ot=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(ot=M.instanceColor)),ot!==void 0){let dt=ot.normalized,wt=ot.itemSize,Bt=t.get(ot);if(Bt===void 0)continue;let re=Bt.buffer,Y=Bt.type,tt=Bt.bytesPerElement,at=Y===r.INT||Y===r.UNSIGNED_INT||ot.gpuType===Uh;if(ot.isInterleavedBufferAttribute){let it=ot.data,Et=it.stride,It=ot.offset;if(it.isInstancedInterleavedBuffer){for(let Wt=0;Wt<W.locationSize;Wt++)p(W.location+Wt,it.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Wt=0;Wt<W.locationSize;Wt++)g(W.location+Wt);r.bindBuffer(r.ARRAY_BUFFER,re);for(let Wt=0;Wt<W.locationSize;Wt++)_(W.location+Wt,wt/W.locationSize,Y,dt,Et*tt,(It+wt/W.locationSize*Wt)*tt,at)}else{if(ot.isInstancedBufferAttribute){for(let it=0;it<W.locationSize;it++)p(W.location+it,ot.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let it=0;it<W.locationSize;it++)g(W.location+it);r.bindBuffer(r.ARRAY_BUFFER,re);for(let it=0;it<W.locationSize;it++)_(W.location+it,wt/W.locationSize,Y,dt,wt*tt,wt/W.locationSize*it*tt,at)}}else if(X!==void 0){let dt=X[Q];if(dt!==void 0)switch(dt.length){case 2:r.vertexAttrib2fv(W.location,dt);break;case 3:r.vertexAttrib3fv(W.location,dt);break;case 4:r.vertexAttrib4fv(W.location,dt);break;default:r.vertexAttrib1fv(W.location,dt)}}}}y()}function P(){R();for(let M in n){let L=n[M];for(let F in L){let O=L[F];for(let G in O)h(O[G].object),delete O[G];delete L[F]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;let L=n[M.id];for(let F in L){let O=L[F];for(let G in O)h(O[G].object),delete O[G];delete L[F]}delete n[M.id]}function E(M){for(let L in n){let F=n[L];if(F[M.id]===void 0)continue;let O=F[M.id];for(let G in O)h(O[G].object),delete O[G];delete F[M.id]}}function R(){w(),o=!0,s!==i&&(s=i,l(s.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:w,dispose:P,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function Wx(r,t,e){let n;function i(l){n=l}function s(l,h){r.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,f){f!==0&&(r.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let u=0;for(let m=0;m<f;m++)u+=h[m];e.update(u,n,1)}function c(l,h,f,d){if(f===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{u.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,f);let m=0;for(let v=0;v<f;v++)m+=h[v]*d[v];e.update(m,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function qx(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(E){return!(E!==sn&&n.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let R=E===Tn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Mn&&n.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==zn&&!R)}function c(E){if(E==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),_=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),P=m>0,T=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:u,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:P,maxSamples:T}}function Xx(r){let t=this,e=null,n=0,i=!1,s=!1,o=new li,a=new Gt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||i;return i=d,n=f.length,u},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let m=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,p=r.get(f);if(!i||m===null||m.length===0||s&&!g)s?h(null):l();else{let y=s?0:n,_=y*4,x=p.clippingState||null;c.value=x,x=h(m,d,_,u);for(let P=0;P!==_;++P)x[P]=e[P];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,u,m){let v=f!==null?f.length:0,g=null;if(v!==0){if(g=c.value,m!==!0||g===null){let p=u+v*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,x=u;_!==v;++_,x+=4)o.copy(f[_]).applyMatrix4(y,a),o.normal.toArray(g,x),g[x+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function Yx(r){let t=new WeakMap;function e(o,a){return a===Pl?o.mapping=qs:a===Ll&&(o.mapping=Xs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Pl||a===Ll)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new lh(c.height);return l.fromEquirectangularTexture(r,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var Kn=class extends ha{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},zs=4,Jf=[.125,.215,.35,.446,.526,.582],ls=20,fl=new Kn,Qf=new xt,dl=null,pl=0,ml=0,gl=!1,as=(1+Math.sqrt(5))/2,ks=1/as,td=[new I(-as,ks,0),new I(as,ks,0),new I(-ks,0,as),new I(ks,0,as),new I(0,as,-ks),new I(0,as,ks),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],er=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){dl=this._renderer.getRenderTarget(),pl=this._renderer.getActiveCubeFace(),ml=this._renderer.getActiveMipmapLevel(),gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=id(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(dl,pl,ml),this._renderer.xr.enabled=gl,t.scissorTest=!1,Wo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===qs||t.mapping===Xs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),dl=this._renderer.getRenderTarget(),pl=this._renderer.getActiveCubeFace(),ml=this._renderer.getActiveMipmapLevel(),gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:we,minFilter:we,generateMipmaps:!1,type:Tn,format:sn,colorSpace:ze,depthBuffer:!1},i=ed(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ed(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kx(s)),this._blurMaterial=Zx(s,t,e)}return i}_compileMaterial(t){let e=new Dt(this._lodPlanes[0],t);this._renderer.compile(e,fl)}_sceneToCubeUV(t,e,n,i){let a=new Pe(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Qf),h.toneMapping=Yn,h.autoClear=!1;let u=new Oe({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1}),m=new Dt(new Qs,u),v=!1,g=t.background;g?g.isColor&&(u.color.copy(g),t.background=null,v=!0):(u.color.copy(Qf),v=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):y===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let _=this._cubeSize;Wo(i,y*_,p>2?_:0,_,_),h.setRenderTarget(i),v&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===qs||t.mapping===Xs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=id()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nd());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new Dt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let c=this._cubeSize;Wo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,fl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=td[(i-s-1)%td.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Dt(this._lodPlanes[i],l),d=l.uniforms,u=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*u):2*Math.PI/(2*ls-1),v=s/m,g=isFinite(s)?1+Math.floor(h*v):ls;g>ls&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ls}`);let p=[],y=0;for(let E=0;E<ls;++E){let R=E/v,w=Math.exp(-R*R/2);p.push(w),E===0?y+=w:E<g&&(y+=2*w)}for(let E=0;E<p.length;E++)p[E]=p[E]/y;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=m,d.mipInt.value=_-n;let x=this._sizeLods[i],P=3*x*(i>_-zs?i-_+zs:0),T=4*(this._cubeSize-x);Wo(e,P,T,3*x,2*x),c.setRenderTarget(e),c.render(f,fl)}};function Kx(r){let t=[],e=[],n=[],i=r,s=r-zs+1+Jf.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>r-zs?c=Jf[o-r+zs-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,m=6,v=3,g=2,p=1,y=new Float32Array(v*m*u),_=new Float32Array(g*m*u),x=new Float32Array(p*m*u);for(let T=0;T<u;T++){let E=T%3*2/3-1,R=T>2?0:-1,w=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];y.set(w,v*m*T),_.set(d,g*m*T);let M=[T,T,T,T,T,T];x.set(M,p*m*T)}let P=new he;P.setAttribute("position",new Ot(y,v)),P.setAttribute("uv",new Ot(_,g)),P.setAttribute("faceIndex",new Ot(x,p)),t.push(P),i>zs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ed(r,t,e){let n=new un(r,t,e);return n.texture.mapping=Pa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wo(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function Zx(r,t,e){let n=new Float32Array(ls),i=new I(0,1,0);return new ue({name:"SphericalGaussianBlur",defines:{n:ls,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Gh(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function nd(){return new ue({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gh(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function id(){return new ue({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Gh(){return`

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
	`}function $x(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Pl||c===Ll,h=c===qs||c===Xs;if(l||h){let f=t.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new er(r)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let u=a.image;return l&&u&&u.height>0||h&&u&&i(u)?(e===null&&(e=new er(r)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function jx(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Lr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Jx(r,t,e,n){let i={},s=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);for(let m in d.morphAttributes){let v=d.morphAttributes[m];for(let g=0,p=v.length;g<p;g++)t.remove(v[g])}d.removeEventListener("dispose",o),delete i[d.id];let u=s.get(d);u&&(t.remove(u),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function c(f){let d=f.attributes;for(let m in d)t.update(d[m],r.ARRAY_BUFFER);let u=f.morphAttributes;for(let m in u){let v=u[m];for(let g=0,p=v.length;g<p;g++)t.update(v[g],r.ARRAY_BUFFER)}}function l(f){let d=[],u=f.index,m=f.attributes.position,v=0;if(u!==null){let y=u.array;v=u.version;for(let _=0,x=y.length;_<x;_+=3){let P=y[_+0],T=y[_+1],E=y[_+2];d.push(P,T,T,E,E,P)}}else if(m!==void 0){let y=m.array;v=m.version;for(let _=0,x=y.length/3-1;_<x;_+=3){let P=_+0,T=_+1,E=_+2;d.push(P,T,T,E,E,P)}}else return;let g=new(np(d)?la:ca)(d,1);g.version=v;let p=s.get(f);p&&t.remove(p),s.set(f,g)}function h(f){let d=s.get(f);if(d){let u=f.index;u!==null&&d.version<u.version&&l(f)}else l(f);return s.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function Qx(r,t,e){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,u){r.drawElements(n,u,s,d*o),e.update(u,n,1)}function l(d,u,m){m!==0&&(r.drawElementsInstanced(n,u,s,d*o,m),e.update(u,n,m))}function h(d,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,s,d,0,m);let g=0;for(let p=0;p<m;p++)g+=u[p];e.update(g,n,1)}function f(d,u,m,v){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,u[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,u,0,s,d,0,v,0,m);let p=0;for(let y=0;y<m;y++)p+=u[y]*v[y];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function ty(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function ey(r,t,e){let n=new WeakMap,i=new Jt;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==f){let w=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;u===!0&&(_=1),m===!0&&(_=2),v===!0&&(_=3);let x=a.attributes.position.count*_,P=1;x>t.maxTextureSize&&(P=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let T=new Float32Array(x*P*4*f),E=new oa(T,x,P,f);E.type=zn,E.needsUpdate=!0;let R=_*4;for(let M=0;M<f;M++){let L=g[M],F=p[M],O=y[M],G=x*P*4*M;for(let K=0;K<L.count;K++){let X=K*R;u===!0&&(i.fromBufferAttribute(L,K),T[G+X+0]=i.x,T[G+X+1]=i.y,T[G+X+2]=i.z,T[G+X+3]=0),m===!0&&(i.fromBufferAttribute(F,K),T[G+X+4]=i.x,T[G+X+5]=i.y,T[G+X+6]=i.z,T[G+X+7]=0),v===!0&&(i.fromBufferAttribute(O,K),T[G+X+8]=i.x,T[G+X+9]=i.y,T[G+X+10]=i.z,T[G+X+11]=O.itemSize===4?i.w:1)}}d={count:f,texture:E,size:new At(x,P)},n.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let u=0;for(let v=0;v<l.length;v++)u+=l[v];let m=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(r,"morphTargetBaseInfluence",m),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function ny(r,t,e,n){let i=new WeakMap;function s(c){let l=n.render.frame,h=c.geometry,f=t.get(c,h);if(i.get(f)!==l&&(t.update(f),i.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return f}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}var nr=class extends Fe{constructor(t,e,n,i,s,o,a,c,l,h=Hs){if(h!==Hs&&h!==Ks)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Hs&&(n=mi),n===void 0&&h===Ks&&(n=Ys),super(null,i,s,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ke,this.minFilter=c!==void 0?c:ke,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},op=new Fe,sd=new nr(1,1),ap=new oa,cp=new Hr,lp=new ua,rd=[],od=[],ad=new Float32Array(16),cd=new Float32Array(9),ld=new Float32Array(4);function cr(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=rd[i];if(s===void 0&&(s=new Float32Array(i),rd[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function Le(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function De(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Na(r,t){let e=od[t];e===void 0&&(e=new Int32Array(t),od[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function iy(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function sy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;r.uniform2fv(this.addr,t),De(e,t)}}function ry(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;r.uniform3fv(this.addr,t),De(e,t)}}function oy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;r.uniform4fv(this.addr,t),De(e,t)}}function ay(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;ld.set(n),r.uniformMatrix2fv(this.addr,!1,ld),De(e,n)}}function cy(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;cd.set(n),r.uniformMatrix3fv(this.addr,!1,cd),De(e,n)}}function ly(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;ad.set(n),r.uniformMatrix4fv(this.addr,!1,ad),De(e,n)}}function hy(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function uy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;r.uniform2iv(this.addr,t),De(e,t)}}function fy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;r.uniform3iv(this.addr,t),De(e,t)}}function dy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;r.uniform4iv(this.addr,t),De(e,t)}}function py(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function my(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;r.uniform2uiv(this.addr,t),De(e,t)}}function gy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;r.uniform3uiv(this.addr,t),De(e,t)}}function vy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;r.uniform4uiv(this.addr,t),De(e,t)}}function xy(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(sd.compareFunction=tp,s=sd):s=op,e.setTexture2D(t||s,i)}function yy(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||cp,i)}function _y(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||lp,i)}function My(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ap,i)}function by(r){switch(r){case 5126:return iy;case 35664:return sy;case 35665:return ry;case 35666:return oy;case 35674:return ay;case 35675:return cy;case 35676:return ly;case 5124:case 35670:return hy;case 35667:case 35671:return uy;case 35668:case 35672:return fy;case 35669:case 35673:return dy;case 5125:return py;case 36294:return my;case 36295:return gy;case 36296:return vy;case 35678:case 36198:case 36298:case 36306:case 35682:return xy;case 35679:case 36299:case 36307:return yy;case 35680:case 36300:case 36308:case 36293:return _y;case 36289:case 36303:case 36311:case 36292:return My}}function wy(r,t){r.uniform1fv(this.addr,t)}function Sy(r,t){let e=cr(t,this.size,2);r.uniform2fv(this.addr,e)}function Ty(r,t){let e=cr(t,this.size,3);r.uniform3fv(this.addr,e)}function Ey(r,t){let e=cr(t,this.size,4);r.uniform4fv(this.addr,e)}function Ay(r,t){let e=cr(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Ry(r,t){let e=cr(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Cy(r,t){let e=cr(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Iy(r,t){r.uniform1iv(this.addr,t)}function Py(r,t){r.uniform2iv(this.addr,t)}function Ly(r,t){r.uniform3iv(this.addr,t)}function Dy(r,t){r.uniform4iv(this.addr,t)}function Uy(r,t){r.uniform1uiv(this.addr,t)}function Ny(r,t){r.uniform2uiv(this.addr,t)}function ky(r,t){r.uniform3uiv(this.addr,t)}function Fy(r,t){r.uniform4uiv(this.addr,t)}function Oy(r,t,e){let n=this.cache,i=t.length,s=Na(e,i);Le(n,s)||(r.uniform1iv(this.addr,s),De(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||op,s[o])}function zy(r,t,e){let n=this.cache,i=t.length,s=Na(e,i);Le(n,s)||(r.uniform1iv(this.addr,s),De(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||cp,s[o])}function By(r,t,e){let n=this.cache,i=t.length,s=Na(e,i);Le(n,s)||(r.uniform1iv(this.addr,s),De(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||lp,s[o])}function Hy(r,t,e){let n=this.cache,i=t.length,s=Na(e,i);Le(n,s)||(r.uniform1iv(this.addr,s),De(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||ap,s[o])}function Vy(r){switch(r){case 5126:return wy;case 35664:return Sy;case 35665:return Ty;case 35666:return Ey;case 35674:return Ay;case 35675:return Ry;case 35676:return Cy;case 5124:case 35670:return Iy;case 35667:case 35671:return Py;case 35668:case 35672:return Ly;case 35669:case 35673:return Dy;case 5125:return Uy;case 36294:return Ny;case 36295:return ky;case 36296:return Fy;case 35678:case 36198:case 36298:case 36306:case 35682:return Oy;case 35679:case 36299:case 36307:return zy;case 35680:case 36300:case 36308:case 36293:return By;case 36289:case 36303:case 36311:case 36292:return Hy}}var hh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=by(e.type)}},uh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Vy(e.type)}},fh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},vl=/(\w+)(\])?(\[|\.)?/g;function hd(r,t){r.seq.push(t),r.map[t.id]=t}function Gy(r,t,e){let n=r.name,i=n.length;for(vl.lastIndex=0;;){let s=vl.exec(n),o=vl.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){hd(e,l===void 0?new hh(a,r,t):new uh(a,r,t));break}else{let f=e.map[a];f===void 0&&(f=new fh(a),hd(e,f)),e=f}}}var Gs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);Gy(s,o,this)}}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function ud(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var Wy=37297,qy=0;function Xy(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var fd=new Gt;function Yy(r){Kt._getMatrix(fd,Kt.workingColorSpace,r);let t=`mat3( ${fd.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(r)){case Ua:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function dd(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+Xy(r.getShaderSource(t),o)}else return i}function Ky(r,t){let e=Yy(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Zy(r,t){let e;switch(t){case n0:e="Linear";break;case i0:e="Reinhard";break;case s0:e="Cineon";break;case r0:e="ACESFilmic";break;case a0:e="AgX";break;case c0:e="Neutral";break;case o0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var qo=new I;function $y(){Kt.getLuminanceCoefficients(qo);let r=qo.x.toFixed(4),t=qo.y.toFixed(4),e=qo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jy(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Dr).join(`
`)}function Jy(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Qy(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Dr(r){return r!==""}function pd(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function md(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var t_=/^[ \t]*#include +<([\w\d./]+)>/gm;function dh(r){return r.replace(t_,n_)}var e_=new Map;function n_(r,t){let e=Ft[t];if(e===void 0){let n=e_.get(t);if(n!==void 0)e=Ft[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return dh(e)}var i_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gd(r){return r.replace(i_,s_)}function s_(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function vd(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function r_(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Hd?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Lh?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===ci&&(t="SHADOWMAP_TYPE_VSM"),t}function o_(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case qs:case Xs:t="ENVMAP_TYPE_CUBE";break;case Pa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function a_(r){let t="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===Xs&&(t="ENVMAP_MODE_REFRACTION"),t}function c_(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Vd:t="ENVMAP_BLENDING_MULTIPLY";break;case t0:t="ENVMAP_BLENDING_MIX";break;case e0:t="ENVMAP_BLENDING_ADD";break}return t}function l_(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function h_(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,c=r_(e),l=o_(e),h=a_(e),f=c_(e),d=l_(e),u=jy(e),m=Jy(s),v=i.createProgram(),g,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Dr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Dr).join(`
`),p.length>0&&(p+=`
`)):(g=[vd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Dr).join(`
`),p=[vd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yn?"#define TONE_MAPPING":"",e.toneMapping!==Yn?Ft.tonemapping_pars_fragment:"",e.toneMapping!==Yn?Zy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ft.colorspace_pars_fragment,Ky("linearToOutputTexel",e.outputColorSpace),$y(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Dr).join(`
`)),o=dh(o),o=pd(o,e),o=md(o,e),a=dh(a),a=pd(a,e),a=md(a,e),o=gd(o),a=gd(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===If?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===If?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=y+g+o,x=y+p+a,P=ud(i,i.VERTEX_SHADER,_),T=ud(i,i.FRAGMENT_SHADER,x);i.attachShader(v,P),i.attachShader(v,T),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function E(L){if(r.debug.checkShaderErrors){let F=i.getProgramInfoLog(v).trim(),O=i.getShaderInfoLog(P).trim(),G=i.getShaderInfoLog(T).trim(),K=!0,X=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(K=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,v,P,T);else{let Q=dd(i,P,"vertex"),W=dd(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+F+`
`+Q+`
`+W)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(O===""||G==="")&&(X=!1);X&&(L.diagnostics={runnable:K,programLog:F,vertexShader:{log:O,prefix:g},fragmentShader:{log:G,prefix:p}})}i.deleteShader(P),i.deleteShader(T),R=new Gs(i,v),w=Qy(i,v)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(v,Wy)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=qy++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=T,this}var u_=0,ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new mh(t),e.set(t,n)),n}},mh=class{constructor(t){this.id=u_++,this.code=t,this.usedTimes=0}};function f_(r,t,e,n,i,s,o){let a=new aa,c=new ph,l=new Set,h=[],f=i.logarithmicDepthBuffer,d=i.vertexTextures,u=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return l.add(w),w===0?"uv":`uv${w}`}function g(w,M,L,F,O){let G=F.fog,K=O.geometry,X=w.isMeshStandardMaterial?F.environment:null,Q=(w.isMeshStandardMaterial?e:t).get(w.envMap||X),W=Q&&Q.mapping===Pa?Q.image.height:null,ot=m[w.type];w.precision!==null&&(u=i.getMaxPrecision(w.precision),u!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",u,"instead."));let dt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,wt=dt!==void 0?dt.length:0,Bt=0;K.morphAttributes.position!==void 0&&(Bt=1),K.morphAttributes.normal!==void 0&&(Bt=2),K.morphAttributes.color!==void 0&&(Bt=3);let re,Y,tt,at;if(ot){let oe=qn[ot];re=oe.vertexShader,Y=oe.fragmentShader}else re=w.vertexShader,Y=w.fragmentShader,c.update(w),tt=c.getVertexShaderID(w),at=c.getFragmentShaderID(w);let it=r.getRenderTarget(),Et=r.state.buffers.depth.getReversed(),It=O.isInstancedMesh===!0,Wt=O.isBatchedMesh===!0,be=!!w.map,Qt=!!w.matcap,Ee=!!Q,k=!!w.aoMap,vn=!!w.lightMap,Zt=!!w.bumpMap,$t=!!w.normalMap,Pt=!!w.displacementMap,me=!!w.emissiveMap,Ct=!!w.metalnessMap,A=!!w.roughnessMap,b=w.anisotropy>0,B=w.clearcoat>0,$=w.dispersion>0,J=w.iridescence>0,Z=w.sheen>0,St=w.transmission>0,lt=b&&!!w.anisotropyMap,mt=B&&!!w.clearcoatMap,te=B&&!!w.clearcoatNormalMap,et=B&&!!w.clearcoatRoughnessMap,gt=J&&!!w.iridescenceMap,Lt=J&&!!w.iridescenceThicknessMap,kt=Z&&!!w.sheenColorMap,vt=Z&&!!w.sheenRoughnessMap,jt=!!w.specularMap,qt=!!w.specularColorMap,fe=!!w.specularIntensityMap,D=St&&!!w.transmissionMap,ct=St&&!!w.thicknessMap,q=!!w.gradientMap,j=!!w.alphaMap,ft=w.alphaTest>0,ht=!!w.alphaHash,Ht=!!w.extensions,Te=Yn;w.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Te=r.toneMapping);let qe={shaderID:ot,shaderType:w.type,shaderName:w.name,vertexShader:re,fragmentShader:Y,defines:w.defines,customVertexShaderID:tt,customFragmentShaderID:at,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:u,batching:Wt,batchingColor:Wt&&O._colorsTexture!==null,instancing:It,instancingColor:It&&O.instanceColor!==null,instancingMorph:It&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:it===null?r.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:ze,alphaToCoverage:!!w.alphaToCoverage,map:be,matcap:Qt,envMap:Ee,envMapMode:Ee&&Q.mapping,envMapCubeUVHeight:W,aoMap:k,lightMap:vn,bumpMap:Zt,normalMap:$t,displacementMap:d&&Pt,emissiveMap:me,normalMapObjectSpace:$t&&w.normalMapType===f0,normalMapTangentSpace:$t&&w.normalMapType===Qd,metalnessMap:Ct,roughnessMap:A,anisotropy:b,anisotropyMap:lt,clearcoat:B,clearcoatMap:mt,clearcoatNormalMap:te,clearcoatRoughnessMap:et,dispersion:$,iridescence:J,iridescenceMap:gt,iridescenceThicknessMap:Lt,sheen:Z,sheenColorMap:kt,sheenRoughnessMap:vt,specularMap:jt,specularColorMap:qt,specularIntensityMap:fe,transmission:St,transmissionMap:D,thicknessMap:ct,gradientMap:q,opaque:w.transparent===!1&&w.blending===Bs&&w.alphaToCoverage===!1,alphaMap:j,alphaTest:ft,alphaHash:ht,combine:w.combine,mapUv:be&&v(w.map.channel),aoMapUv:k&&v(w.aoMap.channel),lightMapUv:vn&&v(w.lightMap.channel),bumpMapUv:Zt&&v(w.bumpMap.channel),normalMapUv:$t&&v(w.normalMap.channel),displacementMapUv:Pt&&v(w.displacementMap.channel),emissiveMapUv:me&&v(w.emissiveMap.channel),metalnessMapUv:Ct&&v(w.metalnessMap.channel),roughnessMapUv:A&&v(w.roughnessMap.channel),anisotropyMapUv:lt&&v(w.anisotropyMap.channel),clearcoatMapUv:mt&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:te&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:vt&&v(w.sheenRoughnessMap.channel),specularMapUv:jt&&v(w.specularMap.channel),specularColorMapUv:qt&&v(w.specularColorMap.channel),specularIntensityMapUv:fe&&v(w.specularIntensityMap.channel),transmissionMapUv:D&&v(w.transmissionMap.channel),thicknessMapUv:ct&&v(w.thicknessMap.channel),alphaMapUv:j&&v(w.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&($t||b),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!K.attributes.uv&&(be||j),fog:!!G,useFog:w.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Et,skinning:O.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:Bt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:r.shadowMap.enabled&&L.length>0,shadowMapType:r.shadowMap.type,toneMapping:Te,decodeVideoTexture:be&&w.map.isVideoTexture===!0&&Kt.getTransfer(w.map.colorSpace)===ce,decodeVideoTextureEmissive:me&&w.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(w.emissiveMap.colorSpace)===ce,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===le,flipSided:w.side===Ke,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ht&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&w.extensions.multiDraw===!0||Wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return qe.vertexUv1s=l.has(1),qe.vertexUv2s=l.has(2),qe.vertexUv3s=l.has(3),l.clear(),qe}function p(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let L in w.defines)M.push(L),M.push(w.defines[L]);return w.isRawShaderMaterial===!1&&(y(M,w),_(M,w),M.push(r.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function y(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function _(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function x(w){let M=m[w.type],L;if(M){let F=qn[M];L=ng.clone(F.uniforms)}else L=w.uniforms;return L}function P(w,M){let L;for(let F=0,O=h.length;F<O;F++){let G=h[F];if(G.cacheKey===M){L=G,++L.usedTimes;break}}return L===void 0&&(L=new h_(r,M,w,s),h.push(L)),L}function T(w){if(--w.usedTimes===0){let M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function E(w){c.remove(w)}function R(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:P,releaseProgram:T,releaseShaderCache:E,programs:h,dispose:R}}function d_(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,c){r.get(o)[a]=c}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function p_(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function xd(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function yd(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(f,d,u,m,v,g){let p=r[t];return p===void 0?(p={id:f.id,object:f,geometry:d,material:u,groupOrder:m,renderOrder:f.renderOrder,z:v,group:g},r[t]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=u,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=v,p.group=g),t++,p}function a(f,d,u,m,v,g){let p=o(f,d,u,m,v,g);u.transmission>0?n.push(p):u.transparent===!0?i.push(p):e.push(p)}function c(f,d,u,m,v,g){let p=o(f,d,u,m,v,g);u.transmission>0?n.unshift(p):u.transparent===!0?i.unshift(p):e.unshift(p)}function l(f,d){e.length>1&&e.sort(f||p_),n.length>1&&n.sort(d||xd),i.length>1&&i.sort(d||xd)}function h(){for(let f=t,d=r.length;f<d;f++){let u=r[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:c,finish:h,sort:l}}function m_(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new yd,r.set(n,[o])):i>=s.length?(o=new yd,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function g_(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new xt};break;case"SpotLight":e={position:new I,direction:new I,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":e={color:new xt,position:new I,halfWidth:new I,halfHeight:new I};break}return r[t.id]=e,e}}}function v_(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var x_=0;function y_(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function __(r){let t=new g_,e=v_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);let i=new I,s=new Rt,o=new Rt;function a(l){let h=0,f=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let u=0,m=0,v=0,g=0,p=0,y=0,_=0,x=0,P=0,T=0,E=0;l.sort(y_);for(let w=0,M=l.length;w<M;w++){let L=l[w],F=L.color,O=L.intensity,G=L.distance,K=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=F.r*O,f+=F.g*O,d+=F.b*O;else if(L.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(L.sh.coefficients[X],O);E++}else if(L.isDirectionalLight){let X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Q=L.shadow,W=e.get(L);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,n.directionalShadow[u]=W,n.directionalShadowMap[u]=K,n.directionalShadowMatrix[u]=L.shadow.matrix,y++}n.directional[u]=X,u++}else if(L.isSpotLight){let X=t.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(F).multiplyScalar(O),X.distance=G,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,n.spot[v]=X;let Q=L.shadow;if(L.map&&(n.spotLightMap[P]=L.map,P++,Q.updateMatrices(L),L.castShadow&&T++),n.spotLightMatrix[v]=Q.matrix,L.castShadow){let W=e.get(L);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,n.spotShadow[v]=W,n.spotShadowMap[v]=K,x++}v++}else if(L.isRectAreaLight){let X=t.get(L);X.color.copy(F).multiplyScalar(O),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=X,g++}else if(L.isPointLight){let X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){let Q=L.shadow,W=e.get(L);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,W.shadowCameraNear=Q.camera.near,W.shadowCameraFar=Q.camera.far,n.pointShadow[m]=W,n.pointShadowMap[m]=K,n.pointShadowMatrix[m]=L.shadow.matrix,_++}n.point[m]=X,m++}else if(L.isHemisphereLight){let X=t.get(L);X.skyColor.copy(L.color).multiplyScalar(O),X.groundColor.copy(L.groundColor).multiplyScalar(O),n.hemi[p]=X,p++}}g>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=rt.LTC_FLOAT_1,n.rectAreaLTC2=rt.LTC_FLOAT_2):(n.rectAreaLTC1=rt.LTC_HALF_1,n.rectAreaLTC2=rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==u||R.pointLength!==m||R.spotLength!==v||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==y||R.numPointShadows!==_||R.numSpotShadows!==x||R.numSpotMaps!==P||R.numLightProbes!==E)&&(n.directional.length=u,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+P-T,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=E,R.directionalLength=u,R.pointLength=m,R.spotLength=v,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=y,R.numPointShadows=_,R.numSpotShadows=x,R.numSpotMaps=P,R.numLightProbes=E,n.version=x_++)}function c(l,h){let f=0,d=0,u=0,m=0,v=0,g=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let _=l[p];if(_.isDirectionalLight){let x=n.directional[f];x.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),f++}else if(_.isSpotLight){let x=n.spot[u];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),u++}else if(_.isRectAreaLight){let x=n.rectArea[m];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),o.identity(),s.copy(_.matrixWorld),s.premultiply(g),o.extractRotation(s),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),m++}else if(_.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:n}}function _d(r){let t=new __(r),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function M_(r){let t=new WeakMap;function e(i,s=0){let o=t.get(i),a;return o===void 0?(a=new _d(r),t.set(i,[a])):s>=o.length?(a=new _d(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Vr=class extends dn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=u0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},gh=class extends dn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},b_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,w_=`uniform sampler2D shadow_pass;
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
}`;function S_(r,t,e){let n=new us,i=new At,s=new At,o=new Jt,a=new Vr({depthPacking:Bh}),c=new gh,l={},h=e.maxTextureSize,f={[_n]:Ke,[Ke]:_n,[le]:le},d=new ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:b_,fragmentShader:w_}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let m=new he;m.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Dt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hd;let p=this.type;this.render=function(T,E,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let w=r.getRenderTarget(),M=r.getActiveCubeFace(),L=r.getActiveMipmapLevel(),F=r.state;F.setBlending(Xn),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let O=p!==ci&&this.type===ci,G=p===ci&&this.type!==ci;for(let K=0,X=T.length;K<X;K++){let Q=T[K],W=Q.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);let ot=W.getFrameExtents();if(i.multiply(ot),s.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/ot.x),i.x=s.x*ot.x,W.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/ot.y),i.y=s.y*ot.y,W.mapSize.y=s.y)),W.map===null||O===!0||G===!0){let wt=this.type!==ci?{minFilter:ke,magFilter:ke}:{};W.map!==null&&W.map.dispose(),W.map=new un(i.x,i.y,wt),W.map.texture.name=Q.name+".shadowMap",W.camera.updateProjectionMatrix()}r.setRenderTarget(W.map),r.clear();let dt=W.getViewportCount();for(let wt=0;wt<dt;wt++){let Bt=W.getViewport(wt);o.set(s.x*Bt.x,s.y*Bt.y,s.x*Bt.z,s.y*Bt.w),F.viewport(o),W.updateMatrices(Q,wt),n=W.getFrustum(),x(E,R,W.camera,Q,this.type)}W.isPointLightShadow!==!0&&this.type===ci&&y(W,R),W.needsUpdate=!1}p=this.type,g.needsUpdate=!1,r.setRenderTarget(w,M,L)};function y(T,E){let R=t.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new un(i.x,i.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(E,null,R,d,v,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(E,null,R,u,v,null)}function _(T,E,R,w){let M=null,L=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)M=L;else if(M=R.isPointLight===!0?c:a,r.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let F=M.uuid,O=E.uuid,G=l[F];G===void 0&&(G={},l[F]=G);let K=G[O];K===void 0&&(K=M.clone(),G[O]=K,E.addEventListener("dispose",P)),M=K}if(M.visible=E.visible,M.wireframe=E.wireframe,w===ci?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:f[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let F=r.properties.get(M);F.light=R}return M}function x(T,E,R,w,M){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===ci)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);let O=t.update(T),G=T.material;if(Array.isArray(G)){let K=O.groups;for(let X=0,Q=K.length;X<Q;X++){let W=K[X],ot=G[W.materialIndex];if(ot&&ot.visible){let dt=_(T,ot,w,M);T.onBeforeShadow(r,T,E,R,O,dt,W),r.renderBufferDirect(R,null,O,dt,T,W),T.onAfterShadow(r,T,E,R,O,dt,W)}}}else if(G.visible){let K=_(T,G,w,M);T.onBeforeShadow(r,T,E,R,O,K,null),r.renderBufferDirect(R,null,O,K,T,null),T.onAfterShadow(r,T,E,R,O,K,null)}}let F=T.children;for(let O=0,G=F.length;O<G;O++)x(F[O],E,R,w,M)}function P(T){T.target.removeEventListener("dispose",P);for(let R in l){let w=l[R],M=T.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var T_={[Sl]:Tl,[El]:Cl,[Al]:Il,[Ws]:Rl,[Tl]:Sl,[Cl]:El,[Il]:Al,[Rl]:Ws};function E_(r,t){function e(){let D=!1,ct=new Jt,q=null,j=new Jt(0,0,0,0);return{setMask:function(ft){q!==ft&&!D&&(r.colorMask(ft,ft,ft,ft),q=ft)},setLocked:function(ft){D=ft},setClear:function(ft,ht,Ht,Te,qe){qe===!0&&(ft*=Te,ht*=Te,Ht*=Te),ct.set(ft,ht,Ht,Te),j.equals(ct)===!1&&(r.clearColor(ft,ht,Ht,Te),j.copy(ct))},reset:function(){D=!1,q=null,j.set(-1,0,0,0)}}}function n(){let D=!1,ct=!1,q=null,j=null,ft=null;return{setReversed:function(ht){if(ct!==ht){let Ht=t.get("EXT_clip_control");ct?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT);let Te=ft;ft=null,this.setClear(Te)}ct=ht},getReversed:function(){return ct},setTest:function(ht){ht?it(r.DEPTH_TEST):Et(r.DEPTH_TEST)},setMask:function(ht){q!==ht&&!D&&(r.depthMask(ht),q=ht)},setFunc:function(ht){if(ct&&(ht=T_[ht]),j!==ht){switch(ht){case Sl:r.depthFunc(r.NEVER);break;case Tl:r.depthFunc(r.ALWAYS);break;case El:r.depthFunc(r.LESS);break;case Ws:r.depthFunc(r.LEQUAL);break;case Al:r.depthFunc(r.EQUAL);break;case Rl:r.depthFunc(r.GEQUAL);break;case Cl:r.depthFunc(r.GREATER);break;case Il:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}j=ht}},setLocked:function(ht){D=ht},setClear:function(ht){ft!==ht&&(ct&&(ht=1-ht),r.clearDepth(ht),ft=ht)},reset:function(){D=!1,q=null,j=null,ft=null,ct=!1}}}function i(){let D=!1,ct=null,q=null,j=null,ft=null,ht=null,Ht=null,Te=null,qe=null;return{setTest:function(oe){D||(oe?it(r.STENCIL_TEST):Et(r.STENCIL_TEST))},setMask:function(oe){ct!==oe&&!D&&(r.stencilMask(oe),ct=oe)},setFunc:function(oe,Dn,ti){(q!==oe||j!==Dn||ft!==ti)&&(r.stencilFunc(oe,Dn,ti),q=oe,j=Dn,ft=ti)},setOp:function(oe,Dn,ti){(ht!==oe||Ht!==Dn||Te!==ti)&&(r.stencilOp(oe,Dn,ti),ht=oe,Ht=Dn,Te=ti)},setLocked:function(oe){D=oe},setClear:function(oe){qe!==oe&&(r.clearStencil(oe),qe=oe)},reset:function(){D=!1,ct=null,q=null,j=null,ft=null,ht=null,Ht=null,Te=null,qe=null}}}let s=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},f={},d=new WeakMap,u=[],m=null,v=!1,g=null,p=null,y=null,_=null,x=null,P=null,T=null,E=new xt(0,0,0),R=0,w=!1,M=null,L=null,F=null,O=null,G=null,K=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,Q=0,W=r.getParameter(r.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),X=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),X=Q>=2);let ot=null,dt={},wt=r.getParameter(r.SCISSOR_BOX),Bt=r.getParameter(r.VIEWPORT),re=new Jt().fromArray(wt),Y=new Jt().fromArray(Bt);function tt(D,ct,q,j){let ft=new Uint8Array(4),ht=r.createTexture();r.bindTexture(D,ht),r.texParameteri(D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(D,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ht=0;Ht<q;Ht++)D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY?r.texImage3D(ct,0,r.RGBA,1,1,j,0,r.RGBA,r.UNSIGNED_BYTE,ft):r.texImage2D(ct+Ht,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ft);return ht}let at={};at[r.TEXTURE_2D]=tt(r.TEXTURE_2D,r.TEXTURE_2D,1),at[r.TEXTURE_CUBE_MAP]=tt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[r.TEXTURE_2D_ARRAY]=tt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),at[r.TEXTURE_3D]=tt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),it(r.DEPTH_TEST),o.setFunc(Ws),Zt(!1),$t(bf),it(r.CULL_FACE),k(Xn);function it(D){h[D]!==!0&&(r.enable(D),h[D]=!0)}function Et(D){h[D]!==!1&&(r.disable(D),h[D]=!1)}function It(D,ct){return f[D]!==ct?(r.bindFramebuffer(D,ct),f[D]=ct,D===r.DRAW_FRAMEBUFFER&&(f[r.FRAMEBUFFER]=ct),D===r.FRAMEBUFFER&&(f[r.DRAW_FRAMEBUFFER]=ct),!0):!1}function Wt(D,ct){let q=u,j=!1;if(D){q=d.get(ct),q===void 0&&(q=[],d.set(ct,q));let ft=D.textures;if(q.length!==ft.length||q[0]!==r.COLOR_ATTACHMENT0){for(let ht=0,Ht=ft.length;ht<Ht;ht++)q[ht]=r.COLOR_ATTACHMENT0+ht;q.length=ft.length,j=!0}}else q[0]!==r.BACK&&(q[0]=r.BACK,j=!0);j&&r.drawBuffers(q)}function be(D){return m!==D?(r.useProgram(D),m=D,!0):!1}let Qt={[hi]:r.FUNC_ADD,[Om]:r.FUNC_SUBTRACT,[zm]:r.FUNC_REVERSE_SUBTRACT};Qt[Bm]=r.MIN,Qt[Hm]=r.MAX;let Ee={[Vm]:r.ZERO,[jr]:r.ONE,[Gm]:r.SRC_COLOR,[wl]:r.SRC_ALPHA,[Zm]:r.SRC_ALPHA_SATURATE,[Ym]:r.DST_COLOR,[qm]:r.DST_ALPHA,[Wm]:r.ONE_MINUS_SRC_COLOR,[hs]:r.ONE_MINUS_SRC_ALPHA,[Km]:r.ONE_MINUS_DST_COLOR,[Xm]:r.ONE_MINUS_DST_ALPHA,[$m]:r.CONSTANT_COLOR,[jm]:r.ONE_MINUS_CONSTANT_COLOR,[Jm]:r.CONSTANT_ALPHA,[Qm]:r.ONE_MINUS_CONSTANT_ALPHA};function k(D,ct,q,j,ft,ht,Ht,Te,qe,oe){if(D===Xn){v===!0&&(Et(r.BLEND),v=!1);return}if(v===!1&&(it(r.BLEND),v=!0),D!==$r){if(D!==g||oe!==w){if((p!==hi||x!==hi)&&(r.blendEquation(r.FUNC_ADD),p=hi,x=hi),oe)switch(D){case Bs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ze:r.blendFunc(r.ONE,r.ONE);break;case wf:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Sf:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Bs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ze:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case wf:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Sf:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}y=null,_=null,P=null,T=null,E.set(0,0,0),R=0,g=D,w=oe}return}ft=ft||ct,ht=ht||q,Ht=Ht||j,(ct!==p||ft!==x)&&(r.blendEquationSeparate(Qt[ct],Qt[ft]),p=ct,x=ft),(q!==y||j!==_||ht!==P||Ht!==T)&&(r.blendFuncSeparate(Ee[q],Ee[j],Ee[ht],Ee[Ht]),y=q,_=j,P=ht,T=Ht),(Te.equals(E)===!1||qe!==R)&&(r.blendColor(Te.r,Te.g,Te.b,qe),E.copy(Te),R=qe),g=D,w=!1}function vn(D,ct){D.side===le?Et(r.CULL_FACE):it(r.CULL_FACE);let q=D.side===Ke;ct&&(q=!q),Zt(q),D.blending===Bs&&D.transparent===!1?k(Xn):k(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),s.setMask(D.colorWrite);let j=D.stencilWrite;a.setTest(j),j&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),me(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?it(r.SAMPLE_ALPHA_TO_COVERAGE):Et(r.SAMPLE_ALPHA_TO_COVERAGE)}function Zt(D){M!==D&&(D?r.frontFace(r.CW):r.frontFace(r.CCW),M=D)}function $t(D){D!==km?(it(r.CULL_FACE),D!==L&&(D===bf?r.cullFace(r.BACK):D===Fm?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Et(r.CULL_FACE),L=D}function Pt(D){D!==F&&(X&&r.lineWidth(D),F=D)}function me(D,ct,q){D?(it(r.POLYGON_OFFSET_FILL),(O!==ct||G!==q)&&(r.polygonOffset(ct,q),O=ct,G=q)):Et(r.POLYGON_OFFSET_FILL)}function Ct(D){D?it(r.SCISSOR_TEST):Et(r.SCISSOR_TEST)}function A(D){D===void 0&&(D=r.TEXTURE0+K-1),ot!==D&&(r.activeTexture(D),ot=D)}function b(D,ct,q){q===void 0&&(ot===null?q=r.TEXTURE0+K-1:q=ot);let j=dt[q];j===void 0&&(j={type:void 0,texture:void 0},dt[q]=j),(j.type!==D||j.texture!==ct)&&(ot!==q&&(r.activeTexture(q),ot=q),r.bindTexture(D,ct||at[D]),j.type=D,j.texture=ct)}function B(){let D=dt[ot];D!==void 0&&D.type!==void 0&&(r.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function $(){try{r.compressedTexImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(){try{r.compressedTexImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{r.texSubImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function St(){try{r.texSubImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function lt(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function mt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function te(){try{r.texStorage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function et(){try{r.texStorage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function gt(){try{r.texImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Lt(){try{r.texImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function kt(D){re.equals(D)===!1&&(r.scissor(D.x,D.y,D.z,D.w),re.copy(D))}function vt(D){Y.equals(D)===!1&&(r.viewport(D.x,D.y,D.z,D.w),Y.copy(D))}function jt(D,ct){let q=l.get(ct);q===void 0&&(q=new WeakMap,l.set(ct,q));let j=q.get(D);j===void 0&&(j=r.getUniformBlockIndex(ct,D.name),q.set(D,j))}function qt(D,ct){let j=l.get(ct).get(D);c.get(ct)!==j&&(r.uniformBlockBinding(ct,j,D.__bindingPointIndex),c.set(ct,j))}function fe(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},ot=null,dt={},f={},d=new WeakMap,u=[],m=null,v=!1,g=null,p=null,y=null,_=null,x=null,P=null,T=null,E=new xt(0,0,0),R=0,w=!1,M=null,L=null,F=null,O=null,G=null,re.set(0,0,r.canvas.width,r.canvas.height),Y.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:it,disable:Et,bindFramebuffer:It,drawBuffers:Wt,useProgram:be,setBlending:k,setMaterial:vn,setFlipSided:Zt,setCullFace:$t,setLineWidth:Pt,setPolygonOffset:me,setScissorTest:Ct,activeTexture:A,bindTexture:b,unbindTexture:B,compressedTexImage2D:$,compressedTexImage3D:J,texImage2D:gt,texImage3D:Lt,updateUBOMapping:jt,uniformBlockBinding:qt,texStorage2D:te,texStorage3D:et,texSubImage2D:Z,texSubImage3D:St,compressedTexSubImage2D:lt,compressedTexSubImage3D:mt,scissor:kt,viewport:vt,reset:fe}}function Md(r,t,e,n){let i=A_(n);switch(e){case Yd:return r*t;case Zd:return r*t;case $d:return r*t*2;case ar:return r*t/i.components*i.byteLength;case Fh:return r*t/i.components*i.byteLength;case La:return r*t*2/i.components*i.byteLength;case Oh:return r*t*2/i.components*i.byteLength;case Kd:return r*t*3/i.components*i.byteLength;case sn:return r*t*4/i.components*i.byteLength;case zh:return r*t*4/i.components*i.byteLength;case Qo:case ta:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ea:case na:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ul:case kl:return Math.max(r,16)*Math.max(t,8)/4;case Dl:case Nl:return Math.max(r,8)*Math.max(t,8)/2;case Fl:case Ol:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case zl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Hl:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Vl:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case ql:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Yl:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Kl:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case $l:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case jl:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Jl:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Ql:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case ia:case th:case eh:return Math.ceil(r/4)*Math.ceil(t/4)*16;case jd:case nh:return Math.ceil(r/4)*Math.ceil(t/4)*8;case ih:case sh:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function A_(r){switch(r){case Mn:case Wd:return{byteLength:1,components:1};case zr:case qd:case Tn:return{byteLength:2,components:1};case Nh:case kh:return{byteLength:2,components:4};case mi:case Uh:case zn:return{byteLength:4,components:1};case Xd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function R_(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new At,h=new WeakMap,f,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,b){return u?new OffscreenCanvas(A,b):Br("canvas")}function v(A,b,B){let $=1,J=Ct(A);if((J.width>B||J.height>B)&&($=B/Math.max(J.width,J.height)),$<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Z=Math.floor($*J.width),St=Math.floor($*J.height);f===void 0&&(f=m(Z,St));let lt=b?m(Z,St):f;return lt.width=Z,lt.height=St,lt.getContext("2d").drawImage(A,0,0,Z,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+Z+"x"+St+")."),lt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),A;return A}function g(A){return A.generateMipmaps}function p(A){r.generateMipmap(A)}function y(A){return A.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?r.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function _(A,b,B,$,J=!1){if(A!==null){if(r[A]!==void 0)return r[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Z=b;if(b===r.RED&&(B===r.FLOAT&&(Z=r.R32F),B===r.HALF_FLOAT&&(Z=r.R16F),B===r.UNSIGNED_BYTE&&(Z=r.R8)),b===r.RED_INTEGER&&(B===r.UNSIGNED_BYTE&&(Z=r.R8UI),B===r.UNSIGNED_SHORT&&(Z=r.R16UI),B===r.UNSIGNED_INT&&(Z=r.R32UI),B===r.BYTE&&(Z=r.R8I),B===r.SHORT&&(Z=r.R16I),B===r.INT&&(Z=r.R32I)),b===r.RG&&(B===r.FLOAT&&(Z=r.RG32F),B===r.HALF_FLOAT&&(Z=r.RG16F),B===r.UNSIGNED_BYTE&&(Z=r.RG8)),b===r.RG_INTEGER&&(B===r.UNSIGNED_BYTE&&(Z=r.RG8UI),B===r.UNSIGNED_SHORT&&(Z=r.RG16UI),B===r.UNSIGNED_INT&&(Z=r.RG32UI),B===r.BYTE&&(Z=r.RG8I),B===r.SHORT&&(Z=r.RG16I),B===r.INT&&(Z=r.RG32I)),b===r.RGB_INTEGER&&(B===r.UNSIGNED_BYTE&&(Z=r.RGB8UI),B===r.UNSIGNED_SHORT&&(Z=r.RGB16UI),B===r.UNSIGNED_INT&&(Z=r.RGB32UI),B===r.BYTE&&(Z=r.RGB8I),B===r.SHORT&&(Z=r.RGB16I),B===r.INT&&(Z=r.RGB32I)),b===r.RGBA_INTEGER&&(B===r.UNSIGNED_BYTE&&(Z=r.RGBA8UI),B===r.UNSIGNED_SHORT&&(Z=r.RGBA16UI),B===r.UNSIGNED_INT&&(Z=r.RGBA32UI),B===r.BYTE&&(Z=r.RGBA8I),B===r.SHORT&&(Z=r.RGBA16I),B===r.INT&&(Z=r.RGBA32I)),b===r.RGB&&B===r.UNSIGNED_INT_5_9_9_9_REV&&(Z=r.RGB9_E5),b===r.RGBA){let St=J?Ua:Kt.getTransfer($);B===r.FLOAT&&(Z=r.RGBA32F),B===r.HALF_FLOAT&&(Z=r.RGBA16F),B===r.UNSIGNED_BYTE&&(Z=St===ce?r.SRGB8_ALPHA8:r.RGBA8),B===r.UNSIGNED_SHORT_4_4_4_4&&(Z=r.RGBA4),B===r.UNSIGNED_SHORT_5_5_5_1&&(Z=r.RGB5_A1)}return(Z===r.R16F||Z===r.R32F||Z===r.RG16F||Z===r.RG32F||Z===r.RGBA16F||Z===r.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(A,b){let B;return A?b===null||b===mi||b===Ys?B=r.DEPTH24_STENCIL8:b===zn?B=r.DEPTH32F_STENCIL8:b===zr&&(B=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===mi||b===Ys?B=r.DEPTH_COMPONENT24:b===zn?B=r.DEPTH_COMPONENT32F:b===zr&&(B=r.DEPTH_COMPONENT16),B}function P(A,b){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==ke&&A.minFilter!==we?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function T(A){let b=A.target;b.removeEventListener("dispose",T),R(b),b.isVideoTexture&&h.delete(b)}function E(A){let b=A.target;b.removeEventListener("dispose",E),M(b)}function R(A){let b=n.get(A);if(b.__webglInit===void 0)return;let B=A.source,$=d.get(B);if($){let J=$[b.__cacheKey];J.usedTimes--,J.usedTimes===0&&w(A),Object.keys($).length===0&&d.delete(B)}n.remove(A)}function w(A){let b=n.get(A);r.deleteTexture(b.__webglTexture);let B=A.source,$=d.get(B);delete $[b.__cacheKey],o.memory.textures--}function M(A){let b=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(b.__webglFramebuffer[$]))for(let J=0;J<b.__webglFramebuffer[$].length;J++)r.deleteFramebuffer(b.__webglFramebuffer[$][J]);else r.deleteFramebuffer(b.__webglFramebuffer[$]);b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer[$])}else{if(Array.isArray(b.__webglFramebuffer))for(let $=0;$<b.__webglFramebuffer.length;$++)r.deleteFramebuffer(b.__webglFramebuffer[$]);else r.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&r.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let $=0;$<b.__webglColorRenderbuffer.length;$++)b.__webglColorRenderbuffer[$]&&r.deleteRenderbuffer(b.__webglColorRenderbuffer[$]);b.__webglDepthRenderbuffer&&r.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let B=A.textures;for(let $=0,J=B.length;$<J;$++){let Z=n.get(B[$]);Z.__webglTexture&&(r.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(B[$])}n.remove(A)}let L=0;function F(){L=0}function O(){let A=L;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),L+=1,A}function G(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function K(A,b){let B=n.get(A);if(A.isVideoTexture&&Pt(A),A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){let $=A.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(B,A,b);return}}e.bindTexture(r.TEXTURE_2D,B.__webglTexture,r.TEXTURE0+b)}function X(A,b){let B=n.get(A);if(A.version>0&&B.__version!==A.version){Y(B,A,b);return}e.bindTexture(r.TEXTURE_2D_ARRAY,B.__webglTexture,r.TEXTURE0+b)}function Q(A,b){let B=n.get(A);if(A.version>0&&B.__version!==A.version){Y(B,A,b);return}e.bindTexture(r.TEXTURE_3D,B.__webglTexture,r.TEXTURE0+b)}function W(A,b){let B=n.get(A);if(A.version>0&&B.__version!==A.version){tt(B,A,b);return}e.bindTexture(r.TEXTURE_CUBE_MAP,B.__webglTexture,r.TEXTURE0+b)}let ot={[hn]:r.REPEAT,[fi]:r.CLAMP_TO_EDGE,[Or]:r.MIRRORED_REPEAT},dt={[ke]:r.NEAREST,[Dh]:r.NEAREST_MIPMAP_NEAREST,[Os]:r.NEAREST_MIPMAP_LINEAR,[we]:r.LINEAR,[Ur]:r.LINEAR_MIPMAP_NEAREST,[ln]:r.LINEAR_MIPMAP_LINEAR},wt={[d0]:r.NEVER,[y0]:r.ALWAYS,[p0]:r.LESS,[tp]:r.LEQUAL,[m0]:r.EQUAL,[x0]:r.GEQUAL,[g0]:r.GREATER,[v0]:r.NOTEQUAL};function Bt(A,b){if(b.type===zn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===we||b.magFilter===Ur||b.magFilter===Os||b.magFilter===ln||b.minFilter===we||b.minFilter===Ur||b.minFilter===Os||b.minFilter===ln)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(A,r.TEXTURE_WRAP_S,ot[b.wrapS]),r.texParameteri(A,r.TEXTURE_WRAP_T,ot[b.wrapT]),(A===r.TEXTURE_3D||A===r.TEXTURE_2D_ARRAY)&&r.texParameteri(A,r.TEXTURE_WRAP_R,ot[b.wrapR]),r.texParameteri(A,r.TEXTURE_MAG_FILTER,dt[b.magFilter]),r.texParameteri(A,r.TEXTURE_MIN_FILTER,dt[b.minFilter]),b.compareFunction&&(r.texParameteri(A,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(A,r.TEXTURE_COMPARE_FUNC,wt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===ke||b.minFilter!==Os&&b.minFilter!==ln||b.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");r.texParameterf(A,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function re(A,b){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",T));let $=b.source,J=d.get($);J===void 0&&(J={},d.set($,J));let Z=G(b);if(Z!==A.__cacheKey){J[Z]===void 0&&(J[Z]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,B=!0),J[Z].usedTimes++;let St=J[A.__cacheKey];St!==void 0&&(J[A.__cacheKey].usedTimes--,St.usedTimes===0&&w(b)),A.__cacheKey=Z,A.__webglTexture=J[Z].texture}return B}function Y(A,b,B){let $=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&($=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&($=r.TEXTURE_3D);let J=re(A,b),Z=b.source;e.bindTexture($,A.__webglTexture,r.TEXTURE0+B);let St=n.get(Z);if(Z.version!==St.__version||J===!0){e.activeTexture(r.TEXTURE0+B);let lt=Kt.getPrimaries(Kt.workingColorSpace),mt=b.colorSpace===Ni?null:Kt.getPrimaries(b.colorSpace),te=b.colorSpace===Ni||lt===mt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let et=v(b.image,!1,i.maxTextureSize);et=me(b,et);let gt=s.convert(b.format,b.colorSpace),Lt=s.convert(b.type),kt=_(b.internalFormat,gt,Lt,b.colorSpace,b.isVideoTexture);Bt($,b);let vt,jt=b.mipmaps,qt=b.isVideoTexture!==!0,fe=St.__version===void 0||J===!0,D=Z.dataReady,ct=P(b,et);if(b.isDepthTexture)kt=x(b.format===Ks,b.type),fe&&(qt?e.texStorage2D(r.TEXTURE_2D,1,kt,et.width,et.height):e.texImage2D(r.TEXTURE_2D,0,kt,et.width,et.height,0,gt,Lt,null));else if(b.isDataTexture)if(jt.length>0){qt&&fe&&e.texStorage2D(r.TEXTURE_2D,ct,kt,jt[0].width,jt[0].height);for(let q=0,j=jt.length;q<j;q++)vt=jt[q],qt?D&&e.texSubImage2D(r.TEXTURE_2D,q,0,0,vt.width,vt.height,gt,Lt,vt.data):e.texImage2D(r.TEXTURE_2D,q,kt,vt.width,vt.height,0,gt,Lt,vt.data);b.generateMipmaps=!1}else qt?(fe&&e.texStorage2D(r.TEXTURE_2D,ct,kt,et.width,et.height),D&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,et.width,et.height,gt,Lt,et.data)):e.texImage2D(r.TEXTURE_2D,0,kt,et.width,et.height,0,gt,Lt,et.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){qt&&fe&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ct,kt,jt[0].width,jt[0].height,et.depth);for(let q=0,j=jt.length;q<j;q++)if(vt=jt[q],b.format!==sn)if(gt!==null)if(qt){if(D)if(b.layerUpdates.size>0){let ft=Md(vt.width,vt.height,b.format,b.type);for(let ht of b.layerUpdates){let Ht=vt.data.subarray(ht*ft/vt.data.BYTES_PER_ELEMENT,(ht+1)*ft/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,q,0,0,ht,vt.width,vt.height,1,gt,Ht)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,q,0,0,0,vt.width,vt.height,et.depth,gt,vt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,q,kt,vt.width,vt.height,et.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qt?D&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,q,0,0,0,vt.width,vt.height,et.depth,gt,Lt,vt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,q,kt,vt.width,vt.height,et.depth,0,gt,Lt,vt.data)}else{qt&&fe&&e.texStorage2D(r.TEXTURE_2D,ct,kt,jt[0].width,jt[0].height);for(let q=0,j=jt.length;q<j;q++)vt=jt[q],b.format!==sn?gt!==null?qt?D&&e.compressedTexSubImage2D(r.TEXTURE_2D,q,0,0,vt.width,vt.height,gt,vt.data):e.compressedTexImage2D(r.TEXTURE_2D,q,kt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?D&&e.texSubImage2D(r.TEXTURE_2D,q,0,0,vt.width,vt.height,gt,Lt,vt.data):e.texImage2D(r.TEXTURE_2D,q,kt,vt.width,vt.height,0,gt,Lt,vt.data)}else if(b.isDataArrayTexture)if(qt){if(fe&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ct,kt,et.width,et.height,et.depth),D)if(b.layerUpdates.size>0){let q=Md(et.width,et.height,b.format,b.type);for(let j of b.layerUpdates){let ft=et.data.subarray(j*q/et.data.BYTES_PER_ELEMENT,(j+1)*q/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,j,et.width,et.height,1,gt,Lt,ft)}b.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,gt,Lt,et.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,kt,et.width,et.height,et.depth,0,gt,Lt,et.data);else if(b.isData3DTexture)qt?(fe&&e.texStorage3D(r.TEXTURE_3D,ct,kt,et.width,et.height,et.depth),D&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,gt,Lt,et.data)):e.texImage3D(r.TEXTURE_3D,0,kt,et.width,et.height,et.depth,0,gt,Lt,et.data);else if(b.isFramebufferTexture){if(fe)if(qt)e.texStorage2D(r.TEXTURE_2D,ct,kt,et.width,et.height);else{let q=et.width,j=et.height;for(let ft=0;ft<ct;ft++)e.texImage2D(r.TEXTURE_2D,ft,kt,q,j,0,gt,Lt,null),q>>=1,j>>=1}}else if(jt.length>0){if(qt&&fe){let q=Ct(jt[0]);e.texStorage2D(r.TEXTURE_2D,ct,kt,q.width,q.height)}for(let q=0,j=jt.length;q<j;q++)vt=jt[q],qt?D&&e.texSubImage2D(r.TEXTURE_2D,q,0,0,gt,Lt,vt):e.texImage2D(r.TEXTURE_2D,q,kt,gt,Lt,vt);b.generateMipmaps=!1}else if(qt){if(fe){let q=Ct(et);e.texStorage2D(r.TEXTURE_2D,ct,kt,q.width,q.height)}D&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,gt,Lt,et)}else e.texImage2D(r.TEXTURE_2D,0,kt,gt,Lt,et);g(b)&&p($),St.__version=Z.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function tt(A,b,B){if(b.image.length!==6)return;let $=re(A,b),J=b.source;e.bindTexture(r.TEXTURE_CUBE_MAP,A.__webglTexture,r.TEXTURE0+B);let Z=n.get(J);if(J.version!==Z.__version||$===!0){e.activeTexture(r.TEXTURE0+B);let St=Kt.getPrimaries(Kt.workingColorSpace),lt=b.colorSpace===Ni?null:Kt.getPrimaries(b.colorSpace),mt=b.colorSpace===Ni||St===lt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let te=b.isCompressedTexture||b.image[0].isCompressedTexture,et=b.image[0]&&b.image[0].isDataTexture,gt=[];for(let j=0;j<6;j++)!te&&!et?gt[j]=v(b.image[j],!0,i.maxCubemapSize):gt[j]=et?b.image[j].image:b.image[j],gt[j]=me(b,gt[j]);let Lt=gt[0],kt=s.convert(b.format,b.colorSpace),vt=s.convert(b.type),jt=_(b.internalFormat,kt,vt,b.colorSpace),qt=b.isVideoTexture!==!0,fe=Z.__version===void 0||$===!0,D=J.dataReady,ct=P(b,Lt);Bt(r.TEXTURE_CUBE_MAP,b);let q;if(te){qt&&fe&&e.texStorage2D(r.TEXTURE_CUBE_MAP,ct,jt,Lt.width,Lt.height);for(let j=0;j<6;j++){q=gt[j].mipmaps;for(let ft=0;ft<q.length;ft++){let ht=q[ft];b.format!==sn?kt!==null?qt?D&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft,0,0,ht.width,ht.height,kt,ht.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft,jt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?D&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft,0,0,ht.width,ht.height,kt,vt,ht.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft,jt,ht.width,ht.height,0,kt,vt,ht.data)}}}else{if(q=b.mipmaps,qt&&fe){q.length>0&&ct++;let j=Ct(gt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,ct,jt,j.width,j.height)}for(let j=0;j<6;j++)if(et){qt?D&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,gt[j].width,gt[j].height,kt,vt,gt[j].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,jt,gt[j].width,gt[j].height,0,kt,vt,gt[j].data);for(let ft=0;ft<q.length;ft++){let Ht=q[ft].image[j].image;qt?D&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft+1,0,0,Ht.width,Ht.height,kt,vt,Ht.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft+1,jt,Ht.width,Ht.height,0,kt,vt,Ht.data)}}else{qt?D&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,kt,vt,gt[j]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,jt,kt,vt,gt[j]);for(let ft=0;ft<q.length;ft++){let ht=q[ft];qt?D&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft+1,0,0,kt,vt,ht.image[j]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft+1,jt,kt,vt,ht.image[j])}}}g(b)&&p(r.TEXTURE_CUBE_MAP),Z.__version=J.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function at(A,b,B,$,J,Z){let St=s.convert(B.format,B.colorSpace),lt=s.convert(B.type),mt=_(B.internalFormat,St,lt,B.colorSpace),te=n.get(b),et=n.get(B);if(et.__renderTarget=b,!te.__hasExternalTextures){let gt=Math.max(1,b.width>>Z),Lt=Math.max(1,b.height>>Z);J===r.TEXTURE_3D||J===r.TEXTURE_2D_ARRAY?e.texImage3D(J,Z,mt,gt,Lt,b.depth,0,St,lt,null):e.texImage2D(J,Z,mt,gt,Lt,0,St,lt,null)}e.bindFramebuffer(r.FRAMEBUFFER,A),$t(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,$,J,et.__webglTexture,0,Zt(b)):(J===r.TEXTURE_2D||J>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,$,J,et.__webglTexture,Z),e.bindFramebuffer(r.FRAMEBUFFER,null)}function it(A,b,B){if(r.bindRenderbuffer(r.RENDERBUFFER,A),b.depthBuffer){let $=b.depthTexture,J=$&&$.isDepthTexture?$.type:null,Z=x(b.stencilBuffer,J),St=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,lt=Zt(b);$t(b)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,lt,Z,b.width,b.height):B?r.renderbufferStorageMultisample(r.RENDERBUFFER,lt,Z,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,Z,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,St,r.RENDERBUFFER,A)}else{let $=b.textures;for(let J=0;J<$.length;J++){let Z=$[J],St=s.convert(Z.format,Z.colorSpace),lt=s.convert(Z.type),mt=_(Z.internalFormat,St,lt,Z.colorSpace),te=Zt(b);B&&$t(b)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,te,mt,b.width,b.height):$t(b)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,te,mt,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,mt,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Et(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(b.depthTexture);$.__renderTarget=b,(!$.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),K(b.depthTexture,0);let J=$.__webglTexture,Z=Zt(b);if(b.depthTexture.format===Hs)$t(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,J,0,Z):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,J,0);else if(b.depthTexture.format===Ks)$t(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,J,0,Z):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function It(A){let b=n.get(A),B=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let $=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),$){let J=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,$.removeEventListener("dispose",J)};$.addEventListener("dispose",J),b.__depthDisposeCallback=J}b.__boundDepthTexture=$}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Et(b.__webglFramebuffer,A)}else if(B){b.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[$]),b.__webglDepthbuffer[$]===void 0)b.__webglDepthbuffer[$]=r.createRenderbuffer(),it(b.__webglDepthbuffer[$],A,!1);else{let J=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer[$];r.bindRenderbuffer(r.RENDERBUFFER,Z),r.framebufferRenderbuffer(r.FRAMEBUFFER,J,r.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=r.createRenderbuffer(),it(b.__webglDepthbuffer,A,!1);else{let $=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,J=b.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,J),r.framebufferRenderbuffer(r.FRAMEBUFFER,$,r.RENDERBUFFER,J)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Wt(A,b,B){let $=n.get(A);b!==void 0&&at($.__webglFramebuffer,A,A.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),B!==void 0&&It(A)}function be(A){let b=A.texture,B=n.get(A),$=n.get(b);A.addEventListener("dispose",E);let J=A.textures,Z=A.isWebGLCubeRenderTarget===!0,St=J.length>1;if(St||($.__webglTexture===void 0&&($.__webglTexture=r.createTexture()),$.__version=b.version,o.memory.textures++),Z){B.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer[lt]=[];for(let mt=0;mt<b.mipmaps.length;mt++)B.__webglFramebuffer[lt][mt]=r.createFramebuffer()}else B.__webglFramebuffer[lt]=r.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer=[];for(let lt=0;lt<b.mipmaps.length;lt++)B.__webglFramebuffer[lt]=r.createFramebuffer()}else B.__webglFramebuffer=r.createFramebuffer();if(St)for(let lt=0,mt=J.length;lt<mt;lt++){let te=n.get(J[lt]);te.__webglTexture===void 0&&(te.__webglTexture=r.createTexture(),o.memory.textures++)}if(A.samples>0&&$t(A)===!1){B.__webglMultisampledFramebuffer=r.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let lt=0;lt<J.length;lt++){let mt=J[lt];B.__webglColorRenderbuffer[lt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,B.__webglColorRenderbuffer[lt]);let te=s.convert(mt.format,mt.colorSpace),et=s.convert(mt.type),gt=_(mt.internalFormat,te,et,mt.colorSpace,A.isXRRenderTarget===!0),Lt=Zt(A);r.renderbufferStorageMultisample(r.RENDERBUFFER,Lt,gt,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+lt,r.RENDERBUFFER,B.__webglColorRenderbuffer[lt])}r.bindRenderbuffer(r.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=r.createRenderbuffer(),it(B.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Z){e.bindTexture(r.TEXTURE_CUBE_MAP,$.__webglTexture),Bt(r.TEXTURE_CUBE_MAP,b);for(let lt=0;lt<6;lt++)if(b.mipmaps&&b.mipmaps.length>0)for(let mt=0;mt<b.mipmaps.length;mt++)at(B.__webglFramebuffer[lt][mt],A,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,mt);else at(B.__webglFramebuffer[lt],A,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);g(b)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let lt=0,mt=J.length;lt<mt;lt++){let te=J[lt],et=n.get(te);e.bindTexture(r.TEXTURE_2D,et.__webglTexture),Bt(r.TEXTURE_2D,te),at(B.__webglFramebuffer,A,te,r.COLOR_ATTACHMENT0+lt,r.TEXTURE_2D,0),g(te)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let lt=r.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(lt=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(lt,$.__webglTexture),Bt(lt,b),b.mipmaps&&b.mipmaps.length>0)for(let mt=0;mt<b.mipmaps.length;mt++)at(B.__webglFramebuffer[mt],A,b,r.COLOR_ATTACHMENT0,lt,mt);else at(B.__webglFramebuffer,A,b,r.COLOR_ATTACHMENT0,lt,0);g(b)&&p(lt),e.unbindTexture()}A.depthBuffer&&It(A)}function Qt(A){let b=A.textures;for(let B=0,$=b.length;B<$;B++){let J=b[B];if(g(J)){let Z=y(A),St=n.get(J).__webglTexture;e.bindTexture(Z,St),p(Z),e.unbindTexture()}}}let Ee=[],k=[];function vn(A){if(A.samples>0){if($t(A)===!1){let b=A.textures,B=A.width,$=A.height,J=r.COLOR_BUFFER_BIT,Z=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,St=n.get(A),lt=b.length>1;if(lt)for(let mt=0;mt<b.length;mt++)e.bindFramebuffer(r.FRAMEBUFFER,St.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+mt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,St.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+mt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let mt=0;mt<b.length;mt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(J|=r.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(J|=r.STENCIL_BUFFER_BIT)),lt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,St.__webglColorRenderbuffer[mt]);let te=n.get(b[mt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,te,0)}r.blitFramebuffer(0,0,B,$,0,0,B,$,J,r.NEAREST),c===!0&&(Ee.length=0,k.length=0,Ee.push(r.COLOR_ATTACHMENT0+mt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Ee.push(Z),k.push(Z),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,k)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Ee))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),lt)for(let mt=0;mt<b.length;mt++){e.bindFramebuffer(r.FRAMEBUFFER,St.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+mt,r.RENDERBUFFER,St.__webglColorRenderbuffer[mt]);let te=n.get(b[mt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,St.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+mt,r.TEXTURE_2D,te,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let b=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}}function Zt(A){return Math.min(i.maxSamples,A.samples)}function $t(A){let b=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Pt(A){let b=o.render.frame;h.get(A)!==b&&(h.set(A,b),A.update())}function me(A,b){let B=A.colorSpace,$=A.format,J=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==ze&&B!==Ni&&(Kt.getTransfer(B)===ce?($!==sn||J!==Mn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),b}function Ct(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=F,this.setTexture2D=K,this.setTexture2DArray=X,this.setTexture3D=Q,this.setTextureCube=W,this.rebindTextures=Wt,this.setupRenderTarget=be,this.updateRenderTargetMipmap=Qt,this.updateMultisampleRenderTarget=vn,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=at,this.useMultisampledRTT=$t}function C_(r,t){function e(n,i=Ni){let s,o=Kt.getTransfer(i);if(n===Mn)return r.UNSIGNED_BYTE;if(n===Nh)return r.UNSIGNED_SHORT_4_4_4_4;if(n===kh)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Xd)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Wd)return r.BYTE;if(n===qd)return r.SHORT;if(n===zr)return r.UNSIGNED_SHORT;if(n===Uh)return r.INT;if(n===mi)return r.UNSIGNED_INT;if(n===zn)return r.FLOAT;if(n===Tn)return r.HALF_FLOAT;if(n===Yd)return r.ALPHA;if(n===Kd)return r.RGB;if(n===sn)return r.RGBA;if(n===Zd)return r.LUMINANCE;if(n===$d)return r.LUMINANCE_ALPHA;if(n===Hs)return r.DEPTH_COMPONENT;if(n===Ks)return r.DEPTH_STENCIL;if(n===ar)return r.RED;if(n===Fh)return r.RED_INTEGER;if(n===La)return r.RG;if(n===Oh)return r.RG_INTEGER;if(n===zh)return r.RGBA_INTEGER;if(n===Qo||n===ta||n===ea||n===na)if(o===ce)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Qo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ta)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ea)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===na)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Qo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ta)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ea)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===na)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Dl||n===Ul||n===Nl||n===kl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Dl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ul)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Nl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===kl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fl||n===Ol||n===zl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Fl||n===Ol)return o===ce?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===zl)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Bl||n===Hl||n===Vl||n===Gl||n===Wl||n===ql||n===Xl||n===Yl||n===Kl||n===Zl||n===$l||n===jl||n===Jl||n===Ql)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Bl)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hl)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vl)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gl)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wl)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ql)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xl)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yl)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Kl)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zl)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$l)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jl)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jl)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ql)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ia||n===th||n===eh)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===ia)return o===ce?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===th)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===eh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jd||n===nh||n===ih||n===sh)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===ia)return s.COMPRESSED_RED_RGTC1_EXT;if(n===nh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ih)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ys?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var vh=class extends Pe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Qe=class extends xe{constructor(){super(),this.isGroup=!0,this.type="Group"}},I_={type:"move"},Fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,m=.005;l.inputState.pinching&&d>u+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=u-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(I_)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Qe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},P_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,L_=`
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

}`,xh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new Fe,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ue({vertexShader:P_,fragmentShader:L_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Dt(new pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yh=class extends Fi{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,d=null,u=null,m=null,v=new xh,g=e.getContextAttributes(),p=null,y=null,_=[],x=[],P=new At,T=null,E=new Pe;E.viewport=new Jt;let R=new Pe;R.viewport=new Jt;let w=[E,R],M=new vh,L=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let tt=_[Y];return tt===void 0&&(tt=new Fr,_[Y]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(Y){let tt=_[Y];return tt===void 0&&(tt=new Fr,_[Y]=tt),tt.getGripSpace()},this.getHand=function(Y){let tt=_[Y];return tt===void 0&&(tt=new Fr,_[Y]=tt),tt.getHandSpace()};function O(Y){let tt=x.indexOf(Y.inputSource);if(tt===-1)return;let at=_[tt];at!==void 0&&(at.update(Y.inputSource,Y.frame,l||o),at.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",K);for(let Y=0;Y<_.length;Y++){let tt=x[Y];tt!==null&&(x[Y]=null,_[Y].disconnect(tt))}L=null,F=null,v.reset(),t.setRenderTarget(p),u=null,d=null,f=null,i=null,y=null,re.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",G),i.addEventListener("inputsourceschange",K),g.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(P),i.renderState.layers===void 0){let tt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,e,tt),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new un(u.framebufferWidth,u.framebufferHeight,{format:sn,type:Mn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let tt=null,at=null,it=null;g.depth&&(it=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=g.stencil?Ks:Hs,at=g.stencil?Ys:mi);let Et={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:s};f=new XRWebGLBinding(i,e),d=f.createProjectionLayer(Et),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new un(d.textureWidth,d.textureHeight,{format:sn,type:Mn,depthTexture:new nr(d.textureWidth,d.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),re.setContext(i),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function K(Y){for(let tt=0;tt<Y.removed.length;tt++){let at=Y.removed[tt],it=x.indexOf(at);it>=0&&(x[it]=null,_[it].disconnect(at))}for(let tt=0;tt<Y.added.length;tt++){let at=Y.added[tt],it=x.indexOf(at);if(it===-1){for(let It=0;It<_.length;It++)if(It>=x.length){x.push(at),it=It;break}else if(x[It]===null){x[It]=at,it=It;break}if(it===-1)break}let Et=_[it];Et&&Et.connect(at)}}let X=new I,Q=new I;function W(Y,tt,at){X.setFromMatrixPosition(tt.matrixWorld),Q.setFromMatrixPosition(at.matrixWorld);let it=X.distanceTo(Q),Et=tt.projectionMatrix.elements,It=at.projectionMatrix.elements,Wt=Et[14]/(Et[10]-1),be=Et[14]/(Et[10]+1),Qt=(Et[9]+1)/Et[5],Ee=(Et[9]-1)/Et[5],k=(Et[8]-1)/Et[0],vn=(It[8]+1)/It[0],Zt=Wt*k,$t=Wt*vn,Pt=it/(-k+vn),me=Pt*-k;if(tt.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(me),Y.translateZ(Pt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Et[10]===-1)Y.projectionMatrix.copy(tt.projectionMatrix),Y.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let Ct=Wt+Pt,A=be+Pt,b=Zt-me,B=$t+(it-me),$=Qt*be/A*Ct,J=Ee*be/A*Ct;Y.projectionMatrix.makePerspective(b,B,$,J,Ct,A),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ot(Y,tt){tt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(tt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let tt=Y.near,at=Y.far;v.texture!==null&&(v.depthNear>0&&(tt=v.depthNear),v.depthFar>0&&(at=v.depthFar)),M.near=R.near=E.near=tt,M.far=R.far=E.far=at,(L!==M.near||F!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,F=M.far),E.layers.mask=Y.layers.mask|2,R.layers.mask=Y.layers.mask|4,M.layers.mask=E.layers.mask|R.layers.mask;let it=Y.parent,Et=M.cameras;ot(M,it);for(let It=0;It<Et.length;It++)ot(Et[It],it);Et.length===2?W(M,E,R):M.projectionMatrix.copy(E.projectionMatrix),dt(Y,M,it)};function dt(Y,tt,at){at===null?Y.matrix.copy(tt.matrixWorld):(Y.matrix.copy(at.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(tt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(tt.projectionMatrix),Y.projectionMatrixInverse.copy(tt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=js*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let wt=null;function Bt(Y,tt){if(h=tt.getViewerPose(l||o),m=tt,h!==null){let at=h.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let it=!1;at.length!==M.cameras.length&&(M.cameras.length=0,it=!0);for(let It=0;It<at.length;It++){let Wt=at[It],be=null;if(u!==null)be=u.getViewport(Wt);else{let Ee=f.getViewSubImage(d,Wt);be=Ee.viewport,It===0&&(t.setRenderTargetTextures(y,Ee.colorTexture,d.ignoreDepthValues?void 0:Ee.depthStencilTexture),t.setRenderTarget(y))}let Qt=w[It];Qt===void 0&&(Qt=new Pe,Qt.layers.enable(It),Qt.viewport=new Jt,w[It]=Qt),Qt.matrix.fromArray(Wt.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(Wt.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(be.x,be.y,be.width,be.height),It===0&&(M.matrix.copy(Qt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),it===!0&&M.cameras.push(Qt)}let Et=i.enabledFeatures;if(Et&&Et.includes("depth-sensing")){let It=f.getDepthInformation(at[0]);It&&It.isValid&&It.texture&&v.init(t,It,i.renderState)}}for(let at=0;at<_.length;at++){let it=x[at],Et=_[at];it!==null&&Et!==void 0&&Et.update(it,tt,l||o)}wt&&wt(Y,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),m=null}let re=new rp;re.setAnimationLoop(Bt),this.setAnimationLoop=function(Y){wt=Y},this.dispose=function(){}}},os=new rn,D_=new Rt;function U_(r,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,sp(r)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,y,_,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),f(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p)):p.isMeshStandardMaterial?(s(g,p),d(g,p),p.isMeshPhysicalMaterial&&u(g,p,x)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),v(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,y,_):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ke&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ke&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=t.get(p),_=y.envMap,x=y.envMapRotation;_&&(g.envMap.value=_,os.copy(x),os.x*=-1,os.y*=-1,os.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),g.envMapRotation.value.setFromMatrix4(D_.makeRotationFromEuler(os)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=_*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function u(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ke&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function N_(r,t,e,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,_){let x=_.program;n.uniformBlockBinding(y,x)}function l(y,_){let x=i[y.id];x===void 0&&(m(y),x=h(y),i[y.id]=x,y.addEventListener("dispose",g));let P=_.program;n.updateUBOMapping(y,P);let T=t.render.frame;s[y.id]!==T&&(d(y),s[y.id]=T)}function h(y){let _=f();y.__bindingPointIndex=_;let x=r.createBuffer(),P=y.__size,T=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,P,T),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,_,x),x}function f(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let _=i[y.id],x=y.uniforms,P=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,_);for(let T=0,E=x.length;T<E;T++){let R=Array.isArray(x[T])?x[T]:[x[T]];for(let w=0,M=R.length;w<M;w++){let L=R[w];if(u(L,T,w,P)===!0){let F=L.__offset,O=Array.isArray(L.value)?L.value:[L.value],G=0;for(let K=0;K<O.length;K++){let X=O[K],Q=v(X);typeof X=="number"||typeof X=="boolean"?(L.__data[0]=X,r.bufferSubData(r.UNIFORM_BUFFER,F+G,L.__data)):X.isMatrix3?(L.__data[0]=X.elements[0],L.__data[1]=X.elements[1],L.__data[2]=X.elements[2],L.__data[3]=0,L.__data[4]=X.elements[3],L.__data[5]=X.elements[4],L.__data[6]=X.elements[5],L.__data[7]=0,L.__data[8]=X.elements[6],L.__data[9]=X.elements[7],L.__data[10]=X.elements[8],L.__data[11]=0):(X.toArray(L.__data,G),G+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,F,L.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function u(y,_,x,P){let T=y.value,E=_+"_"+x;if(P[E]===void 0)return typeof T=="number"||typeof T=="boolean"?P[E]=T:P[E]=T.clone(),!0;{let R=P[E];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return P[E]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function m(y){let _=y.uniforms,x=0,P=16;for(let E=0,R=_.length;E<R;E++){let w=Array.isArray(_[E])?_[E]:[_[E]];for(let M=0,L=w.length;M<L;M++){let F=w[M],O=Array.isArray(F.value)?F.value:[F.value];for(let G=0,K=O.length;G<K;G++){let X=O[G],Q=v(X),W=x%P,ot=W%Q.boundary,dt=W+ot;x+=ot,dt!==0&&P-dt<Q.storage&&(x+=P-dt),F.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=x,x+=Q.storage}}}let T=x%P;return T>0&&(x+=P-T),y.__size=x,y.__cache={},this}function v(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function g(y){let _=y.target;_.removeEventListener("dispose",g);let x=o.indexOf(_.__bindingPointIndex);o.splice(x,1),r.deleteBuffer(i[_.id]),delete i[_.id],delete s[_.id]}function p(){for(let y in i)r.deleteBuffer(i[y]);o=[],i={},s={}}return{bind:c,update:l,dispose:p}}var fa=class{constructor(t={}){let{canvas:e=k0(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;let m=new Uint32Array(4),v=new Int32Array(4),g=null,p=null,y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ie,this.toneMapping=Yn,this.toneMappingExposure=1;let x=this,P=!1,T=0,E=0,R=null,w=-1,M=null,L=new Jt,F=new Jt,O=null,G=new xt(0),K=0,X=e.width,Q=e.height,W=1,ot=null,dt=null,wt=new Jt(0,0,X,Q),Bt=new Jt(0,0,X,Q),re=!1,Y=new us,tt=!1,at=!1,it=new Rt,Et=new Rt,It=new I,Wt=new Jt,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qt=!1;function Ee(){return R===null?W:1}let k=n;function vn(S,U){return e.getContext(S,U)}try{let S={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",ht,!1),k===null){let U="webgl2";if(k=vn(U,S),k===null)throw vn(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Zt,$t,Pt,me,Ct,A,b,B,$,J,Z,St,lt,mt,te,et,gt,Lt,kt,vt,jt,qt,fe,D;function ct(){Zt=new jx(k),Zt.init(),qt=new C_(k,Zt),$t=new qx(k,Zt,t,qt),Pt=new E_(k,Zt),$t.reverseDepthBuffer&&d&&Pt.buffers.depth.setReversed(!0),me=new ty(k),Ct=new d_,A=new R_(k,Zt,Pt,Ct,$t,qt,me),b=new Yx(x),B=new $x(x),$=new ag(k),fe=new Gx(k,$),J=new Jx(k,$,me,fe),Z=new ny(k,J,$,me),kt=new ey(k,$t,A),et=new Xx(Ct),St=new f_(x,b,B,Zt,$t,fe,et),lt=new U_(x,Ct),mt=new m_,te=new M_(Zt),Lt=new Vx(x,b,B,Pt,Z,u,c),gt=new S_(x,Z,$t),D=new N_(k,me,$t,Pt),vt=new Wx(k,Zt,me),jt=new Qx(k,Zt,me),me.programs=St.programs,x.capabilities=$t,x.extensions=Zt,x.properties=Ct,x.renderLists=mt,x.shadowMap=gt,x.state=Pt,x.info=me}ct();let q=new yh(x,k);this.xr=q,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let S=Zt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Zt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(S){S!==void 0&&(W=S,this.setSize(X,Q,!1))},this.getSize=function(S){return S.set(X,Q)},this.setSize=function(S,U,H=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=S,Q=U,e.width=Math.floor(S*W),e.height=Math.floor(U*W),H===!0&&(e.style.width=S+"px",e.style.height=U+"px"),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(X*W,Q*W).floor()},this.setDrawingBufferSize=function(S,U,H){X=S,Q=U,W=H,e.width=Math.floor(S*H),e.height=Math.floor(U*H),this.setViewport(0,0,S,U)},this.getCurrentViewport=function(S){return S.copy(L)},this.getViewport=function(S){return S.copy(wt)},this.setViewport=function(S,U,H,V){S.isVector4?wt.set(S.x,S.y,S.z,S.w):wt.set(S,U,H,V),Pt.viewport(L.copy(wt).multiplyScalar(W).round())},this.getScissor=function(S){return S.copy(Bt)},this.setScissor=function(S,U,H,V){S.isVector4?Bt.set(S.x,S.y,S.z,S.w):Bt.set(S,U,H,V),Pt.scissor(F.copy(Bt).multiplyScalar(W).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(S){Pt.setScissorTest(re=S)},this.setOpaqueSort=function(S){ot=S},this.setTransparentSort=function(S){dt=S},this.getClearColor=function(S){return S.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor.apply(Lt,arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha.apply(Lt,arguments)},this.clear=function(S=!0,U=!0,H=!0){let V=0;if(S){let N=!1;if(R!==null){let nt=R.texture.format;N=nt===zh||nt===Oh||nt===Fh}if(N){let nt=R.texture.type,ut=nt===Mn||nt===mi||nt===zr||nt===Ys||nt===Nh||nt===kh,_t=Lt.getClearColor(),Mt=Lt.getClearAlpha(),zt=_t.r,Vt=_t.g,bt=_t.b;ut?(m[0]=zt,m[1]=Vt,m[2]=bt,m[3]=Mt,k.clearBufferuiv(k.COLOR,0,m)):(v[0]=zt,v[1]=Vt,v[2]=bt,v[3]=Mt,k.clearBufferiv(k.COLOR,0,v))}else V|=k.COLOR_BUFFER_BIT}U&&(V|=k.DEPTH_BUFFER_BIT),H&&(V|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),mt.dispose(),te.dispose(),Ct.dispose(),b.dispose(),B.dispose(),Z.dispose(),fe.dispose(),D.dispose(),St.dispose(),q.dispose(),q.removeEventListener("sessionstart",df),q.removeEventListener("sessionend",pf),ts.stop()};function j(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function ft(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let S=me.autoReset,U=gt.enabled,H=gt.autoUpdate,V=gt.needsUpdate,N=gt.type;ct(),me.autoReset=S,gt.enabled=U,gt.autoUpdate=H,gt.needsUpdate=V,gt.type=N}function ht(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Ht(S){let U=S.target;U.removeEventListener("dispose",Ht),Te(U)}function Te(S){qe(S),Ct.remove(S)}function qe(S){let U=Ct.get(S).programs;U!==void 0&&(U.forEach(function(H){St.releaseProgram(H)}),S.isShaderMaterial&&St.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,H,V,N,nt){U===null&&(U=be);let ut=N.isMesh&&N.matrixWorld.determinant()<0,_t=Lm(S,U,H,V,N);Pt.setMaterial(V,ut);let Mt=H.index,zt=1;if(V.wireframe===!0){if(Mt=J.getWireframeAttribute(H),Mt===void 0)return;zt=2}let Vt=H.drawRange,bt=H.attributes.position,ee=Vt.start*zt,de=(Vt.start+Vt.count)*zt;nt!==null&&(ee=Math.max(ee,nt.start*zt),de=Math.min(de,(nt.start+nt.count)*zt)),Mt!==null?(ee=Math.max(ee,0),de=Math.min(de,Mt.count)):bt!=null&&(ee=Math.max(ee,0),de=Math.min(de,bt.count));let ge=de-ee;if(ge<0||ge===1/0)return;fe.setup(N,V,_t,H,Mt);let nn,ie=vt;if(Mt!==null&&(nn=$.get(Mt),ie=jt,ie.setIndex(nn)),N.isMesh)V.wireframe===!0?(Pt.setLineWidth(V.wireframeLinewidth*Ee()),ie.setMode(k.LINES)):ie.setMode(k.TRIANGLES);else if(N.isLine){let Tt=V.linewidth;Tt===void 0&&(Tt=1),Pt.setLineWidth(Tt*Ee()),N.isLineSegments?ie.setMode(k.LINES):N.isLineLoop?ie.setMode(k.LINE_LOOP):ie.setMode(k.LINE_STRIP)}else N.isPoints?ie.setMode(k.POINTS):N.isSprite&&ie.setMode(k.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)ie.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Zt.get("WEBGL_multi_draw"))ie.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Tt=N._multiDrawStarts,ei=N._multiDrawCounts,se=N._multiDrawCount,Un=Mt?$.get(Mt).bytesPerElement:1,bs=Ct.get(V).currentProgram.getUniforms();for(let on=0;on<se;on++)bs.setValue(k,"_gl_DrawID",on),ie.render(Tt[on]/Un,ei[on])}else if(N.isInstancedMesh)ie.renderInstances(ee,ge,N.count);else if(H.isInstancedBufferGeometry){let Tt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,ei=Math.min(H.instanceCount,Tt);ie.renderInstances(ee,ge,ei)}else ie.render(ee,ge)};function oe(S,U,H){S.transparent===!0&&S.side===le&&S.forceSinglePass===!1?(S.side=Ke,S.needsUpdate=!0,To(S,U,H),S.side=_n,S.needsUpdate=!0,To(S,U,H),S.side=le):To(S,U,H)}this.compile=function(S,U,H=null){H===null&&(H=S),p=te.get(H),p.init(U),_.push(p),H.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),S!==H&&S.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();let V=new Set;return S.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let nt=N.material;if(nt)if(Array.isArray(nt))for(let ut=0;ut<nt.length;ut++){let _t=nt[ut];oe(_t,H,N),V.add(_t)}else oe(nt,H,N),V.add(nt)}),_.pop(),p=null,V},this.compileAsync=function(S,U,H=null){let V=this.compile(S,U,H);return new Promise(N=>{function nt(){if(V.forEach(function(ut){Ct.get(ut).currentProgram.isReady()&&V.delete(ut)}),V.size===0){N(S);return}setTimeout(nt,10)}Zt.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let Dn=null;function ti(S){Dn&&Dn(S)}function df(){ts.stop()}function pf(){ts.start()}let ts=new rp;ts.setAnimationLoop(ti),typeof self<"u"&&ts.setContext(self),this.setAnimationLoop=function(S){Dn=S,q.setAnimationLoop(S),S===null?ts.stop():ts.start()},q.addEventListener("sessionstart",df),q.addEventListener("sessionend",pf),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(U),U=q.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,U,R),p=te.get(S,_.length),p.init(U),_.push(p),Et.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Y.setFromProjectionMatrix(Et),at=this.localClippingEnabled,tt=et.init(this.clippingPlanes,at),g=mt.get(S,y.length),g.init(),y.push(g),q.enabled===!0&&q.isPresenting===!0){let nt=x.xr.getDepthSensingMesh();nt!==null&&Wc(nt,U,-1/0,x.sortObjects)}Wc(S,U,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(ot,dt),Qt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Qt&&Lt.addToRenderList(g,S),this.info.render.frame++,tt===!0&&et.beginShadows();let H=p.state.shadowsArray;gt.render(H,S,U),tt===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=g.opaque,N=g.transmissive;if(p.setupLights(),U.isArrayCamera){let nt=U.cameras;if(N.length>0)for(let ut=0,_t=nt.length;ut<_t;ut++){let Mt=nt[ut];gf(V,N,S,Mt)}Qt&&Lt.render(S);for(let ut=0,_t=nt.length;ut<_t;ut++){let Mt=nt[ut];mf(g,S,Mt,Mt.viewport)}}else N.length>0&&gf(V,N,S,U),Qt&&Lt.render(S),mf(g,S,U);R!==null&&(A.updateMultisampleRenderTarget(R),A.updateRenderTargetMipmap(R)),S.isScene===!0&&S.onAfterRender(x,S,U),fe.resetDefaultState(),w=-1,M=null,_.pop(),_.length>0?(p=_[_.length-1],tt===!0&&et.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Wc(S,U,H,V){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)H=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Y.intersectsSprite(S)){V&&Wt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Et);let ut=Z.update(S),_t=S.material;_t.visible&&g.push(S,ut,_t,H,Wt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Y.intersectsObject(S))){let ut=Z.update(S),_t=S.material;if(V&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Wt.copy(S.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Wt.copy(ut.boundingSphere.center)),Wt.applyMatrix4(S.matrixWorld).applyMatrix4(Et)),Array.isArray(_t)){let Mt=ut.groups;for(let zt=0,Vt=Mt.length;zt<Vt;zt++){let bt=Mt[zt],ee=_t[bt.materialIndex];ee&&ee.visible&&g.push(S,ut,ee,H,Wt.z,bt)}}else _t.visible&&g.push(S,ut,_t,H,Wt.z,null)}}let nt=S.children;for(let ut=0,_t=nt.length;ut<_t;ut++)Wc(nt[ut],U,H,V)}function mf(S,U,H,V){let N=S.opaque,nt=S.transmissive,ut=S.transparent;p.setupLightsView(H),tt===!0&&et.setGlobalState(x.clippingPlanes,H),V&&Pt.viewport(L.copy(V)),N.length>0&&So(N,U,H),nt.length>0&&So(nt,U,H),ut.length>0&&So(ut,U,H),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function gf(S,U,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new un(1,1,{generateMipmaps:!0,type:Zt.has("EXT_color_buffer_half_float")||Zt.has("EXT_color_buffer_float")?Tn:Mn,minFilter:ln,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));let nt=p.state.transmissionRenderTarget[V.id],ut=V.viewport||L;nt.setSize(ut.z,ut.w);let _t=x.getRenderTarget();x.setRenderTarget(nt),x.getClearColor(G),K=x.getClearAlpha(),K<1&&x.setClearColor(16777215,.5),x.clear(),Qt&&Lt.render(H);let Mt=x.toneMapping;x.toneMapping=Yn;let zt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),tt===!0&&et.setGlobalState(x.clippingPlanes,V),So(S,H,V),A.updateMultisampleRenderTarget(nt),A.updateRenderTargetMipmap(nt),Zt.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let bt=0,ee=U.length;bt<ee;bt++){let de=U[bt],ge=de.object,nn=de.geometry,ie=de.material,Tt=de.group;if(ie.side===le&&ge.layers.test(V.layers)){let ei=ie.side;ie.side=Ke,ie.needsUpdate=!0,vf(ge,H,V,nn,ie,Tt),ie.side=ei,ie.needsUpdate=!0,Vt=!0}}Vt===!0&&(A.updateMultisampleRenderTarget(nt),A.updateRenderTargetMipmap(nt))}x.setRenderTarget(_t),x.setClearColor(G,K),zt!==void 0&&(V.viewport=zt),x.toneMapping=Mt}function So(S,U,H){let V=U.isScene===!0?U.overrideMaterial:null;for(let N=0,nt=S.length;N<nt;N++){let ut=S[N],_t=ut.object,Mt=ut.geometry,zt=V===null?ut.material:V,Vt=ut.group;_t.layers.test(H.layers)&&vf(_t,U,H,Mt,zt,Vt)}}function vf(S,U,H,V,N,nt){S.onBeforeRender(x,U,H,V,N,nt),S.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),N.onBeforeRender(x,U,H,V,S,nt),N.transparent===!0&&N.side===le&&N.forceSinglePass===!1?(N.side=Ke,N.needsUpdate=!0,x.renderBufferDirect(H,U,V,N,S,nt),N.side=_n,N.needsUpdate=!0,x.renderBufferDirect(H,U,V,N,S,nt),N.side=le):x.renderBufferDirect(H,U,V,N,S,nt),S.onAfterRender(x,U,H,V,N,nt)}function To(S,U,H){U.isScene!==!0&&(U=be);let V=Ct.get(S),N=p.state.lights,nt=p.state.shadowsArray,ut=N.state.version,_t=St.getParameters(S,N.state,nt,U,H),Mt=St.getProgramCacheKey(_t),zt=V.programs;V.environment=S.isMeshStandardMaterial?U.environment:null,V.fog=U.fog,V.envMap=(S.isMeshStandardMaterial?B:b).get(S.envMap||V.environment),V.envMapRotation=V.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,zt===void 0&&(S.addEventListener("dispose",Ht),zt=new Map,V.programs=zt);let Vt=zt.get(Mt);if(Vt!==void 0){if(V.currentProgram===Vt&&V.lightsStateVersion===ut)return yf(S,_t),Vt}else _t.uniforms=St.getUniforms(S),S.onBeforeCompile(_t,x),Vt=St.acquireProgram(_t,Mt),zt.set(Mt,Vt),V.uniforms=_t.uniforms;let bt=V.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(bt.clippingPlanes=et.uniform),yf(S,_t),V.needsLights=Um(S),V.lightsStateVersion=ut,V.needsLights&&(bt.ambientLightColor.value=N.state.ambient,bt.lightProbe.value=N.state.probe,bt.directionalLights.value=N.state.directional,bt.directionalLightShadows.value=N.state.directionalShadow,bt.spotLights.value=N.state.spot,bt.spotLightShadows.value=N.state.spotShadow,bt.rectAreaLights.value=N.state.rectArea,bt.ltc_1.value=N.state.rectAreaLTC1,bt.ltc_2.value=N.state.rectAreaLTC2,bt.pointLights.value=N.state.point,bt.pointLightShadows.value=N.state.pointShadow,bt.hemisphereLights.value=N.state.hemi,bt.directionalShadowMap.value=N.state.directionalShadowMap,bt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,bt.spotShadowMap.value=N.state.spotShadowMap,bt.spotLightMatrix.value=N.state.spotLightMatrix,bt.spotLightMap.value=N.state.spotLightMap,bt.pointShadowMap.value=N.state.pointShadowMap,bt.pointShadowMatrix.value=N.state.pointShadowMatrix),V.currentProgram=Vt,V.uniformsList=null,Vt}function xf(S){if(S.uniformsList===null){let U=S.currentProgram.getUniforms();S.uniformsList=Gs.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function yf(S,U){let H=Ct.get(S);H.outputColorSpace=U.outputColorSpace,H.batching=U.batching,H.batchingColor=U.batchingColor,H.instancing=U.instancing,H.instancingColor=U.instancingColor,H.instancingMorph=U.instancingMorph,H.skinning=U.skinning,H.morphTargets=U.morphTargets,H.morphNormals=U.morphNormals,H.morphColors=U.morphColors,H.morphTargetsCount=U.morphTargetsCount,H.numClippingPlanes=U.numClippingPlanes,H.numIntersection=U.numClipIntersection,H.vertexAlphas=U.vertexAlphas,H.vertexTangents=U.vertexTangents,H.toneMapping=U.toneMapping}function Lm(S,U,H,V,N){U.isScene!==!0&&(U=be),A.resetTextureUnits();let nt=U.fog,ut=V.isMeshStandardMaterial?U.environment:null,_t=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ze,Mt=(V.isMeshStandardMaterial?B:b).get(V.envMap||ut),zt=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Vt=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),bt=!!H.morphAttributes.position,ee=!!H.morphAttributes.normal,de=!!H.morphAttributes.color,ge=Yn;V.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ge=x.toneMapping);let nn=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ie=nn!==void 0?nn.length:0,Tt=Ct.get(V),ei=p.state.lights;if(tt===!0&&(at===!0||S!==M)){let xn=S===M&&V.id===w;et.setState(V,S,xn)}let se=!1;V.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==ei.state.version||Tt.outputColorSpace!==_t||N.isBatchedMesh&&Tt.batching===!1||!N.isBatchedMesh&&Tt.batching===!0||N.isBatchedMesh&&Tt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Tt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Tt.instancing===!1||!N.isInstancedMesh&&Tt.instancing===!0||N.isSkinnedMesh&&Tt.skinning===!1||!N.isSkinnedMesh&&Tt.skinning===!0||N.isInstancedMesh&&Tt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Tt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Tt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Tt.instancingMorph===!1&&N.morphTexture!==null||Tt.envMap!==Mt||V.fog===!0&&Tt.fog!==nt||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==et.numPlanes||Tt.numIntersection!==et.numIntersection)||Tt.vertexAlphas!==zt||Tt.vertexTangents!==Vt||Tt.morphTargets!==bt||Tt.morphNormals!==ee||Tt.morphColors!==de||Tt.toneMapping!==ge||Tt.morphTargetsCount!==ie)&&(se=!0):(se=!0,Tt.__version=V.version);let Un=Tt.currentProgram;se===!0&&(Un=To(V,U,N));let bs=!1,on=!1,br=!1,ve=Un.getUniforms(),Wn=Tt.uniforms;if(Pt.useProgram(Un.program)&&(bs=!0,on=!0,br=!0),V.id!==w&&(w=V.id,on=!0),bs||M!==S){Pt.buffers.depth.getReversed()?(it.copy(S.projectionMatrix),O0(it),z0(it),ve.setValue(k,"projectionMatrix",it)):ve.setValue(k,"projectionMatrix",S.projectionMatrix),ve.setValue(k,"viewMatrix",S.matrixWorldInverse);let Ai=ve.map.cameraPosition;Ai!==void 0&&Ai.setValue(k,It.setFromMatrixPosition(S.matrixWorld)),$t.logarithmicDepthBuffer&&ve.setValue(k,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ve.setValue(k,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,on=!0,br=!0)}if(N.isSkinnedMesh){ve.setOptional(k,N,"bindMatrix"),ve.setOptional(k,N,"bindMatrixInverse");let xn=N.skeleton;xn&&(xn.boneTexture===null&&xn.computeBoneTexture(),ve.setValue(k,"boneTexture",xn.boneTexture,A))}N.isBatchedMesh&&(ve.setOptional(k,N,"batchingTexture"),ve.setValue(k,"batchingTexture",N._matricesTexture,A),ve.setOptional(k,N,"batchingIdTexture"),ve.setValue(k,"batchingIdTexture",N._indirectTexture,A),ve.setOptional(k,N,"batchingColorTexture"),N._colorsTexture!==null&&ve.setValue(k,"batchingColorTexture",N._colorsTexture,A));let wr=H.morphAttributes;if((wr.position!==void 0||wr.normal!==void 0||wr.color!==void 0)&&kt.update(N,H,Un),(on||Tt.receiveShadow!==N.receiveShadow)&&(Tt.receiveShadow=N.receiveShadow,ve.setValue(k,"receiveShadow",N.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Wn.envMap.value=Mt,Wn.flipEnvMap.value=Mt.isCubeTexture&&Mt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&U.environment!==null&&(Wn.envMapIntensity.value=U.environmentIntensity),on&&(ve.setValue(k,"toneMappingExposure",x.toneMappingExposure),Tt.needsLights&&Dm(Wn,br),nt&&V.fog===!0&&lt.refreshFogUniforms(Wn,nt),lt.refreshMaterialUniforms(Wn,V,W,Q,p.state.transmissionRenderTarget[S.id]),Gs.upload(k,xf(Tt),Wn,A)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Gs.upload(k,xf(Tt),Wn,A),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ve.setValue(k,"center",N.center),ve.setValue(k,"modelViewMatrix",N.modelViewMatrix),ve.setValue(k,"normalMatrix",N.normalMatrix),ve.setValue(k,"modelMatrix",N.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let xn=V.uniformsGroups;for(let Ai=0,Ri=xn.length;Ai<Ri;Ai++){let _f=xn[Ai];D.update(_f,Un),D.bind(_f,Un)}}return Un}function Dm(S,U){S.ambientLightColor.needsUpdate=U,S.lightProbe.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function Um(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(S,U,H){Ct.get(S.texture).__webglTexture=U,Ct.get(S.depthTexture).__webglTexture=H;let V=Ct.get(S);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=H===void 0,V.__autoAllocateDepthBuffer||Zt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,U){let H=Ct.get(S);H.__webglFramebuffer=U,H.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(S,U=0,H=0){R=S,T=U,E=H;let V=!0,N=null,nt=!1,ut=!1;if(S){let Mt=Ct.get(S);if(Mt.__useDefaultFramebuffer!==void 0)Pt.bindFramebuffer(k.FRAMEBUFFER,null),V=!1;else if(Mt.__webglFramebuffer===void 0)A.setupRenderTarget(S);else if(Mt.__hasExternalTextures)A.rebindTextures(S,Ct.get(S.texture).__webglTexture,Ct.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let bt=S.depthTexture;if(Mt.__boundDepthTexture!==bt){if(bt!==null&&Ct.has(bt)&&(S.width!==bt.image.width||S.height!==bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(S)}}let zt=S.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(ut=!0);let Vt=Ct.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Vt[U])?N=Vt[U][H]:N=Vt[U],nt=!0):S.samples>0&&A.useMultisampledRTT(S)===!1?N=Ct.get(S).__webglMultisampledFramebuffer:Array.isArray(Vt)?N=Vt[H]:N=Vt,L.copy(S.viewport),F.copy(S.scissor),O=S.scissorTest}else L.copy(wt).multiplyScalar(W).floor(),F.copy(Bt).multiplyScalar(W).floor(),O=re;if(Pt.bindFramebuffer(k.FRAMEBUFFER,N)&&V&&Pt.drawBuffers(S,N),Pt.viewport(L),Pt.scissor(F),Pt.setScissorTest(O),nt){let Mt=Ct.get(S.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+U,Mt.__webglTexture,H)}else if(ut){let Mt=Ct.get(S.texture),zt=U||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Mt.__webglTexture,H||0,zt)}w=-1},this.readRenderTargetPixels=function(S,U,H,V,N,nt,ut){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Ct.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ut!==void 0&&(_t=_t[ut]),_t){Pt.bindFramebuffer(k.FRAMEBUFFER,_t);try{let Mt=S.texture,zt=Mt.format,Vt=Mt.type;if(!$t.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$t.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-V&&H>=0&&H<=S.height-N&&k.readPixels(U,H,V,N,qt.convert(zt),qt.convert(Vt),nt)}finally{let Mt=R!==null?Ct.get(R).__webglFramebuffer:null;Pt.bindFramebuffer(k.FRAMEBUFFER,Mt)}}},this.readRenderTargetPixelsAsync=async function(S,U,H,V,N,nt,ut){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Ct.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ut!==void 0&&(_t=_t[ut]),_t){let Mt=S.texture,zt=Mt.format,Vt=Mt.type;if(!$t.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$t.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=S.width-V&&H>=0&&H<=S.height-N){Pt.bindFramebuffer(k.FRAMEBUFFER,_t);let bt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,bt),k.bufferData(k.PIXEL_PACK_BUFFER,nt.byteLength,k.STREAM_READ),k.readPixels(U,H,V,N,qt.convert(zt),qt.convert(Vt),0);let ee=R!==null?Ct.get(R).__webglFramebuffer:null;Pt.bindFramebuffer(k.FRAMEBUFFER,ee);let de=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await F0(k,de,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,bt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,nt),k.deleteBuffer(bt),k.deleteSync(de),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,U=null,H=0){S.isTexture!==!0&&(Lr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,S=arguments[1]);let V=Math.pow(2,-H),N=Math.floor(S.image.width*V),nt=Math.floor(S.image.height*V),ut=U!==null?U.x:0,_t=U!==null?U.y:0;A.setTexture2D(S,0),k.copyTexSubImage2D(k.TEXTURE_2D,H,0,0,ut,_t,N,nt),Pt.unbindTexture()},this.copyTextureToTexture=function(S,U,H=null,V=null,N=0){S.isTexture!==!0&&(Lr("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,S=arguments[1],U=arguments[2],N=arguments[3]||0,H=null);let nt,ut,_t,Mt,zt,Vt,bt,ee,de,ge=S.isCompressedTexture?S.mipmaps[N]:S.image;H!==null?(nt=H.max.x-H.min.x,ut=H.max.y-H.min.y,_t=H.isBox3?H.max.z-H.min.z:1,Mt=H.min.x,zt=H.min.y,Vt=H.isBox3?H.min.z:0):(nt=ge.width,ut=ge.height,_t=ge.depth||1,Mt=0,zt=0,Vt=0),V!==null?(bt=V.x,ee=V.y,de=V.z):(bt=0,ee=0,de=0);let nn=qt.convert(U.format),ie=qt.convert(U.type),Tt;U.isData3DTexture?(A.setTexture3D(U,0),Tt=k.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(A.setTexture2DArray(U,0),Tt=k.TEXTURE_2D_ARRAY):(A.setTexture2D(U,0),Tt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,U.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,U.unpackAlignment);let ei=k.getParameter(k.UNPACK_ROW_LENGTH),se=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Un=k.getParameter(k.UNPACK_SKIP_PIXELS),bs=k.getParameter(k.UNPACK_SKIP_ROWS),on=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,ge.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ge.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Mt),k.pixelStorei(k.UNPACK_SKIP_ROWS,zt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Vt);let br=S.isDataArrayTexture||S.isData3DTexture,ve=U.isDataArrayTexture||U.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let Wn=Ct.get(S),wr=Ct.get(U),xn=Ct.get(Wn.__renderTarget),Ai=Ct.get(wr.__renderTarget);Pt.bindFramebuffer(k.READ_FRAMEBUFFER,xn.__webglFramebuffer),Pt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ai.__webglFramebuffer);for(let Ri=0;Ri<_t;Ri++)br&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ct.get(S).__webglTexture,N,Vt+Ri),S.isDepthTexture?(ve&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ct.get(U).__webglTexture,N,de+Ri),k.blitFramebuffer(Mt,zt,nt,ut,bt,ee,nt,ut,k.DEPTH_BUFFER_BIT,k.NEAREST)):ve?k.copyTexSubImage3D(Tt,N,bt,ee,de+Ri,Mt,zt,nt,ut):k.copyTexSubImage2D(Tt,N,bt,ee,de+Ri,Mt,zt,nt,ut);Pt.bindFramebuffer(k.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else ve?S.isDataTexture||S.isData3DTexture?k.texSubImage3D(Tt,N,bt,ee,de,nt,ut,_t,nn,ie,ge.data):U.isCompressedArrayTexture?k.compressedTexSubImage3D(Tt,N,bt,ee,de,nt,ut,_t,nn,ge.data):k.texSubImage3D(Tt,N,bt,ee,de,nt,ut,_t,nn,ie,ge):S.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,N,bt,ee,nt,ut,nn,ie,ge.data):S.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,N,bt,ee,ge.width,ge.height,nn,ge.data):k.texSubImage2D(k.TEXTURE_2D,N,bt,ee,nt,ut,nn,ie,ge);k.pixelStorei(k.UNPACK_ROW_LENGTH,ei),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,se),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Un),k.pixelStorei(k.UNPACK_SKIP_ROWS,bs),k.pixelStorei(k.UNPACK_SKIP_IMAGES,on),N===0&&U.generateMipmaps&&k.generateMipmap(Tt),Pt.unbindTexture()},this.copyTextureToTexture3D=function(S,U,H=null,V=null,N=0){return S.isTexture!==!0&&(Lr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,V=arguments[1]||null,S=arguments[2],U=arguments[3],N=arguments[4]||0),Lr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,U,H,V,N)},this.initRenderTarget=function(S){Ct.get(S).__webglFramebuffer===void 0&&A.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?A.setTextureCube(S,0):S.isData3DTexture?A.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?A.setTexture2DArray(S,0):A.setTexture2D(S,0),Pt.unbindTexture()},this.resetState=function(){T=0,E=0,R=null,Pt.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}};var gi=class extends xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Gr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=rh,this.updateRanges=[],this.version=0,this.uuid=Bn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},je=new I,Wr=class r{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=On(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=On(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=On(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=On(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=On(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),i=ae(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),i=ae(i,this.array),s=ae(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new Ot(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var bd=new I,wd=new Jt,Sd=new Jt,k_=new I,Td=new Rt,Xo=new I,xl=new fn,Ed=new Rt,yl=new Js,da=class extends Dt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Tf,this.bindMatrix=new Rt,this.bindMatrixInverse=new Rt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new bn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Xo),this.boundingBox.expandByPoint(Xo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Xo),this.boundingSphere.expandByPoint(Xo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xl.copy(this.boundingSphere),xl.applyMatrix4(i),t.ray.intersectsSphere(xl)!==!1&&(Ed.copy(i).invert(),yl.copy(t.ray).applyMatrix4(Ed),!(this.boundingBox!==null&&yl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,yl)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Jt,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Tf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===l0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;wd.fromBufferAttribute(i.attributes.skinIndex,t),Sd.fromBufferAttribute(i.attributes.skinWeight,t),bd.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){let o=Sd.getComponent(s);if(o!==0){let a=wd.getComponent(s);Td.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(k_.copy(bd).applyMatrix4(Td),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},qr=class extends xe{constructor(){super(),this.isBone=!0,this.type="Bone"}},Zn=class extends Fe{constructor(t=null,e=1,n=1,i,s,o,a,c,l=ke,h=ke,f,d){super(null,o,a,c,l,h,i,s,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ad=new Rt,F_=new Rt,pa=class r{constructor(t=[],e=[]){this.uuid=Bn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Rt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Rt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=t.length;s<o;s++){let a=t[s]?t[s].matrixWorld:F_;Ad.multiplyMatrices(a,e[s]),Ad.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Zn(e,t,t,sn,zn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let s=t.bones[n],o=e[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new qr),this.bones.push(o),this.boneInverses.push(new Rt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},wn=class extends Ot{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Fs=new Rt,Rd=new Rt,Yo=[],Cd=new bn,O_=new Rt,Rr=new Dt,Cr=new fn,Oi=class extends Dt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new wn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,O_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new bn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fs),Cd.copy(t.boundingBox).applyMatrix4(Fs),this.boundingBox.union(Cd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new fn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fs),Cr.copy(t.boundingSphere).applyMatrix4(Fs),this.boundingSphere.union(Cr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Rr.geometry=this.geometry,Rr.material=this.material,Rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cr.copy(this.boundingSphere),Cr.applyMatrix4(n),t.ray.intersectsSphere(Cr)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Fs),Rd.multiplyMatrices(n,Fs),Rr.matrixWorld=Rd,Rr.raycast(t,Yo);for(let o=0,a=Yo.length;o<a;o++){let c=Yo[o];c.instanceId=s,c.object=this,e.push(c)}Yo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new wn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zn(new Float32Array(i*this.count),i,this.count,ar,zn));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var fs=class extends dn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ma=new I,ga=new I,Id=new Rt,Ir=new Js,Ko=new fn,_l=new I,Pd=new I,ir=class extends xe{constructor(t=new he,e=new fs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)ma.fromBufferAttribute(e,i-1),ga.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=ma.distanceTo(ga);t.setAttribute("lineDistance",new _e(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ko.copy(n.boundingSphere),Ko.applyMatrix4(i),Ko.radius+=s,t.ray.intersectsSphere(Ko)===!1)return;Id.copy(i).invert(),Ir.copy(t.ray).applyMatrix4(Id);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let u=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let v=u,g=m-1;v<g;v+=l){let p=h.getX(v),y=h.getX(v+1),_=Zo(this,t,Ir,c,p,y);_&&e.push(_)}if(this.isLineLoop){let v=h.getX(m-1),g=h.getX(u),p=Zo(this,t,Ir,c,v,g);p&&e.push(p)}}else{let u=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let v=u,g=m-1;v<g;v+=l){let p=Zo(this,t,Ir,c,v,v+1);p&&e.push(p)}if(this.isLineLoop){let v=Zo(this,t,Ir,c,m-1,u);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Zo(r,t,e,n,i,s){let o=r.geometry.attributes.position;if(ma.fromBufferAttribute(o,i),ga.fromBufferAttribute(o,s),e.distanceSqToSegment(ma,ga,_l,Pd)>n)return;_l.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(_l);if(!(c<t.near||c>t.far))return{distance:c,point:Pd.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}var Ld=new I,Dd=new I,sr=class extends ir{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)Ld.fromBufferAttribute(e,i),Dd.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ld.distanceTo(Dd);t.setAttribute("lineDistance",new _e(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},va=class extends ir{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Xr=class extends dn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ud=new Rt,_h=new Js,$o=new fn,jo=new I,xa=class extends xe{constructor(t=new he,e=new Xr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$o.copy(n.boundingSphere),$o.applyMatrix4(i),$o.radius+=s,t.ray.intersectsSphere($o)===!1)return;Ud.copy(i).invert(),_h.copy(t.ray).applyMatrix4(Ud);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),u=Math.min(l.count,o.start+o.count);for(let m=d,v=u;m<v;m++){let g=l.getX(m);jo.fromBufferAttribute(f,g),Nd(jo,g,c,i,t,e,this)}}else{let d=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let m=d,v=u;m<v;m++)jo.fromBufferAttribute(f,m),Nd(jo,m,c,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Nd(r,t,e,n,i,s,o){let a=_h.distanceSqToPoint(r);if(a<e){let c=new I;_h.closestPointToPoint(r,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ya=class r extends he{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],o=[],a=[],c=[],l=new I,h=new At;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let u=n+f/e*i;l.x=t*Math.cos(u),l.y=t*Math.sin(u),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new _e(o,3)),this.setAttribute("normal",new _e(a,3)),this.setAttribute("uv",new _e(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Yr=class r extends he{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),s=Math.floor(s);let h=[],f=[],d=[],u=[],m=0,v=[],g=n/2,p=0;y(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new _e(f,3)),this.setAttribute("normal",new _e(d,3)),this.setAttribute("uv",new _e(u,2));function y(){let x=new I,P=new I,T=0,E=(e-t)/n;for(let R=0;R<=s;R++){let w=[],M=R/s,L=M*(e-t)+t;for(let F=0;F<=i;F++){let O=F/i,G=O*c+a,K=Math.sin(G),X=Math.cos(G);P.x=L*K,P.y=-M*n+g,P.z=L*X,f.push(P.x,P.y,P.z),x.set(K,E,X).normalize(),d.push(x.x,x.y,x.z),u.push(O,1-M),w.push(m++)}v.push(w)}for(let R=0;R<i;R++)for(let w=0;w<s;w++){let M=v[w][R],L=v[w+1][R],F=v[w+1][R+1],O=v[w][R+1];(t>0||w!==0)&&(h.push(M,L,O),T+=3),(e>0||w!==s-1)&&(h.push(L,F,O),T+=3)}l.addGroup(p,T,0),p+=T}function _(x){let P=m,T=new At,E=new I,R=0,w=x===!0?t:e,M=x===!0?1:-1;for(let F=1;F<=i;F++)f.push(0,g*M,0),d.push(0,M,0),u.push(.5,.5),m++;let L=m;for(let F=0;F<=i;F++){let G=F/i*c+a,K=Math.cos(G),X=Math.sin(G);E.x=w*X,E.y=g*M,E.z=w*K,f.push(E.x,E.y,E.z),d.push(0,M,0),T.x=K*.5+.5,T.y=X*.5*M+.5,u.push(T.x,T.y),m++}for(let F=0;F<i;F++){let O=P+F,G=L+F;x===!0?h.push(G,G+1,O):h.push(G+1,G,O),R+=3}l.addGroup(p,R,x===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_a=class r extends Yr{constructor(t=1,e=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ma=class r extends he{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],o=[];a(i),l(n),h(),this.setAttribute("position",new _e(s,3)),this.setAttribute("normal",new _e(s.slice(),3)),this.setAttribute("uv",new _e(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let _=new I,x=new I,P=new I;for(let T=0;T<e.length;T+=3)u(e[T+0],_),u(e[T+1],x),u(e[T+2],P),c(_,x,P,y)}function c(y,_,x,P){let T=P+1,E=[];for(let R=0;R<=T;R++){E[R]=[];let w=y.clone().lerp(x,R/T),M=_.clone().lerp(x,R/T),L=T-R;for(let F=0;F<=L;F++)F===0&&R===T?E[R][F]=w:E[R][F]=w.clone().lerp(M,F/L)}for(let R=0;R<T;R++)for(let w=0;w<2*(T-R)-1;w++){let M=Math.floor(w/2);w%2===0?(d(E[R][M+1]),d(E[R+1][M]),d(E[R][M])):(d(E[R][M+1]),d(E[R+1][M+1]),d(E[R+1][M]))}}function l(y){let _=new I;for(let x=0;x<s.length;x+=3)_.x=s[x+0],_.y=s[x+1],_.z=s[x+2],_.normalize().multiplyScalar(y),s[x+0]=_.x,s[x+1]=_.y,s[x+2]=_.z}function h(){let y=new I;for(let _=0;_<s.length;_+=3){y.x=s[_+0],y.y=s[_+1],y.z=s[_+2];let x=g(y)/2/Math.PI+.5,P=p(y)/Math.PI+.5;o.push(x,1-P)}m(),f()}function f(){for(let y=0;y<o.length;y+=6){let _=o[y+0],x=o[y+2],P=o[y+4],T=Math.max(_,x,P),E=Math.min(_,x,P);T>.9&&E<.1&&(_<.2&&(o[y+0]+=1),x<.2&&(o[y+2]+=1),P<.2&&(o[y+4]+=1))}}function d(y){s.push(y.x,y.y,y.z)}function u(y,_){let x=y*3;_.x=t[x+0],_.y=t[x+1],_.z=t[x+2]}function m(){let y=new I,_=new I,x=new I,P=new I,T=new At,E=new At,R=new At;for(let w=0,M=0;w<s.length;w+=9,M+=6){y.set(s[w+0],s[w+1],s[w+2]),_.set(s[w+3],s[w+4],s[w+5]),x.set(s[w+6],s[w+7],s[w+8]),T.set(o[M+0],o[M+1]),E.set(o[M+2],o[M+3]),R.set(o[M+4],o[M+5]),P.copy(y).add(_).add(x).divideScalar(3);let L=g(P);v(T,M+0,y,L),v(E,M+2,_,L),v(R,M+4,x,L)}}function v(y,_,x,P){P<0&&y.x===1&&(o[_]=y.x-1),x.x===0&&x.z===0&&(o[_]=P/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.details)}};var ba=class r extends Ma{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},wa=class r extends Ma{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var vi=class r extends he{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new I,d=new I,u=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){let y=[],_=p/n,x=0;p===0&&o===0?x=.5/e:p===n&&c===Math.PI&&(x=-.5/e);for(let P=0;P<=e;P++){let T=P/e;f.x=-t*Math.cos(i+T*s)*Math.sin(o+_*a),f.y=t*Math.cos(o+_*a),f.z=t*Math.sin(i+T*s)*Math.sin(o+_*a),m.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),g.push(T+x,1-_),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let _=h[p][y+1],x=h[p][y],P=h[p+1][y],T=h[p+1][y+1];(p!==0||o>0)&&u.push(_,x,T),(p!==n-1||c<Math.PI)&&u.push(x,P,T)}this.setIndex(u),this.setAttribute("position",new _e(m,3)),this.setAttribute("normal",new _e(v,3)),this.setAttribute("uv",new _e(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var tn=class extends dn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qd,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},mn=class extends tn{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new At(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ve(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Jo(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function z_(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function B_(r){function t(i,s){return r[i]-r[s]}let e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function kd(r,t,e){let n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){let a=e[s]*t;for(let c=0;c!==t;++c)i[o++]=r[a+c]}return i}function hp(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(t.push(s.time),e.push.apply(e,o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(t.push(s.time),o.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(t.push(s.time),e.push(o)),s=r[i++];while(s!==void 0)}var zi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Mh=class extends zi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ef,endingEnd:Ef}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Af:s=t,a=2*e-n;break;case Rf:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Af:o=t,c=2*n-e;break;case Rf:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(n-e)/(i-e),v=m*m,g=v*m,p=-d*g+2*d*v-d*m,y=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*m+1,_=(-1-u)*g+(1.5+u)*v+.5*m,x=u*g-u*v;for(let P=0;P!==a;++P)s[P]=p*o[h+P]+y*o[l+P]+_*o[c+P]+x*o[f+P];return s}},bh=class extends zi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),f=1-h;for(let d=0;d!==a;++d)s[d]=o[l+d]*f+o[c+d]*h;return s}},wh=class extends zi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Sn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Jo(e,this.TimeBufferType),this.values=Jo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Jo(t.times,Array),values:Jo(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new wh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new bh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Mh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Zs:e=this.InterpolantFactoryMethodDiscrete;break;case $s:e=this.InterpolantFactoryMethodLinear;break;case qc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zs;case this.InterpolantFactoryMethodLinear:return $s;case this.InterpolantFactoryMethodSmooth:return qc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&z_(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===qc,s=t.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{let f=a*n,d=f-n,u=f+n;for(let m=0;m!==n;++m){let v=e[f+m];if(v!==e[d+m]||v!==e[u+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let u=0;u!==n;++u)e[d+u]=e[f+u]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=$s;var Bi=class extends Sn{constructor(t,e,n){super(t,e,n)}};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=Zs;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Sa=class extends Sn{};Sa.prototype.ValueTypeName="color";var xi=class extends Sn{};xi.prototype.ValueTypeName="number";var Sh=class extends zi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let h=l+a;l!==h;l+=4)$e.slerpFlat(s,0,o,l-a,o,l,c);return s}},yi=class extends Sn{InterpolantFactoryMethodLinear(t){return new Sh(this.times,this.values,this.getValueSize(),t)}};yi.prototype.ValueTypeName="quaternion";yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends Sn{constructor(t,e,n){super(t,e,n)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Zs;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var _i=class extends Sn{};_i.prototype.ValueTypeName="vector";var Ta=class{constructor(t="",e=-1,n=[],i=h0){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Bn(),this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(V_(n[o]).scale(i));let s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let s=0,o=n.length;s!==o;++s)e.push(Sn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let s=e.length,o=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);let h=B_(c);c=kd(c,1,h),l=kd(l,1,h),!i&&c[0]===0&&(c.push(s),l.push(l[0])),o.push(new xi(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){let l=t[a],h=l.name.match(s);if(h&&h.length>1){let f=h[1],d=i[f];d||(i[f]=d=[]),d.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(f,d,u,m,v){if(u.length!==0){let g=[],p=[];hp(u,g,p,m),g.length!==0&&v.push(new f(d,g,p))}},i=[],s=t.name||"default",o=t.fps||30,a=t.blendMode,c=t.length||-1,l=t.hierarchy||[];for(let f=0;f<l.length;f++){let d=l[f].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let u={},m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let v=0;v<d[m].morphTargets.length;v++)u[d[m].morphTargets[v]]=-1;for(let v in u){let g=[],p=[];for(let y=0;y!==d[m].morphTargets.length;++y){let _=d[m];g.push(_.time),p.push(_.morphTarget===v?1:0)}i.push(new xi(".morphTargetInfluence["+v+"]",g,p))}c=u.length*o}else{let u=".bones["+e[f].name+"]";n(_i,u+".position",d,"pos",i),n(yi,u+".quaternion",d,"rot",i),n(_i,u+".scale",d,"scl",i)}}return i.length===0?null:new this(s,c,i,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function H_(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return xi;case"vector":case"vector2":case"vector3":case"vector4":return _i;case"color":return Sa;case"quaternion":return yi;case"bool":case"boolean":return Bi;case"string":return Hi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function V_(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=H_(r.type);if(r.times===void 0){let e=[],n=[];hp(r.keys,e,n,"value"),r.times=e,r.values=n}return t.parse!==void 0?t.parse(r):new t(r.name,r.times,r.values,r.interpolation)}var ki={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},Th=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let u=l[f],m=l[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null}}},G_=new Th,Mi=class{constructor(t){this.manager=t!==void 0?t:G_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Mi.DEFAULT_MATERIAL_NAME="__DEFAULT";var ai={},Eh=class extends Error{constructor(t,e){super(t),this.response=e}},Kr=class extends Mi{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=ki.get(t);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if(ai[t]!==void 0){ai[t].push({onLoad:e,onProgress:n,onError:i});return}ai[t]=[],ai[t].push({onLoad:e,onProgress:n,onError:i});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=ai[t],f=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),u=d?parseInt(d):0,m=u!==0,v=0,g=new ReadableStream({start(p){y();function y(){f.read().then(({done:_,value:x})=>{if(_)p.close();else{v+=x.byteLength;let P=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:u});for(let T=0,E=h.length;T<E;T++){let R=h[T];R.onProgress&&R.onProgress(P)}p.enqueue(x),y()}},_=>{p.error(_)})}}});return new Response(g)}else throw new Eh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),d=f&&f[1]?f[1].toLowerCase():void 0,u=new TextDecoder(d);return l.arrayBuffer().then(m=>u.decode(m))}}}).then(l=>{ki.add(t,l);let h=ai[t];delete ai[t];for(let f=0,d=h.length;f<d;f++){let u=h[f];u.onLoad&&u.onLoad(l)}}).catch(l=>{let h=ai[t];if(h===void 0)throw this.manager.itemError(t),l;delete ai[t];for(let f=0,d=h.length;f<d;f++){let u=h[f];u.onError&&u.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}};var Ah=class extends Mi{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=ki.get(t);if(o!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o;let a=Br("img");function c(){h(),ki.add(t,this),e&&e(this),s.manager.itemEnd(t)}function l(f){h(),i&&i(f),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(t),a.src=t,a}};var Ea=class extends Mi{constructor(t){super(t)}load(t,e,n,i){let s=new Fe,o=new Ah(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}},rr=class extends xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Aa=class extends rr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ml=new Rt,Fd=new I,Od=new I,Zr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.map=null,this.mapPass=null,this.matrix=new Rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new us,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Fd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fd),Od.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Od),e.updateMatrixWorld(),Ml.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ml),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ml)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Rh=class extends Zr{constructor(){super(new Pe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=js*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Ra=class extends rr{constructor(t,e,n=0,i=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Rh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},zd=new Rt,Pr=new I,bl=new I,Ch=class extends Zr{constructor(){super(new Pe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new At(4,2),this._viewportCount=6,this._viewports=[new Jt(2,1,1,1),new Jt(0,1,1,1),new Jt(3,1,1,1),new Jt(1,1,1,1),new Jt(3,0,1,1),new Jt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Pr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Pr),bl.copy(n.position),bl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(bl),n.updateMatrixWorld(),i.makeTranslation(-Pr.x,-Pr.y,-Pr.z),zd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zd)}},Ca=class extends rr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ch}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ih=class extends Zr{constructor(){super(new Kn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},or=class extends rr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.shadow=new Ih}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Vi=class{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},ds=class extends he{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ia=class extends Mi{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=ki.get(t);if(o!==void 0){if(s.manager.itemStart(t),o.then){o.then(l=>{e&&e(l),s.manager.itemEnd(t)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(t,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return ki.add(t,l),e&&e(l),s.manager.itemEnd(t),l}).catch(function(l){i&&i(l),ki.remove(t),s.manager.itemError(t),s.manager.itemEnd(t)});ki.add(t,c),s.manager.itemStart(t)}};var Wh="\\[\\]\\.:\\/",W_=new RegExp("["+Wh+"]","g"),qh="[^"+Wh+"]",q_="[^"+Wh.replace("\\.","")+"]",X_=/((?:WC+[\/:])*)/.source.replace("WC",qh),Y_=/(WCOD+)?/.source.replace("WCOD",q_),K_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qh),Z_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qh),$_=new RegExp("^"+X_+Y_+K_+Z_+"$"),j_=["material","materials","bones","map"],Ph=class{constructor(t,e,n){let i=n||pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},pe=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(W_,"")}static parseTrackName(t){let e=$_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);j_.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pe.Composite=Ph;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var YM=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var gn=new URLSearchParams(location.search),J_=matchMedia("(pointer:coarse)").matches&&navigator.maxTouchPoints>0,Me=gn.has("phone")?gn.get("phone")!=="0":J_;var yt=(r,t=0,e=1)=>r<t?t:r>e?e:r,Ut=(r,t,e)=>r+(t-r)*e,Ge=(r,t,e)=>{let n=yt((e-r)/(t-r));return n*n*(3-2*n)},en=(r,t,e,n)=>r+(t-r)*(1-Math.exp(-e*n)),En=Math.PI*2;function ps(r){let t=r>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Ue=ps(1234),pt=(r,t)=>r+(t-r)*Ue(),ne=(r,t)=>{let e=(t-r)%En;return e>Math.PI&&(e-=En),e<-Math.PI&&(e+=En),e},ka=(r,t)=>{let e=Math.imul(r,374761393)+Math.imul(t,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296};function Qr(r,t){let e=Math.floor(r),n=Math.floor(t),i=r-e,s=t-n;return i=i*i*i*(i*(i*6-15)+10),s=s*s*s*(s*(s*6-15)+10),Ut(Ut(ka(e,n),ka(e+1,n),i),Ut(ka(e,n+1),ka(e+1,n+1),i),s)}function to(r,t,e=5){let n=0,i=.5;for(let s=0;s<e;s++){n+=i*Qr(r,t);let o=r*.8-t*.6;t=(r*.6+t*.8)*2.03+7.1,r=o*2.03+3.7,i*=.5}return n}function eo(r,t,e=5){let n=0,i=.5,s=1;for(let o=0;o<e;o++){let a=1-Math.abs(Qr(r,t)*2-1);a*=a,n+=i*a*s,s=yt(a*1.6);let c=r*.8-t*.6;t=(r*.6+t*.8)*2.05+5.1,r=c*2.05+1.7,i*=.5}return n}var no=new I(-.4,.185,-1).normalize(),Xh={x0:-512,z0:-768,size:1024,n:256},Fa={x0:-160,z0:-330,sx:320,sz:400},Yh=r=>-.0011*Math.pow(Math.max(0,-r-140),2)*.55,Q_=r=>Ut(106,190,Ge(20,-520,r))+Ge(-520,-1500,r)*260-Ge(40,130,r)*44+Ge(170,900,r)*330;function up(r,t){let e=Yh(t),n=Q_(t)+(Qr(t*.021+4,r>e?1.5:8.2)-.5)*44*Ge(-30,-110,t),i=Math.abs(r-e)-n,s=5*Ge(-170,-10,t)+(to(r*.018+3,t*.018,4)-.5)*7*Ge(4,-46,t)+(Qr(r*.13,t*.13)-.5)*.7*Ge(0,-20,t);if(i>-14){let a=Ge(-14,190,i),c=Ge(-14,24,i),l=(to(r*.004+5,t*.004,3)-.5)*130,h=(to(r*.004,t*.004+9,3)-.5)*130,f=eo((r+l)*.0021+11,(t+h)*.0021+3,7),d=eo((r+h*.4)*.0125,(t+l*.4)*.0125,5);s+=c*(16+26*d)+a*(30+330*f+46*d)+Ge(120,1100,i)*230*to(r*.0013,t*.0013,3)}{let a=Math.hypot(r,t+60);if(a>420&&t<0){let c=(r*no.x+(t+60)*no.z)/(a*Math.hypot(no.x,no.z)),l=Ge(.955,.995,c)*Ge(420,900,a);s=Ut(s,Math.min(s,30+s*.22),l)}}let o=Ge(120,420,t);if(o>0){let a=Ge(60,330,Math.abs(r+10));s+=o*eo(r*.004+2,t*.004+9,6)*Ut(70,330,a)+o*Ut(10,110,a)+Ge(900,1700,t)*260*eo(r*.0016+5,t*.0016+1,6)}return s}var Ae={x0:-260,z0:-560,n:330,m:460,c:1.6,d:null};function fp(){Ae.d=new Float32Array(Ae.n*Ae.m);for(let r=0;r<Ae.m;r++)for(let t=0;t<Ae.n;t++)Ae.d[r*Ae.n+t]=up(Ae.x0+t*Ae.c,Ae.z0+r*Ae.c)}function jn(r,t){let e=(r-Ae.x0)/Ae.c,n=(t-Ae.z0)/Ae.c,i=e|0,s=n|0;if(e<0||n<0||i>=Ae.n-1||s>=Ae.m-1)return up(r,t);let o=e-i,a=n-s,c=s*Ae.n+i,l=Ae.d;return(l[c]*(1-o)+l[c+1]*o)*(1-a)+(l[c+Ae.n]*(1-o)+l[c+Ae.n+1]*o)*a}var Nt={uTime:{value:0},uSunDir:{value:no.clone()},uSunCol:{value:new xt(1,.56,.26)},uSunI:{value:1},uAmb:{value:new xt(.16,.2,.3)},uStorm:{value:0},uWet:{value:0},uFlash:{value:0},uFlashPos:{value:new I(0,300,-300)},tHorizon:{value:null},uHz:{value:new I(Xh.x0,Xh.z0,Xh.size)},tNoise3:{value:null},tNoise2:{value:null},tBurn:{value:null},uBurn:{value:new Jt(Fa.x0,Fa.z0,Fa.sx,Fa.sz)},uLPos:{value:[0,1,2,3,4,5].map(()=>new Jt(0,-999,0,1))},uLCol:{value:[0,1,2,3,4,5].map(()=>new I)}},io=`
uniform float uTime,uSunI,uStorm,uWet,uFlash;uniform vec3 uSunDir,uSunCol,uAmb,uFlashPos,uHz;uniform vec4 uBurn;
uniform sampler2D tHorizon,tNoise2,tBurn;uniform vec4 uLPos[6];uniform vec3 uLCol[6];
float sunHorizon(vec3 p){vec2 q=(p.xz-uHz.xy)/uHz.z;float h=texture2D(tHorizon,clamp(q,.002,.998)).r;return smoothstep(-5.,9.,p.y-h);}
float cloudGobo(vec3 p){vec2 q=p.xz-uSunDir.xz/uSunDir.y*p.y*.35;q=q*.0022+vec2(uTime*.0024,uTime*.0011);
  float n=texture2D(tNoise2,q).r*.65+texture2D(tNoise2,q*2.7+.3).r*.35;return mix(1.,smoothstep(.40,.62,n),.72+.2*uStorm);}
`;function dp(){let t=(d,u,m,v)=>{d=(d%m+m)%m,u=(u%m+m)%m;let g=Math.imul(d+v*131,374761393)+Math.imul(u+v*17,668265263);return g=Math.imul(g^g>>>13,1274126177),((g^g>>>16)>>>0)/4294967296},e=new Uint8Array(262144),n=d=>d*d*(3-2*d),i=(d,u,m,v)=>{let g=Math.floor(d),p=Math.floor(u),y=n(d-g),_=n(u-p);return Ut(Ut(t(g,p,m,v),t(g+1,p,m,v),y),Ut(t(g,p+1,m,v),t(g+1,p+1,m,v),y),_)};for(let d=0;d<256;d++)for(let u=0;u<256;u++){let m=(d*256+u)*4;for(let v=0;v<4;v++){let g=0,p=.5,y=v===3?32:v===1?16:6;for(let _=0;_<5;_++)g+=p*i(u/256*y,d/256*y,y,v*9+_),y*=2,p*=.5;e[m+v]=yt((g-.5)*1.5+.5)*255}}let s=new Zn(e,256,256,sn);s.wrapS=s.wrapT=hn,s.minFilter=ln,s.magFilter=we,s.generateMipmaps=!0,s.needsUpdate=!0,Nt.tNoise2.value=s;let o=48,a=new Uint8Array(o*o*o*2),c=(d,u,m,v,g)=>{d=(d+v)%v,u=(u+v)%v,m=(m+v)%v;let p=Math.imul(d+g*31,374761393)+Math.imul(u,668265263)+Math.imul(m,1440662683);return p=Math.imul(p^p>>>13,1274126177),((p^p>>>16)>>>0)/4294967296},l=(d,u,m,v,g)=>{let p=Math.floor(d),y=Math.floor(u),_=Math.floor(m),x=n(d-p),P=n(u-y),T=n(m-_),E=R=>Ut(Ut(c(p,y,_+R,v,g),c(p+1,y,_+R,v,g),x),Ut(c(p,y+1,_+R,v,g),c(p+1,y+1,_+R,v,g),x),P);return Ut(E(0),E(1),T)},h=(d,u,m,v,g)=>{let p=Math.floor(d),y=Math.floor(u),_=Math.floor(m),x=9;for(let P=-1;P<2;P++)for(let T=-1;T<2;T++)for(let E=-1;E<2;E++){let R=p+P,w=y+T,M=_+E,L=R+c(R,w,M,v,g)-d,F=w+c(R,w,M,v,g+1)-u,O=M+c(R,w,M,v,g+2)-m;x=Math.min(x,L*L+F*F+O*O)}return 1-Math.sqrt(x)};for(let d=0;d<o;d++)for(let u=0;u<o;u++)for(let m=0;m<o;m++){let v=(d*o*o+u*o+m)*2,g=m/o,p=u/o,y=d/o,_=l(g*4,p*4,y*4,4,1)*.55+l(g*8,p*8,y*8,8,2)*.3+l(g*16,p*16,y*16,16,3)*.15,x=h(g*4,p*4,y*4,4,5)*.65+h(g*8,p*8,y*8,8,8)*.35;a[v]=yt(_*.5+x*.6)*255,a[v+1]=yt(h(g*12,p*12,y*12,12,11))*255}let f=new Hr(a,o,o,o);f.format=La,f.wrapS=f.wrapT=f.wrapR=hn,f.minFilter=f.magFilter=we,f.unpackAlignment=1,f.needsUpdate=!0,Nt.tNoise3.value=f}function An(r,t={}){return r.onBeforeCompile=e=>{Object.assign(e.uniforms,Nt,t.uniforms||{}),Me&&(e.fragmentShader=`#define LITE
`+e.fragmentShader),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;
`+(t.vPars||"")).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+(t.vNormal||"")).replace("#include <begin_vertex>",`#include <begin_vertex>
`+(t.vBegin||"")).replace("#include <project_vertex>",`#include <project_vertex>
`+(t.vEnd||"")),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
`+io+(t.fPars||"")).replace("#include <map_fragment>",`vec3 wPos=cameraPosition+transpose(mat3(viewMatrix))*(-vViewPosition);
#include <map_fragment>
`+(t.fMap||"")).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+(t.fRough||"")).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+(t.fNormal||"")).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+(t.fEmis||"")).replace("#include <lights_fragment_begin>",Ft.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );",`getDirectionalLightInfo( directionalLight, directLight );
 directLight.color*=sunHorizon(wPos)*cloudGobo(wPos);`)).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
       {vec3 dfc=diffuseColor.rgb*(1.-metalnessFactor*.6);vec3 wn=inverseTransformDirection(normal,viewMatrix);
        if(uFlash>.001){vec3 fl=normalize(uFlashPos-wPos);reflectedLight.directDiffuse+=dfc*vec3(.62,.75,1.)*uFlash*(max(dot(wn,fl),0.)*.9+.12);
          vec3 h=normalize(fl+normalize(cameraPosition-wPos));reflectedLight.directSpecular+=vec3(.6,.75,1.)*uFlash*pow(max(dot(wn,h),0.),mix(90.,8.,material.roughness))*(1.-material.roughness)*.9;}
        for(int i=0;i<6;i++){vec3 L=uLPos[i].xyz-wPos;float d2=dot(L,L);float r=uLPos[i].w;float at=clamp(1.-d2/(r*r),0.,1.);at*=at/(1.+d2*.018);
          if(at>0.){L*=inversesqrt(d2+.01);reflectedLight.directDiffuse+=dfc*uLCol[i]*at*(max(dot(wn,L),0.)*.85+.15);}}
        ${t.trans||""}}`).replace("#include <opaque_fragment>",(t.fEnd||"")+`
#include <opaque_fragment>`),t.after&&t.after(e)},r.customProgramCacheKey=()=>t.key||r.uuid,r}var $n=[];for(let r=0;r<6;r++)$n.push({t:0,life:0});var Jn={set(r,t,e,n){Nt.uLPos.value[r].set(t.x,t.y,t.z,n),Nt.uLCol.value[r].copy(e),$n[r].hold=!0},off(r){Nt.uLCol.value[r].set(0,0,0),$n[r].life=0},burst(r,t,e,n){let i=2;for(let s=2;s<6;s++)if($n[s].life<=0){i=s;break}else $n[s].life-$n[s].t<$n[i].life-$n[i].t&&(i=s);$n[i]={t:0,life:n,col:t.clone()},Nt.uLPos.value[i].set(r.x,r.y,r.z,e)},update(r){for(let t=2;t<6;t++){let e=$n[t];if(e.life>0){e.t+=r;let n=Math.max(0,1-e.t/e.life);Nt.uLCol.value[t].copy(e.col).multiplyScalar(n*n*(.85+.15*Math.sin(e.t*60))),n<=0&&(e.life=0,Nt.uLCol.value[t].set(0,0,0))}}}};var t1="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",e1=Tn;Me&&(Ft.shadowmap_pars_fragment=Ft.shadowmap_pars_fragment.replace("shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );",`{vec2 q=shadowCoord.xy*shadowMapSize-.5,f=fract(q),b=(floor(q)+.5)/shadowMapSize,e=1./shadowMapSize;float z=shadowCoord.z;
 shadow=mix(mix(texture2DCompare(shadowMap,b,z),texture2DCompare(shadowMap,b+vec2(e.x,0.),z),f.x),mix(texture2DCompare(shadowMap,b+vec2(0.,e.y),z),texture2DCompare(shadowMap,b+e,z),f.x),f.y);}`));var Oa=class{constructor(t){let e=this.r=new fa({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1,depth:!1,preserveDrawingBuffer:/shot/.test(location.search)});e.outputColorSpace=ze,e.toneMapping=Yn,e.autoClear=!1,e.shadowMap.enabled=!0,e.shadowMap.type=Me?Bd:Lh,e.info.autoReset=!1,this.scene=new gi,this.fx=new gi,this.camera=new Pe(55,1,.3,6e3);let n=this.sun=new or(16777215,1);n.castShadow=!0,n.shadow.mapSize.set(2048,2048),n.shadow.bias=-6e-4,n.shadow.normalBias=.35,n.shadow.radius=2.2,this.scene.add(n,n.target),this.hemi=new Aa(9413832,3813936,1),this.scene.add(this.hemi),this.shadowFocus=new I(0,10,-60),this.shadowSize=150,this.scale=1,this.maxPix=1920*1080,this.dof={on:!0,focus:60,strength:0,cur:60},this.expo=1,this.grade={sat:1,warm:0,vig:1,ca:1,fade:0,hurt:0,bars:0},this.adaptive=!0,this.ft=16,this.q=2;let i=this.quad=new Dt(new pn(2,2));i.frustumCulled=!1,this.qs=new gi,this.qs.add(i),this.qc=new Kn(-1,1,1,-1,0,1);let s=this.white=new Zn(new Uint8Array([255,255,255,255]),1,1);s.needsUpdate=!0,this.fc=0,this.mats(),this.makeRT(16,16),this.timer=Me&&!gn.has("test")?null:e.getContext().getExtension("EXT_disjoint_timer_query_webgl2"),this.gpu=0,this.qry=[]}mat(t,e,n){return new ue({vertexShader:t1,fragmentShader:t,uniforms:e,depthTest:!1,depthWrite:!1,defines:n||{},blending:Xn})}mats(){let t=`uniform sampler2D tDepth;uniform mat4 uInvP;uniform vec2 uNF;varying vec2 vUv;
      float lin(float d){return uNF.x*uNF.y/(uNF.y-d*(uNF.y-uNF.x));}
      vec3 vpos(vec2 uv,float d){vec4 q=uInvP*vec4(uv*2.-1.,d*2.-1.,1.);return q.xyz/q.w;}`;this.U={tDepth:{value:null},uInvP:{value:new Rt},uNF:{value:new At},uInvV:{value:new Rt},uRes:{value:new At},uFrame:{value:0}};let e=this.U;this.mAO=this.mat(t+`uniform vec2 uRes;uniform mat4 uP;
      float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
      void main(){float d=texture2D(tDepth,vUv).r;if(d>=.99999){gl_FragColor=vec4(1.);return;}vec3 p=vpos(vUv,d);
       vec2 e=1./uRes;vec3 dx1=vpos(vUv+vec2(e.x,0),texture2D(tDepth,vUv+vec2(e.x,0)).r)-p,dx2=p-vpos(vUv-vec2(e.x,0),texture2D(tDepth,vUv-vec2(e.x,0)).r);
       vec3 dy1=vpos(vUv+vec2(0,e.y),texture2D(tDepth,vUv+vec2(0,e.y)).r)-p,dy2=p-vpos(vUv-vec2(0,e.y),texture2D(tDepth,vUv-vec2(0,e.y)).r);
       vec3 n=normalize(cross(abs(dx1.z)<abs(dx2.z)?dx1:dx2,abs(dy1.z)<abs(dy2.z)?dy1:dy2));
       float R=clamp(-p.z*.03,.5,3.5);float rot=ign(gl_FragCoord.xy)*6.283;float o=0.;float pr=R/(-p.z)*uP[1][1]*.5;
       for(int i=0;i<9;i++){float a=rot+float(i)*2.4;float r=sqrt((float(i)+.5)/9.);vec2 q=vUv+vec2(cos(a)*uRes.y/uRes.x,sin(a))*r*pr;
         vec3 s=vpos(q,texture2D(tDepth,q).r)-p;float l=length(s);o+=max(dot(s,n)/l-.12,0.)*smoothstep(R*1.6,R*.4,l);}
       gl_FragColor=vec4(clamp(1.-o/9.*2.6,0.,1.),0,0,1);}`,{tDepth:e.tDepth,uInvP:e.uInvP,uNF:e.uNF,uRes:{value:new At},uP:{value:new Rt}}),this.mFog=this.mat(`precision highp sampler3D;
#include <packing>
`+t+io+`
      uniform sampler3D tNoise3;uniform sampler2D tShadow;uniform mat4 uShM,uInvV;uniform float uFogD,uFogH,uHaze,uAniso;uniform vec3 uCam;
      float shadow(vec3 p){vec4 c=uShM*vec4(p,1.);vec3 q=c.xyz/c.w;if(any(lessThan(q.xy,vec2(.01)))||any(greaterThan(q.xy,vec2(.99)))||q.z>1.)return 1.;return step(q.z-.002,unpackRGBAToDepth(texture2D(tShadow,q.xy)));}
      float hg(float c,float g){float g2=g*g;return (1.-g2)/(12.566*pow(1.+g2-2.*g*c,1.5));}
      float dens(vec3 p){float gy=p.y-4.-smoothstep(-200.,0.,p.z)*3.;float n=texture(tNoise3,p*vec3(.011,.022,.011)+vec3(uTime*.012,-uTime*.004,uTime*.016)).r;float n2=texture(tNoise3,p*.034+vec3(-uTime*.02,0.,uTime*.03)).r;
        float v=smoothstep(.38,.85,n*.7+n2*.3);return uFogD*exp(-max(gy,0.)/uFogH)*(.18+1.9*v)+uHaze*exp(-max(gy,0.)/170.);}
      void main(){float d=texture2D(tDepth,vUv).r;vec3 vp=vpos(vUv,d);vec3 dir=mat3(uInvV)*vp;float L=length(dir);dir/=L;if(d>=.99999)L=2600.;
        vec2 px=mod(floor(gl_FragCoord.xy),4.),pq=floor(px*.5);float bay=fract(pq.x*.5+pq.y*pq.y*.75)*.25+fract(px.x*.5+px.y*px.y*.75)+.03;   // 4x4 Bayer, removed exactly by the 4x4 blur
        float tm=min(L,430.);const int N=STEPS;float T=1.;vec3 S=vec3(0.);float c=dot(dir,uSunDir);
        float ph=hg(c,uAniso)*.42+hg(c,.3)*.55;vec3 sunL=uSunCol*uSunI*ph*6.5;vec3 amb=uAmb*(1.-.25*uStorm);
        vec3 flc=vec3(.6,.72,1.)*uFlash*.55;float prev=0.;
        for(int i=0;i<N;i++){float a=(float(i)+bay)/float(N);float t=tm*a*a*.92+tm*a*.08;float nx=(float(i)+1.)/float(N);float en=tm*nx*nx*.92+tm*nx*.08;float dt=en-prev;prev=en;
          vec3 p=uCam+dir*t;float de=dens(p);if(de<1e-6)continue;float vis=sunHorizon(p)*cloudGobo(p);if(vis>.01)vis*=shadow(p);
          vec3 fd=uFlashPos-p;vec3 L0=sunL*vis+amb+flc*(60000./(dot(fd,fd)+60000.));float a1=exp(-de*dt);S+=T*(1.-a1)*L0;T*=a1;}
        if(L>tm){vec3 p=uCam+dir*tm;float dt=min(L,2600.)-tm;float y1=max(p.y,0.)+max(dir.y,0.)*dt*.35;float de=uHaze*exp(-y1/170.)*1.25;float a1=exp(-de*dt);S+=T*(1.-a1)*(sunL*.55*mix(1.,.4,uStorm)+amb*1.15);T*=a1;}
        // closed-form glow of local lights in the fog
        for(int i=0;i<6;i++){vec3 q=uCam-uLPos[i].xyz;float b=dot(dir,q),cc=dot(q,q);float s=1./sqrt(max(cc-b*b,.6));float l=s*(atan((min(L,900.)+b)*s)-atan(b*s));S+=uLCol[i]*l*.0165*min(uLPos[i].w*.02,1.4);}
        gl_FragColor=vec4(S,T);}`,{...Nt,tDepth:e.tDepth,uInvP:e.uInvP,uNF:e.uNF,uInvV:e.uInvV,uCam:{value:new I},tShadow:{value:null},uShM:{value:new Rt},uFogD:{value:.012},uFogH:{value:9},uHaze:{value:9e-4},uAniso:{value:.68}},{STEPS:20}),this.mBlur=this.mat(t+`uniform sampler2D tA;uniform vec2 uRes;void main(){float d0=lin(texture2D(tDepth,vUv).r);vec4 s=vec4(0.);float w=0.;
      for(int y=0;y<4;y++)for(int x=0;x<4;x++){vec2 q=vUv+(vec2(x,y)-1.5)/uRes;float d=lin(texture2D(tDepth,q).r);float k=exp(-abs(d-d0)/(d0*.06+.4)*2.)+.0005;s+=texture2D(tA,q)*k;w+=k;}gl_FragColor=s/w;}`,{tA:{value:null},tDepth:e.tDepth,uInvP:e.uInvP,uNF:e.uNF,uRes:{value:new At}}),this.mComp=this.mat(t+`uniform sampler2D tScene,tAO,tFog,tFx;uniform vec2 uHalf;
      vec4 up(sampler2D t,float d0){ // nearest-depth aware upsample
        vec2 q=vUv*uHalf-.5;vec2 f=fract(q);vec2 b=(floor(q)+.5)/uHalf;vec4 s=vec4(0.);float w=0.;
        for(int i=0;i<4;i++){vec2 o=vec2(i&1,i>>1);vec2 u=b+o/uHalf;float d=lin(texture2D(tDepth,u).r);float k=mix(1.-f.x,f.x,o.x)*mix(1.-f.y,f.y,o.y)/(1e-3+abs(d-d0)/d0)+1e-5;s+=texture2D(t,u)*k;w+=k;}return s/w;}
      void main(){float dr=texture2D(tDepth,vUv).r;float d0=lin(dr);vec3 c=texture2D(tScene,vUv).rgb;c=min(c,vec3(400.));
        #ifdef LITE
        float ao=1.;
        #else
        float ao=dr>=.99999?1.:up(tAO,d0).r;
        #endif
        float lum=dot(c,vec3(.3,.6,.1));
        c*=mix(ao,1.,smoothstep(.5,3.,lum)*.8);vec4 f=up(tFog,d0);c=c*f.a+f.rgb;vec4 p=texture2D(tFx,vUv);c=c*(1.-p.a)+p.rgb;gl_FragColor=vec4(c,d0);}`,{tScene:{value:null},tAO:{value:null},tFog:{value:null},tFx:{value:null},uHalf:{value:new At},tDepth:e.tDepth,uInvP:e.uInvP,uNF:e.uNF});let n="uniform float uFocus,uStr;float coc(float d){float c=(d-uFocus)/d;return clamp(c*uStr,-1.,1.);}";this.mDofP=this.mat(`varying vec2 vUv;uniform sampler2D tA;uniform vec2 uPx;${n}void main(){vec3 s=vec3(0.);float w=0.,m=0.;for(int i=0;i<4;i++){vec2 o=vec2(i&1,i>>1)-.5;vec4 c=texture2D(tA,vUv+o*uPx);float k=1./(1.+max(c.r,max(c.g,c.b)));s+=c.rgb*k;w+=k;m+=coc(c.a);}gl_FragColor=vec4(s/w,m*.25);}`,{tA:{value:null},uPx:{value:new At},uFocus:{value:50},uStr:{value:0}}),this.mDof=this.mat(`varying vec2 vUv;uniform sampler2D tA;uniform vec2 uPx;uniform float uRad;
      void main(){vec4 c0=texture2D(tA,vUv);vec3 s=c0.rgb;float w=1.;float mx=abs(c0.a);float rad=uRad;
       for(int i=1;i<30;i++){float r=sqrt(float(i)/30.);float a=float(i)*2.39996;vec4 c=texture2D(tA,vUv+vec2(cos(a),sin(a))*r*rad*uPx);float cc=c.a>c0.a?min(abs(c.a),abs(c0.a)*1.5):abs(c.a);float k=smoothstep(r-.12,r+.12,cc);s+=mix(s/w,c.rgb,k);w+=1.;mx=max(mx,k*abs(c.a)*step(c.a,0.));}
       gl_FragColor=vec4(s/w,mx);}`,{tA:{value:null},uPx:{value:new At},uRad:{value:9}}),this.mDown=this.mat(`varying vec2 vUv;uniform sampler2D tA;uniform vec2 uPx;uniform float uFirst;
      vec3 S(vec2 o){vec3 c=texture2D(tA,vUv+o*uPx).rgb;return c;}float K(vec3 c){return uFirst>.5?1./(1.+max(c.r,max(c.g,c.b))*.25):1.;}
      void main(){vec3 a=S(vec2(-2,2)),b=S(vec2(0,2)),c=S(vec2(2,2)),d=S(vec2(-2,0)),e=S(vec2(0)),f=S(vec2(2,0)),g=S(vec2(-2,-2)),h=S(vec2(0,-2)),i=S(vec2(2,-2)),j=S(vec2(-1,1)),k=S(vec2(1,1)),l=S(vec2(-1,-1)),m=S(vec2(1,-1));
       vec3 q0=(j+k+l+m)*.25,q1=(a+b+d+e)*.25,q2=(b+c+e+f)*.25,q3=(d+e+g+h)*.25,q4=(e+f+h+i)*.25;float w0=K(q0)*.5,w1=K(q1)*.125,w2=K(q2)*.125,w3=K(q3)*.125,w4=K(q4)*.125;
       vec3 o=(q0*w0+q1*w1+q2*w2+q3*w3+q4*w4)/(w0+w1+w2+w3+w4);if(uFirst>.5){float l0=max(o.r,max(o.g,o.b));o*=smoothstep(.35,1.8,l0);}gl_FragColor=vec4(min(o,vec3(60.)),1.);}`,{tA:{value:null},uPx:{value:new At},uFirst:{value:0}}),this.mUp=this.mat("varying vec2 vUv;uniform sampler2D tA;uniform vec2 uPx;uniform float uK;void main(){vec3 s=vec3(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++)s+=texture2D(tA,vUv+vec2(x,y)*uPx).rgb*float((2-abs(x))*(2-abs(y)));gl_FragColor=vec4(s/16.*uK,1.);}",{tA:{value:null},uPx:{value:new At},uK:{value:1}}),this.mUp.blending=Ze,this.mUp.transparent=!0,this.mFinal=this.mat(`varying vec2 vUv;uniform sampler2D tA,tDof,tBloom;uniform vec2 uPx,uOut;uniform float uTime,uExpo,uDofOn,uSat,uWarm,uVig,uCA,uFade,uHurt,uBars,uFlash,uStorm,uRainLens;
      vec3 aces(vec3 v){v=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*v;vec3 a=v*(v+.0245786)-.000090537,b=v*(.983729*v+.432951)+.238081;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.);}
      vec3 tap(vec2 u){vec4 c=texture2D(tA,u);if(uDofOn>.5){vec4 b=texture2D(tDof,u);c.rgb=mix(c.rgb,b.rgb,smoothstep(.08,.45,b.a));}return c.rgb;}
      vec3 sm(vec2 u){vec3 c=texture2D(tA,u).rgb;return c/(1.+max(c.r,max(c.g,c.b)));}float sl(vec3 c){return dot(c/(1.+max(c.r,max(c.g,c.b))),vec3(.3,.59,.11));}
      float h1(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      void main(){vec2 u=vUv;vec2 c=u-.5;float r2=dot(c,c);
       
       #ifdef LITE
       // no multisampling on phones, so smooth the stair-steps here
       float lM=sl(texture2D(tA,u).rgb),lA=sl(texture2D(tA,u+vec2(-.5,-.5)*uPx).rgb),lB=sl(texture2D(tA,u+vec2(.5,-.5)*uPx).rgb),lC=sl(texture2D(tA,u+vec2(-.5,.5)*uPx).rgb),lD=sl(texture2D(tA,u+vec2(.5,.5)*uPx).rgb);
       vec2 dr=vec2(-((lA+lB)-(lC+lD)),(lA+lC)-(lB+lD));dr=clamp(dr/(min(abs(dr.x),abs(dr.y))+max((lA+lB+lC+lD)*.03,.008)),-6.,6.)*uPx;
       vec3 rA=.5*(sm(u-dr*.1667)+sm(u+dr*.1667)),rB=rA*.5+.25*(sm(u-dr*.5)+sm(u+dr*.5));float lR=dot(rB,vec3(.3,.59,.11)),l0=min(lM,min(min(lA,lB),min(lC,lD))),l1=max(lM,max(max(lA,lB),max(lC,lD)));
       vec3 col=lR<l0||lR>l1?rA:rB;col/=max(1.-max(col.r,max(col.g,col.b)),.002);
       #else
       vec3 col;float ca=uCA*r2*.0042;col.r=tap(u-c*ca).r;vec3 mid=tap(u);col.g=mid.g;col.b=tap(u+c*ca).b;       
       vec3 nb=texture2D(tA,u+vec2(uPx.x,0)).rgb+texture2D(tA,u-vec2(uPx.x,0)).rgb+texture2D(tA,u+vec2(0,uPx.y)).rgb+texture2D(tA,u-vec2(0,uPx.y)).rgb;
       if(uDofOn<.5||texture2D(tDof,u).a<.08)col+=clamp((mid-nb*.25)/(1.+mid),-.2,.2)*.35;
       #endif
       vec3 bl=texture2D(tBloom,u).rgb;col=mix(col,bl,.055)+bl*.045;
       col*=uExpo;col*=mix(1.,smoothstep(.95,.12,r2*1.15),uVig*.75);
       col=aces(col*1.12);
       // grade: cool shadows, amber highlights, gentle S curve
       float l=dot(col,vec3(.2126,.7152,.0722));col=mix(vec3(l),col,uSat);vec3 sh=vec3(.93,1.0,1.10),hi=vec3(1.06,1.0,.91);col*=mix(sh,hi,smoothstep(.04,.62,l+uWarm*.1));
       col=mix(col,col*col*(3.-2.*col),.28);col=max(col+vec3(-.002,.001,.006)*(1.-l),0.);
       col=mix(col,vec3(.35,.02,.0)*(.4+l),uHurt*smoothstep(.06,.5,r2));
       col=pow(col,vec3(1./2.2));float g=h1(gl_FragCoord.xy+fract(uTime)*311.)-.5;col+=g*.028*(1.-l*.6);
       float bar=uBars*max(0.,.5-.5*(uOut.x/uOut.y)/2.39);if(vUv.y<bar||vUv.y>1.-bar)col=vec3(0.);
       gl_FragColor=vec4(col*(1.-uFade),1.);}`,{tA:{value:null},tDof:{value:null},tBloom:{value:null},uPx:{value:new At},uOut:{value:new At(16,9)},uTime:Nt.uTime,uExpo:{value:1},uDofOn:{value:0},uSat:{value:1},uWarm:{value:0},uVig:{value:1},uCA:{value:1},uFade:{value:0},uHurt:{value:0},uBars:{value:0},uFlash:Nt.uFlash,uStorm:Nt.uStorm,uRainLens:{value:0}})}setQ(t){this.q=t;let e=t+1;this.maxPix=[72e4,1280*720,1920*1080,2560*1440][e],this.scaleMax=1,this.mFog.defines.STEPS=[9,12,20,28][e],this.mFog.needsUpdate=!0;for(let i of[this.mComp,this.mFinal])t<0?i.defines.LITE=1:delete i.defines.LITE,i.needsUpdate=!0;let n=this.sun.shadow;n.mapSize.setScalar([1024,1024,2048,3072][e]),n.map?.dispose(),n.map=null,this.r.shadowMap.autoUpdate=t>=0,this.fc=0,this.scale=t<0?.85:1,this.cap=0,this.capD=20,this.drops=0,this.cool=2,this.resize(!0)}makeRT(t,e){for(let l of["main","hdr","ao","ao2","fog","fog2","fxr","dA","dB"])this[l]?.dispose();this.bl?.forEach(l=>l.dispose());let n=(l,h,f={})=>{let d=new un(Math.max(1,l|0),Math.max(1,h|0),{type:e1,minFilter:we,magFilter:we,depthBuffer:!1,...f});return d.texture.generateMipmaps=!1,d};this.w=t,this.h=e;let i=new nr(t,e,mi);i.minFilter=i.magFilter=ke,this.main=n(t,e,{depthBuffer:!0,depthTexture:i,samples:this.q>=1?4:0}),this.hdr=n(t,e);let s=Math.ceil(t/2),o=Math.ceil(e/2);this.ao=n(s,o,{type:Mn}),this.ao2=n(s,o,{type:Mn}),this.fog=n(s,o),this.fog2=n(s,o),this.fxr=n(s,o),this.dA=n(s,o),this.dB=n(s,o),this.bl=[];let a=s,c=o;for(let l=0;l<(this.q<0?5:6);l++)this.bl.push(n(a,c)),a=Math.max(2,a>>1),c=Math.max(2,c>>1);this.U.tDepth.value=i,this.U.uRes.value.set(t,e)}resize(t){let e=innerWidth,n=innerHeight,i=Math.min(devicePixelRatio||1,2),s=e*n*i*i,o=i*Math.min(1,Math.sqrt(this.maxPix/s))*this.scale,a=Math.max(320,Math.round(e*o/4)*4),c=Math.max(180,Math.round(n*o/4)*4),l=Math.round(e*Math.min(i,1.5)),h=Math.round(n*Math.min(i,1.5));(l!==this.ow||h!==this.oh)&&(this.r.setPixelRatio(1),this.r.setSize(l,h,!1),this.ow=l,this.oh=h),(t||a!==this.w||c!==this.h)&&this.makeRT(a,c),this.camera.aspect=e/n,this.camera.zoom=yt(this.camera.aspect/1.05,.55,1),this.camera.updateProjectionMatrix()}pass(t,e,n){this.quad.material=t,this.r.setRenderTarget(e),n&&(this.r.setClearColor(0,0),this.r.clear()),this.r.render(this.qs,this.qc)}frame(t){if(!this.adaptive)return;let e=this.ft=en(this.ft,Math.min(t*1e3,60),1.2,t);if(this.cool=(this.cool||0)-t,this.capT=(this.capT||0)-t,this.cool>0)return;let n=(i,s)=>{this.scale=i,this.resize(),this.cool=s};if(e>18.6){if(this.drops||(this.ft0=e),this.drops>=4&&e>this.ft0-2){this.drops=0,this.cap=0,n(Math.min(1,this.scaleMax),30);return}this.scale>.55&&(this.drops++,this.cap=this.scale*.96,this.capT=this.capD=Math.min(240,(this.capD||20)*1.6),n(Math.max(.55,this.scale*.9),1.6))}else if(e<17.4){this.drops=0;let i=this.cap&&this.capT>0?Math.min(this.cap,this.scaleMax):this.scaleMax;this.scale<i-.01&&n(Math.min(i,this.scale*1.07),e<13.5?3:5)}}render(){let t=this.r,e=this.camera,n=this.U,i=t.getContext();t.info.reset();let s=null;this.timer&&this.qry.length<6&&(s=i.createQuery(),i.beginQuery(this.timer.TIME_ELAPSED_EXT,s)),e.updateMatrixWorld();let o=this.sun,a=this.shadowSize,c=o.shadow.camera;c.right!==a&&(c.left=-a,c.right=a,c.top=a*.8,c.bottom=-a*.8,c.near=10,c.far=900,c.updateProjectionMatrix());let l=this.shadowFocus,h=a*2/o.shadow.mapSize.x,f=new I(0,1,0).cross(Nt.uSunDir.value).normalize(),d=Nt.uSunDir.value.clone().cross(f),u=Math.round(l.dot(f)/h)*h,m=Math.round(l.dot(d)/h)*h,v=l.dot(Nt.uSunDir.value);o.target.position.copy(f).multiplyScalar(u).addScaledVector(d,m).addScaledVector(Nt.uSunDir.value,v),o.position.copy(o.target.position).addScaledVector(Nt.uSunDir.value,420),o.color.copy(Nt.uSunCol.value),o.intensity=Nt.uSunI.value*7.5;let g=this.q<0;g&&(this.fc++&1)===0&&(t.shadowMap.needsUpdate=!0),t.setRenderTarget(this.main),t.setClearColor(0,1),t.clear(),t.render(this.scene,e),n.uInvP.value.copy(e.projectionMatrixInverse),n.uInvV.value.copy(e.matrixWorld),n.uNF.value.set(e.near,e.far);let p=this.ao.width,y=this.ao.height;this.mBlur.uniforms.uRes.value.set(p,y),g||(this.mAO.uniforms.uRes.value.set(p,y),this.mAO.uniforms.uP.value.copy(e.projectionMatrix),this.pass(this.mAO,this.ao),this.mBlur.uniforms.tA.value=this.ao.texture,this.pass(this.mBlur,this.ao2));let _=this.mFog.uniforms;_.uCam.value.copy(e.position),_.tShadow.value=o.shadow.map?.texture,_.uShM.value.copy(o.shadow.matrix),this.pass(this.mFog,this.fog),this.mBlur.uniforms.tA.value=this.fog.texture,this.pass(this.mBlur,this.fog2),t.setRenderTarget(this.fxr),t.setClearColor(0,0),t.clear(),this.fx.children.length&&t.render(this.fx,e);let x=this.mComp.uniforms;x.tScene.value=this.main.texture,x.tAO.value=g?this.white:this.ao2.texture,x.tFog.value=this.fog2.texture,x.tFx.value=this.fxr.texture,x.uHalf.value.set(p,y),this.pass(this.mComp,this.hdr);let P=!g&&this.dof.on&&this.dof.strength>.02,T=this.mFinal.uniforms;if(P){let F=this.mDofP.uniforms;F.tA.value=this.hdr.texture,F.uPx.value.set(1/this.w,1/this.h),F.uFocus.value=this.dof.cur,F.uStr.value=this.dof.strength,this.pass(this.mDofP,this.dA);let O=this.mDof.uniforms;O.tA.value=this.dA.texture,O.uPx.value.set(1/p,1/y),O.uRad.value=y*.013,this.pass(this.mDof,this.dB)}let E=this.mDown.uniforms,R=this.bl.length,w=this.hdr;for(let F=0;F<R;F++)E.tA.value=w.texture,E.uPx.value.set(1/w.width,1/w.height),E.uFirst.value=F===0?1:0,this.pass(this.mDown,this.bl[F]),w=this.bl[F];let M=this.mUp.uniforms;for(let F=R-1;F>0;F--)M.tA.value=this.bl[F].texture,M.uPx.value.set(1/this.bl[F].width,1/this.bl[F].height),M.uK.value=.85,this.pass(this.mUp,this.bl[F-1]);T.tA.value=this.hdr.texture,T.tDof.value=this.dB.texture,T.tBloom.value=this.bl[0].texture,T.uPx.value.set(1/this.w,1/this.h),T.uOut.value.set(this.ow,this.oh),T.uDofOn.value=P?1:0,T.uExpo.value=this.expo;let L=this.grade;for(T.uSat.value=L.sat,T.uWarm.value=L.warm,T.uVig.value=L.vig,T.uCA.value=L.ca,T.uFade.value=L.fade,T.uHurt.value=L.hurt,T.uBars.value=L.bars,this.pass(this.mFinal,null),s&&(i.endQuery(this.timer.TIME_ELAPSED_EXT),this.qry.push(s));this.qry.length&&i.getQueryParameter(this.qry[0],i.QUERY_RESULT_AVAILABLE);){let F=i.getQueryParameter(this.qry[0],i.QUERY_RESULT)/1e6;i.deleteQuery(this.qry.shift()),F>0&&F<500&&(this.gpu=this.gpu?this.gpu*.95+F*.05:F)}}};var za=class{constructor(t){this.e=t;let e=this.W=1536,n=this.H=512;this.strip=0,this.N=12,this.rt=new un(e,n,{type:Tn,depthBuffer:!1,minFilter:we,magFilter:we,wrapS:hn});let i=`vec3 dirOf(vec2 u){float a=(u.x-.5)*6.28318;float v=u.y*1.15-.15;float e=sign(v)*v*v*1.5707;return vec3(sin(a)*cos(e),sin(e),-cos(a)*cos(e));}
      vec2 uvOf(vec3 d){float a=atan(d.x,-d.z);float e=asin(clamp(d.y,-1.,1.))/1.5707;float v=sign(e)*sqrt(abs(e));return vec2(a/6.28318+.5,(v+.15)/1.15);}`;this.m=new ue({depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",uniforms:{...Nt,uOpen:{value:0}},fragmentShader:`precision highp sampler3D;varying vec2 vUv;uniform sampler3D tNoise3;uniform float uTime,uStorm,uSunI,uOpen;uniform vec3 uSunDir,uSunCol;${i}
      float D(vec3 p){vec3 q=p*vec3(.00033,.00062,.00033)+vec3(uTime*.0011,0.,uTime*.0016);float n=texture(tNoise3,q).r*.62+texture(tNoise3,q*2.9+.2).r*.27+texture(tNoise3,q*8.1).g*.11;
        float h=(p.y-700.)/1100.;float cov=mix(.52,.33,uStorm)+uOpen*.12;return max(0.,smoothstep(cov,cov+.30,n*(1.-pow(abs(h*1.6-.62),2.)*.42)));}
      void main(){vec3 d=dirOf(vUv);vec3 dd=normalize(vec3(d.x,max(d.y,-.02),d.z));float s=max(dot(dd,uSunDir),0.);float y=max(dd.y,0.);
        float az=max(dot(normalize(dd.xz),normalize(uSunDir.xz)),0.);
        vec3 hor=mix(vec3(.17,.15,.25),vec3(1.05,.36,.11),pow(az,2.6)*.9);vec3 zen=vec3(.045,.085,.19);
        vec3 c=mix(hor,mix(vec3(.30,.22,.36),vec3(.95,.42,.30),pow(az,3.)*.7),smoothstep(0.,.16,y));c=mix(c,zen,smoothstep(.07,.62,y));
        c+=uSunCol*(pow(s,9.)*.22+pow(s,70.)*.9+pow(s,900.)*5.)*uSunI;c*=mix(1.,.62,uStorm);
        // clouds
        float th=0.;vec3 S=vec3(0.);float T=1.;if(dd.y>.012){float t0=700./dd.y,t1=1800./dd.y;t1=min(t1,t0+7000.);if(t0<26000.){float dt=(t1-t0)/26.;float jit=fract(sin(dot(vUv,vec2(912.7,431.3)))*4371.);
          for(int i=0;i<26;i++){vec3 p=dd*(t0+dt*(float(i)+jit));float de=D(p);if(de>.01){float ld=D(p+uSunDir*170.)+D(p+uSunDir*430.)*1.3;float hh=(p.y-700.)/1100.;
              float lit=exp(-ld*1.5);float edge=exp(-de*2.2);float ph=.35+1.6*pow(s,6.)+3.*pow(s,40.);
              vec3 L=uSunCol*uSunI*mix(1.,.45,uStorm)*(lit*ph*1.0+pow(az,2.)*.34*(1.-hh)*exp(-ld*.5))+mix(vec3(.075,.095,.15),vec3(.035,.047,.072),uStorm)*(.55+.9*hh);
              float a=1.-exp(-de*dt*.0042);S+=T*a*L;T*=1.-a;th+=a*T;if(T<.02)break;}}
          float fade=exp(-t0*.00012);S=mix(c*(1.-T),S,fade);T=mix(1.,T,mix(1.,fade,.35));}}
        c=c*T+S;gl_FragColor=vec4(c,1.-T);}`}),this.qs=new gi,this.q=new Dt(new pn(2,2),this.m),this.q.frustumCulled=!1,this.qs.add(this.q),this.qc=new Kn(-1,1,1,-1,0,1),this.dm=new ue({side:Ke,depthWrite:!1,uniforms:{...Nt,tSky:{value:this.rt.texture},uGain:{value:1}},vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 vD;uniform sampler2D tSky,tNoise2;uniform float uFlash,uTime,uSunI,uGain;uniform vec3 uFlashPos,uSunDir,uSunCol;${i}
      void main(){vec3 d=normalize(vD);vec2 u=uvOf(d);vec4 c=texture2D(tSky,u,-8.);vec3 o=c.rgb;float s=dot(d,uSunDir);o+=uSunCol*uSunI*smoothstep(.99966,.99985,s)*60.*(1.-c.a);
        if(uFlash>.001){float k=max(dot(d,normalize(uFlashPos-cameraPosition)),0.);float n=texture2D(tNoise2,u*vec2(9.,4.)).r;o+=vec3(.55,.68,1.)*uFlash*c.a*(pow(k,14.)*2.2*(.4+n)+pow(k,3.)*.16+.02);}
        gl_FragColor=vec4(o*uGain,1.);}`}),this.dome=new Dt(new vi(4e3,48,32),this.dm),this.dome.frustumCulled=!1,this.dome.renderOrder=-10,t.scene.add(this.dome),this.pm=new er(t.r),this.envS=new gi;let s=this.dome.clone();s.material=this.dm.clone(),s.material.uniforms={...this.dm.uniforms,uFlash:{value:0},uSunI:{value:0}},this.envS.add(s)}update(t){let e=this.e.r,n=t?1:this.N,i=Math.ceil(this.W/n),s=t?0:this.strip*i;this.strip=(this.strip+1)%this.N,this.rt.scissorTest=!0,this.rt.scissor.set(s,0,i,this.H),e.setRenderTarget(this.rt),e.render(this.qs,this.qc),this.rt.scissorTest=!1,e.setRenderTarget(null)}env(){let t=this.envRT;this.envRT=this.pm.fromScene(this.envS,0,.1,5e3),this.e.scene.environment=this.envRT.texture,t?.dispose()}};var lr=16384,Ba=class{constructor(t){this.e=t;let e=this.g=new ds;e.setAttribute("position",new Ot(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),e.setIndex([0,1,2,0,2,3]);let n=l=>{let h=new wn(new Float32Array(lr*l),l);return h.setUsage(Be),h};this.a=n(4),this.b=n(4),this.c=n(4),this.d=n(4);for(let l=0;l<lr;l++)this.a.array[l*4+3]=-1e4;e.setAttribute("a",this.a),e.setAttribute("b",this.b),e.setAttribute("c",this.c),e.setAttribute("d",this.d),e.instanceCount=lr,this.head=0,this.from=0,this.dirty=0;let i=l=>`attribute vec4 a,b,c,d;uniform float uTime;varying vec2 vQ;varying vec4 vM;varying vec3 vC;varying float vZ;varying float vF;uniform vec3 uWind;uniform float uAsp;
      // a: pos,birth  b: vel,life  c: size0,size1,type,seed  d: colour,drag
      void main(){float t=(uTime-a.w)/b.w;float ty=c.z;bool mine=${l?"(ty<2.5||ty>5.5)":"(ty>2.5&&ty<5.5)"};if(t<0.||t>=1.||!mine){gl_Position=vec4(2.,2.,2.,1.);return;}
        float s=t*b.w;float k=max(d.w,.01);float dr=(1.-exp(-k*s))/k;vec3 p=a.xyz+b.xyz*dr;float sd=c.w*37.;
        float grav=ty<.5?3.2:ty<1.5?1.7:ty<2.5?-.4:ty<3.5?-9.8:ty<4.5?1.2:ty<5.5?.3:0.;p.y+=grav*(ty<3.5&&ty>2.5?s*s*.5:s*s*.5/(1.+s*.6));
        float tb=ty<2.5?.55:ty<3.5?.05:1.1;p+=vec3(sin(s*1.7+sd),sin(s*1.3+sd*1.7)*.5,cos(s*1.5+sd*2.3))*tb*s*(ty<4.5&&ty>3.5?1.3:.8);p+=uWind*s*(ty<1.5||ty>5.5?.9:ty>3.5?1.:.15)*min(s*.4,1.);
        vec4 mv=viewMatrix*vec4(p,1.);float sz=mix(c.x,c.y,ty<.5?1.-pow(1.-t,2.2):ty<2.5||ty>5.5?1.-pow(1.-t,2.):t);vec2 q=position.xy;
        if(ty>2.5&&ty<4.5){vec3 v=b.xyz*exp(-k*s)+vec3(0.,ty<3.5?-9.8*s:1.2,0.)+vec3(cos(s*1.7+sd),0.,sin(s*1.5+sd))*tb*1.7;vec3 vv=(viewMatrix*vec4(v,0.)).xyz;float l=length(vv.xy);vec2 dn=l>.01?vv.xy/l:vec2(0.,1.);float st=sz+l*(ty<3.5?.022:.012);mv.xy+=dn*q.y*st+vec2(-dn.y,dn.x)*q.x*sz;}
        else{float r=sd+s*(fract(sd)-.5)*(ty<.5?2.2:.7);mv.xy+=mat2(cos(r),sin(r),-sin(r),cos(r))*q*sz;}
        vQ=q;vM=vec4(t,ty,c.w,sz);vC=d.rgb;vZ=-mv.z;vF=exp(-vZ*.0011);gl_Position=projectionMatrix*mv;}`,s={...Nt,uWind:{value:new I(1.6,0,1.2)},tDepth:t.U.tDepth,uNF:t.U.uNF,uHalf:{value:new At}};this.U=s;let o={transparent:!0,depthWrite:!1,blending:$r,blendSrc:jr,blendDst:hs,blendEquation:hi};this.mS=new ue({...o,depthTest:!1,uniforms:s,vertexShader:i(!0),fragmentShader:`varying vec2 vQ;varying vec4 vM;varying vec3 vC;varying float vZ,vF;uniform sampler2D tDepth,tNoise2;uniform vec2 uNF,uHalf;uniform float uTime,uSunI,uFlash,uStorm;uniform vec3 uSunCol,uAmb,uSunDir;uniform vec4 uLPos[6];uniform vec3 uLCol[6];
      void main(){float d=texture2D(tDepth,gl_FragCoord.xy/uHalf).r;float z=uNF.x*uNF.y/(uNF.y-d*(uNF.y-uNF.x));float sf=clamp((z-vZ)/(vM.w*.45+.05),0.,1.)*smoothstep(.4,2.,vZ);if(sf<=0.)discard;
        float t=vM.x,r=length(vQ);float sd=vM.z;vec2 u=vQ*.23+vec2(sd*7.3,sd*3.1);float n=texture2D(tNoise2,u+vec2(0.,-t*.22)).r,n2=texture2D(tNoise2,u*2.3+vec2(t*.1,-t*.35)).g;float nn=n*.6+n2*.4;
        if(vM.y<.5){float body=smoothstep(1.,.15,r);float er=smoothstep(t*.95-.12,t*.95+.32,nn*1.05*body+.12*(1.-t));float heat=clamp(body*nn*2.1*(1.05-t*.95),0.,1.35);
          vec3 c=mix(vec3(1.4,.10,.01),vec3(5.2,1.35,.16),smoothstep(.08,.5,heat));c=mix(c,vec3(9.5,5.6,2.0),smoothstep(.55,1.15,heat));c*=vC;float al=er*body*sf;float sm=smoothstep(.45,1.,t);c=mix(c,vec3(.10,.055,.04),sm*.8);
          gl_FragColor=vec4(c*al*vF*.85*smoothstep(1.5,26.,vZ+4.),al*mix(.30,.46,sm));}
        else{float body=smoothstep(1.,.35,r+(nn-.5)*.95);float al=body*smoothstep(vM.y<1.5?.05:0.,vM.y<1.5?.34:.10,t)*pow(1.-t,1.25)*sf*(vM.y<1.5?.38:vM.y<2.5?.45:.26);
          vec3 nr=normalize(vec3(vQ+(vec2(n,n2)-.5)*1.3,sqrt(max(0.,1.-r*r))+.25));vec3 ls=normalize((viewMatrix*vec4(uSunDir,0.)).xyz);float dl=clamp(dot(nr,ls)*.5+.42,0.,1.);
          vec3 L=uAmb*1.25+uSunCol*uSunI*dl*.75+vec3(.6,.72,1.)*uFlash*.5;if(vM.y<1.5)L*=3.1;vec3 c=vC*L;if(vM.y<1.5)c+=vec3(1.7,.42,.06)*exp(-t*9.)*body*.8;gl_FragColor=vec4(c*al,al);}
      }`}),this.mH=new ue({...o,depthTest:!0,uniforms:s,vertexShader:i(!1),fragmentShader:`varying vec2 vQ;varying vec4 vM;varying vec3 vC;varying float vZ,vF;uniform float uTime;
      void main(){float t=vM.x;float r=length(vQ);float a;if(vM.y<4.5){a=smoothstep(1.,.0,abs(vQ.x))*smoothstep(1.,.3,abs(vQ.y));a*=(1.-t)*(vM.y>3.5?.65+.6*sin(uTime*24.+vM.z*90.):1.);}else{a=exp(-r*r*5.)-.0067;a=max(a,0.)*sin(3.14159*min(t*1.4+.12,1.))*(.8+.35*sin(uTime*17.+vM.z*77.));}
        gl_FragColor=vec4(vC*max(a,0.)*vF,0.);}`});let a=new Dt(e,this.mS),c=new Dt(e,this.mH);a.frustumCulled=c.frustumCulled=!1,c.renderOrder=20,t.fx.add(a),t.scene.add(c)}emit(t,e,n,i,s,o,a,c,l,h,f=1,d=1,u=1,m=.8){let v=this.head,g=v*4;this.head=(v+1)%lr,this.dirty++;let p=this.a.array,y=this.b.array,_=this.c.array,x=this.d.array;p[g]=e,p[g+1]=n,p[g+2]=i,p[g+3]=Nt.uTime.value-(this.back||0),y[g]=s,y[g+1]=o,y[g+2]=a,y[g+3]=c,_[g]=l,_[g+1]=h,_[g+2]=t,_[g+3]=Math.random(),x[g]=f,x[g+1]=d,x[g+2]=u,x[g+3]=m}burst(t,e,n,i,s,o,a,c,{up:l=0,drag:h=1,spread:f=.3,flat:d=1}={}){for(let u=0;u<n;u++){let m=Math.random()*En,v=Math.random()*2-1,g=Math.sqrt(1-v*v),p=i*(.35+.65*Math.random()),y=Math.cos(m)*g,_=v*d,x=Math.sin(m)*g;this.emit(t,e.x+y*f,e.y+Math.abs(_)*f,e.z+x*f,y*p,_*p+l*(.5+Math.random()),x*p,s*(.6+.6*Math.random()),o*(.7+.6*Math.random()),a*(.7+.6*Math.random()),c[0],c[1],c[2],h)}}flush(){if(this.U.uHalf.value.set(this.e.fxr.width,this.e.fxr.height),!this.dirty)return;let t=this.dirty>=lr;for(let e of[this.a,this.b,this.c,this.d]){if(e.clearUpdateRanges(),!t){let n=this.head,i=this.from;n>i?e.addUpdateRange(i*4,(n-i)*4):(e.addUpdateRange(i*4,(lr-i)*4),n&&e.addUpdateRange(0,n*4))}e.needsUpdate=!0}this.from=this.head,this.dirty=0}},Ha=class{constructor(t,e=1600){this.max=e;let n=(i,s,o)=>{let a=new ds;a.setAttribute("position",new Ot(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),a.setIndex([0,1,2,0,2,3]),a.setAttribute("a",this.a);let c=new Dt(a,new ue({transparent:!0,depthWrite:!1,blending:Ze,uniforms:Nt,vertexShader:i,fragmentShader:s,side:le}));return c.frustumCulled=!1,c.renderOrder=o,t.scene.add(c),a};this.a=new wn(new Float32Array(e*4),4),this.a.setUsage(Be),this.n=0,this.g1=n("attribute vec4 a;varying vec2 vQ;varying float vS,vZ;void main(){float s=fract(a.w)*50.;float sz=floor(a.w)*.1;vec4 mv=viewMatrix*vec4(a.xyz,1.);sz*=max(.29,min(1.,-mv.z*.0032));vQ=position.xy;vS=s;mv.xy+=vec2(position.x*.55,position.y+.62)*sz*2.1;vZ=-mv.z;gl_Position=projectionMatrix*mv;}",`varying vec2 vQ;varying float vS,vZ;uniform float uTime;uniform sampler2D tNoise2;void main(){vec2 q=vQ;float y=q.y*.5+.5;float n=texture2D(tNoise2,vec2(q.x*.22+vS,y*.32-uTime*.85+vS)).r-.5;q.x+=n*1.5*y;float w=mix(.55,.05,pow(y,.8))*smoothstep(0.,.16,y);float f=smoothstep(w,w*.15,abs(q.x));f*=smoothstep(1.,.45,y+n*.5);
       vec3 c=mix(vec3(2.6,.42,.04),vec3(7.,3.2,.8),f*f*(1.-y*.6));float halo=exp(-dot(vQ*vec2(1.,.9)+vec2(0.,.2),vQ*vec2(1.,.9)+vec2(0.,.2))*4.5)-.02;gl_FragColor=vec4((c*f+vec3(1.5,.45,.08)*max(halo,0.)*.32)*exp(-vZ*.0016),1.);}`,12),this.g2=n("attribute vec4 a;varying vec2 vQ;varying float vS;void main(){float s=fract(a.w);float sz=floor(a.w)*.1;vQ=position.xy;vS=s;vec3 p=vec3(a.x+position.x*7.5*sz,a.y-(sz<1.2?2.05:1.0*sz)+.12,a.z+position.y*7.5*sz);vec4 q=projectionMatrix*viewMatrix*vec4(p,1.);q.z-=.0009*q.w;gl_Position=q;}","varying vec2 vQ;varying float vS;uniform float uTime;uniform sampler2D tNoise2;void main(){float r=dot(vQ,vQ);float f=max(0.,1.-r);f*=f*f;float fl=.8+.2*sin(uTime*11.+vS*90.)*sin(uTime*7.3+vS*50.);float n=texture2D(tNoise2,vQ*.3+vS).g;gl_FragColor=vec4(vec3(.62,.19,.035)*f*fl*(.35+n)*.17,1.);}",2)}begin(){this.n=0}add(t,e,n,i,s){if(this.n>=this.max)return;let o=this.n++*4,a=this.a.array;a[o]=t,a[o+1]=e,a[o+2]=n,a[o+3]=Math.round(i*10)+Math.min(.99,s)}end(){this.a.clearUpdateRanges(),this.a.addUpdateRange(0,this.n*4),this.a.needsUpdate=!0,this.g1.instanceCount=this.g2.instanceCount=this.n}};var Va=class{constructor(t){this.W=t,this.on=!1,this.vol=.9,this.int=0,this.muted=!1,this.count={}}start(){if(this.on){this.c.resume();return}let t=this.c=new(window.AudioContext||window.webkitAudioContext);this.on=!0;let e=this.master=t.createGain();e.gain.value=this.muted?0:this.vol;let n=t.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=5,n.attack.value=.004,n.release.value=.22,e.connect(n),n.connect(t.destination);let i=3.6*t.sampleRate|0,s=t.createBuffer(2,i,t.sampleRate);for(let g=0;g<2;g++){let p=s.getChannelData(g),y=0;for(let _=0;_<i;_++){let x=_/i;y+=(Math.random()*2-1-y)*(.75-.62*x),p[_]=y*Math.pow(1-x,2.6)*(_<900?_/900:1)}}this.rev=t.createConvolver(),this.rev.buffer=s;let o=t.createGain();o.gain.value=1.5,this.rev.connect(o),o.connect(e),this.sfx=t.createGain(),this.sfx.gain.value=1,this.sfx.connect(e);let a=t.createGain();a.gain.value=.35,this.sfx.connect(a),a.connect(this.rev),this.mus=t.createGain(),this.mus.gain.value=.62,this.mus.connect(e);let c=t.createGain();c.gain.value=.55,this.mus.connect(c),c.connect(this.rev);let l=t.sampleRate*4,h=this.nb=t.createBuffer(1,l,t.sampleRate),f=this.bb=t.createBuffer(1,l,t.sampleRate),d=h.getChannelData(0),u=f.getChannelData(0),m=0;for(let g=0;g<l;g++){let p=Math.random()*2-1;d[g]=p,m=(m+.02*p)/1.02,u[g]=m*3.4}let v=(g,p,y,_,x)=>{let P=t.createBufferSource();P.buffer=g,P.loop=!0;let T=t.createBiquadFilter();T.type=p,T.frequency.value=y,T.Q.value=_;let E=t.createGain();return E.gain.value=x,P.connect(T),T.connect(E),E.connect(this.sfx),P.start(0,Math.random()*3),{g:E.gain,f:T.frequency}};this.wind=v(f,"bandpass",260,.7,.16),this.rain=v(h,"highpass",2600,.4,0),this.rain2=v(f,"lowpass",900,.3,0),this.crowd=v(f,"bandpass",420,1.1,0),this.crowd2=v(h,"bandpass",900,2.2,0),this.fl1=v(f,"lowpass",620,.6,0),this.fl2=v(h,"bandpass",1500,.6,0),this.rush=v(h,"bandpass",700,.5,0),this.next=t.currentTime+.1,this.beat=0,this.pads=[],this.bar=-1}mute(){return this.muted=!this.muted,this.on&&this.master.gain.setTargetAtTime(this.muted?0:this.vol,this.c.currentTime,.05),this.muted}at(t,e=45,n=0){let i=this.c,s=this.W.e.camera,o=1,a=0,c=0;if(t){let d=new I().copy(t).sub(s.position);c=d.length(),o=1/(1+Math.pow(c/e,1.35)),d.applyQuaternion(s.quaternion.clone().invert()),a=yt(d.x/(c+8),-.85,.85)}let l=i.createGain(),h=i.createStereoPanner(),f=i.createBiquadFilter();return f.type="lowpass",f.frequency.value=yt(19e3/(1+c/90),700,19e3),h.pan.value=a,l.connect(f),f.connect(h),h.connect(this.sfx),{o:l,g:o,d:c,t:i.currentTime+Math.min(c/900,.35)}}ok(t,e=0){if(this.count[t]=(this.count[t]||0)+1,!this.on)return!1;if(e){this.lt=this.lt||{};let n=this.c.currentTime;if(n-(this.lt[t]||-9)<e)return!1;this.lt[t]=n}return!0}noise(t,e,n,i,s,o,a,c=.7,l=this.nb,h=.004){let f=this.c,d=f.createBufferSource();d.buffer=l,d.loop=!0;let u=f.createBiquadFilter();u.type=s,u.Q.value=c,u.frequency.setValueAtTime(o,e),u.frequency.exponentialRampToValueAtTime(Math.max(20,a),e+n);let m=f.createGain();return m.gain.setValueAtTime(0,e),m.gain.linearRampToValueAtTime(i,e+h),m.gain.exponentialRampToValueAtTime(8e-4,e+n),d.connect(u),u.connect(m),m.connect(t),d.start(e,Math.random()*3),d.stop(e+n+.05),m}tone(t,e,n,i,s,o,a="sine",c=.004){let l=this.c,h=l.createOscillator(),f=l.createGain();return h.type=a,h.frequency.setValueAtTime(s,e),h.frequency.exponentialRampToValueAtTime(Math.max(12,o),e+n),f.gain.setValueAtTime(0,e),f.gain.linearRampToValueAtTime(i,e+c),f.gain.exponentialRampToValueAtTime(8e-4,e+n),h.connect(f),f.connect(t),h.start(e),h.stop(e+n+.05),h}thunder(t,e=1,n=0){if(!this.ok("thunder"))return;let{o:i,g:s,t:o}=this.at(t,150),a=o+n,c=s*e;if(e>.5){this.noise(i,a,.22,1.5*c,"highpass",2600,900,.4);for(let l=0;l<7;l++)this.noise(i,a+.03+pt(0,.35),pt(.05,.16),pt(.4,1)*c,"bandpass",pt(900,3200),pt(300,800),.8)}this.noise(i,a+.04,3.8,2.6*c,"lowpass",e>.5?520:190,55,.5,this.bb,.03);for(let l=0;l<5;l++)this.noise(i,a+.3+l*.38+pt(0,.25),pt(.7,1.5),pt(.8,1.8)*c,"lowpass",pt(120,260),50,.8,this.bb,.09);this.tone(i,a,1.4,.9*c,72,26)}boom(t,e=1){if(!this.ok("boom"))return;let{o:n,g:i,t:s}=this.at(t,70),o=i*e;this.tone(n,s,1.1,1.5*o,118,28),this.noise(n,s,1.5,1.9*o,"lowpass",2400,70,.5,this.nb,.006),this.noise(n,s+.05,2.4,1.5*o,"lowpass",420,50,.6,this.bb,.03);for(let a=0;a<5;a++)this.noise(n,s+pt(.1,.9),.06,.25*o,"bandpass",pt(900,3e3),700,3)}crash(t,e=1){if(!this.ok("crash"))return;let{o:n,g:i,t:s}=this.at(t,80),o=i*e;this.tone(n,s,1.6,1.3*o,80,22),this.noise(n,s,2.2,1.6*o,"lowpass",900,60,.5,this.bb,.01);for(let a=0;a<16;a++){let c=s+Math.pow(Ue(),1.5)*1.5;this.noise(n,c,pt(.05,.16),pt(.25,.8)*o,"bandpass",pt(260,1500),pt(120,500),5)}}thud(t){if(!this.ok("thud"))return;let{o:e,g:n,t:i}=this.at(t,45);this.tone(e,i,.7,1.4*n,75,26),this.noise(e,i,.6,1.1*n,"lowpass",500,60,.5,this.bb)}step(t){if(!this.ok("step",.09))return;let{o:e,g:n,t:i}=this.at(t,26);n<.05||(this.tone(e,i,.4,.8*n,58,26),this.noise(e,i,.3,.6*n,"lowpass",300,60,.5,this.bb))}growl(t,e,n,i,s){let{o,g:a,t:c}=this.at(t,s),l=this.c,h=a*e,f=l.createGain();f.gain.setValueAtTime(0,c),f.gain.linearRampToValueAtTime(h,c+i*.1),f.gain.setValueAtTime(h,c+i*.45),f.gain.exponentialRampToValueAtTime(.001,c+i);let d=l.createWaveShaper(),u=new Float32Array(257);for(let y=0;y<257;y++){let _=y/128-1;u[y]=Math.tanh(_*3.6)}d.curve=u,f.connect(d),d.connect(o);let m=[[310,480,230,3,1],[820,1240,560,4,.75],[1900,2500,1300,4,.35]].map(([y,_,x,P,T])=>{let E=l.createBiquadFilter();E.type="bandpass",E.Q.value=P,E.frequency.setValueAtTime(y*n,c),E.frequency.linearRampToValueAtTime(_*n,c+i*.25),E.frequency.linearRampToValueAtTime(x*n,c+i);let R=l.createGain();return R.gain.value=T*2.2,E.connect(R),R.connect(f),E}),v=l.createBiquadFilter();v.type="lowpass",v.frequency.value=230*n,v.connect(f);for(let[y,_]of[[1,"sawtooth"],[1.017,"sawtooth"],[.502,"square"],[1.49,"sawtooth"]]){let x=l.createOscillator();x.type=_;let P=62*n*y;x.frequency.setValueAtTime(P*.8,c),x.frequency.linearRampToValueAtTime(P*1.75,c+i*.18),x.frequency.linearRampToValueAtTime(P*1.35,c+i*.5),x.frequency.exponentialRampToValueAtTime(P*.55,c+i);let T=l.createOscillator(),E=l.createGain();T.frequency.value=pt(23,34)*n,E.gain.value=P*.55,T.connect(E),E.connect(x.frequency);let R=l.createGain();R.gain.value=.3,x.connect(R),m.forEach(w=>R.connect(w)),R.connect(v),x.start(c),T.start(c),x.stop(c+i+.1),T.stop(c+i+.1)}let g=l.createBufferSource();g.buffer=this.nb,g.loop=!0;let p=l.createGain();p.gain.value=.55,g.connect(p),m.forEach(y=>p.connect(y)),g.start(c,Ue()*3),g.stop(c+i+.1)}roar(t,e=1,n=1){this.ok("roar",.6)&&(this.growl(t,e*.95,n,2.9/n**.3,170),this.growl(t,e*.4,n*1.9,2.2,170))}beast(t,e=1){if(!this.ok("beast",.5))return;this.growl(t,e*.8,.62,2.1,80);let{o:n,g:i,t:s}=this.at(t,80),o=this.tone(n,s+.1,1.8,.35*i*e,170,95,"sawtooth",.2)}inhale(t){if(!this.ok("inhale"))return;let{o:e,g:n,t:i}=this.at(t,120);this.noise(e,i,1.35,1.2*n,"bandpass",260,2300,1.1,this.nb,1.05),this.tone(e,i,1.3,.5*n,48,120,"sawtooth",1)}flame(){this.flT=.16,this.count.flame=(this.count.flame||0)+1}whoosh(t,e=1){if(!this.ok("whoosh",.2))return;let{o:n,g:i,t:s}=this.at(t,60);this.noise(n,s,.95,1.9*i*e,"lowpass",160,420,.8,this.bb,.34),this.noise(n,s+.12,.6,.3*i*e,"bandpass",420,240,.8,this.nb,.2)}cast(t,e){if(!this.ok("cast_"+t))return;let{o:n,g:i,t:s}=this.at(e,60);if(t==="fire")this.noise(n,s,.65,1.1*i,"bandpass",380,1700,.8,this.nb,.03),this.tone(n,s,.5,.6*i,210,75,"sawtooth"),this.noise(n,s,.8,.9*i,"lowpass",900,160,.5,this.bb);else if(t==="bolt"){for(let o=0;o<5;o++)this.tone(n,s+o*.03,.5,.13*i,[587,880,1174,1760,2349][o],[587,880,1174,1760,2349][o]*1.5,"triangle",.05);this.noise(n,s,.3,.35*i,"highpass",3e3,8e3,.5,this.nb,.18)}else this.noise(n,s,.35,.7*i,"bandpass",1400,350,.8,this.nb,.02),this.tone(n,s,.3,.16*i,880,330,"triangle")}ward(t=1){if(!this.ok("ward",.12))return;let{o:e,g:n,t:i}=this.at(null);for(let[s,o]of[146.8,220,293.7,440,587.3].entries())this.tone(e,i+s*.015,1.6*t,.15*t,o,o*1.005,"sine",.08);this.noise(e,i,.7*t,.16*t,"bandpass",900,3400,2,this.nb,.15)}swing(t){if(!this.ok("swing"))return;let{o:e,t:n}=this.at(null);this.noise(e,n+.06,.28,.85,"bandpass",t===2?320:520,t===2?1100:1500,1.1,this.nb,.12),this.tone(e,n+.05,.22,.1,440,880,"triangle",.08)}hit(t){if(!this.ok("hit",.04))return;let{o:e,t:n}=this.at(null);this.tone(e,n,.18,.9*t,170,52),this.noise(e,n,.12,.7*t,"bandpass",1900,500,1.2);for(let i of[1240,2170,3310])this.tone(e,n,.28,.07*t,i*pt(.94,1.06),i*.97,"triangle")}hurt(){if(!this.ok("hurt",.25))return;let{o:t,t:e}=this.at(null);this.tone(t,e,.28,.8,120,44),this.noise(t,e,.16,.5,"lowpass",900,200,.6)}foot(t){if(!this.ok("foot"))return;let{o:e,t:n}=this.at(null);this.noise(e,n,.1,.14,"bandpass",t?1500:480,t?700:180,1,this.nb)}horn(t=1){if(!this.ok("horn"))return;let e=this.c,n=e.currentTime+.05;for(let[i,s,o]of[[73.4,0,2.6],[110,0,2.6],[146.8,.9,2.4]])for(let a of[1,1.004,.997]){let c=e.createOscillator();c.type="sawtooth",c.frequency.setValueAtTime(i*a*.97,n+s),c.frequency.linearRampToValueAtTime(i*a,n+s+.15);let l=e.createBiquadFilter();l.type="lowpass",l.Q.value=1.4,l.frequency.setValueAtTime(180,n+s),l.frequency.linearRampToValueAtTime(1150,n+s+.7),l.frequency.linearRampToValueAtTime(300,n+s+o);let h=e.createGain();h.gain.setValueAtTime(0,n+s),h.gain.linearRampToValueAtTime(.17*t,n+s+.16),h.gain.setValueAtTime(.17*t,n+s+o*.6),h.gain.linearRampToValueAtTime(0,n+s+o),c.connect(l),l.connect(h),h.connect(this.mus),c.start(n+s),c.stop(n+s+o+.1)}}taiko(t,e,n=1){let i=this.c,s=this.mus;this.tone(s,t,.62*n,1.25*e,98/n,40/n),this.tone(s,t,.13,.5*e,205/n,85),this.noise(s,t,.09,.5*e,"lowpass",2100,300,.5),this.noise(s,t,.4,.35*e,"lowpass",240,60,.6,this.bb)}choir(t,e,n,i){let s=this.c,o=s.createGain();o.gain.setValueAtTime(0,t),o.gain.linearRampToValueAtTime(i,t+e*.32),o.gain.setValueAtTime(i,t+e*.72),o.gain.linearRampToValueAtTime(0,t+e*1.18),o.connect(this.mus);let a=[[650,7,1],[1080,9,.55],[2650,10,.18]].map(([h,f,d])=>{let u=s.createBiquadFilter();u.type="bandpass",u.frequency.setValueAtTime(h*.82,t),u.frequency.linearRampToValueAtTime(h,t+e*.5),u.Q.value=f*.55;let m=s.createGain();return m.gain.value=d*1.5,u.connect(m),m.connect(o),u}),c=s.createBiquadFilter();c.type="lowpass",c.frequency.value=420;let l=s.createGain();l.gain.value=.5,c.connect(l),l.connect(o);for(let h of n)for(let f=0;f<3;f++){let d=s.createOscillator();d.type="sawtooth",d.frequency.value=h,d.detune.value=pt(-13,13);let u=s.createOscillator(),m=s.createGain();u.frequency.value=pt(4.3,5.8),m.gain.value=pt(5,10),u.connect(m),m.connect(d.detune);let v=s.createGain();v.gain.value=.055,d.connect(v),a.forEach(g=>v.connect(g)),v.connect(c),d.start(t),u.start(t),d.stop(t+e*1.2+.1),u.stop(t+e*1.2+.1)}}low(t,e,n,i){let s=this.c;for(let o of[1,1.006,2.003]){let a=s.createOscillator();a.type="sawtooth",a.frequency.value=n*o;let c=s.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(140,t),c.frequency.linearRampToValueAtTime(o>1.5?380:300,t+e*.4);let l=s.createGain();l.gain.setValueAtTime(0,t),l.gain.linearRampToValueAtTime(i*(o>1.5?.35:1),t+.18),l.gain.linearRampToValueAtTime(0,t+e),a.connect(c),c.connect(l),l.connect(this.mus),a.start(t),a.stop(t+e+.05)}}update(t,e){if(!this.on||this.c.state!=="running")return;let n=this.c,i=n.currentTime,s=(d,u,m=.3)=>d.setTargetAtTime(u,i,m);s(this.wind.g,.12+.1*e.high+.05*Math.sin(e.time*.7)),s(this.wind.f,240+140*Math.sin(e.time*.31)+e.speed*9),s(this.rain.g,.085*e.rain),s(this.rain2.g,.1*e.rain),s(this.crowd.g,.3*e.crowd),s(this.crowd.f,400+90*Math.sin(e.time*1.7)),s(this.crowd2.g,.028*e.crowd*(.7+.3*Math.sin(e.time*2.3))),s(this.rush.g,Math.max(0,e.speed-22)*.006),this.flT=(this.flT||0)-t;let o=this.flT>0?1:0;s(this.fl1.g,o*2+e.fire*.16,.08),s(this.fl2.g,o*.35+e.fire*.02,.08);let a=this.int,c=a>=3?104:a>=2?96:a>=1?88:66,l=60/c,h=[[73.42,[146.8,220,293.7,349.2]],[58.27,[146.8,233.1,293.7,349.2]],[49,[146.8,196,233.1,392]],[55,[138.6,220,277.2,329.6]]],f=[[73.42,[220,293.7,370,440]],[49,[196,293.7,392,493.9]],[61.74,[185,246.9,293.7,493.9]],[55,[220,277.2,329.6,440]]];for(;this.next<i+.22;){let d=this.next,u=this.beat%16,m=this.beat/16|0,v=(a<0?f:h)[m%4];u===0&&(this.choir(d,l*4,a>=3?[...v[1],v[1][0]*4]:v[1],a<0?.55:.34+.1*Math.min(3,a)),this.low(d,l*4.1,v[0],a<0?.1:.12+.02*a),a>=1&&m%4===0&&this.taiko(d,.9,1.5));let g={0:[[0,.55],[10,.3]],1:[[0,.8],[3,.35],[6,.55],[8,.65],[11,.35],[14,.45]],2:[[0,.95],[2,.35],[3,.45],[6,.7],[8,.85],[10,.4],[11,.5],[12,.65],[14,.55],[15,.4]],3:[[0,1],[1,.35],[2,.45],[3,.6],[4,.75],[6,.8],[7,.4],[8,1],[9,.35],[10,.6],[11,.6],[12,.85],[13,.45],[14,.75],[15,.6]]}[Math.max(0,Math.min(3,a))]||[];if(a>=0)for(let[p,y]of g)p===u&&this.taiko(d+pt(0,.008),y*.62,u%8===0?1.18:u%2?.78:1);a>=2&&u%2===0&&this.low(d,l*.22,v[0]*(u%8===6?1.5:2),.085),this.beat++,this.next+=l/4}}};function pp(){let r=document.documentElement;document.fullscreenElement||!r.requestFullscreen||r.requestFullscreen({navigationUI:"hide"}).then(()=>screen.orientation?.lock?.("landscape")).catch(()=>{})}var n1=()=>window.__ASSETS,i1=r=>{let t=atob(r),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e.buffer},Ga={n:0,of:21,on:null};async function s1(r){let t=n1(),e;if(t&&t[r])e=i1(t[r]);else{Me&&(r=r.replace("assets/","assets/lite/"));let n=await fetch(r);if(!n.ok)throw new Error("missing "+r);e=await n.arrayBuffer()}return Ga.n++,Ga.on?.(Ga.n/Ga.of),e}async function mp(r){let t=await s1(r),e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),i=4+e,s={};for(let[o,a]of Object.entries(n.meshes)){let c=new he,l=(h,[f,d])=>new h(t,i+f,d);c.setAttribute("position",new Ot(l(Float32Array,a.p),3)),c.setAttribute("normal",new Ot(l(Int8Array,a.n),3,!0)),c.setAttribute("uv",new Ot(l(Float32Array,a.uv),2)),c.setAttribute("aInfo",new Ot(l(Uint8Array,a.a),4,!0)),c.setAttribute("skinIndex",new Ot(l(Uint8Array,a.si),4)),c.setAttribute("skinWeight",new Ot(l(Uint8Array,a.sw),4,!0)),c.setIndex(new Ot(l(Uint32Array,a.i),1)),s[o]=c}return{head:n,geo:s}}var gp={blink:"early",jump:0,ward:0,light:.1,heavy:.06,spell:.05},r1={blink:"early",jump:0,ward:.08,light:.18,heavy:.18,spell:.1},hr={windup:.1,active:.08,recovery:.22,damage:10,guard:3,tall:2.6,strength:"light",cancels:gp},ur={windup:.22,active:.12,recovery:.4,tall:3.2,strength:"heavy",cancels:r1},Wa={windup:.09,active:.08,recovery:.2,damage:9,guard:2,tall:2.4,low:1.1,push:.5,lift:1.6,hold:.5,hang:.42,strength:"light",cancels:gp},Gi={active:.12,guard:0,lunge:1.4,tall:2.5,strength:"heavy",tell:"white",throwsOwn:!0,cancels:{}},fr={active:.05,does:"spell",cancels:{blink:"early",ward:.05,light:.05,heavy:.05,spell:.05,jump:.05}};var C={air:{gravity:27,fastest:24,brake:9,float:.45,floatBelow:3},arena:{radius:22.5,soldiers:60,spawnRadius:27,mageStart:[0,12],eliteStart:[0,-2]},mage:{health:100,radius:.45,height:1.85,walk:4.4,run:7.2,accel:16,turn:16,remember:.28,comboReset:.7,lights:["light1","light2","light3","light4","light5","light6"],endings:["stinger","uplift","wideArc","nova","drill","quake"],pause:{after:2,from:.16,to:3},launcher:"uplift",airLights:["air1","air2","air3","air4"],airHeavy:"dive",airStrikes:8,airChase:2.2,jump:{speed:11.5,count:2,again:10.5,control:5,kick:1.9,follow:10.8},mend:{cost:40,amount:35,wait:3},assistAngle:1.25,assistReach:1.6,assistGap:.6,blink:{distance:5,time:.24,count:3,recharge:.8,perfect:.13,air:1,slowTo:.35,slowFor:.7},ward:{parry:.18,least:.24,again:.4,angle:2.4,walk:2.2},storm:{max:100,start:50,perHit:2,perHeavy:4,parry:18,perfect:12,guardBreak:30},finish:{reach:3.6,angle:1.3,move:"finisher",slowTo:.3,slowFor:.35,heal:20},staggerFor:.28,safeAfterHit:.45},moves:{light1:{...hr,clip:"slash1",shape:{type:"arc",reach:3.1,angle:2.3},push:7,lift:3.4,lunge:.7},light2:{...hr,clip:"slash2",shape:{type:"arc",reach:3.1,angle:2.3},push:7,lift:3.4,lunge:.7},light3:{...hr,clip:"slash3",shape:{type:"arc",reach:3.4,angle:2.7},push:8,lift:3.4,lunge:.9},light4:{...hr,active:.5,again:.1,clip:"flurry",shape:{type:"arc",reach:3.6,angle:1.9},damage:5,guard:1.5,push:1.2,lift:2.6,hold:.12,lunge:.8},light5:{...hr,clip:"slash4",shape:{type:"arc",reach:3.7,angle:3.6},damage:14,guard:5,push:7,lift:4.5,lunge:.9},light6:{...hr,windup:.16,recovery:.36,clip:"cleave",shape:{type:"arc",reach:4.4,angle:2.6},damage:26,guard:12,push:17,lift:7,lunge:1.3,strength:"big"},stinger:{...ur,windup:.14,active:.2,dash:6.5,clip:"stinger",shape:{type:"line",length:2.8,width:1.7},damage:26,guard:16,push:15,lift:4},uplift:{...ur,windup:.16,recovery:.3,clip:"launcher",shape:{type:"arc",reach:3.8,angle:2.6},damage:18,guard:12,push:.6,lift:11.5,launch:!0,lunge:.8},wideArc:{...ur,clip:"wideArc",shape:{type:"arc",reach:4.8,angle:4.4},damage:28,guard:14,push:16,lift:6,lunge:.6},nova:{...ur,clip:"nova",shape:{type:"circle",radius:5.2,ahead:0},damage:34,guard:16,push:13,lift:8,strength:"big"},drill:{...ur,active:.42,dash:7.5,again:.084,clip:"stinger",shape:{type:"line",length:2.8,width:1.9},damage:9,guard:4,push:7,lift:4},quake:{...ur,windup:.3,clip:"cleave",shape:{type:"circle",radius:6.8,ahead:1.2},damage:44,guard:24,push:15,lift:10,strength:"big"},air1:{...Wa,clip:"airSlash1",shape:{type:"arc",reach:3.1,angle:2.6}},air2:{...Wa,clip:"airSlash2",shape:{type:"arc",reach:3.1,angle:2.6}},air3:{...Wa,clip:"airSlash1",shape:{type:"arc",reach:3.3,angle:2.8},damage:11},air4:{...Wa,active:.3,again:.1,recovery:.26,clip:"airSpin",shape:{type:"circle",radius:3.2,ahead:0},damage:7,hang:.55},dive:{windup:.14,active:1.2,recovery:.32,dive:25,hang:.14,clip:"airSlam",shape:{type:"circle",radius:1.3,ahead:.7},damage:16,guard:6,tall:2.2,low:1.4,push:1,lift:-20,strength:"heavy",blast:{type:"circle",radius:4.4,ahead:.5},blastDamage:26,blastGuard:14,blastPush:11,blastLift:8,cancels:{blink:"early",jump:.06,ward:.1,light:.16,heavy:.16,spell:.1}},mend:{windup:.7,active:.05,recovery:.2,clip:"mend",does:"heal",stroll:1.6,cancels:{blink:"early",jump:"early",ward:0,light:.05,heavy:.05,spell:.05}},finisher:{windup:.52,crouch:.1,active:.1,recovery:.34,clip:"finish",damage:130,guard:0,push:9,lift:7,lunge:.6,strength:"big",blast:{type:"circle",radius:4.6,ahead:0},cancels:{blink:"early",ward:.1,light:.18,heavy:.18,spell:.1}},soldierSlash:{windup:.6,active:.12,recovery:.7,clip:"soldier",tall:1.5,shape:{type:"line",length:2.1,width:.7},damage:12,guard:0,push:3,lift:0,strength:"light",tell:"white",cancels:{}},captainSlash1:{...Gi,windup:.62,recovery:.3,clip:"sweepRight",shape:{type:"arc",reach:3.5,angle:2.2},damage:22,push:7,lift:2},captainSlash2:{...Gi,windup:.5,recovery:.85,clip:"sweepLeft",shape:{type:"arc",reach:3.7,angle:2.4},damage:26,push:9,lift:3},captainCharge:{...Gi,windup:.75,active:.6,recovery:1.05,clip:"charge",shape:{type:"circle",radius:1.1,ahead:.7},tall:1.6,damage:26,push:14,lift:5,lunge:0,dash:9,tell:"red"},captainSlam:{...Gi,windup:1.1,recovery:1.1,clip:"leap",shape:{type:"circle",radius:3.8,ahead:1.4},tall:1.1,damage:32,push:12,lift:7,lunge:0,leap:9,crouch:.5,lead:.35,strength:"big",tell:"mark"},captainRally:{windup:.7,active:.1,recovery:.6,clip:"shout",does:"rally",cancels:{}},captainChange:{windup:.8,active:.1,recovery:.5,clip:"shout",does:"change",cancels:{}},captainString1:{...Gi,windup:.52,recovery:.16,clip:"sweepRight",shape:{type:"arc",reach:3.5,angle:2.2},damage:18,push:5,lift:2},captainString2:{...Gi,windup:.46,recovery:.16,clip:"sweepLeft",shape:{type:"arc",reach:3.5,angle:2.4},damage:18,push:5,lift:2},captainString3:{...Gi,windup:.95,recovery:1.05,clip:"chop",shape:{type:"arc",reach:3.9,angle:1.5},damage:30,push:11,lift:4,lunge:1.8},captainRush:{...Gi,windup:.62,active:.36,recovery:.85,clip:"stab",shape:{type:"line",length:2.6,width:1.2},tall:1.6,damage:26,push:12,lift:4,lunge:0,dash:6.5,tell:"red"}},elite:{chilled:.45,parriedFor:.7,repeat:.35,againstWard:2.5,launchFrom:9,launch:10.8,juggles:16,juggleLift:3,airDamage:.6,downFor:.6,holdMax:2.5},captain:{name:"The Hollow Captain",health:750,guard:100,guardedDamage:.25,parried:40,bumped:5,stunFor:3,afterStun:.35,radius:.7,height:2.3,walk:2.6,run:5,runFrom:7.5,chaseFor:2,keep:4.6,turn:5,aimLock:.15,firstRest:1.2,rest:[.7,1.5],strafe:1.2,rallyCount:5,changeAt:.5,changeMove:"captainChange",pattern:[{use:"captainSlash1",near:0,far:4.4,weight:3,then:["captainSlash2"],thenChance:.75},{use:"captainCharge",near:2,far:11,weight:1.5},{use:"captainSlam",near:0,far:10,weight:1.2},{use:"captainRally",near:0,far:16,weight:1.2,every:20,soldiers:5}],second:{guard:80,guardedDamage:.35,walk:3.6,run:6.4,turn:6.5,rest:[.45,1.05],strafe:1.8,pattern:[{use:"captainString1",near:0,far:4.6,weight:3,then:["captainString2","captainString3"],thenChance:1},{use:"captainRush",near:1.5,far:8.5,weight:1.5},{use:"captainSlam",near:0,far:10,weight:1.1},{use:"captainRally",near:0,far:16,weight:1,every:24,soldiers:5}]}},crowd:{health:20,veterans:.2,veteranHealth:60,downFor:.85,flyFrom:4,radius:.36,walk:1.7,run:4.3,turn:7,ring:[2.9,7.5],duelRing:[6,9],strays:.12,strayRing:[3.4,5.6],spread:2.2,eliteRoom:2.6,calledRing:[2.6,3.6],calledFor:7,unseen:4,tauntEvery:[1.2,3],attackFrom:1.75,aimLock:.15,giveUp:4,gravity:17,bumpSpeed:3,lieFor:5,reinforceEvery:.5},director:{attackers:3,duelAttackers:2,rallyAttackers:3,gap:[.35,.95],rallyGap:[.2,.5],firstWait:1.5,duelDistance:11},style:{ranks:[0,60,140,240,360,500,660],max:780,light:7,heavy:16,big:24,most:45,soldier:.4,air:1.5,stale:.35,memory:6,parry:45,dodge:40,launch:25,finish:90,hurt:.45,keep:1.6,fall:32,storm:.12},show:{bars:1,numbers:1,barsWithin:16,size:25,stay:.85,addFor:.5,most:9},spells:{chain:{...fr,windup:.08,recovery:.26,clip:"castBolt",look:"storm",cost:25,cooldown:1.2,reach:13,jump:5.5,targets:9,damage:30,guard:6,push:5,lift:6,strength:"heavy",hang:.3},frost:{...fr,windup:.16,recovery:.3,clip:"castWave",look:"ice",cost:22,cooldown:4,damage:24,guard:26,push:3,lift:0,strength:"heavy",hang:.35,area:{type:"arc",reach:9,angle:2},airArea:{type:"circle",radius:6,ahead:0},spread:.28,freezeFor:4,chillFor:5,shards:{look:"ice",shape:{type:"circle",radius:2.5,ahead:0},delay:.06,damage:20,guard:1.5,push:6,lift:4,strength:"light",pause:0}},well:{...fr,windup:.2,recovery:.3,clip:"castPull",look:"void",cost:30,cooldown:7,damage:40,guard:14,push:11,lift:9,strength:"big",hang:.5,area:{type:"circle",radius:3.4,ahead:0},reach:12,radius:7.5,time:1.5,pull:9,swirl:3.5,eliteForce:26,height:2.6,raise:{look:"void",damage:10,guard:2,push:0,lift:8,strength:"light",pause:0}},meteor:{...fr,windup:.28,active:.12,recovery:.36,clip:"castSky",look:"fire",cost:45,cooldown:9,damage:120,guard:34,push:15,lift:13,strength:"big",hang:.45,area:{type:"circle",radius:5.6,ahead:0},reach:14,fall:.7,airFall:.45,lead:.5,wellRadius:1.35,wellDamage:1.5},stormcall:{...fr,windup:.5,active:.1,recovery:.4,clip:"castStorm",look:"storm",cost:0,cooldown:1,damage:60,guard:24,push:13,lift:11,strength:"big",hang:.9,cancels:{...fr.cancels,blink:0},area:{type:"circle",radius:7.5,ahead:0},time:6,first:.35,every:.13,eliteEvery:.5,reach:13,haste:4,bolt:{look:"storm",shape:{type:"circle",radius:1.5,ahead:0},damage:26,guard:3.5,push:5,lift:9,strength:"heavy",pause:0},finale:{look:"storm",shape:{type:"circle",radius:14,ahead:0},damage:190,guard:60,push:19,lift:15,strength:"big",safeFor:.6,slowTo:.3,slowFor:.5}}},charge:{max:100,kill:1,light:.8,heavy:1.8,parry:8,perfect:6,guardBreak:14,finish:12},casting:{comboCost:.7},camera:{distance:7.2,height:2.2,side:.95,fov:58,pitch:-.27,minPitch:-1.1,maxPitch:.35,follow:12,mouse:.0021,touch:.0056,lockTurn:5,lockSide:.26,lockNear:.36,lockLift:.2,lockLoose:.1,lockRange:26,lockBack:.32,lockFar:12.5,lockLean:.22,fade:.9,finishZoom:.3,shake:1},feel:{spellKick:{shatter:.12,burst:.55,land:1,rise:.8,bolt:.09,end:1.4},againPause:.012,pause:{light:.03,heavy:.07,big:.09,parry:.11,guardBreak:.16,hurt:.06},kick:{light:.08,heavy:.22,big:.4,parry:.3,guardBreak:.6,hurt:.35},vibrate:{parry:30,guardBreak:[40,40,90],hurt:60},flash:.12,pauseEach:.004,pauseMore:.03,soldierKick:.45,push:.55,zoom:.07,pitch:.12}};var We=.016666666666666666,qa=class{constructor(t,e){this.step=t,this.before=e,this.speed=1,this.reset()}reset(){this.acc=0,this.pauseT=0,this.slowT=0,this.slowK=1,this.part=0,this.alpha=1,this.steps=0,this.time=0,this.queue=[]}pause(t){this.pauseT=Math.max(this.pauseT,t)}slow(t,e){this.slowK=t,this.slowT=e}later(t,e){this.queue.push({at:this.time+t,fn:e})}advance(t){for(this.acc+=Math.min(t,.1)*this.speed;this.acc>=We;)this.acc-=We,this.tick();if(this.pauseT<=0){let e=this.slowT>0?this.slowK:1;this.alpha=Math.min(1,this.part+this.acc/We*e)}}tick(){if(this.pauseT>1e-6){this.pauseT-=We;return}this.pauseT=0;let t=1;this.slowT>0?(this.slowT-=We,t=this.slowK):this.part=0,this.part+=t,this.part>=1-1e-6&&(this.part=Math.max(0,this.part-1),this.stepOnce())}stepOnce(){this.before(),this.steps++,this.time=this.steps*We;let t=this.queue.filter(e=>e.at<=this.time+1e-9);if(t.length){this.queue=this.queue.filter(e=>e.at>this.time+1e-9);for(let e of t)e.fn()}this.step(We)}};var Xa=class{constructor(){this.map=new Map}on(t,e){return this.map.has(t)||this.map.set(t,new Set),this.map.get(t).add(e),()=>this.map.get(t).delete(e)}emit(t,e={}){for(let n of this.map.get(t)||[])n(e,t);for(let n of this.map.get("*")||[])n(e,t)}};var Ya={Space:"jump",ShiftLeft:"blink",ShiftRight:"blink",KeyX:"blink",KeyF:"ward",KeyG:"mend",KeyQ:"spell1",KeyE:"spell2",KeyR:"spell3",KeyC:"spell4",KeyV:"ultimate",Tab:"lock"},Ka={0:"light",1:"lock",2:"heavy"},Kh={KeyW:[0,1],ArrowUp:[0,1],KeyS:[0,-1],ArrowDown:[0,-1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]},bi=52,Za=class{constructor({active:t,onTouchMode:e}){this.active=t,this.onTouchMode=e,this.now=0,this.touch=!1,this.tapAt=null,this.fingers=new Map,this.clear(),this.listen()}clear(){this.pressed=new Map,this.down=new Map,this.letGo=new Set,this.keys=new Set,this.stick=null,this.lookX=this.lookY=0;for(let t of this.fingers.values())t.button?.classList.remove("press");this.fingers.clear(),this.showStick(null)}take(t){return this.waiting(t)?(this.pressed.delete(t),!0):!1}waiting(t){let e=this.pressed.get(t);return e!==void 0&&this.now-e<=C.mage.remember+1e-6}first(...t){return t.filter(n=>this.waiting(n)).sort((n,i)=>this.pressed.get(n)-this.pressed.get(i))[0]}keep(t){this.pressed.has(t)&&this.pressed.set(t,this.now)}held(t){return this.down.has(t)}get move(){if(this.stick)return this.stick;let t=0,e=0;for(let i of this.keys)Kh[i]&&(t+=Kh[i][0],e+=Kh[i][1]);t=yt(t,-1,1),e=yt(e,-1,1);let n=Math.hypot(t,e)||1;return{x:t/n,y:e/n,run:this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")}}takeLook(){let t={x:this.lookX,y:this.lookY};return this.lookX=this.lookY=0,t}endStep(){for(let t of this.letGo)this.down.delete(t);this.letGo.clear()}press(t){this.pressed.set(t,this.now),this.down.set(t,!0),this.letGo.delete(t)}release(t){this.down.has(t)&&this.letGo.add(t)}setStick(t,e,n=!1){this.stick=t||e?{x:t,y:e,run:n}:null}setTouch(t){this.touch!==t&&(this.touch=t,this.clear(),this.onTouchMode(t))}listen(){let t={passive:!1};addEventListener("keydown",e=>{this.active()&&(/^(Space|Arrow|Tab)/.test(e.code)&&e.preventDefault(),!e.repeat&&(this.keys.add(e.code),Ya[e.code]&&this.press(Ya[e.code])))}),addEventListener("keyup",e=>{this.keys.delete(e.code),Ya[e.code]&&this.release(Ya[e.code])}),addEventListener("mousedown",e=>{!this.active()||this.touch||e.target.closest?.("button")||(e.button===1&&e.preventDefault(),Ka[e.button]&&this.press(Ka[e.button]))}),addEventListener("mouseup",e=>Ka[e.button]&&this.release(Ka[e.button])),addEventListener("mousemove",e=>{!this.active()||this.touch||this.look(yt(e.movementX,-160,160),yt(e.movementY,-160,160),C.camera.mouse)}),addEventListener("contextmenu",e=>e.preventDefault()),addEventListener("blur",()=>this.clear()),addEventListener("pointerdown",e=>{if(e.pointerType!=="touch")return this.setTouch(!1);this.setTouch(!0),this.active()&&this.fingerDown(e)},t),addEventListener("pointermove",e=>e.pointerType==="touch"&&this.fingerMove(e),t),addEventListener("pointerup",e=>e.pointerType==="touch"&&this.fingerUp(e,!0),t),addEventListener("pointercancel",e=>e.pointerType==="touch"&&this.fingerUp(e,!1),t),addEventListener("touchstart",e=>{this.active()&&e.cancelable&&!e.target.closest?.("button")&&e.preventDefault()},t),addEventListener("touchmove",e=>{this.active()&&e.cancelable&&e.preventDefault()},t);for(let e of["gesturestart","dblclick","selectstart"])addEventListener(e,n=>n.preventDefault(),t)}look(t,e,n){this.lookX-=t*n,this.lookY-=e*n}fingerDown(t){let e=t.target.closest?.("[data-act]"),n={x:t.clientX,y:t.clientY,startX:t.clientX,startY:t.clientY,at:performance.now(),button:e,role:"look"},i=innerWidth>innerHeight;if(e)n.role="button",e.classList.add("press"),this.press(e.dataset.act);else{if(t.target.closest?.("button"))return;t.clientX<innerWidth*(i?.42:.5)&&t.clientY>innerHeight*.28&&!this.stickFinger()&&(n.role="stick",n.startX=yt(n.x,bi+14,innerWidth-bi-14),n.startY=yt(n.y,bi+14,innerHeight-bi-14))}this.fingers.set(t.pointerId,n),n.role==="stick"&&this.steer(n)}stickFinger(){return[...this.fingers.values()].find(t=>t.role==="stick")}fingerMove(t){let e=this.fingers.get(t.pointerId);if(!e)return;let n=t.clientX-e.x,i=t.clientY-e.y;e.x=t.clientX,e.y=t.clientY,e.role==="stick"?this.steer(e):this.look(yt(n,-120,120),yt(i,-120,120)*.8,C.camera.touch)}steer(t){let e=t.x-t.startX,n=t.y-t.startY,i=Math.hypot(e,n),s=i<7?0:Math.min(1,(i-7)/(bi*.72)),o=this.stick?.run?i>bi*.92:i>bi*1.12;this.stick={x:i?e/i*s:0,y:i?-n/i*s:0,run:o};let a=i>bi?bi/i:1;this.showStick(t,e*a,n*a,o)}fingerUp(t,e){let n=this.fingers.get(t.pointerId);n&&(this.fingers.delete(t.pointerId),n.role==="stick"?(this.stick=null,this.showStick(null)):n.role==="button"?(n.button.classList.remove("press"),this.release(n.button.dataset.act)):e&&performance.now()-n.at<260&&Math.hypot(n.x-n.startX,n.y-n.startY)<12&&(this.tapAt={x:n.x,y:n.y},this.press("lock"),this.release("lock")))}showStick(t,e=0,n=0,i=!1){let s=document.querySelector("#stick");s&&(s.classList.toggle("on",!!t),s.classList.toggle("run",i),t&&(s.style.transform=`translate(${t.startX}px,${t.startY}px)`,s.firstElementChild.style.transform=`translate(${e}px,${n}px)`))}};function Wi(r,t,e,n,i,s,o){let a=Math.sin(n),c=Math.cos(n),l=i-t,h=s-e;if(r.type==="circle")return l-=a*(r.ahead||0),h-=c*(r.ahead||0),l*l+h*h<=(r.radius+o)**2;if(r.type==="line"){let u=l*a+h*c,m=Math.abs(l*c-h*a);return u>=-o&&u<=r.length+o&&m<=r.width/2+o}let f=Math.hypot(l,h);if(f>r.reach+o)return!1;if(f<=o+.35)return!0;let d=Math.asin(Math.min(1,o/f));return Math.abs(ne(n,Math.atan2(l,h)))<=r.angle/2+d}function vp(r){return r.type==="line"?r.length:r.type==="circle"?r.radius+(r.ahead||0):r.reach}function Zh(r,t,e,n){return r.tall===void 0?!0:e<=t+r.tall&&e+n>=t-(r.low||0)}var $a=class{constructor(t){this.ctx=t}strike(t,e,n,i,s=t){let{mage:o,elites:a,crowd:c}=this.ctx,{x:l,z:h,yaw:f}=s,d=0,u=(m,v)=>{n.has(v)||!m.hittable||Wi(e.shape,l,h,f,m.x,m.z,m.radius)&&Zh(e,s.y??t.y??0,m.y,m.height)&&(n.add(v),d++,m.receive(this.describe(t,m,e,i,s)))};if(t.kind==="mage")for(let m of a)u(m,m);else u(o,o);return(t.kind==="mage"||e.throwsOwn)&&(d+=c.receiveShape(t,e,n,i,s)),d}describe(t,e,n,i=0,s=t){let o=e.x-s.x,a=e.z-s.z,c=Math.hypot(o,a);return c>.05?(o/=c,a/=c):(o=Math.sin(s.yaw||0),a=Math.cos(s.yaw||0)),{source:t,target:e,move:n,told:i,dirX:o,dirZ:a,damage:n.damage,strength:n.strength,soldier:e.kind==="soldier",killed:!1,x:e.x-o*(e.radius||.3),y:(e.y||0)+(e.height||1.8)*.6,z:e.z-a*(e.radius||.3)}}};var so=1e-6,dr=class{constructor(t,{kind:e,radius:n,height:i,health:s,guard:o=0}){this.ctx=t,this.kind=e,this.radius=n,this.height=i,this.healthMax=this.health=s,this.guardMax=this.guard=o,this.x=this.y=this.z=this.yaw=0,this.vx=this.vy=this.vz=0,this.kx=this.kz=0,this.airborne=!1,this.hangT=0,this.landT=9,this.state="free",this.stateT=0,this.move=null,this.moveName="",this.phase="",this.phaseT=0,this.moveT=0,this.done=new Set,this.old={x:0,y:0,z:0,yaw:0},this.remember()}get alive(){return this.state!=="dead"}get hittable(){return this.alive}place(t,e,n){this.x=t,this.z=e,this.y=this.ctx.ground(t,e),this.airborne=!1,this.vy=0,this.yaw=n,this.remember()}remember(){this.old.x=this.x,this.old.y=this.y,this.old.z=this.z,this.old.yaw=this.yaw}setState(t){this.state=t,this.stateT=0}begin(t){this.move&&this.endMove(!0),this.move=C.moves[t]||C.spells[t],this.moveName=t,this.phase="windup",this.phaseT=0,this.moveT=0,this.done.clear(),this.setState("move");let{events:e}=this.ctx;e.emit("move",{actor:this,move:this.move}),this.move.tell&&e.emit("telegraph",{actor:this,move:this.move,tell:this.move.tell,time:this.move.windup,shape:this.move.shape,at:this.markAt()})}markAt(){}perform(t){}endMove(t=!1){let e=this.move;this.move=null,this.phase="",this.state==="move"&&this.setState("free"),e&&this.ctx.events.emit("moveEnd",{actor:this,move:e,cancelled:t})}canCancel(t){if(this.state==="free"||this.state==="ward")return!0;if(this.state!=="move")return!1;let e=this.move.cancels[t];return e===void 0||this.phase==="active"?!1:e==="early"?!0:this.phase==="recovery"&&this.phaseT>=e-so}advanceMove(t){let e=this.move;if(this.moveT+=t,this.phaseT+=t,this.phase==="windup"&&this.phaseT>=e.windup-so&&(this.phase="active",this.phaseT-=e.windup,e.shape?this.ctx.events.emit("swing",{actor:this,move:e}):this.perform(e)),this.phase==="active"){if(e.again&&this.hitAgain(e),e.shape&&this.ctx.hits.strike(this,e,this.done,this.moveT),this.move!==e)return;this.phaseT>=e.active-so&&(this.phase="recovery",this.phaseT-=e.active)}else this.phase==="recovery"&&this.phaseT>=e.recovery-so&&this.endMove()}hitAgain(t){let e=Math.floor((this.phaseT+so)/t.again);e!==this.round&&this.done.clear(),this.round=e}turnTo(t,e,n){this.yaw+=ne(this.yaw,t)*Math.min(1,e*n)}shove(t,e,n){this.kx+=t*n,this.kz+=e*n}travel(t){this.x+=(this.vx+this.kx)*t,this.z+=(this.vz+this.kz)*t;let e=Math.exp(-9*t);this.kx*=e,this.kz*=e,this.ctx.keepInside(this);let n=this.ctx.ground(this.x,this.z);this.airborne?this.fall(n,t):(this.y=n,this.landT+=t)}leave(t){this.airborne=!0,this.vy=t,this.hangT=0}fall(t,e){if(this.hangT>0?(this.hangT-=e,this.vy*=Math.exp(-C.air.brake*e)):this.vy=Math.max(-C.air.fastest,this.vy-C.air.gravity*e),this.y+=this.vy*e,this.y>t||this.vy>0)return;this.y=t,this.airborne=!1,this.landT=0,this.hangT=0;let n=-this.vy;this.vy=0,this.land(n)}land(t){}distanceTo(t){return Math.hypot(t.x-this.x,t.z-this.z)}yawTo(t){return Math.atan2(t.x-this.x,t.z-this.z)}die(t){this.move&&this.endMove(!0),this.health=0,this.vx=this.vz=0,this.setState("dead"),this.ctx.events.emit("kill",{actor:this,source:t})}receive(t){}update(t){}};var ro=[["D","Drizzle"],["C","Crosswind"],["B","Blizzard"],["A","Avalanche"],["S","Storm"],["SS","Supercell"],["SSS","Stormcaller"]],ja=class{constructor(t,e){this.ctx=t,this.mage=e,this.points=0,this.rank=0,this.quietT=0,this.last=[],this.name="",this.fresh=1,this.given=0;let{events:n}=t,i=(s,o)=>{let a=n.on(s,c=>t.mage===e?o(c):a())};i("move",s=>s.actor===e&&(this.name="")),i("hit",s=>this.hit(s)),i("parry",()=>this.add(C.style.parry)),i("dodge",s=>s.perfect&&this.add(C.style.dodge)),i("launch",()=>this.add(C.style.launch)),i("finish",()=>this.add(C.style.finish))}hit({source:t,target:e,strength:n,soldier:i,move:s}){let{style:o}=C;if(e===this.mage)return this.points*=o.hurt,this.settle();if(t!==this.mage)return;let a=s.clip||n;this.name!==a&&this.count(a);let c=(o[n]||o.light)*this.fresh*(i?o.soldier:1)*(this.mage.airborne?o.air:1),l=o.most-this.given;this.given+=c,this.add(Math.min(c,l))}count(t){let{memory:e,stale:n}=C.style,i=this.last.filter(s=>s===t).length;this.name=t,this.fresh=Math.max(0,1-i*n),this.given=0,this.last.push(t),this.last.length>e&&this.last.shift()}add(t){t<=0||(this.points=Math.min(C.style.max,this.points+t),this.quietT=0,this.settle())}update(t){this.quietT+=t,this.quietT>C.style.keep&&(this.points=Math.max(0,this.points-C.style.fall*(1+this.rank*.5)*t)),this.settle()}get part(){let{ranks:t,max:e}=C.style,n=t[this.rank];return(this.points-n)/((t[this.rank+1]??e)-n)}settle(){let t=0;for(;t+1<ro.length&&this.points>=C.style.ranks[t+1];)t++;if(t===this.rank)return;let e=t>this.rank;this.rank=t,this.ctx.events.emit("style",{rank:t,name:ro[t][1],up:e})}};var oc={};Mf(oc,{ALL:()=>iu,SLOTS:()=>Lp,SPELLS:()=>Yi,castSpell:()=>ou,costOf:()=>ho,equip:()=>Dp,equipped:()=>ru,releaseSpell:()=>au,startSpells:()=>su,stateOf:()=>lo});function xp(r){let{events:t}=r,e=i=>{let{mage:s}=r;s.stormT>0||(s.charge=Math.min(C.charge.max,(s.charge||0)+i))},n=i=>i===r.mage;t.on("kill",({actor:i,source:s})=>i.kind==="soldier"&&n(s)&&e(C.charge.kill)),t.on("hit",i=>n(i.source)&&!i.soldier&&e(i.strength==="light"?C.charge.light:C.charge.heavy)),t.on("parry",()=>e(C.charge.parry)),t.on("dodge",i=>i.perfect&&e(C.charge.perfect)),t.on("guardBreak",()=>e(C.charge.guardBreak)),t.on("finish",()=>e(C.charge.finish))}var oo=[-58,-47,-33,-22,22,33,47,58];var He=5e3,st={MARCH:0,RUN:1,FIGHT:2,FLY:3,DEAD:4,CLIMB:5,IDLE:6,BURN:7,GONE:8,STAG:9},Mp=`attribute vec4 aInfo,skinIndex,skinWeight,iA,iB,iC;varying vec4 vI;varying vec3 vC;varying vec2 vL;
 mat3 rx(float a){float c=cos(a),s=sin(a);return mat3(1.,0.,0.,0.,c,s,0.,-s,c);}mat3 ry(float a){float c=cos(a),s=sin(a);return mat3(c,0.,-s,0.,1.,0.,s,0.,c);}mat3 rz(float a){float c=cos(a),s=sin(a);return mat3(c,s,0.,-s,c,0.,0.,0.,1.);}
 float A[11];float sA,sB,twist,bob,lean;
 void angles(){float ph=iB.x,st=iB.y,sd=iB.w;float s=sin(ph),c=cos(ph);twist=0.;bob=0.;lean=0.;for(int i=0;i<11;i++)A[i]=0.;sA=0.;sB=0.;float v=fract(sd*13.7);
  if(st<1.5||st>6.5&&st<7.5){float run=st<.5?0.:1.;float a=mix(.48,.95,run)*(.85+.3*v);A[2]=-s*a;A[4]=s*a;A[3]=max(0.,cos(ph))*a*1.35+.08;A[5]=max(0.,-cos(ph))*a*1.35+.08;A[6]=s*a*.55-.35*run;A[8]=-s*a*.45-.25-.5*run;A[7]=-1.25-.2*v;A[9]=-1.15-.45*run;bob=abs(c)*mix(.035,.09,run)-.03;lean=mix(.05,.24,run)+.05*v;twist=s*.10;A[10]=.12+.45*run+.10*sin(ph*2.+sd*9.);
   if(st>6.5){A[6]=-2.6+.5*s;A[8]=-2.5+.6*c;sA=.4;sB=.4;lean=.1;}}
  else if(st<2.5){float k=fract(ph*.159);float w=k<.45?smoothstep(0.,.45,k):1.-smoothstep(.45,.62,k)*1.35+smoothstep(.62,1.,k)*.35;A[8]=-1.0-1.75*w;A[9]=-.35-.9*w;A[6]=-.75;A[7]=-1.2+.2*w;twist=-.35+.6*(1.-w);lean=.22-.25*w;A[2]=-.35;A[3]=.35;A[4]=.30;A[5]=.30;bob=-.06;A[10]=.15+.2*w;}
  else if(st<3.5){A[2]=-.8+.7*sin(ph*1.3);A[4]=-.2+.8*cos(ph*1.1);A[3]=.7;A[5]=.9;A[6]=-2.4+.8*s;A[8]=-1.9+.9*c;sA=.9;sB=.8;A[7]=-.5;A[9]=-.4;A[10]=.5*s;}
  else if(st<4.5){A[2]=-.25+.5*v;A[4]=.25-.5*v;A[3]=.5*v;A[5]=.7*fract(v*3.);A[6]=-.5-1.7*v;A[8]=-.3-2.*fract(v*5.);sA=.8;sB=.7;A[7]=-.4;A[9]=-.3;}
  else if(st<5.5){A[6]=-2.5+.6*s;A[8]=-2.5-.6*s;A[7]=-.5;A[9]=-.5;A[2]=-.9+.55*s;A[4]=-.9-.55*s;A[3]=1.2-.5*s;A[5]=1.2+.5*s;lean=.12;}
  else if(st<6.5){float ch=smoothstep(.2,.9,sin(ph*.5));A[8]=mix(-.45,-2.7,ch*step(.35,v));A[9]=mix(-1.35,-.2,ch*step(.35,v));A[6]=-.45;A[7]=-1.25;bob=-.012+.012*s;lean=.03+.03*s;twist=.12*sin(ph*.25+sd*6.);A[2]=.06;A[4]=-.08;A[10]=.05+.05*sin(ph+sd*5.);}
  else{A[6]=.8;A[8]=.5;A[7]=-.9;A[9]=-.8;lean=-.45;A[2]=-.5;A[4]=.35;A[3]=.4;A[5]=.5;}}
 void part(float id,vec3 p,vec3 n,out vec3 q,out vec3 m){int i=int(id+.5);mat3 R=mat3(1.);q=p;m=n;
  if(i==0){}
  else if(i==1){vec3 o=vec3(0.,1.53,0.);R=rx(lean*-.6)*ry(twist*-.7);q=R*(p-o)+o;m=R*n;}
  else if(i==10){vec3 o=vec3(0.,1.46,-.12);R=rx(A[10]+lean*.6);q=R*(p-o)+o;m=R*n;}
  else{bool arm=i>=6;bool left=(i==2||i==3||i==6||i==7);float sg=left?1.:-1.;vec3 o1=arm?vec3(.235*sg,1.44,-.01):vec3(.11*sg,.95,0.),o2=arm?vec3(.295*sg,1.16,-.02):vec3(.12*sg,.52,.02);bool low=(i==3||i==5||i==7||i==9);int up=low?i-1:i;
   if(low){R=rx(A[i]);q=R*(p-o2)+o2;m=R*n;}R=rx(A[up]);if(arm)R=rz((left?sA:sB)*sg)*R;q=R*(q-o1)+o1;m=R*m;}
  if(i==0||i==1||i>=6){vec3 o=vec3(0.,1.,0.);R=ry(twist)*rx(lean);q=R*(q-o)+o;m=R*m;}q.y+=bob;}
 void body(inout vec3 p,inout vec3 n){angles();float mask=aInfo.z;float ty=iC.x;bool hide=false;if(mask>.1){if(mask<.35)hide=ty>.5;else if(mask<.6)hide=abs(ty-1.)>.4;else if(mask<.85)hide=abs(ty-2.)>.4;else hide=ty>1.5&&ty<2.5;}
  vec3 p1,n1,p2,n2;part(skinIndex.x,p,n,p1,n1);p=p1;n=n1;if(skinWeight.y>.02){part(skinIndex.y,position,normal,p2,n2);p=mix(p1,p2,skinWeight.y/(skinWeight.x+skinWeight.y));n=normalize(mix(n1,n2,skinWeight.y));}
  if(hide)p=vec3(0.,.9,0.);
  float sd=iB.w;p*=iC.w;if(abs(iB.z)>.001){mat3 T=rz((fract(sd*7.)-.5)*.6*min(1.,abs(iB.z)))*rx(iB.z);vec3 o=vec3(0.,iB.y>3.5?.12:.95,0.);p=T*(p-o)+o;n=T*n;}
  mat3 H=ry(iA.w);p=H*p+iA.xyz;n=H*n;}`,o1=`attribute vec4 aInfo,skinIndex,iA,iB,iC;varying vec3 vCol;
 void turn(inout vec2 v,float a){float c=cos(a),s=sin(a);v=vec2(c*v.x-s*v.y,s*v.x+c*v.y);}
 void body(inout vec3 p,inout vec3 n){float st=iB.y,sd=iB.w;int i=int(skinIndex.x+.5);bool walk=st<1.5||st>6.5&&st<7.5,run=walk&&st>.5;
  if(aInfo.z>.4&&aInfo.z<.6){if(abs(iC.x-1.)>.4)p=vec3(0.,.9,0.);else{vec3 h=vec3(-.33,.92,.02);p-=h;turn(p.yz,run?-2.2:-1.65);turn(n.yz,run?-2.2:-1.65);p+=h+vec3(0.,.2,.25);}}
  else if(i==2||i==4){float a=walk?sin(iB.x)*(run?.95:.5):st<2.5?.32:st<5.5&&st>4.5?.6*sin(iB.x):.08;if(i==2)a=-a;p.y-=.95;turn(p.yz,a);p.y+=.95;}
  if(i<2||i>4)p.z+=(p.y-1.)*(run?.24:walk?.08:st>8.5?-.45:.04);
  p*=iC.w;if(abs(iB.z)>.001){float o=iB.y>3.5?.12:.95;p.y-=o;turn(p.yz,iB.z);turn(n.yz,iB.z);p.y+=o;}
  turn(p.zx,iA.w);turn(n.zx,iA.w);p+=iA.xyz;}`,a1="{vec3 pp=position;vec3 nn=normal;body(pp,nn);objectNormal=nn;bodyP=pp;}";function yp(r){return An(new tn({roughness:.6}),{key:"army"+(r?1:0),vPars:Mp+`
vec3 bodyP;`,vNormal:a1,vBegin:"transformed=bodyP;vI=aInfo;vC=vec3(iC.y,iC.z,iB.w);vL=vec2(position.y,position.x);",fPars:"varying vec4 vI;varying vec3 vC;varying vec2 vL;float gM,gRo;vec3 gEm;",fMap:`{float m=vI.y;float sd=vC.z;vec3 c;gM=0.;gRo=.8;gEm=vec3(0.);float n=texture2D(tNoise2,vL*vec2(1.7,2.3)+sd*3.).g;float n1=texture2D(tNoise2,vL*.6+sd*9.).r;
      ${r?"if(m<.1){c=vec3(.56,.58,.62)*(.75+.5*n);gM=.95;gRo=.28+.25*n;}else if(m<.3){c=mix(vec3(.07,.16,.36),vec3(.80,.80,.82),step(.5,vI.w));if(vI.w>.7){float q=step(abs(fract(vL.y*1.6+.5)-.5),.06);c=mix(vec3(.80,.80,.84),vec3(.08,.17,.38),step(.0,vL.x-1.02));}c*=.7+.5*n1;}else if(m<.5){c=vec3(.10,.07,.05);}else if(m<.7){c=vec3(.01);}else if(m<.85){c=vec3(.03);}else if(m<.95){c=vec3(.16,.10,.06);}else{c=vec3(.75,.52,.20);gM=1.;gRo=.35;}":"float ty=fract(sd*5.);if(m<.1){c=mix(vec3(.085,.082,.090),vec3(.16,.085,.05),smoothstep(.52,.75,n1)*.75)*(.6+.8*n);gM=.8;gRo=.36+.35*n;if(vI.w>.4){c*=1.1;}}else if(m<.23){c=mix(vec3(.055,.018,.018),vec3(.035,.032,.036),step(.35,ty))*(.6+.8*n1);gRo=.95;}else if(m<.3){c=mix(vec3(.075,.016,.014),vec3(.03,.028,.032),step(.3,ty))*(.55+.8*n);gRo=.95;}else if(m<.5){c=vec3(.050,.036,.028)*(.6+.8*n);}else if(m<.7){c=vec3(.01);}else if(m<.85){c=vec3(.02);gEm=vec3(3.2,.50,.05)*step(vI.z,.1);}else if(m<.95){c=vec3(.075,.05,.035)*(.6+.7*n);}else{c=vec3(.20,.17,.13)*(.6+.6*n);gRo=.55;}"}
      c*=mix(vI.x,1.,.25);float mud=smoothstep(.55,.02,vL.x)*.8;c=mix(c,vec3(.055,.045,.036),mud*(.5+.5*n));gM*=1.-mud*.8;c=mix(c,vec3(.008),vC.y*.92);gM*=1.-vC.y;gEm+=vec3(2.6,.55,.06)*vC.y*smoothstep(.55,.8,n)*step(.05,1.-vC.y);gRo=mix(gRo,.25,uWet*.45);diffuseColor.rgb=c;}`,fRough:"roughnessFactor=gRo;",fEmis:"totalEmissiveRadiance+=gEm;metalnessFactor=gM;",trans:`reflectedLight.indirectDiffuse*=vI.x;reflectedLight.indirectSpecular*=vI.x;{vec3 wn2=inverseTransformDirection(normal,viewMatrix);float fl=.8+.2*sin(uTime*9.+vC.z*50.);reflectedLight.directDiffuse+=(diffuseColor.rgb+.02)*vec3(2.4,.80,.18)*vC.x*fl*(.35+.65*clamp(wn2.y*.5+.5+.3*wn2.x,0.,1.));
      float rim=pow(1.-max(dot(normal,normalize(vViewPosition)),0.),3.);float bk=pow(max(dot(normalize(wPos-cameraPosition),uSunDir),0.),3.);reflectedLight.directSpecular+=uSunCol*uSunI*rim*bk*.9*sunHorizon(wPos)*cloudGobo(wPos);}`})}function _p(r){return new ue({uniforms:{...Nt},vertexShader:io+o1+`void main(){vec3 p=position,n=normal;body(p,n);n=normalize(n);float m=aInfo.y,sd=iB.w,k=.6+.5*fract(sd*31.),ty=fract(sd*5.);vec3 c;
   ${r?"c=m<.1?vec3(.40,.41,.44):m<.3?mix(vec3(.07,.16,.36),vec3(.7),step(.5,aInfo.w)):vec3(.10,.07,.05);":"c=m<.1?mix(vec3(.085,.082,.090),vec3(.14,.083,.06),step(.6,fract(sd*17.))):m<.23?mix(vec3(.055,.018,.018),vec3(.035,.032,.036),step(.35,ty)):m<.3?mix(vec3(.075,.016,.014),vec3(.03,.028,.032),step(.3,ty)):vec3(.06,.042,.03);"}
   c=mix(c*k,vec3(.055,.045,.036)*.75,smoothstep(.55,.02,position.y)*.6);c=mix(c,vec3(.008),iC.z*.92);
   vec3 V=normalize(cameraPosition-p);float s=sunHorizon(p)*cloudGobo(p);vec3 sun=uSunCol*uSunI*s;
   vec3 e=c*(sun*max(dot(n,uSunDir),0.)*SUNK+uAmb*(AMBK+AMBK*.4*n.y));
   e+=(c+.02)*vec3(2.4,.80,.18)*iC.y*(.8+.2*sin(uTime*9.+sd*50.))*(.35+.65*clamp(n.y*.5+.5+.3*n.x,0.,1.))*.318;
   e+=sun*pow(1.-max(dot(n,V),0.),3.)*pow(max(dot(-V,uSunDir),0.),3.)*.9;e+=vec3(2.6,.55,.06)*iC.z*.25*step(iC.z,.95);
   if(uFlash>.001)e+=c*vec3(.62,.75,1.)*uFlash*(max(dot(n,normalize(uFlashPos-p)),0.)*.9+.12);
   for(int i=0;i<6;i++){vec3 L=uLPos[i].xyz-p;float d2=dot(L,L),r=uLPos[i].w,at=clamp(1.-d2/(r*r),0.,1.);at*=at/(1.+d2*.018);e+=c*uLCol[i]*at*.6;}
   vCol=e*mix(1.,aInfo.x,.6);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`.replace(/SUNK/g,"1.0").replace(/AMBK/g,"1.0"),fragmentShader:"varying vec3 vCol;void main(){gl_FragColor=vec4(vCol,1.);}"})}function c1(){let r=new Vr({depthPacking:Bh,side:le});return r.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
`+Mp).replace("#include <begin_vertex>","vec3 transformed=position;{vec3 nn=normal;body(transformed,nn);}").replace("#include <beginnormal_vertex>","")},r.customProgramCacheKey=()=>"armyDepth",r}var Ja=class{constructor(t,e,n,i,s,o){this.l=[],this.dist=s;let a=c1();this.top=i.length-1,["l0","l1","l2","l3"].slice(0,i.length).forEach((c,l)=>{let h=new ds;for(let m in e[c].attributes)h.setAttribute(m,e[c].attributes[m]);h.setIndex(e[c].index);let f=i[l],d={n:0,cap:f,g:h};for(let m of["iA","iB","iC"])d[m]=new wn(new Float32Array(f*4),4),d[m].setUsage(Be),h.setAttribute(m,d[m]);let u=new Dt(h,l===3?o:n);u.frustumCulled=!1,u.castShadow=l<3,u.receiveShadow=l<3,u.customDepthMaterial=a,t.scene.add(u),d.mesh=u,this.l.push(d)})}begin(t){for(let n of this.l)n.n=0;this.cam=t.position,t.updateMatrixWorld();let e=new Rt().multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);this.fr=new us().setFromProjectionMatrix(e).planes,this.zf=Math.tan(t.fov*Math.PI/360)/.52}add(t,e,n,i,s,o,a,c,l,h,f,d){let u=this.fr;for(let x=0;x<5;x++){let P=u[x];if(P.normal.x*t+P.normal.y*(e+1)+P.normal.z*n+P.constant<-5)return}let m=this.cam,v=Math.hypot(t-m.x,e-m.y,n-m.z)*this.zf,g=0;for(;g<this.top&&v>=this.dist[g];)g++;for(;g<this.top&&this.l[g].n>=this.l[g].cap;)g++;let p=this.l[g];if(p.n>=p.cap)return;let y=p.n++*4,_=p.iA.array;_[y]=t,_[y+1]=e,_[y+2]=n,_[y+3]=i,_=p.iB.array,_[y]=s,_[y+1]=o,_[y+2]=a,_[y+3]=c,_=p.iC.array,_[y]=l,_[y+1]=h,_[y+2]=f,_[y+3]=d}end(){for(let t of this.l){for(let e of["iA","iB","iC"])t[e].clearUpdateRanges(),t[e].addUpdateRange(0,t.n*4),t[e].needsUpdate=!0;t.g.instanceCount=t.n,t.mesh.visible=t.n>0}}},jh=280,bp=352,l1=-140,h1=-350,Hn=new Int16Array(jh*bp),$h=new Float32Array(4032),Qa=class{constructor(t,e,n,i,s){this.e=t,this.P=i,this.torches=s,this.c=new Ja(t,e.geo,yp(!1),Me?[28,180,1100,He]:[70,560,He],Me?[10,30,65]:[15,46],Me&&_p(!1)),this.k=new Ja(t,n.geo,yp(!0),Me?[20,100,260,420]:[60,200,420],Me?[10,30,60]:[15,46],Me&&_p(!0));let o=()=>new Float32Array(He);this.x=o(),this.y=o(),this.z=o(),this.vx=o(),this.vy=o(),this.vz=o(),this.h=o(),this.ph=o(),this.t=o(),this.sp=o(),this.sd=o(),this.tb=o(),this.tv=o(),this.sx=o(),this.sz=o(),this.ch=o(),this.hp=o(),this.lx=o(),this.cd=o(),this.st=new Uint8Array(He),this.ty=new Uint8Array(He),this.co=new Uint8Array(He),this.alive=He,this.killed=0,this.atWall=0,this.onKill=null,this.hero=null,this.breach=0,this.ladderOn=!1,this.obst=[],this.lcd=oo.map(()=>0),this.ext=[],this.reset(),this.kn=[];for(let a=0;a<190;a++){let c=-84+a/189*168,l=a%3===0?1:0;Math.abs(c)<18||this.kn.push({x:c+pt(-.3,.3),y:25.35,z:-2.4+l*2.2+pt(-.3,.3),h:Math.PI+pt(-.25,.25),ph:pt(0,9),sp:pt(.8,1.3),ty:a%7===0?2:a%2,sd:Ue(),m:Ue()<.45?st.FIGHT:st.IDLE,sc:pt(1,1.08)})}for(let a of[[-12.5,-3,34.1],[12.5,-3,34.1],[0,-2.5,29.3]])for(let c=0;c<9;c++){let l=Math.PI+c/8*Math.PI;this.kn.push({x:a[0]+Math.cos(l)*4.6,y:a[2],z:a[1]+Math.sin(l)*4.2,h:Math.PI+pt(-.3,.3),ph:pt(0,9),sp:1,ty:c%2,sd:Ue(),m:st.IDLE,sc:1.05})}this.shield=[];for(let a=0;a<72;a++){let c=a/24|0,h={x:(a%24-11.5)*1.25,z:-15+c*1.7,h:Math.PI,ph:pt(0,9),sp:pt(.8,1.4),ty:c===0?0:1,sd:Ue(),m:st.IDLE,sc:pt(1,1.08),g:1,dead:0};h.y=jn(h.x,h.z),this.kn.push(h),this.shield.push(h)}}reset(){for(let t=0;t<He;t++){let e=t/250|0,n=t%250,i=e%4,s=e/4|0,o=n%25,a=n/25|0,c=-125-s*34-a*2.1,l=Yh(c)*.6+(i-1.5)*47;this.sx[t]=l+(o-12)*1.72+pt(-.28,.28),this.sz[t]=c+pt(-.28,.28),this.co[t]=e,this.x[t]=this.sx[t]+pt(-.5,.5),this.z[t]=this.sz[t]-26-s*4+pt(-.6,.6),this.y[t]=jn(this.x[t],this.z[t]),this.h[t]=0,this.ph[t]=pt(0,En),this.sp[t]=pt(.86,1.16),this.sd[t]=Ue(),this.st[t]=st.MARCH,this.t[t]=0,this.tb[t]=0,this.ch[t]=0,this.hp[t]=1,this.cd[t]=0,this.ty[t]=a===0||o%8===3?Ue()<.7?2:1:a<3?1:Ue()<.55?0:1,this.lx[t]=yt(this.sx[t]*.62+pt(-9,9),-68,68)}this.alive=He,this.killed=0}crew(...t){this.ext.push(t)}charge(t){for(let e=t*250;e<t*250+250;e++)(this.st[e]===st.IDLE||this.st[e]===st.MARCH)&&(this.st[e]=st.RUN,this.t[e]=-pt(0,2.5))}kill(t,e){return this.hp[t]<=0?!1:(this.hp[t]=0,this.alive--,this.killed++,!0)}blast(t,e,n,i={}){let s=0,o=e*e;for(let a=0;a<He;a++){let c=this.st[a];if(c===st.GONE)continue;let l=this.x[a]-t.x,h=this.z[a]-t.z,f=l*l+h*h;if(f>o)continue;let d=this.y[a]-t.y;if(Math.abs(d)>e)continue;let u=Math.sqrt(f)+.1,m=1-u/e;if(c===st.DEAD&&m<.35)continue;this.kill(a)&&s++;let v=n*(.45+.75*m)*pt(.7,1.25);this.vx[a]=l/u*v*(i.out??1)+pt(-1,1),this.vz[a]=h/u*v*(i.out??1)+pt(-1,1),this.vy[a]=n*(.35+.65*m)*pt(.7,1.2)*(i.up??1),this.st[a]=st.FLY,this.t[a]=0,this.tv[a]=pt(3,9)*(Ue()<.5?-1:1),this.h[a]=Math.atan2(-l,-h)+pt(-.5,.5),i.char&&(this.ch[a]=Math.max(this.ch[a],yt(m*1.4)*i.char))}return s}ignite(t,e,n=1){let i=0,s=e*e;for(let o=0;o<He;o++){let a=this.st[o];if(a>=st.FLY&&a!==st.CLIMB&&a!==st.IDLE&&a!==st.STAG)continue;let c=this.x[o]-t.x,l=this.z[o]-t.z;c*c+l*l>s||Ue()>n||Math.abs(this.y[o]-t.y)>12||(this.kill(o)&&i++,this.st[o]=st.BURN,this.t[o]=0,this.cd[o]=pt(1.2,3.4),this.h[o]=Math.atan2(c,l)+pt(-1,1))}return i}strike(t,e,n,i,s,o){let a=0,c=0;for(let l=0;l<He;l++){let h=this.st[l];if(h===st.GONE||h===st.DEAD||h===st.FLY)continue;let f=this.x[l]-t.x,d=this.z[l]-t.z,u=Math.hypot(f,d);if(!(u>n||Math.abs(this.y[l]-t.y)>3)&&!(u>.7&&Math.abs(ne(e,Math.atan2(f,d)))>i)){if(c++,this.hp[l]-=o,this.hp[l]<=.001){this.hp[l]=.001,this.kill(l)&&a++;let m=s*pt(.8,1.3);this.vx[l]=f/(u+.1)*m,this.vz[l]=d/(u+.1)*m,this.vy[l]=s*pt(.35,.7),this.st[l]=st.FLY,this.t[l]=0,this.tv[l]=pt(4,9)*(Ue()<.5?-1:1)}else this.st[l]=st.STAG,this.t[l]=0,this.vx[l]=f/(u+.1)*s*.35,this.vz[l]=d/(u+.1)*s*.35;this.P.burst(3,{x:this.x[l],y:this.y[l]+1.2,z:this.z[l]},7,7,.4,.018,.006,[5,3.6,2.2],{drag:1})}}return{n:a,hit:c}}nearest(t,e,n){let i=-1,s=n*n;for(let o=0;o<He;o++){if(this.hp[o]<=0||this.st[o]===st.GONE)continue;let a=this.x[o]-t,c=this.z[o]-e,l=a*a+c*c;l<s&&(s=l,i=o)}return i}update(t,e){let n=this.x,i=this.y,s=this.z,o=this.st,a=this.h,c=this.t,l=this.hero;Hn.fill(-1),this.atWall=0,this.heroHits=0;let h=0,f=(u,m)=>{let v=u-l1|0,g=m-h1|0;return v<0||g<0||v>=jh||g>=bp?-1:g*jh+v};for(let u of this.shield)if(!u.dead){let m=f(u.x,u.z);m>=0&&(Hn[m]=He)}for(let u=0;u<He;u++){let m=o[u];if(m<=st.FIGHT||m===st.IDLE||m===st.STAG){let v=f(n[u],s[u]);v>=0&&Hn[v]<0&&(Hn[v]=u)}}for(let u=0;u<this.lcd.length;u++)this.lcd[u]-=t;$h.fill(0);let d=this.e.camera;this.c.begin(d),this.k.begin(d);for(let u of this.ext)this.c.add(...u);this.ext.length=0;for(let u=0;u<He;u++){let m=o[u];if(m===st.GONE)continue;c[u]+=t;let v=this.sp[u];if(m===st.MARCH){let T=this.sx[u]-n[u],E=this.sz[u]-s[u],R=Math.hypot(T,E);if(R<.25)o[u]=st.IDLE;else{let w=Math.min(R*2,1.75);n[u]+=T/R*w*t,s[u]+=E/R*w*t,this.ph[u]+=t*4.6*v,a[u]+=ne(a[u],Math.atan2(T,Math.max(E,.6)))*Math.min(1,t*3),i[u]=jn(n[u],s[u])}}else if(m===st.IDLE)this.ph[u]+=t*2.6*v,a[u]+=ne(a[u],0)*t*2,l&&l.ground&&Math.hypot(l.x-n[u],l.z-s[u])<24&&(o[u]=st.RUN);else if(m===st.RUN||m===st.FIGHT)if(c[u]<0)this.ph[u]+=t*2;else{let T=this.lx[u],E=-7.2,R=!1,w=T,M=0;if(l&&l.ground){let K=Math.hypot(l.x-n[u],l.z-s[u]);K<26&&(T=l.x,E=l.z,R=!0,w=T,M=E,K<1.95&&(h++,m!==st.FIGHT&&(o[u]=m=st.FIGHT,this.cd[u]=pt(.4,1.1)),this.cd[u]-=t,this.cd[u]<=0&&(this.cd[u]=pt(1,1.9),l.dodge||this.heroHits++)))}let L=T-n[u],F=E-s[u],O=Math.hypot(L,F),G=!R&&s[u]>-11.5;if(G&&this.atWall++,O<(R?1.55:.6))m!==st.FIGHT&&(o[u]=st.FIGHT),this.ph[u]+=t*4.2*v;else{let K=(R?4.3:3.9)*v*(s[u]<-60&&!R?1.75:1),X=L/O,Q=F/O,W=Math.sin(e*.7+this.sd[u]*40)*.18,ot=X+Q*W,dt=Q-X*W,wt=n[u]+ot*K*t,Bt=s[u]+dt*K*t,re=f(n[u],s[u]),Y=f(wt+ot*.55,Bt+dt*.55),tt=Y===re||Y<0||Hn[Y]<0||Hn[Y]===u;for(let at of this.obst){let it=wt-at.x,Et=Bt-at.z;if(it*it+Et*Et<at.r*at.r&&at.r>0){let It=Math.hypot(it,Et)||1;n[u]=at.x+it/It*at.r,s[u]=at.z+Et/It*at.r,tt=!1;break}}if(tt)n[u]=wt,s[u]=Bt,m!==st.RUN&&(o[u]=st.RUN),this.ph[u]+=t*K*2.35;else{let at=u&1?1:-1,it=n[u]+Q*at*K*.5*t,Et=s[u]-X*at*K*.5*t,It=f(it+Q*at*.5,Et-X*at*.5);(It<0||Hn[It]<0||Hn[It]===u)&&(n[u]=it,s[u]=Et);let Wt=Hn[Y]===He;Wt||G||O<9?(o[u]!==st.FIGHT&&(o[u]=st.FIGHT),this.ph[u]+=t*4.4*v,Wt&&Ue()<t*.1&&(this.kill(u),this.vx[u]=pt(-1,1),this.vz[u]=-3,this.vy[u]=2,o[u]=st.FLY,c[u]=0,this.tv[u]=-4)):(o[u]=st.RUN,this.ph[u]+=t*4)}}if(a[u]+=ne(a[u],Math.atan2(w-n[u],(R?M:1)-s[u]))*Math.min(1,t*6),i[u]=jn(n[u],s[u]),this.ladderOn&&G&&!R){for(let K=0;K<oo.length;K++)if(this.lcd[K]<=0&&Math.abs(n[u]-oo[K])<3.2){this.lcd[K]=pt(1,1.9),n[u]=oo[K]+pt(-.15,.15),s[u]=-9.2,o[u]=st.CLIMB,c[u]=0;break}}}else if(m===st.CLIMB){let T=jn(n[u],-9);i[u]+=2.5*v*t,this.ph[u]+=t*6*v;let E=yt((i[u]-T)/(26.2-T));s[u]=Ut(-9.45,-5,E),a[u]=0,E>=1&&(this.breach+=t,this.cd[u]<=0&&(this.cd[u]=pt(.6,2.2)),this.cd[u]-=t,i[u]=26.2,this.cd[u]<=0&&(this.kill(u),o[u]=st.FLY,c[u]=0,this.vx[u]=pt(-2,2),this.vy[u]=2,this.vz[u]=-pt(3,6),this.tv[u]=-pt(3,6)))}else if(m===st.FLY){this.vy[u]-=16*t,n[u]+=this.vx[u]*t,s[u]+=this.vz[u]*t,i[u]+=this.vy[u]*t,this.tb[u]+=this.tv[u]*t,this.ph[u]+=t*7;let T=jn(n[u],s[u]);if(s[u]>-5&&i[u]<25&&(s[u]=-5,this.vz[u]*=-.3),i[u]<=T&&this.vy[u]<0)if(this.vy[u]<-9)this.vy[u]*=-.25,this.vx[u]*=.5,this.vz[u]*=.5,i[u]=T+.02,Ue()<.4&&this.P.emit(2,n[u],T+.3,s[u],0,1,0,1.3,.4,1.8,.1,.085,.07,1);else{i[u]=T,o[u]=st.DEAD,c[u]=0;let E=this.tb[u];this.tb[u]=(Math.sin(E)>=0?1:-1)*1.52}}else if(m===st.BURN)a[u]+=Math.sin(e*2.1+this.sd[u]*30)*t*2.4,n[u]+=Math.sin(a[u])*4.4*t,s[u]+=Math.cos(a[u])*4.4*t,s[u]>-6&&(s[u]=-6),this.ph[u]+=t*10,i[u]=jn(n[u],s[u]),this.ch[u]=Math.min(1,this.ch[u]+t*.5),Ue()<t*9&&this.P.emit(0,n[u]+pt(-.2,.2),i[u]+pt(.6,1.7),s[u]+pt(-.2,.2),0,1.6,0,pt(.4,.8),.28,.75,1,1,1,1),c[u]>this.cd[u]&&(o[u]=st.DEAD,c[u]=0,this.tb[u]=1.5,this.vy[u]=0);else if(m===st.DEAD){if(c[u]>15&&(i[u]-=t*.35,c[u]>19)){o[u]=st.GONE;continue}}else if(m===st.STAG){let T=Math.exp(-c[u]*5);n[u]+=this.vx[u]*T*t*3,s[u]+=this.vz[u]*T*t*3,i[u]=jn(n[u],s[u]),c[u]>.55&&(o[u]=st.RUN,c[u]=0)}m=o[u];let g=n[u],p=i[u],y=s[u],_=0,x=(g+140)/5|0,P=(y+350)/5|0;if(this.ty[u]===2&&(m<=st.FIGHT||m===st.IDLE)){x>=0&&P>=0&&x<56&&P<72&&($h[P*56+x]+=1),_=.9;let T=a[u],E=m===st.IDLE?.62:.55,R=m===st.FIGHT?2.2:2.12,w=Math.sin(T),M=Math.cos(T);this.torches.add(g+w*E-M*.31,p+R*1.02,y+M*E+w*.31,1,this.sd[u])}else this.pw&&x>=0&&P>=0&&x<56&&P<72&&(_=Math.min(1,this.pw[P*56+x]*.42));this.c.add(g,p+(m===st.DEAD?.04:0),y,a[u],this.ph[u],m,m===st.FLY||m===st.DEAD?m===st.DEAD?Ut(0,this.tb[u],yt(c[u]*4+(this.vy[u]?1:0))):this.tb[u]:0,this.sd[u],this.ty[u],_,this.ch[u],.98+.14*this.sd[u])}this.pw=this.pw||new Float32Array(4032),this.pw.set($h),this.near=h;for(let u of this.kn)if(!u.gone){if(u.ph+=t*(u.m===st.FIGHT?3.6:2.2)*u.sp,u.g){let m=f(u.x,u.z-1.4);u.m=m>=0&&Hn[m]>=0&&Hn[m]<He?st.FIGHT:st.IDLE}else u.y<26&&Ue()<t*.12&&(u.m=u.m===st.FIGHT?st.IDLE:st.FIGHT);u.ty===2&&this.torches.add(u.x+Math.sin(u.h)*.6-Math.cos(u.h)*.3,u.y+2.12,u.z+Math.cos(u.h)*.6+Math.sin(u.h)*.3,1,u.sd),this.k.add(u.x,u.y,u.z,u.h,u.ph,u.m,0,u.sd,u.ty,u.ty===2?.9:.25,0,u.sc)}this.c.end(),this.k.end()}};var Se={GONE:0,WALK:1,GO:2,WINDUP:3,SWING:4,RECOVER:5,STAGGER:6,FLY:7,DEAD:8,DOWN:9},qi=400,wi=16,{GONE:Xi,WALK:Vn,GO:wp,WINDUP:tc,SWING:ec,RECOVER:Jh,STAGGER:ao,FLY:Si,DEAD:pr,DOWN:mr}=Se,nc=class{constructor(t,e){this.ctx=t,this.army=new Qa(e.engine,e.soldier,e.soldier,e.particles,e.torches),this.army.k.begin(e.engine.camera),this.army.k.end(),this.army.kn.length=0,this.army.shield.length=0;for(let n of["x","y","z","yaw","ox","oy","oz","vx","vy","vz","t","walkPhase","seed","tumble","spin","speed","told","calledT","hang","health","healthMax"])this[n]=new Float32Array(qi);this.mode=new Uint8Array(qi),this.weapon=new Uint8Array(qi),this.light=new Uint8Array(qi),this.thrown=new Uint8Array(qi),this.sectors=new Float32Array(wi),this.drift=new Float32Array(wi),this.done=Array.from({length:qi},()=>new Set),this.target=0,this.killed=0}reset(t){this.mode.fill(Xi),this.killed=0,this.reinforceT=0,this.tauntT=C.crowd.tauntEvery[1],this.setCount(t);for(let e=0;e<this.target;e++){let n=this.ctx.rng()*En,i=8.5+Math.sqrt(this.ctx.rng())*(C.arena.radius-10);this.spawn(e,Math.sin(n)*i,Math.cos(n)*i);let{mage:s}=this.ctx;Math.hypot(this.x[e]-s.x,this.z[e]-s.z)<5&&this.place(e,-this.x[e],-this.z[e])}}setCount(t){this.target=Math.min(t,qi);for(let e=this.target;e<qi;e++)this.mode[e]=Xi,this.ctx.director?.release(e)}spawn(t,e,n){let{rng:i}=this.ctx;this.place(t,e,n),this.yaw[t]=Math.atan2(-e,-n),this.seed[t]=i(),this.weapon[t]=i()<.35?1:0,this.walkPhase[t]=i()*En,this.health[t]=this.healthMax[t]=this.veteran(t)?C.crowd.veteranHealth:C.crowd.health,this.vx[t]=this.vy[t]=this.vz[t]=this.tumble[t]=this.spin[t]=this.calledT[t]=this.hang[t]=0,this.thrown[t]=this.light[t]=0,this.set(t,Vn)}veteran(t){return this.seed[t]*53%1<C.crowd.veterans}place(t,e,n){this.x[t]=this.ox[t]=e,this.z[t]=this.oz[t]=n,this.y[t]=this.oy[t]=this.ctx.ground(e,n)}set(t,e){this.mode[t]=e,this.t[t]=0}standing(t){return this.mode[t]!==Xi&&this.mode[t]<Si}get alive(){let t=0;for(let e=0;e<this.target;e++)this.standing(e)&&t++;return t}body(t){return{kind:"soldier",index:t,x:this.x[t],y:this.y[t],z:this.z[t],yaw:this.yaw[t],radius:C.crowd.radius,height:1.8,hittable:!0,receive:e=>this.receive(t,e),parried:()=>this.parried(t)}}eachNear(t,e,n,i){for(let s=0;s<this.target;s++)this.standing(s)&&(this.x[s]-t)**2+(this.z[s]-e)**2<=n*n&&i(this.body(s))}eachFlying(t,e,n,i){for(let s=0;s<this.target;s++)this.mode[s]===Si&&(this.x[s]-t)**2+(this.z[s]-e)**2<=n*n&&i(this.body(s))}nextAttacker(t){let{mage:e,camera:n,rng:i}=this.ctx,s=-1,o=14;for(let a=0;a<this.target;a++){if(this.mode[a]!==Vn||t.has(a))continue;let c=this.x[a]-e.x,l=this.z[a]-e.z,h=Math.hypot(c,l)+i()*2.5;c*Math.sin(n.yaw)+l*Math.cos(n.yaw)<0&&(h+=C.crowd.unseen),this.calledT[a]>0&&(h-=10),h<o&&(o=h,s=a)}return s}sendIn(t){this.set(t,wp)}get waiting(){let t=0;for(let e=0;e<this.target;e++)this.mode[e]===Vn&&t++;return t}get called(){let t=0;for(let e=0;e<this.target;e++)this.calledT[e]>0&&this.standing(e)&&t++;return t}rally(t){let{mage:e}=this.ctx,n=[];for(let s=0;s<this.target;s++)this.mode[s]===Vn&&n.push([Math.hypot(this.x[s]-e.x,this.z[s]-e.z),s]);n.sort((s,o)=>s[0]-o[0]);let i=n.slice(0,t);for(let[,s]of i)this.calledT[s]=C.crowd.calledFor;return i.length}remember(){this.ox.set(this.x),this.oy.set(this.y),this.oz.set(this.z)}update(t){let{mage:e,director:n}=this.ctx;this.wanted=n.duel?C.crowd.duelRing:C.crowd.ring,this.reinforce(t),this.taunt(t),this.countSectors();for(let i=0;i<this.target;i++){let s=this.mode[i];if(s!==Xi)if(this.t[i]+=t,this.speed[i]=0,this.calledT[i]=Math.max(0,this.calledT[i]-t),s===Si)this.fly(i,t);else if(s===pr)this.t[i]>C.crowd.lieFor&&(this.y[i]-=t*.4),this.t[i]>C.crowd.lieFor+1.5&&this.set(i,Xi);else if(s===mr)this.t[i]>C.crowd.downFor&&this.set(i,Vn);else if(s===Vn)this.wander(i,t);else if(s===wp)this.goIn(i,t);else if(s===ao){let o=Math.exp(-this.t[i]*6);this.x[i]+=this.vx[i]*o*t,this.z[i]+=this.vz[i]*o*t,this.t[i]>.7&&this.set(i,Vn)}else this.swing(i,t)}this.separate(e)}sectorOf(t){let{mage:e}=this.ctx,n=Math.atan2(this.x[t]-e.x,this.z[t]-e.z)/En+1;return Math.floor(n*wi)%wi}countSectors(){this.sectors.fill(0);let t=0;for(let e=0;e<this.target;e++)this.mode[e]===Vn&&(this.sectors[this.sectorOf(e)]++,t++);for(let e=0;e<wi;e++){let n=0;for(let i=1;i<wi/2-1;i++)n+=this.sectors[(e+i)%wi]-this.sectors[(e-i+wi)%wi];this.drift[e]=t?yt(n/t*C.crowd.spread,-1,1):0}}wander(t,e){let{mage:n,loop:i,elites:s,director:o}=this.ctx,{crowd:a}=C,c=n.x-this.x[t],l=n.z-this.z[t],h=Math.hypot(c,l)||1,f=this.calledT[t]>0,d=this.seed[t],[u,m]=this.wanted;f?[u,m]=a.calledRing:o.duel&&d*37%1<a.strays&&([u,m]=a.strayRing);let v=u+(m-u)*Math.sqrt(d),g=h-v,p=yt(g*.8,-1,1),y=this.drift[this.sectorOf(t)],_=Math.sin(i.time*.35+d*40)*.45*(1-Math.abs(y))+y,x=g>3||f||Math.abs(y)>.6?a.run:a.walk,P=c/h,T=l/h,E=0,R=0;(Math.abs(g)>=.5||Math.abs(_)>=.25)&&(E=(P*p+T*_)*x,R=(T*p-P*_)*x);for(let L of s){let F=this.x[t]-L.x,O=this.z[t]-L.z,G=Math.hypot(F,O)||1;!L.alive||G>a.eliteRoom||(E+=F/G*a.walk,R+=O/G*a.walk)}let w=Math.hypot(this.x[t],this.z[t]),M=(E*this.x[t]+R*this.z[t])/(w||1);w>C.arena.radius-a.radius&&M>0&&(E-=this.x[t]/w*M,R-=this.z[t]/w*M),(E||R)&&this.walkBy(t,E,R,e),this.face(t,Math.atan2(c,l),e)}taunt(t){let{rng:e,events:n,mage:i}=this.ctx;if(this.tauntT-=t,this.tauntT>0||!i.alive)return;let[s,o]=C.crowd.tauntEvery;this.tauntT=s+(o-s)*e();let a=Math.floor(e()*this.target);a<this.target&&this.mode[a]===Vn&&n.emit("taunt",{actor:this.body(a)})}goIn(t,e){let{mage:n,director:i}=this.ctx,s=n.x-this.x[t],o=n.z-this.z[t],a=Math.hypot(s,o)||1;if(this.face(t,Math.atan2(s,o),e),!n.alive||this.t[t]>C.crowd.giveUp)return i.release(t),this.set(t,Vn);if(a>C.crowd.attackFrom)return this.walkBy(t,s/a*C.crowd.run,o/a*C.crowd.run,e);this.set(t,tc),this.told[t]=0,this.done[t].clear();let c=C.moves.soldierSlash;this.ctx.events.emit("telegraph",{actor:this.body(t),move:c,tell:c.tell,time:c.windup,shape:c.shape})}swing(t,e){let{mage:n,events:i,hits:s,director:o}=this.ctx,a=C.moves.soldierSlash;this.told[t]+=e;let c=this.t[t];this.mode[t]===tc&&(a.windup-c>C.crowd.aimLock&&this.face(t,Math.atan2(n.x-this.x[t],n.z-this.z[t]),e),c>=a.windup-1e-6&&(this.set(t,ec),i.emit("swing",{actor:this.body(t),move:a}))),this.mode[t]===ec?(s.strike(this.body(t),a,this.done[t],this.told[t]),this.mode[t]===ec&&this.t[t]>=a.active-1e-6&&this.set(t,Jh)):this.mode[t]===Jh&&c>=a.recovery&&(o.release(t),this.calledT[t]=0,this.set(t,Vn))}walkBy(t,e,n,i){this.x[t]+=e*i,this.z[t]+=n*i,this.speed[t]=Math.hypot(e,n),this.walkPhase[t]+=this.speed[t]*i*2.5}face(t,e,n){this.yaw[t]+=ne(this.yaw[t],e)*Math.min(1,C.crowd.turn*n)}fly(t,e){if(this.hang[t]>0){this.hang[t]-=e;let i=Math.exp(-C.air.brake*e);this.vx[t]*=i,this.vy[t]*=i,this.vz[t]*=i}else{let i=this.light[t]&&this.vy[t]<C.air.floatBelow?C.air.float:1;this.vy[t]-=C.crowd.gravity*i*e}this.x[t]+=this.vx[t]*e,this.y[t]+=this.vy[t]*e,this.z[t]+=this.vz[t]*e,this.tumble[t]+=this.spin[t]*e,this.walkPhase[t]+=e*7,this.thrown[t]&&this.hitElite(t);let n=this.ctx.ground(this.x[t],this.z[t]);if(!(this.y[t]>n||this.vy[t]>0)){if(this.y[t]=n,this.vy[t]<-9){this.vy[t]*=-.25,this.vx[t]*=.5,this.vz[t]*=.5;return}this.tumble[t]=Math.sin(this.tumble[t])>=0?1.52:-1.52,this.set(t,this.health[t]>0?mr:pr)}}hitElite(t){let e=Math.hypot(this.vx[t],this.vz[t]);if(!(e<C.crowd.bumpSpeed))for(let n of this.ctx.elites){let i=n.x-this.x[t],s=n.z-this.z[t],o=Math.hypot(i,s)||1,a=this.vx[t]*i+this.vz[t]*s>0;if(!(!n.alive||!a||o>n.radius+C.crowd.radius||this.y[t]>n.y+n.height)){this.thrown[t]=0,n.bump({x:this.x[t],y:this.y[t]+.9,z:this.z[t],dirX:this.vx[t]/e,dirZ:this.vz[t]/e}),this.vx[t]*=-.3,this.vz[t]*=-.3;return}}}separate(t){let e=C.crowd.radius*2,n=[t,...this.ctx.elites].filter(i=>i.alive&&i.y<1.5);for(let i=0;i<this.target;i++)if(this.standing(i)){for(let s=i+1;s<this.target;s++){if(!this.standing(s))continue;let o=this.x[s]-this.x[i],a=this.z[s]-this.z[i],c=o*o+a*a;if(c>=e*e||c===0)continue;let l=Math.sqrt(c),h=(e-l)/l*.25;this.x[i]-=o*h,this.z[i]-=a*h,this.x[s]+=o*h,this.z[s]+=a*h}for(let s of n){let o=this.x[i]-s.x,a=this.z[i]-s.z,c=s.radius+C.crowd.radius,l=Math.hypot(o,a);l>=c||l===0||(this.x[i]=s.x+o/l*c,this.z[i]=s.z+a/l*c)}this.y[i]=this.ctx.ground(this.x[i],this.z[i])}}reinforce(t){if(this.reinforceT-=t,!(this.reinforceT>0)){this.reinforceT=C.crowd.reinforceEvery;for(let e=0;e<this.target;e++){if(this.mode[e]!==Xi)continue;let n=this.unseenPlace();n&&this.spawn(e,...n);return}}}unseenPlace(){let{camera:t,mage:e,rng:n}=this.ctx;for(let i=0;i<6;i++){let s=t.yaw+Math.PI+(n()-.5)*2.4,o=Math.sin(s)*C.arena.spawnRadius,a=Math.cos(s)*C.arena.spawnRadius;if((o-e.x)*Math.sin(t.yaw)+(a-e.z)*Math.cos(t.yaw)<0)return[o,a]}return null}receiveShape(t,e,n,i,s){let o=0;for(let a=0;a<this.target;a++){let c=this.mode[a]===Si&&(e.tall!==void 0||this.y[a]<3),l=this.mode[a]===mr&&t.kind==="mage";!this.standing(a)&&!c&&!l||n.has(a)||t.kind==="soldier"&&t.index===a||Wi(e.shape,s.x,s.z,s.yaw,this.x[a],this.z[a],C.crowd.radius)&&Zh(e,s.y??t.y??0,this.y[a],1.8)&&(n.add(a),o++,this.receive(a,this.ctx.hits.describe(t,this.body(a),e,i,s)))}return o}receive(t,e){let{events:n,mage:i,rng:s,director:o}=this.ctx,a=this.health[t]<=0,c=this.mode[t]===Si;this.health[t]-=e.damage;let l=!a&&this.health[t]<=0,h=e.source===i;o.release(t);let f=.75+s()*.5;this.vx[t]=e.dirX*e.move.push*f+(s()-.5)*2,this.vz[t]=e.dirZ*e.move.push*f+(s()-.5)*2,this.vy[t]=e.move.lift*(.75+s()*.5),this.hang[t]=e.move.hold||0,this.light[t]=e.move.hold||e.move.launch?1:0,this.light[t]&&(this.vx[t]=e.dirX*e.move.push,this.vz[t]=e.dirZ*e.move.push,this.vy[t]=e.move.lift*(.94+s()*.12)),this.spin[t]=(3+s()*6)*(s()<.5?-1:1),this.yaw[t]=Math.atan2(-e.dirX,-e.dirZ)+(s()-.5);let d=this.health[t]<=0||c||e.move.launch||e.move.lift>=C.crowd.flyFrom||e.move.lift<0;this.set(t,d?Si:ao),d||(this.yaw[t]=Math.atan2(-e.dirX,-e.dirZ)),this.calledT[t]=0,this.thrown[t]=h?1:0,h&&!a&&(l&&this.killed++,i.gainStorm(C.mage.storm.perHit*(l?1:.5))),n.emit("hit",{...e,soldier:!0,killed:l,again:a}),l&&n.emit("kill",{actor:e.target,source:e.source})}drag(t,e,n,i){let s=this.mode[t];return s===Xi||s===pr?!1:(this.vx[t]=e,this.vz[t]=i,s===Si?(this.vy[t]=n,!0):(this.ctx.director.release(t),this.set(t,ao),!0))}parried(t){let{mage:e}=this.ctx;this.ctx.director.release(t);let n=Math.hypot(this.x[t]-e.x,this.z[t]-e.z)||1;this.vx[t]=(this.x[t]-e.x)/n*9,this.vz[t]=(this.z[t]-e.z)/n*9,this.set(t,ao)}draw(t,e){let{c:n}=this.army;n.begin(this.ctx.engine.camera);for(let i=0;i<this.target;i++){let s=this.mode[i];if(s===Xi)continue;let o=this.pose(i,s,e);n.add(Ut(this.ox[i],this.x[i],t),Ut(this.oy[i],this.y[i],t)+(s===pr||s===mr?.04:0),Ut(this.oz[i],this.z[i],t),this.yaw[i],o.phase,o.state,this.lying(i,s),this.seed[i],this.weapon[i],.25,0,this.veteran(i)?1.2:.96+.1*this.seed[i])}n.end()}lying(t,e){return e===Si||e===pr?this.tumble[t]:e!==mr?0:this.tumble[t]*yt((C.crowd.downFor-this.t[t])/.3)}pose(t,e,n){if(e===Si)return{state:st.FLY,phase:this.walkPhase[t]};if(e===pr)return{state:st.DEAD,phase:0};if(e===mr)return{state:this.t[t]<C.crowd.downFor-.3?st.DEAD:st.STAG,phase:0};if(e===ao)return{state:st.STAG,phase:0};if(e>=tc&&e<=Jh){let i=C.moves.soldierSlash,s=this.t[t],o=.62+.38*yt(s/i.recovery);return e===tc&&(o=.45*yt(s/(i.windup*.8))),e===ec&&(o=.45+.17*yt(s/i.active)),{state:st.FIGHT,phase:o*.999/.159}}return this.speed[t]>2.5?{state:st.RUN,phase:this.walkPhase[t]}:this.speed[t]>.15?{state:st.MARCH,phase:this.walkPhase[t]}:(this.walkPhase[t]+=n*2.6,{state:st.IDLE,phase:this.walkPhase[t]})}};var u1=9,Qh=r=>r.kind==="soldier"?r.index:r;function co(r,t,e,n,i){let{crowd:s}=r;for(let o=0;o<s.target;o++)!(s.mode[o]===Se.FLY&&s.y[o]<u1)&&!s.standing(o)||(s.x[o]-t)**2+(s.z[o]-e)**2<=n*n&&i(o)}function ic(r,t,e,n,i){for(let s of r.elites)s.alive&&Math.hypot(s.x-t,s.z-e)<=n&&i(s);co(r,t,e,n,s=>i(r.crowd.body(s)))}function ms(r,t,e,n){let i=0,s=()=>{if(i+=We,e(i)===!0||i>=t-1e-6)return n?.();r.loop.later(We/2,s)};r.loop.later(We/2,s)}var f1=.9,Sp=7,Tp={id:"chain",name:"Chain",slot:"spell1",cast(r,{yaw:t}){let{mage:e,hits:n,events:i}=r,s=C.spells.chain,o=new Set,a=[{x:e.x,y:e.y+1.6,z:e.z}],c=e,l=s.reach;for(let f=0;f<s.targets;f++){let d=null,u=l;if(ic(r,c.x,c.z,l,m=>{if(o.has(Qh(m)))return;let v=Math.hypot(m.x-c.x,m.z-c.z);f===0&&Math.abs(ne(t,Math.atan2(m.x-c.x,m.z-c.z)))>f1||v<u&&(u=v,d=m)}),!d)break;o.add(Qh(d)),a.push({x:d.x,y:(d.y||0)+1.3,z:d.z}),d.receive(n.describe(e,d,s,0,{x:c.x,z:c.z,yaw:t})),c={x:d.x,z:d.z},l=s.jump}let h=a.length===1;return h&&a.push({x:e.x+Math.sin(t)*Sp,y:e.y+1.2,z:e.z+Math.cos(t)*Sp}),i.emit("cast",{spell:this,points:a,missed:h,x:e.x,z:e.z}),!h}};var d1=-17,tu={id:"frost",name:"Frost",slot:"spell2",cast(r,{yaw:t}){let{mage:e,events:n,elites:i,hits:s}=r,o=C.spells.frost,a=!!e.airborne,c=a?o.airArea:o.area,l={x:e.x,y:0,z:e.z,yaw:t},h=c.radius||c.reach,f=new Set;n.emit("cast",{spell:this,points:[],x:l.x,z:l.z,yaw:t,air:a,shape:c,time:o.spread}),ms(r,o.spread,d=>{let u=h*Math.min(1,d/o.spread),m=a?{...c,radius:u}:{...c,reach:u};for(let v of i)!v.alive||f.has(v)||!Wi(m,l.x,l.z,t,v.x,v.z,v.radius)||(f.add(v),v.receive(s.describe(e,v,o,0,l)),v.chill?.(o.chillFor));co(r,l.x,l.z,u+1,v=>{f.has(v)||!Wi(m,l.x,l.z,t,r.crowd.x[v],r.crowd.z[v],C.crowd.radius)||(f.add(v),p1(r,v))})})}};function Ep(r){r.events.on("hit",({soldier:t,target:e})=>{let n=t&&r.mage.frozen?.get(e.index);n&&(n.struck=!0)})}function p1(r,t){let{mage:e,crowd:n,loop:i}=r;e.frozen||=new Map;let{frozen:s}=e,o=s.size===0;s.set(t,{until:i.time+C.spells.frost.freezeFor,falling:n.mode[t]===Se.FLY}),o&&ms(r,1/0,()=>m1(r,s))}function m1(r,t){let{crowd:e,loop:n}=r;for(let[i,s]of t){let o=e.mode[i],a=e.y[i]<=r.ground(e.x[i],e.z[i])+.1;o===Se.GONE||o===Se.DEAD?t.delete(i):s.falling&&!a?e.drag(i,e.vx[i]*.8,d1,e.vz[i]*.8):s.struck||o===Se.FLY?g1(r,t,i):n.time>=s.until?t.delete(i):e.drag(i,e.vx[i]*.85,0,e.vz[i]*.85)}return t.size===0}function g1(r,t,e){let{mage:n,crowd:i,events:s,hits:o,loop:a}=r,{shards:c}=C.spells.frost,l={x:i.x[e],y:0,z:i.z[e],yaw:0};t.delete(e),s.emit("spell",{spell:tu,stage:"shatter",x:l.x,y:i.y[e],z:l.z,dirX:i.vx[e],dirZ:i.vz[e]}),i.health?.[e]>0&&i.receive(e,o.describe(n,i.body(e),{...c,damage:i.health[e]},0,l)),i.set(e,Se.GONE),a.later(c.delay,()=>o.strike(n,c,new Set,0,l))}var v1=.75,Ap=6.5,Rp=3.5;function sc(r,{yaw:t,target:e},n,i=0){let{mage:s}=r,o={x:s.x+Math.sin(t)*Ap,z:s.z+Math.cos(t)*Ap,yaw:t,radius:.5};if(e?.alive){let a=e.x+e.vx*i,c=e.z+e.vz*i,l=Math.hypot(a-s.x,c-s.z),h=Math.min(1,n/(l||1));o.x=s.x+(a-s.x)*h,o.z=s.z+(c-s.z)*h}else{let a=x1(r,t,n);a&&Object.assign(o,a)}return r.keepInside(o),{x:o.x,z:o.z,yaw:t}}function x1(r,t,e){let{mage:n,crowd:i,elites:s}=r,o=[],a=(h,f,d)=>{Math.hypot(h-n.x,f-n.z)<=e&&Math.abs(ne(t,Math.atan2(h-n.x,f-n.z)))<=v1&&o.push({x:h,z:f,weight:d})};for(let h of s)h.alive&&a(h.x,h.z,6);for(let h=0;h<i.target;h++)(i.standing(h)||i.mode[h]===Se.FLY)&&a(i.x[h],i.z[h],1);let c=null,l=0;for(let h of o){let f=0,d=0,u=0;for(let m of o)(h.x-m.x)**2+(h.z-m.z)**2>Rp*Rp||(f+=m.x*m.weight,d+=m.z*m.weight,u+=m.weight);u<=l||(l=u,c={x:f/u,z:d/u})}return c}var Cp=1.1,y1=1.7,_1=.9,M1=4,eu={id:"well",name:"Well",slot:"spell3",cast(r,t){let{mage:e,events:n,hits:i,loop:s}=r,o=C.spells.well,a=!!e.airborne,c=sc(r,t,o.reach),l=a?Math.max(o.height,e.y+.4):_1,h={x:c.x,z:c.z,y:l,air:a,open:!0,until:s.time+o.time};e.well=h,n.emit("cast",{spell:this,points:[],x:e.x,z:e.z,at:h,air:a,radius:o.radius,time:o.time}),a&&i.strike(e,{...o.raise,shape:{type:"circle",radius:o.radius*.7}},new Set,0,{...c,y:0}),ms(r,1/0,()=>b1(r,h),()=>h.open&&w1(r,h))}};function b1(r,t){if(!t.open||r.loop.time>=t.until)return!0;let{crowd:e,elites:n}=r,{radius:i,pull:s,swirl:o,eliteForce:a}=C.spells.well;co(r,t.x,t.z,i,c=>{let l=t.x-e.x[c],h=t.z-e.z[c],f=Math.hypot(l,h)||1,d=e.mode[c]===Se.FLY,u=d?y1*(.7+c*.37%.6):Cp,m=s*Math.max(-.5,Math.min(1,f/u-(d?1:.4))),v=o*(d?1.6:Math.min(1,f/u)),g=d?(t.y+Math.sin(c*2.4)*.8-e.y[c])*M1:0;e.drag(c,(l*m+h*v)/f,g,(h*m-l*v)/f)});for(let c of n){let l=Math.hypot(t.x-c.x,t.z-c.z);if(!c.alive||l>i||l<Cp)continue;let h=a/60*(c.state==="stunned"?2:1);c.shove((t.x-c.x)/l,(t.z-c.z)/l,h)}return!1}function w1(r,t){let{mage:e,events:n,hits:i}=r,s=C.spells.well;t.open=!1,n.emit("spell",{spell:eu,stage:"burst",x:t.x,y:t.y,z:t.z,radius:s.area.radius}),i.strike(e,{...s,shape:s.area},new Set,0,{x:t.x,y:0,z:t.z,yaw:0})}var nu={id:"meteor",name:"Meteor",slot:"spell4",cast(r,t){let{mage:e,events:n,loop:i}=r,s=C.spells.meteor,o=!!e.airborne,a=o?s.airFall:s.fall,c=e.well?.open?e.well:null,l=c?{x:c.x,z:c.z,yaw:t.yaw}:sc(r,t,s.reach,s.lead);c&&(c.until=Math.max(c.until,i.time+a+.1));let h=s.area.radius*(c?s.wellRadius:1);n.emit("cast",{spell:this,points:[],x:e.x,z:e.z,yaw:t.yaw,at:l,air:o,radius:h,time:a}),i.later(a,()=>S1(r,l))}};function S1(r,t){let{mage:e,events:n,hits:i}=r,s=C.spells.meteor,o=e.well,a=!!o?.open&&Math.hypot(o.x-t.x,o.z-t.z)<2;a&&(o.open=!1);let c=s.area.radius*(a?s.wellRadius:1),l={...s,shape:{...s.area,radius:c},damage:s.damage*(a?s.wellDamage:1)};n.emit("spell",{spell:nu,stage:"land",x:t.x,y:0,z:t.z,radius:c,inWell:a}),i.strike(e,l,new Set,0,{...t,y:0})}var rc={id:"stormcall",name:"Storm",slot:"ultimate",ultimate:!0,cast(r){let{mage:t,events:e}=r,n=C.spells.stormcall;t.stormT=n.time,t.safeT=Math.max(t.safeT,.1),e.emit("cast",{spell:this,points:[],x:t.x,z:t.z,air:!!t.airborne}),e.emit("spell",{spell:this,stage:"rise",x:t.x,y:t.y,z:t.z,radius:n.area.radius,time:n.time}),Pp(r,{...n,shape:n.area});let i=n.first,s=n.first;ms(r,1/0,o=>{if(t.stormT=Math.max(0,t.stormT-We),t.alive||(t.stormT=0),t.stormT<=0)return!0;t.safeT=Math.max(t.safeT,.1);for(let a in t.cooldowns)t.cooldowns[a]=Math.max(0,t.cooldowns[a]-We*(n.haste-1));if(o>=s){s+=n.eliteEvery;for(let a of r.elites)a.alive&&t.distanceTo(a)<=n.reach&&Ip(r,a)}if(o>=i){i+=n.every;let a=T1(r,n.reach);a&&Ip(r,a)}return!1},()=>t.alive&&E1(r))}};function T1(r,t){let{mage:e,crowd:n,rng:i}=r,s=[];return ic(r,e.x,e.z,t,o=>o.kind==="soldier"&&n.standing(o.index)&&s.push(o)),s.length?s[Math.floor(i()*s.length)]:null}function Ip(r,{x:t,z:e}){let{mage:n,events:i,hits:s}=r;i.emit("spell",{spell:rc,stage:"bolt",x:t,y:0,z:e}),s.strike(n,C.spells.stormcall.bolt,new Set,0,{x:t,y:0,z:e,yaw:0})}function E1(r){let{mage:t,events:e,loop:n}=r,{finale:i}=C.spells.stormcall;t.safeT=Math.max(t.safeT,i.safeFor),e.emit("spell",{spell:rc,stage:"end",x:t.x,y:t.y,z:t.z,radius:i.shape.radius}),Pp(r,i),n.slow(i.slowTo,i.slowFor)}function Pp(r,t){let{mage:e,hits:n}=r;n.strike(e,t,new Set,0,{x:e.x,y:0,z:e.z,yaw:e.yaw})}var iu=[Tp,tu,eu,nu,rc],Lp=["spell1","spell2","spell3","spell4","ultimate"],Yi=[];Dp(Object.fromEntries(iu.map(r=>[r.slot,r.id])));function Dp(r,t=null){Yi.length=0;for(let e of Lp){let n=iu.find(i=>i.id===r[e]);!n||Yi.includes(n)||!!n.ultimate!=(e==="ultimate")||(n.slot=e,Yi.push(n))}t?.events.emit("loadout")}function su(r){xp(r),Ep(r)}function ru(r){return Yi}function lo(r,t){let{mage:e}=r,n=ho(r,t),i=e.cooldowns[t.id]||0,s=e.storm<n,o=t.ultimate?Math.min(1,(e.charge||0)/C.charge.max):null;return{ready:i<=0&&!s&&(o===null||o>=1)&&!(t.ultimate&&e.stormT>0),wait:i,share:Math.min(1,i/(C.spells[t.id].cooldown||1)),cost:n,poor:s,charge:o}}function ho(r,t){let{mage:e}=r,{cost:n}=C.spells[t.id];return e.stormT>0?0:A1(e)?n*C.casting.comboCost:n}function A1(r){return r.lights>0||r.state==="move"&&r.move.does!=="spell"}function ou(r,t){let e=Yi.find(l=>l.slot===t);if(!e||!lo(r,e).ready)return!1;let{mage:n,input:i,camera:s}=r,o=ho(r,e),a=n.locked,c=a?n.yawTo(a):s.yaw;return n.begin(e.id),n.casting={spell:e,cost:o,aim:{yaw:c,target:a}},n.aim=c,n.comboT=0,n.gesture=null,n.queued=i.first("light","heavy"),e.ultimate&&(n.safeT=Math.max(n.safeT,n.move.windup+.1)),!0}function au(r){let{mage:t}=r,{spell:e,cost:n,aim:i}=t.casting;t.casting=null,i.target?.alive&&(i.yaw=t.yawTo(i.target)),t.cooldowns[e.id]=C.spells[e.id].cooldown,e.ultimate&&(t.charge=0),e.cast(r,i)!==!1&&(t.storm=Math.max(0,t.storm-n))}var ac=class extends dr{constructor(t){super(t,{kind:"mage",radius:C.mage.radius,height:C.mage.height,health:C.mage.health}),this.lights=0,this.comboT=0,this.blinks=C.mage.blink.count,this.blinkT=0,this.safeT=0,this.storm=C.mage.storm.start,this.cooldowns={},this.locked=null,this.god=!1,this.speed=0,this.step=0,this.wardT=9,this.canParry=!1,this.threat=null,this.charge=0,this.stormT=0,this.casting=null,this.finishing=null,this.jumps=0,this.airDodges=0,this.airStrikes=0,this.climb=0,this.pulled=!1,this.dodge=0,this.style=new ja(t,this),this.queued=null,this.gesture=null;let e=t.events.on("telegraph",n=>t.mage===this?this.notice(n):e())}update(t){if(this.stateT+=t,this.safeT=Math.max(0,this.safeT-t),this.wardT+=t,this.gesture&&(this.gesture.t+=t)>=this.gesture.time&&(this.gesture=null),this.recharge(t),this.style.update(t),this.locked&&!this.locked.alive&&this.lockOn(null),!this.alive)return this.travel(t);this.state==="blink"&&this.stateT>=C.mage.blink.time-1e-6&&(this.vx=this.vz=0,this.setState("free")),this.state==="stagger"&&this.stateT>=C.mage.staggerFor&&this.setState("free"),this.act(),this.state==="move"&&this.advanceMove(t),this.state!=="blink"&&this.walk(t),this.travel(t)}recharge(t){let{blink:e}=C.mage;this.blinks<e.count&&(this.blinkT+=t,this.blinkT>=e.recharge&&(this.blinks++,this.blinkT=0));for(let n in this.cooldowns)this.cooldowns[n]=Math.max(0,this.cooldowns[n]-t);this.state!=="move"&&(this.comboT+=t,this.comboT>C.mage.comboReset&&(this.lights=0))}act(){let{input:t}=this.ctx;if(t.take("lock")&&this.toggleLock(),this.canCancel("blink")&&this.canDodge&&t.take("blink"))return this.blink();if(t.waiting("jump")&&this.canCancel("jump")&&this.jump())return void t.take("jump");if(t.waiting("mend")&&this.canMend&&t.take("mend"))return this.begin("mend");for(let n of["ultimate","spell1","spell2","spell3","spell4"])if(t.waiting(n)&&this.canCancel("spell")&&ou(this.ctx,n)){t.take(n);return}this.queued&&this.state==="move"&&t.keep(this.queued);let e=t.first("light","heavy");if(e==="heavy"&&this.canCancel("heavy")&&t.take("heavy"))return this.finishTarget?this.finishOff(this.finishTarget):this.strike(this.heavyMove(),!0);if(e==="light"&&this.canCancel("light")&&t.take("light")){if(this.airborne)return this.airLight();let{lights:n,pause:i}=C.mage;return this.lights>=n.length&&(this.lights=0),this.lights===i.after&&this.comboT>=i.from&&(this.lights=i.to),this.strike(n[this.lights],this.lights===n.length-1)}this.airborne||(this.state==="ward"?t.take("ward")?this.raise():!t.held("ward")&&this.stateT>=C.mage.ward.least-1e-6&&this.setState("free"):(t.held("ward")||t.waiting("ward"))&&this.canCancel("ward")&&(t.take("ward"),this.raise()))}heavyMove(){let{endings:t,launcher:e,airHeavy:n}=C.mage;return this.airborne?n:(this.pulled=this.lights===0&&this.pullsBack(),this.pulled?e:t[this.lights]||t[0])}pullsBack(){let t=this.wish();return t.amount>=.5&&Math.abs(ne(this.ahead,Math.atan2(t.x,t.z)))>2.1}get ahead(){return this.locked?this.yawTo(this.locked):this.ctx.camera.yaw}airLight(){let{airLights:t,airStrikes:e}=C.mage;if(this.airStrikes>=e)return;let n=t[this.airStrikes%t.length];this.airStrikes++,this.strike(n,!1)}canCancel(t){return t==="jump"&&this.state==="move"&&this.move.cancels.jump===void 0?super.canCancel("light"):super.canCancel(t)}jump(){let{jump:t}=C.mage,e=this.airborne&&this.stepOff();if(!e&&this.jumps>=t.count)return!1;let n=this.airborne;this.move&&this.endMove(!0),this.state==="ward"&&this.setState("free"),e?(this.jumps=1,this.airDodges=this.airStrikes=0):this.jumps+=n&&this.jumps===0?2:1,this.gesture=null,this.queued=null,this.leave(n?t.again:t.speed);let i=this.wish();if(n&&i.amount>.2){let s=i.run?C.mage.run:C.mage.walk;this.vx=i.x*s,this.vz=i.z*s}return this.ctx.events.emit("jump",{actor:this,again:n,kick:!!e}),!0}stepOff(){let{kick:t}=C.mage.jump,e=s=>Math.abs(s.y+s.height*.6-this.y)<t,n=this.ctx.elites.find(s=>s.alive&&this.distanceTo(s)<t+s.radius&&e(s));if(n)return n;let i=null;return this.ctx.crowd.eachFlying(this.x,this.z,t,s=>i||=e(s)?s:null),i}land(t){if(this.jumps=this.airDodges=this.airStrikes=0,this.move?.dive&&this.phase==="active")return this.slam();this.move&&this.state==="move"&&this.moveName.startsWith("air")&&this.endMove(!0),this.ctx.events.emit("land",{actor:this,hard:!1,speed:t,x:this.x,y:this.y,z:this.z})}slam(){let{move:t}=this,{hits:e,events:n}=this.ctx,i={...t,shape:t.blast,damage:t.blastDamage,guard:t.blastGuard,push:t.blastPush,lift:t.blastLift,tall:1.6,low:.5,strength:"big"};this.phase="recovery",this.phaseT=0,n.emit("land",{actor:this,hard:!0,shape:t.blast,x:this.x,y:this.y,z:this.z,yaw:this.yaw}),e.strike(this,i,new Set,this.moveT)}advanceMove(t){let{move:e,phase:n}=this;if(super.advanceMove(t),this.move===e&&(n==="windup"&&this.phase==="active"&&this.swingStarts(e),e.dive&&this.phase==="active")){if(!this.airborne)return this.slam();this.hangT=0,this.vy=-e.dive}}swingStarts(t){t.launch&&this.ctx.input.held("heavy")&&!this.airborne&&(this.leave(C.mage.jump.follow),this.jumps=1,this.lights=0)}get canDodge(){return this.blinks>0&&(!this.airborne||this.airDodges<C.mage.blink.air)}get canMend(){let{mend:t}=C.mage;return!this.airborne&&this.health<this.healthMax&&this.storm>=t.cost&&!(this.cooldowns.mend>0)&&this.canCancel("spell")}heal(){let{mend:t}=C.mage,e=this.health;this.storm=Math.max(0,this.storm-t.cost),this.cooldowns.mend=t.wait,this.health=Math.min(this.healthMax,this.health+t.amount),this.ctx.events.emit("heal",{actor:this,amount:this.health-e})}get finishTarget(){if(this.lights>0||!this.alive||this.airborne)return null;let{reach:t,angle:e}=C.mage.finish,n=this.pointing(),i=s=>s.canFinish&&this.distanceTo(s)-s.radius<=t&&(s===this.locked||Math.abs(ne(n,this.yawTo(s)))<=e);return this.ctx.elites.find(i)||null}finishOff(t){if(!t.holdForFinish())return;this.begin(C.mage.finish.move);let{move:e}=this;this.finishing=t,this.gesture=null,this.queued=null,this.aim=this.yawTo(t),this.step=Math.max(0,this.distanceTo(t)-t.radius-this.radius-.6),this.safeT=Math.max(this.safeT,e.windup+e.active+.1),this.ctx.events.emit("finisher",{actor:this,target:t,time:e.windup})}perform(t){if(t.does==="heal")return this.heal();if(t.does==="spell")return au(this.ctx);let{finishing:e}=this;if(!e)return;this.finishing=null;let{hits:n,events:i,loop:s}=this.ctx,o=n.describe(this,e,t);s.slow(C.mage.finish.slowTo,C.mage.finish.slowFor),e.finish(o),this.health=Math.min(this.healthMax,this.health+C.mage.finish.heal),n.strike(this,{...t,shape:t.blast},new Set([e]),0,{x:e.x,z:e.z,yaw:this.yaw}),i.emit("finish",{actor:this,target:e,x:o.x,y:o.y,z:o.z})}endMove(t=!1){this.casting=null,this.finishing?.releaseHold(),this.finishing=null,super.endMove(t)}raise(){this.move&&this.endMove(!0),this.canParry=this.wardT>=C.mage.ward.again-1e-6,this.wardT=0,this.setState("ward")}show(t,e){this.gesture={clip:t,t:0,time:e}}begin(t){super.begin(t),this.aim=this.yaw,this.step=this.move.lunge||0,this.climb=0,this.airborne&&this.move.hang&&(this.hangT=this.move.hang),this.move.does==="heal"&&this.ctx.events.emit("mend",{actor:this,time:this.move.windup})}strike(t,e){let n=e?0:this.lights+1;this.begin(t),this.lights=n,this.comboT=0,this.gesture=null,this.queued=this.ctx.input.first("light","heavy");let i=vp(this.move.shape)+(this.move.dash||0)*.8,s=this.chooseTarget(i);if(this.aim=s?this.yawTo(s):this.pointing(),this.pulled=!1,this.airborne)return this.chase(s,i);if(s&&this.step){let o=this.distanceTo(s)-s.radius-i*C.mage.assistGap;this.step=yt(o,this.step*.4,this.step+C.mage.assistReach)}}chase(t,e){if(this.vx*=.3,this.vz*=.3,!t||this.move.dive)return;let{airChase:n,assistReach:i,assistGap:s}=C.mage;this.climb=yt(t.y-this.y,-n,n),this.step=yt(this.distanceTo(t)-t.radius-e*s,0,i+1)}wish(){let{input:t,camera:e}=this.ctx,{x:n,y:i,run:s}=t.move,o=Math.hypot(n,i),a=Math.min(1,o),c=n/(o||1),l=i/(o||1),h=Math.sin(e.yaw),f=Math.cos(e.yaw);return{x:h*l-f*c,z:f*l+h*c,amount:a,run:s}}pointing(){if(this.pulled)return this.ahead;let t=this.wish();return t.amount>.2?Math.atan2(t.x,t.z):this.ctx.camera.yaw}chooseTarget(t){if(this.locked)return this.locked;let e=this.pointing(),n=null,i=1/0,s=(a,c)=>{let l=this.distanceTo(a),h=Math.abs(ne(e,this.yawTo(a)));if(l>t+C.mage.assistReach||h>C.mage.assistAngle)return;let f=l+h*2.5-c;f<i&&(i=f,n=a)};for(let a of this.ctx.elites)a.alive&&s(a,2);let o=t+C.mage.assistReach;return this.ctx.crowd.eachNear(this.x,this.z,o,a=>s(a,this.airborne?-4:0)),this.airborne&&this.ctx.crowd.eachFlying(this.x,this.z,o,a=>s(a,3-Math.abs(a.y-this.y))),n}notice({actor:t,tell:e,time:n}){if(e!=="white"||this.distanceTo(t)>7)return;let i=this.ctx.loop.time+n+.15;this.threatened()&&this.threat.until<=i||(this.threat={x:t.x,z:t.z,actor:t.kind==="elite"?t:null,until:i})}threatened(){let{threat:t}=this;return!!t&&this.ctx.loop.time<=t.until&&(!t.actor||t.actor.state==="move")}toggleLock(){let{input:t,camera:e}=this.ctx,n=t.tapAt;t.tapAt=null;let i=e.pickTarget(n);if(n)return i&&this.lockOn(i===this.locked?null:i);this.lockOn(this.locked?null:i)}lockOn(t){this.locked!==t&&(this.locked=t,this.ctx.events.emit("lock",{target:t}))}blink(){let{blink:t}=C.mage,e=this.wish(),{x:n,z:i}=e;e.amount<.2&&(n=-Math.sin(this.yaw),i=-Math.cos(this.yaw));let s=Math.hypot(n,i)||1;n/=s,i/=s,this.move&&this.endMove(!0),this.blinks--,this.airborne&&(this.airDodges++,this.hangT=t.time,this.vy=0);let o=Math.atan2(n,i);!this.locked&&e.amount>=.2&&(this.yaw=o),this.dodge=ne(this.yaw,o),this.gesture=null,this.queued=null,this.rewarded=!1,this.setState("blink"),this.vx=n*t.distance/t.time,this.vz=i*t.distance/t.time,this.kx=this.kz=0,this.ctx.events.emit("blink",{actor:this,fromX:this.x,fromZ:this.z,dirX:n,dirZ:i})}walk(t){let e=this.wish(),n=e.amount*(e.run?C.mage.run:C.mage.walk),i=e.amount>.1?Math.atan2(e.x,e.z):null;if(this.state==="move"){let{move:o,phase:a}=this;n*=a==="recovery"?.45:0,o.stroll&&(n=e.amount*o.stroll),i=this.aim,a==="windup"&&this.step&&!this.closeAhead()&&(this.x+=Math.sin(this.aim)*this.step*t/o.windup,this.z+=Math.cos(this.aim)*this.step*t/o.windup),a==="windup"&&this.climb&&this.airborne&&(this.y+=this.climb*t/o.windup),a==="active"&&o.dash&&!this.closeAhead()&&(this.x+=Math.sin(this.aim)*o.dash*t/o.active,this.z+=Math.cos(this.aim)*o.dash*t/o.active)}else this.state==="ward"?(n=e.amount*C.mage.ward.walk,i=this.ctx.camera.yaw,this.threatened()?i=this.yawTo(this.threat.actor||this.threat):this.locked&&(i=this.yawTo(this.locked))):this.state==="stagger"?(n=0,i=null):this.locked&&!e.run&&(i=this.yawTo(this.locked));let s=1-Math.exp(-(this.airborne?C.mage.jump.control:C.mage.accel)*t);this.vx+=(e.x*n-this.vx)*s,this.vz+=(e.z*n-this.vz)*s,this.speed=Math.hypot(this.vx,this.vz),i!==null&&this.turnTo(i,this.state==="move"||this.state==="ward"?30:C.mage.turn,t)}closeAhead(){return this.ctx.elites.some(t=>t.alive&&Math.abs(t.y-this.y)<2&&this.distanceTo(t)<t.radius+this.radius+.7)}receive(t){let{events:e,loop:n}=this.ctx;if(this.state==="blink"){let s=!this.rewarded&&this.stateT<=C.mage.blink.perfect+1e-6;s&&(this.rewarded=!0,n.slow(C.mage.blink.slowTo,C.mage.blink.slowFor),this.gainStorm(C.mage.storm.perfect)),e.emit("dodge",{...t,perfect:s});return}if(this.safeT>0)return;if(this.state==="ward"&&t.move.tell==="white"){let s=Math.atan2(-t.dirX,-t.dirZ);if(Math.abs(ne(this.yaw,s))<=C.mage.ward.angle/2){this.show("parry",.3),this.canParry&&this.stateT<=C.mage.ward.parry+1e-6?(this.gainStorm(C.mage.storm.parry),e.emit("parry",t),t.source.parried(t)):(this.shove(t.dirX,t.dirZ,t.move.push*.5),e.emit("block",t));return}}let i=this.god?0:t.damage;if(this.health-=i,this.safeT=C.mage.safeAfterHit,this.shove(t.dirX,t.dirZ,t.move.push),e.emit("hit",{...t,damage:i,killed:this.health<=0}),this.health<=0)return this.die(t.source);t.strength!=="light"&&(this.move&&this.endMove(!0),this.setState("stagger"))}gainStorm(t){let e=1+this.style.rank*C.style.storm;this.storm=yt(this.storm+t*e,0,C.mage.storm.max)}};var cc=class extends dr{constructor(t,e){let n=e.stats();super(t,{kind:"elite",radius:n.radius,height:n.height,health:n.health,guard:n.guard}),this.def=e,this.name=n.name,this.stage=1,this.shield=!0,this.rest=n.firstRest,this.next=null,this.nextT=0,this.follow=null,this.last=null,this.usedAt=new Map,this.side=1,this.staggerFor=0,this.spiked=!1,this.juggles=0,this.chillT=0,this.held=!1,this.heldT=0,this.landing=null,this.from={x:0,z:0}}get stats(){return this.def.stats(this.stage)}get changeDue(){return this.stage===1&&this.health<=this.healthMax*this.stats.changeAt}update(t){if(this.vx=this.vz=0,this.held){this.heldT+=t,this.heldT>=C.elite.holdMax&&this.releaseHold();return}this.airborne||(this.stateT+=t),this.chillT=Math.max(0,this.chillT-t),this.state==="stunned"&&this.stateT>=this.stats.stunFor&&this.recover(),this.state==="stagger"&&this.stateT>=this.staggerFor&&this.setState("free"),this.state==="move"?this.attack(t):this.state==="free"&&this.think(t),this.travel(t)}think(t){let{mage:e,rng:n}=this.ctx,i=this.stats;if(this.changeDue)return this.begin(i.changeMove);if(!e.alive)return;let s=this.yawTo(e),o=this.distanceTo(e),a=this.chillT>0?C.elite.chilled:1;this.turnTo(s,i.turn,t),this.rest-=t*a,this.nextT+=t,this.rest<=0&&(!this.next||this.nextT>i.chaseFor)&&(this.next=this.choose(o),this.nextT=0);let c=this.next?this.next.far*.8:i.keep;if(o>c){let l=o>i.runFrom?i.run:i.walk;this.vx=Math.sin(s)*l,this.vz=Math.cos(s)*l}else this.next?this.use(this.next):(n()<t*.5&&(this.side*=-1),this.vx=Math.cos(s)*i.strafe*this.side,this.vz=-Math.sin(s)*i.strafe*this.side);this.vx*=a,this.vz*=a}chill(t){this.chillT=Math.max(this.chillT,t)}use(t){this.next=null,this.last=t,this.usedAt.set(t.use,this.ctx.loop.time),this.follow=t.then&&this.ctx.rng()<t.thenChance?[...t.then]:null,this.begin(t.use)}choose(t){let{pattern:e}=this.stats,n=e.filter(o=>this.ready(o)),i=n.filter(o=>t>=o.near&&t<=o.far);i.length||(i=n.filter(o=>t>=o.near)),i.length||(i=e.filter(o=>!o.every));let s=this.ctx.rng()*i.reduce((o,a)=>o+this.weigh(a),0);for(let o of i)if(s-=this.weigh(o),s<=0)return o;return i[0]}ready(t){return t.every&&this.ctx.loop.time-(this.usedAt.get(t.use)??-1/0)<t.every?!1:!t.soldiers||this.ctx.crowd.waiting>=t.soldiers}weigh(t){let{weight:e}=t;return t===this.last&&(e*=C.elite.repeat),this.ctx.mage.state==="ward"&&C.moves[t.use].tell==="red"&&(e*=C.elite.againstWard),e}begin(t){this.landing=null,super.begin(t)}markAt(){let{move:t}=this;if(!t.leap)return;let{mage:e}=this.ctx,n=e.x+e.vx*t.lead,i=e.z+e.vz*t.lead;this.yaw=Math.atan2(n-this.x,i-this.z);let s=Math.min(t.leap,Math.max(0,Math.hypot(n-this.x,i-this.z)-t.shape.ahead)),o={x:this.x+Math.sin(this.yaw)*s,z:this.z+Math.cos(this.yaw)*s,yaw:this.yaw,radius:this.radius};return this.ctx.keepInside(o),this.landing=o,this.from={x:this.x,z:this.z},{x:o.x,z:o.z,yaw:o.yaw}}attack(t){let{move:e}=this;this.steer(e,t),this.advanceMove(t),this.state==="free"&&this.afterMove()}steer(t,e){let{mage:n}=this.ctx,i=this.stats;if(this.phase==="windup"){if(this.landing)return this.leapOn(t,e);t.windup-this.phaseT>i.aimLock?this.turnTo(this.yawTo(n),i.turn,e):t.lunge&&this.distanceTo(n)>this.radius+n.radius+.5&&this.goAhead(t.lunge/i.aimLock)}else this.phase==="active"&&t.dash&&!this.landedOn(n)&&this.goAhead(t.dash/t.active)}landedOn(t){return this.done.has(t)&&t.state==="stagger"}goAhead(t){this.vx=Math.sin(this.yaw)*t,this.vz=Math.cos(this.yaw)*t}leapOn(t,e){let n=Math.min(1,Math.max(0,(this.phaseT+e-t.crouch)/(t.windup-t.crouch)));this.x=this.from.x+(this.landing.x-this.from.x)*n,this.z=this.from.z+(this.landing.z-this.from.z)*n,this.kx=this.kz=0}afterMove(){let{mage:t,rng:e}=this.ctx,n=this.follow?.shift();if(n&&t.alive)return this.begin(n);let[i,s]=this.stats.rest;this.follow=null,this.rest=i+(s-i)*e()}perform(t){let{crowd:e,events:n}=this.ctx;if(t.does==="rally"){let i=e.rally(this.stats.rallyCount);n.emit("rally",{actor:this,count:i})}else t.does==="change"&&(this.stage=2,this.shield=!1,this.guardMax=this.stats.guard,this.guard=this.guardMax,this.last=null,n.emit("change",{actor:this,stage:this.stage}))}receive(t){if(!this.alive||this.held)return;let{events:e,mage:n}=this.ctx,i=this.state==="stunned",{move:s}=t,o=this.airborne?C.elite.airDamage:this.stats.guardedDamage,a=t.damage*(i?1:o);if(this.health-=a,n.gainStorm(t.strength==="light"?C.mage.storm.perHit:C.mage.storm.perHeavy),(i||this.state==="stagger")&&this.toss(s),i&&!this.airborne&&this.shove(t.dirX,t.dirZ,t.move.push*.25),e.emit("hit",{...t,damage:a,guarded:!i,killed:this.health<=0}),this.health<=0)return this.die(t.source);i||this.loseGuard(t.move.guard)}toss(t){let{events:e}=this.ctx;if(this.airborne){if(this.spiked)return;if(this.juggles++,t.lift<0){this.spiked=!0,this.hangT=0,this.vy=t.lift;return}let n=Math.max(0,1-this.juggles/C.elite.juggles);if(!n)return;this.vy=Math.min(t.lift,C.elite.juggleLift)*n,this.hangT=(t.hold||.12)*n;return}!t.launch&&t.lift<C.elite.launchFrom||(this.move&&this.endMove(!0),this.juggles=0,this.kx=this.kz=0,this.leave(C.elite.launch),e.emit("launch",{target:this,x:this.x,y:this.y+1,z:this.z}))}land(t){this.spiked=!1,this.state==="stagger"&&(this.staggerFor=this.stateT+C.elite.downFor),this.ctx.events.emit("land",{actor:this,hard:t>12,x:this.x,y:this.y,z:this.z})}parried(){this.move&&this.endMove(!0),this.follow=null,this.staggerFor=C.elite.parriedFor,this.setState("stagger"),this.loseGuard(this.stats.parried)}bump({x:t,y:e,z:n,dirX:i,dirZ:s}){if(!this.alive||this.state==="stunned")return;let o=this.stats.bumped;this.ctx.events.emit("bump",{actor:this,x:t,y:e,z:n,dirX:i,dirZ:s,guard:o}),this.loseGuard(o)}loseGuard(t){this.state==="stunned"||!this.alive||(this.guard=Math.max(0,this.guard-t),!(this.guard>0)&&(this.move&&this.endMove(!0),this.follow=this.next=null,this.setState("stunned"),this.ctx.mage.gainStorm(C.mage.storm.guardBreak),this.ctx.events.emit("guardBreak",{actor:this})))}recover(){this.guard=this.guardMax,this.rest=this.stats.afterStun,this.setState("free"),this.ctx.events.emit("guardBack",{actor:this})}get canFinish(){return this.alive&&this.state==="stunned"&&!this.held&&!this.airborne}holdForFinish(){return this.canFinish?(this.held=!0,this.heldT=0,this.kx=this.kz=0,!0):!1}releaseHold(){this.held=!1}finish(t){this.held&&(this.held=!1,this.receive(t),this.alive&&(this.recover(),this.shove(t.dirX,t.dirZ,t.move.push*.5)))}};var cu={id:"captain",stats:(r=1)=>r===2?{...C.captain,...C.captain.second}:C.captain,look:"captain"};var lc=class{constructor(t){this.ctx=t,this.turns=new Set,this.wait=C.director.firstWait}get duel(){let{mage:t,elites:e}=this.ctx;return e.some(n=>n.alive&&(t.locked===n||t.distanceTo(n)<C.director.duelDistance))}get rally(){return this.ctx.crowd.called>0}get limit(){let{attackers:t,duelAttackers:e,rallyAttackers:n}=C.director;return this.rally?n:this.duel?e:t}release(t){this.turns.delete(t)}update(t){let{mage:e,crowd:n,rng:i}=this.ctx;if(this.wait-=t,this.wait>0||!e.alive||this.turns.size>=this.limit)return;let[s,o]=this.rally?C.director.rallyGap:C.director.gap;this.wait=s+(o-s)*i();let a=n.nextAttacker(this.turns);a<0||(this.turns.add(a),n.sendIn(a))}};var lu={fadeTo:{value:new I},fadeWidth:{value:.9}},Up=new WeakSet,R1=`uniform vec3 fadeTo;uniform float fadeWidth;
`,C1=`{
  vec3 fp = cameraPosition + transpose(mat3(viewMatrix)) * (-vViewPosition);
  vec3 line = fadeTo - cameraPosition;
  float along = dot(fp - cameraPosition, line) / dot(line, line);
  float off = length(fp - cameraPosition - line * clamp(along, 0., 1.));
  float solid = max(smoothstep(fadeWidth * .55, fadeWidth, off), smoothstep(.84, .92, along));
  solid = min(solid, smoothstep(.7, 1.8, length(vViewPosition)));
  float grain = fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(.06711056, .00583715))));
  if (solid < .98 && grain > .12 + .88 * solid) discard;
}
`;function hu(r){r.traverse(t=>{for(let e of[t.material].flat()){if(!e?.isMeshStandardMaterial||Up.has(e))continue;Up.add(e);let n=e.onBeforeCompile,i=e.customProgramCacheKey();e.onBeforeCompile=function(o,a){n.call(this,o,a),Object.assign(o.uniforms,lu),o.fragmentShader=R1+o.fragmentShader.replace("#include <map_fragment>",`${C1}#include <map_fragment>`)},e.customProgramCacheKey=()=>`${i}+fade`,e.needsUpdate=!0}})}function Np(r,t,e,n){lu.fadeTo.value.set(r,t,e),lu.fadeWidth.value=n}var uu=matchMedia("(prefers-reduced-motion: reduce)").matches?.3:1,hc=class{constructor(t){this.ctx=t,this.focus=new I,this.point=new I,this.push=new I,this.reset(Math.PI)}reset(t){this.yaw=t,this.pitch=C.camera.pitch,this.shake=0,this.zoom=0,this.back=0,this.lift=0,this.leanX=this.leanZ=0,this.push.set(0,0,0),this.fresh=!0}kick(t,e=0,n=0){let i=t*C.camera.shake*uu;this.shake=Math.min(1,this.shake+i*(e||n?.6:1)),this.push.x+=e*i*C.feel.push,this.push.z+=n*i*C.feel.push,this.push.clampLength(0,.7)}zoomIn(){this.zoom=C.feel.zoom*uu}step(){let{mage:t}=this.ctx;t.locked&&t.distanceTo(t.locked)>C.camera.lockRange*1.25&&t.lockOn(null)}update(t,e){let{input:n,mage:i,engine:s}=this.ctx,o=C.camera,a=n.takeLook();this.yaw+=a.x,this.pitch=yt(this.pitch+a.y,o.minPitch,o.maxPitch);let c=Ut(i.old.x,i.x,t),l=Ut(i.old.y,i.y,t)+o.height,h=Ut(i.old.z,i.z,t),f=innerWidth>innerHeight?o.side:0,d=0,u=0,m=0,v=0;if(i.locked){let E=i.locked,R=Ut(E.old.x,E.x,t)-c,w=Ut(E.old.z,E.z,t)-h,M=Math.hypot(R,w)||1,L=Math.min(3,M*o.lockLean)/M;m=R*L,v=w*L,d=yt((M-3)*o.lockBack,0,Math.max(0,o.lockFar-o.distance));let F=yt((5-M)/3);u=F*o.lockLift;let O=ne(this.yaw,Math.atan2(R,w)+o.lockSide+F*o.lockNear),G=Math.sign(O)*Math.max(0,Math.abs(O)-o.lockLoose);this.yaw+=G*(1-Math.exp(-o.lockTurn*e))}let g=this.fresh?1:1-Math.exp(-o.follow*e);this.fresh=!1,this.back=en(this.back,d,4,e),this.lift=en(this.lift,u,4,e);let p=yt(this.pitch-this.lift,o.minPitch,o.maxPitch);this.leanX=en(this.leanX,m,5,e),this.leanZ=en(this.leanZ,v,5,e),this.focus.x+=(c-this.focus.x)*g,this.focus.y+=(l-this.focus.y)*g,this.focus.z+=(h-this.focus.z)*g;let y=s.camera,_=(o.distance+this.back)*(1-this.zoom),x=Math.cos(p)*_,P=this.focus.x+this.leanX+this.push.x,T=this.focus.z+this.leanZ+this.push.z;if(y.position.set(P-Math.sin(this.yaw)*x-Math.cos(this.yaw)*f,this.focus.y-Math.sin(p)*_,T-Math.cos(this.yaw)*x+Math.sin(this.yaw)*f),y.position.y=Math.max(y.position.y,this.ctx.ground(y.position.x,y.position.z)+.35),y.lookAt(P-Math.cos(this.yaw)*f,this.focus.y,T+Math.sin(this.yaw)*f),y.fov!==o.fov&&(y.fov=o.fov,y.updateProjectionMatrix()),i.finishing?this.zoom=en(this.zoom,o.finishZoom*uu,8,e):this.zoom=en(this.zoom,0,6,e),this.push.multiplyScalar(Math.exp(-11*e)),this.shake=en(this.shake,0,7,e),this.shake>.002){let E=performance.now()*.001,R=this.shake*.3;y.position.x+=Math.sin(E*61)*R,y.position.y+=Math.sin(E*73+1)*R,y.rotateZ(Math.sin(E*57+2)*R*.08)}y.updateMatrixWorld(),Np(c,l-o.height+1.1,h,o.fade)}pickTarget(t){let{elites:e,mage:n,engine:i}=this.ctx,s=null,o=1/0;for(let a of e){if(!a.alive||n.distanceTo(a)>C.camera.lockRange)continue;let c=Math.abs(ne(this.yaw,n.yawTo(a)));if(t){if(this.point.set(a.x,a.y+a.height*.55,a.z).project(i.camera),this.point.z>1)continue;let l=(this.point.x*.5+.5)*innerWidth,h=(.5-this.point.y*.5)*innerHeight;if(c=Math.hypot(l-t.x,h-t.y),c>Math.max(70,innerHeight*.16))continue}c<o&&(o=c,s=a)}return s}};var uc=1600,I1=.045,P1=.55,L1=`attribute vec3 along;
attribute vec3 look; // side, half width, strength
varying float u;
varying float k;
void main() {
  vec4 p = modelViewMatrix * vec4(position, 1.);
  vec3 d = (modelViewMatrix * vec4(along, 0.)).xyz;
  vec3 side = normalize(cross(d, p.xyz) + vec3(1e-5));
  p.xyz += side * look.x * look.y;
  u = look.x;
  k = look.z;
  gl_Position = projectionMatrix * p;
}`,D1=`varying float u;
varying float k;
void main() {
  float r = abs(u);
  float core = exp(-r * r * 90.);
  float glow = exp(-r * r * 7.) - .001;
  gl_FragColor = vec4((vec3(7., 8.5, 11.) * core + vec3(.35, .95, 3.4) * max(glow, 0.)) * k, 1.);
}`,fc=class{constructor(t){this.list=[];let e=new he,n=()=>new Ot(new Float32Array(uc*12),3).setUsage(Be);this.place=n(),this.along=n(),this.look=n(),e.setAttribute("position",this.place),e.setAttribute("along",this.along),e.setAttribute("look",this.look);let i=new Uint16Array(uc*6);for(let s=0;s<uc;s++)i.set([0,1,2,2,1,3].map(o=>o+s*4),s*6);e.setIndex(new Ot(i,1)),this.mesh=new Dt(e,new ue({vertexShader:L1,fragmentShader:D1,transparent:!0,depthWrite:!1,blending:Ze,side:le})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=22,this.mesh.visible=!1,t.add(this.mesh)}add(t,e,{life:n=.3,width:i=.42,delay:s=0,wild:o=.45,forks:a=.3}={}){this.list.push({a:{...t},b:{...e},life:n,width:i,wild:o,forks:a,t:-s,next:0,path:[]})}clear(){this.list=[],this.mesh.visible=!1}update(t){if(!this.list.length){this.mesh.visible=!1;return}this.n=0;for(let e of this.list){if(e.t+=t,e.t<0||e.t>=e.life)continue;(e.t>=e.next||!e.path.length)&&(e.next=e.t+I1,e.path=this.shape(e));let n=(1-e.t/e.life)**.7;for(let[i,s,o,a]of e.path)this.ribbon(i,s,o,a*n)}this.list=this.list.filter(e=>e.t<e.life),this.mesh.visible=this.n>0,this.mesh.geometry.setDrawRange(0,this.n*6),this.place.needsUpdate=this.along.needsUpdate=this.look.needsUpdate=!0}shape({a:t,b:e,width:n,wild:i,forks:s}){let o=[],a=Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z),c=Math.max(2,Math.ceil(a/Math.max(P1,n*2))),l=t;for(let h=1;h<=c;h++){let f=h/c,d=h===c?0:i*(.4+.6*Math.sin(f*Math.PI)),u=kp(t.x+(e.x-t.x)*f,t.y+(e.y-t.y)*f,t.z+(e.z-t.z)*f,d);o.push([l,u,n,1]),Math.random()<s&&this.fork(o,u,(e.x-t.x)/a,(e.z-t.z)/a,n),l=u}return o}fork(t,e,n,i,s){let o=e,a=(Math.random()-.5)*3,c=n*Math.cos(a)-i*Math.sin(a),l=n*Math.sin(a)+i*Math.cos(a);for(let h=1;h<=3;h++){let f=kp(e.x+c*h*.5,e.y+h*(Math.random()-.6)*.5,e.z+l*h*.5,.2);t.push([o,f,s*.5,.75-h*.18]),o=f}}ribbon(t,e,n,i){if(this.n>=uc)return;let s=this.n++*4;for(let o=0;o<4;o++){let a=o<2?t:e;this.place.setXYZ(s+o,a.x,a.y,a.z),this.along.setXYZ(s+o,e.x-t.x,e.y-t.y,e.z-t.z),this.look.setXYZ(s+o,o%2?1:-1,n,i)}}};function kp(r,t,e,n){return{x:r+(Math.random()-.5)*2*n,y:Math.max(.05,t+(Math.random()-.5)*2*n),z:e+(Math.random()-.5)*2*n}}var Fp=260,Op=200,zp=420,U1=.09,N1=.35,dc=class{constructor(t){this.spikes=[],this.pieces=[],this.at=new I,this.turn=new $e,this.angles=new rn,this.size=new I,this.matrix=new Rt;let e=new _a(.5,1,5).translate(0,.42,0).toNonIndexed();e.computeVertexNormals();let n=new wa(.5,0),i=this.material(1);this.spikeMesh=this.many(t,e,i,Fp),this.pieceMesh=this.many(t,n,i,zp),this.blockMesh=this.many(t,e,this.material(.62),Op*3)}material(t){let e=An(new tn({color:5811957,roughness:.18,metalness:0,emissive:new xt(.03,.2,.52),transparent:t<1,opacity:t,flatShading:!0}),{key:`arena-ice-${t}`});return t<1&&(e.depthWrite=!1),e}many(t,e,n,i){let s=new Oi(e,n,i);return s.instanceMatrix.setUsage(Be),s.frustumCulled=!1,s.count=0,t.add(s),s}spike(t,e,n,i,s,o){this.spikes.length>=Fp&&this.spikes.shift(),this.spikes.push({x:t,y:e,z:n,size:i,t:-s,life:o,tilt:(Math.random()-.5)*.9,lean:(Math.random()-.5)*.9,yaw:Math.random()*6.3,thin:.3+Math.random()*.2})}shatter(t,e,n,i,s,o){for(let a=0;a<o;a++){this.pieces.length>=zp&&this.pieces.shift();let c=Math.random()*6.3,l=1.5+Math.random()*4;this.pieces.push({x:t+Math.sin(c)*.25,y:e+.2+Math.random()*1.6,z:n+Math.cos(c)*.25,vx:Math.sin(c)*l+i*.5,vy:1.5+Math.random()*5,vz:Math.cos(c)*l+s*.5,size:.12+Math.random()**2*.4,turn:Math.random()*6.3,spin:(Math.random()-.5)*20,t:0,life:.9+Math.random()*.6})}}clear(){this.spikes=[],this.pieces=[]}update(t,e,n,i){let s=0;for(let o of this.spikes){if(o.t+=t,o.t<=0||o.t>=o.life)continue;let a=Math.min(1,o.t/U1,(o.life-o.t)/N1);this.put(this.spikeMesh,s++,o.x,o.y-.1,o.z,o.tilt,o.yaw,o.lean,o.size*o.thin,o.size*a,o.size*o.thin)}this.spikes=this.spikes.filter(o=>o.t<o.life),this.finish(this.spikeMesh,s),s=0;for(let o of this.pieces){o.t+=t,o.vy-=16*t,o.x+=o.vx*t,o.y+=o.vy*t,o.z+=o.vz*t,o.turn+=o.spin*t,o.y<.06&&o.vy<0&&(o.y=.06,o.vy*=-.3,o.vx*=.5,o.vz*=.5,o.spin*=.4);let a=o.size*Math.min(1,Math.max(0,o.life-o.t)/.3);this.put(this.pieceMesh,s++,o.x,o.y,o.z,o.turn,o.turn*.7,0,a,a*1.7,a*.8)}this.pieces=this.pieces.filter(o=>o.t<o.life),this.finish(this.pieceMesh,s),s=0;for(let[o,a]of n||[]){if(s>Op*3-3)break;let c=e.seed[o]*40,h=a.until-i<.6?Math.sin(i*70+c)*.03:0,[f,d,u]=[e.x[o]+h,e.y[o],e.z[o]];this.put(this.blockMesh,s++,f,d-.12,u,.06,c,-.05,1.05,2.35,1.05),this.put(this.blockMesh,s++,f+Math.sin(c)*.3,d-.12,u+Math.cos(c)*.3,.35*Math.cos(c),0,-.35*Math.sin(c),.6,1.35,.6),this.put(this.blockMesh,s++,f-Math.sin(c+.8)*.3,d-.12,u-Math.cos(c+.8)*.3,-.45*Math.cos(c),0,.45*Math.sin(c),.5,1,.5)}this.finish(this.blockMesh,s)}put(t,e,n,i,s,o,a,c,l,h,f){this.turn.setFromEuler(this.angles.set(o,a,c)),this.matrix.compose(this.at.set(n,i,s),this.turn,this.size.set(l,h,f)),t.setMatrixAt(e,this.matrix)}finish(t,e){t.count=e,e&&(t.instanceMatrix.needsUpdate=!0)}};var Hp=`varying vec2 p;
void main() {
  p = position.xz;
  vec4 q = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  q.z -= .003 * q.w;
  gl_Position = q;
}`,k1=`varying vec2 p;
uniform float time, power;
void main() {
  float r = length(p);
  if (r > 1.) discard;
  float a = atan(p.y, p.x);
  float turn = a * 3. + 9. * log(r + .06) + time * 9.;
  float arms = pow(.5 + .5 * sin(turn), 3.) + .5 * pow(.5 + .5 * sin(turn * 2. + 1.3), 6.);
  float rim = smoothstep(.93, .97, r) * smoothstep(1., .98, r);
  float body = smoothstep(1., .5, r) * (.25 + .75 * smoothstep(.0, .35, r));
  vec3 c = mix(vec3(2.6, .7, 4.6), vec3(.55, .16, 1.9), r);
  gl_FragColor = vec4(c * (arms * body * .8 + rim * .9) * power, 1.);
}`,F1=`varying vec3 n;
varying vec3 v;
void main() {
  vec4 p = modelViewMatrix * vec4(position, 1.);
  n = normalize(normalMatrix * normal);
  v = normalize(-p.xyz);
  gl_Position = projectionMatrix * p;
}`,O1=`varying vec3 n;
varying vec3 v;
uniform float power;
void main() {
  float f = clamp(dot(n, v), 0., 1.);
  float edge = pow(f, 1.4) * pow(1. - f, 1.2) * 4.;
  gl_FragColor = vec4(vec3(2.2, .6, 4.4) * edge * power, 1.);
}`,z1=`varying vec3 q;
varying vec3 n;
void main() {
  q = position;
  n = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
}`,B1=`varying vec3 q;
varying vec3 n;
void main() {
  float crack = abs(sin(q.x * 5.1 + sin(q.y * 4.3) * 1.7) + sin(q.y * 4.7 + sin(q.z * 5.) * 1.6) + sin(q.z * 4.9 + q.x * 2.));
  float hot = smoothstep(.3, .0, crack);
  float under = smoothstep(.3, -1., n.y);
  gl_FragColor = vec4(vec3(.06, .035, .025) + vec3(8., 1.9, .2) * (hot + under * .3), 1.);
}`,H1=`varying vec2 p;
uniform float heat, dark;
void main() {
  float r = length(p);
  float a = atan(p.y, p.x);
  float edge = .72 + .1 * sin(a * 5. + 1.) + .08 * sin(a * 11.) + .05 * sin(a * 23. + 2.);
  float burnt = smoothstep(edge, edge * .45, r);
  float lines = smoothstep(.16, .0, abs(sin(a * 7. + sin(r * 9.) * 1.1))) * smoothstep(edge, .1, r);
  vec3 glow = vec3(7., 1.7, .2) * (lines + smoothstep(.45, .0, r) * .5) * heat;
  gl_FragColor = vec4(glow * burnt, burnt * dark);
}`,pc=(r,t,e,n)=>new ue({vertexShader:r,fragmentShader:t,uniforms:e,...n}),Bp={transparent:!0,depthWrite:!1,blending:Ze,side:le},mc=class{constructor(t){this.group=new Qe,this.group.visible=!1,this.disc=new Dt(new pn(2,2).rotateX(-Math.PI/2),pc(Hp,k1,{time:{value:0},power:{value:1}},Bp)),this.belt=new Dt(this.disc.geometry,this.disc.material.clone()),this.core=new Dt(new vi(1,24,16),new Oe({color:0})),this.halo=new Dt(this.core.geometry,pc(F1,O1,{power:{value:1}},{...Bp,side:_n})),this.belt.rotation.set(.42,0,.2);for(let e of[this.disc,this.belt,this.core,this.halo])e.frustumCulled=!1,e.renderOrder=14,this.group.add(e);this.belt.renderOrder=16,t.add(this.group)}open(t,e){this.at=t,this.radius=e,this.t=0,this.group.visible=!0}close(){this.group.visible=!1,this.at=null}update(t){if(!this.at)return;if(!this.at.open)return this.close();this.t+=t;let e=Math.min(1,this.t/.18),n=Math.max(1.5,this.at.y),i=1+.06*Math.sin(this.t*26);this.group.position.set(this.at.x,0,this.at.z),this.disc.position.y=.07,this.disc.scale.setScalar(this.radius*e),this.belt.position.y=this.core.position.y=this.halo.position.y=n,this.belt.scale.setScalar(2.1*e*i),this.core.scale.setScalar(.62*e*i),this.halo.scale.setScalar(1.25*e*i),this.disc.material.uniforms.time.value=this.belt.material.uniforms.time.value=this.t,this.disc.material.uniforms.power.value=.55*e,this.belt.material.uniforms.power.value=1.5*e}},gc=class{constructor(t){let e=new ba(1.25,3),n=e.attributes.position;for(let i=0;i<n.count;i++){let[s,o,a]=[n.getX(i),n.getY(i),n.getZ(i)],c=1+.16*Math.sin(s*3.1+o*2)+.12*Math.sin(a*4.3-s)+.07*Math.sin(o*7);n.setXYZ(i,s*c,o*c,a*c)}e.computeVertexNormals(),this.mesh=new Dt(e,pc(z1,B1,{})),this.mesh.visible=!1,this.mesh.frustumCulled=!1,this.scar=new Dt(new pn(2,2).rotateX(-Math.PI/2),pc(Hp,H1,{heat:{value:0},dark:{value:0}},{transparent:!0,depthWrite:!1,blending:$r,blendSrc:jr,blendDst:hs})),this.scar.visible=!1,this.scar.frustumCulled=!1,this.scar.renderOrder=3,t.add(this.mesh,this.scar),this.fall=null,this.scarT=99}drop(t,e,n,i){this.fall={from:t,to:e,time:n,t:0},this.mesh.scale.setScalar(i),this.mesh.visible=!0}land(t,e,n){this.fall=null,this.mesh.visible=!1,this.scar.position.set(t,.03,e),this.scar.scale.setScalar(n),this.scarT=0}clear(){this.fall=null,this.mesh.visible=this.scar.visible=!1,this.scarT=99}update(t){if(this.fall){let{from:e,to:n,time:i}=this.fall;this.fall.t+=t;let s=Math.min(1,this.fall.t/i)**1.25;this.mesh.position.set(e.x+(n.x-e.x)*s,e.y+(n.y-e.y)*s,e.z+(n.z-e.z)*s),this.mesh.rotation.set(this.fall.t*5,this.fall.t*3,0)}this.scarT+=t,this.scar.visible=this.scarT<7,this.scar.material.uniforms.heat.value=Math.max(0,1-this.scarT/3)**2,this.scar.material.uniforms.dark.value=.8*Math.min(1,(7-this.scarT)/2)}};var vc=0,fu=1,uo=2,gs=3,du=4,Rn=5,pu=6,Vp=Me?.5:1,Gp=.028,V1={side:9,up:24,back:-7},ye={storm:[.9,2,5.2],ice:[1.6,3.4,5],void:[2.8,.8,5],fire:[6,2.3,.5]},xc=class{constructor(t){let{ctx:e}=t,{scene:n}=e.engine;this.feel=t,this.ctx=e,this.bolts=new fc(n),this.ice=new dc(n),this.hole=new mc(n),this.rock=new gc(n),this.at=new I,this.tip=new I,this.colour=new I,this.dark=0,this.day=null,this.later=[]}cast(t){this.staff(this.tip),this.flash(this.tip,ye[C.spells[t.spell.id].look],9,.3),this[t.spell.id](t)}spell(t){({shatter:this.shatter,burst:this.burstWell,land:this.land,rise:this.rise,bolt:this.bolt,end:this.end})[t.stage]?.call(this,t)}chain({points:t,missed:e}){let{feel:n}=this,[,i]=t,s=[this.tip,...t.slice(1)];for(let o=1;o<s.length;o++)this.bolts.add(s[o-1],s[o],{delay:(o-1)*Gp,life:.34,width:o===1?.6:.42}),this.wait((o-1)*Gp,()=>{this.burst(gs,s[o].x,s[o].y,s[o].z,7,8,.4,.022,.006,ye.storm,{up:2}),this.burst(Rn,s[o].x,s[o].y,s[o].z,2,.5,.22,1.1,.4,ye.storm)});e||this.bolts.add({x:i.x+1.5,y:17,z:i.z-1},{...i,y:.1},{life:.26,width:.6,wild:.9}),this.flash(i,ye.storm,13,.32,1.5),n.sound("cast","bolt"),n.noise(5200,700,.22,.55,i,"bandpass"),n.tone(95,34,.35,.5,i)}frost({x:t,z:e,yaw:n,air:i,shape:s,time:o}){let{feel:a}=this,c=s.radius||s.reach,l=s.angle||Math.PI*2,h=8;for(let f=1;f<=h;f++){let d=f/h*c*.97,u=Math.round(Math.max(2,d*l/1.5)*(Me?.7:1));for(let m=0;m<u;m++){let v=n+((m+.2+Math.random()*.6)/u-.5)*l,g=f/h*o,p=t+Math.sin(v)*d,y=e+Math.cos(v)*d;this.ice.spike(p,this.ctx.ground(p,y),y,.55+Math.random()*.7+f/h*.35,g,1.1+Math.random()*.5),!(m%2)&&this.wait(g,()=>{this.emit(pu,p,.4,y,Math.sin(v)*3,.6,Math.cos(v)*3,.9,.5,1.7,[.35,.5,.62]),this.emit(Rn,p,.5+Math.random(),y,Math.sin(v)*4,1,Math.cos(v)*4,.45,.22,.05,ye.ice)})}}i&&this.bolts.add(this.tip,{x:t,y:.1,z:e},{life:.2,width:.7,wild:.15,forks:0}),this.flash({x:t+Math.sin(n)*(i?0:3),y:1,z:e+Math.cos(n)*(i?0:3)},ye.ice,12,.5),this.ctx.camera.kick(.25,Math.sin(n),Math.cos(n)),a.noise(1200,7e3,.4,.5,null,"highpass");for(let[f,d]of[1900,2500,3300].entries())a.tone(d,d*.8,.5-f*.1,.07);a.tone(180,60,.3,.45)}well({at:t,radius:e}){let{feel:n}=this;this.hole.open(t,e),this.bolts.add(this.tip,{x:t.x,y:Math.max(1.5,t.y),z:t.z},{life:.22,width:.35,wild:.2,forks:0}),this.flash(t,ye.void,12,.6,1.5),n.tone(62,128,1.5,.75,t),n.noise(160,900,1.4,.5,t,"bandpass")}meteor({at:t,radius:e,time:n,yaw:i}){let{feel:s}=this,{side:o,up:a,back:c}=V1,l=Math.sin(i),h=Math.cos(i),f={x:t.x+h*o-l*c,y:a,z:t.z-l*o-h*c};this.rock.drop(f,{x:t.x,y:.4,z:t.z},n,e/C.spells.meteor.area.radius),s.shape({type:"circle",radius:e},{x:t.x,y:.06,z:t.z,yaw:0},[.35,.9,2.4],n,{grow:!0}),s.sound("cast","fire"),s.tone(900,110,n,.3,t),s.noise(300,2200,n,.7,t,"lowpass")}shatter({x:t,y:e,z:n,dirX:i,dirZ:s}){let{feel:o}=this;this.ice.shatter(t,e,n,i,s,Me?6:11),this.burst(Rn,t,e+1,n,5,5,.3,.3,.06,ye.ice),this.burst(gs,t,e+1,n,8,7,.5,.02,.006,ye.ice,{up:2}),this.burst(pu,t,e+.8,n,2,1.5,.8,.6,1.8,[.35,.5,.62]),this.ctx.camera.kick(C.feel.spellKick.shatter);let a=1700+Math.random()*1500;o.tone(a,a*.7,.25,.09,{x:t,y:e,z:n}),o.noise(6e3,1800,.14,.28,{x:t,y:e,z:n},"highpass")}burstWell({x:t,y:e,z:n,radius:i}){let{feel:s}=this,o=Math.max(1.2,e);this.hole.close(),s.shape({type:"circle",radius:i*1.35},{x:t,y:.08,z:n,yaw:0},[2.6,.8,5],.4),this.burst(Rn,t,o,n,46,15,.55,.5,.06,ye.void,{drag:1.6}),this.burst(gs,t,o,n,40,17,.6,.03,.01,[3.4,1.4,6],{up:3}),this.burst(uo,t,.3,n,16,9,1.3,.8,3,[.13,.1,.14],{flat:.15,drag:1.8}),this.emit(Rn,t,o,n,0,0,0,.3,4.6,6.5,[3,1.2,6]),this.flash({x:t,y:o,z:n},ye.void,17,.5,2.2),this.ctx.camera.kick(C.feel.spellKick.burst),s.sound("boom",{x:t,y:1,z:n},.55),s.tone(240,38,.6,.8,{x:t,y:1,z:n})}land({x:t,z:e,radius:n,inWell:i}){let{feel:s}=this,o=n/C.spells.meteor.area.radius;this.rock.land(t,e,n*1.05),i&&this.hole.close(),s.shape({type:"circle",radius:n*1.5},{x:t,y:.09,z:e,yaw:0},i?[6,1.5,5]:[7,2.6,.6],.5),this.burst(vc,t,.6,e,34*o,11*o,.75,1,3.2*o,[1,1,1],{up:5,flat:.5,drag:1.9}),this.burst(vc,t,.4,e,10,3,1,1.6,3.6*o,[1,1,1],{up:9,drag:1.4}),this.burst(fu,t,1.5,e,14,6,2,1.6,4.4,[.09,.08,.075],{up:4,drag:1.3}),this.burst(uo,t,.3,e,26,15*o,1.5,1,3.8,[.15,.12,.09],{flat:.12,drag:1.9}),this.burst(gs,t,.6,e,80,21,1,.045,.012,[9,4,1.1],{up:7,drag:.7}),this.burst(du,t,.8,e,44,8,2.2,.04,.015,[7,2.4,.5],{up:6,drag:.8}),i&&this.burst(Rn,t,1.4,e,40,19,.6,.6,.08,ye.void,{drag:1.5}),this.flash({x:t,y:2,z:e},ye.fire,26,.9,2.6),this.ctx.camera.kick(C.feel.spellKick.land),s.vibrate("guardBreak"),s.sound("boom",{x:t,y:1,z:e},i?1.35:1.05),s.tone(70,24,1,.9,{x:t,y:1,z:e})}stormcall(){}rise({x:t,y:e,z:n,radius:i}){let{feel:s}=this;this.column(t,n,5,2.2,.5),s.shape({type:"circle",radius:i*1.1},{x:t,y:.08,z:n,yaw:0},[1,2.3,6],.5),this.burst(gs,t,e+1,n,70,20,.8,.035,.01,[3,5,11],{up:5}),this.burst(uo,t,.3,n,24,15,1.4,.9,3.4,[.11,.12,.16],{flat:.12,drag:1.9}),this.flash({x:t,y:2.5,z:n},ye.storm,24,.8,.9),this.ctx.camera.kick(C.feel.spellKick.rise),s.vibrate("guardBreak"),s.sound("thunder",{x:t,y:6,z:n},1),s.sound("boom",{x:t,y:1,z:n},.9)}bolt({x:t,z:e}){let{feel:n}=this;this.bolts.add({x:t+this.off(5),y:18,z:e+this.off(5)},{x:t,y:.1,z:e},{life:.28,width:.5,wild:.8,forks:.2}),this.burst(gs,t,.4,e,10,9,.45,.025,.008,ye.storm,{up:4}),this.emit(Rn,t,.5,e,0,0,0,.2,2.2,1.2,ye.storm),this.flash({x:t,y:1.5,z:e},ye.storm,8,.3,.5),this.ctx.camera.kick(C.feel.spellKick.bolt),n.noise(4200,500,.2,.4,{x:t,y:1,z:e}),n.tone(100+Math.random()*30,36,.25,.35,{x:t,y:1,z:e})}end({x:t,y:e,z:n,radius:i}){let{feel:s}=this;this.column(t,n,8,5,.7);for(let o=0;o<10;o++){let a=o/10*6.28+this.off(.3),c=i*(.45+Math.random()*.5),l={x:t+Math.sin(a)*c,y:.1,z:n+Math.cos(a)*c};this.bolts.add({x:t,y:e+1.4,z:n},l,{life:.5,width:.42,wild:.6,delay:Math.random()*.08,forks:.2})}for(let o of[.6,1,1.3])s.shape({type:"circle",radius:i*o},{x:t,y:.06+o*.03,z:n,yaw:0},[1,2.3,6],.45+o*.25);this.burst(gs,t,e+1,n,130,30,1.1,.045,.012,[3,6,13],{up:8,drag:.7}),this.burst(Rn,t,e+1,n,60,26,.7,.7,.1,ye.storm,{flat:.4,drag:1.3}),this.burst(uo,t,.3,n,40,26,1.8,1.2,4.6,[.12,.12,.15],{flat:.1,drag:1.7}),this.flash({x:t,y:3,z:n},ye.storm,32,1.1,1),this.ctx.camera.kick(C.feel.spellKick.end),this.ctx.camera.zoomIn(),s.vibrate("guardBreak"),s.sound("thunder",{x:t,y:6,z:n},1.5),s.sound("boom",{x:t,y:1,z:n},1.5),s.tone(60,20,1.6,1,{x:t,y:1,z:n})}column(t,e,n,i,s){for(let o=0;o<n;o++)this.bolts.add({x:t+this.off(i*3),y:20,z:e+this.off(i*3)},{x:t+this.off(i),y:.1,z:e+this.off(i)},{life:s*(.6+.4*Math.random()),width:.62,wild:.8,delay:o*.03})}dim(t){let{mage:e,engine:n}=this.ctx,i=e.stormT>0?1:0;if(!i&&this.dark<.003){this.daylight();return}this.day||={sun:Nt.uSunI.value,amb:Nt.uAmb.value.clone(),sky:n.scene.environmentIntensity,hemi:n.hemi.intensity},this.dark+=(i-this.dark)*(1-Math.exp(-(i?7:3)*t));let s=1-.68*this.dark;Nt.uSunI.value=this.day.sun*s,Nt.uAmb.value.copy(this.day.amb).multiplyScalar(s),n.scene.environmentIntensity=this.day.sky*s,n.hemi.intensity=this.day.hemi*s,Nt.uStorm.value=this.dark}daylight(){if(this.dark=0,!this.day)return;let{engine:t}=this.ctx;Nt.uSunI.value=this.day.sun,Nt.uAmb.value.copy(this.day.amb),t.scene.environmentIntensity=this.day.sky,t.hemi.intensity=this.day.hemi,Nt.uStorm.value=0,this.day=null}aura(t){let{mage:e,bodies:n}=this.ctx;for(let i=this.times(26,t);i>0;i--){let s=Math.random()*6.3,o=.8+Math.random()*1.6;this.bolts.add({x:e.x,y:e.y+.8+Math.random(),z:e.z},{x:e.x+Math.sin(s)*o,y:e.y+Math.random()*2.4,z:e.z+Math.cos(s)*o},{life:.12,width:.24,wild:.3,forks:.15})}for(let i=this.times(60,t);i>0;i--){let s=Math.random()*6.3;this.emit(Rn,e.x+Math.sin(s)*1.1,e.y+Math.random()*.4,e.z+Math.cos(s)*1.1,Math.cos(s)*3,3.4,-Math.sin(s)*3,.5,.22,.05,ye.storm)}n.get(e)?.flash([.1,.24,.62],.2),Jn.burst(this.at.set(e.x,e.y+1.6,e.z),this.colour.set(.8,1.7,4.2),13,.1)}update(t){let{mage:e,crowd:n,loop:i}=this.ctx;this.later=this.later.filter(s=>(s.t-=t,s.t>0?!0:(s.fn(),!1))),this.bolts.update(t),this.ice.update(t,n,e.frozen,i.time),this.hole.update(t),this.rock.update(t),this.dim(t),!(t<=0)&&(e.stormT>0&&this.aura(t),e.casting&&this.gather(C.spells[e.casting.spell.id].look,t),this.hole.at&&this.suck(t),this.rock.fall&&this.burn(t))}gather(t,e){this.staff(this.tip);for(let n=this.times(110,e);n>0;n--){let i=Math.random()*6.3,s=(Math.random()-.4)*1.4,o=.7+Math.random()*.4;this.emit(Rn,this.tip.x+Math.sin(i)*o,this.tip.y+s,this.tip.z+Math.cos(i)*o,-Math.sin(i)*o*6,-s*6,-Math.cos(i)*o*6,.17,.2,.1,ye[t])}this.emit(Rn,this.tip.x,this.tip.y,this.tip.z,0,0,0,.09,.85,.4,ye[t])}suck(t){let{at:e,radius:n}=this.hole,i=Math.max(1.5,e.y);for(let s=this.times(150,t);s>0;s--){let o=Math.random()*6.3,a=n*(.35+Math.random()*.6),c=.42,l=Math.random()*2.4;this.emit(Rn,e.x+Math.sin(o)*a,l,e.z+Math.cos(o)*a,(-Math.sin(o)*1+Math.cos(o)*.45)*(a/c),(i-l)/c,(-Math.cos(o)*1-Math.sin(o)*.45)*(a/c),c,.2,.07,ye.void,.2)}for(let s=this.times(24,t);s>0;s--){let o=Math.random()*6.3,a=n*.8;this.emit(uo,e.x+Math.sin(o)*a,.2,e.z+Math.cos(o)*a,-Math.sin(o)*a*1.6,.8,-Math.cos(o)*a*1.6,.6,.4,1.1,[.12,.1,.13])}}burn(t){let e=this.rock.mesh.position,n=this.rock.mesh.scale.x;for(let i=this.times(150,t);i>0;i--)this.emit(vc,e.x+this.off(n),e.y+this.off(n)+.6,e.z+this.off(n),0,1.5,0,.4,1.3*n,.7,[1,1,1]);for(let i=this.times(50,t);i>0;i--)this.emit(fu,e.x+this.off(1),e.y+1.2,e.z+this.off(1),0,.5,0,1.3,.8,2.4,[.08,.07,.065]);for(let i=this.times(90,t);i>0;i--)this.emit(du,e.x+this.off(1.6),e.y+this.off(1.6),e.z+this.off(1.6),this.off(4),2,this.off(4),.9,.035,.012,[7,2.4,.5]);Jn.burst(e,this.colour.set(9,3.4,.7),16,.12)}times(t,e){let n=t*Vp*Math.min(e,.05);return Math.floor(n)+(Math.random()<n%1?1:0)}off(t){return(Math.random()-.5)*t}wait(t,e){t<=0?e():this.later.push({t,fn:e})}staff(t){let{mage:e,bodies:n}=this.ctx,i=n.get(e);return i?.staffTip?i.staffTip(t):i?.weaponTip?i.weaponTip(t):t.set(e.x,e.y+1.8,e.z),t}emit(t,e,n,i,s,o,a,c,l,h,f,d=1){this.ctx.particles.emit(t,e,n,i,s,o,a,c,l,h,...f,d)}burst(t,e,n,i,s,o,a,c,l,h,f){this.ctx.particles.burst(t,this.at.set(e,n,i),Math.ceil(s*Vp),o,a,c,l,h,f)}flash({x:t,y:e,z:n},i,s,o,a=1.2){Jn.burst(this.at.set(t,Math.max(.8,e),n),this.colour.set(...i).multiplyScalar(a),s,o)}clear(){this.later=[],this.daylight(),this.bolts.clear(),this.ice.clear(),this.hole.close(),this.rock.clear()}warmUp(){let t={x:0,y:1,z:6};this.bolts.add(t,{x:1,y:1,z:6},{life:.5}),this.ice.spike(0,0,6,.4,-.05,.5),this.ice.shatter(0,0,6,0,0,2),this.hole.open({...t,open:!0},2),this.rock.drop(t,t,9,.5),this.rock.scar.visible=!0,this.ice.blockMesh.count=1;for(let e of[vc,fu,du,pu])this.burst(e,0,1,6,1,1,.2,.1,.1,[1,1,1])}};var fo=2,gr=3,Ki=5,Cn=[.9,2,5.2],po=[5,3.2,1.6],yc=[1,4.4,1.7],mu=[.13,.11,.085],G1=new Set(["sweepLeft","whirl","spin"]),gu={white:[5,5,5],red:[6,.4,.2],mark:[2.6,.42,.06]},W1=`varying vec2 p;
void main() {
  p = position.xz;
  vec4 q = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  q.z -= .003 * q.w;
  gl_Position = q;
}`,q1=`varying vec2 p;
uniform float kind, size, width, fill, power, sweep;
uniform vec3 colour;
void main() {
  float a;
  if (kind > 1.5) { // line
    if (p.y < 0. || p.y > size || abs(p.x) > width * .5) discard;
    float edge = 1. - abs(p.x) / (width * .5);
    a = edge * edge * (.35 + .65 * p.y / size);
  } else {
    float r = length(p);
    if (r > size) discard;
    float off = atan(p.x, p.y);
    if (kind < .5 && abs(off) > width * .5) discard;
    float rim = smoothstep(size * .55, size, r);
    float trail = kind < .5 ? .25 + .75 * smoothstep(-width * .5, width * .5, off * sweep) : 1.;
    a = kind < .5 ? rim * trail : smoothstep(size - .16, size - .04, r) + (r < size * fill ? .3 : .08);
  }
  gl_FragColor = vec4(colour * a * power, 1.);
}`,_c=class{constructor(t){this.ctx=t,this.pool=[],this.at=new I,this.colour=new I,this.tells=[],this.blow={step:-1,count:0,kick:0},this.spells=new xc(this),this.healing=null;let{events:e}=t,n=i=>s=>{t.particles.back=.035,i(s),t.particles.back=0};e.on("hit",n(i=>this.hit(i))),e.on("swing",i=>this.swing(i)),e.on("telegraph",i=>this.telegraph(i)),e.on("parry",n(i=>this.special("parry",i.x,i.y,i.z,po))),e.on("block",n(i=>this.block(i))),e.on("dodge",i=>i.perfect&&this.sound("cast","dash")),e.on("guardBreak",n(({actor:i})=>this.special("guardBreak",i.x,i.y+1.4,i.z,po))),e.on("finish",n(i=>this.special("guardBreak",i.x,i.y,i.z,Cn))),e.on("blink",i=>this.blink(i)),e.on("cast",n(i=>this.spells.cast(i))),e.on("spell",n(i=>this.spells.spell(i))),e.on("jump",i=>this.jump(i)),e.on("land",n(i=>this.land(i))),e.on("launch",n(i=>this.launch(i))),e.on("mend",i=>this.mend(i)),e.on("heal",n(i=>this.heal(i))),e.on("style",i=>i.up&&this.style(i)),e.on("kill",({actor:i})=>i.kind!=="soldier"&&this.sound("boom",{x:i.x,y:1,z:i.z},.7)),e.on("rally",({actor:i})=>this.shout(i,150,95)),e.on("change",({actor:i})=>this.change(i)),e.on("bump",i=>this.bump(i)),e.on("restart",()=>this.clear())}hit(t){let{strength:e}=t,{feel:n}=C,i=t.target.kind==="mage",s=i?"hurt":e,o=ye[t.move?.look]||Cn;if(this.sparks(t,i?po:o,e==="light"?7:12),i){this.ctx.loop.pause(n.pause.hurt),this.ctx.camera.kick(n.kick.hurt,t.dirX,t.dirZ),this.ctx.engine.grade.hurt=1,this.ctx.bodies.get(t.target)?.flash([.9,.06,.03],n.flash),this.sound("hurt"),this.vibrate("hurt");return}if(t.source.kind!=="mage")return;let{blow:a}=this;a.step!==this.ctx.loop.steps&&Object.assign(a,{step:this.ctx.loop.steps,count:0,kick:0}),a.count++;let c=t.move.pause??(t.move.again?n.againPause:n.pause[s]);c>0&&this.ctx.loop.pause(c+Math.min(n.pauseMore,(a.count-1)*n.pauseEach));let l=n.kick[s]*(t.soldier?n.soldierKick:1);if(l>a.kick&&this.ctx.camera.kick(l-a.kick,t.dirX,t.dirZ),a.kick=Math.max(a.kick,l),a.count===1){let h=e!=="light";this.sound("hit",h?.8:.5),this.tone(h?150:230,h?48:90,h?.2:.11,h?.55:.32,null,C.feel.pitch)}t.soldier?a.count<=12&&this.ctx.particles.emit(Ki,t.x-t.dirX*.3,t.y+.15,t.z-t.dirZ*.3,0,0,0,n.flash+.035,e==="light"?.75:1.05,.3,...t.move?.look?o:[1.5,2.3,4.6],1):this.ctx.bodies.get(t.target)?.flash(t.guarded?[.12,.16,.26]:[.5,.6,.9],n.flash)}bump(t){this.sparks(t,po,9),this.ctx.camera.kick(C.feel.kick.light,t.dirX,t.dirZ),this.tone(120,45,.18,.6,t,C.feel.pitch)}shout(t,e,n){let i={x:t.x,y:t.y+.07,z:t.z,yaw:0};this.shape({type:"circle",radius:6},i,[2.2,1,.35],.5),this.tone(e,n,.6,.6,i)}change(t){this.shout(t,95,60),this.ctx.camera.kick(C.feel.kick.big),this.at.set(t.x,t.y+1.2,t.z),this.ctx.particles.burst(gr,this.at,40,11,.8,.03,.01,po,{up:4,drag:1})}swing({actor:t,move:e}){if(t.kind==="soldier"||!e.shape)return;let n=t.kind==="mage",i={x:t.x,y:t.y+(e.shape.type==="circle"?.06:.95),z:t.z,yaw:t.yaw};this.shape(e.shape,i,n?[.5,1.2,3.2]:[3,1.1,.4],e.active+.14,{sweep:G1.has(e.clip)?-1:1}),this.sound("swing",e.strength==="light"?0:2),e.strength==="big"&&(this.at.set(t.x,t.y+.2,t.z),this.ctx.particles.burst(fo,this.at,14,8,1.4,.8,3,[.12,.1,.08],{flat:.15,drag:1.8}),this.ctx.camera.kick(.15))}telegraph({actor:t,move:e,tell:n,time:i,shape:s,at:o}){let a=gu[n];if(n==="mark"){let l=o||t,h={x:l.x,y:t.y+.05,z:l.z,yaw:l.yaw};this.shape(s,h,a,i,{grow:!0,follow:t,fixed:!!o}),this.tone(150,70,i,.5,h);return}let c=t.kind==="soldier";if(this.at.set(t.x+Math.sin(t.yaw)*.4,t.y+(c?2:2.5),t.z+Math.cos(t.yaw)*.4),c){this.glint(this.at,.34,a),this.tone(1500,1300,.09,.05,this.at);return}this.tells.push({actor:t,move:e,tell:n,time:i,t:0,next:0}),n==="red"?this.tone(110,60,Math.max(.4,i),.6,this.at):this.tone(2100,1700,.25,.16,this.at)}glint(t,e,n){this.ctx.particles.emit(Ki,t.x,t.y,t.z,0,.3,0,.34,e,.05,...n,1)}showTells(t){this.tells=this.tells.filter(e=>e.t<e.time&&e.actor.move===e.move);for(let e of this.tells){if(e.t+=t,e.t<e.next)continue;e.next=e.t+.06;let{actor:n}=e,i=this.ctx.bodies.get(n);if(e.tell==="red"){let s=.45+.55*(e.t/e.time);i?.flash([1.7*s,.03*s,.01*s],.14);let o=Math.random()*6.28;this.at.set(n.x+Math.sin(o)*.6,n.y+.4+Math.random()*1.7,n.z+Math.cos(o)*.6),this.ctx.particles.emit(Ki,this.at.x,this.at.y,this.at.z,0,1.2,0,.4,.9*s,.2,...gu.red,1)}else e.t<.22&&i&&(i.flash([.16,.16,.2],.12),this.glint(i.weaponTip(this.at),.75,gu.white))}}block(t){this.sparks(t,Cn,8),this.ctx.camera.kick(.12),this.sound("ward",.4)}special(t,e,n,i,s){this.ctx.loop.pause(C.feel.pause[t]),this.ctx.camera.kick(C.feel.kick[t]),this.ctx.camera.zoomIn(),this.vibrate(t),this.at.set(e,n,i),this.ctx.particles.burst(gr,this.at,34,13,.6,.03,.01,s,{up:3,drag:1}),this.shape({type:"circle",radius:2.6},{x:e,y:.08,z:i,yaw:0},s,.3),Jn.burst(this.at,this.colour.set(...s).multiplyScalar(1.6),14,.35),this.sound("hit",1.2),this.tone(t==="parry"?1500:520,t==="parry"?2400:160,.45,.3)}blink({fromX:t,fromZ:e,actor:n,dirX:i,dirZ:s}){let o=C.mage.blink.distance;for(let a=0;a<9;a++){let c=a/9*o;this.ctx.particles.emit(Ki,t+i*c+(Math.random()-.5)*.5,n.y+.3+Math.random()*1.5,e+s*c+(Math.random()-.5)*.5,0,.6,0,.45,.24,.04,.7,1.7,4.5,1)}this.sound("cast","dash")}jump({actor:t,again:e}){this.at.set(t.x,t.y+.1,t.z),e?(this.shape({type:"circle",radius:1.3},{x:t.x,y:t.y+.05,z:t.z,yaw:0},Cn,.3),this.ctx.particles.burst(Ki,this.at,12,4,.35,.3,.05,Cn,{flat:.2})):this.ctx.particles.burst(fo,this.at,6,3,.7,.35,1.1,mu,{flat:.15,drag:2}),this.tone(e?420:240,e?880:460,.16,.16),this.noise(500,1500,.2,.25)}land({actor:t,hard:e,shape:n,x:i=t.x,y:s=t.y,z:o=t.z}){if(this.at.set(i,s+.15,o),!e){this.ctx.particles.burst(fo,this.at,5,3,.7,.35,1.2,mu,{flat:.12,drag:2}),this.tone(110,60,.1,.25);return}let a=n?.radius||3.5;this.shape({type:"circle",radius:a*1.15},{x:i,y:s+.07,z:o,yaw:0},Cn,.4),this.ctx.particles.burst(fo,this.at,22,11,1.4,.8,3.2,mu,{flat:.12,drag:1.8}),this.ctx.particles.burst(gr,this.at,34,13,.7,.03,.01,Cn,{up:5,drag:.9}),Jn.burst(this.at.setY(s+1),this.colour.set(...Cn).multiplyScalar(1.6),13,.4),this.ctx.camera.kick(C.feel.kick.guardBreak),this.sound("boom",{x:i,y:1,z:o},.6),this.tone(130,34,.45,.8)}launch({x:t,y:e,z:n}){for(let i=0;i<14;i++)this.ctx.particles.emit(gr,t+(Math.random()-.5)*.7,e+Math.random()*.8,n+(Math.random()-.5)*.7,0,9+Math.random()*8,0,.35+Math.random()*.2,.03,.01,...Cn,1);this.shape({type:"circle",radius:1.5},{x:t,y:.07,z:n,yaw:0},Cn,.3),this.tone(180,620,.22,.35)}mend({actor:t,time:e}){this.healing={actor:t,left:e,move:t.move},this.tone(330,495,e,.16)}heal({actor:t}){this.healing=null,this.at.set(t.x,t.y+1,t.z),this.ctx.particles.burst(Ki,this.at,26,4,.8,.32,.05,yc,{up:3}),this.shape({type:"circle",radius:2},{x:t.x,y:t.y+.06,z:t.z,yaw:0},yc,.5),Jn.burst(this.at,this.colour.set(...yc),9,.6),this.ctx.bodies.get(t)?.flash([.1,.5,.18],.35);for(let e of[523,659,784])this.tone(e,e*1.005,.7,.12)}showHealing(t){let e=this.healing;if(!e)return;if(e.left-=t,e.left<=0||e.actor.move!==e.move||!e.actor.alive){this.healing=null;return}if(t<=0)return;let{actor:n}=e;for(let i=0;i<2;i++){let s=Math.random()*6.28;this.ctx.particles.emit(Ki,n.x+Math.sin(s)*.8,n.y+.1,n.z+Math.cos(s)*.8,0,2.4,0,.7,.26,.05,...yc,.5)}}style({rank:t=0}){let e=392*2**(Math.min(7,Number(t)||0)/6);this.tone(e,e,.12,.14),this.spells.wait(.07,()=>this.tone(e*1.5,e*1.5,.22,.14))}sparks(t,e,n){for(let i=0;i<n;i++){let s=4+Math.random()*7;this.ctx.particles.emit(gr,t.x,t.y,t.z,t.dirX*s+(Math.random()-.5)*5,Math.random()*4,t.dirZ*s+(Math.random()-.5)*5,.25+Math.random()*.25,.022,.006,...e,1)}}shape(t,e,n,i,{grow:s=!1,follow:o=null,fixed:a=!1,sweep:c=1}={}){let l=this.pool.find(f=>f.t>=f.time);if(!l){let f=new pn(2,2).rotateX(-Math.PI/2),d={kind:{value:0},size:{value:1},width:{value:1},fill:{value:0},power:{value:1},sweep:{value:1},colour:{value:new I}},u=new Dt(f,new ue({uniforms:d,vertexShader:W1,fragmentShader:q1,transparent:!0,depthWrite:!1,blending:Ze,side:le}));u.frustumCulled=!1,u.renderOrder=15,this.ctx.engine.scene.add(u),l={mesh:u,uniforms:d},this.pool.push(l)}let h=t.radius||t.length||t.reach;Object.assign(l,{t:0,time:i,grow:s,follow:o,fixed:a,move:o?.move,ahead:t.ahead||0}),l.uniforms.kind.value={arc:0,circle:1,line:2}[t.type],l.uniforms.size.value=h,l.uniforms.width.value=t.angle||t.width||1,l.uniforms.sweep.value=c,l.uniforms.colour.value.set(...n),l.mesh.visible=!0,l.mesh.geometry.attributes.position.array.set([-h,0,-h,h,0,-h,-h,0,h,h,0,h]),l.mesh.geometry.attributes.position.needsUpdate=!0,this.put(l,e.x,e.y,e.z,e.yaw)}put(t,e,n,i,s){t.mesh.position.set(e+Math.sin(s)*t.ahead,n,i+Math.cos(s)*t.ahead),t.mesh.rotation.y=s}update(t,e){this.showTells(t),this.showHealing(t),this.spells.update(t);for(let i of this.pool){if(!i.mesh.visible)continue;if(i.t+=t,i.follow&&i.follow.move!==i.move&&(i.t=i.time),i.t>=i.time){i.mesh.visible=!1;continue}let s=i.t/i.time;i.follow&&!i.fixed&&this.put(i,i.follow.x,i.mesh.position.y,i.follow.z,i.follow.yaw),i.uniforms.fill.value=i.grow?s:0,i.uniforms.power.value=i.grow?.35+.65*s:(1-s)**1.5}let{grade:n}=this.ctx.engine;n.hurt=Math.max(0,n.hurt-e*2.5)}clear(){this.tells=[],this.healing=null,this.spells.clear(),this.blow.step=-1;for(let t of this.pool)t.t=t.time,t.mesh.visible=!1;this.ctx.engine.grade.hurt=0}warmUp(){let t={x:0,y:1,z:6,yaw:0};for(let e of["arc","line","circle"])this.shape({type:e,reach:2,length:2,radius:2,angle:2,width:1},t,Cn,.1);this.at.set(0,1,6),this.spells.warmUp();for(let e of[fo,gr,Ki])this.ctx.particles.burst(e,this.at,2,1,.2,.1,.1,Cn)}sound(t,...e){this.ctx.audio?.[t](...e)}tone(t,e,n,i,s=null,o=.04){let{audio:a}=this.ctx;if(!a?.on)return;let{o:c,t:l}=a.at(s&&{x:s.x,y:s.y||1,z:s.z}),h=1+(Math.random()*2-1)*o;a.tone(c,l,n,i,t*h,e*h,"triangle",.01)}noise(t,e,n,i,s=null,o="bandpass"){let{audio:a}=this.ctx;if(!a?.on)return;let{o:c,g:l=1,t:h}=a.at(s&&{x:s.x,y:s.y||1,z:s.z});a.noise(c,h,n,i*l,o,t,e,.8,a.nb,Math.min(.03,n*.2))}vibrate(t){this.ctx.input.touch&&navigator.vibrate?.(C.feel.vibrate[t])}};var X1={hit:"#ffffff",open:"#ffc45c",guarded:"#b9bcc6",hurt:"#ff6a50",heal:"#8df0a0"},Y1='system-ui, "Segoe UI", sans-serif',Mc=class{constructor(t,e){this.ctx=t,this.canvas=e,this.pen=e.getContext("2d"),this.numbers=[],this.empty=!0;let{events:n}=t;n.on("hit",i=>this.hit(i)),n.on("heal",({actor:i,amount:s})=>this.add(i,i,s,"heal",1,"+")),n.on("restart",()=>this.numbers=[])}hit({source:t,target:e,damage:n,soldier:i,guarded:s,again:o}){if(!(o||n<.5)){if(e.kind==="mage")return this.add(e,e,n,"hurt",1.15,"-");if(t.kind==="mage"){if(i)return this.add(e.index,e,n,"hit",.8);this.add(e,e,n,s?"guarded":"open",s?.95:1.35)}}}add(t,e,n,i,s,o=""){let{show:a}=C,c=this.numbers.find(h=>h.key===t&&h.kind===i&&h.t<a.addFor),l={x:e.x,y:e.y+e.height+.25,z:e.z};if(c){Object.assign(c,l,{value:c.value+n,t:0,pop:1});return}typeof t=="number"&&this.numbers.filter(h=>typeof h.key=="number"&&h.t<.15).length>=a.most||this.numbers.push({key:t,...l,value:n,kind:i,size:s,sign:o,t:0,pop:1,side:this.numbers.length*37%5-2})}update(t){let{pen:e,canvas:n,ctx:i}=this;for(let c of this.numbers)c.t+=t,c.pop=Math.max(0,c.pop-t*7);this.numbers=this.numbers.filter(c=>c.t<C.show.stay);let s=Math.min(2,devicePixelRatio||1),o=Math.round(innerWidth*s),a=Math.round(innerHeight*s);if((n.width!==o||n.height!==a)&&(n.width=o,n.height=a),this.empty||(e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,o,a),this.empty=!0),e.setTransform(s,0,0,s,0,0),this.unit=yt(Math.min(innerWidth,innerHeight)/720,.72,1.25),C.show.bars&&this.bars(i),C.show.numbers)for(let c of this.numbers)this.number(c)}bars({crowd:t,mage:e,loop:n,elites:i,hud:s}){let{alpha:o}=n;for(let a=0;a<t.target;a++){let c=t.mode[a];if(c===Se.GONE||c===Se.DEAD||t.health[a]<=0)continue;let l=t.health[a]/t.healthMax[a];if(Math.hypot(t.x[a]-e.x,t.z[a]-e.z)>C.show.barsWithin||l>=1&&!t.veteran(a))continue;let f=c===Se.DOWN,d=s.spot(Ut(t.ox[a],t.x[a],o),Ut(t.oy[a],t.y[a],o)+(f?.7:t.veteran(a)?2.35:2.05),Ut(t.oz[a],t.z[a],o));d.seen&&this.bar(d.x,d.y,t.veteran(a)?46:32,5,l,"#e8604b")}for(let a of i){if(!a.alive)continue;let c=s.spot(Ut(a.old.x,a.x,o),Ut(a.old.y,a.y,o)+a.height+.3,Ut(a.old.z,a.z,o));if(!c.seen||e.finishTarget===a)continue;this.bar(c.x,c.y,96,8,a.health/a.healthMax,"#e8604b");let l=a.state==="stunned";this.bar(c.x,c.y+9*this.unit,96,4,l?1-a.stateT/a.stats.stunFor:a.guard/a.guardMax,l?"#f0a552":"#efe7d6")}}bar(t,e,n,i,s,o){let{pen:a,unit:c}=this,l=n*c,h=i*c;this.empty=!1,a.fillStyle="rgba(8, 9, 14, .78)",a.fillRect(t-l/2-1.5,e-1.5,l+3,h+3),a.fillStyle=o,a.fillRect(t-l/2,e,l*yt(s),h)}number(t){let{pen:e,unit:n}=this,i=t.t/C.show.stay,s=this.ctx.hud.spot(t.x,t.y+.9*(1-(1-i)**2),t.z);if(!s.seen)return;let o=C.show.size*t.size*n*(1+.55*t.pop)*Math.min(1.5,1+t.value/260);this.empty=!1,e.globalAlpha=yt((1-i)*2.6),e.font=`800 ${o.toFixed(1)}px ${Y1}`,e.textAlign="center",e.lineJoin="round",e.lineWidth=o*.2,e.strokeStyle="rgba(8, 9, 14, .85)",e.fillStyle=X1[t.kind];let a=t.sign+Math.max(1,Math.round(t.value)),c=s.x+t.side*9*n;e.strokeText(a,c,s.y),e.fillText(a,c,s.y),e.globalAlpha=1}};var Wp="arena-lessons",vu=[["Jump: Space. Press it again in the air","Jump. Tap it again in the air","Slams and low swings pass under you","jump",r=>r.again],["Launch: hold S and hold right click, close to soldiers","Launch: pull the stick back and hold Heavy, close to soldiers","You fly up behind them","jumpAfter"],["Strike three times in the air: left click","Strike three times in the air","Each hit keeps you both up","move",(r,t)=>r.actor===t&&r.move.clip==="airSlash1"&&t.airStrikes===3],["Slam: right click in the air","Slam: Heavy in the air","It throws everybody around you","land",(r,t)=>r.actor===t&&r.hard],["Block: hold F","Hold Block","It stops white attacks. Pressed just before they land, it is a parry","ward"],["Dodge: Shift and a direction","Dodge while you push the stick","Red attacks go through a block, so dodge them","blink",()=>!0],["Heal: G","Heal","It costs storm, the blue bar. Hits fill it","heal",()=>!0]],bc=class{constructor(t,e){this.ctx=t,this.el=e,this.doneAt=0,this.at=this.read(),t.events.on("*",(n,i)=>this.see(n,i))}read(){try{return+localStorage.getItem(Wp)||0}catch{return 0}}see(t,e){let n=vu[this.at];if(!n||this.doneAt||this.ctx.bot?.skill)return;let[,,,i,s]=n;e===i&&s?.(t,this.ctx.mage)&&this.done()}done(){this.doneAt=performance.now()}update(){let{mage:t,input:e}=this.ctx,n=vu[this.at];if(this.el.hidden=!n||!!this.ctx.bot?.skill||this.ctx.state!=="play",this.el.hidden)return;let[i,s,o,a]=n;!this.doneAt&&a==="ward"&&t.state==="ward"&&t.stateT>.3&&this.done(),!this.doneAt&&a==="jumpAfter"&&t.airborne&&t.moveName==="uplift"&&this.done();let c=e.touch?s:i,l=`${c}${!!this.doneAt}`;if(this.shown!==l){this.shown=l,this.el.className=this.doneAt?"done":"",this.el.replaceChildren(this.doneAt?"Done":c);let h=document.createElement("small");h.textContent=this.doneAt?c:`${o} (${this.at+1} of ${vu.length})`,this.el.append(h)}if(!(!this.doneAt||performance.now()-this.doneAt<1.1*1e3)){this.doneAt=0,this.at++;try{localStorage.setItem(Wp,this.at)}catch{}}}};var In=r=>document.querySelector(r),xu=4,K1=3,Z1=5,yu={spell1:"Q",spell2:"E",spell3:"R",spell4:"C",ultimate:"V"},$1=[["light","Left click","Strike"],["heavy","Right click","Heavy"],["jump","Space","Jump"],["blink","Shift","Dodge"],["ward","F","Block"],["mend","G","Heal"]],wc=class{constructor(t){this.ctx=t,this.shown=new Map,this.trails=new Map,this.sayT=0,this.warnings=[],this.point=new I,this.arrows=Array.from({length:xu},()=>In("#edge").appendChild(document.createElement("i"))),this.build(),t.hud=this,this.overlay=new Mc(t,In("#over-picture")),this.lessons=new bc(t,In("#lesson"));let{events:e}=t;e.on("parry",()=>this.say("Parry")),e.on("block",()=>this.say("Blocked",.5)),e.on("dodge",n=>n.perfect&&this.say("Perfect dodge")),e.on("style",n=>this.showRank(n)),e.on("guardBreak",()=>this.say("Guard broken: strike now")),e.on("telegraph",n=>this.warn(n)),e.on("kill",({actor:n,source:i})=>n.kind==="soldier"&&i?.kind==="mage"&&this.addStreak()),e.on("loadout",()=>this.build()),e.on("restart",()=>this.clear()),this.clear()}build(){this.spells=ru?.(this.ctx)??Yi,this.shown.clear();for(let n of Object.keys(yu)){let i=this.spells.find(o=>o.slot===n),s=In(`#buttons [data-act=${n}]`);s.hidden=!i,i&&(s.querySelector("span").textContent=i.name)}In("#keys").replaceChildren();let t=Object.keys(yu),e=[...this.spells].sort((n,i)=>t.indexOf(n.slot)-t.indexOf(i.slot));for(let[n,i,s]of[...$1,...e.map(o=>[o.slot,yu[o.slot],o.name])]){let o=document.createElement("span");o.dataset.key=n;let a=document.createElement("b");a.textContent=i,o.append(document.createElement("u"),a,s,document.createElement("em")),n==="spell1"&&In("#keys").append(document.createElement("hr")),In("#keys").append(o)}}showRank({rank:t,up:e}){let n=In("#rank");n.querySelector("b").textContent=ro[t][0],n.querySelector("span").textContent=ro[t][1],n.dataset.rank=t,e&&(n.classList.remove("up"),n.offsetWidth,n.classList.add("up"))}clear(){this.showRank({rank:0}),this.say("",0),this.warnings=[],this.trails.clear(),this.streak=0,this.streakT=0}say(t,e=1.1){this.sayT=e,this.put("#say","text",t),this.put("#say","class",e>0?"on":"")}addStreak(){this.streak++,this.streakT=K1}put(t,e,n){let i=t+e;if(this.shown.get(i)===n)return;this.shown.set(i,n);let s=In(t);e==="text"?s.textContent=n:e==="class"?s.className=n:e==="hidden"?s.hidden=n:s.style.transform=n}bar(t,e){this.put(t,"width",`scaleX(${yt(e).toFixed(3)})`)}lossBar(t,e,n){let i=this.trails.get(t)||{at:e,last:e,wait:0};this.trails.set(t,i),e<i.last&&(i.wait=.45),i.last=e,i.wait-=n,i.at<e?i.at=e:i.wait<=0&&(i.at=Math.max(e,i.at-n*.6)),this.bar(`${t} i`,e),this.bar(`${t} b`,i.at)}update(t){let{mage:e,elites:n,crowd:i}=this.ctx;this.lossBar("#health",e.health/e.healthMax,t),this.put("#health","class",e.health<e.healthMax*.3?"bar low":"bar"),this.bar("#storm i",e.storm/C.mage.storm.max),this.put("#health em","text",`${Math.ceil(Math.max(0,e.health))}`),this.put("#storm em","text",`${Math.floor(e.storm)}`),this.put("#kills b","text",String(i.killed)),this.showBlinks(e),this.showStreak(t),this.showElite(e,n,t),this.showMark(e),this.showFinish(e),this.showWarnings(e),this.showStyle(e),this.showMend(e),this.lessons.update();for(let s of this.spells)this.showSpell(s);this.overlay.update(t),this.sayT>0&&(this.sayT-=t,this.sayT<=0&&this.put("#say","class",""))}showSpell(t){let{slot:e}=t,{share:n,wait:i,poor:s,charge:o}=this.stateOf(t),a=s?"low":i>0?"wait":"",c=n;if(typeof o=="number"){let l=this.ctx.mage.stormT>0;a=l?"running":o>=1?"full":"wait",c=l?0:1-o;let h=`${Math.round(o*100)}%`;this.wait(e,0,o>=1||l?"":h)}else this.wait(e,i);this.put(`#buttons [data-act=${e}] u`,"height",`scaleY(${c.toFixed(2)})`),this.put(`#buttons [data-act=${e}]`,"class",a),this.put(`#keys [data-key=${e}] u`,"height",`scaleX(${c.toFixed(2)})`),this.put(`#keys [data-key=${e}]`,"class",a)}stateOf(t){let{ctx:e}=this;if(lo)return lo(e,t);let n=e.mage.cooldowns[t.id]||0;return{wait:n,share:n/C.spells[t.id].cooldown,poor:e.mage.storm<ho(e,t),charge:null}}wait(t,e,n=e>0?e<1?e.toFixed(1):String(Math.ceil(e)):""){this.put(`#buttons [data-act=${t}] em`,"text",n),this.put(`#keys [data-key=${t}] em`,"text",n)}showStyle(t){let{style:e}=t;this.put("#rank","hidden",e.points<12),this.bar("#rank i",e.part)}showMend(t){let{cost:e,wait:n}=C.mage.mend,i=(t.cooldowns.mend||0)/n,o=t.storm>=e&&!i?t.health<=t.healthMax*.5?"ready":"":"low";this.put("#buttons [data-act=mend]","class",o),this.put("#buttons [data-act=mend] u","height",`scaleY(${i.toFixed(2)})`),this.put("#keys [data-key=mend]","class",o),this.put("#keys [data-key=mend] u","height",`scaleX(${i.toFixed(2)})`),this.wait("mend",t.cooldowns.mend||0)}showBlinks(t){let{count:e}=C.mage.blink,n=In("#blinks");for(;n.childElementCount<e;)n.appendChild(document.createElement("i"));for(;n.childElementCount>e;)n.lastChild.remove();for(let i=0;i<e;i++)n.children[i].classList.toggle("full",i<t.blinks)}showStreak(t){this.streakT-=t*this.ctx.loop.speed,this.streakT<=0&&(this.streak=0);let e=this.streak>=Z1;this.put("#streak","class",e?"on":""),e&&this.put("#streak","text",`${this.streak} in a row`)}showElite(t,e,n){let i=t.locked||e[0];if(this.put("#elite","hidden",!i),!i)return;let s=i.state==="stunned";this.put("#elite span","text",i.name),this.lossBar("#elite .life",i.health/i.healthMax,n),this.put("#elite .life em","text",`${Math.ceil(Math.max(0,i.health))} / ${i.healthMax}`),this.bar("#elite .guard i",s?1-i.stateT/i.stats.stunFor:i.guard/i.guardMax),this.put("#elite","class",`${s?"stunned":""} ${t.locked===i?"locked":""}`)}spot(t,e,n){this.point.set(t,e,n).project(this.ctx.engine.camera);let{x:i,y:s,z:o}=this.point;return{x:(i*.5+.5)*innerWidth,y:(.5-s*.5)*innerHeight,seen:o<1&&Math.abs(i)<.97&&Math.abs(s)<1}}showMark(t){let e=t.locked,{alpha:n}=this.ctx.loop,i=e&&this.spot(e.old.x+(e.x-e.old.x)*n,e.y+e.height*.62,e.old.z+(e.z-e.old.z)*n);this.put("#mark","class",i?.seen?"on":""),i?.seen&&this.put("#mark","place",`translate(${i.x.toFixed(1)}px, ${i.y.toFixed(1)}px)`)}showFinish(t){let e=t.finishTarget,n=e&&this.spot(e.x,e.y+e.height+.45,e.z),i=!!n?.seen;if(this.finishOn!==i){this.finishOn=i,In("#finish").classList.toggle("on",i);let s=In("#buttons [data-act=heavy]");s.classList.toggle("ready",i),s.querySelector("span").textContent=i?"Finish":"Heavy",i&&this.say("",0)}i&&this.put("#finish","place",`translate(${n.x.toFixed(1)}px, ${n.y.toFixed(1)}px)`)}warn({actor:t,move:e,tell:n,time:i}){!n||t.kind==="mage"||this.warnings.push({actor:t,move:e,tell:n,until:this.ctx.loop.time+i+.1})}showWarnings(t){let{loop:e,camera:n}=this.ctx;this.warnings=this.warnings.filter(s=>e.time<s.until&&(s.actor.kind==="soldier"||s.actor.move===s.move));let i=0;for(let{actor:s,tell:o}of this.warnings){if(i===xu)break;if(this.spot(s.x,(s.y||0)+1.2,s.z).seen)continue;let a=ne(n.yaw,Math.atan2(s.x-t.x,s.z-t.z)),c=innerWidth*(.5-Math.sin(a)*.36),l=innerHeight*(.5-Math.cos(a)*.34),h=this.arrows[i++];h.className=`on ${o}`,h.style.transform=`translate(${c.toFixed(0)}px, ${l.toFixed(0)}px) rotate(${(-a).toFixed(2)}rad)`}for(;i<xu;i++)this.arrows[i].className&&(this.arrows[i].className="")}};var go={};Mf(go,{changed:()=>xs,get:()=>mo,has:()=>Tc,load:()=>xr,names:()=>Sc,onChange:()=>vs,range:()=>Rc,reset:()=>Ac,set:()=>Zi,tidy:()=>Ti,toCode:()=>vr,usualOf:()=>Ec});var j1=new Set(["arena"]);function qp(r,t=new Set){for(let e of Object.keys(r)){let n=r[e];typeof n!="object"||n===null||(t.has(n)&&(n=r[e]=structuredClone(n)),t.add(n),qp(n,t))}}qp(C);var Qn=new Map;(function r(t,e){for(let n of Object.keys(t)){if(!e&&j1.has(n))continue;let i=e?`${e}.${n}`:n;typeof t[n]=="number"?Qn.set(i,t[n]):typeof t[n]=="object"&&t[n]&&r(t[n],i)}})(C,"");var Xp=new Set,Sc=[...Qn.keys()],Tc=r=>Qn.has(r),Ec=r=>Qn.get(r),vs=r=>Xp.add(r);function Yp(r){let t=r.split("."),e=t.pop();return[t.reduce((n,i)=>n[i],C),e]}function mo(r){let[t,e]=Yp(r);return t[e]}function Zi(r,t){if(!Tc(r)||!Number.isFinite(t))return!1;let{min:e,max:n}=Rc(r),[i,s]=Yp(r),o=Math.min(n,Math.max(e,t));if(i[s]===o)return!0;i[s]=o;for(let a of Xp)a(r,o);return!0}function Ac(){for(let[r,t]of Qn)Zi(r,t)}function xs(){return Sc.filter(r=>mo(r)!==Qn.get(r)).map(r=>[r,mo(r),Qn.get(r)])}var vr=()=>xs().map(([r,t])=>`${r}~${t}`).join("~");function xr(r){Ac();let t=(r||"").split("~"),e=[];for(let n=0;n+1<t.length;n+=2)(!t[n+1]||!Zi(t[n],+t[n+1]))&&e.push(t[n]);return e}var J1={damage:[0,100,1],guard:[0,100,1],push:[0,30,.5],lift:[0,20,.5],lunge:[0,5,.1],ahead:[0,6,.1],thenChance:[0,1,.05],guardedDamage:[0,1,.05],slowTo:[.05,1,.05],start:[0,100,1]},Q1=new Set(["count","attackers","duelAttackers","targets"]),tM=/^(feel|camera|show)\./;function Rc(r){let t=eM(r),e=i=>Math.abs((Qn.get(r)-t.min)/i%1)<1e-6||Math.abs((Qn.get(r)-t.min)/i%1)>1-1e-6,n=[1,.5,.1,.05,.01].map(i=>Ti(t.step*i)).find(e);return{...t,step:n||t.step}}function eM(r){let t=Qn.get(r),e=r.split(".").pop();if(Q1.has(e))return{min:1,max:Math.max(6,t*3),step:1};if(r.includes(".cancels."))return{min:0,max:1,step:.01};let n=J1[e];if(n&&t>=n[0]&&t<=n[1])return{min:n[0],max:n[1],step:n[2]};if(t===0)return{min:0,max:1,step:.01};let i=Math.abs(t),s=Math.min(1,10**(Math.floor(Math.log10(i))-1)),o=Ti(Math.ceil(i*3/s)*s);return t<0?{min:-o,max:o,step:s}:{min:tM.test(r)?0:Ti(s),max:o,step:Ti(s)}}var Ti=r=>+r.toFixed(6);var nM=[{id:"soldiers",label:"Soldiers",values:[[0,"0"],[60,"60"],[200,"200"]]},{id:"elite",label:"Captain",values:[[1,"In"],[0,"Out"]]},{id:"god",label:"Cannot be hurt",values:[[0,"Off"],[1,"On"]]},{id:"speed",label:"Speed",values:[[1,"100 %"],[.5,"50 %"],[.25,"25 %"]]},{id:"bot",label:"Who plays",values:[[0,"You"],[1,"Weak bot"],[2,"Strong bot"]]},{id:"areas",label:"Hit areas",values:[[0,"Off"],[1,"On"]]}],iM=["mage.blink.distance","mage.blink.time","mage.blink.recharge","mage.ward.parry","mage.run","mage.remember","moves.light1.windup","moves.light1.recovery","feel.pause.light","feel.pause.heavy","feel.pause.parry","feel.kick.heavy","captain.health","captain.guardedDamage","captain.stunFor","captain.rest.0","captain.rest.1","director.attackers","camera.distance","camera.fov"],Kp={first:"Most useful",mage:"Mage",moves:"Attacks",captain:"Captain",crowd:"Soldiers",director:"Attack turns",spells:"Spells",camera:"Camera",feel:"Hit feel"},Zp={windup:"wind-up",active:"hit time",kick:"camera kick",pause:"hit pause",fov:"view angle",cancels:"can be broken by",accel:"speed-up",near:"nearest",far:"furthest",aimLock:"aim stops before hit",remember:"remembered press",count:"in a row",parry:"parry",stunFor:"stun time",lunge:"step forward",use:"",kill:""};function yr(r,t){let e=r.split(".").slice(t).map(n=>Zp[n]!==void 0?Zp[n]:/^\d+$/.test(n)?String(+n+1):n.replace(/([a-z])([A-Z0-9])/g,"$1 $2").toLowerCase());return e.length>1?`${e.slice(0,-1).join(" ")}: ${e.at(-1)}`:e[0]}function Gn(r,t,e){let n=document.createElement(r);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n}var Cc=class{constructor(t,e,n){this.root=t,this.options=e,this.rows=new Map;for(let i of nM){let s=Gn("div","choice");s.append(Gn("span","",i.label));for(let[o,a]of i.values){let c=Gn("button","pick",a);c.dataset.set=`${i.id}=${o}`,c.onclick=()=>{this.options[i.id]=o,n(i.id,o),this.show()},s.append(c)}t.append(s)}vs(i=>this.refresh(i)),this.show()}show(){for(let t of document.querySelectorAll("[data-set]")){let[e,n]=t.dataset.set.split("=");t.setAttribute("aria-pressed",String(this.options[e]===+n))}}build(t,e){this.panel=t,this.on=e;let n=s=>t.querySelector(s);this.list=n("#sliders"),this.count=n("#changes");let i=n("#tabs");for(let[s,o]of Object.entries(Kp)){let a=Gn("option","",o);a.value=s,i.append(a)}i.onchange=()=>this.section(i.value),n("#close").onclick=e.close,n("#run").onclick=e.run,n("#step").onclick=e.step,n("#usual").onclick=()=>Ac(),n("#copy").onclick=()=>this.copy();for(let s of["mousedown","mousemove","pointerdown","pointermove","touchstart","touchmove","keydown","dblclick"])t.addEventListener(s,o=>{s==="keydown"&&(o.code==="Escape"||o.code==="KeyT")||o.stopPropagation()});this.section("first"),this.refresh()}section(t){if(this.rows.clear(),this.list.replaceChildren(),this.list.scrollTop=0,t==="first"){for(let n of iM)Tc(n)&&this.list.append(this.row(n,`${Kp[n.split(".")[0]]}, ${yr(n,1)}`));return}let e=Sc.filter(n=>n.startsWith(`${t}.`));if(t!=="moves"&&t!=="spells"){for(let n of e)this.list.append(this.row(n,this.title(n)));return}for(let n of Object.keys(C[t])){let i=Gn("details");i.append(Gn("summary","",yr(n,0))),i.ontoggle=()=>{if(!(!i.open||i.childElementCount>1))for(let s of e)s.startsWith(`${t}.${n}.`)&&i.append(this.row(s,yr(s,2)))},this.list.append(i)}}title(t){let[e,n,i]=t.split("."),s=n==="pattern"&&C[e].pattern[i].use;return s?`${yr(s,0)}: ${yr(t,3)}`:yr(t,1)}row(t,e){let{min:n,max:i,step:s}=Rc(t),o=Gn("div","slider"),a=Gn("label","",e),c=Gn("input");Object.assign(c,{type:"range",min:n,max:i,step:s,id:`n-${t}`}),c.dataset.number=t,a.htmlFor=c.id;let l=Gn("button","value");l.title="Put this number back",c.oninput=()=>Zi(t,+c.value),l.onclick=()=>Zi(t,Ec(t)),o.append(a,l,c);let h=()=>{let f=mo(t);c.value=f,l.textContent=String(Ti(f)),o.classList.toggle("changed",f!==Ec(t))};return h(),this.rows.set(t,[...this.rows.get(t)||[],h]),o}refresh(t){if(!this.panel)return;for(let[n,i]of this.rows)if(!t||n===t)for(let s of i)s();let e=xs().length;this.count.textContent=e?`${e} changed`:"All as usual"}async copy(){let t=xs().map(([n,i,s])=>`${n} = ${Ti(i)} (was ${Ti(s)})`),e=[this.on.link(),...t].join(`
`);try{await navigator.clipboard.writeText(e),this.on.say("Copied. Paste it into a message.")}catch{let n=Gn("textarea");n.value=e,this.panel.append(n),n.select();let i=document.execCommand("copy");n.remove(),this.on.say(i?"Copied. Paste it into a message.":"Copy the address of this page: it holds your numbers.")}}};var sM={weak:{defends:!1,strikeEvery:.42,heavyChance:.1,spells:!1},strong:{defends:!0,notice:.22,misses:.07,strikeEvery:.2,spells:!0}},$p=["light","light","light","heavy"],Ic=class{constructor(t){this.ctx=t,this.skill=null,t.events.on("telegraph",e=>this.see(e)),t.events.on("restart",()=>this.reset()),this.reset()}use(t){let{input:e}=this.ctx;this.skill=sM[t]||null,e.clear(),this.reset(),this.skill?Object.defineProperty(e,"move",{configurable:!0,get:()=>this.stick}):delete e.move}reset(){this.rng=ps(11),this.threats=[],this.stick={x:0,y:0,run:!1},this.strikeT=0,this.combo=0,this.warding=0}see({actor:t,move:e,tell:n,time:i,shape:s,at:o}){if(!this.skill?.defends||!s)return;let a=this.ctx.loop.time;this.threats.push({actor:t,move:e,tell:n,shape:s,at:o||t,from:a+this.skill.notice,hitAt:a+i,missed:this.rng()<this.skill.misses})}step(t){if(!this.skill)return;let{mage:e,input:n}=this.ctx,i=this.chooseTarget();this.stick={x:0,y:0,run:!1},!(!e.alive||!i||(i.kind==="elite"&&!e.locked&&this.tap("lock"),i.kind!=="elite"&&(n.lookX=yt(ne(this.ctx.camera.yaw,e.yawTo(i)),-.04,.04)),this.skill.defends&&this.defend()))&&(this.approach(i),this.strike(i,t))}tap(t){this.ctx.input.press(t),this.ctx.input.release(t)}chooseTarget(){let{elites:t,crowd:e,mage:n}=this.ctx,i=t.find(o=>o.alive);if(i)return i;let s=null;return e.eachNear(n.x,n.z,60,o=>{(!s||n.distanceTo(o)<n.distanceTo(s))&&(s=o)}),s}push(t,e,n=!1){let{yaw:i}=this.ctx.camera,s=Math.hypot(t,e)||1,o=Math.sin(i),a=Math.cos(i);this.stick={x:(o*e-a*t)/s,y:(o*t+a*e)/s,run:n}}defend(){let{mage:t,input:e,loop:n}=this.ctx,i=n.time;this.warding&&i>=this.warding&&(e.release("ward"),this.warding=0),this.threats=this.threats.filter(l=>i<l.hitAt+.12&&(l.actor.kind==="soldier"||l.actor.move===l.move));let s=this.threats.filter(l=>i>=l.from&&!l.missed&&this.reaches(l)).sort((l,h)=>l.hitAt-h.hitAt),[o]=s;if(!o)return!!this.warding;let a=o.hitAt-i,c=this.awayFrom(o);return o.tell==="mark"?(this.push(...c,!0),a<.45&&t.blinks>0&&t.canCancel("blink")&&this.tap("blink"),!0):o.tell==="white"&&!s.some(l=>l.tell==="red")?(a<=.11&&!this.warding&&t.canCancel("ward")?(e.press("ward"),this.warding=o.hitAt+.14):a<=.05&&!this.warding&&t.canCancel("blink")&&this.tap("blink"),a<.55):(a<=.09&&t.canCancel("blink")&&(this.push(...c),this.tap("blink")),a<.55)}reaches({at:t,shape:e,move:n}){let{mage:i}=this.ctx,s=t.x-Math.sin(t.yaw)*.2,o=t.z-Math.cos(t.yaw)*.2;return Wi(e,s,o,t.yaw,i.x,i.z,i.radius+.7+(n.lunge||0)+(n.dash||0))}awayFrom({at:t,shape:e}){let{mage:n}=this.ctx,i=e.ahead||0,s=n.x-t.x-Math.sin(t.yaw)*i,o=n.z-t.z-Math.cos(t.yaw)*i,a=Math.hypot(s,o)||1;return Math.hypot(n.x+s/a*5,n.z+o/a*5)>C.arena.radius-1&&([s,o]=[-o-n.x*.1,s-n.z*.1]),[s,o]}approach(t){let{mage:e}=this.ctx,n=e.distanceTo(t)-t.radius-e.radius;n>1.5&&this.push(t.x-e.x,t.z-e.z,n>5)}strike(t,e){let{mage:n}=this.ctx,{skill:i}=this;this.strikeT-=e;let s=n.distanceTo(t)-t.radius-n.radius,[o]=Object.values(C.spells);if(i.spells&&s<9&&n.storm>=o.cost&&!(n.cooldowns[Object.keys(C.spells)[0]]>0)&&n.canCancel("spell")){this.tap("spell1");return}if(s>2.6||this.strikeT>0)return;if(this.strikeT=i.strikeEvery*(.8+.4*this.rng()),!i.defends)return this.tap(this.rng()<i.heavyChance?"heavy":"light");let a=$p[this.combo%$p.length];n.canCancel(a)&&(this.tap(a),this.combo++)}};var jp=1,Pc=class{constructor(t){this.ctx=t,this.playing=null,this.passing=!1,this.tape=null,this.ended=()=>{};let{input:e,camera:n}=t;for(let s of["press","release","clear"]){let o=e[s].bind(e);e[s]=a=>{this.playing&&!this.passing&&this.n>0||(this.playing||this.note(s,a,e.now),o(a))}}let i=n.pickTarget.bind(n);n.pickTarget=s=>{if(this.playing)return t.elites[this.picks.shift()]||null;let o=i(s);return this.tape?.picks.push(t.elites.indexOf(o)),o},vs((s,o)=>!this.playing&&this.note("set",s,o))}note(t,...e){this.tape?.events.push([this.n,t,...e])}noteOption(t,e){this.playing||this.note("option",t,e)}start(){if(this.n=0,this.last={x:0,y:0,run:!1,yaw:null},this.playing)return;let{soldiers:t,elite:e,god:n}=this.ctx.options;this.tape={version:jp,options:{soldiers:t,elite:e,god:n},numbers:vr(),steps:0,events:[],picks:[]}}step(){this.playing?this.replayStep():this.tape&&this.recordStep(),this.n++}recordStep(){let{input:t,camera:e}=this.ctx,{last:n}=this,{x:i,y:s,run:o}=t.move;(i!==n.x||s!==n.y||!!o!==n.run)&&(Object.assign(n,{x:i,y:s,run:!!o}),this.note("move",i,s,n.run)),e.yaw!==n.yaw&&(n.yaw=e.yaw,this.note("yaw",e.yaw)),t.tapAt&&this.note("tap"),this.tape.steps=this.n+1}play(t){if(t?.version!==jp||!Array.isArray(t.events)||!Array.isArray(t.picks))throw new Error("This is not a recording of the arena.");this.stop(),this.n=0,this.before=vr(),this.playing=t,this.at=0,this.picks=[...t.picks],this.driven={x:0,y:0,run:!1},xr(t.numbers),Object.defineProperty(this.ctx.input,"move",{configurable:!0,get:()=>this.driven})}stop(){this.playing&&(this.playing=null,this.tape=null,delete this.ctx.input.move,xr(this.before))}replayStep(){let{input:t,camera:e}=this.ctx,{events:n,steps:i}=this.playing;if(this.n>=i)return this.ended();let s=t.now;for(this.passing=!0;this.at<n.length&&n[this.at][0]<=this.n;this.at++){let[,o,a,c,l]=n[this.at];o==="move"?this.driven={x:a,y:c,run:l}:o==="yaw"?e.yaw=this.last.yaw=a:o==="tap"?t.tapAt={x:0,y:0}:o==="set"?Zi(a,c):o==="option"?this.ctx.applyOption(a,c):(t.now=c,t[o](a))}this.last.yaw!==null&&(e.yaw=this.last.yaw),t.now=s,this.passing=!1}};var _u=24e3,Mu=14,Jp={mage:[.3,1,2.4],elite:[2.4,.9,.3],soldier:[.55,.5,.45]},rM={white:[1.6,1.6,1.6],red:[3,.2,.1],mark:[3,.9,.1],none:[.4,1.4,3]},oM=Object.fromEntries(Object.entries(Se).map(([r,t])=>[t,r.toLowerCase()])),Lc=class{constructor(t,e){this.ctx=t,this.root=e,this.on=!1;let n=new he;this.place=new Ot(new Float32Array(_u*3),3).setUsage(Be),this.colour=new Ot(new Float32Array(_u*3),3).setUsage(Be),n.setAttribute("position",this.place),n.setAttribute("color",this.colour),this.lines=new sr(n,new fs({vertexColors:!0,depthTest:!1,transparent:!0,toneMapped:!1})),this.lines.frustumCulled=!1,this.lines.renderOrder=30,this.lines.visible=!1,t.engine.scene.add(this.lines),this.point=new I,this.labels=Array.from({length:Mu},()=>e.appendChild(document.createElement("span")))}show(t){this.on=t,this.lines.visible=t,this.root.hidden=!t}update(){if(!this.on)return;let{mage:t,elites:e,crowd:n}=this.ctx;this.n=0,this.used=0;for(let i of[t,...e]){if(!i.alive)continue;this.ring(i,i.radius,Jp[i.kind]),i.move?.shape&&this.shape(i,i.move,i.phase);let s=i.move?`${i.moveName} ${i.phase}`:i.state;this.label(i,i.height,i.guardMax?`${s}  guard ${Math.round(i.guard)}`:s)}for(let i=0;i<n.target;i++){if(!n.standing(i))continue;let s={x:n.x[i],y:n.y[i],z:n.z[i],yaw:n.yaw[i]};if(Math.hypot(s.x-t.x,s.z-t.z)>14)continue;let o=n.mode[i],a=o===Se.WINDUP||o===Se.SWING;this.ring(s,C.crowd.radius,Jp.soldier,10),a&&this.shape(s,C.moves.soldierSlash,o===Se.SWING?"active":"windup"),o!==Se.WALK&&this.label(s,1.9,oM[o])}for(let i=this.used;i<Mu;i++)this.labels[i].hidden=!0;this.lines.geometry.setDrawRange(0,this.n),this.place.needsUpdate=this.colour.needsUpdate=!0}label(t,e,n){if(this.used>=Mu||(this.point.set(t.x,t.y+e+.25,t.z).project(this.ctx.engine.camera),this.point.z>1||Math.abs(this.point.x)>1))return;let i=this.labels[this.used++];i.hidden=!1,i.textContent=n,i.style.transform=`translate(${(this.point.x*.5+.5)*innerWidth}px, ${(.5-this.point.y*.5)*innerHeight}px) translate(-50%, -100%)`}shape(t,e,n){if(n==="recovery")return;let i=n==="active"?2.5:.6,s=rM[e.tell||"none"].map(f=>f*i),{shape:o}=e;if(o.type==="circle"){let f=o.ahead||0;this.ring({x:t.x+Math.sin(t.yaw)*f,y:t.y,z:t.z+Math.cos(t.yaw)*f},o.radius,s,40);return}let a=[];if(o.type==="line"){let f=o.width/2;a.push([-f,0],[-f,o.length],[f,o.length],[f,0],[-f,0])}else{a.push([0,0]);for(let f=0;f<=18;f++){let d=(f/18-.5)*o.angle;a.push([Math.sin(d)*o.reach,Math.cos(d)*o.reach])}a.push([0,0])}let c=Math.sin(t.yaw),l=Math.cos(t.yaw),h=a.map(([f,d])=>[t.x+f*l+d*c,t.z-f*c+d*l]);for(let f=1;f<h.length;f++)this.line(h[f-1],h[f],t.y,s)}ring(t,e,n,i=20){for(let s=0;s<i;s++){let o=s/i*Math.PI*2,a=(s+1)/i*Math.PI*2;this.line([t.x+Math.sin(o)*e,t.z+Math.cos(o)*e],[t.x+Math.sin(a)*e,t.z+Math.cos(a)*e],t.y,n)}}line(t,e,n,i){if(!(this.n+2>_u))for(let[s,o]of[t,e])this.place.setXYZ(this.n,s,n+.07,o),this.colour.setXYZ(this.n,...i),this.n++}};function bu(r,t){if(t===Jd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(t===Jr||t===Da){let e=r.getIndex();if(e===null){let o=[],a=r.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);r.setIndex(o),e=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=e.count-2,i=[];if(t===Jr)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),r}var Dc=class extends Mi{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Cu(e)}),this.register(function(e){return new Iu(e)}),this.register(function(e){return new zu(e)}),this.register(function(e){return new Bu(e)}),this.register(function(e){return new Hu(e)}),this.register(function(e){return new Lu(e)}),this.register(function(e){return new Du(e)}),this.register(function(e){return new Uu(e)}),this.register(function(e){return new Nu(e)}),this.register(function(e){return new Ru(e)}),this.register(function(e){return new ku(e)}),this.register(function(e){return new Pu(e)}),this.register(function(e){return new Ou(e)}),this.register(function(e){return new Fu(e)}),this.register(function(e){return new Eu(e)}),this.register(function(e){return new Vu(e)}),this.register(function(e){return new Gu(e)})}load(t,e,n,i){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Vi.extractUrlBase(t);o=Vi.resolveURL(l,this.path)}else o=Vi.extractUrlBase(t);this.manager.itemStart(t);let a=function(l){i?i(l):console.error(l),s.manager.itemError(t),s.manager.itemEnd(t)},c=new Kr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(l){try{s.parse(l,o,function(h){e(h),s.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let s,o={},a={},c=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===im){try{o[Yt.KHR_BINARY_GLTF]=new Wu(t)}catch(f){i&&i(f);return}s=JSON.parse(o[Yt.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new ju(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let f=this.pluginCallbacks[h](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let f=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(f){case Yt.KHR_MATERIALS_UNLIT:o[f]=new Au;break;case Yt.KHR_DRACO_MESH_COMPRESSION:o[f]=new qu(s,this.dracoLoader);break;case Yt.KHR_TEXTURE_TRANSFORM:o[f]=new Xu;break;case Yt.KHR_MESH_QUANTIZATION:o[f]=new Yu;break;default:d.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(t,e){let n=this;return new Promise(function(i,s){n.parse(t,e,i,s)})}};function aM(){let r={};return{get:function(t){return r[t]},add:function(t,e){r[t]=e},remove:function(t){delete r[t]},removeAll:function(){r={}}}}var Yt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Eu=class{constructor(t){this.parser=t,this.name=Yt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){let s=e[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,i=e.cache.get(n);if(i)return i;let s=e.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t],l,h=new xt(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],ze);let f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new or(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ca(h),l.distance=f;break;case"spot":l=new Ra(h),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Ei(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=e.createUniqueName(c.name||"light_"+t),i=Promise.resolve(l),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,s=n.json.nodes[t],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(e.cache,a,c)})}},Au=class{constructor(){this.name=Yt.KHR_MATERIALS_UNLIT}getMaterialType(){return Oe}extendParams(t,e,n){let i=[];t.color=new xt(1,1,1),t.opacity=1;let s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],ze),t.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",s.baseColorTexture,Ie))}return Promise.all(i)}},Ru=class{constructor(t){this.parser=t,this.name=Yt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(e.emissiveIntensity=s),Promise.resolve()}},Cu=class{constructor(t){this.parser=t,this.name=Yt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new At(a,a)}return Promise.all(s)}},Iu=class{constructor(t){this.parser=t,this.name=Yt.KHR_MATERIALS_DISPERSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return e.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},Pu=class{constructor(t){this.parser=t,this.name=Yt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},Lu=class{constructor(t){this.parser=t,this.name=Yt.KHR_MATERIALS_SHEEN}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];e.sheenColor=new xt(0,0,0),e.sheenRoughness=0,e.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],ze)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,Ie)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},Du=class{constructor(t){this.parser=t,this.name=Yt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},Uu=class{constructor(t){this.parser=t,this.name=Yt.KHR_MATERIALS_VOLUME}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return e.attenuationColor=new xt().setRGB(a[0],a[1],a[2],ze),Promise.all(s)}},Nu=class{constructor(t){this.parser=t,this.name=Yt.KHR_MATERIALS_IOR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return e.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},ku=class{constructor(t){this.parser=t,this.name=Yt.KHR_MATERIALS_SPECULAR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return e.specularColor=new xt().setRGB(a[0],a[1],a[2],ze),o.specularColorTexture!==void 0&&s.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,Ie)),Promise.all(s)}},Fu=class{constructor(t){this.parser=t,this.name=Yt.EXT_MATERIALS_BUMP}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(s)}},Ou=class{constructor(t){this.parser=t,this.name=Yt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},zu=class{constructor(t){this.parser=t,this.name=Yt.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,o)}},Bu=class{constructor(t){this.parser=t,this.name=Yt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;let o=s.extensions[e],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},Hu=class{constructor(t){this.parser=t,this.name=Yt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;let o=s.extensions[e],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},Vu=class{constructor(t){this.name=Yt.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,f=i.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,f,d,i.mode,i.filter).then(function(u){return u.buffer}):o.ready.then(function(){let u=new ArrayBuffer(h*f);return o.decodeGltfBuffer(new Uint8Array(u),h,f,d,i.mode,i.filter),u})})}else return null}},Gu=class{constructor(t){this.name=Yt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=e.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==Pn.TRIANGLES&&l.mode!==Pn.TRIANGLE_STRIP&&l.mode!==Pn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(l=>{let h=l.pop(),f=h.isGroup?h.children:[h],d=l[0].count,u=[];for(let m of f){let v=new Rt,g=new I,p=new $e,y=new I(1,1,1),_=new Oi(m.geometry,m.material,d);for(let x=0;x<d;x++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,x),c.SCALE&&y.fromBufferAttribute(c.SCALE,x),_.setMatrixAt(x,v.compose(g,p,y));for(let x in c)if(x==="_COLOR_0"){let P=c[x];_.instanceColor=new wn(P.array,P.itemSize,P.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&m.geometry.setAttribute(x,c[x]);xe.prototype.copy.call(_,m),this.parser.assignFinalMaterial(_),u.push(_)}return h.isGroup?(h.clear(),h.add(...u),h):u[0]}))}},im="glTF",vo=12,Qp={JSON:1313821514,BIN:5130562},Wu=class{constructor(t){this.name=Yt.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,vo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==im)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-vo,s=new DataView(t,vo),o=0;for(;o<i;){let a=s.getUint32(o,!0);o+=4;let c=s.getUint32(o,!0);if(o+=4,c===Qp.JSON){let l=new Uint8Array(t,vo+o,a);this.content=n.decode(l)}else if(c===Qp.BIN){let l=vo+o;this.body=t.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},qu=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Yt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,i=this.dracoLoader,s=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let f=Zu[h]||h.toLowerCase();a[f]=o[h]}for(let h in t.attributes){let f=Zu[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[t.attributes[h]],u=_r[d.componentType];l[f]=u.name,c[f]=d.normalized===!0}}return e.getDependency("bufferView",s).then(function(h){return new Promise(function(f,d){i.decodeDracoFile(h,function(u){for(let m in u.attributes){let v=u.attributes[m],g=c[m];g!==void 0&&(v.normalized=g)}f(u)},a,l,ze,d)})})}},Xu=class{constructor(){this.name=Yt.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}},Yu=class{constructor(){this.name=Yt.KHR_MESH_QUANTIZATION}},Uc=class extends zi{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[s+o];return e}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-e,f=(n-e)/h,d=f*f,u=d*f,m=t*l,v=m-l,g=-2*u+3*d,p=u-d,y=1-g,_=p-d+f;for(let x=0;x!==a;x++){let P=o[v+x+a],T=o[v+x+c]*h,E=o[m+x+a],R=o[m+x]*h;s[x]=y*P+_*T+g*E+p*R}return s}},cM=new $e,Ku=class extends Uc{interpolate_(t,e,n,i){let s=super.interpolate_(t,e,n,i);return cM.fromArray(s).normalize().toArray(s),s}},Pn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},_r={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},tm={9728:ke,9729:we,9984:Dh,9985:Ur,9986:Os,9987:ln},em={33071:fi,33648:Or,10497:hn},wu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Zu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},$i={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},lM={CUBICSPLINE:void 0,LINEAR:$s,STEP:Zs},Su={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function hM(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new tn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:_n})),r.DefaultMaterial}function ys(r,t,e){for(let n in e.extensions)r[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Ei(r,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(r.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function uM(r,t,e){let n=!1,i=!1,s=!1;for(let l=0,h=t.length;l<h;l++){let f=t[l];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(i=!0),f.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let o=[],a=[],c=[];for(let l=0,h=t.length;l<h;l++){let f=t[l];if(n){let d=f.POSITION!==void 0?e.getDependency("accessor",f.POSITION):r.attributes.position;o.push(d)}if(i){let d=f.NORMAL!==void 0?e.getDependency("accessor",f.NORMAL):r.attributes.normal;a.push(d)}if(s){let d=f.COLOR_0!==void 0?e.getDependency("accessor",f.COLOR_0):r.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],f=l[1],d=l[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=f),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function fM(r,t){if(r.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)r.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(r.morphTargetInfluences.length===e.length){r.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)r.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function dM(r){let t,e=r.extensions&&r.extensions[Yt.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Tu(e.attributes):t=r.indices+":"+Tu(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)t+=":"+Tu(r.targets[n]);return t}function Tu(r){let t="",e=Object.keys(r).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+r[e[n]]+";";return t}function $u(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function pM(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var mM=new Rt,ju=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new aM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new Ea(this.options.manager):this.textureLoader=new Ia(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Kr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return ys(s,a,i),Ei(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=e.length;i<s;i++){let o=e[i].joints;for(let a=0,c=o.length;a<c;a++)t[o[a]].isBone=!0}for(let i=0,s=t.length;i<s;i++){let o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let i=n.clone(),s=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())s(h,a.children[l])};return s(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let i=t(e[n]);if(i)return i}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let i=0;i<e.length;i++){let s=t(e[i]);s&&n.push(s)}return n}getDependency(t,e){let n=t+":"+e,i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(s,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[Yt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,o){n.load(Vi.resolveURL(e.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let i=e.byteLength||0,s=e.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(t){let e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){let o=wu[i.type],a=_r[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new Ot(l,o,c))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],c=wu[i.type],l=_r[i.componentType],h=l.BYTES_PER_ELEMENT,f=h*c,d=i.byteOffset||0,u=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,v,g;if(u&&u!==f){let p=Math.floor(d/u),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,_=e.cache.get(y);_||(v=new l(a,p*u,i.count*u/h),_=new Gr(v,u/h),e.cache.add(y,_)),g=new Wr(_,c,d%u/h,m)}else a===null?v=new l(i.count*c):v=new l(a,d,i.count*c),g=new Ot(v,c,m);if(i.sparse!==void 0){let p=wu.SCALAR,y=_r[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,P=new y(o[1],_,i.sparse.count*p),T=new l(o[2],x,i.sparse.count*c);a!==null&&(g=new Ot(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let E=0,R=P.length;E<R;E++){let w=P[E];if(g.setX(w,T[E*c]),c>=2&&g.setY(w,T[E*c+1]),c>=3&&g.setZ(w,T[E*c+2]),c>=4&&g.setW(w,T[E*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(t){let e=this.json,n=this.options,s=e.textures[t].source,o=e.images[s],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(t,s,a)}loadTextureImage(t,e,n){let i=this,s=this.json,o=s.textures[t],a=s.images[e],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(s.samplers||{})[o.sampler]||{};return h.magFilter=tm[d.magFilter]||we,h.minFilter=tm[d.minFilter]||ln,h.wrapS=em[d.wrapS]||hn,h.wrapT=em[d.wrapT]||hn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==ke&&h.minFilter!==we,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(t,e){let n=this,i=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(f=>f.clone());let o=i.images[t],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(f){l=!0;let d=new Blob([f],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(f){return new Promise(function(d,u){let m=d;e.isImageBitmapLoader===!0&&(m=function(v){let g=new Fe(v);g.needsUpdate=!0,d(g)}),e.load(Vi.resolveURL(f,s.path),m,void 0,u)})}).then(function(f){return l===!0&&a.revokeObjectURL(c),Ei(f,o),f.userData.mimeType=o.mimeType||pM(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[Yt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Yt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=s.associations.get(o);o=s.extensions[Yt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){let e=t.geometry,n=t.material,i=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Xr,dn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(t.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new fs,dn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),s&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}t.material=n}getMaterialType(){return tn}loadMaterial(t){let e=this,n=this.json,i=this.extensions,s=n.materials[t],o,a={},c=s.extensions||{},l=[];if(c[Yt.KHR_MATERIALS_UNLIT]){let f=i[Yt.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),l.push(f.extendParams(a,s,e))}else{let f=s.pbrMetallicRoughness||{};if(a.color=new xt(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){let d=f.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],ze),a.opacity=d[3]}f.baseColorTexture!==void 0&&l.push(e.assignTexture(a,"map",f.baseColorTexture,Ie)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(e.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),l.push(e.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,a)})))}s.doubleSided===!0&&(a.side=le);let h=s.alphaMode||Su.OPAQUE;if(h===Su.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Su.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Oe&&(l.push(e.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new At(1,1),s.normalTexture.scale!==void 0)){let f=s.normalTexture.scale;a.normalScale.set(f,f)}if(s.occlusionTexture!==void 0&&o!==Oe&&(l.push(e.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Oe){let f=s.emissiveFactor;a.emissive=new xt().setRGB(f[0],f[1],f[2],ze)}return s.emissiveTexture!==void 0&&o!==Oe&&l.push(e.assignTexture(a,"emissiveMap",s.emissiveTexture,Ie)),Promise.all(l).then(function(){let f=new o(a);return s.name&&(f.name=s.name),Ei(f,s),e.associations.set(f,{materials:t}),s.extensions&&ys(i,f,s),f})}createUniqueName(t){let e=pe.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[Yt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(c){return nm(c,a,e)})}let o=[];for(let a=0,c=t.length;a<c;a++){let l=t[a],h=dM(l),f=i[h];if(f)o.push(f.promise);else{let d;l.extensions&&l.extensions[Yt.KHR_DRACO_MESH_COMPRESSION]?d=s(l):d=nm(new he,l,e),i[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(t){let e=this,n=this.json,i=this.extensions,s=n.meshes[t],o=s.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?hM(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],f=[];for(let u=0,m=h.length;u<m;u++){let v=h[u],g=o[u],p,y=l[u];if(g.mode===Pn.TRIANGLES||g.mode===Pn.TRIANGLE_STRIP||g.mode===Pn.TRIANGLE_FAN||g.mode===void 0)p=s.isSkinnedMesh===!0?new da(v,y):new Dt(v,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Pn.TRIANGLE_STRIP?p.geometry=bu(p.geometry,Da):g.mode===Pn.TRIANGLE_FAN&&(p.geometry=bu(p.geometry,Jr));else if(g.mode===Pn.LINES)p=new sr(v,y);else if(g.mode===Pn.LINE_STRIP)p=new ir(v,y);else if(g.mode===Pn.LINE_LOOP)p=new va(v,y);else if(g.mode===Pn.POINTS)p=new xa(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&fM(p,s),p.name=e.createUniqueName(s.name||"mesh_"+t),Ei(p,s),g.extensions&&ys(i,p,g),e.assignFinalMaterial(p),f.push(p)}for(let u=0,m=f.length;u<m;u++)e.associations.set(f[u],{meshes:t,primitives:u});if(f.length===1)return s.extensions&&ys(i,f[0],s),f[0];let d=new Qe;s.extensions&&ys(i,d,s),e.associations.set(d,{meshes:t});for(let u=0,m=f.length;u<m;u++)d.add(f[u]);return d})}loadCamera(t){let e,n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Pe(ep.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new Kn(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Ei(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let i=0,s=e.joints.length;i<s;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let f=o[l];if(f){a.push(f);let d=new Rt;s!==null&&d.fromArray(s.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[l])}return new pa(a,c)})}loadAnimation(t){let e=this.json,n=this,i=e.animations[t],s=i.name?i.name:"animation_"+t,o=[],a=[],c=[],l=[],h=[];for(let f=0,d=i.channels.length;f<d;f++){let u=i.channels[f],m=i.samplers[u.sampler],v=u.target,g=v.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,y=i.parameters!==void 0?i.parameters[m.output]:m.output;v.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(m),h.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(f){let d=f[0],u=f[1],m=f[2],v=f[3],g=f[4],p=[];for(let y=0,_=d.length;y<_;y++){let x=d[y],P=u[y],T=m[y],E=v[y],R=g[y];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();let w=n._createAnimationTracks(x,P,T,E,R);if(w)for(let M=0;M<w.length;M++)p.push(w[M])}return new Ta(s,void 0,p)})}createNodeMesh(t){let e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(t){let e=this.json,n=this,i=e.nodes[t],s=n._loadNodeShallow(t),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),c]).then(function(l){let h=l[0],f=l[1],d=l[2];d!==null&&h.traverse(function(u){u.isSkinnedMesh&&u.bind(d,mM)});for(let u=0,m=f.length;u<m;u++)h.add(f[u]);return h})}_loadNodeShallow(t){let e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let s=e.nodes[t],o=s.name?i.createUniqueName(s.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(t)});return c&&a.push(c),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(t)}).forEach(function(l){a.push(l)}),this.nodeCache[t]=Promise.all(a).then(function(l){let h;if(s.isBone===!0?h=new qr:l.length>1?h=new Qe:l.length===1?h=l[0]:h=new xe,h!==l[0])for(let f=0,d=l.length;f<d;f++)h.add(l[f]);if(s.name&&(h.userData.name=s.name,h.name=o),Ei(h,s),s.extensions&&ys(n,h,s),s.matrix!==void 0){let f=new Rt;f.fromArray(s.matrix),h.applyMatrix4(f)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],i=this,s=new Qe;n.name&&(s.name=i.createUniqueName(n.name)),Ei(s,n),n.extensions&&ys(e,s,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,f=c.length;h<f;h++)s.add(c[h]);let l=h=>{let f=new Map;for(let[d,u]of i.associations)(d instanceof dn||d instanceof Fe)&&f.set(d,u);return h.traverse(d=>{let u=i.associations.get(d);u!=null&&f.set(d,u)}),f};return i.associations=l(s),s})}_createAnimationTracks(t,e,n,i,s){let o=[],a=t.name?t.name:t.uuid,c=[];$i[s.path]===$i.weights?t.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch($i[s.path]){case $i.weights:l=xi;break;case $i.rotation:l=yi;break;case $i.position:case $i.scale:l=_i;break;default:n.itemSize===1?l=xi:l=_i;break}let h=i.interpolation!==void 0?lM[i.interpolation]:$s,f=this._getArrayFromAccessor(n);for(let d=0,u=c.length;d<u;d++){let m=new l(c[d]+"."+$i[s.path],e.array,f,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=$u(e.constructor),i=new Float32Array(e.length);for(let s=0,o=e.length;s<o;s++)i[s]=e[s]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let i=this instanceof yi?Ku:Uc;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function gM(r,t,e){let n=t.attributes,i=new bn;if(n.POSITION!==void 0){let a=e.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),a.normalized){let h=$u(_r[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=t.targets;if(s!==void 0){let a=new I,c=new I;for(let l=0,h=s.length;l<h;l++){let f=s[l];if(f.POSITION!==void 0){let d=e.json.accessors[f.POSITION],u=d.min,m=d.max;if(u!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(u[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(u[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(u[2]),Math.abs(m[2]))),d.normalized){let v=$u(_r[d.componentType]);c.multiplyScalar(v)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;let o=new fn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function nm(r,t,e){let n=t.attributes,i=[];function s(o,a){return e.getDependency("accessor",o).then(function(c){r.setAttribute(a,c)})}for(let o in n){let a=Zu[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(t.indices!==void 0&&!r.index){let o=e.getDependency("accessor",t.indices).then(function(a){r.setIndex(a)});i.push(o)}return Kt.workingColorSpace!==ze&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Kt.workingColorSpace}" not supported.`),Ei(r,t),gM(r,t,e),Promise.all(i).then(function(){return t.targets!==void 0?uM(r,t.targets,e):r})}function sm(r){let t=new Map,e=new Map,n=r.clone();return rm(r,n,function(i,s){t.set(s,i),e.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let s=i,o=t.get(i),a=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=a.map(function(c){return e.get(c)}),s.bind(s.skeleton,s.bindMatrix)}),n}function rm(r,t,e){e(r,t);for(let n=0;n<r.children.length;n++)rm(r.children[n],t.children[n],e)}var Nc=["Sword_Regular_A",.03,.19,.31,.43],kc=["Sword_Regular_B",0,.17,.3,.53],Ju=["Sword_Regular_C",.05,.3,.7,1.05],Qu=["Sword_Attack",.14,.33,.5,.9],xo=["Sword_Heavy_Combo",1.85,2.35,2.78,3.45],tf=["Sword_Heavy_Combo",.05,.2,.64,.95],Fc={mage:{slash1:Nc,slash2:kc,slash3:Ju,slash4:Qu,cleave:xo,flurry:["mage_flurry",0,.12,.68,1.12],stinger:["mage_stinger",0,.26,.5,1],launcher:["mage_launcher",0,.2,.36,1],wideArc:tf,airSlash1:Nc,airSlash2:kc,airSpin:["Sword_Regular_C",.1,.2,.62,.85],airSlam:["mage_airslam",0,.24,.32,1.05],finish:xo,parry:["mage_parry",0,.1,.3,.6],castBolt:["mage_bolt",0,.2,.3,.9],castWave:["mage_wave",0,.17,.36,.76],castPull:["mage_pull",0,.2,.4,1],castSky:["mage_sky",0,.28,.4,1.1],castStorm:["mage_storm",0,.5,.6,1.2],nova:["mage_nova",0,.24,.32,1.15],mend:["mage_mend",0,.7,1,1.4],sweepRight:Nc,sweepLeft:kc,whirl:Ju,thrust:["mage_stinger",0,.26,.4,1],raise:["mage_launcher",0,.2,.36,1],slam:Qu,spin:tf,burst:["mage_nova",0,.24,.32,1.15],cast:["mage_bolt",0,.2,.3,.9]},captain:{sweepRight:Qu,sweepLeft:kc,rising:Nc,turning:Ju,slam:xo,chop:xo,leap:xo,spin:tf,thrust:["mage_stinger",0,.24,.5,1],stab:["mage_stinger",0,.24,.5,1],charge:["captain_charge",0,.3,.9,1.4],bash:["captain_bash",0,.06,.2,.8],shout:["captain_roar",0,.5,1,1.5]}},ef=2.05,vM={walk:["Walk_Loop",1.05],run:["Jog_Fwd_Loop",6.3],sprint:["Sprint_Loop",9.3],back:["jog_back",6.3],left:["jog_left",6.3],right:["jog_right",6.3]},om={...vM,dodge:["dodge_front","dodge_left","dodge_back","dodge_right"],rise:["NinjaJump_Start"],fall:["NinjaJump_Idle_Loop"],land:["NinjaJump_Land"],thrown:["Hit_Knockback"],stand:["LayToIdle"],dead:["Death01"]},Oc={mage:{...om,idle:["mage_idle"],ward:["mage_guard"],stagger:["Hit_Chest"],stunned:["captain_kneel"]},captain:{...om,idle:["captain_idle"],idle2:["captain_idle2"],ward:["captain_idle"],stagger:["Idle_Shield_Break"],stunned:["captain_kneel"]}};var _s=1/60,xM=14,nf=5,yM=1.2,am=.17,Ln=new I,yo=new I,ji=new I,sf=new Rt,zc=class{constructor(t,e){this.body=t,this.spec=e;let{cols:n,rows:i}=e,s=n*i;this.p=new Float32Array(s*3),this.q=new Float32Array(s*3),this.pins=[],this.start=new Float32Array(s*3);let o=new I(...e.centre);for(let c=0;c<n;c++){let{bone:l,at:h}=e.top(e.closed?c/n:c/(n-1));Ln.set(...h),this.pins.push({bone:t.bone(l),at:Ln.clone().applyMatrix4(sf.copy(t.rest(l)).invert())});let f=Ln.clone().sub(o).setY(0);for(let d=0;d<i;d++){let u=d/(i-1),m=(d*n+c)*3;this.start[m]=o.x+f.x*(1+u*e.flare),this.start[m+1]=Ln.y-u*e.drop,this.start[m+2]=o.z+f.z*(1+u*e.flare)-u*(e.back||0)}}let a=n*(i-1)*3;this.long=Math.hypot(...[0,1,2].map(c=>this.start[a+c]-this.start[c]))*t.scale,this.links=this.weave(),this.limbs=e.limbs.map(([c,l,h])=>({from:t.bone(c),to:t.bone(l),radius:h*t.scale})),e.around&&(this.ways=Array.from({length:n},(c,l)=>{let h=this.start[l*3+2]-o.z;return new I(this.start[l*3]-o.x,0,h>0?h*.1:h).normalize()}),this.far=new Float32Array(n*2),this.marks=new Float32Array(this.limbs.length*nf*4)),this.mesh=this.build(),this.fresh=!0,this.left=0,this.time=0,this.lastAt=new I,this.lastYaw=0}weave(){let{cols:t,rows:e,closed:n}=this.spec,i=[],s=(o,a,c)=>{let l=Math.hypot(...[0,1,2].map(h=>this.start[o*3+h]-this.start[a*3+h]))*this.body.scale;i.push([o*3,a*3,l,c])};for(let o=0;o<e;o++)for(let a=0;a<t;a++){let c=o*t+a,l=a+1<t?c+1:n?o*t:-1;o+1<e&&s(c,c+t,1),o&&l>=0&&s(c,l,.8),o+1<e&&l>=0&&s(c,l+t,.25),o+2<e&&s(c,c+t*2,.35),o&&!n&&a+3<t&&s(c,c+3,.6)}return i}build(){let{spec:t}=this,{cols:e,rows:n,closed:i,colour:s,trim:o}=t,a=new he;a.setAttribute("position",new Ot(new Float32Array(this.p.length),3).setUsage(Be)),a.setAttribute("normal",new Ot(new Float32Array(this.p.length),3).setUsage(Be));let c=new Float32Array(this.p.length),l=new xt(s),h=new xt(o),f=new xt;for(let m=0;m<e*n;m++){let v=m>=e*(n-1)||!i&&(m%e===0||m%e===e-1),g=t.around&&m%2===0?.72:1;(v?h:f.copy(l).multiplyScalar(g)).toArray(c,m*3)}a.setAttribute("color",new Ot(c,3));let d=[];for(let m=0;m+1<n;m++)for(let v=0;v<(i?e:e-1);v++){let g=m*e+v,p=m*e+(v+1)%e;d.push(g,g+e,p,p,g+e,p+e)}a.setIndex(d),this.material=An(new tn({vertexColors:!0,roughness:.9,side:le}),{key:"arena-cloth"});let u=new Dt(a,this.material);return u.frustumCulled=!1,u.castShadow=u.receiveShadow=!0,this.body.group.add(u),u}update(t){let{group:e}=this.body;this.time+=t;let n=this.lastAt.distanceTo(e.position);for(this.fresh||n>3?this.reset():t>0&&this.follow(),this.lastAt.copy(e.position),this.lastYaw=e.rotation.y,this.pin(),this.left=Math.min(this.left+t,_s*2.5);this.left>=_s;)this.left-=_s,this.step();this.write()}reset(){this.fresh=!1;let{group:t,scale:e}=this.body;for(let n=0;n<this.p.length;n+=3)Ln.fromArray(this.start,n).multiplyScalar(e).applyMatrix4(t.matrixWorld).toArray(this.p,n);this.q.set(this.p)}follow(){let{group:t}=this.body,e=1-this.spec.loose;Ln.copy(t.position).sub(this.lastAt).multiplyScalar(e);let n=t.rotation.y-this.lastYaw;n=Math.atan2(Math.sin(n),Math.cos(n))*e;let i=Math.sin(n),s=Math.cos(n);for(let o of[this.p,this.q])for(let a=0;a<o.length;a+=3){let c=o[a]-this.lastAt.x,l=o[a+2]-this.lastAt.z;o[a]=this.lastAt.x+c*s+l*i+Ln.x,o[a+1]+=Ln.y,o[a+2]=this.lastAt.z-c*i+l*s+Ln.z}}pin(){this.pins.forEach(({bone:t,at:e},n)=>{Ln.copy(e).applyMatrix4(t.matrixWorld).toArray(this.p,n*3),Ln.toArray(this.q,n*3)}),this.ceiling=0;for(let t=0;t<this.pins.length;t++)this.ceiling=Math.max(this.ceiling,this.p[t*3+1]-.04);for(let t of this.limbs)t.a=(t.a||new I).setFromMatrixPosition(t.from.matrixWorld),t.b=(t.b||new I).setFromMatrixPosition(t.to.matrixWorld)}step(){let{p:t,q:e,spec:n,links:i}=this,{cols:s}=n,o=1-(n.drag||.035),a=this.body.group.position.y+.03,c=Math.sin(this.time*1.7)*.4+Math.sin(this.time*3.1)*.25;for(let l=s*3;l<t.length;l+=3){for(let h=0;h<3;h++){let f=yt((t[l+h]-e[l+h])*o,-.22,.22);e[l+h]=t[l+h],t[l+h]+=f}t[l+1]-=xM*_s*_s,t[l]+=c*_s*_s}for(let l=0;l<5;l++){for(let[h,f,d,u]of i){let m=t[f]-t[h],v=t[f+1]-t[h+1],g=t[f+2]-t[h+2],p=Math.sqrt(m*m+v*v+g*g)||1e-6,y=h<s*3,_=f<s*3;if(y&&_)continue;let x=(p-d)/p*u,P=y?0:_?1:.5;t[h]+=m*x*P,t[h+1]+=v*x*P,t[h+2]+=g*x*P;let T=1-P;t[f]-=m*x*T,t[f+1]-=v*x*T,t[f+2]-=g*x*T}(l===2||l===4)&&(this.collide(a),this.ways&&this.enclose())}this.tether()}tether(){let{p:t,spec:e}=this,{cols:n,rows:i}=e;for(let s=n*3;s<t.length;s+=3){let o=s/3,a=o/n|0,c=o%n*3,l=this.long*a*yM/(i-1),h=t[s]-t[c],f=t[s+1]-t[c+1],d=t[s+2]-t[c+2],u=l/(Math.hypot(h,f,d)||1);u>=1||(t[s]=t[c]+h*u,t[s+1]=t[c+1]+f*u,t[s+2]=t[c+2]+d*u)}}collide(t){let{p:e,limbs:n}=this;for(let i=this.spec.cols*3;i<e.length;i+=3){for(let{a:s,b:o,radius:a}of n){yo.copy(o).sub(s),ji.fromArray(e,i).sub(s);let c=yt(yo.dot(ji)/yo.lengthSq());ji.addScaledVector(yo,-c);let l=ji.length();l>=a||l<1e-5||(ji.multiplyScalar(a/l-1),e[i]+=ji.x,e[i+1]+=ji.y,e[i+2]+=ji.z)}e[i+1]=yt(e[i+1],t,this.ceiling)}}enclose(){let{p:t,ways:e,marks:n,far:i,limbs:s,spec:o}=this,{cols:a}=o,c=0;for(let{a:d,b:u,radius:m}of s)for(let v=0;v<nf;v++)yo.copy(d).lerp(u,v/(nf-1)).toArray(n,c),n[c+3]=m,c+=4;let l=this.body.group.rotation.y,h=Math.sin(l),f=Math.cos(l);for(let d=0;d<a;d++)i[d*2]=e[d].x*f+e[d].z*h,i[d*2+1]=e[d].z*f-e[d].x*h;for(let d=a*3;d<t.length;d+=3){let u=d/3%a*2,m=i[u],v=i[u+1],g=t[d]*m+t[d+2]*v,p=0;for(let y=0;y<n.length;y+=4){let _=Math.abs(n[y+1]-t[d+1]);if(_>am)continue;let x=n[y]*m+n[y+2]*v+n[y+3]*(1-.5*_/am)-g;x>p&&(p=x)}t[d]+=m*p,t[d+2]+=v*p}}write(){let{geometry:t}=this.mesh,e=t.attributes.position,{group:n}=this.body;n.updateMatrixWorld(),sf.copy(n.matrixWorld).invert();for(let i=0;i<this.p.length;i+=3)Ln.fromArray(this.p,i).applyMatrix4(sf).toArray(e.array,i);this.ways&&this.fold(e.array),e.needsUpdate=!0,t.computeVertexNormals()}fold(t){let{cols:e,rows:n}=this.spec;for(let i=e*3;i<t.length;i+=3){let s=i/3,o=(s%2?.022:-.004)*(s/e|0)/(n-1),a=this.ways[s%e];t[i]+=a.x*o,t[i+2]+=a.z*o}}remove(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.material.dispose()}};var _o=28,cm=.14,lm=4,Bc=class{constructor(t,e){this.places=[],this.colour=new xt(...e);let n=new he;this.at=new Ot(new Float32Array(_o*6),3).setUsage(Be),this.col=new Ot(new Float32Array(_o*6),3).setUsage(Be),n.setAttribute("position",this.at),n.setAttribute("color",this.col);let i=[];for(let s=0;s<_o-1;s++)i.push(s*2,s*2+1,s*2+2,s*2+2,s*2+1,s*2+3);n.setIndex(i),this.mesh=new Dt(n,new Oe({vertexColors:!0,transparent:!0,blending:Ze,side:le,depthWrite:!1})),this.mesh.frustumCulled=!1,this.mesh.visible=!1,t.add(this.mesh)}update(t,e,n,i){let{places:s}=this;for(let a of s)a.age+=i;let o=s[0];if(t&&i>0){if(o&&o.age<=i*1.5){let a=n.distanceTo(e),c={base:o.base.clone(),tip:o.tip.clone()};for(let l=1;l<lm;l++){let h=l/lm,f=c.base.clone().lerp(e,h),d=c.tip.clone().lerp(n,h);d.sub(f).setLength(a).add(f),s.unshift({base:f,tip:d,age:i*(1-h)})}}s.unshift({base:e.clone(),tip:n.clone(),age:0})}for(;s.length>_o||s.length&&s[s.length-1].age>cm;)s.pop();if(this.mesh.visible=s.length>1,!!this.mesh.visible){for(let a=0;a<_o;a++){let c=s[Math.min(a,s.length-1)];c.base.toArray(this.at.array,a*6),c.tip.toArray(this.at.array,a*6+3);let l=Math.max(0,1-c.age/cm)**1.5;for(let h=0;h<3;h++)this.col.array[a*6+h]=this.colour.toArray()[h]*l*.12,this.col.array[a*6+3+h]=this.colour.toArray()[h]*l}this.at.needsUpdate=this.col.needsUpdate=!0}}remove(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}};var _M="assets/combat/",MM=/^(thigh|calf|foot|ball)/,bM=1.5,wM=1.3,SM=.35,TM=.3,rf=.5,hm=1.1,Mo={};async function mm(){let r=new Dc,t=["mage","captain","clips"],e=await Promise.all(t.map(n=>r.loadAsync(`${_M}${n}.glb`)));t.forEach((n,i)=>Mo[n]=e[i]),Mo.byName=new Map(Mo.clips.animations.map(n=>[n.name,n]))}var of=class{constructor(t){this.bones=new Map,t.traverse(e=>{e.isBone&&this.bones.set(e.name,{bone:e,legs:MM.test(e.name),turn:e.quaternion.clone(),place:e.position.clone(),oldTurn:e.quaternion.clone(),oldPlace:e.position.clone()})}),this.readers=new Map,this.q=new $e}reader(t){if(!this.readers.has(t)){let e=Mo.byName.get(t),n=e.tracks.map(i=>{let s=i.name.lastIndexOf(".");return{to:this.bones.get(i.name.slice(0,s)),turns:i.name.endsWith("quaternion"),at:i.createInterpolant()}});this.readers.set(t,{length:e.duration,tracks:n.filter(i=>i.to)})}return this.readers.get(t)}read(t,e,n="all",i=!1){let{length:s,tracks:o}=this.reader(t),a=i?(e%s+s)%s:yt(e,0,s);for(let{to:c,turns:l,at:h}of o){if(n!=="all"&&c.legs!==(n==="legs"))continue;let f=h.evaluate(a);l?c.turn.set(f[0],f[1],f[2],f[3]):c.place.set(f[0],f[1],f[2])}}hold(){for(let t of this.bones.values())t.oldTurn.copy(t.bone.quaternion),t.oldPlace.copy(t.bone.position)}show(t){for(let e of this.bones.values())e.bone.quaternion.copy(e.oldTurn).slerp(e.turn,t),e.bone.position.copy(e.oldPlace).lerp(e.place,t)}},af=class{constructor(t,e){this.look=e,this.group=new Qe,this.lean=new Qe,this.group.add(this.lean),this.model=sm(Mo[e.file].scene),this.scale=e.scale,this.restPose=new Map,this.model.updateMatrixWorld(!0),this.model.traverse(i=>i.isBone&&this.restPose.set(i.name,i.matrixWorld.clone())),this.model.scale.setScalar(e.scale),this.lean.add(this.model),this.materials=[];let n=new Map;this.model.traverse(i=>{i.isMesh&&(n.has(i.material)||n.set(i.material,this.dress(i.material)),i.material=n.get(i.material),i.castShadow=i.receiveShadow=!i.material.isMeshBasicMaterial,i.frustumCulled=!1)}),this.rig=new of(this.model),this.tip=this.holdPoint("hand_r",e.tip),this.heel=this.holdPoint("hand_r",.25),this.staffHead=e.staffTip?this.holdPoint("hand_l",e.staffTip):this.tip,this.cloths=e.cloths.map(i=>new zc(this,i));for(let i of this.cloths)this.materials.push(i.material);this.trail=new Bc(t.scene,e.trail),this.at=new I,this.from=new I,this.lying=0,this.key="",this.fade=0,this.fadeFor=.001,this.stride=0,this.time=0,this.flashT=0,this.flashFor=1,this.flashColour=new xt,t.scene.add(this.group)}bone(t){return this.rig.bones.get(t).bone}rest(t){return this.restPose.get(t)}holdPoint(t,e){let n=new xe;return n.position.set(t==="hand_r"?-.03:.03,.1,e),this.model.getObjectByName(t).add(n),n}dress(t){if(t.name==="Glow")return new Oe({color:new xt(...this.look.glow)});let e=An(t.clone(),{key:"arena-body"});return this.materials.push(e),e}flash(t,e=.12){this.flashColour.set(...t),this.flashT=this.flashFor=e}knows(t){return!!Fc[this.look.file][t]}weaponTip(t){return this.tip.getWorldPosition(t)}staffTip(t){return this.staffHead.getWorldPosition(t)}remove(){this.group.removeFromParent(),this.fallen?.mesh.removeFromParent(),this.trail.remove();for(let t of this.cloths)t.remove();this.model.traverse(t=>t.isSkinnedMesh&&t.skeleton.dispose());for(let t of this.materials)t.dispose()}update(t,e,n){this.time+=n;let{old:i,state:s}=t,{group:o,look:a}=this;o.position.set(Ut(i.x,t.x,e),Ut(i.y,t.y,e),Ut(i.z,t.z,e)),o.position.y+=this.hop(t,(e-1)*We),o.rotation.y=i.yaw+ne(i.yaw,t.yaw)*e;let c=(e-1)*We;this.choose(t,c,n),this.fade=Math.min(1,this.fade+n/this.fadeFor),this.rig.show(this.fade*this.fade*(3-2*this.fade)),this.tilt(t,n),t.shield===!1&&!this.fallen&&this.dropShield(),this.fallen&&this.fallShield(n),this.more?.(t,n),o.updateMatrixWorld(!0);for(let f of this.cloths)f.update(n);let l=s==="move"&&t.phase==="active"&&a.blades.includes(t.move.clip);this.trail.update(l,this.heel.getWorldPosition(this.from),this.tip.getWorldPosition(this.at),n),this.flashT=Math.max(0,this.flashT-n);let h=this.flashT>0?this.flashT/this.flashFor:0;for(let f of this.materials)f.emissive.copy(this.flashColour).multiplyScalar(h)}hop(t,e){let{move:n,phase:i}=t;if(t.state!=="move"||!n.leap||i!=="windup")return 0;let s=yt((t.phaseT+e-n.crouch)/(n.windup-n.crouch));return 4*wM*s*(1-s)}turnInto(t,e){if(this.key===t)return;let n=this.key==="";this.key=t,this.rig.hold(),this.fade=n?1:0,this.fadeFor=Math.max(.02,e)}choose(t,e,n){let{rig:i,look:s}=this,{state:o}=t,a=Oc[s.file],c=this.gait(t,n),l=o==="move"&&Fc[s.file][t.move.clip];if(l){let{move:h,phase:f}=t;(this.move!==h||t.moveT<this.moveT)&&(this.key=this.key&&"again"),this.move=h,this.moveT=t.moveT,this.turnInto("move",Math.min(.12,h.windup*.6)),i.read(l[0],this.cutTime(l,h,f,Math.max(0,t.phaseT+e))),t.airborne||h.air?i.read(a.fall[0],this.time,"legs",!0):c&&f!=="windup"&&i.read(c,this.stride,"legs",!0);return}if(this.move=null,o==="dead")this.turnInto("dead",.1),i.read(a.dead[0],t.stateT+e);else if(!this.thrown(t,e))if(o==="blink"){let h=Math.round((t.dodge||0)/(Math.PI/2)),f=a.dodge[(h+4)%4];this.turnInto("dodge"+h,.04),i.read(f,TM*Math.max(0,t.stateT+e)/C.mage.blink.time)}else if(o==="stunned")this.turnInto("stunned",.2),i.read(a.stunned[0],this.time,"all",!0);else if(o==="stagger")this.turnInto("stagger",.06),i.read(a.stagger[0],t.stateT+e);else if(t.gesture){let{clip:h,t:f,time:d}=t.gesture,[u,,m,,v]=Fc[s.file][h];this.turnInto(h,.05),i.read(u,Ut(m,v,yt((f+e)/d))),c&&i.read(c,this.stride,"legs",!0)}else if(o==="ward")this.turnInto(c?"ward-walk":"ward",.07),i.read(a.ward[0],this.time,"all",!0),c&&i.read(c,this.stride,"legs",!0);else if(t.airborne){let h=(t.vy||0)>0;this.turnInto(h?"rise":"fall",h?.06:.2),h?i.read(a.rise[0],.25+t.stateT):i.read(a.fall[0],this.time,"all",!0)}else t.landT<SM&&!c?(this.turnInto("land",.05),i.read(a.land[0],t.landT+e)):(this.turnInto(c||"idle",.16),c?i.read(c,this.stride,"all",!0):i.read((t.shield===!1&&a.idle2?a.idle2:a.idle)[0],this.time,"all",!0))}thrown(t,e){let{rig:n}=this,i=Oc[this.look.file],s=t.state==="stunned"||t.state==="stagger";if(t.airborne&&s)return this.lying=1,this.turnInto("thrown",.08),n.read(i.thrown[0],.3+.05*Math.sin(this.time*5)),!0;if(!this.lying)return!1;let o=t.landT+e;if(!s||!(o<rf+hm))return this.lying=0,!1;if(o<rf)this.turnInto("lying",.05),n.read(i.thrown[0],Math.min(.83,.4+o));else{this.turnInto("standing",.1);let{length:a}=n.reader(i.stand[0]);n.read(i.stand[0],(o-rf)/hm*a)}return!0}cutTime(t,e,n,i){let[,s,o,a,c]=t;if(n==="windup"){if(e.crouch){let f=yt((i-e.crouch)/Math.max(.01,e.windup-e.crouch));return i<e.crouch?Ut(s,ef,i/e.crouch):Ut(ef,o,f)}let h=yt(i/e.windup);return Ut(s,o,1-(1-h)**2)}if(n==="active")return Ut(o,a,yt(i/e.active));let l=yt(i/e.recovery);return Ut(a,c,l*l*(1.6-.6*l))}gait(t,e){let n=Math.hypot(t.vx,t.vz);if(n<.35)return"";let i=Oc[this.look.file],s=ne(t.yaw,Math.atan2(t.vx,t.vz)),o=Math.abs(s),a="walk";o>2.3?a="back":o>.95?a=s>0?"left":"right":n>(this.running?2.4:3)&&(a="run"),this.running=a==="run";let[c,l]=i[a];return this.stride+=e*Math.min(bM,n/(l*this.look.scale)),c}tilt(t,e){let{lean:n}=this,i=Math.hypot(t.vx,t.vz),s=t.state==="free"?Math.min(.2,i*.012):0,o=0;t.state==="stunned"&&!this.lying&&(o=.04*Math.sin(this.time*2.1)),n.rotation.x=en(n.rotation.x,s,12,e),n.rotation.z=en(n.rotation.z,o,12,e)}dropShield(){let t=this.model.getObjectByName("shield");t&&(this.group.parent.attach(t),this.fallen={mesh:t,vy:2.4,t:0})}fallShield(t){let{mesh:e}=this.fallen,n=this.group.position.y+.1;e.position.y<=n&&this.fallen.vy<=0||(this.fallen.vy-=14*t,e.position.y=Math.max(n,e.position.y+this.fallen.vy*t),e.position.x+=Math.cos(this.group.rotation.y)*t*1.6,e.position.z-=Math.sin(this.group.rotation.y)*t*1.6,this.fallen.t+=t,e.quaternion.slerp(EM,1-Math.exp(-6*t)))}},EM=new $e().setFromEuler(new rn(-Math.PI/2,0,.4)),AM=(r,t,e,n)=>i=>{let s=n+i*(Math.PI*2-n*2);return{bone:"pelvis",at:[Math.sin(s)*r,e,Math.cos(s)*t-.02]}},um=(r,t,e)=>n=>{let i=n*2-1;return{bone:"spine_03",at:[-i*r,t+.03*(1-i*i),-.075-e*(1-i*i)]}},Hc=(r,t)=>["l","r"].flatMap(e=>[[`thigh_${e}`,`calf_${e}`,r],[`calf_${e}`,`foot_${e}`,t]]),RM=r=>["l","r"].map(t=>[`foot_${t}`,`ball_${t}`,r]),fm=r=>[["pelvis","spine_03",r],["spine_03","neck_01",r]],CM=8357780,dm=2903958,pm=6558994,IM={mage:{file:"mage",scale:1.03,tip:1.08,staffTip:1.02,glow:[1.1,2.8,6.5],trail:[.5,1.1,2.6],blades:["slash1","slash2","slash3","slash4","flurry","cleave","stinger","launcher","wideArc","airSlash1","airSlash2","airSpin","airSlam","finish","parry","sweepRight","sweepLeft","whirl","thrust","raise","slam","spin"],cloths:[{cols:27,rows:9,top:AM(.165,.145,1.05,.35),centre:[0,1,-.02],drop:.93,flare:1.3,colour:CM,trim:dm,around:!0,limbs:[...Hc(.115,.1),...RM(.08)],loose:.2},{cols:9,rows:9,top:um(.17,1.49,.05),centre:[0,1.4,.2],drop:1.25,flare:.55,colour:5397355,trim:dm,limbs:[...fm(.2),...Hc(.24,.24)],loose:.2}]},captain:{file:"captain",scale:1.28,tip:1.28,glow:[6,1.1,.25],trail:[1.6,.5,.25],blades:["sweepRight","sweepLeft","rising","turning","slam","chop","leap","spin","thrust","stab"],cloths:[{cols:9,rows:9,top:um(.21,1.47,.07),centre:[0,1.4,.2],drop:1.2,flare:.6,colour:pm,trim:2755851,limbs:[...fm(.2),...Hc(.16,.13)],loose:.35},{cols:4,rows:6,top:r=>({bone:"pelvis",at:[.09-r*.18,1.03,.16]}),centre:[0,1,-.3],drop:.62,flare:.15,colour:pm,trim:2755851,limbs:Hc(.12,.1),loose:.25}]}};function cf(r,t){let e=new af(t,IM[r]);return r==="mage"&&PM(e),e}function PM(r){let t=new Dt(new vi(.075,16,12),new Oe({color:new xt(1.1,2.8,6.5)}));r.staffHead.add(t);let e=new vi(1.35,40,12,0,Math.PI*2,0,.86),n=new Float32Array(e.attributes.position.count*3);for(let s=0;s<n.length/3;s++)n.fill(.1+.9*(1-e.attributes.uv.getY(s))**5,s*3,s*3+3);e.setAttribute("color",new Ot(n,3)),e.rotateX(Math.PI/2);let i=new Dt(e,new Oe({color:new xt(.6,1.6,4.2),vertexColors:!0,transparent:!0,opacity:0,blending:Ze,side:le,depthWrite:!1}));i.position.set(0,1.1,-.3),r.group.add(i),r.more=(s,o)=>{let a=s.state==="ward",c=i.material;c.opacity=en(c.opacity,a?s.stateT<.18?1:.55:0,24,o),i.visible=c.opacity>.01;let l=s.state==="move"||!!s.gesture;t.scale.setScalar(en(t.scale.x,l?1.4:1,14,o))}}var Xt=r=>document.querySelector(r),Ms=(r,t)=>gn.has(r)&&Number.isFinite(+gn.get(r))?+gn.get(r):t,z=window.ARENA={state:"load",options:{soldiers:Ms("soldiers",C.arena.soldiers),elite:Ms("elite",1),god:Ms("god",0),speed:Ms("speed",1),bot:Ms("bot",0),areas:Ms("areas",0)},elites:[],bodies:new Map,rng:ps(1),ground:()=>0,keepInside(r){let t=Math.hypot(r.x,r.z),e=C.arena.radius-r.radius;t<=e||(r.x*=e/t,r.z*=e/t)}};function LM(r){let t=new Zn(new Uint16Array([Vh.toHalfFloat(-900)]),1,1,ar,Tn);t.needsUpdate=!0,Nt.tHorizon.value=t,Nt.uSunDir.value.set(-.62,.62,.42).normalize(),Nt.uSunCol.value.setRGB(1,.8,.58),Nt.uSunI.value=1.7,Nt.uAmb.value.setRGB(.3,.33,.42);let e=C.arena.radius.toFixed(2),n=An(new tn({roughness:.92}),{key:"arena-floor",fMap:`{
      vec2 q = wPos.xz;
      float r = length(q);
      float n = texture2D(tNoise2, q * .045).r, m = texture2D(tNoise2, q * .31).g;
      vec3 stone = mix(vec3(.17, .155, .135), vec3(.27, .245, .21), n) * (.7 + .5 * m);
      float ring = floor(r / 2.5), turn = atan(q.x, q.y) / 6.2832 * max(6., floor(ring * 6.));
      float gap = min(abs(fract(r / 2.5) - .5) < .488 ? 1. : 0., abs(fract(turn + ring * .37) - .5) * (r + 1.) * 1. > .03 ? 1. : .0);
      stone *= mix(.55, 1., gap) * (.88 + .2 * fract(sin(ring * 17. + floor(turn + ring * .37) * 5.3) * 43.7));
      vec3 mud = mix(vec3(.07, .058, .045), vec3(.12, .10, .075), n) * (.6 + .6 * m);
      vec3 c = mix(stone, mud, smoothstep(${e}, ${e} + .5, r + (m - .5) * .8));
      c = mix(c, vec3(.42, .30, .14), (1. - smoothstep(.10, .16, abs(r - ${e} + .5))) * .8);
      c = mix(c, vec3(.34, .29, .22), (1. - smoothstep(.05, .09, abs(r - 5.))) * .5);
      diffuseColor.rgb = c;
    }`}),i=new Dt(new ya(400,64).rotateX(-Math.PI/2),n);i.receiveShadow=!0,r.scene.add(i);let s=20,o=An(new tn({color:7169885,roughness:.9}),{key:"arena-post"}),a=new Oi(new Yr(.34,.5,2.6,7),o,s),c=new Rt;z.torchAt=[];for(let l=0;l<s;l++){let h=(l+.5)/s*Math.PI*2,f=Math.sin(h)*(C.arena.radius+1.2),d=Math.cos(h)*(C.arena.radius+1.2);a.setMatrixAt(l,c.makeTranslation(f,1.3,d)),z.torchAt.push([f,2.62,d])}a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1,r.scene.add(a)}async function DM(){let r=z.engine=new Oa(Xt("#c"));r.setQ(Ms("q",Me?-1:1)),r.adaptive=!gn.has("noadapt"),r.dof.on=!1,r.mFog.uniforms.uFogD.value=.0012,await new Promise(n=>setTimeout(n,30)),fp(),dp();let[t]=await Promise.all([mp("assets/mesh/soldier.bin"),mm()]),e=new za(r);LM(r),z.particles=new Ba(r),z.torches=new Ha(r),z.audio=new Va({e:r}),z.audio.int=1,z.events=new Xa,z.loop=new qa(kM,ym),z.input=new Za({active:()=>z.state==="play"||z.state==="over",onTouchMode:n=>document.body.classList.toggle("touch",n)}),(Me||gn.has("touch"))&&z.input.setTouch(!0),z.hits=new $a(z),z.crowd=new nc(z,{engine:r,soldier:t,particles:z.particles,torches:z.torches}),z.camera=new hc(z),z.feel=new _c(z),su(z),z.hud=new wc(z),z.recorder=new Pc(z),z.recorder.ended=WM,z.bot=new Ic(z),z.areas=new Lc(z,Xt("#states"));for(let n of z.crowd.army.c.l)hu(n.mesh);z.tuner=new Cc(Xt("#choices"),z.options,UM),z.tuner.build(Xt("#panel"),{link:VM,close:OM,run:()=>z.state==="menu"?zM():BM(),step:Tm,say:Gc}),GM(),z.events.on("kill",({actor:n})=>n.kind!=="soldier"&&NM(n)),e.update(!0),e.env(),r.scene.environmentIntensity=2.4,r.hemi.intensity=.9,r.shadowSize=34,r.resize(!0),Mr(),z.feel.warmUp(),bo(1/60),bo(1/60),Mr(),bo(1/60),z.state="ready",Xt("#go").disabled=!1,Xt("#go").textContent="Fight",window.READY=!0}function Mr(){let{loop:r,input:t}=z;z.rng=ps(7),r.reset(),r.speed=z.options.speed,t.clear(),t.now=0;for(let e of z.bodies.values())e.remove();if(z.bodies.clear(),z.elites=[],z.mage=new ac(z),z.mage.god=!!z.options.god,z.mage.place(...C.arena.mageStart,Math.PI),z.bodies.set(z.mage,cf("mage",z.engine)),z.options.elite){let e=new cc(z,cu);e.place(...C.arena.eliteStart,0),z.elites.push(e);let n=cf(cu.look,z.engine);hu(n.group),z.bodies.set(e,n)}z.camera.reset(Math.PI),z.director=new lc(z),z.crowd.reset(z.options.soldiers),ym(),r.alpha=1,z.events.emit("restart"),z.recorder.start(),Xt("#over").hidden=!0}function UM(r,t){z.recorder.noteOption(r,t),xm(r,t),Am()}function xm(r,t){r==="bot"?Vc():r==="areas"?(z.areas.show(!!t),wo(0)):r==="speed"?z.loop.speed=t:r==="god"?z.mage.god=!!t:r==="soldiers"?z.crowd.setCount(t):Mr()}function Vc(){z.bot.use(["","weak","strong"][z.recorder.playing?0:z.options.bot])}function NM(r){let t=r.kind==="elite";z.state="over",z.loop.later(1.2,()=>{let{crowd:e,loop:n}=z;Xt("#over h2").textContent=t?`${r.name} has fallen`:"You fell",Xt("#over p").textContent=`${Math.round(n.time)} seconds. ${e.killed} soldiers defeated.`,Xt("#over").hidden=!1,document.exitPointerLock?.()})}function ym(){z.mage.remember();for(let r of z.elites)r.remember();z.crowd.remember()}function kM(r){z.input.now=z.loop.time,z.bot.step(r),z.recorder.step(),z.camera.step(),z.mage.update(r);for(let t of z.elites)t.update(r),FM(z.mage,t);z.director.update(r),z.crowd.update(r),z.input.endStep()}function FM(r,t){if(!r.alive||!t.alive||r.state==="blink"||Math.abs(r.y-t.y)>1.7)return;let e=r.x-t.x,n=r.z-t.z,i=Math.hypot(e,n)||.01,s=r.radius+t.radius;i>=s||(r.x=t.x+e/i*s,r.z=t.z+n/i*s,z.keepInside(r))}var lf=0;function wo(r){let{engine:t,loop:e,camera:n,bodies:i,crowd:s,torches:o,particles:a,feel:c,hud:l,mage:h,audio:f}=z,u=e.pauseT>0?0:r*e.speed*(e.slowT>0?e.slowK:1);lf+=u,Nt.uTime.value=lf,n.update(e.alpha,r);for(let[m,v]of i)v.update(m,e.alpha,u);s.draw(e.alpha,u),o.begin(),z.torchAt.forEach(([m,v,g],p)=>o.add(m,v,g,1.7,p*.137%1)),o.end(),c.update(u,r),Jn.update(u),a.flush(),l.update(r),z.areas.update(),t.shadowFocus.set(h.x,0,h.z),f.update(r,{time:lf,rain:0,high:0,speed:0,crowd:Math.min(1,s.alive/80)*.6,fire:.1}),t.render()}function bo(r){z.state!=="menu"&&z.state!=="load"&&z.state!=="ready"&&z.loop.advance(r),wo(r)}var hf=0;function _m(r){if(requestAnimationFrame(_m),Me&&r-hf<10)return;let t=Math.min(.05,(r-hf)/1e3||.016);hf=r,uf&&z.state==="menu"&&wo(0),uf=!1,!(z.manual||z.state==="load"||z.state==="menu")&&(bo(t),z.engine.frame(t))}function Mm(){if(!z.input.touch)try{Xt("#c").requestPointerLock?.()?.catch?.(()=>{})}catch{}}function bm(){z.state=z.mage.alive&&(!z.elites.length||z.elites[0].alive)?"play":"over",z.audio.start()}function Ji(){Xt("#start").hidden=!0,Xt("#panel").hidden=!0,document.body.classList.remove("tuning"),Xt("#menu").hidden=!0,document.activeElement?.blur(),bm(),z.input.touch?gn.has("test")||pp():Mm()}function wm(){z.recorder.playing&&Im(),Mr(),Ji()}function Qi(){if(z.state!=="play"&&z.state!=="over")return;z.state="menu",z.input.clear();let r=!Xt("#panel").hidden;Xt("#menu").hidden=r,Xt("#run").textContent="Run",document.exitPointerLock?.(),z.audio.on&&z.audio.c.suspend()}function Sm(){z.state!=="play"&&z.state!=="over"&&z.state!=="menu"||(Xt("#panel").hidden=!1,document.body.classList.add("tuning"),Xt("#menu").hidden=!0,Gc(""),z.state!=="menu"&&Qi())}function OM(){Ji()}function zM(){bm(),Xt("#run").textContent="Hold"}function BM(){Qi()}function Tm(){z.state!=="menu"&&Qi(),z.loop.pauseT=0,z.loop.stepOnce(),z.loop.alpha=1,wo(1/60)}function Gc(r){Xt("#note").textContent=r}var HM={soldiers:C.arena.soldiers,elite:1,god:0,speed:1,bot:0,areas:0};function Em(r){let t=new URLSearchParams(r);t.delete("set");for(let[i,s]of Object.entries(HM))z.options[i]===s?t.delete(i):t.set(i,z.options[i]);let e=vr(),n=[t.toString(),e&&`set=${e}`].filter(Boolean).join("&");return location.pathname+(n?`?${n}`:"")}var VM=()=>location.origin+Em(""),gm=0;function Am(){clearTimeout(gm),gm=setTimeout(()=>{z.recorder.playing||history.replaceState(null,"",Em(location.search))},300)}var uf=!1;function GM(){let r=xr(gn.get("set"));vs(()=>{Am(),uf=!0});let t=xs().length;Xt("#linked").hidden=!t&&!r.length,Xt("#linked").textContent=`This link changes ${t} ${t===1?"number":"numbers"}.${r.length?` It also has ${r.length} that this version does not know.`:""}`,z.areas.show(!!z.options.areas),Vc()}var ff=null,Rm=null;function Cm(r){z.bot.use("");try{z.recorder.play(r)}catch(t){Gc(t.message),Vc();return}Rm=r,ff||={...z.options},Object.assign(z.options,r.options),Mr(),z.tuner.show(),Ji(),z.hud.say("Recording",1.5)}function Im(){z.recorder.stop(),Object.assign(z.options,ff),ff=null,Vc(),z.tuner.show()}function WM(){Im(),z.hud.say("End of the recording",2),Qi()}var Pm=()=>z.recorder.playing||z.recorder.tape||Rm;function qM(){let r=document.createElement("a");r.href=URL.createObjectURL(new Blob([JSON.stringify(Pm())],{type:"application/json"})),r.download="arena-fight.json",r.click(),setTimeout(()=>URL.revokeObjectURL(r.href),1e3)}Xt("#numbers").onclick=Sm;Xt("#repeat").onclick=()=>Cm(Pm());Xt("#save").onclick=qM;Xt("#open-fight").onclick=()=>Xt("#file").click();Xt("#file").onchange=async r=>{let[t]=r.target.files;if(r.target.value="",!!t)try{Cm(JSON.parse(await t.text()))}catch{Gc("This file is not a recording of the arena.")}};Xt("#go").onclick=Ji;Xt("#resume").onclick=Ji;Xt("#open").onclick=Qi;for(let r of document.querySelectorAll(".again"))r.onclick=wm;Xt("#c").addEventListener("mousedown",()=>z.state==="play"&&!document.pointerLockElement&&Mm());Xt("#c").addEventListener("webglcontextlost",r=>{r.preventDefault(),z.manual=!0,Xt("#over h2").textContent="The picture was lost",Xt("#over p").textContent="Your device ran short of graphics memory. Close other tabs, then load this page again.",Xt("#over").hidden=!1});var vm=!1;document.addEventListener("pointerlockchange",()=>{let r=!!document.pointerLockElement;vm&&!r&&z.state==="play"&&Qi(),vm=r});document.addEventListener("visibilitychange",()=>document.hidden&&!gn.has("test")&&Qi());addEventListener("keydown",r=>{r.repeat||!window.READY||(r.code==="Escape"&&(z.state==="menu"?Ji():Qi()),r.code==="KeyT"&&Sm(),r.code==="Period"&&z.state==="menu"&&Tm(),r.code==="Enter"&&r.target.tagName!=="BUTTON"&&(z.state==="ready"?Ji():wm()))});addEventListener("resize",()=>z.engine?.resize());addEventListener("orientationchange",()=>setTimeout(()=>z.engine?.resize(),350));Object.assign(z,{T:C,restart:Mr,frame:bo,draw:wo,play:Ji,applyOption:xm,settings:go,spells:oc});DM().then(()=>requestAnimationFrame(_m)).catch(r=>{console.error(r.stack||r),Xt("#go").textContent="The arena could not be built. Load the page again."});})();
