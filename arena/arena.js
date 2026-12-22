(()=>{var Kd=Object.defineProperty;var $d=(s,t)=>{for(var e in t)Kd(s,e,{get:t[e],enumerable:!0})};/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Jd=0,cu=1,jd=2;var Af=0,Rf=1,kl=2,jn=3,Nn=0,Ve=1,Re=2,Dn=0,Ts=1,Fn=2,lu=3,hu=4,Bl=5,ti=100,Qd=101,tp=102,ep=103,np=104,ip=200,zl=201,sp=202,rp=203,Cc=204,yr=205,op=206,ap=207,cp=208,lp=209,hp=210,up=211,fp=212,dp=213,pp=214,Ic=0,Pc=1,Lc=2,Cs=3,Dc=4,Uc=5,Nc=6,Fc=7,Cf=0,mp=1,gp=2,Un=0,vp=1,xp=2,yp=3,_p=4,Mp=5,bp=6,wp=7,uu="attached",Sp="detached",If=300,Is=301,Ps=302,Oc=303,kc=304,Qo=306,nn=1e3,ni=1001,_r=1002,De=1003,Hl=1004;var ws=1005;var ve=1006,mr=1007;var tn=1008;var fn=1009,Pf=1010,Lf=1011,Mr=1012,Vl=1013,ri=1014,En=1015,vn=1016,Gl=1017,Wl=1018,Ls=1020,Df=35902,Uf=1021,Nf=1022,Ye=1023,Ff=1024,Of=1025,Es=1026,Ds=1027,Ys=1028,Xl=1029,ta=1030,ql=1031;var Yl=1033,So=33776,To=33777,Eo=33778,Ao=33779,Bc=35840,zc=35841,Hc=35842,Vc=35843,Gc=36196,Wc=37492,Xc=37496,qc=37808,Yc=37809,Zc=37810,Kc=37811,$c=37812,Jc=37813,jc=37814,Qc=37815,tl=37816,el=37817,nl=37818,il=37819,sl=37820,rl=37821,Ro=36492,ol=36494,al=36495,kf=36283,cl=36284,ll=36285,hl=36286;var Us=2300,Ns=2301,Ja=2302,fu=2400,du=2401,pu=2402,Tp=2500;var Bf=0,ea=1,Pr=2,Ep=3200,Zl=3201;var zf=0,Ap=1,Si="",Ee="srgb",Ne="srgb-linear",na="linear",ae="srgb";var cs=7680;var mu=519,Rp=512,Cp=513,Ip=514,Hf=515,Pp=516,Lp=517,Dp=518,Up=519,ul=35044,Pi=35048;var gu="300 es",ii=2e3,Co=2001,Ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vu=1234567,gr=Math.PI/180,Fs=180/Math.PI;function An(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ze[s&255]+ze[s>>8&255]+ze[s>>16&255]+ze[s>>24&255]+"-"+ze[t&255]+ze[t>>8&255]+"-"+ze[t>>16&15|64]+ze[t>>24&255]+"-"+ze[e&63|128]+ze[e>>8&255]+"-"+ze[e>>16&255]+ze[e>>24&255]+ze[n&255]+ze[n>>8&255]+ze[n>>16&255]+ze[n>>24&255]).toLowerCase()}function Oe(s,t,e){return Math.max(t,Math.min(e,s))}function Kl(s,t){return(s%t+t)%t}function Np(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Fp(s,t,e){return s!==t?(e-s)/(t-s):0}function vr(s,t,e){return(1-e)*s+e*t}function Op(s,t,e,n){return vr(s,t,1-Math.exp(-e*n))}function kp(s,t=1){return t-Math.abs(Kl(s,t*2)-t)}function Bp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function zp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Hp(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Vp(s,t){return s+Math.random()*(t-s)}function Gp(s){return s*(.5-Math.random())}function Wp(s){s!==void 0&&(vu=s);let t=vu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Xp(s){return s*gr}function qp(s){return s*Fs}function Yp(s){return(s&s-1)===0&&s!==0}function Zp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Kp(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function $p(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),u=o((t+n)/2),f=r((t-n)/2),d=o((t-n)/2),h=r((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":s.set(a*u,c*f,c*d,a*l);break;case"YZY":s.set(c*d,a*u,c*f,a*l);break;case"ZXZ":s.set(c*f,c*d,a*u,a*l);break;case"XZX":s.set(a*u,c*g,c*h,a*l);break;case"YXY":s.set(c*h,a*u,c*g,a*l);break;case"ZYZ":s.set(c*g,c*h,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Tn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function oe(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Vf={DEG2RAD:gr,RAD2DEG:Fs,generateUUID:An,clamp:Oe,euclideanModulo:Kl,mapLinear:Np,inverseLerp:Fp,lerp:vr,damp:Op,pingpong:kp,smoothstep:Bp,smootherstep:zp,randInt:Hp,randFloat:Vp,randFloatSpread:Gp,seededRandom:Wp,degToRad:Xp,radToDeg:qp,isPowerOfTwo:Yp,ceilPowerOfTwo:Zp,floorPowerOfTwo:Kp,setQuaternionFromProperEuler:$p,normalize:oe,denormalize:Tn},Et=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bt=class s{constructor(t,e,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=i,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],d=n[2],h=n[5],g=n[8],v=i[0],m=i[3],p=i[6],y=i[1],b=i[4],x=i[7],P=i[2],T=i[5],E=i[8];return r[0]=o*v+a*y+c*P,r[3]=o*m+a*b+c*T,r[6]=o*p+a*x+c*E,r[1]=l*v+u*y+f*P,r[4]=l*m+u*b+f*T,r[7]=l*p+u*x+f*E,r[2]=d*v+h*y+g*P,r[5]=d*m+h*b+g*T,r[8]=d*p+h*x+g*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=u*o-a*l,d=a*c-u*r,h=l*r-o*c,g=e*f+n*d+i*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=f*v,t[1]=(i*l-u*n)*v,t[2]=(a*n-i*o)*v,t[3]=d*v,t[4]=(u*e-i*c)*v,t[5]=(i*r-a*e)*v,t[6]=h*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ja.makeScale(t,e)),this}rotate(t){return this.premultiply(ja.makeRotation(-t)),this}translate(t,e){return this.premultiply(ja.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ja=new Bt;function Gf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function br(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Jp(){let s=br("canvas");return s.style.display="block",s}var xu={};function dr(s){s in xu||(xu[s]=!0,console.warn(s))}function jp(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Qp(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function tm(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var qt={enabled:!0,workingColorSpace:Ne,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ae&&(s.r=si(s.r),s.g=si(s.g),s.b=si(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ae&&(s.r=As(s.r),s.g=As(s.g),s.b=As(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Si?na:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function si(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function As(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var yu=[.64,.33,.3,.6,.15,.06],_u=[.2126,.7152,.0722],Mu=[.3127,.329],bu=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wu=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);qt.define({[Ne]:{primaries:yu,whitePoint:Mu,transfer:na,toXYZ:bu,fromXYZ:wu,luminanceCoefficients:_u,workingColorSpaceConfig:{unpackColorSpace:Ee},outputColorSpaceConfig:{drawingBufferColorSpace:Ee}},[Ee]:{primaries:yu,whitePoint:Mu,transfer:ae,toXYZ:bu,fromXYZ:wu,luminanceCoefficients:_u,outputColorSpaceConfig:{drawingBufferColorSpace:Ee}}});var ls,fl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ls===void 0&&(ls=br("canvas")),ls.width=t.width,ls.height=t.height;let n=ls.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ls}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=br("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=si(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(si(e[n]/255)*255):e[n]=si(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},em=0,Io=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=An(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Qa(i[o].image)):r.push(Qa(i[o]))}else r=Qa(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Qa(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?fl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var nm=0,Ue=class s extends Ei{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=ni,i=ni,r=ve,o=tn,a=Ye,c=fn,l=s.DEFAULT_ANISOTROPY,u=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=An(),this.name="",this.source=new Io(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==If)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case nn:t.x=t.x-Math.floor(t.x);break;case ni:t.x=t.x<0?0:1;break;case _r:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case nn:t.y=t.y-Math.floor(t.y);break;case ni:t.y=t.y<0?0:1;break;case _r:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ue.DEFAULT_IMAGE=null;Ue.DEFAULT_MAPPING=If;Ue.DEFAULT_ANISOTROPY=1;var $t=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,l=c[0],u=c[4],f=c[8],d=c[1],h=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+h+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,x=(h+1)/2,P=(p+1)/2,T=(u+d)/4,E=(f+v)/4,R=(g+m)/4;return b>x&&b>P?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=T/n,r=E/n):x>P?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=T/i,r=R/i):P<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(P),n=E/r,i=R/r),this.set(n,i,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(f-v)/y,this.z=(d-u)/y,this.w=Math.acos((l+h+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dl=class extends Ei{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new $t(0,0,t,e),this.scissorTest=!1,this.viewport=new $t(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ve,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ue(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Io(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends dl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Po=class extends Ue{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=De,this.minFilter=De,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var wr=class extends Ue{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=De,this.minFilter=De,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ze=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],f=n[i+3],d=r[o+0],h=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=h,t[e+2]=g,t[e+3]=v;return}if(f!==v||c!==d||l!==h||u!==g){let m=1-a,p=c*d+l*h+u*g+f*v,y=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let P=Math.sqrt(b),T=Math.atan2(P,p*y);m=Math.sin(m*T)/P,a=Math.sin(a*T)/P}let x=a*y;if(c=c*m+d*x,l=l*m+h*x,u=u*m+g*x,f=f*m+v*x,m===1-a){let P=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=P,l*=P,u*=P,f*=P}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],f=r[o],d=r[o+1],h=r[o+2],g=r[o+3];return t[e]=a*g+u*f+c*h-l*d,t[e+1]=c*g+u*d+l*f-a*h,t[e+2]=l*g+u*h+a*d-c*f,t[e+3]=u*g-a*f-c*d-l*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),f=a(r/2),d=c(n/2),h=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=d*u*f+l*h*g,this._y=l*h*f-d*u*g,this._z=l*u*g+d*h*f,this._w=l*u*f-d*h*g;break;case"YXZ":this._x=d*u*f+l*h*g,this._y=l*h*f-d*u*g,this._z=l*u*g-d*h*f,this._w=l*u*f+d*h*g;break;case"ZXY":this._x=d*u*f-l*h*g,this._y=l*h*f+d*u*g,this._z=l*u*g+d*h*f,this._w=l*u*f-d*h*g;break;case"ZYX":this._x=d*u*f-l*h*g,this._y=l*h*f+d*u*g,this._z=l*u*g-d*h*f,this._w=l*u*f+d*h*g;break;case"YZX":this._x=d*u*f+l*h*g,this._y=l*h*f+d*u*g,this._z=l*u*g-d*h*f,this._w=l*u*f-d*h*g;break;case"XZY":this._x=d*u*f-l*h*g,this._y=l*h*f-d*u*g,this._z=l*u*g+d*h*f,this._w=l*u*f+d*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],f=e[10],d=n+a+f;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-c)*h,this._y=(r-l)*h,this._z=(o-i)*h}else if(n>a&&n>f){let h=2*Math.sqrt(1+n-a-f);this._w=(u-c)/h,this._x=.25*h,this._y=(i+o)/h,this._z=(r+l)/h}else if(a>f){let h=2*Math.sqrt(1+a-n-f);this._w=(r-l)/h,this._x=(i+o)/h,this._y=.25*h,this._z=(c+u)/h}else{let h=2*Math.sqrt(1+f-n-a);this._w=(o-i)/h,this._x=(r+l)/h,this._y=(c+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Oe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let h=1-e;return this._w=h*o+e*this._w,this._x=h*n+e*this._x,this._y=h*i+e*this._y,this._z=h*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-e)*u)/l,d=Math.sin(e*u)/l;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=i*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Su.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Su.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),u=2*(a*e-r*i),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*u,this.y=n+c*u+a*l-r*f,this.z=i+c*f+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return tc.copy(this).projectOnVector(t),this.sub(tc)}reflect(t){return this.sub(tc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tc=new I,Su=new Ze,dn=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,bn):bn.fromBufferAttribute(r,o),bn.applyMatrix4(t.matrixWorld),this.expandByPoint(bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$r.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$r.copy(n.boundingBox)),$r.applyMatrix4(t.matrixWorld),this.union($r)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,bn),bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(rr),Jr.subVectors(this.max,rr),hs.subVectors(t.a,rr),us.subVectors(t.b,rr),fs.subVectors(t.c,rr),xi.subVectors(us,hs),yi.subVectors(fs,us),Bi.subVectors(hs,fs);let e=[0,-xi.z,xi.y,0,-yi.z,yi.y,0,-Bi.z,Bi.y,xi.z,0,-xi.x,yi.z,0,-yi.x,Bi.z,0,-Bi.x,-xi.y,xi.x,0,-yi.y,yi.x,0,-Bi.y,Bi.x,0];return!ec(e,hs,us,fs,Jr)||(e=[1,0,0,0,1,0,0,0,1],!ec(e,hs,us,fs,Jr))?!1:(jr.crossVectors(xi,yi),e=[jr.x,jr.y,jr.z],ec(e,hs,us,fs,Jr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},qn=[new I,new I,new I,new I,new I,new I,new I,new I],bn=new I,$r=new dn,hs=new I,us=new I,fs=new I,xi=new I,yi=new I,Bi=new I,rr=new I,Jr=new I,jr=new I,zi=new I;function ec(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){zi.fromArray(s,r);let a=i.x*Math.abs(zi.x)+i.y*Math.abs(zi.y)+i.z*Math.abs(zi.z),c=t.dot(zi),l=e.dot(zi),u=n.dot(zi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var im=new dn,or=new I,nc=new I,rn=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):im.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;or.subVectors(t,this.center);let e=or.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(or,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(or.copy(t.center).add(nc)),this.expandByPoint(or.copy(t.center).sub(nc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Yn=new I,ic=new I,Qr=new I,_i=new I,sc=new I,to=new I,rc=new I,Os=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yn.copy(this.origin).addScaledVector(this.direction,e),Yn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ic.copy(t).add(e).multiplyScalar(.5),Qr.copy(e).sub(t).normalize(),_i.copy(this.origin).sub(ic);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Qr),a=_i.dot(this.direction),c=-_i.dot(Qr),l=_i.lengthSq(),u=Math.abs(1-o*o),f,d,h,g;if(u>0)if(f=o*c-a,d=o*a-c,g=r*u,f>=0)if(d>=-g)if(d<=g){let v=1/u;f*=v,d*=v,h=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=r,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*c)+l;else d<=-g?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),h=-f*f+d*(d+2*c)+l):d<=g?(f=0,d=Math.min(Math.max(-r,-c),r),h=d*(d+2*c)+l):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),h=-f*f+d*(d+2*c)+l);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(ic).addScaledVector(Qr,d),h}intersectSphere(t,e){Yn.subVectors(t.center,this.origin);let n=Yn.dot(this.direction),i=Yn.dot(Yn)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),f>=0?(a=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Yn)!==null}intersectTriangle(t,e,n,i,r){sc.subVectors(e,t),to.subVectors(n,t),rc.crossVectors(sc,to);let o=this.direction.dot(rc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;_i.subVectors(this.origin,t);let c=a*this.direction.dot(to.crossVectors(_i,to));if(c<0)return null;let l=a*this.direction.dot(sc.cross(_i));if(l<0||c+l>o)return null;let u=-a*_i.dot(rc);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ct=class s{constructor(t,e,n,i,r,o,a,c,l,u,f,d,h,g,v,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,u,f,d,h,g,v,m)}set(t,e,n,i,r,o,a,c,l,u,f,d,h,g,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=f,p[14]=d,p[3]=h,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/ds.setFromMatrixColumn(t,0).length(),r=1/ds.setFromMatrixColumn(t,1).length(),o=1/ds.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*u,h=o*f,g=a*u,v=a*f;e[0]=c*u,e[4]=-c*f,e[8]=l,e[1]=h+g*l,e[5]=d-v*l,e[9]=-a*c,e[2]=v-d*l,e[6]=g+h*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*u,h=c*f,g=l*u,v=l*f;e[0]=d+v*a,e[4]=g*a-h,e[8]=o*l,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=h*a-g,e[6]=v+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*u,h=c*f,g=l*u,v=l*f;e[0]=d-v*a,e[4]=-o*f,e[8]=g+h*a,e[1]=h+g*a,e[5]=o*u,e[9]=v-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*u,h=o*f,g=a*u,v=a*f;e[0]=c*u,e[4]=g*l-h,e[8]=d*l+v,e[1]=c*f,e[5]=v*l+d,e[9]=h*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,h=o*l,g=a*c,v=a*l;e[0]=c*u,e[4]=v-d*f,e[8]=g*f+h,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=h*f+g,e[10]=d-v*f}else if(t.order==="XZY"){let d=o*c,h=o*l,g=a*c,v=a*l;e[0]=c*u,e[4]=-f,e[8]=l*u,e[1]=d*f+v,e[5]=o*u,e[9]=h*f-g,e[2]=g*f-h,e[6]=a*u,e[10]=v*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sm,t,rm)}lookAt(t,e,n){let i=this.elements;return je.subVectors(t,e),je.lengthSq()===0&&(je.z=1),je.normalize(),Mi.crossVectors(n,je),Mi.lengthSq()===0&&(Math.abs(n.z)===1?je.x+=1e-4:je.z+=1e-4,je.normalize(),Mi.crossVectors(n,je)),Mi.normalize(),eo.crossVectors(je,Mi),i[0]=Mi.x,i[4]=eo.x,i[8]=je.x,i[1]=Mi.y,i[5]=eo.y,i[9]=je.y,i[2]=Mi.z,i[6]=eo.z,i[10]=je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],d=n[9],h=n[13],g=n[2],v=n[6],m=n[10],p=n[14],y=n[3],b=n[7],x=n[11],P=n[15],T=i[0],E=i[4],R=i[8],S=i[12],M=i[1],C=i[5],F=i[9],O=i[13],G=i[2],Z=i[6],q=i[10],Q=i[14],W=i[3],ot=i[7],dt=i[11],Mt=i[15];return r[0]=o*T+a*M+c*G+l*W,r[4]=o*E+a*C+c*Z+l*ot,r[8]=o*R+a*F+c*q+l*dt,r[12]=o*S+a*O+c*Q+l*Mt,r[1]=u*T+f*M+d*G+h*W,r[5]=u*E+f*C+d*Z+h*ot,r[9]=u*R+f*F+d*q+h*dt,r[13]=u*S+f*O+d*Q+h*Mt,r[2]=g*T+v*M+m*G+p*W,r[6]=g*E+v*C+m*Z+p*ot,r[10]=g*R+v*F+m*q+p*dt,r[14]=g*S+v*O+m*Q+p*Mt,r[3]=y*T+b*M+x*G+P*W,r[7]=y*E+b*C+x*Z+P*ot,r[11]=y*R+b*F+x*q+P*dt,r[15]=y*S+b*O+x*Q+P*Mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],f=t[6],d=t[10],h=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*c*f-i*l*f-r*a*d+n*l*d+i*a*h-n*c*h)+v*(+e*c*h-e*l*d+r*o*d-i*o*h+i*l*u-r*c*u)+m*(+e*l*f-e*a*h-r*o*f+n*o*h+r*a*u-n*l*u)+p*(-i*a*u-e*c*f+e*a*d+i*o*f-n*o*d+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=t[9],d=t[10],h=t[11],g=t[12],v=t[13],m=t[14],p=t[15],y=f*m*l-v*d*l+v*c*h-a*m*h-f*c*p+a*d*p,b=g*d*l-u*m*l-g*c*h+o*m*h+u*c*p-o*d*p,x=u*v*l-g*f*l+g*a*h-o*v*h-u*a*p+o*f*p,P=g*f*c-u*v*c-g*a*d+o*v*d+u*a*m-o*f*m,T=e*y+n*b+i*x+r*P;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/T;return t[0]=y*E,t[1]=(v*d*r-f*m*r-v*i*h+n*m*h+f*i*p-n*d*p)*E,t[2]=(a*m*r-v*c*r+v*i*l-n*m*l-a*i*p+n*c*p)*E,t[3]=(f*c*r-a*d*r-f*i*l+n*d*l+a*i*h-n*c*h)*E,t[4]=b*E,t[5]=(u*m*r-g*d*r+g*i*h-e*m*h-u*i*p+e*d*p)*E,t[6]=(g*c*r-o*m*r-g*i*l+e*m*l+o*i*p-e*c*p)*E,t[7]=(o*d*r-u*c*r+u*i*l-e*d*l-o*i*h+e*c*h)*E,t[8]=x*E,t[9]=(g*f*r-u*v*r-g*n*h+e*v*h+u*n*p-e*f*p)*E,t[10]=(o*v*r-g*a*r+g*n*l-e*v*l-o*n*p+e*a*p)*E,t[11]=(u*a*r-o*f*r-u*n*l+e*f*l+o*n*h-e*a*h)*E,t[12]=P*E,t[13]=(u*v*i-g*f*i+g*n*d-e*v*d-u*n*m+e*f*m)*E,t[14]=(g*a*i-o*v*i-g*n*c+e*v*c+o*n*m-e*a*m)*E,t[15]=(o*f*i-u*a*i+u*n*c-e*f*c-o*n*d+e*a*d)*E,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,f=a+a,d=r*l,h=r*u,g=r*f,v=o*u,m=o*f,p=a*f,y=c*l,b=c*u,x=c*f,P=n.x,T=n.y,E=n.z;return i[0]=(1-(v+p))*P,i[1]=(h+x)*P,i[2]=(g-b)*P,i[3]=0,i[4]=(h-x)*T,i[5]=(1-(d+p))*T,i[6]=(m+y)*T,i[7]=0,i[8]=(g+b)*E,i[9]=(m-y)*E,i[10]=(1-(d+v))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=ds.set(i[0],i[1],i[2]).length(),o=ds.set(i[4],i[5],i[6]).length(),a=ds.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],wn.copy(this);let l=1/r,u=1/o,f=1/a;return wn.elements[0]*=l,wn.elements[1]*=l,wn.elements[2]*=l,wn.elements[4]*=u,wn.elements[5]*=u,wn.elements[6]*=u,wn.elements[8]*=f,wn.elements[9]*=f,wn.elements[10]*=f,e.setFromRotationMatrix(wn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=ii){let c=this.elements,l=2*r/(e-t),u=2*r/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i),h,g;if(a===ii)h=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Co)h=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=ii){let c=this.elements,l=1/(e-t),u=1/(n-i),f=1/(o-r),d=(e+t)*l,h=(n+i)*u,g,v;if(a===ii)g=(o+r)*f,v=-2*f;else if(a===Co)g=r*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-h,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ds=new I,wn=new Ct,sm=new I(0,0,0),rm=new I(1,1,1),Mi=new I,eo=new I,je=new I,Tu=new Ct,Eu=new Ze,pn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],f=i[2],d=i[6],h=i[10];switch(e){case"XYZ":this._y=Math.asin(Oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Oe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Oe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Oe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Oe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-Oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Tu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Tu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Eu.setFromEuler(this),this.setFromQuaternion(Eu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pn.DEFAULT_ORDER="XYZ";var Lo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},om=0,Au=new I,ps=new Ze,Zn=new Ct,no=new I,ar=new I,am=new I,cm=new Ze,Ru=new I(1,0,0),Cu=new I(0,1,0),Iu=new I(0,0,1),Pu={type:"added"},lm={type:"removed"},ms={type:"childadded",child:null},oc={type:"childremoved",child:null},me=class s extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=An(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new I,e=new pn,n=new Ze,i=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ct},normalMatrix:{value:new Bt}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.multiply(ps),this}rotateOnWorldAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.premultiply(ps),this}rotateX(t){return this.rotateOnAxis(Ru,t)}rotateY(t){return this.rotateOnAxis(Cu,t)}rotateZ(t){return this.rotateOnAxis(Iu,t)}translateOnAxis(t,e){return Au.copy(t).applyQuaternion(this.quaternion),this.position.add(Au.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ru,t)}translateY(t){return this.translateOnAxis(Cu,t)}translateZ(t){return this.translateOnAxis(Iu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?no.copy(t):no.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(ar,no,this.up):Zn.lookAt(no,ar,this.up),this.quaternion.setFromRotationMatrix(Zn),i&&(Zn.extractRotation(i.matrixWorld),ps.setFromRotationMatrix(Zn),this.quaternion.premultiply(ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pu),ms.child=t,this.dispatchEvent(ms),ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(lm),oc.child=t,this.dispatchEvent(oc),oc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pu),ms.child=t,this.dispatchEvent(ms),ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,t,am),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,cm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),f=o(t.shapes),d=o(t.skeletons),h=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};me.DEFAULT_UP=new I(0,1,0);me.DEFAULT_MATRIX_AUTO_UPDATE=!0;me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Sn=new I,Kn=new I,ac=new I,$n=new I,gs=new I,vs=new I,Lu=new I,cc=new I,lc=new I,hc=new I,uc=new $t,fc=new $t,dc=new $t,qi=class s{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Sn.subVectors(t,e),i.cross(Sn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Sn.subVectors(i,e),Kn.subVectors(n,e),ac.subVectors(t,e);let o=Sn.dot(Sn),a=Sn.dot(Kn),c=Sn.dot(ac),l=Kn.dot(Kn),u=Kn.dot(ac),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,h=(l*c-a*u)*d,g=(o*u-a*c)*d;return r.set(1-h-g,g,h)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,$n)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,$n.x),c.addScaledVector(o,$n.y),c.addScaledVector(a,$n.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return uc.setScalar(0),fc.setScalar(0),dc.setScalar(0),uc.fromBufferAttribute(t,e),fc.fromBufferAttribute(t,n),dc.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(uc,r.x),o.addScaledVector(fc,r.y),o.addScaledVector(dc,r.z),o}static isFrontFacing(t,e,n,i){return Sn.subVectors(n,e),Kn.subVectors(t,e),Sn.cross(Kn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Sn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),Sn.cross(Kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;gs.subVectors(i,n),vs.subVectors(r,n),cc.subVectors(t,n);let c=gs.dot(cc),l=vs.dot(cc);if(c<=0&&l<=0)return e.copy(n);lc.subVectors(t,i);let u=gs.dot(lc),f=vs.dot(lc);if(u>=0&&f<=u)return e.copy(i);let d=c*f-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(gs,o);hc.subVectors(t,r);let h=gs.dot(hc),g=vs.dot(hc);if(g>=0&&h<=g)return e.copy(r);let v=h*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(vs,a);let m=u*g-h*f;if(m<=0&&f-u>=0&&h-g>=0)return Lu.subVectors(r,i),a=(f-u)/(f-u+(h-g)),e.copy(i).addScaledVector(Lu,a);let p=1/(m+v+d);return o=v*p,a=d*p,e.copy(n).addScaledVector(gs,o).addScaledVector(vs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Wf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},io={h:0,s:0,l:0};function pc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Tt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ee){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,qt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=qt.workingColorSpace){if(t=Kl(t,1),e=Oe(e,0,1),n=Oe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=pc(o,r,t+1/3),this.g=pc(o,r,t),this.b=pc(o,r,t-1/3)}return qt.toWorkingColorSpace(this,i),this}setStyle(t,e=Ee){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ee){let n=Wf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=si(t.r),this.g=si(t.g),this.b=si(t.b),this}copyLinearToSRGB(t){return this.r=As(t.r),this.g=As(t.g),this.b=As(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ee){return qt.fromWorkingColorSpace(He.copy(this),t),Math.round(Oe(He.r*255,0,255))*65536+Math.round(Oe(He.g*255,0,255))*256+Math.round(Oe(He.b*255,0,255))}getHexString(t=Ee){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qt.workingColorSpace){qt.fromWorkingColorSpace(He.copy(this),e);let n=He.r,i=He.g,r=He.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(i-r)/f+(i<r?6:0);break;case i:c=(r-n)/f+2;break;case r:c=(n-i)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=qt.workingColorSpace){return qt.fromWorkingColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t=Ee){qt.fromWorkingColorSpace(He.copy(this),t);let e=He.r,n=He.g,i=He.b;return t!==Ee?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(bi),this.setHSL(bi.h+t,bi.s+e,bi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(bi),t.getHSL(io);let n=vr(bi.h,io.h,e),i=vr(bi.s,io.s,e),r=vr(bi.l,io.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},He=new Tt;Tt.NAMES=Wf;var hm=0,on=class extends Ei{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=An(),this.name="",this.blending=Ts,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cc,this.blendDst=yr,this.blendEquation=ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=Cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cs,this.stencilZFail=cs,this.stencilZPass=cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ts&&(n.blending=this.blending),this.side!==Nn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Cc&&(n.blendSrc=this.blendSrc),this.blendDst!==yr&&(n.blendDst=this.blendDst),this.blendEquation!==ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Cs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==cs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==cs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ke=class extends on{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=Cf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ei=um();function um(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[c]=l|u}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function fm(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=Oe(s,-65504,65504),ei.floatView[0]=s;let t=ei.uint32View[0],e=t>>23&511;return ei.baseTable[e]+((t&8388607)>>ei.shiftTable[e])}function dm(s){let t=s>>10;return ei.uint32View[0]=ei.mantissaTable[ei.offsetTable[t]+(s&1023)]+ei.exponentTable[t],ei.floatView[0]}var $l={toHalfFloat:fm,fromHalfFloat:dm},we=new I,so=new Et,te=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ul,this.updateRanges=[],this.gpuType=En,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)so.fromBufferAttribute(this,e),so.applyMatrix3(t),this.setXY(e,so.x,so.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Tn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=oe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Tn(e,this.array)),e}setX(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Tn(e,this.array)),e}setY(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Tn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Tn(e,this.array)),e}setW(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),i=oe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),i=oe(i,this.array),r=oe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ul&&(t.usage=this.usage),t}};var Do=class extends te{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Uo=class extends te{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Me=class extends te{constructor(t,e,n){super(new Float32Array(t),e,n)}},pm=0,un=new Ct,mc=new me,xs=new I,Qe=new dn,cr=new dn,Le=new I,Se=class s extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=An(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gf(t)?Uo:Do)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Bt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return un.makeRotationFromQuaternion(t),this.applyMatrix4(un),this}rotateX(t){return un.makeRotationX(t),this.applyMatrix4(un),this}rotateY(t){return un.makeRotationY(t),this.applyMatrix4(un),this}rotateZ(t){return un.makeRotationZ(t),this.applyMatrix4(un),this}translate(t,e,n){return un.makeTranslation(t,e,n),this.applyMatrix4(un),this}scale(t,e,n){return un.makeScale(t,e,n),this.applyMatrix4(un),this}lookAt(t){return mc.lookAt(t),mc.updateMatrix(),this.applyMatrix4(mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Me(n,3))}else{for(let n=0,i=e.count;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Qe.setFromBufferAttribute(r),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,Qe.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,Qe.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint(Qe.min),this.boundingBox.expandByPoint(Qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(Qe.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];cr.setFromBufferAttribute(a),this.morphTargetsRelative?(Le.addVectors(Qe.min,cr.min),Qe.expandByPoint(Le),Le.addVectors(Qe.max,cr.max),Qe.expandByPoint(Le)):(Qe.expandByPoint(cr.min),Qe.expandByPoint(cr.max))}Qe.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Le.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Le));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Le.fromBufferAttribute(a,l),c&&(xs.fromBufferAttribute(t,l),Le.add(xs)),i=Math.max(i,n.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new te(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new I,c[R]=new I;let l=new I,u=new I,f=new I,d=new Et,h=new Et,g=new Et,v=new I,m=new I;function p(R,S,M){l.fromBufferAttribute(n,R),u.fromBufferAttribute(n,S),f.fromBufferAttribute(n,M),d.fromBufferAttribute(r,R),h.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),u.sub(l),f.sub(l),h.sub(d),g.sub(d);let C=1/(h.x*g.y-g.x*h.y);isFinite(C)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(f,-h.y).multiplyScalar(C),m.copy(f).multiplyScalar(h.x).addScaledVector(u,-g.x).multiplyScalar(C),a[R].add(v),a[S].add(v),a[M].add(v),c[R].add(m),c[S].add(m),c[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,S=y.length;R<S;++R){let M=y[R],C=M.start,F=M.count;for(let O=C,G=C+F;O<G;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let b=new I,x=new I,P=new I,T=new I;function E(R){P.fromBufferAttribute(i,R),T.copy(P);let S=a[R];b.copy(S),b.sub(P.multiplyScalar(P.dot(S))).normalize(),x.crossVectors(T,S);let C=x.dot(c[R])<0?-1:1;o.setXYZW(R,b.x,b.y,b.z,C)}for(let R=0,S=y.length;R<S;++R){let M=y[R],C=M.start,F=M.count;for(let O=C,G=C+F;O<G;O+=3)E(t.getX(O+0)),E(t.getX(O+1)),E(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new te(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);let i=new I,r=new I,o=new I,a=new I,c=new I,l=new I,u=new I,f=new I;if(t)for(let d=0,h=t.count;d<h;d+=3){let g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,h=e.count;d<h;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Le.fromBufferAttribute(t,e),Le.normalize(),t.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,f=a.normalized,d=new l.constructor(c.length*u),h=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?h=c[v]*a.data.stride+a.offset:h=c[v]*u;for(let p=0;p<u;p++)d[g++]=l[h++]}return new te(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){let d=l[u],h=t(d,n);c.push(h)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,d=l.length;f<d;f++){let h=l[f];u.push(h.toJSON(t.data))}u.length>0&&(i[c]=u,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let l in i){let u=i[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],f=r[l];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Du=new Ct,Hi=new Os,ro=new rn,Uu=new I,oo=new I,ao=new I,co=new I,gc=new I,lo=new I,Nu=new I,ho=new I,Jt=class extends me{constructor(t=new Se,e=new Ke){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){lo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],f=r[c];u!==0&&(gc.fromBufferAttribute(f,t),o?lo.addScaledVector(gc,u):lo.addScaledVector(gc.sub(e),u))}e.add(lo)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ro.copy(n.boundingSphere),ro.applyMatrix4(r),Hi.copy(t.ray).recast(t.near),!(ro.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(ro,Uu)===null||Hi.origin.distanceToSquared(Uu)>(t.far-t.near)**2))&&(Du.copy(r).invert(),Hi.copy(t.ray).applyMatrix4(Du),!(n.boundingBox!==null&&Hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Hi)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=o[m.materialIndex],y=Math.max(m.start,h.start),b=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let x=y,P=b;x<P;x+=3){let T=a.getX(x),E=a.getX(x+1),R=a.getX(x+2);i=uo(this,p,t,n,l,u,f,T,E,R),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,h.start),v=Math.min(a.count,h.start+h.count);for(let m=g,p=v;m<p;m+=3){let y=a.getX(m),b=a.getX(m+1),x=a.getX(m+2);i=uo(this,o,t,n,l,u,f,y,b,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=o[m.materialIndex],y=Math.max(m.start,h.start),b=Math.min(c.count,Math.min(m.start+m.count,h.start+h.count));for(let x=y,P=b;x<P;x+=3){let T=x,E=x+1,R=x+2;i=uo(this,p,t,n,l,u,f,T,E,R),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,h.start),v=Math.min(c.count,h.start+h.count);for(let m=g,p=v;m<p;m+=3){let y=m,b=m+1,x=m+2;i=uo(this,o,t,n,l,u,f,y,b,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function mm(s,t,e,n,i,r,o,a){let c;if(t.side===Ve?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===Nn,a),c===null)return null;ho.copy(a),ho.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(ho);return l<e.near||l>e.far?null:{distance:l,point:ho.clone(),object:s}}function uo(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,oo),s.getVertexPosition(c,ao),s.getVertexPosition(l,co);let u=mm(s,t,e,n,oo,ao,co,Nu);if(u){let f=new I;qi.getBarycoord(Nu,oo,ao,co,f),i&&(u.uv=qi.getInterpolatedAttribute(i,a,c,l,f,new Et)),r&&(u.uv1=qi.getInterpolatedAttribute(r,a,c,l,f,new Et)),o&&(u.normal=qi.getInterpolatedAttribute(o,a,c,l,f,new I),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new I,materialIndex:0};qi.getNormal(oo,ao,co,d.normal),u.face=d,u.barycoord=f}return u}var ks=class s extends Se{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],f=[],d=0,h=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Me(l,3)),this.setAttribute("normal",new Me(u,3)),this.setAttribute("uv",new Me(f,2));function g(v,m,p,y,b,x,P,T,E,R,S){let M=x/E,C=P/R,F=x/2,O=P/2,G=T/2,Z=E+1,q=R+1,Q=0,W=0,ot=new I;for(let dt=0;dt<q;dt++){let Mt=dt*C-O;for(let Ft=0;Ft<Z;Ft++){let se=Ft*M-F;ot[v]=se*y,ot[m]=Mt*b,ot[p]=G,l.push(ot.x,ot.y,ot.z),ot[v]=0,ot[m]=0,ot[p]=T>0?1:-1,u.push(ot.x,ot.y,ot.z),f.push(Ft/E),f.push(1-dt/R),Q+=1}}for(let dt=0;dt<R;dt++)for(let Mt=0;Mt<E;Mt++){let Ft=d+Mt+Z*dt,se=d+Mt+Z*(dt+1),Y=d+(Mt+1)+Z*(dt+1),tt=d+(Mt+1)+Z*dt;c.push(Ft,se,tt),c.push(se,Y,tt),W+=6}a.addGroup(h,W,S),h+=W,d+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Bs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function We(s){let t={};for(let e=0;e<s.length;e++){let n=Bs(s[e]);for(let i in n)t[i]=n[i]}return t}function gm(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Xf(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qt.workingColorSpace}var vm={clone:Bs,merge:We},xm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ym=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xe=class extends on{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xm,this.fragmentShader=ym,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bs(t.uniforms),this.uniformsGroups=gm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},No=class extends me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=ii}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},wi=new I,Fu=new Et,Ou=new Et,Ae=class extends No{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(gr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fs*2*Math.atan(Math.tan(gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(wi.x,wi.y).multiplyScalar(-t/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wi.x,wi.y).multiplyScalar(-t/wi.z)}getViewSize(t,e){return this.getViewBounds(t,Fu,Ou),e.subVectors(Ou,Fu)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(gr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ys=-90,_s=1,pl=class extends me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ae(ys,_s,t,e);i.layers=this.layers,this.add(i);let r=new Ae(ys,_s,t,e);r.layers=this.layers,this.add(r);let o=new Ae(ys,_s,t,e);o.layers=this.layers,this.add(o);let a=new Ae(ys,_s,t,e);a.layers=this.layers,this.add(a);let c=new Ae(ys,_s,t,e);c.layers=this.layers,this.add(c);let l=new Ae(ys,_s,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ii)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Co)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,u),t.setRenderTarget(f,d,h),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Fo=class extends Ue{constructor(t,e,n,i,r,o,a,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:Is,super(t,e,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ml=class extends sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Fo(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ve}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ks(5,5,5),r=new xe({name:"CubemapFromEquirect",uniforms:Bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ve,blending:Dn});r.uniforms.tEquirect.value=e;let o=new Jt(i,r),a=e.minFilter;return e.minFilter===tn&&(e.minFilter=ve),new pl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},vc=new I,_m=new I,Mm=new Bt,Qn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=vc.subVectors(n,e).cross(_m.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(vc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Mm.getNormalMatrix(t),i=this.coplanarPoint(vc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vi=new rn,fo=new I,Zi=class{constructor(t=new Qn,e=new Qn,n=new Qn,i=new Qn,r=new Qn,o=new Qn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ii){let n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],u=i[5],f=i[6],d=i[7],h=i[8],g=i[9],v=i[10],m=i[11],p=i[12],y=i[13],b=i[14],x=i[15];if(n[0].setComponents(c-r,d-l,m-h,x-p).normalize(),n[1].setComponents(c+r,d+l,m+h,x+p).normalize(),n[2].setComponents(c+o,d+u,m+g,x+y).normalize(),n[3].setComponents(c-o,d-u,m-g,x-y).normalize(),n[4].setComponents(c-a,d-f,m-v,x-b).normalize(),e===ii)n[5].setComponents(c+a,d+f,m+v,x+b).normalize();else if(e===Co)n[5].setComponents(a,f,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(t){return Vi.center.set(0,0,0),Vi.radius=.7071067811865476,Vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(fo.x=i.normal.x>0?t.max.x:t.min.x,fo.y=i.normal.y>0?t.max.y:t.min.y,fo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(fo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function qf(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function bm(s){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,f=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,u),a.onUploadCallback();let h;if(l instanceof Float32Array)h=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?h=s.HALF_FLOAT:h=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=s.SHORT;else if(l instanceof Uint32Array)h=s.UNSIGNED_INT;else if(l instanceof Int32Array)h=s.INT;else if(l instanceof Int8Array)h=s.BYTE;else if(l instanceof Uint8Array)h=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let u=c.array,f=c.updateRanges;if(s.bindBuffer(l,a),f.length===0)s.bufferSubData(l,0,u);else{f.sort((h,g)=>h.start-g.start);let d=0;for(let h=1;h<f.length;h++){let g=f[d],v=f[h];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,f[d]=v)}f.length=d+1;for(let h=0,g=f.length;h<g;h++){let v=f[h];s.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var On=class s extends Se{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,f=t/a,d=e/c,h=[],g=[],v=[],m=[];for(let p=0;p<u;p++){let y=p*d-o;for(let b=0;b<l;b++){let x=b*f-r;g.push(x,-y,0),v.push(0,0,1),m.push(b/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let b=y+l*p,x=y+l*(p+1),P=y+1+l*(p+1),T=y+1+l*p;h.push(b,x,T),h.push(x,P,T)}this.setIndex(h),this.setAttribute("position",new Me(g,3)),this.setAttribute("normal",new Me(v,3)),this.setAttribute("uv",new Me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},wm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sm=`#ifdef USE_ALPHAHASH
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
#endif`,Tm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Em=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Am=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cm=`#ifdef USE_AOMAP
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
#endif`,Im=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pm=`#ifdef USE_BATCHING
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
#endif`,Lm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Um=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fm=`#ifdef USE_IRIDESCENCE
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
#endif`,Om=`#ifdef USE_BUMPMAP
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
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Gm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,qm=`#define PI 3.141592653589793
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
} // validated`,Ym=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zm=`vec3 transformedNormal = objectNormal;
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
#endif`,Km=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$m=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qm="gl_FragColor = linearToOutputTexel( gl_FragColor );",tg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,eg=`#ifdef USE_ENVMAP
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
#endif`,ng=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ig=`#ifdef USE_ENVMAP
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
#endif`,sg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rg=`#ifdef USE_ENVMAP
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
#endif`,og=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ag=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hg=`#ifdef USE_GRADIENTMAP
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
}`,ug=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pg=`uniform bool receiveShadow;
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
#endif`,mg=`#ifdef USE_ENVMAP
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
#endif`,gg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vg=`varying vec3 vViewPosition;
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
material.specularStrength = specularStrength;`,yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_g=`PhysicalMaterial material;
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
#endif`,Mg=`struct PhysicalMaterial {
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
}`,bg=`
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
#endif`,wg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Eg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ag=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ig=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ug=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ng=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Og=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kg=`#ifdef USE_MORPHTARGETS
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
#endif`,Bg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xg=`#ifdef USE_NORMALMAP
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
#endif`,qg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$g=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,t0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,e0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,n0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,i0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,s0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,a0=`float getShadowMask() {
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
}`,c0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,l0=`#ifdef USE_SKINNING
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
#endif`,h0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,u0=`#ifdef USE_SKINNING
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
#endif`,f0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,d0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,p0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,m0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,g0=`#ifdef USE_TRANSMISSION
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
#endif`,v0=`#ifdef USE_TRANSMISSION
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
#endif`,x0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,b0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,w0=`uniform sampler2D t2D;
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
}`,S0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,E0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R0=`#include <common>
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
}`,C0=`#if DEPTH_PACKING == 3200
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
}`,I0=`#define DISTANCE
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
}`,P0=`#define DISTANCE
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
}`,L0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,D0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U0=`uniform float scale;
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
}`,N0=`uniform vec3 diffuse;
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
}`,F0=`#include <common>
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
}`,O0=`uniform vec3 diffuse;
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
}`,k0=`#define LAMBERT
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
}`,B0=`#define LAMBERT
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
}`,z0=`#define MATCAP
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
}`,H0=`#define MATCAP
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
}`,V0=`#define NORMAL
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
}`,G0=`#define NORMAL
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
}`,W0=`#define PHONG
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
}`,X0=`#define PHONG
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
}`,q0=`#define STANDARD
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
}`,Y0=`#define STANDARD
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
}`,Z0=`#define TOON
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
}`,K0=`#define TOON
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
}`,$0=`uniform float size;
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
}`,J0=`uniform vec3 diffuse;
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
}`,j0=`#include <common>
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
}`,Q0=`uniform vec3 color;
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
}`,tv=`uniform float rotation;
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
}`,ev=`uniform vec3 diffuse;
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
}`,Ut={alphahash_fragment:wm,alphahash_pars_fragment:Sm,alphamap_fragment:Tm,alphamap_pars_fragment:Em,alphatest_fragment:Am,alphatest_pars_fragment:Rm,aomap_fragment:Cm,aomap_pars_fragment:Im,batching_pars_vertex:Pm,batching_vertex:Lm,begin_vertex:Dm,beginnormal_vertex:Um,bsdfs:Nm,iridescence_fragment:Fm,bumpmap_pars_fragment:Om,clipping_planes_fragment:km,clipping_planes_pars_fragment:Bm,clipping_planes_pars_vertex:zm,clipping_planes_vertex:Hm,color_fragment:Vm,color_pars_fragment:Gm,color_pars_vertex:Wm,color_vertex:Xm,common:qm,cube_uv_reflection_fragment:Ym,defaultnormal_vertex:Zm,displacementmap_pars_vertex:Km,displacementmap_vertex:$m,emissivemap_fragment:Jm,emissivemap_pars_fragment:jm,colorspace_fragment:Qm,colorspace_pars_fragment:tg,envmap_fragment:eg,envmap_common_pars_fragment:ng,envmap_pars_fragment:ig,envmap_pars_vertex:sg,envmap_physical_pars_fragment:mg,envmap_vertex:rg,fog_vertex:og,fog_pars_vertex:ag,fog_fragment:cg,fog_pars_fragment:lg,gradientmap_pars_fragment:hg,lightmap_pars_fragment:ug,lights_lambert_fragment:fg,lights_lambert_pars_fragment:dg,lights_pars_begin:pg,lights_toon_fragment:gg,lights_toon_pars_fragment:vg,lights_phong_fragment:xg,lights_phong_pars_fragment:yg,lights_physical_fragment:_g,lights_physical_pars_fragment:Mg,lights_fragment_begin:bg,lights_fragment_maps:wg,lights_fragment_end:Sg,logdepthbuf_fragment:Tg,logdepthbuf_pars_fragment:Eg,logdepthbuf_pars_vertex:Ag,logdepthbuf_vertex:Rg,map_fragment:Cg,map_pars_fragment:Ig,map_particle_fragment:Pg,map_particle_pars_fragment:Lg,metalnessmap_fragment:Dg,metalnessmap_pars_fragment:Ug,morphinstance_vertex:Ng,morphcolor_vertex:Fg,morphnormal_vertex:Og,morphtarget_pars_vertex:kg,morphtarget_vertex:Bg,normal_fragment_begin:zg,normal_fragment_maps:Hg,normal_pars_fragment:Vg,normal_pars_vertex:Gg,normal_vertex:Wg,normalmap_pars_fragment:Xg,clearcoat_normal_fragment_begin:qg,clearcoat_normal_fragment_maps:Yg,clearcoat_pars_fragment:Zg,iridescence_pars_fragment:Kg,opaque_fragment:$g,packing:Jg,premultiplied_alpha_fragment:jg,project_vertex:Qg,dithering_fragment:t0,dithering_pars_fragment:e0,roughnessmap_fragment:n0,roughnessmap_pars_fragment:i0,shadowmap_pars_fragment:s0,shadowmap_pars_vertex:r0,shadowmap_vertex:o0,shadowmask_pars_fragment:a0,skinbase_vertex:c0,skinning_pars_vertex:l0,skinning_vertex:h0,skinnormal_vertex:u0,specularmap_fragment:f0,specularmap_pars_fragment:d0,tonemapping_fragment:p0,tonemapping_pars_fragment:m0,transmission_fragment:g0,transmission_pars_fragment:v0,uv_pars_fragment:x0,uv_pars_vertex:y0,uv_vertex:_0,worldpos_vertex:M0,background_vert:b0,background_frag:w0,backgroundCube_vert:S0,backgroundCube_frag:T0,cube_vert:E0,cube_frag:A0,depth_vert:R0,depth_frag:C0,distanceRGBA_vert:I0,distanceRGBA_frag:P0,equirect_vert:L0,equirect_frag:D0,linedashed_vert:U0,linedashed_frag:N0,meshbasic_vert:F0,meshbasic_frag:O0,meshlambert_vert:k0,meshlambert_frag:B0,meshmatcap_vert:z0,meshmatcap_frag:H0,meshnormal_vert:V0,meshnormal_frag:G0,meshphong_vert:W0,meshphong_frag:X0,meshphysical_vert:q0,meshphysical_frag:Y0,meshtoon_vert:Z0,meshtoon_frag:K0,points_vert:$0,points_frag:J0,shadow_vert:j0,shadow_frag:Q0,sprite_vert:tv,sprite_frag:ev},st={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},Ln={basic:{uniforms:We([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.fog]),vertexShader:Ut.meshbasic_vert,fragmentShader:Ut.meshbasic_frag},lambert:{uniforms:We([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new Tt(0)}}]),vertexShader:Ut.meshlambert_vert,fragmentShader:Ut.meshlambert_frag},phong:{uniforms:We([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30}}]),vertexShader:Ut.meshphong_vert,fragmentShader:Ut.meshphong_frag},standard:{uniforms:We([st.common,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.roughnessmap,st.metalnessmap,st.fog,st.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ut.meshphysical_vert,fragmentShader:Ut.meshphysical_frag},toon:{uniforms:We([st.common,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.gradientmap,st.fog,st.lights,{emissive:{value:new Tt(0)}}]),vertexShader:Ut.meshtoon_vert,fragmentShader:Ut.meshtoon_frag},matcap:{uniforms:We([st.common,st.bumpmap,st.normalmap,st.displacementmap,st.fog,{matcap:{value:null}}]),vertexShader:Ut.meshmatcap_vert,fragmentShader:Ut.meshmatcap_frag},points:{uniforms:We([st.points,st.fog]),vertexShader:Ut.points_vert,fragmentShader:Ut.points_frag},dashed:{uniforms:We([st.common,st.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ut.linedashed_vert,fragmentShader:Ut.linedashed_frag},depth:{uniforms:We([st.common,st.displacementmap]),vertexShader:Ut.depth_vert,fragmentShader:Ut.depth_frag},normal:{uniforms:We([st.common,st.bumpmap,st.normalmap,st.displacementmap,{opacity:{value:1}}]),vertexShader:Ut.meshnormal_vert,fragmentShader:Ut.meshnormal_frag},sprite:{uniforms:We([st.sprite,st.fog]),vertexShader:Ut.sprite_vert,fragmentShader:Ut.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ut.background_vert,fragmentShader:Ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:Ut.backgroundCube_vert,fragmentShader:Ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ut.cube_vert,fragmentShader:Ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ut.equirect_vert,fragmentShader:Ut.equirect_frag},distanceRGBA:{uniforms:We([st.common,st.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ut.distanceRGBA_vert,fragmentShader:Ut.distanceRGBA_frag},shadow:{uniforms:We([st.lights,st.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:Ut.shadow_vert,fragmentShader:Ut.shadow_frag}};Ln.physical={uniforms:We([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:Ut.meshphysical_vert,fragmentShader:Ut.meshphysical_frag};var po={r:0,b:0,g:0},Gi=new pn,nv=new Ct;function iv(s,t,e,n,i,r,o){let a=new Tt(0),c=r===!0?0:1,l,u,f=null,d=0,h=null;function g(y){let b=y.isScene===!0?y.background:null;return b&&b.isTexture&&(b=(y.backgroundBlurriness>0?e:t).get(b)),b}function v(y){let b=!1,x=g(y);x===null?p(a,c):x&&x.isColor&&(p(x,1),b=!0);let P=s.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(y,b){let x=g(b);x&&(x.isCubeTexture||x.mapping===Qo)?(u===void 0&&(u=new Jt(new ks(1,1,1),new xe({name:"BackgroundCubeMaterial",uniforms:Bs(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Gi.copy(b.backgroundRotation),Gi.x*=-1,Gi.y*=-1,Gi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Gi.y*=-1,Gi.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(nv.makeRotationFromEuler(Gi)),u.material.toneMapped=qt.getTransfer(x.colorSpace)!==ae,(f!==x||d!==x.version||h!==s.toneMapping)&&(u.material.needsUpdate=!0,f=x,d=x.version,h=s.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Jt(new On(2,2),new xe({name:"BackgroundMaterial",uniforms:Bs(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=qt.getTransfer(x.colorSpace)!==ae,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||d!==x.version||h!==s.toneMapping)&&(l.material.needsUpdate=!0,f=x,d=x.version,h=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,b){y.getRGB(po,Xf(s)),n.buffers.color.setClear(po.r,po.g,po.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(y,b=1){a.set(y),c=b,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:v,addToRenderList:m}}function sv(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(M,C,F,O,G){let Z=!1,q=f(O,F,C);r!==q&&(r=q,l(r.object)),Z=h(M,O,F,G),Z&&g(M,O,F,G),G!==null&&t.update(G,s.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,x(M,C,F,O),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return s.createVertexArray()}function l(M){return s.bindVertexArray(M)}function u(M){return s.deleteVertexArray(M)}function f(M,C,F){let O=F.wireframe===!0,G=n[M.id];G===void 0&&(G={},n[M.id]=G);let Z=G[C.id];Z===void 0&&(Z={},G[C.id]=Z);let q=Z[O];return q===void 0&&(q=d(c()),Z[O]=q),q}function d(M){let C=[],F=[],O=[];for(let G=0;G<e;G++)C[G]=0,F[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:F,attributeDivisors:O,object:M,attributes:{},index:null}}function h(M,C,F,O){let G=r.attributes,Z=C.attributes,q=0,Q=F.getAttributes();for(let W in Q)if(Q[W].location>=0){let dt=G[W],Mt=Z[W];if(Mt===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(Mt=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(Mt=M.instanceColor)),dt===void 0||dt.attribute!==Mt||Mt&&dt.data!==Mt.data)return!0;q++}return r.attributesNum!==q||r.index!==O}function g(M,C,F,O){let G={},Z=C.attributes,q=0,Q=F.getAttributes();for(let W in Q)if(Q[W].location>=0){let dt=Z[W];dt===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(dt=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(dt=M.instanceColor));let Mt={};Mt.attribute=dt,dt&&dt.data&&(Mt.data=dt.data),G[W]=Mt,q++}r.attributes=G,r.attributesNum=q,r.index=O}function v(){let M=r.newAttributes;for(let C=0,F=M.length;C<F;C++)M[C]=0}function m(M){p(M,0)}function p(M,C){let F=r.newAttributes,O=r.enabledAttributes,G=r.attributeDivisors;F[M]=1,O[M]===0&&(s.enableVertexAttribArray(M),O[M]=1),G[M]!==C&&(s.vertexAttribDivisor(M,C),G[M]=C)}function y(){let M=r.newAttributes,C=r.enabledAttributes;for(let F=0,O=C.length;F<O;F++)C[F]!==M[F]&&(s.disableVertexAttribArray(F),C[F]=0)}function b(M,C,F,O,G,Z,q){q===!0?s.vertexAttribIPointer(M,C,F,G,Z):s.vertexAttribPointer(M,C,F,O,G,Z)}function x(M,C,F,O){v();let G=O.attributes,Z=F.getAttributes(),q=C.defaultAttributeValues;for(let Q in Z){let W=Z[Q];if(W.location>=0){let ot=G[Q];if(ot===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(ot=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(ot=M.instanceColor)),ot!==void 0){let dt=ot.normalized,Mt=ot.itemSize,Ft=t.get(ot);if(Ft===void 0)continue;let se=Ft.buffer,Y=Ft.type,tt=Ft.bytesPerElement,at=Y===s.INT||Y===s.UNSIGNED_INT||ot.gpuType===Vl;if(ot.isInterleavedBufferAttribute){let it=ot.data,St=it.stride,It=ot.offset;if(it.isInstancedInterleavedBuffer){for(let zt=0;zt<W.locationSize;zt++)p(W.location+zt,it.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let zt=0;zt<W.locationSize;zt++)m(W.location+zt);s.bindBuffer(s.ARRAY_BUFFER,se);for(let zt=0;zt<W.locationSize;zt++)b(W.location+zt,Mt/W.locationSize,Y,dt,St*tt,(It+Mt/W.locationSize*zt)*tt,at)}else{if(ot.isInstancedBufferAttribute){for(let it=0;it<W.locationSize;it++)p(W.location+it,ot.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let it=0;it<W.locationSize;it++)m(W.location+it);s.bindBuffer(s.ARRAY_BUFFER,se);for(let it=0;it<W.locationSize;it++)b(W.location+it,Mt/W.locationSize,Y,dt,Mt*tt,Mt/W.locationSize*it*tt,at)}}else if(q!==void 0){let dt=q[Q];if(dt!==void 0)switch(dt.length){case 2:s.vertexAttrib2fv(W.location,dt);break;case 3:s.vertexAttrib3fv(W.location,dt);break;case 4:s.vertexAttrib4fv(W.location,dt);break;default:s.vertexAttrib1fv(W.location,dt)}}}}y()}function P(){R();for(let M in n){let C=n[M];for(let F in C){let O=C[F];for(let G in O)u(O[G].object),delete O[G];delete C[F]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;let C=n[M.id];for(let F in C){let O=C[F];for(let G in O)u(O[G].object),delete O[G];delete C[F]}delete n[M.id]}function E(M){for(let C in n){let F=n[C];if(F[M.id]===void 0)continue;let O=F[M.id];for(let G in O)u(O[G].object),delete O[G];delete F[M.id]}}function R(){S(),o=!0,r!==i&&(r=i,l(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:P,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function rv(s,t,e){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,f){f!==0&&(s.drawArraysInstanced(n,l,u,f),e.update(u,n,f))}function a(l,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let h=0;for(let g=0;g<f;g++)h+=u[g];e.update(h,n,1)}function c(l,u,f,d){if(f===0)return;let h=t.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<l.length;g++)o(l[g],u[g],d[g]);else{h.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,f);let g=0;for(let v=0;v<f;v++)g+=u[v]*d[v];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function ov(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(E){return!(E!==Ye&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let R=E===vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==fn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==En&&!R)}function c(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),h=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:h,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:x,vertexTextures:P,maxSamples:T}}function av(s){let t=this,e=null,n=0,i=!1,r=!1,o=new Qn,a=new Bt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let h=f.length!==0||d||n!==0||i;return i=d,n=f.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,h){let g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,p=s.get(f);if(!i||g===null||g.length===0||r&&!m)r?u(null):l();else{let y=r?0:n,b=y*4,x=p.clippingState||null;c.value=x,x=u(g,d,b,h);for(let P=0;P!==b;++P)x[P]=e[P];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,d,h,g){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let p=h+v*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,x=h;b!==v;++b,x+=4)o.copy(f[b]).applyMatrix4(y,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function cv(s){let t=new WeakMap;function e(o,a){return a===Oc?o.mapping=Is:a===kc&&(o.mapping=Ps),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Oc||a===kc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ml(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var kn=class extends No{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ss=4,ku=[.125,.215,.35,.446,.526,.582],Yi=20,xc=new kn,Bu=new Tt,yc=null,_c=0,Mc=0,bc=!1,Xi=(1+Math.sqrt(5))/2,Ms=1/Xi,zu=[new I(-Xi,Ms,0),new I(Xi,Ms,0),new I(-Ms,0,Xi),new I(Ms,0,Xi),new I(0,Xi,-Ms),new I(0,Xi,Ms),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],zs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){yc=this._renderer.getRenderTarget(),_c=this._renderer.getActiveCubeFace(),Mc=this._renderer.getActiveMipmapLevel(),bc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(yc,_c,Mc),this._renderer.xr.enabled=bc,t.scissorTest=!1,mo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Is||t.mapping===Ps?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),yc=this._renderer.getRenderTarget(),_c=this._renderer.getActiveCubeFace(),Mc=this._renderer.getActiveMipmapLevel(),bc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ve,minFilter:ve,generateMipmaps:!1,type:vn,format:Ye,colorSpace:Ne,depthBuffer:!1},i=Hu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=lv(r)),this._blurMaterial=hv(r,t,e)}return i}_compileMaterial(t){let e=new Jt(this._lodPlanes[0],t);this._renderer.compile(e,xc)}_sceneToCubeUV(t,e,n,i){let a=new Ae(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Bu),u.toneMapping=Un,u.autoClear=!1;let h=new Ke({name:"PMREM.Background",side:Ve,depthWrite:!1,depthTest:!1}),g=new Jt(new ks,h),v=!1,m=t.background;m?m.isColor&&(h.color.copy(m),t.background=null,v=!0):(h.color.copy(Bu),v=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):y===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let b=this._cubeSize;mo(i,y*b,p>2?b:0,b,b),u.setRenderTarget(i),v&&u.render(g,a),u.render(t,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Is||t.mapping===Ps;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vu());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Jt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;mo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,xc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=zu[(i-r-1)%zu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Jt(this._lodPlanes[i],l),d=l.uniforms,h=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*Yi-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):Yi;m>Yi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Yi}`);let p=[],y=0;for(let E=0;E<Yi;++E){let R=E/v,S=Math.exp(-R*R/2);p.push(S),E===0?y+=S:E<m&&(y+=2*S)}for(let E=0;E<p.length;E++)p[E]=p[E]/y;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;let x=this._sizeLods[i],P=3*x*(i>b-Ss?i-b+Ss:0),T=4*(this._cubeSize-x);mo(e,P,T,3*x,2*x),c.setRenderTarget(e),c.render(f,xc)}};function lv(s){let t=[],e=[],n=[],i=s,r=s-Ss+1+ku.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>s-Ss?c=ku[o-s+Ss-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,f=1+l,d=[u,u,f,u,f,f,u,u,f,f,u,f],h=6,g=6,v=3,m=2,p=1,y=new Float32Array(v*g*h),b=new Float32Array(m*g*h),x=new Float32Array(p*g*h);for(let T=0;T<h;T++){let E=T%3*2/3-1,R=T>2?0:-1,S=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];y.set(S,v*g*T),b.set(d,m*g*T);let M=[T,T,T,T,T,T];x.set(M,p*g*T)}let P=new Se;P.setAttribute("position",new te(y,v)),P.setAttribute("uv",new te(b,m)),P.setAttribute("faceIndex",new te(x,p)),t.push(P),i>Ss&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Hu(s,t,e){let n=new sn(s,t,e);return n.texture.mapping=Qo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function mo(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function hv(s,t,e){let n=new Float32Array(Yi),i=new I(0,1,0);return new xe({name:"SphericalGaussianBlur",defines:{n:Yi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Jl(),fragmentShader:`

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
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function Vu(){return new xe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jl(),fragmentShader:`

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
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function Gu(){return new xe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function Jl(){return`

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
	`}function uv(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Oc||c===kc,u=c===Is||c===Ps;if(l||u){let f=t.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new zs(s)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let h=a.image;return l&&h&&h.height>0||u&&h&&i(h)?(e===null&&(e=new zs(s)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function i(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function fv(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&dr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function dv(s,t,e,n){let i={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let v=d.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}d.removeEventListener("dispose",o),delete i[d.id];let h=r.get(d);h&&(t.remove(h),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function c(f){let d=f.attributes;for(let g in d)t.update(d[g],s.ARRAY_BUFFER);let h=f.morphAttributes;for(let g in h){let v=h[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],s.ARRAY_BUFFER)}}function l(f){let d=[],h=f.index,g=f.attributes.position,v=0;if(h!==null){let y=h.array;v=h.version;for(let b=0,x=y.length;b<x;b+=3){let P=y[b+0],T=y[b+1],E=y[b+2];d.push(P,T,T,E,E,P)}}else if(g!==void 0){let y=g.array;v=g.version;for(let b=0,x=y.length/3-1;b<x;b+=3){let P=b+0,T=b+1,E=b+2;d.push(P,T,T,E,E,P)}}else return;let m=new(Gf(d)?Uo:Do)(d,1);m.version=v;let p=r.get(f);p&&t.remove(p),r.set(f,m)}function u(f){let d=r.get(f);if(d){let h=f.index;h!==null&&d.version<h.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function pv(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,h){s.drawElements(n,h,r,d*o),e.update(h,n,1)}function l(d,h,g){g!==0&&(s.drawElementsInstanced(n,h,r,d*o,g),e.update(h,n,g))}function u(d,h,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=h[p];e.update(m,n,1)}function f(d,h,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,h[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,h,0,r,d,0,v,0,g);let p=0;for(let y=0;y<g;y++)p+=h[y]*v[y];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function mv(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function gv(s,t,e){let n=new WeakMap,i=new $t;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==f){let S=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let h=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],b=0;h===!0&&(b=1),g===!0&&(b=2),v===!0&&(b=3);let x=a.attributes.position.count*b,P=1;x>t.maxTextureSize&&(P=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let T=new Float32Array(x*P*4*f),E=new Po(T,x,P,f);E.type=En,E.needsUpdate=!0;let R=b*4;for(let M=0;M<f;M++){let C=m[M],F=p[M],O=y[M],G=x*P*4*M;for(let Z=0;Z<C.count;Z++){let q=Z*R;h===!0&&(i.fromBufferAttribute(C,Z),T[G+q+0]=i.x,T[G+q+1]=i.y,T[G+q+2]=i.z,T[G+q+3]=0),g===!0&&(i.fromBufferAttribute(F,Z),T[G+q+4]=i.x,T[G+q+5]=i.y,T[G+q+6]=i.z,T[G+q+7]=0),v===!0&&(i.fromBufferAttribute(O,Z),T[G+q+8]=i.x,T[G+q+9]=i.y,T[G+q+10]=i.z,T[G+q+11]=O.itemSize===4?i.w:1)}}d={count:f,texture:E,size:new Et(x,P)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let h=0;for(let v=0;v<l.length;v++)h+=l[v];let g=a.morphTargetsRelative?1:1-h;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function vv(s,t,e,n){let i=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,f=t.get(c,u);if(i.get(f)!==l&&(t.update(f),i.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return f}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Hs=class extends Ue{constructor(t,e,n,i,r,o,a,c,l,u=Es){if(u!==Es&&u!==Ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Es&&(n=ri),n===void 0&&u===Ds&&(n=Ls),super(null,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:De,this.minFilter=c!==void 0?c:De,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Yf=new Ue,Wu=new Hs(1,1),Zf=new Po,Kf=new wr,$f=new Fo,Xu=[],qu=[],Yu=new Float32Array(16),Zu=new Float32Array(9),Ku=new Float32Array(4);function Zs(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Xu[i];if(r===void 0&&(r=new Float32Array(i),Xu[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ce(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ie(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function ia(s,t){let e=qu[t];e===void 0&&(e=new Int32Array(t),qu[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function xv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function yv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;s.uniform2fv(this.addr,t),Ie(e,t)}}function _v(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;s.uniform3fv(this.addr,t),Ie(e,t)}}function Mv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;s.uniform4fv(this.addr,t),Ie(e,t)}}function bv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Ce(e,n))return;Ku.set(n),s.uniformMatrix2fv(this.addr,!1,Ku),Ie(e,n)}}function wv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Ce(e,n))return;Zu.set(n),s.uniformMatrix3fv(this.addr,!1,Zu),Ie(e,n)}}function Sv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Ce(e,n))return;Yu.set(n),s.uniformMatrix4fv(this.addr,!1,Yu),Ie(e,n)}}function Tv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Ev(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;s.uniform2iv(this.addr,t),Ie(e,t)}}function Av(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;s.uniform3iv(this.addr,t),Ie(e,t)}}function Rv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;s.uniform4iv(this.addr,t),Ie(e,t)}}function Cv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Iv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;s.uniform2uiv(this.addr,t),Ie(e,t)}}function Pv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;s.uniform3uiv(this.addr,t),Ie(e,t)}}function Lv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;s.uniform4uiv(this.addr,t),Ie(e,t)}}function Dv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Wu.compareFunction=Hf,r=Wu):r=Yf,e.setTexture2D(t||r,i)}function Uv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Kf,i)}function Nv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||$f,i)}function Fv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Zf,i)}function Ov(s){switch(s){case 5126:return xv;case 35664:return yv;case 35665:return _v;case 35666:return Mv;case 35674:return bv;case 35675:return wv;case 35676:return Sv;case 5124:case 35670:return Tv;case 35667:case 35671:return Ev;case 35668:case 35672:return Av;case 35669:case 35673:return Rv;case 5125:return Cv;case 36294:return Iv;case 36295:return Pv;case 36296:return Lv;case 35678:case 36198:case 36298:case 36306:case 35682:return Dv;case 35679:case 36299:case 36307:return Uv;case 35680:case 36300:case 36308:case 36293:return Nv;case 36289:case 36303:case 36311:case 36292:return Fv}}function kv(s,t){s.uniform1fv(this.addr,t)}function Bv(s,t){let e=Zs(t,this.size,2);s.uniform2fv(this.addr,e)}function zv(s,t){let e=Zs(t,this.size,3);s.uniform3fv(this.addr,e)}function Hv(s,t){let e=Zs(t,this.size,4);s.uniform4fv(this.addr,e)}function Vv(s,t){let e=Zs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Gv(s,t){let e=Zs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Wv(s,t){let e=Zs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Xv(s,t){s.uniform1iv(this.addr,t)}function qv(s,t){s.uniform2iv(this.addr,t)}function Yv(s,t){s.uniform3iv(this.addr,t)}function Zv(s,t){s.uniform4iv(this.addr,t)}function Kv(s,t){s.uniform1uiv(this.addr,t)}function $v(s,t){s.uniform2uiv(this.addr,t)}function Jv(s,t){s.uniform3uiv(this.addr,t)}function jv(s,t){s.uniform4uiv(this.addr,t)}function Qv(s,t,e){let n=this.cache,i=t.length,r=ia(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Yf,r[o])}function tx(s,t,e){let n=this.cache,i=t.length,r=ia(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Kf,r[o])}function ex(s,t,e){let n=this.cache,i=t.length,r=ia(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||$f,r[o])}function nx(s,t,e){let n=this.cache,i=t.length,r=ia(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Zf,r[o])}function ix(s){switch(s){case 5126:return kv;case 35664:return Bv;case 35665:return zv;case 35666:return Hv;case 35674:return Vv;case 35675:return Gv;case 35676:return Wv;case 5124:case 35670:return Xv;case 35667:case 35671:return qv;case 35668:case 35672:return Yv;case 35669:case 35673:return Zv;case 5125:return Kv;case 36294:return $v;case 36295:return Jv;case 36296:return jv;case 35678:case 36198:case 36298:case 36306:case 35682:return Qv;case 35679:case 36299:case 36307:return tx;case 35680:case 36300:case 36308:case 36293:return ex;case 36289:case 36303:case 36311:case 36292:return nx}}var gl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ov(e.type)}},vl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ix(e.type)}},xl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},wc=/(\w+)(\])?(\[|\.)?/g;function $u(s,t){s.seq.push(t),s.map[t.id]=t}function sx(s,t,e){let n=s.name,i=n.length;for(wc.lastIndex=0;;){let r=wc.exec(n),o=wc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){$u(e,l===void 0?new gl(a,s,t):new vl(a,s,t));break}else{let f=e.map[a];f===void 0&&(f=new xl(a),$u(e,f)),e=f}}}var Rs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);sx(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Ju(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var rx=37297,ox=0;function ax(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var ju=new Bt;function cx(s){qt._getMatrix(ju,qt.workingColorSpace,s);let t=`mat3( ${ju.elements.map(e=>e.toFixed(4))} )`;switch(qt.getTransfer(s)){case na:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Qu(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+ax(s.getShaderSource(t),o)}else return i}function lx(s,t){let e=cx(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function hx(s,t){let e;switch(t){case vp:e="Linear";break;case xp:e="Reinhard";break;case yp:e="Cineon";break;case _p:e="ACESFilmic";break;case bp:e="AgX";break;case wp:e="Neutral";break;case Mp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var go=new I;function ux(){qt.getLuminanceCoefficients(go);let s=go.x.toFixed(4),t=go.y.toFixed(4),e=go.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pr).join(`
`)}function dx(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function px(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function pr(s){return s!==""}function tf(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ef(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var mx=/^[ \t]*#include +<([\w\d./]+)>/gm;function yl(s){return s.replace(mx,vx)}var gx=new Map;function vx(s,t){let e=Ut[t];if(e===void 0){let n=gx.get(t);if(n!==void 0)e=Ut[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return yl(e)}var xx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nf(s){return s.replace(xx,yx)}function yx(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function sf(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function _x(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Rf?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===kl?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===jn&&(t="SHADOWMAP_TYPE_VSM"),t}function Mx(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Is:case Ps:t="ENVMAP_TYPE_CUBE";break;case Qo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function bx(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Ps&&(t="ENVMAP_MODE_REFRACTION"),t}function wx(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Cf:t="ENVMAP_BLENDING_MULTIPLY";break;case mp:t="ENVMAP_BLENDING_MIX";break;case gp:t="ENVMAP_BLENDING_ADD";break}return t}function Sx(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Tx(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=_x(e),l=Mx(e),u=bx(e),f=wx(e),d=Sx(e),h=fx(e),g=dx(r),v=i.createProgram(),m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(pr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(pr).join(`
`),p.length>0&&(p+=`
`)):(m=[sf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pr).join(`
`),p=[sf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Un?"#define TONE_MAPPING":"",e.toneMapping!==Un?Ut.tonemapping_pars_fragment:"",e.toneMapping!==Un?hx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ut.colorspace_pars_fragment,lx("linearToOutputTexel",e.outputColorSpace),ux(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(pr).join(`
`)),o=yl(o),o=tf(o,e),o=ef(o,e),a=yl(a),a=tf(a,e),a=ef(a,e),o=nf(o),a=nf(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===gu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=y+m+o,x=y+p+a,P=Ju(i,i.VERTEX_SHADER,b),T=Ju(i,i.FRAGMENT_SHADER,x);i.attachShader(v,P),i.attachShader(v,T),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function E(C){if(s.debug.checkShaderErrors){let F=i.getProgramInfoLog(v).trim(),O=i.getShaderInfoLog(P).trim(),G=i.getShaderInfoLog(T).trim(),Z=!0,q=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(Z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,P,T);else{let Q=Qu(i,P,"vertex"),W=Qu(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+F+`
`+Q+`
`+W)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(O===""||G==="")&&(q=!1);q&&(C.diagnostics={runnable:Z,programLog:F,vertexShader:{log:O,prefix:m},fragmentShader:{log:G,prefix:p}})}i.deleteShader(P),i.deleteShader(T),R=new Rs(i,v),S=px(i,v)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(v,rx)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ox++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=T,this}var Ex=0,_l=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ml(t),e.set(t,n)),n}},Ml=class{constructor(t){this.id=Ex++,this.code=t,this.usedTimes=0}};function Ax(s,t,e,n,i,r,o){let a=new Lo,c=new _l,l=new Set,u=[],f=i.logarithmicDepthBuffer,d=i.vertexTextures,h=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,M,C,F,O){let G=F.fog,Z=O.geometry,q=S.isMeshStandardMaterial?F.environment:null,Q=(S.isMeshStandardMaterial?e:t).get(S.envMap||q),W=Q&&Q.mapping===Qo?Q.image.height:null,ot=g[S.type];S.precision!==null&&(h=i.getMaxPrecision(S.precision),h!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",h,"instead."));let dt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Mt=dt!==void 0?dt.length:0,Ft=0;Z.morphAttributes.position!==void 0&&(Ft=1),Z.morphAttributes.normal!==void 0&&(Ft=2),Z.morphAttributes.color!==void 0&&(Ft=3);let se,Y,tt,at;if(ot){let re=Ln[ot];se=re.vertexShader,Y=re.fragmentShader}else se=S.vertexShader,Y=S.fragmentShader,c.update(S),tt=c.getVertexShaderID(S),at=c.getFragmentShaderID(S);let it=s.getRenderTarget(),St=s.state.buffers.depth.getReversed(),It=O.isInstancedMesh===!0,zt=O.isBatchedMesh===!0,ge=!!S.map,jt=!!S.matcap,_e=!!Q,N=!!S.aoMap,ln=!!S.lightMap,Yt=!!S.bumpMap,Zt=!!S.normalMap,Pt=!!S.displacementMap,fe=!!S.emissiveMap,Rt=!!S.metalnessMap,A=!!S.roughnessMap,_=S.anisotropy>0,B=S.clearcoat>0,$=S.dispersion>0,j=S.iridescence>0,K=S.sheen>0,bt=S.transmission>0,lt=_&&!!S.anisotropyMap,mt=B&&!!S.clearcoatMap,Qt=B&&!!S.clearcoatNormalMap,et=B&&!!S.clearcoatRoughnessMap,gt=j&&!!S.iridescenceMap,Lt=j&&!!S.iridescenceThicknessMap,Dt=K&&!!S.sheenColorMap,vt=K&&!!S.sheenRoughnessMap,Kt=!!S.specularMap,Ht=!!S.specularColorMap,le=!!S.specularIntensityMap,L=bt&&!!S.transmissionMap,ct=bt&&!!S.thicknessMap,X=!!S.gradientMap,J=!!S.alphaMap,ft=S.alphaTest>0,ht=!!S.alphaHash,Ot=!!S.extensions,ye=Un;S.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(ye=s.toneMapping);let Be={shaderID:ot,shaderType:S.type,shaderName:S.name,vertexShader:se,fragmentShader:Y,defines:S.defines,customVertexShaderID:tt,customFragmentShaderID:at,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:h,batching:zt,batchingColor:zt&&O._colorsTexture!==null,instancing:It,instancingColor:It&&O.instanceColor!==null,instancingMorph:It&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:it===null?s.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Ne,alphaToCoverage:!!S.alphaToCoverage,map:ge,matcap:jt,envMap:_e,envMapMode:_e&&Q.mapping,envMapCubeUVHeight:W,aoMap:N,lightMap:ln,bumpMap:Yt,normalMap:Zt,displacementMap:d&&Pt,emissiveMap:fe,normalMapObjectSpace:Zt&&S.normalMapType===Ap,normalMapTangentSpace:Zt&&S.normalMapType===zf,metalnessMap:Rt,roughnessMap:A,anisotropy:_,anisotropyMap:lt,clearcoat:B,clearcoatMap:mt,clearcoatNormalMap:Qt,clearcoatRoughnessMap:et,dispersion:$,iridescence:j,iridescenceMap:gt,iridescenceThicknessMap:Lt,sheen:K,sheenColorMap:Dt,sheenRoughnessMap:vt,specularMap:Kt,specularColorMap:Ht,specularIntensityMap:le,transmission:bt,transmissionMap:L,thicknessMap:ct,gradientMap:X,opaque:S.transparent===!1&&S.blending===Ts&&S.alphaToCoverage===!1,alphaMap:J,alphaTest:ft,alphaHash:ht,combine:S.combine,mapUv:ge&&v(S.map.channel),aoMapUv:N&&v(S.aoMap.channel),lightMapUv:ln&&v(S.lightMap.channel),bumpMapUv:Yt&&v(S.bumpMap.channel),normalMapUv:Zt&&v(S.normalMap.channel),displacementMapUv:Pt&&v(S.displacementMap.channel),emissiveMapUv:fe&&v(S.emissiveMap.channel),metalnessMapUv:Rt&&v(S.metalnessMap.channel),roughnessMapUv:A&&v(S.roughnessMap.channel),anisotropyMapUv:lt&&v(S.anisotropyMap.channel),clearcoatMapUv:mt&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:Qt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:vt&&v(S.sheenRoughnessMap.channel),specularMapUv:Kt&&v(S.specularMap.channel),specularColorMapUv:Ht&&v(S.specularColorMap.channel),specularIntensityMapUv:le&&v(S.specularIntensityMap.channel),transmissionMapUv:L&&v(S.transmissionMap.channel),thicknessMapUv:ct&&v(S.thicknessMap.channel),alphaMapUv:J&&v(S.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Zt||_),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!Z.attributes.uv&&(ge||J),fog:!!G,useFog:S.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:St,skinning:O.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:Ft,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:ye,decodeVideoTexture:ge&&S.map.isVideoTexture===!0&&qt.getTransfer(S.map.colorSpace)===ae,decodeVideoTextureEmissive:fe&&S.emissiveMap.isVideoTexture===!0&&qt.getTransfer(S.emissiveMap.colorSpace)===ae,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Re,flipSided:S.side===Ve,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ot&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&S.extensions.multiDraw===!0||zt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Be.vertexUv1s=l.has(1),Be.vertexUv2s=l.has(2),Be.vertexUv3s=l.has(3),l.clear(),Be}function p(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)M.push(C),M.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(y(M,S),b(M,S),M.push(s.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function y(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function b(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){let M=g[S.type],C;if(M){let F=Ln[M];C=vm.clone(F.uniforms)}else C=S.uniforms;return C}function P(S,M){let C;for(let F=0,O=u.length;F<O;F++){let G=u[F];if(G.cacheKey===M){C=G,++C.usedTimes;break}}return C===void 0&&(C=new Tx(s,M,S,r),u.push(C)),C}function T(S){if(--S.usedTimes===0){let M=u.indexOf(S);u[M]=u[u.length-1],u.pop(),S.destroy()}}function E(S){c.remove(S)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:P,releaseProgram:T,releaseShaderCache:E,programs:u,dispose:R}}function Rx(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Cx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function rf(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function of(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(f,d,h,g,v,m){let p=s[t];return p===void 0?(p={id:f.id,object:f,geometry:d,material:h,groupOrder:g,renderOrder:f.renderOrder,z:v,group:m},s[t]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=h,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=v,p.group=m),t++,p}function a(f,d,h,g,v,m){let p=o(f,d,h,g,v,m);h.transmission>0?n.push(p):h.transparent===!0?i.push(p):e.push(p)}function c(f,d,h,g,v,m){let p=o(f,d,h,g,v,m);h.transmission>0?n.unshift(p):h.transparent===!0?i.unshift(p):e.unshift(p)}function l(f,d){e.length>1&&e.sort(f||Cx),n.length>1&&n.sort(d||rf),i.length>1&&i.sort(d||rf)}function u(){for(let f=t,d=s.length;f<d;f++){let h=s[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:u,sort:l}}function Ix(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new of,s.set(n,[o])):i>=r.length?(o=new of,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Px(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Tt};break;case"SpotLight":e={position:new I,direction:new I,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":e={color:new Tt,position:new I,halfWidth:new I,halfHeight:new I};break}return s[t.id]=e,e}}}function Lx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Dx=0;function Ux(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Nx(s){let t=new Px,e=Lx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);let i=new I,r=new Ct,o=new Ct;function a(l){let u=0,f=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let h=0,g=0,v=0,m=0,p=0,y=0,b=0,x=0,P=0,T=0,E=0;l.sort(Ux);for(let S=0,M=l.length;S<M;S++){let C=l[S],F=C.color,O=C.intensity,G=C.distance,Z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=F.r*O,f+=F.g*O,d+=F.b*O;else if(C.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(C.sh.coefficients[q],O);E++}else if(C.isDirectionalLight){let q=t.get(C);if(q.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Q=C.shadow,W=e.get(C);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,n.directionalShadow[h]=W,n.directionalShadowMap[h]=Z,n.directionalShadowMatrix[h]=C.shadow.matrix,y++}n.directional[h]=q,h++}else if(C.isSpotLight){let q=t.get(C);q.position.setFromMatrixPosition(C.matrixWorld),q.color.copy(F).multiplyScalar(O),q.distance=G,q.coneCos=Math.cos(C.angle),q.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),q.decay=C.decay,n.spot[v]=q;let Q=C.shadow;if(C.map&&(n.spotLightMap[P]=C.map,P++,Q.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[v]=Q.matrix,C.castShadow){let W=e.get(C);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,n.spotShadow[v]=W,n.spotShadowMap[v]=Z,x++}v++}else if(C.isRectAreaLight){let q=t.get(C);q.color.copy(F).multiplyScalar(O),q.halfWidth.set(C.width*.5,0,0),q.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=q,m++}else if(C.isPointLight){let q=t.get(C);if(q.color.copy(C.color).multiplyScalar(C.intensity),q.distance=C.distance,q.decay=C.decay,C.castShadow){let Q=C.shadow,W=e.get(C);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,W.shadowCameraNear=Q.camera.near,W.shadowCameraFar=Q.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=C.shadow.matrix,b++}n.point[g]=q,g++}else if(C.isHemisphereLight){let q=t.get(C);q.skyColor.copy(C.color).multiplyScalar(O),q.groundColor.copy(C.groundColor).multiplyScalar(O),n.hemi[p]=q,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=st.LTC_FLOAT_1,n.rectAreaLTC2=st.LTC_FLOAT_2):(n.rectAreaLTC1=st.LTC_HALF_1,n.rectAreaLTC2=st.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==h||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==y||R.numPointShadows!==b||R.numSpotShadows!==x||R.numSpotMaps!==P||R.numLightProbes!==E)&&(n.directional.length=h,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=x+P-T,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=E,R.directionalLength=h,R.pointLength=g,R.spotLength=v,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=y,R.numPointShadows=b,R.numSpotShadows=x,R.numSpotMaps=P,R.numLightProbes=E,n.version=Dx++)}function c(l,u){let f=0,d=0,h=0,g=0,v=0,m=u.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let b=l[p];if(b.isDirectionalLight){let x=n.directional[f];x.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),f++}else if(b.isSpotLight){let x=n.spot[h];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),h++}else if(b.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(b.width*.5,0,0),x.halfHeight.set(0,b.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(b.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function af(s){let t=new Nx(s),e=[],n=[];function i(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Fx(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new af(s),t.set(i,[a])):r>=o.length?(a=new af(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Sr=class extends on{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ep,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},bl=class extends on{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Ox=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kx=`uniform sampler2D shadow_pass;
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
}`;function Bx(s,t,e){let n=new Zi,i=new Et,r=new Et,o=new $t,a=new Sr({depthPacking:Zl}),c=new bl,l={},u=e.maxTextureSize,f={[Nn]:Ve,[Ve]:Nn,[Re]:Re},d=new xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:Ox,fragmentShader:kx}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let g=new Se;g.setAttribute("position",new te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Jt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rf;let p=this.type;this.render=function(T,E,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let S=s.getRenderTarget(),M=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),F=s.state;F.setBlending(Dn),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let O=p!==jn&&this.type===jn,G=p===jn&&this.type!==jn;for(let Z=0,q=T.length;Z<q;Z++){let Q=T[Z],W=Q.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);let ot=W.getFrameExtents();if(i.multiply(ot),r.copy(W.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/ot.x),i.x=r.x*ot.x,W.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/ot.y),i.y=r.y*ot.y,W.mapSize.y=r.y)),W.map===null||O===!0||G===!0){let Mt=this.type!==jn?{minFilter:De,magFilter:De}:{};W.map!==null&&W.map.dispose(),W.map=new sn(i.x,i.y,Mt),W.map.texture.name=Q.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();let dt=W.getViewportCount();for(let Mt=0;Mt<dt;Mt++){let Ft=W.getViewport(Mt);o.set(r.x*Ft.x,r.y*Ft.y,r.x*Ft.z,r.y*Ft.w),F.viewport(o),W.updateMatrices(Q,Mt),n=W.getFrustum(),x(E,R,W.camera,Q,this.type)}W.isPointLightShadow!==!0&&this.type===jn&&y(W,R),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(S,M,C)};function y(T,E){let R=t.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,h.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new sn(i.x,i.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(E,null,R,d,v,null),h.uniforms.shadow_pass.value=T.mapPass.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(E,null,R,h,v,null)}function b(T,E,R,S){let M=null,C=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)M=C;else if(M=R.isPointLight===!0?c:a,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let F=M.uuid,O=E.uuid,G=l[F];G===void 0&&(G={},l[F]=G);let Z=G[O];Z===void 0&&(Z=M.clone(),G[O]=Z,E.addEventListener("dispose",P)),M=Z}if(M.visible=E.visible,M.wireframe=E.wireframe,S===jn?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:f[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let F=s.properties.get(M);F.light=R}return M}function x(T,E,R,S,M){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===jn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);let O=t.update(T),G=T.material;if(Array.isArray(G)){let Z=O.groups;for(let q=0,Q=Z.length;q<Q;q++){let W=Z[q],ot=G[W.materialIndex];if(ot&&ot.visible){let dt=b(T,ot,S,M);T.onBeforeShadow(s,T,E,R,O,dt,W),s.renderBufferDirect(R,null,O,dt,T,W),T.onAfterShadow(s,T,E,R,O,dt,W)}}}else if(G.visible){let Z=b(T,G,S,M);T.onBeforeShadow(s,T,E,R,O,Z,null),s.renderBufferDirect(R,null,O,Z,T,null),T.onAfterShadow(s,T,E,R,O,Z,null)}}let F=T.children;for(let O=0,G=F.length;O<G;O++)x(F[O],E,R,S,M)}function P(T){T.target.removeEventListener("dispose",P);for(let R in l){let S=l[R],M=T.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var zx={[Ic]:Pc,[Lc]:Nc,[Dc]:Fc,[Cs]:Uc,[Pc]:Ic,[Nc]:Lc,[Fc]:Dc,[Uc]:Cs};function Hx(s,t){function e(){let L=!1,ct=new $t,X=null,J=new $t(0,0,0,0);return{setMask:function(ft){X!==ft&&!L&&(s.colorMask(ft,ft,ft,ft),X=ft)},setLocked:function(ft){L=ft},setClear:function(ft,ht,Ot,ye,Be){Be===!0&&(ft*=ye,ht*=ye,Ot*=ye),ct.set(ft,ht,Ot,ye),J.equals(ct)===!1&&(s.clearColor(ft,ht,Ot,ye),J.copy(ct))},reset:function(){L=!1,X=null,J.set(-1,0,0,0)}}}function n(){let L=!1,ct=!1,X=null,J=null,ft=null;return{setReversed:function(ht){if(ct!==ht){let Ot=t.get("EXT_clip_control");ct?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT);let ye=ft;ft=null,this.setClear(ye)}ct=ht},getReversed:function(){return ct},setTest:function(ht){ht?it(s.DEPTH_TEST):St(s.DEPTH_TEST)},setMask:function(ht){X!==ht&&!L&&(s.depthMask(ht),X=ht)},setFunc:function(ht){if(ct&&(ht=zx[ht]),J!==ht){switch(ht){case Ic:s.depthFunc(s.NEVER);break;case Pc:s.depthFunc(s.ALWAYS);break;case Lc:s.depthFunc(s.LESS);break;case Cs:s.depthFunc(s.LEQUAL);break;case Dc:s.depthFunc(s.EQUAL);break;case Uc:s.depthFunc(s.GEQUAL);break;case Nc:s.depthFunc(s.GREATER);break;case Fc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}J=ht}},setLocked:function(ht){L=ht},setClear:function(ht){ft!==ht&&(ct&&(ht=1-ht),s.clearDepth(ht),ft=ht)},reset:function(){L=!1,X=null,J=null,ft=null,ct=!1}}}function i(){let L=!1,ct=null,X=null,J=null,ft=null,ht=null,Ot=null,ye=null,Be=null;return{setTest:function(re){L||(re?it(s.STENCIL_TEST):St(s.STENCIL_TEST))},setMask:function(re){ct!==re&&!L&&(s.stencilMask(re),ct=re)},setFunc:function(re,_n,Wn){(X!==re||J!==_n||ft!==Wn)&&(s.stencilFunc(re,_n,Wn),X=re,J=_n,ft=Wn)},setOp:function(re,_n,Wn){(ht!==re||Ot!==_n||ye!==Wn)&&(s.stencilOp(re,_n,Wn),ht=re,Ot=_n,ye=Wn)},setLocked:function(re){L=re},setClear:function(re){Be!==re&&(s.clearStencil(re),Be=re)},reset:function(){L=!1,ct=null,X=null,J=null,ft=null,ht=null,Ot=null,ye=null,Be=null}}}let r=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap,u={},f={},d=new WeakMap,h=[],g=null,v=!1,m=null,p=null,y=null,b=null,x=null,P=null,T=null,E=new Tt(0,0,0),R=0,S=!1,M=null,C=null,F=null,O=null,G=null,Z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,Q=0,W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),q=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),q=Q>=2);let ot=null,dt={},Mt=s.getParameter(s.SCISSOR_BOX),Ft=s.getParameter(s.VIEWPORT),se=new $t().fromArray(Mt),Y=new $t().fromArray(Ft);function tt(L,ct,X,J){let ft=new Uint8Array(4),ht=s.createTexture();s.bindTexture(L,ht),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ot=0;Ot<X;Ot++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(ct,0,s.RGBA,1,1,J,0,s.RGBA,s.UNSIGNED_BYTE,ft):s.texImage2D(ct+Ot,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ft);return ht}let at={};at[s.TEXTURE_2D]=tt(s.TEXTURE_2D,s.TEXTURE_2D,1),at[s.TEXTURE_CUBE_MAP]=tt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[s.TEXTURE_2D_ARRAY]=tt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),at[s.TEXTURE_3D]=tt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),it(s.DEPTH_TEST),o.setFunc(Cs),Yt(!1),Zt(cu),it(s.CULL_FACE),N(Dn);function it(L){u[L]!==!0&&(s.enable(L),u[L]=!0)}function St(L){u[L]!==!1&&(s.disable(L),u[L]=!1)}function It(L,ct){return f[L]!==ct?(s.bindFramebuffer(L,ct),f[L]=ct,L===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=ct),L===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=ct),!0):!1}function zt(L,ct){let X=h,J=!1;if(L){X=d.get(ct),X===void 0&&(X=[],d.set(ct,X));let ft=L.textures;if(X.length!==ft.length||X[0]!==s.COLOR_ATTACHMENT0){for(let ht=0,Ot=ft.length;ht<Ot;ht++)X[ht]=s.COLOR_ATTACHMENT0+ht;X.length=ft.length,J=!0}}else X[0]!==s.BACK&&(X[0]=s.BACK,J=!0);J&&s.drawBuffers(X)}function ge(L){return g!==L?(s.useProgram(L),g=L,!0):!1}let jt={[ti]:s.FUNC_ADD,[Qd]:s.FUNC_SUBTRACT,[tp]:s.FUNC_REVERSE_SUBTRACT};jt[ep]=s.MIN,jt[np]=s.MAX;let _e={[ip]:s.ZERO,[zl]:s.ONE,[sp]:s.SRC_COLOR,[Cc]:s.SRC_ALPHA,[hp]:s.SRC_ALPHA_SATURATE,[cp]:s.DST_COLOR,[op]:s.DST_ALPHA,[rp]:s.ONE_MINUS_SRC_COLOR,[yr]:s.ONE_MINUS_SRC_ALPHA,[lp]:s.ONE_MINUS_DST_COLOR,[ap]:s.ONE_MINUS_DST_ALPHA,[up]:s.CONSTANT_COLOR,[fp]:s.ONE_MINUS_CONSTANT_COLOR,[dp]:s.CONSTANT_ALPHA,[pp]:s.ONE_MINUS_CONSTANT_ALPHA};function N(L,ct,X,J,ft,ht,Ot,ye,Be,re){if(L===Dn){v===!0&&(St(s.BLEND),v=!1);return}if(v===!1&&(it(s.BLEND),v=!0),L!==Bl){if(L!==m||re!==S){if((p!==ti||x!==ti)&&(s.blendEquation(s.FUNC_ADD),p=ti,x=ti),re)switch(L){case Ts:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Fn:s.blendFunc(s.ONE,s.ONE);break;case lu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case hu:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Ts:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Fn:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case lu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case hu:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}y=null,b=null,P=null,T=null,E.set(0,0,0),R=0,m=L,S=re}return}ft=ft||ct,ht=ht||X,Ot=Ot||J,(ct!==p||ft!==x)&&(s.blendEquationSeparate(jt[ct],jt[ft]),p=ct,x=ft),(X!==y||J!==b||ht!==P||Ot!==T)&&(s.blendFuncSeparate(_e[X],_e[J],_e[ht],_e[Ot]),y=X,b=J,P=ht,T=Ot),(ye.equals(E)===!1||Be!==R)&&(s.blendColor(ye.r,ye.g,ye.b,Be),E.copy(ye),R=Be),m=L,S=!1}function ln(L,ct){L.side===Re?St(s.CULL_FACE):it(s.CULL_FACE);let X=L.side===Ve;ct&&(X=!X),Yt(X),L.blending===Ts&&L.transparent===!1?N(Dn):N(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let J=L.stencilWrite;a.setTest(J),J&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),fe(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?it(s.SAMPLE_ALPHA_TO_COVERAGE):St(s.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(L){M!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),M=L)}function Zt(L){L!==Jd?(it(s.CULL_FACE),L!==C&&(L===cu?s.cullFace(s.BACK):L===jd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):St(s.CULL_FACE),C=L}function Pt(L){L!==F&&(q&&s.lineWidth(L),F=L)}function fe(L,ct,X){L?(it(s.POLYGON_OFFSET_FILL),(O!==ct||G!==X)&&(s.polygonOffset(ct,X),O=ct,G=X)):St(s.POLYGON_OFFSET_FILL)}function Rt(L){L?it(s.SCISSOR_TEST):St(s.SCISSOR_TEST)}function A(L){L===void 0&&(L=s.TEXTURE0+Z-1),ot!==L&&(s.activeTexture(L),ot=L)}function _(L,ct,X){X===void 0&&(ot===null?X=s.TEXTURE0+Z-1:X=ot);let J=dt[X];J===void 0&&(J={type:void 0,texture:void 0},dt[X]=J),(J.type!==L||J.texture!==ct)&&(ot!==X&&(s.activeTexture(X),ot=X),s.bindTexture(L,ct||at[L]),J.type=L,J.texture=ct)}function B(){let L=dt[ot];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function $(){try{s.compressedTexImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function j(){try{s.compressedTexImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function K(){try{s.texSubImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function bt(){try{s.texSubImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function lt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function mt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Qt(){try{s.texStorage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function et(){try{s.texStorage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function gt(){try{s.texImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Lt(){try{s.texImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Dt(L){se.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),se.copy(L))}function vt(L){Y.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),Y.copy(L))}function Kt(L,ct){let X=l.get(ct);X===void 0&&(X=new WeakMap,l.set(ct,X));let J=X.get(L);J===void 0&&(J=s.getUniformBlockIndex(ct,L.name),X.set(L,J))}function Ht(L,ct){let J=l.get(ct).get(L);c.get(ct)!==J&&(s.uniformBlockBinding(ct,J,L.__bindingPointIndex),c.set(ct,J))}function le(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},ot=null,dt={},f={},d=new WeakMap,h=[],g=null,v=!1,m=null,p=null,y=null,b=null,x=null,P=null,T=null,E=new Tt(0,0,0),R=0,S=!1,M=null,C=null,F=null,O=null,G=null,se.set(0,0,s.canvas.width,s.canvas.height),Y.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:it,disable:St,bindFramebuffer:It,drawBuffers:zt,useProgram:ge,setBlending:N,setMaterial:ln,setFlipSided:Yt,setCullFace:Zt,setLineWidth:Pt,setPolygonOffset:fe,setScissorTest:Rt,activeTexture:A,bindTexture:_,unbindTexture:B,compressedTexImage2D:$,compressedTexImage3D:j,texImage2D:gt,texImage3D:Lt,updateUBOMapping:Kt,uniformBlockBinding:Ht,texStorage2D:Qt,texStorage3D:et,texSubImage2D:K,texSubImage3D:bt,compressedTexSubImage2D:lt,compressedTexSubImage3D:mt,scissor:Dt,viewport:vt,reset:le}}function cf(s,t,e,n){let i=Vx(n);switch(e){case Uf:return s*t;case Ff:return s*t;case Of:return s*t*2;case Ys:return s*t/i.components*i.byteLength;case Xl:return s*t/i.components*i.byteLength;case ta:return s*t*2/i.components*i.byteLength;case ql:return s*t*2/i.components*i.byteLength;case Nf:return s*t*3/i.components*i.byteLength;case Ye:return s*t*4/i.components*i.byteLength;case Yl:return s*t*4/i.components*i.byteLength;case So:case To:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Eo:case Ao:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case zc:case Vc:return Math.max(s,16)*Math.max(t,8)/4;case Bc:case Hc:return Math.max(s,8)*Math.max(t,8)/2;case Gc:case Wc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Xc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case qc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Yc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Zc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case $c:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Jc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case jc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Qc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case tl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case el:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case nl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case il:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case sl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case rl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ro:case ol:case al:return Math.ceil(s/4)*Math.ceil(t/4)*16;case kf:case cl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ll:case hl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vx(s){switch(s){case fn:case Pf:return{byteLength:1,components:1};case Mr:case Lf:case vn:return{byteLength:2,components:1};case Gl:case Wl:return{byteLength:2,components:4};case ri:case Vl:case En:return{byteLength:4,components:1};case Df:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Gx(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Et,u=new WeakMap,f,d=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,_){return h?new OffscreenCanvas(A,_):br("canvas")}function v(A,_,B){let $=1,j=Rt(A);if((j.width>B||j.height>B)&&($=B/Math.max(j.width,j.height)),$<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let K=Math.floor($*j.width),bt=Math.floor($*j.height);f===void 0&&(f=g(K,bt));let lt=_?g(K,bt):f;return lt.width=K,lt.height=bt,lt.getContext("2d").drawImage(A,0,0,K,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+K+"x"+bt+")."),lt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){s.generateMipmap(A)}function y(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(A,_,B,$,j=!1){if(A!==null){if(s[A]!==void 0)return s[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let K=_;if(_===s.RED&&(B===s.FLOAT&&(K=s.R32F),B===s.HALF_FLOAT&&(K=s.R16F),B===s.UNSIGNED_BYTE&&(K=s.R8)),_===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(K=s.R8UI),B===s.UNSIGNED_SHORT&&(K=s.R16UI),B===s.UNSIGNED_INT&&(K=s.R32UI),B===s.BYTE&&(K=s.R8I),B===s.SHORT&&(K=s.R16I),B===s.INT&&(K=s.R32I)),_===s.RG&&(B===s.FLOAT&&(K=s.RG32F),B===s.HALF_FLOAT&&(K=s.RG16F),B===s.UNSIGNED_BYTE&&(K=s.RG8)),_===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&(K=s.RG8UI),B===s.UNSIGNED_SHORT&&(K=s.RG16UI),B===s.UNSIGNED_INT&&(K=s.RG32UI),B===s.BYTE&&(K=s.RG8I),B===s.SHORT&&(K=s.RG16I),B===s.INT&&(K=s.RG32I)),_===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&(K=s.RGB8UI),B===s.UNSIGNED_SHORT&&(K=s.RGB16UI),B===s.UNSIGNED_INT&&(K=s.RGB32UI),B===s.BYTE&&(K=s.RGB8I),B===s.SHORT&&(K=s.RGB16I),B===s.INT&&(K=s.RGB32I)),_===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),B===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),B===s.UNSIGNED_INT&&(K=s.RGBA32UI),B===s.BYTE&&(K=s.RGBA8I),B===s.SHORT&&(K=s.RGBA16I),B===s.INT&&(K=s.RGBA32I)),_===s.RGB&&B===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),_===s.RGBA){let bt=j?na:qt.getTransfer($);B===s.FLOAT&&(K=s.RGBA32F),B===s.HALF_FLOAT&&(K=s.RGBA16F),B===s.UNSIGNED_BYTE&&(K=bt===ae?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function x(A,_){let B;return A?_===null||_===ri||_===Ls?B=s.DEPTH24_STENCIL8:_===En?B=s.DEPTH32F_STENCIL8:_===Mr&&(B=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===ri||_===Ls?B=s.DEPTH_COMPONENT24:_===En?B=s.DEPTH_COMPONENT32F:_===Mr&&(B=s.DEPTH_COMPONENT16),B}function P(A,_){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==De&&A.minFilter!==ve?Math.log2(Math.max(_.width,_.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?_.mipmaps.length:1}function T(A){let _=A.target;_.removeEventListener("dispose",T),R(_),_.isVideoTexture&&u.delete(_)}function E(A){let _=A.target;_.removeEventListener("dispose",E),M(_)}function R(A){let _=n.get(A);if(_.__webglInit===void 0)return;let B=A.source,$=d.get(B);if($){let j=$[_.__cacheKey];j.usedTimes--,j.usedTimes===0&&S(A),Object.keys($).length===0&&d.delete(B)}n.remove(A)}function S(A){let _=n.get(A);s.deleteTexture(_.__webglTexture);let B=A.source,$=d.get(B);delete $[_.__cacheKey],o.memory.textures--}function M(A){let _=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(_.__webglFramebuffer[$]))for(let j=0;j<_.__webglFramebuffer[$].length;j++)s.deleteFramebuffer(_.__webglFramebuffer[$][j]);else s.deleteFramebuffer(_.__webglFramebuffer[$]);_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer[$])}else{if(Array.isArray(_.__webglFramebuffer))for(let $=0;$<_.__webglFramebuffer.length;$++)s.deleteFramebuffer(_.__webglFramebuffer[$]);else s.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&s.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let $=0;$<_.__webglColorRenderbuffer.length;$++)_.__webglColorRenderbuffer[$]&&s.deleteRenderbuffer(_.__webglColorRenderbuffer[$]);_.__webglDepthRenderbuffer&&s.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let B=A.textures;for(let $=0,j=B.length;$<j;$++){let K=n.get(B[$]);K.__webglTexture&&(s.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(B[$])}n.remove(A)}let C=0;function F(){C=0}function O(){let A=C;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),C+=1,A}function G(A){let _=[];return _.push(A.wrapS),_.push(A.wrapT),_.push(A.wrapR||0),_.push(A.magFilter),_.push(A.minFilter),_.push(A.anisotropy),_.push(A.internalFormat),_.push(A.format),_.push(A.type),_.push(A.generateMipmaps),_.push(A.premultiplyAlpha),_.push(A.flipY),_.push(A.unpackAlignment),_.push(A.colorSpace),_.join()}function Z(A,_){let B=n.get(A);if(A.isVideoTexture&&Pt(A),A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){let $=A.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(B,A,_);return}}e.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+_)}function q(A,_){let B=n.get(A);if(A.version>0&&B.__version!==A.version){Y(B,A,_);return}e.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+_)}function Q(A,_){let B=n.get(A);if(A.version>0&&B.__version!==A.version){Y(B,A,_);return}e.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+_)}function W(A,_){let B=n.get(A);if(A.version>0&&B.__version!==A.version){tt(B,A,_);return}e.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+_)}let ot={[nn]:s.REPEAT,[ni]:s.CLAMP_TO_EDGE,[_r]:s.MIRRORED_REPEAT},dt={[De]:s.NEAREST,[Hl]:s.NEAREST_MIPMAP_NEAREST,[ws]:s.NEAREST_MIPMAP_LINEAR,[ve]:s.LINEAR,[mr]:s.LINEAR_MIPMAP_NEAREST,[tn]:s.LINEAR_MIPMAP_LINEAR},Mt={[Rp]:s.NEVER,[Up]:s.ALWAYS,[Cp]:s.LESS,[Hf]:s.LEQUAL,[Ip]:s.EQUAL,[Dp]:s.GEQUAL,[Pp]:s.GREATER,[Lp]:s.NOTEQUAL};function Ft(A,_){if(_.type===En&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===ve||_.magFilter===mr||_.magFilter===ws||_.magFilter===tn||_.minFilter===ve||_.minFilter===mr||_.minFilter===ws||_.minFilter===tn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,ot[_.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,ot[_.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,ot[_.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,dt[_.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,dt[_.minFilter]),_.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Mt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===De||_.minFilter!==ws&&_.minFilter!==tn||_.type===En&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,i.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function se(A,_){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,_.addEventListener("dispose",T));let $=_.source,j=d.get($);j===void 0&&(j={},d.set($,j));let K=G(_);if(K!==A.__cacheKey){j[K]===void 0&&(j[K]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,B=!0),j[K].usedTimes++;let bt=j[A.__cacheKey];bt!==void 0&&(j[A.__cacheKey].usedTimes--,bt.usedTimes===0&&S(_)),A.__cacheKey=K,A.__webglTexture=j[K].texture}return B}function Y(A,_,B){let $=s.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&($=s.TEXTURE_2D_ARRAY),_.isData3DTexture&&($=s.TEXTURE_3D);let j=se(A,_),K=_.source;e.bindTexture($,A.__webglTexture,s.TEXTURE0+B);let bt=n.get(K);if(K.version!==bt.__version||j===!0){e.activeTexture(s.TEXTURE0+B);let lt=qt.getPrimaries(qt.workingColorSpace),mt=_.colorSpace===Si?null:qt.getPrimaries(_.colorSpace),Qt=_.colorSpace===Si||lt===mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let et=v(_.image,!1,i.maxTextureSize);et=fe(_,et);let gt=r.convert(_.format,_.colorSpace),Lt=r.convert(_.type),Dt=b(_.internalFormat,gt,Lt,_.colorSpace,_.isVideoTexture);Ft($,_);let vt,Kt=_.mipmaps,Ht=_.isVideoTexture!==!0,le=bt.__version===void 0||j===!0,L=K.dataReady,ct=P(_,et);if(_.isDepthTexture)Dt=x(_.format===Ds,_.type),le&&(Ht?e.texStorage2D(s.TEXTURE_2D,1,Dt,et.width,et.height):e.texImage2D(s.TEXTURE_2D,0,Dt,et.width,et.height,0,gt,Lt,null));else if(_.isDataTexture)if(Kt.length>0){Ht&&le&&e.texStorage2D(s.TEXTURE_2D,ct,Dt,Kt[0].width,Kt[0].height);for(let X=0,J=Kt.length;X<J;X++)vt=Kt[X],Ht?L&&e.texSubImage2D(s.TEXTURE_2D,X,0,0,vt.width,vt.height,gt,Lt,vt.data):e.texImage2D(s.TEXTURE_2D,X,Dt,vt.width,vt.height,0,gt,Lt,vt.data);_.generateMipmaps=!1}else Ht?(le&&e.texStorage2D(s.TEXTURE_2D,ct,Dt,et.width,et.height),L&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,et.width,et.height,gt,Lt,et.data)):e.texImage2D(s.TEXTURE_2D,0,Dt,et.width,et.height,0,gt,Lt,et.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Ht&&le&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ct,Dt,Kt[0].width,Kt[0].height,et.depth);for(let X=0,J=Kt.length;X<J;X++)if(vt=Kt[X],_.format!==Ye)if(gt!==null)if(Ht){if(L)if(_.layerUpdates.size>0){let ft=cf(vt.width,vt.height,_.format,_.type);for(let ht of _.layerUpdates){let Ot=vt.data.subarray(ht*ft/vt.data.BYTES_PER_ELEMENT,(ht+1)*ft/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,ht,vt.width,vt.height,1,gt,Ot)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,0,vt.width,vt.height,et.depth,gt,vt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,X,Dt,vt.width,vt.height,et.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ht?L&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,0,vt.width,vt.height,et.depth,gt,Lt,vt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,X,Dt,vt.width,vt.height,et.depth,0,gt,Lt,vt.data)}else{Ht&&le&&e.texStorage2D(s.TEXTURE_2D,ct,Dt,Kt[0].width,Kt[0].height);for(let X=0,J=Kt.length;X<J;X++)vt=Kt[X],_.format!==Ye?gt!==null?Ht?L&&e.compressedTexSubImage2D(s.TEXTURE_2D,X,0,0,vt.width,vt.height,gt,vt.data):e.compressedTexImage2D(s.TEXTURE_2D,X,Dt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?L&&e.texSubImage2D(s.TEXTURE_2D,X,0,0,vt.width,vt.height,gt,Lt,vt.data):e.texImage2D(s.TEXTURE_2D,X,Dt,vt.width,vt.height,0,gt,Lt,vt.data)}else if(_.isDataArrayTexture)if(Ht){if(le&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ct,Dt,et.width,et.height,et.depth),L)if(_.layerUpdates.size>0){let X=cf(et.width,et.height,_.format,_.type);for(let J of _.layerUpdates){let ft=et.data.subarray(J*X/et.data.BYTES_PER_ELEMENT,(J+1)*X/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,J,et.width,et.height,1,gt,Lt,ft)}_.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,gt,Lt,et.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Dt,et.width,et.height,et.depth,0,gt,Lt,et.data);else if(_.isData3DTexture)Ht?(le&&e.texStorage3D(s.TEXTURE_3D,ct,Dt,et.width,et.height,et.depth),L&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,gt,Lt,et.data)):e.texImage3D(s.TEXTURE_3D,0,Dt,et.width,et.height,et.depth,0,gt,Lt,et.data);else if(_.isFramebufferTexture){if(le)if(Ht)e.texStorage2D(s.TEXTURE_2D,ct,Dt,et.width,et.height);else{let X=et.width,J=et.height;for(let ft=0;ft<ct;ft++)e.texImage2D(s.TEXTURE_2D,ft,Dt,X,J,0,gt,Lt,null),X>>=1,J>>=1}}else if(Kt.length>0){if(Ht&&le){let X=Rt(Kt[0]);e.texStorage2D(s.TEXTURE_2D,ct,Dt,X.width,X.height)}for(let X=0,J=Kt.length;X<J;X++)vt=Kt[X],Ht?L&&e.texSubImage2D(s.TEXTURE_2D,X,0,0,gt,Lt,vt):e.texImage2D(s.TEXTURE_2D,X,Dt,gt,Lt,vt);_.generateMipmaps=!1}else if(Ht){if(le){let X=Rt(et);e.texStorage2D(s.TEXTURE_2D,ct,Dt,X.width,X.height)}L&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,gt,Lt,et)}else e.texImage2D(s.TEXTURE_2D,0,Dt,gt,Lt,et);m(_)&&p($),bt.__version=K.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function tt(A,_,B){if(_.image.length!==6)return;let $=se(A,_),j=_.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+B);let K=n.get(j);if(j.version!==K.__version||$===!0){e.activeTexture(s.TEXTURE0+B);let bt=qt.getPrimaries(qt.workingColorSpace),lt=_.colorSpace===Si?null:qt.getPrimaries(_.colorSpace),mt=_.colorSpace===Si||bt===lt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let Qt=_.isCompressedTexture||_.image[0].isCompressedTexture,et=_.image[0]&&_.image[0].isDataTexture,gt=[];for(let J=0;J<6;J++)!Qt&&!et?gt[J]=v(_.image[J],!0,i.maxCubemapSize):gt[J]=et?_.image[J].image:_.image[J],gt[J]=fe(_,gt[J]);let Lt=gt[0],Dt=r.convert(_.format,_.colorSpace),vt=r.convert(_.type),Kt=b(_.internalFormat,Dt,vt,_.colorSpace),Ht=_.isVideoTexture!==!0,le=K.__version===void 0||$===!0,L=j.dataReady,ct=P(_,Lt);Ft(s.TEXTURE_CUBE_MAP,_);let X;if(Qt){Ht&&le&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ct,Kt,Lt.width,Lt.height);for(let J=0;J<6;J++){X=gt[J].mipmaps;for(let ft=0;ft<X.length;ft++){let ht=X[ft];_.format!==Ye?Dt!==null?Ht?L&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft,0,0,ht.width,ht.height,Dt,ht.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft,Kt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft,0,0,ht.width,ht.height,Dt,vt,ht.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft,Kt,ht.width,ht.height,0,Dt,vt,ht.data)}}}else{if(X=_.mipmaps,Ht&&le){X.length>0&&ct++;let J=Rt(gt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ct,Kt,J.width,J.height)}for(let J=0;J<6;J++)if(et){Ht?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,gt[J].width,gt[J].height,Dt,vt,gt[J].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Kt,gt[J].width,gt[J].height,0,Dt,vt,gt[J].data);for(let ft=0;ft<X.length;ft++){let Ot=X[ft].image[J].image;Ht?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft+1,0,0,Ot.width,Ot.height,Dt,vt,Ot.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft+1,Kt,Ot.width,Ot.height,0,Dt,vt,Ot.data)}}else{Ht?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Dt,vt,gt[J]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Kt,Dt,vt,gt[J]);for(let ft=0;ft<X.length;ft++){let ht=X[ft];Ht?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft+1,0,0,Dt,vt,ht.image[J]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft+1,Kt,Dt,vt,ht.image[J])}}}m(_)&&p(s.TEXTURE_CUBE_MAP),K.__version=j.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function at(A,_,B,$,j,K){let bt=r.convert(B.format,B.colorSpace),lt=r.convert(B.type),mt=b(B.internalFormat,bt,lt,B.colorSpace),Qt=n.get(_),et=n.get(B);if(et.__renderTarget=_,!Qt.__hasExternalTextures){let gt=Math.max(1,_.width>>K),Lt=Math.max(1,_.height>>K);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?e.texImage3D(j,K,mt,gt,Lt,_.depth,0,bt,lt,null):e.texImage2D(j,K,mt,gt,Lt,0,bt,lt,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),Zt(_)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,$,j,et.__webglTexture,0,Yt(_)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,$,j,et.__webglTexture,K),e.bindFramebuffer(s.FRAMEBUFFER,null)}function it(A,_,B){if(s.bindRenderbuffer(s.RENDERBUFFER,A),_.depthBuffer){let $=_.depthTexture,j=$&&$.isDepthTexture?$.type:null,K=x(_.stencilBuffer,j),bt=_.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=Yt(_);Zt(_)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,lt,K,_.width,_.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,lt,K,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,K,_.width,_.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,bt,s.RENDERBUFFER,A)}else{let $=_.textures;for(let j=0;j<$.length;j++){let K=$[j],bt=r.convert(K.format,K.colorSpace),lt=r.convert(K.type),mt=b(K.internalFormat,bt,lt,K.colorSpace),Qt=Yt(_);B&&Zt(_)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Qt,mt,_.width,_.height):Zt(_)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Qt,mt,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,mt,_.width,_.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function St(A,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(_.depthTexture);$.__renderTarget=_,(!$.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),Z(_.depthTexture,0);let j=$.__webglTexture,K=Yt(_);if(_.depthTexture.format===Es)Zt(_)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,j,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,j,0);else if(_.depthTexture.format===Ds)Zt(_)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,j,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function It(A){let _=n.get(A),B=A.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==A.depthTexture){let $=A.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),$){let j=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,$.removeEventListener("dispose",j)};$.addEventListener("dispose",j),_.__depthDisposeCallback=j}_.__boundDepthTexture=$}if(A.depthTexture&&!_.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");St(_.__webglFramebuffer,A)}else if(B){_.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[$]),_.__webglDepthbuffer[$]===void 0)_.__webglDepthbuffer[$]=s.createRenderbuffer(),it(_.__webglDepthbuffer[$],A,!1);else{let j=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=_.__webglDepthbuffer[$];s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,K)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=s.createRenderbuffer(),it(_.__webglDepthbuffer,A,!1);else{let $=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=_.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,j)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function zt(A,_,B){let $=n.get(A);_!==void 0&&at($.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&It(A)}function ge(A){let _=A.texture,B=n.get(A),$=n.get(_);A.addEventListener("dispose",E);let j=A.textures,K=A.isWebGLCubeRenderTarget===!0,bt=j.length>1;if(bt||($.__webglTexture===void 0&&($.__webglTexture=s.createTexture()),$.__version=_.version,o.memory.textures++),K){B.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(_.mipmaps&&_.mipmaps.length>0){B.__webglFramebuffer[lt]=[];for(let mt=0;mt<_.mipmaps.length;mt++)B.__webglFramebuffer[lt][mt]=s.createFramebuffer()}else B.__webglFramebuffer[lt]=s.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){B.__webglFramebuffer=[];for(let lt=0;lt<_.mipmaps.length;lt++)B.__webglFramebuffer[lt]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(bt)for(let lt=0,mt=j.length;lt<mt;lt++){let Qt=n.get(j[lt]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=s.createTexture(),o.memory.textures++)}if(A.samples>0&&Zt(A)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let lt=0;lt<j.length;lt++){let mt=j[lt];B.__webglColorRenderbuffer[lt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[lt]);let Qt=r.convert(mt.format,mt.colorSpace),et=r.convert(mt.type),gt=b(mt.internalFormat,Qt,et,mt.colorSpace,A.isXRRenderTarget===!0),Lt=Yt(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,Lt,gt,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,B.__webglColorRenderbuffer[lt])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),it(B.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(K){e.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture),Ft(s.TEXTURE_CUBE_MAP,_);for(let lt=0;lt<6;lt++)if(_.mipmaps&&_.mipmaps.length>0)for(let mt=0;mt<_.mipmaps.length;mt++)at(B.__webglFramebuffer[lt][mt],A,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,mt);else at(B.__webglFramebuffer[lt],A,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);m(_)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let lt=0,mt=j.length;lt<mt;lt++){let Qt=j[lt],et=n.get(Qt);e.bindTexture(s.TEXTURE_2D,et.__webglTexture),Ft(s.TEXTURE_2D,Qt),at(B.__webglFramebuffer,A,Qt,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,0),m(Qt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let lt=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(lt=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(lt,$.__webglTexture),Ft(lt,_),_.mipmaps&&_.mipmaps.length>0)for(let mt=0;mt<_.mipmaps.length;mt++)at(B.__webglFramebuffer[mt],A,_,s.COLOR_ATTACHMENT0,lt,mt);else at(B.__webglFramebuffer,A,_,s.COLOR_ATTACHMENT0,lt,0);m(_)&&p(lt),e.unbindTexture()}A.depthBuffer&&It(A)}function jt(A){let _=A.textures;for(let B=0,$=_.length;B<$;B++){let j=_[B];if(m(j)){let K=y(A),bt=n.get(j).__webglTexture;e.bindTexture(K,bt),p(K),e.unbindTexture()}}}let _e=[],N=[];function ln(A){if(A.samples>0){if(Zt(A)===!1){let _=A.textures,B=A.width,$=A.height,j=s.COLOR_BUFFER_BIT,K=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,bt=n.get(A),lt=_.length>1;if(lt)for(let mt=0;mt<_.length;mt++)e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let mt=0;mt<_.length;mt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),lt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,bt.__webglColorRenderbuffer[mt]);let Qt=n.get(_[mt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Qt,0)}s.blitFramebuffer(0,0,B,$,0,0,B,$,j,s.NEAREST),c===!0&&(_e.length=0,N.length=0,_e.push(s.COLOR_ATTACHMENT0+mt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(_e.push(K),N.push(K),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,N)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,_e))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),lt)for(let mt=0;mt<_.length;mt++){e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,bt.__webglColorRenderbuffer[mt]);let Qt=n.get(_[mt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.TEXTURE_2D,Qt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let _=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[_])}}}function Yt(A){return Math.min(i.maxSamples,A.samples)}function Zt(A){let _=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Pt(A){let _=o.render.frame;u.get(A)!==_&&(u.set(A,_),A.update())}function fe(A,_){let B=A.colorSpace,$=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==Ne&&B!==Si&&(qt.getTransfer(B)===ae?($!==Ye||j!==fn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),_}function Rt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=F,this.setTexture2D=Z,this.setTexture2DArray=q,this.setTexture3D=Q,this.setTextureCube=W,this.rebindTextures=zt,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=jt,this.updateMultisampleRenderTarget=ln,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=at,this.useMultisampledRTT=Zt}function Wx(s,t){function e(n,i=Si){let r,o=qt.getTransfer(i);if(n===fn)return s.UNSIGNED_BYTE;if(n===Gl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Wl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Df)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Pf)return s.BYTE;if(n===Lf)return s.SHORT;if(n===Mr)return s.UNSIGNED_SHORT;if(n===Vl)return s.INT;if(n===ri)return s.UNSIGNED_INT;if(n===En)return s.FLOAT;if(n===vn)return s.HALF_FLOAT;if(n===Uf)return s.ALPHA;if(n===Nf)return s.RGB;if(n===Ye)return s.RGBA;if(n===Ff)return s.LUMINANCE;if(n===Of)return s.LUMINANCE_ALPHA;if(n===Es)return s.DEPTH_COMPONENT;if(n===Ds)return s.DEPTH_STENCIL;if(n===Ys)return s.RED;if(n===Xl)return s.RED_INTEGER;if(n===ta)return s.RG;if(n===ql)return s.RG_INTEGER;if(n===Yl)return s.RGBA_INTEGER;if(n===So||n===To||n===Eo||n===Ao)if(o===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===So)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===So)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ao)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bc||n===zc||n===Hc||n===Vc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Gc||n===Wc||n===Xc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Gc||n===Wc)return o===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===qc||n===Yc||n===Zc||n===Kc||n===$c||n===Jc||n===jc||n===Qc||n===tl||n===el||n===nl||n===il||n===sl||n===rl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Kc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$c)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===el)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===il)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ro||n===ol||n===al)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ro)return o===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ol)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===al)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===kf||n===cl||n===ll||n===hl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ro)return r.COMPRESSED_RED_RGTC1_EXT;if(n===cl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ll)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ls?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var wl=class extends Ae{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},en=class extends me{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xx={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new en,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new en,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new en,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,g=.005;l.inputState.pinching&&d>h+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=h-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xx)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new en;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},qx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yx=`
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

}`,Sl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new Ue,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new xe({vertexShader:qx,fragmentShader:Yx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Jt(new On(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tl=class extends Ei{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,d=null,h=null,g=null,v=new Sl,m=e.getContextAttributes(),p=null,y=null,b=[],x=[],P=new Et,T=null,E=new Ae;E.viewport=new $t;let R=new Ae;R.viewport=new $t;let S=[E,R],M=new wl,C=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let tt=b[Y];return tt===void 0&&(tt=new xr,b[Y]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(Y){let tt=b[Y];return tt===void 0&&(tt=new xr,b[Y]=tt),tt.getGripSpace()},this.getHand=function(Y){let tt=b[Y];return tt===void 0&&(tt=new xr,b[Y]=tt),tt.getHandSpace()};function O(Y){let tt=x.indexOf(Y.inputSource);if(tt===-1)return;let at=b[tt];at!==void 0&&(at.update(Y.inputSource,Y.frame,l||o),at.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",Z);for(let Y=0;Y<b.length;Y++){let tt=x[Y];tt!==null&&(x[Y]=null,b[Y].disconnect(tt))}C=null,F=null,v.reset(),t.setRenderTarget(p),h=null,d=null,f=null,i=null,y=null,se.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",G),i.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(P),i.renderState.layers===void 0){let tt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(i,e,tt),i.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new sn(h.framebufferWidth,h.framebufferHeight,{format:Ye,type:fn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let tt=null,at=null,it=null;m.depth&&(it=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=m.stencil?Ds:Es,at=m.stencil?Ls:ri);let St={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};f=new XRWebGLBinding(i,e),d=f.createProjectionLayer(St),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new sn(d.textureWidth,d.textureHeight,{format:Ye,type:fn,depthTexture:new Hs(d.textureWidth,d.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),se.setContext(i),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Z(Y){for(let tt=0;tt<Y.removed.length;tt++){let at=Y.removed[tt],it=x.indexOf(at);it>=0&&(x[it]=null,b[it].disconnect(at))}for(let tt=0;tt<Y.added.length;tt++){let at=Y.added[tt],it=x.indexOf(at);if(it===-1){for(let It=0;It<b.length;It++)if(It>=x.length){x.push(at),it=It;break}else if(x[It]===null){x[It]=at,it=It;break}if(it===-1)break}let St=b[it];St&&St.connect(at)}}let q=new I,Q=new I;function W(Y,tt,at){q.setFromMatrixPosition(tt.matrixWorld),Q.setFromMatrixPosition(at.matrixWorld);let it=q.distanceTo(Q),St=tt.projectionMatrix.elements,It=at.projectionMatrix.elements,zt=St[14]/(St[10]-1),ge=St[14]/(St[10]+1),jt=(St[9]+1)/St[5],_e=(St[9]-1)/St[5],N=(St[8]-1)/St[0],ln=(It[8]+1)/It[0],Yt=zt*N,Zt=zt*ln,Pt=it/(-N+ln),fe=Pt*-N;if(tt.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(fe),Y.translateZ(Pt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),St[10]===-1)Y.projectionMatrix.copy(tt.projectionMatrix),Y.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let Rt=zt+Pt,A=ge+Pt,_=Yt-fe,B=Zt+(it-fe),$=jt*ge/A*Rt,j=_e*ge/A*Rt;Y.projectionMatrix.makePerspective(_,B,$,j,Rt,A),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ot(Y,tt){tt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(tt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let tt=Y.near,at=Y.far;v.texture!==null&&(v.depthNear>0&&(tt=v.depthNear),v.depthFar>0&&(at=v.depthFar)),M.near=R.near=E.near=tt,M.far=R.far=E.far=at,(C!==M.near||F!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),C=M.near,F=M.far),E.layers.mask=Y.layers.mask|2,R.layers.mask=Y.layers.mask|4,M.layers.mask=E.layers.mask|R.layers.mask;let it=Y.parent,St=M.cameras;ot(M,it);for(let It=0;It<St.length;It++)ot(St[It],it);St.length===2?W(M,E,R):M.projectionMatrix.copy(E.projectionMatrix),dt(Y,M,it)};function dt(Y,tt,at){at===null?Y.matrix.copy(tt.matrixWorld):(Y.matrix.copy(at.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(tt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(tt.projectionMatrix),Y.projectionMatrixInverse.copy(tt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Fs*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&h===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let Mt=null;function Ft(Y,tt){if(u=tt.getViewerPose(l||o),g=tt,u!==null){let at=u.views;h!==null&&(t.setRenderTargetFramebuffer(y,h.framebuffer),t.setRenderTarget(y));let it=!1;at.length!==M.cameras.length&&(M.cameras.length=0,it=!0);for(let It=0;It<at.length;It++){let zt=at[It],ge=null;if(h!==null)ge=h.getViewport(zt);else{let _e=f.getViewSubImage(d,zt);ge=_e.viewport,It===0&&(t.setRenderTargetTextures(y,_e.colorTexture,d.ignoreDepthValues?void 0:_e.depthStencilTexture),t.setRenderTarget(y))}let jt=S[It];jt===void 0&&(jt=new Ae,jt.layers.enable(It),jt.viewport=new $t,S[It]=jt),jt.matrix.fromArray(zt.transform.matrix),jt.matrix.decompose(jt.position,jt.quaternion,jt.scale),jt.projectionMatrix.fromArray(zt.projectionMatrix),jt.projectionMatrixInverse.copy(jt.projectionMatrix).invert(),jt.viewport.set(ge.x,ge.y,ge.width,ge.height),It===0&&(M.matrix.copy(jt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),it===!0&&M.cameras.push(jt)}let St=i.enabledFeatures;if(St&&St.includes("depth-sensing")){let It=f.getDepthInformation(at[0]);It&&It.isValid&&It.texture&&v.init(t,It,i.renderState)}}for(let at=0;at<b.length;at++){let it=x[at],St=b[at];it!==null&&St!==void 0&&St.update(it,tt,l||o)}Mt&&Mt(Y,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),g=null}let se=new qf;se.setAnimationLoop(Ft),this.setAnimationLoop=function(Y){Mt=Y},this.dispose=function(){}}},Wi=new pn,Zx=new Ct;function Kx(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Xf(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,y,b,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&h(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,b):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ve&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ve&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=t.get(p),b=y.envMap,x=y.envMapRotation;b&&(m.envMap.value=b,Wi.copy(x),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),m.envMapRotation.value.setFromMatrix4(Zx.makeRotationFromEuler(Wi)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ve&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function $x(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,b){let x=b.program;n.uniformBlockBinding(y,x)}function l(y,b){let x=i[y.id];x===void 0&&(g(y),x=u(y),i[y.id]=x,y.addEventListener("dispose",m));let P=b.program;n.updateUBOMapping(y,P);let T=t.render.frame;r[y.id]!==T&&(d(y),r[y.id]=T)}function u(y){let b=f();y.__bindingPointIndex=b;let x=s.createBuffer(),P=y.__size,T=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,P,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,x),x}function f(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let b=i[y.id],x=y.uniforms,P=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let T=0,E=x.length;T<E;T++){let R=Array.isArray(x[T])?x[T]:[x[T]];for(let S=0,M=R.length;S<M;S++){let C=R[S];if(h(C,T,S,P)===!0){let F=C.__offset,O=Array.isArray(C.value)?C.value:[C.value],G=0;for(let Z=0;Z<O.length;Z++){let q=O[Z],Q=v(q);typeof q=="number"||typeof q=="boolean"?(C.__data[0]=q,s.bufferSubData(s.UNIFORM_BUFFER,F+G,C.__data)):q.isMatrix3?(C.__data[0]=q.elements[0],C.__data[1]=q.elements[1],C.__data[2]=q.elements[2],C.__data[3]=0,C.__data[4]=q.elements[3],C.__data[5]=q.elements[4],C.__data[6]=q.elements[5],C.__data[7]=0,C.__data[8]=q.elements[6],C.__data[9]=q.elements[7],C.__data[10]=q.elements[8],C.__data[11]=0):(q.toArray(C.__data,G),G+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,F,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,b,x,P){let T=y.value,E=b+"_"+x;if(P[E]===void 0)return typeof T=="number"||typeof T=="boolean"?P[E]=T:P[E]=T.clone(),!0;{let R=P[E];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return P[E]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function g(y){let b=y.uniforms,x=0,P=16;for(let E=0,R=b.length;E<R;E++){let S=Array.isArray(b[E])?b[E]:[b[E]];for(let M=0,C=S.length;M<C;M++){let F=S[M],O=Array.isArray(F.value)?F.value:[F.value];for(let G=0,Z=O.length;G<Z;G++){let q=O[G],Q=v(q),W=x%P,ot=W%Q.boundary,dt=W+ot;x+=ot,dt!==0&&P-dt<Q.storage&&(x+=P-dt),F.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=x,x+=Q.storage}}}let T=x%P;return T>0&&(x+=P-T),y.__size=x,y.__cache={},this}function v(y){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),b}function m(y){let b=y.target;b.removeEventListener("dispose",m);let x=o.indexOf(b.__bindingPointIndex);o.splice(x,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function p(){for(let y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var Oo=class{constructor(t={}){let{canvas:e=Jp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,y=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ee,this.toneMapping=Un,this.toneMappingExposure=1;let x=this,P=!1,T=0,E=0,R=null,S=-1,M=null,C=new $t,F=new $t,O=null,G=new Tt(0),Z=0,q=e.width,Q=e.height,W=1,ot=null,dt=null,Mt=new $t(0,0,q,Q),Ft=new $t(0,0,q,Q),se=!1,Y=new Zi,tt=!1,at=!1,it=new Ct,St=new Ct,It=new I,zt=new $t,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},jt=!1;function _e(){return R===null?W:1}let N=n;function ln(w,D){return e.getContext(w,D)}try{let w={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",ht,!1),N===null){let D="webgl2";if(N=ln(D,w),N===null)throw ln(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Yt,Zt,Pt,fe,Rt,A,_,B,$,j,K,bt,lt,mt,Qt,et,gt,Lt,Dt,vt,Kt,Ht,le,L;function ct(){Yt=new fv(N),Yt.init(),Ht=new Wx(N,Yt),Zt=new ov(N,Yt,t,Ht),Pt=new Hx(N,Yt),Zt.reverseDepthBuffer&&d&&Pt.buffers.depth.setReversed(!0),fe=new mv(N),Rt=new Rx,A=new Gx(N,Yt,Pt,Rt,Zt,Ht,fe),_=new cv(x),B=new uv(x),$=new bm(N),le=new sv(N,$),j=new dv(N,$,fe,le),K=new vv(N,j,$,fe),Dt=new gv(N,Zt,A),et=new av(Rt),bt=new Ax(x,_,B,Yt,Zt,le,et),lt=new Kx(x,Rt),mt=new Ix,Qt=new Fx(Yt),Lt=new iv(x,_,B,Pt,K,h,c),gt=new Bx(x,K,Zt),L=new $x(N,fe,Zt,Pt),vt=new rv(N,Yt,fe),Kt=new pv(N,Yt,fe),fe.programs=bt.programs,x.capabilities=Zt,x.extensions=Yt,x.properties=Rt,x.renderLists=mt,x.shadowMap=gt,x.state=Pt,x.info=fe}ct();let X=new Tl(x,N);this.xr=X,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let w=Yt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Yt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(w){w!==void 0&&(W=w,this.setSize(q,Q,!1))},this.getSize=function(w){return w.set(q,Q)},this.setSize=function(w,D,H=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=w,Q=D,e.width=Math.floor(w*W),e.height=Math.floor(D*W),H===!0&&(e.style.width=w+"px",e.style.height=D+"px"),this.setViewport(0,0,w,D)},this.getDrawingBufferSize=function(w){return w.set(q*W,Q*W).floor()},this.setDrawingBufferSize=function(w,D,H){q=w,Q=D,W=H,e.width=Math.floor(w*H),e.height=Math.floor(D*H),this.setViewport(0,0,w,D)},this.getCurrentViewport=function(w){return w.copy(C)},this.getViewport=function(w){return w.copy(Mt)},this.setViewport=function(w,D,H,V){w.isVector4?Mt.set(w.x,w.y,w.z,w.w):Mt.set(w,D,H,V),Pt.viewport(C.copy(Mt).multiplyScalar(W).round())},this.getScissor=function(w){return w.copy(Ft)},this.setScissor=function(w,D,H,V){w.isVector4?Ft.set(w.x,w.y,w.z,w.w):Ft.set(w,D,H,V),Pt.scissor(F.copy(Ft).multiplyScalar(W).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(w){Pt.setScissorTest(se=w)},this.setOpaqueSort=function(w){ot=w},this.setTransparentSort=function(w){dt=w},this.getClearColor=function(w){return w.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor.apply(Lt,arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha.apply(Lt,arguments)},this.clear=function(w=!0,D=!0,H=!0){let V=0;if(w){let U=!1;if(R!==null){let nt=R.texture.format;U=nt===Yl||nt===ql||nt===Xl}if(U){let nt=R.texture.type,ut=nt===fn||nt===ri||nt===Mr||nt===Ls||nt===Gl||nt===Wl,xt=Lt.getClearColor(),yt=Lt.getClearAlpha(),Nt=xt.r,kt=xt.g,_t=xt.b;ut?(g[0]=Nt,g[1]=kt,g[2]=_t,g[3]=yt,N.clearBufferuiv(N.COLOR,0,g)):(v[0]=Nt,v[1]=kt,v[2]=_t,v[3]=yt,N.clearBufferiv(N.COLOR,0,v))}else V|=N.COLOR_BUFFER_BIT}D&&(V|=N.DEPTH_BUFFER_BIT),H&&(V|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),mt.dispose(),Qt.dispose(),Rt.dispose(),_.dispose(),B.dispose(),K.dispose(),le.dispose(),L.dispose(),bt.dispose(),X.dispose(),X.removeEventListener("sessionstart",tu),X.removeEventListener("sessionend",eu),ki.stop()};function J(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function ft(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let w=fe.autoReset,D=gt.enabled,H=gt.autoUpdate,V=gt.needsUpdate,U=gt.type;ct(),fe.autoReset=w,gt.enabled=D,gt.autoUpdate=H,gt.needsUpdate=V,gt.type=U}function ht(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ot(w){let D=w.target;D.removeEventListener("dispose",Ot),ye(D)}function ye(w){Be(w),Rt.remove(w)}function Be(w){let D=Rt.get(w).programs;D!==void 0&&(D.forEach(function(H){bt.releaseProgram(H)}),w.isShaderMaterial&&bt.releaseShaderCache(w))}this.renderBufferDirect=function(w,D,H,V,U,nt){D===null&&(D=ge);let ut=U.isMesh&&U.matrixWorld.determinant()<0,xt=qd(w,D,H,V,U);Pt.setMaterial(V,ut);let yt=H.index,Nt=1;if(V.wireframe===!0){if(yt=j.getWireframeAttribute(H),yt===void 0)return;Nt=2}let kt=H.drawRange,_t=H.attributes.position,ee=kt.start*Nt,he=(kt.start+kt.count)*Nt;nt!==null&&(ee=Math.max(ee,nt.start*Nt),he=Math.min(he,(nt.start+nt.count)*Nt)),yt!==null?(ee=Math.max(ee,0),he=Math.min(he,yt.count)):_t!=null&&(ee=Math.max(ee,0),he=Math.min(he,_t.count));let de=he-ee;if(de<0||de===1/0)return;le.setup(U,V,xt,H,yt);let qe,ne=vt;if(yt!==null&&(qe=$.get(yt),ne=Kt,ne.setIndex(qe)),U.isMesh)V.wireframe===!0?(Pt.setLineWidth(V.wireframeLinewidth*_e()),ne.setMode(N.LINES)):ne.setMode(N.TRIANGLES);else if(U.isLine){let wt=V.linewidth;wt===void 0&&(wt=1),Pt.setLineWidth(wt*_e()),U.isLineSegments?ne.setMode(N.LINES):U.isLineLoop?ne.setMode(N.LINE_LOOP):ne.setMode(N.LINE_STRIP)}else U.isPoints?ne.setMode(N.POINTS):U.isSprite&&ne.setMode(N.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)ne.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Yt.get("WEBGL_multi_draw"))ne.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let wt=U._multiDrawStarts,Xn=U._multiDrawCounts,ie=U._multiDrawCount,Mn=yt?$.get(yt).bytesPerElement:1,as=Rt.get(V).currentProgram.getUniforms();for(let Je=0;Je<ie;Je++)as.setValue(N,"_gl_DrawID",Je),ne.render(wt[Je]/Mn,Xn[Je])}else if(U.isInstancedMesh)ne.renderInstances(ee,de,U.count);else if(H.isInstancedBufferGeometry){let wt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Xn=Math.min(H.instanceCount,wt);ne.renderInstances(ee,de,Xn)}else ne.render(ee,de)};function re(w,D,H){w.transparent===!0&&w.side===Re&&w.forceSinglePass===!1?(w.side=Ve,w.needsUpdate=!0,Kr(w,D,H),w.side=Nn,w.needsUpdate=!0,Kr(w,D,H),w.side=Re):Kr(w,D,H)}this.compile=function(w,D,H=null){H===null&&(H=w),p=Qt.get(H),p.init(D),b.push(p),H.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),w!==H&&w.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),p.setupLights();let V=new Set;return w.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let nt=U.material;if(nt)if(Array.isArray(nt))for(let ut=0;ut<nt.length;ut++){let xt=nt[ut];re(xt,H,U),V.add(xt)}else re(nt,H,U),V.add(nt)}),b.pop(),p=null,V},this.compileAsync=function(w,D,H=null){let V=this.compile(w,D,H);return new Promise(U=>{function nt(){if(V.forEach(function(ut){Rt.get(ut).currentProgram.isReady()&&V.delete(ut)}),V.size===0){U(w);return}setTimeout(nt,10)}Yt.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let _n=null;function Wn(w){_n&&_n(w)}function tu(){ki.stop()}function eu(){ki.start()}let ki=new qf;ki.setAnimationLoop(Wn),typeof self<"u"&&ki.setContext(self),this.setAnimationLoop=function(w){_n=w,X.setAnimationLoop(w),w===null?ki.stop():ki.start()},X.addEventListener("sessionstart",tu),X.addEventListener("sessionend",eu),this.render=function(w,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(D),D=X.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,D,R),p=Qt.get(w,b.length),p.init(D),b.push(p),St.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),Y.setFromProjectionMatrix(St),at=this.localClippingEnabled,tt=et.init(this.clippingPlanes,at),m=mt.get(w,y.length),m.init(),y.push(m),X.enabled===!0&&X.isPresenting===!0){let nt=x.xr.getDepthSensingMesh();nt!==null&&$a(nt,D,-1/0,x.sortObjects)}$a(w,D,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ot,dt),jt=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,jt&&Lt.addToRenderList(m,w),this.info.render.frame++,tt===!0&&et.beginShadows();let H=p.state.shadowsArray;gt.render(H,w,D),tt===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=m.opaque,U=m.transmissive;if(p.setupLights(),D.isArrayCamera){let nt=D.cameras;if(U.length>0)for(let ut=0,xt=nt.length;ut<xt;ut++){let yt=nt[ut];iu(V,U,w,yt)}jt&&Lt.render(w);for(let ut=0,xt=nt.length;ut<xt;ut++){let yt=nt[ut];nu(m,w,yt,yt.viewport)}}else U.length>0&&iu(V,U,w,D),jt&&Lt.render(w),nu(m,w,D);R!==null&&(A.updateMultisampleRenderTarget(R),A.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(x,w,D),le.resetDefaultState(),S=-1,M=null,b.pop(),b.length>0?(p=b[b.length-1],tt===!0&&et.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function $a(w,D,H,V){if(w.visible===!1)return;if(w.layers.test(D.layers)){if(w.isGroup)H=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(D);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Y.intersectsSprite(w)){V&&zt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(St);let ut=K.update(w),xt=w.material;xt.visible&&m.push(w,ut,xt,H,zt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Y.intersectsObject(w))){let ut=K.update(w),xt=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),zt.copy(w.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),zt.copy(ut.boundingSphere.center)),zt.applyMatrix4(w.matrixWorld).applyMatrix4(St)),Array.isArray(xt)){let yt=ut.groups;for(let Nt=0,kt=yt.length;Nt<kt;Nt++){let _t=yt[Nt],ee=xt[_t.materialIndex];ee&&ee.visible&&m.push(w,ut,ee,H,zt.z,_t)}}else xt.visible&&m.push(w,ut,xt,H,zt.z,null)}}let nt=w.children;for(let ut=0,xt=nt.length;ut<xt;ut++)$a(nt[ut],D,H,V)}function nu(w,D,H,V){let U=w.opaque,nt=w.transmissive,ut=w.transparent;p.setupLightsView(H),tt===!0&&et.setGlobalState(x.clippingPlanes,H),V&&Pt.viewport(C.copy(V)),U.length>0&&Zr(U,D,H),nt.length>0&&Zr(nt,D,H),ut.length>0&&Zr(ut,D,H),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function iu(w,D,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new sn(1,1,{generateMipmaps:!0,type:Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float")?vn:fn,minFilter:tn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qt.workingColorSpace}));let nt=p.state.transmissionRenderTarget[V.id],ut=V.viewport||C;nt.setSize(ut.z,ut.w);let xt=x.getRenderTarget();x.setRenderTarget(nt),x.getClearColor(G),Z=x.getClearAlpha(),Z<1&&x.setClearColor(16777215,.5),x.clear(),jt&&Lt.render(H);let yt=x.toneMapping;x.toneMapping=Un;let Nt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),tt===!0&&et.setGlobalState(x.clippingPlanes,V),Zr(w,H,V),A.updateMultisampleRenderTarget(nt),A.updateRenderTargetMipmap(nt),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let _t=0,ee=D.length;_t<ee;_t++){let he=D[_t],de=he.object,qe=he.geometry,ne=he.material,wt=he.group;if(ne.side===Re&&de.layers.test(V.layers)){let Xn=ne.side;ne.side=Ve,ne.needsUpdate=!0,su(de,H,V,qe,ne,wt),ne.side=Xn,ne.needsUpdate=!0,kt=!0}}kt===!0&&(A.updateMultisampleRenderTarget(nt),A.updateRenderTargetMipmap(nt))}x.setRenderTarget(xt),x.setClearColor(G,Z),Nt!==void 0&&(V.viewport=Nt),x.toneMapping=yt}function Zr(w,D,H){let V=D.isScene===!0?D.overrideMaterial:null;for(let U=0,nt=w.length;U<nt;U++){let ut=w[U],xt=ut.object,yt=ut.geometry,Nt=V===null?ut.material:V,kt=ut.group;xt.layers.test(H.layers)&&su(xt,D,H,yt,Nt,kt)}}function su(w,D,H,V,U,nt){w.onBeforeRender(x,D,H,V,U,nt),w.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),U.onBeforeRender(x,D,H,V,w,nt),U.transparent===!0&&U.side===Re&&U.forceSinglePass===!1?(U.side=Ve,U.needsUpdate=!0,x.renderBufferDirect(H,D,V,U,w,nt),U.side=Nn,U.needsUpdate=!0,x.renderBufferDirect(H,D,V,U,w,nt),U.side=Re):x.renderBufferDirect(H,D,V,U,w,nt),w.onAfterRender(x,D,H,V,U,nt)}function Kr(w,D,H){D.isScene!==!0&&(D=ge);let V=Rt.get(w),U=p.state.lights,nt=p.state.shadowsArray,ut=U.state.version,xt=bt.getParameters(w,U.state,nt,D,H),yt=bt.getProgramCacheKey(xt),Nt=V.programs;V.environment=w.isMeshStandardMaterial?D.environment:null,V.fog=D.fog,V.envMap=(w.isMeshStandardMaterial?B:_).get(w.envMap||V.environment),V.envMapRotation=V.environment!==null&&w.envMap===null?D.environmentRotation:w.envMapRotation,Nt===void 0&&(w.addEventListener("dispose",Ot),Nt=new Map,V.programs=Nt);let kt=Nt.get(yt);if(kt!==void 0){if(V.currentProgram===kt&&V.lightsStateVersion===ut)return ou(w,xt),kt}else xt.uniforms=bt.getUniforms(w),w.onBeforeCompile(xt,x),kt=bt.acquireProgram(xt,yt),Nt.set(yt,kt),V.uniforms=xt.uniforms;let _t=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(_t.clippingPlanes=et.uniform),ou(w,xt),V.needsLights=Zd(w),V.lightsStateVersion=ut,V.needsLights&&(_t.ambientLightColor.value=U.state.ambient,_t.lightProbe.value=U.state.probe,_t.directionalLights.value=U.state.directional,_t.directionalLightShadows.value=U.state.directionalShadow,_t.spotLights.value=U.state.spot,_t.spotLightShadows.value=U.state.spotShadow,_t.rectAreaLights.value=U.state.rectArea,_t.ltc_1.value=U.state.rectAreaLTC1,_t.ltc_2.value=U.state.rectAreaLTC2,_t.pointLights.value=U.state.point,_t.pointLightShadows.value=U.state.pointShadow,_t.hemisphereLights.value=U.state.hemi,_t.directionalShadowMap.value=U.state.directionalShadowMap,_t.directionalShadowMatrix.value=U.state.directionalShadowMatrix,_t.spotShadowMap.value=U.state.spotShadowMap,_t.spotLightMatrix.value=U.state.spotLightMatrix,_t.spotLightMap.value=U.state.spotLightMap,_t.pointShadowMap.value=U.state.pointShadowMap,_t.pointShadowMatrix.value=U.state.pointShadowMatrix),V.currentProgram=kt,V.uniformsList=null,kt}function ru(w){if(w.uniformsList===null){let D=w.currentProgram.getUniforms();w.uniformsList=Rs.seqWithValue(D.seq,w.uniforms)}return w.uniformsList}function ou(w,D){let H=Rt.get(w);H.outputColorSpace=D.outputColorSpace,H.batching=D.batching,H.batchingColor=D.batchingColor,H.instancing=D.instancing,H.instancingColor=D.instancingColor,H.instancingMorph=D.instancingMorph,H.skinning=D.skinning,H.morphTargets=D.morphTargets,H.morphNormals=D.morphNormals,H.morphColors=D.morphColors,H.morphTargetsCount=D.morphTargetsCount,H.numClippingPlanes=D.numClippingPlanes,H.numIntersection=D.numClipIntersection,H.vertexAlphas=D.vertexAlphas,H.vertexTangents=D.vertexTangents,H.toneMapping=D.toneMapping}function qd(w,D,H,V,U){D.isScene!==!0&&(D=ge),A.resetTextureUnits();let nt=D.fog,ut=V.isMeshStandardMaterial?D.environment:null,xt=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Ne,yt=(V.isMeshStandardMaterial?B:_).get(V.envMap||ut),Nt=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,kt=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),_t=!!H.morphAttributes.position,ee=!!H.morphAttributes.normal,he=!!H.morphAttributes.color,de=Un;V.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(de=x.toneMapping);let qe=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ne=qe!==void 0?qe.length:0,wt=Rt.get(V),Xn=p.state.lights;if(tt===!0&&(at===!0||w!==M)){let hn=w===M&&V.id===S;et.setState(V,w,hn)}let ie=!1;V.version===wt.__version?(wt.needsLights&&wt.lightsStateVersion!==Xn.state.version||wt.outputColorSpace!==xt||U.isBatchedMesh&&wt.batching===!1||!U.isBatchedMesh&&wt.batching===!0||U.isBatchedMesh&&wt.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&wt.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&wt.instancing===!1||!U.isInstancedMesh&&wt.instancing===!0||U.isSkinnedMesh&&wt.skinning===!1||!U.isSkinnedMesh&&wt.skinning===!0||U.isInstancedMesh&&wt.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&wt.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&wt.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&wt.instancingMorph===!1&&U.morphTexture!==null||wt.envMap!==yt||V.fog===!0&&wt.fog!==nt||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==et.numPlanes||wt.numIntersection!==et.numIntersection)||wt.vertexAlphas!==Nt||wt.vertexTangents!==kt||wt.morphTargets!==_t||wt.morphNormals!==ee||wt.morphColors!==he||wt.toneMapping!==de||wt.morphTargetsCount!==ne)&&(ie=!0):(ie=!0,wt.__version=V.version);let Mn=wt.currentProgram;ie===!0&&(Mn=Kr(V,D,U));let as=!1,Je=!1,ir=!1,pe=Mn.getUniforms(),Pn=wt.uniforms;if(Pt.useProgram(Mn.program)&&(as=!0,Je=!0,ir=!0),V.id!==S&&(S=V.id,Je=!0),as||M!==w){Pt.buffers.depth.getReversed()?(it.copy(w.projectionMatrix),Qp(it),tm(it),pe.setValue(N,"projectionMatrix",it)):pe.setValue(N,"projectionMatrix",w.projectionMatrix),pe.setValue(N,"viewMatrix",w.matrixWorldInverse);let gi=pe.map.cameraPosition;gi!==void 0&&gi.setValue(N,It.setFromMatrixPosition(w.matrixWorld)),Zt.logarithmicDepthBuffer&&pe.setValue(N,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&pe.setValue(N,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,Je=!0,ir=!0)}if(U.isSkinnedMesh){pe.setOptional(N,U,"bindMatrix"),pe.setOptional(N,U,"bindMatrixInverse");let hn=U.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),pe.setValue(N,"boneTexture",hn.boneTexture,A))}U.isBatchedMesh&&(pe.setOptional(N,U,"batchingTexture"),pe.setValue(N,"batchingTexture",U._matricesTexture,A),pe.setOptional(N,U,"batchingIdTexture"),pe.setValue(N,"batchingIdTexture",U._indirectTexture,A),pe.setOptional(N,U,"batchingColorTexture"),U._colorsTexture!==null&&pe.setValue(N,"batchingColorTexture",U._colorsTexture,A));let sr=H.morphAttributes;if((sr.position!==void 0||sr.normal!==void 0||sr.color!==void 0)&&Dt.update(U,H,Mn),(Je||wt.receiveShadow!==U.receiveShadow)&&(wt.receiveShadow=U.receiveShadow,pe.setValue(N,"receiveShadow",U.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Pn.envMap.value=yt,Pn.flipEnvMap.value=yt.isCubeTexture&&yt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&D.environment!==null&&(Pn.envMapIntensity.value=D.environmentIntensity),Je&&(pe.setValue(N,"toneMappingExposure",x.toneMappingExposure),wt.needsLights&&Yd(Pn,ir),nt&&V.fog===!0&&lt.refreshFogUniforms(Pn,nt),lt.refreshMaterialUniforms(Pn,V,W,Q,p.state.transmissionRenderTarget[w.id]),Rs.upload(N,ru(wt),Pn,A)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Rs.upload(N,ru(wt),Pn,A),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&pe.setValue(N,"center",U.center),pe.setValue(N,"modelViewMatrix",U.modelViewMatrix),pe.setValue(N,"normalMatrix",U.normalMatrix),pe.setValue(N,"modelMatrix",U.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let hn=V.uniformsGroups;for(let gi=0,vi=hn.length;gi<vi;gi++){let au=hn[gi];L.update(au,Mn),L.bind(au,Mn)}}return Mn}function Yd(w,D){w.ambientLightColor.needsUpdate=D,w.lightProbe.needsUpdate=D,w.directionalLights.needsUpdate=D,w.directionalLightShadows.needsUpdate=D,w.pointLights.needsUpdate=D,w.pointLightShadows.needsUpdate=D,w.spotLights.needsUpdate=D,w.spotLightShadows.needsUpdate=D,w.rectAreaLights.needsUpdate=D,w.hemisphereLights.needsUpdate=D}function Zd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,D,H){Rt.get(w.texture).__webglTexture=D,Rt.get(w.depthTexture).__webglTexture=H;let V=Rt.get(w);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=H===void 0,V.__autoAllocateDepthBuffer||Yt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,D){let H=Rt.get(w);H.__webglFramebuffer=D,H.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(w,D=0,H=0){R=w,T=D,E=H;let V=!0,U=null,nt=!1,ut=!1;if(w){let yt=Rt.get(w);if(yt.__useDefaultFramebuffer!==void 0)Pt.bindFramebuffer(N.FRAMEBUFFER,null),V=!1;else if(yt.__webglFramebuffer===void 0)A.setupRenderTarget(w);else if(yt.__hasExternalTextures)A.rebindTextures(w,Rt.get(w.texture).__webglTexture,Rt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let _t=w.depthTexture;if(yt.__boundDepthTexture!==_t){if(_t!==null&&Rt.has(_t)&&(w.width!==_t.image.width||w.height!==_t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(w)}}let Nt=w.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(ut=!0);let kt=Rt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(kt[D])?U=kt[D][H]:U=kt[D],nt=!0):w.samples>0&&A.useMultisampledRTT(w)===!1?U=Rt.get(w).__webglMultisampledFramebuffer:Array.isArray(kt)?U=kt[H]:U=kt,C.copy(w.viewport),F.copy(w.scissor),O=w.scissorTest}else C.copy(Mt).multiplyScalar(W).floor(),F.copy(Ft).multiplyScalar(W).floor(),O=se;if(Pt.bindFramebuffer(N.FRAMEBUFFER,U)&&V&&Pt.drawBuffers(w,U),Pt.viewport(C),Pt.scissor(F),Pt.setScissorTest(O),nt){let yt=Rt.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+D,yt.__webglTexture,H)}else if(ut){let yt=Rt.get(w.texture),Nt=D||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,yt.__webglTexture,H||0,Nt)}S=-1},this.readRenderTargetPixels=function(w,D,H,V,U,nt,ut){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Rt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ut!==void 0&&(xt=xt[ut]),xt){Pt.bindFramebuffer(N.FRAMEBUFFER,xt);try{let yt=w.texture,Nt=yt.format,kt=yt.type;if(!Zt.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Zt.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=w.width-V&&H>=0&&H<=w.height-U&&N.readPixels(D,H,V,U,Ht.convert(Nt),Ht.convert(kt),nt)}finally{let yt=R!==null?Rt.get(R).__webglFramebuffer:null;Pt.bindFramebuffer(N.FRAMEBUFFER,yt)}}},this.readRenderTargetPixelsAsync=async function(w,D,H,V,U,nt,ut){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Rt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ut!==void 0&&(xt=xt[ut]),xt){let yt=w.texture,Nt=yt.format,kt=yt.type;if(!Zt.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Zt.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=w.width-V&&H>=0&&H<=w.height-U){Pt.bindFramebuffer(N.FRAMEBUFFER,xt);let _t=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,_t),N.bufferData(N.PIXEL_PACK_BUFFER,nt.byteLength,N.STREAM_READ),N.readPixels(D,H,V,U,Ht.convert(Nt),Ht.convert(kt),0);let ee=R!==null?Rt.get(R).__webglFramebuffer:null;Pt.bindFramebuffer(N.FRAMEBUFFER,ee);let he=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await jp(N,he,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,_t),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,nt),N.deleteBuffer(_t),N.deleteSync(he),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,D=null,H=0){w.isTexture!==!0&&(dr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,w=arguments[1]);let V=Math.pow(2,-H),U=Math.floor(w.image.width*V),nt=Math.floor(w.image.height*V),ut=D!==null?D.x:0,xt=D!==null?D.y:0;A.setTexture2D(w,0),N.copyTexSubImage2D(N.TEXTURE_2D,H,0,0,ut,xt,U,nt),Pt.unbindTexture()},this.copyTextureToTexture=function(w,D,H=null,V=null,U=0){w.isTexture!==!0&&(dr("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,w=arguments[1],D=arguments[2],U=arguments[3]||0,H=null);let nt,ut,xt,yt,Nt,kt,_t,ee,he,de=w.isCompressedTexture?w.mipmaps[U]:w.image;H!==null?(nt=H.max.x-H.min.x,ut=H.max.y-H.min.y,xt=H.isBox3?H.max.z-H.min.z:1,yt=H.min.x,Nt=H.min.y,kt=H.isBox3?H.min.z:0):(nt=de.width,ut=de.height,xt=de.depth||1,yt=0,Nt=0,kt=0),V!==null?(_t=V.x,ee=V.y,he=V.z):(_t=0,ee=0,he=0);let qe=Ht.convert(D.format),ne=Ht.convert(D.type),wt;D.isData3DTexture?(A.setTexture3D(D,0),wt=N.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(A.setTexture2DArray(D,0),wt=N.TEXTURE_2D_ARRAY):(A.setTexture2D(D,0),wt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,D.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,D.unpackAlignment);let Xn=N.getParameter(N.UNPACK_ROW_LENGTH),ie=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Mn=N.getParameter(N.UNPACK_SKIP_PIXELS),as=N.getParameter(N.UNPACK_SKIP_ROWS),Je=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,de.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,de.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,yt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Nt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,kt);let ir=w.isDataArrayTexture||w.isData3DTexture,pe=D.isDataArrayTexture||D.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let Pn=Rt.get(w),sr=Rt.get(D),hn=Rt.get(Pn.__renderTarget),gi=Rt.get(sr.__renderTarget);Pt.bindFramebuffer(N.READ_FRAMEBUFFER,hn.__webglFramebuffer),Pt.bindFramebuffer(N.DRAW_FRAMEBUFFER,gi.__webglFramebuffer);for(let vi=0;vi<xt;vi++)ir&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Rt.get(w).__webglTexture,U,kt+vi),w.isDepthTexture?(pe&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Rt.get(D).__webglTexture,U,he+vi),N.blitFramebuffer(yt,Nt,nt,ut,_t,ee,nt,ut,N.DEPTH_BUFFER_BIT,N.NEAREST)):pe?N.copyTexSubImage3D(wt,U,_t,ee,he+vi,yt,Nt,nt,ut):N.copyTexSubImage2D(wt,U,_t,ee,he+vi,yt,Nt,nt,ut);Pt.bindFramebuffer(N.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else pe?w.isDataTexture||w.isData3DTexture?N.texSubImage3D(wt,U,_t,ee,he,nt,ut,xt,qe,ne,de.data):D.isCompressedArrayTexture?N.compressedTexSubImage3D(wt,U,_t,ee,he,nt,ut,xt,qe,de.data):N.texSubImage3D(wt,U,_t,ee,he,nt,ut,xt,qe,ne,de):w.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,U,_t,ee,nt,ut,qe,ne,de.data):w.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,U,_t,ee,de.width,de.height,qe,de.data):N.texSubImage2D(N.TEXTURE_2D,U,_t,ee,nt,ut,qe,ne,de);N.pixelStorei(N.UNPACK_ROW_LENGTH,Xn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ie),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Mn),N.pixelStorei(N.UNPACK_SKIP_ROWS,as),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Je),U===0&&D.generateMipmaps&&N.generateMipmap(wt),Pt.unbindTexture()},this.copyTextureToTexture3D=function(w,D,H=null,V=null,U=0){return w.isTexture!==!0&&(dr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,V=arguments[1]||null,w=arguments[2],D=arguments[3],U=arguments[4]||0),dr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,D,H,V,U)},this.initRenderTarget=function(w){Rt.get(w).__webglFramebuffer===void 0&&A.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?A.setTextureCube(w,0):w.isData3DTexture?A.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?A.setTexture2DArray(w,0):A.setTexture2D(w,0),Pt.unbindTexture()},this.resetState=function(){T=0,E=0,R=null,Pt.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=qt._getUnpackColorSpace()}};var oi=class extends me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Tr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ul,this.updateRanges=[],this.version=0,this.uuid=An()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=An()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=An()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ge=new I,Er=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Tn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=oe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Tn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Tn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Tn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Tn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),i=oe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),i=oe(i,this.array),r=oe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new te(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var lf=new I,hf=new $t,uf=new $t,Jx=new I,ff=new Ct,vo=new I,Sc=new rn,df=new Ct,Tc=new Os,ko=class extends Jt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=uu,this.bindMatrix=new Ct,this.bindMatrixInverse=new Ct,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new dn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,vo),this.boundingBox.expandByPoint(vo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new rn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,vo),this.boundingSphere.expandByPoint(vo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sc.copy(this.boundingSphere),Sc.applyMatrix4(i),t.ray.intersectsSphere(Sc)!==!1&&(df.copy(i).invert(),Tc.copy(t.ray).applyMatrix4(df),!(this.boundingBox!==null&&Tc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Tc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new $t,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===uu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Sp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;hf.fromBufferAttribute(i.attributes.skinIndex,t),uf.fromBufferAttribute(i.attributes.skinWeight,t),lf.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=uf.getComponent(r);if(o!==0){let a=hf.getComponent(r);ff.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Jx.copy(lf).applyMatrix4(ff),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Ar=class extends me{constructor(){super(),this.isBone=!0,this.type="Bone"}},Bn=class extends Ue{constructor(t=null,e=1,n=1,i,r,o,a,c,l=De,u=De,f,d){super(null,o,a,c,l,u,i,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},pf=new Ct,jx=new Ct,Bo=class s{constructor(t=[],e=[]){this.uuid=An(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ct)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Ct;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:jx;pf.multiplyMatrices(a,e[r]),pf.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Bn(e,t,t,Ye,En);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Ar),this.bones.push(o),this.boneInverses.push(new Ct().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},mn=class extends te{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},bs=new Ct,mf=new Ct,xo=[],gf=new dn,Qx=new Ct,lr=new Jt,hr=new rn,Vs=class extends Jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new mn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Qx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new dn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,bs),gf.copy(t.boundingBox).applyMatrix4(bs),this.boundingBox.union(gf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new rn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,bs),hr.copy(t.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(hr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(lr.geometry=this.geometry,lr.material=this.material,lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hr.copy(this.boundingSphere),hr.applyMatrix4(n),t.ray.intersectsSphere(hr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,bs),mf.multiplyMatrices(n,bs),lr.matrixWorld=mf,lr.raycast(t,xo);for(let o=0,a=xo.length;o<a;o++){let c=xo[o];c.instanceId=r,c.object=this,e.push(c)}xo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new mn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bn(new Float32Array(i*this.count),i,this.count,Ys,En));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ki=class extends on{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},zo=new I,Ho=new I,vf=new Ct,ur=new Os,yo=new rn,Ec=new I,xf=new I,Gs=class extends me{constructor(t=new Se,e=new Ki){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)zo.fromBufferAttribute(e,i-1),Ho.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=zo.distanceTo(Ho);t.setAttribute("lineDistance",new Me(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yo.copy(n.boundingSphere),yo.applyMatrix4(i),yo.radius+=r,t.ray.intersectsSphere(yo)===!1)return;vf.copy(i).invert(),ur.copy(t.ray).applyMatrix4(vf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let h=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=h,m=g-1;v<m;v+=l){let p=u.getX(v),y=u.getX(v+1),b=_o(this,t,ur,c,p,y);b&&e.push(b)}if(this.isLineLoop){let v=u.getX(g-1),m=u.getX(h),p=_o(this,t,ur,c,v,m);p&&e.push(p)}}else{let h=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let v=h,m=g-1;v<m;v+=l){let p=_o(this,t,ur,c,v,v+1);p&&e.push(p)}if(this.isLineLoop){let v=_o(this,t,ur,c,g-1,h);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function _o(s,t,e,n,i,r){let o=s.geometry.attributes.position;if(zo.fromBufferAttribute(o,i),Ho.fromBufferAttribute(o,r),e.distanceSqToSegment(zo,Ho,Ec,xf)>n)return;Ec.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Ec);if(!(c<t.near||c>t.far))return{distance:c,point:xf.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var yf=new I,_f=new I,Ws=class extends Gs{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)yf.fromBufferAttribute(e,i),_f.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+yf.distanceTo(_f);t.setAttribute("lineDistance",new Me(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Vo=class extends Gs{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Rr=class extends on{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Mf=new Ct,El=new Os,Mo=new rn,bo=new I,Go=class extends me{constructor(t=new Se,e=new Rr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(i),Mo.radius+=r,t.ray.intersectsSphere(Mo)===!1)return;Mf.copy(i).invert(),El.copy(t.ray).applyMatrix4(Mf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),h=Math.min(l.count,o.start+o.count);for(let g=d,v=h;g<v;g++){let m=l.getX(g);bo.fromBufferAttribute(f,m),bf(bo,m,c,i,t,e,this)}}else{let d=Math.max(0,o.start),h=Math.min(f.count,o.start+o.count);for(let g=d,v=h;g<v;g++)bo.fromBufferAttribute(f,g),bf(bo,g,c,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function bf(s,t,e,n,i,r,o){let a=El.distanceSqToPoint(s);if(a<e){let c=new I;El.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Wo=class s extends Se{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new I,u=new Et;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let h=n+f/e*i;l.x=t*Math.cos(h),l.y=t*Math.sin(h),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,c.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Me(o,3)),this.setAttribute("normal",new Me(a,3)),this.setAttribute("uv",new Me(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Xo=class s extends Se{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let u=[],f=[],d=[],h=[],g=0,v=[],m=n/2,p=0;y(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new Me(f,3)),this.setAttribute("normal",new Me(d,3)),this.setAttribute("uv",new Me(h,2));function y(){let x=new I,P=new I,T=0,E=(e-t)/n;for(let R=0;R<=r;R++){let S=[],M=R/r,C=M*(e-t)+t;for(let F=0;F<=i;F++){let O=F/i,G=O*c+a,Z=Math.sin(G),q=Math.cos(G);P.x=C*Z,P.y=-M*n+m,P.z=C*q,f.push(P.x,P.y,P.z),x.set(Z,E,q).normalize(),d.push(x.x,x.y,x.z),h.push(O,1-M),S.push(g++)}v.push(S)}for(let R=0;R<i;R++)for(let S=0;S<r;S++){let M=v[S][R],C=v[S+1][R],F=v[S+1][R+1],O=v[S][R+1];(t>0||S!==0)&&(u.push(M,C,O),T+=3),(e>0||S!==r-1)&&(u.push(C,F,O),T+=3)}l.addGroup(p,T,0),p+=T}function b(x){let P=g,T=new Et,E=new I,R=0,S=x===!0?t:e,M=x===!0?1:-1;for(let F=1;F<=i;F++)f.push(0,m*M,0),d.push(0,M,0),h.push(.5,.5),g++;let C=g;for(let F=0;F<=i;F++){let G=F/i*c+a,Z=Math.cos(G),q=Math.sin(G);E.x=S*q,E.y=m*M,E.z=S*Z,f.push(E.x,E.y,E.z),d.push(0,M,0),T.x=Z*.5+.5,T.y=q*.5*M+.5,h.push(T.x,T.y),g++}for(let F=0;F<i;F++){let O=P+F,G=C+F;x===!0?u.push(G,G+1,O):u.push(G+1,G,O),R+=3}l.addGroup(p,R,x===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var $i=class s extends Se{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],f=new I,d=new I,h=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let y=[],b=p/n,x=0;p===0&&o===0?x=.5/e:p===n&&c===Math.PI&&(x=-.5/e);for(let P=0;P<=e;P++){let T=P/e;f.x=-t*Math.cos(i+T*r)*Math.sin(o+b*a),f.y=t*Math.cos(o+b*a),f.z=t*Math.sin(i+T*r)*Math.sin(o+b*a),g.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),m.push(T+x,1-b),y.push(l++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let b=u[p][y+1],x=u[p][y],P=u[p+1][y],T=u[p+1][y+1];(p!==0||o>0)&&h.push(b,x,T),(p!==n-1||c<Math.PI)&&h.push(x,P,T)}this.setIndex(h),this.setAttribute("position",new Me(g,3)),this.setAttribute("normal",new Me(v,3)),this.setAttribute("uv",new Me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Rn=class extends on{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zf,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},an=class extends Rn{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Et(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Oe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Tt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Tt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Tt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function wo(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function ty(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ey(s){function t(i,r){return s[i]-s[r]}let e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function wf(s,t,e){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=e[r]*t;for(let c=0;c!==t;++c)i[o++]=s[a+c]}return i}function Jf(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push.apply(e,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=s[i++];while(r!==void 0)}var Ai=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Al=class extends Ai{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fu,endingEnd:fu}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case du:r=t,a=2*e-n;break;case pu:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case du:o=t,c=2*n-e;break;case pu:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,h=this._weightNext,g=(n-e)/(i-e),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,y=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,b=(-1-h)*m+(1.5+h)*v+.5*g,x=h*m-h*v;for(let P=0;P!==a;++P)r[P]=p*o[u+P]+y*o[l+P]+b*o[c+P]+x*o[f+P];return r}},Rl=class extends Ai{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(i-e),f=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*f+o[c+d]*u;return r}},Cl=class extends Ai{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},gn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=wo(e,this.TimeBufferType),this.values=wo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:wo(t.times,Array),values:wo(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Al(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Us:e=this.InterpolantFactoryMethodDiscrete;break;case Ns:e=this.InterpolantFactoryMethodLinear;break;case Ja:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Us;case this.InterpolantFactoryMethodLinear:return Ns;case this.InterpolantFactoryMethodSmooth:return Ja}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&ty(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ja,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(i)c=!0;else{let f=a*n,d=f-n,h=f+n;for(let g=0;g!==n;++g){let v=e[f+g];if(v!==e[d+g]||v!==e[h+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let h=0;h!==n;++h)e[d+h]=e[f+h]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=Ns;var Ri=class extends gn{constructor(t,e,n){super(t,e,n)}};Ri.prototype.ValueTypeName="bool";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=Us;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var qo=class extends gn{};qo.prototype.ValueTypeName="color";var ai=class extends gn{};ai.prototype.ValueTypeName="number";var Il=class extends Ai{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let u=l+a;l!==u;l+=4)Ze.slerpFlat(r,0,o,l-a,o,l,c);return r}},ci=class extends gn{InterpolantFactoryMethodLinear(t){return new Il(this.times,this.values,this.getValueSize(),t)}};ci.prototype.ValueTypeName="quaternion";ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Ci=class extends gn{constructor(t,e,n){super(t,e,n)}};Ci.prototype.ValueTypeName="string";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=Us;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var li=class extends gn{};li.prototype.ValueTypeName="vector";var Yo=class{constructor(t="",e=-1,n=[],i=Tp){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=An(),this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(iy(n[o]).scale(i));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,o=n.length;r!==o;++r)e.push(gn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let r=e.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=ey(c);c=wf(c,1,u),l=wf(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new ai(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){let l=t[a],u=l.name.match(r);if(u&&u.length>1){let f=u[1],d=i[f];d||(i[f]=d=[]),d.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(f,d,h,g,v){if(h.length!==0){let m=[],p=[];Jf(h,m,p,g),m.length!==0&&v.push(new f(d,m,p))}},i=[],r=t.name||"default",o=t.fps||30,a=t.blendMode,c=t.length||-1,l=t.hierarchy||[];for(let f=0;f<l.length;f++){let d=l[f].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let h={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let v=0;v<d[g].morphTargets.length;v++)h[d[g].morphTargets[v]]=-1;for(let v in h){let m=[],p=[];for(let y=0;y!==d[g].morphTargets.length;++y){let b=d[g];m.push(b.time),p.push(b.morphTarget===v?1:0)}i.push(new ai(".morphTargetInfluence["+v+"]",m,p))}c=h.length*o}else{let h=".bones["+e[f].name+"]";n(li,h+".position",d,"pos",i),n(ci,h+".quaternion",d,"rot",i),n(li,h+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function ny(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ai;case"vector":case"vector2":case"vector3":case"vector4":return li;case"color":return qo;case"quaternion":return ci;case"bool":case"boolean":return Ri;case"string":return Ci}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function iy(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=ny(s.type);if(s.times===void 0){let e=[],n=[];Jf(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}var Ti={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Pl=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=l.length;f<d;f+=2){let h=l[f],g=l[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return g}return null}}},sy=new Pl,hi=class{constructor(t){this.manager=t!==void 0?t:sy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};hi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Jn={},Ll=class extends Error{constructor(t,e){super(t),this.response=e}},Cr=class extends hi{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Ti.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(Jn[t]!==void 0){Jn[t].push({onLoad:e,onProgress:n,onError:i});return}Jn[t]=[],Jn[t].push({onLoad:e,onProgress:n,onError:i});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Jn[t],f=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),h=d?parseInt(d):0,g=h!==0,v=0,m=new ReadableStream({start(p){y();function y(){f.read().then(({done:b,value:x})=>{if(b)p.close();else{v+=x.byteLength;let P=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:h});for(let T=0,E=u.length;T<E;T++){let R=u[T];R.onProgress&&R.onProgress(P)}p.enqueue(x),y()}},b=>{p.error(b)})}}});return new Response(m)}else throw new Ll(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a===void 0)return l.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),d=f&&f[1]?f[1].toLowerCase():void 0,h=new TextDecoder(d);return l.arrayBuffer().then(g=>h.decode(g))}}}).then(l=>{Ti.add(t,l);let u=Jn[t];delete Jn[t];for(let f=0,d=u.length;f<d;f++){let h=u[f];h.onLoad&&h.onLoad(l)}}).catch(l=>{let u=Jn[t];if(u===void 0)throw this.manager.itemError(t),l;delete Jn[t];for(let f=0,d=u.length;f<d;f++){let h=u[f];h.onError&&h.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}};var Dl=class extends hi{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Ti.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=br("img");function c(){u(),Ti.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(f){u(),i&&i(f),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var Zo=class extends hi{constructor(t){super(t)}load(t,e,n,i){let r=new Ue,o=new Dl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},Xs=class extends me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Tt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ko=class extends Xs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Tt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ac=new Ct,Sf=new I,Tf=new I,Ir=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.map=null,this.mapPass=null,this.matrix=new Ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zi,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Sf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Sf),Tf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Tf),e.updateMatrixWorld(),Ac.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ac),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ac)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ul=class extends Ir{constructor(){super(new Ae(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Fs*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},$o=class extends Xs{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.target=new me,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ul}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Ef=new Ct,fr=new I,Rc=new I,Nl=class extends Ir{constructor(){super(new Ae(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Et(4,2),this._viewportCount=6,this._viewports=[new $t(2,1,1,1),new $t(0,1,1,1),new $t(3,1,1,1),new $t(1,1,1,1),new $t(3,0,1,1),new $t(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),fr.setFromMatrixPosition(t.matrixWorld),n.position.copy(fr),Rc.copy(n.position),Rc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Rc),n.updateMatrixWorld(),i.makeTranslation(-fr.x,-fr.y,-fr.z),Ef.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ef)}},Jo=class extends Xs{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Nl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Fl=class extends Ir{constructor(){super(new kn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qs=class extends Xs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.target=new me,this.shadow=new Fl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ii=class{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},Ji=class extends Se{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var jo=class extends hi{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Ti.get(t);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(l=>{e&&e(l),r.manager.itemEnd(t)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(t,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ti.add(t,l),e&&e(l),r.manager.itemEnd(t),l}).catch(function(l){i&&i(l),Ti.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});Ti.add(t,c),r.manager.itemStart(t)}};var jl="\\[\\]\\.:\\/",ry=new RegExp("["+jl+"]","g"),Ql="[^"+jl+"]",oy="[^"+jl.replace("\\.","")+"]",ay=/((?:WC+[\/:])*)/.source.replace("WC",Ql),cy=/(WCOD+)?/.source.replace("WCOD",oy),ly=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ql),hy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ql),uy=new RegExp("^"+ay+cy+ly+hy+"$"),fy=["material","materials","bones","map"],Ol=class{constructor(t,e,n){let i=n||ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ue=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ry,"")}static parseTrackName(t){let e=uy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);fy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ue.Composite=Ol;ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ue.prototype.GetterByBindingType=[ue.prototype._getValue_direct,ue.prototype._getValue_array,ue.prototype._getValue_arrayElement,ue.prototype._getValue_toArray];ue.prototype.SetterByBindingTypeAndVersioning=[[ue.prototype._setValue_direct,ue.prototype._setValue_direct_setNeedsUpdate,ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_array,ue.prototype._setValue_array_setNeedsUpdate,ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_arrayElement,ue.prototype._setValue_arrayElement_setNeedsUpdate,ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_fromArray,ue.prototype._setValue_fromArray_setNeedsUpdate,ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var M_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var cn=new URLSearchParams(location.search),dy=matchMedia("(pointer:coarse)").matches&&navigator.maxTouchPoints>0,Te=cn.has("phone")?cn.get("phone")!=="0":dy;var At=(s,t=0,e=1)=>s<t?t:s>e?e:s,Vt=(s,t,e)=>s+(t-s)*e,ke=(s,t,e)=>{let n=At((e-s)/(t-s));return n*n*(3-2*n)},Xe=(s,t,e,n)=>s+(t-s)*(1-Math.exp(-e*n)),xn=Math.PI*2;function ji(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Pe=ji(1234),pt=(s,t)=>s+(t-s)*Pe(),ce=(s,t)=>{let e=(t-s)%xn;return e>Math.PI&&(e-=xn),e<-Math.PI&&(e+=xn),e},sa=(s,t)=>{let e=Math.imul(s,374761393)+Math.imul(t,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296};function Lr(s,t){let e=Math.floor(s),n=Math.floor(t),i=s-e,r=t-n;return i=i*i*i*(i*(i*6-15)+10),r=r*r*r*(r*(r*6-15)+10),Vt(Vt(sa(e,n),sa(e+1,n),i),Vt(sa(e,n+1),sa(e+1,n+1),i),r)}function Dr(s,t,e=5){let n=0,i=.5;for(let r=0;r<e;r++){n+=i*Lr(s,t);let o=s*.8-t*.6;t=(s*.6+t*.8)*2.03+7.1,s=o*2.03+3.7,i*=.5}return n}function Ur(s,t,e=5){let n=0,i=.5,r=1;for(let o=0;o<e;o++){let a=1-Math.abs(Lr(s,t)*2-1);a*=a,n+=i*a*r,r=At(a*1.6);let c=s*.8-t*.6;t=(s*.6+t*.8)*2.05+5.1,s=c*2.05+1.7,i*=.5}return n}var Nr=new I(-.4,.185,-1).normalize(),th={x0:-512,z0:-768,size:1024,n:256},ra={x0:-160,z0:-330,sx:320,sz:400},eh=s=>-.0011*Math.pow(Math.max(0,-s-140),2)*.55,py=s=>Vt(106,190,ke(20,-520,s))+ke(-520,-1500,s)*260-ke(40,130,s)*44+ke(170,900,s)*330;function jf(s,t){let e=eh(t),n=py(t)+(Lr(t*.021+4,s>e?1.5:8.2)-.5)*44*ke(-30,-110,t),i=Math.abs(s-e)-n,r=5*ke(-170,-10,t)+(Dr(s*.018+3,t*.018,4)-.5)*7*ke(4,-46,t)+(Lr(s*.13,t*.13)-.5)*.7*ke(0,-20,t);if(i>-14){let a=ke(-14,190,i),c=ke(-14,24,i),l=(Dr(s*.004+5,t*.004,3)-.5)*130,u=(Dr(s*.004,t*.004+9,3)-.5)*130,f=Ur((s+l)*.0021+11,(t+u)*.0021+3,7),d=Ur((s+u*.4)*.0125,(t+l*.4)*.0125,5);r+=c*(16+26*d)+a*(30+330*f+46*d)+ke(120,1100,i)*230*Dr(s*.0013,t*.0013,3)}{let a=Math.hypot(s,t+60);if(a>420&&t<0){let c=(s*Nr.x+(t+60)*Nr.z)/(a*Math.hypot(Nr.x,Nr.z)),l=ke(.955,.995,c)*ke(420,900,a);r=Vt(r,Math.min(r,30+r*.22),l)}}let o=ke(120,420,t);if(o>0){let a=ke(60,330,Math.abs(s+10));r+=o*Ur(s*.004+2,t*.004+9,6)*Vt(70,330,a)+o*Vt(10,110,a)+ke(900,1700,t)*260*Ur(s*.0016+5,t*.0016+1,6)}return r}var be={x0:-260,z0:-560,n:330,m:460,c:1.6,d:null};function Qf(){be.d=new Float32Array(be.n*be.m);for(let s=0;s<be.m;s++)for(let t=0;t<be.n;t++)be.d[s*be.n+t]=jf(be.x0+t*be.c,be.z0+s*be.c)}function Hn(s,t){let e=(s-be.x0)/be.c,n=(t-be.z0)/be.c,i=e|0,r=n|0;if(e<0||n<0||i>=be.n-1||r>=be.m-1)return jf(s,t);let o=e-i,a=n-r,c=r*be.n+i,l=be.d;return(l[c]*(1-o)+l[c+1]*o)*(1-a)+(l[c+be.n]*(1-o)+l[c+be.n+1]*o)*a}var Wt={uTime:{value:0},uSunDir:{value:Nr.clone()},uSunCol:{value:new Tt(1,.56,.26)},uSunI:{value:1},uAmb:{value:new Tt(.16,.2,.3)},uStorm:{value:0},uWet:{value:0},uFlash:{value:0},uFlashPos:{value:new I(0,300,-300)},tHorizon:{value:null},uHz:{value:new I(th.x0,th.z0,th.size)},tNoise3:{value:null},tNoise2:{value:null},tBurn:{value:null},uBurn:{value:new $t(ra.x0,ra.z0,ra.sx,ra.sz)},uLPos:{value:[0,1,2,3,4,5].map(()=>new $t(0,-999,0,1))},uLCol:{value:[0,1,2,3,4,5].map(()=>new I)}},Fr=`
uniform float uTime,uSunI,uStorm,uWet,uFlash;uniform vec3 uSunDir,uSunCol,uAmb,uFlashPos,uHz;uniform vec4 uBurn;
uniform sampler2D tHorizon,tNoise2,tBurn;uniform vec4 uLPos[6];uniform vec3 uLCol[6];
float sunHorizon(vec3 p){vec2 q=(p.xz-uHz.xy)/uHz.z;float h=texture2D(tHorizon,clamp(q,.002,.998)).r;return smoothstep(-5.,9.,p.y-h);}
float cloudGobo(vec3 p){vec2 q=p.xz-uSunDir.xz/uSunDir.y*p.y*.35;q=q*.0022+vec2(uTime*.0024,uTime*.0011);
  float n=texture2D(tNoise2,q).r*.65+texture2D(tNoise2,q*2.7+.3).r*.35;return mix(1.,smoothstep(.40,.62,n),.72+.2*uStorm);}
`;function td(){let t=(d,h,g,v)=>{d=(d%g+g)%g,h=(h%g+g)%g;let m=Math.imul(d+v*131,374761393)+Math.imul(h+v*17,668265263);return m=Math.imul(m^m>>>13,1274126177),((m^m>>>16)>>>0)/4294967296},e=new Uint8Array(262144),n=d=>d*d*(3-2*d),i=(d,h,g,v)=>{let m=Math.floor(d),p=Math.floor(h),y=n(d-m),b=n(h-p);return Vt(Vt(t(m,p,g,v),t(m+1,p,g,v),y),Vt(t(m,p+1,g,v),t(m+1,p+1,g,v),y),b)};for(let d=0;d<256;d++)for(let h=0;h<256;h++){let g=(d*256+h)*4;for(let v=0;v<4;v++){let m=0,p=.5,y=v===3?32:v===1?16:6;for(let b=0;b<5;b++)m+=p*i(h/256*y,d/256*y,y,v*9+b),y*=2,p*=.5;e[g+v]=At((m-.5)*1.5+.5)*255}}let r=new Bn(e,256,256,Ye);r.wrapS=r.wrapT=nn,r.minFilter=tn,r.magFilter=ve,r.generateMipmaps=!0,r.needsUpdate=!0,Wt.tNoise2.value=r;let o=48,a=new Uint8Array(o*o*o*2),c=(d,h,g,v,m)=>{d=(d+v)%v,h=(h+v)%v,g=(g+v)%v;let p=Math.imul(d+m*31,374761393)+Math.imul(h,668265263)+Math.imul(g,1440662683);return p=Math.imul(p^p>>>13,1274126177),((p^p>>>16)>>>0)/4294967296},l=(d,h,g,v,m)=>{let p=Math.floor(d),y=Math.floor(h),b=Math.floor(g),x=n(d-p),P=n(h-y),T=n(g-b),E=R=>Vt(Vt(c(p,y,b+R,v,m),c(p+1,y,b+R,v,m),x),Vt(c(p,y+1,b+R,v,m),c(p+1,y+1,b+R,v,m),x),P);return Vt(E(0),E(1),T)},u=(d,h,g,v,m)=>{let p=Math.floor(d),y=Math.floor(h),b=Math.floor(g),x=9;for(let P=-1;P<2;P++)for(let T=-1;T<2;T++)for(let E=-1;E<2;E++){let R=p+P,S=y+T,M=b+E,C=R+c(R,S,M,v,m)-d,F=S+c(R,S,M,v,m+1)-h,O=M+c(R,S,M,v,m+2)-g;x=Math.min(x,C*C+F*F+O*O)}return 1-Math.sqrt(x)};for(let d=0;d<o;d++)for(let h=0;h<o;h++)for(let g=0;g<o;g++){let v=(d*o*o+h*o+g)*2,m=g/o,p=h/o,y=d/o,b=l(m*4,p*4,y*4,4,1)*.55+l(m*8,p*8,y*8,8,2)*.3+l(m*16,p*16,y*16,16,3)*.15,x=u(m*4,p*4,y*4,4,5)*.65+u(m*8,p*8,y*8,8,8)*.35;a[v]=At(b*.5+x*.6)*255,a[v+1]=At(u(m*12,p*12,y*12,12,11))*255}let f=new wr(a,o,o,o);f.format=ta,f.wrapS=f.wrapT=f.wrapR=nn,f.minFilter=f.magFilter=ve,f.unpackAlignment=1,f.needsUpdate=!0,Wt.tNoise3.value=f}function Li(s,t={}){return s.onBeforeCompile=e=>{Object.assign(e.uniforms,Wt,t.uniforms||{}),Te&&(e.fragmentShader=`#define LITE
`+e.fragmentShader),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;
`+(t.vPars||"")).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+(t.vNormal||"")).replace("#include <begin_vertex>",`#include <begin_vertex>
`+(t.vBegin||"")).replace("#include <project_vertex>",`#include <project_vertex>
`+(t.vEnd||"")),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
`+Fr+(t.fPars||"")).replace("#include <map_fragment>",`vec3 wPos=cameraPosition+transpose(mat3(viewMatrix))*(-vViewPosition);
#include <map_fragment>
`+(t.fMap||"")).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+(t.fRough||"")).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+(t.fNormal||"")).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+(t.fEmis||"")).replace("#include <lights_fragment_begin>",Ut.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );",`getDirectionalLightInfo( directionalLight, directLight );
 directLight.color*=sunHorizon(wPos)*cloudGobo(wPos);`)).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
       {vec3 dfc=diffuseColor.rgb*(1.-metalnessFactor*.6);vec3 wn=inverseTransformDirection(normal,viewMatrix);
        if(uFlash>.001){vec3 fl=normalize(uFlashPos-wPos);reflectedLight.directDiffuse+=dfc*vec3(.62,.75,1.)*uFlash*(max(dot(wn,fl),0.)*.9+.12);
          vec3 h=normalize(fl+normalize(cameraPosition-wPos));reflectedLight.directSpecular+=vec3(.6,.75,1.)*uFlash*pow(max(dot(wn,h),0.),mix(90.,8.,material.roughness))*(1.-material.roughness)*.9;}
        for(int i=0;i<6;i++){vec3 L=uLPos[i].xyz-wPos;float d2=dot(L,L);float r=uLPos[i].w;float at=clamp(1.-d2/(r*r),0.,1.);at*=at/(1.+d2*.018);
          if(at>0.){L*=inversesqrt(d2+.01);reflectedLight.directDiffuse+=dfc*uLCol[i]*at*(max(dot(wn,L),0.)*.85+.15);}}
        ${t.trans||""}}`).replace("#include <opaque_fragment>",(t.fEnd||"")+`
#include <opaque_fragment>`),t.after&&t.after(e)},s.customProgramCacheKey=()=>t.key||s.uuid,s}var zn=[];for(let s=0;s<6;s++)zn.push({t:0,life:0});var oa={set(s,t,e,n){Wt.uLPos.value[s].set(t.x,t.y,t.z,n),Wt.uLCol.value[s].copy(e),zn[s].hold=!0},off(s){Wt.uLCol.value[s].set(0,0,0),zn[s].life=0},burst(s,t,e,n){let i=2;for(let r=2;r<6;r++)if(zn[r].life<=0){i=r;break}else zn[r].life-zn[r].t<zn[i].life-zn[i].t&&(i=r);zn[i]={t:0,life:n,col:t.clone()},Wt.uLPos.value[i].set(s.x,s.y,s.z,e)},update(s){for(let t=2;t<6;t++){let e=zn[t];if(e.life>0){e.t+=s;let n=Math.max(0,1-e.t/e.life);Wt.uLCol.value[t].copy(e.col).multiplyScalar(n*n*(.85+.15*Math.sin(e.t*60))),n<=0&&(e.life=0,Wt.uLCol.value[t].set(0,0,0))}}}};var my="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",gy=vn;Te&&(Ut.shadowmap_pars_fragment=Ut.shadowmap_pars_fragment.replace("shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );",`{vec2 q=shadowCoord.xy*shadowMapSize-.5,f=fract(q),b=(floor(q)+.5)/shadowMapSize,e=1./shadowMapSize;float z=shadowCoord.z;
 shadow=mix(mix(texture2DCompare(shadowMap,b,z),texture2DCompare(shadowMap,b+vec2(e.x,0.),z),f.x),mix(texture2DCompare(shadowMap,b+vec2(0.,e.y),z),texture2DCompare(shadowMap,b+e,z),f.x),f.y);}`));var aa=class{constructor(t){let e=this.r=new Oo({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1,depth:!1,preserveDrawingBuffer:/shot/.test(location.search)});e.outputColorSpace=Ne,e.toneMapping=Un,e.autoClear=!1,e.shadowMap.enabled=!0,e.shadowMap.type=Te?Af:kl,e.info.autoReset=!1,this.scene=new oi,this.fx=new oi,this.camera=new Ae(55,1,.3,6e3);let n=this.sun=new qs(16777215,1);n.castShadow=!0,n.shadow.mapSize.set(2048,2048),n.shadow.bias=-6e-4,n.shadow.normalBias=.35,n.shadow.radius=2.2,this.scene.add(n,n.target),this.hemi=new Ko(9413832,3813936,1),this.scene.add(this.hemi),this.shadowFocus=new I(0,10,-60),this.shadowSize=150,this.scale=1,this.maxPix=1920*1080,this.dof={on:!0,focus:60,strength:0,cur:60},this.expo=1,this.grade={sat:1,warm:0,vig:1,ca:1,fade:0,hurt:0,bars:0},this.adaptive=!0,this.ft=16,this.q=2;let i=this.quad=new Jt(new On(2,2));i.frustumCulled=!1,this.qs=new oi,this.qs.add(i),this.qc=new kn(-1,1,1,-1,0,1);let r=this.white=new Bn(new Uint8Array([255,255,255,255]),1,1);r.needsUpdate=!0,this.fc=0,this.mats(),this.makeRT(16,16),this.timer=Te&&!cn.has("test")?null:e.getContext().getExtension("EXT_disjoint_timer_query_webgl2"),this.gpu=0,this.qry=[]}mat(t,e,n){return new xe({vertexShader:my,fragmentShader:t,uniforms:e,depthTest:!1,depthWrite:!1,defines:n||{},blending:Dn})}mats(){let t=`uniform sampler2D tDepth;uniform mat4 uInvP;uniform vec2 uNF;varying vec2 vUv;
      float lin(float d){return uNF.x*uNF.y/(uNF.y-d*(uNF.y-uNF.x));}
      vec3 vpos(vec2 uv,float d){vec4 q=uInvP*vec4(uv*2.-1.,d*2.-1.,1.);return q.xyz/q.w;}`;this.U={tDepth:{value:null},uInvP:{value:new Ct},uNF:{value:new Et},uInvV:{value:new Ct},uRes:{value:new Et},uFrame:{value:0}};let e=this.U;this.mAO=this.mat(t+`uniform vec2 uRes;uniform mat4 uP;
      float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
      void main(){float d=texture2D(tDepth,vUv).r;if(d>=.99999){gl_FragColor=vec4(1.);return;}vec3 p=vpos(vUv,d);
       vec2 e=1./uRes;vec3 dx1=vpos(vUv+vec2(e.x,0),texture2D(tDepth,vUv+vec2(e.x,0)).r)-p,dx2=p-vpos(vUv-vec2(e.x,0),texture2D(tDepth,vUv-vec2(e.x,0)).r);
       vec3 dy1=vpos(vUv+vec2(0,e.y),texture2D(tDepth,vUv+vec2(0,e.y)).r)-p,dy2=p-vpos(vUv-vec2(0,e.y),texture2D(tDepth,vUv-vec2(0,e.y)).r);
       vec3 n=normalize(cross(abs(dx1.z)<abs(dx2.z)?dx1:dx2,abs(dy1.z)<abs(dy2.z)?dy1:dy2));
       float R=clamp(-p.z*.03,.5,3.5);float rot=ign(gl_FragCoord.xy)*6.283;float o=0.;float pr=R/(-p.z)*uP[1][1]*.5;
       for(int i=0;i<9;i++){float a=rot+float(i)*2.4;float r=sqrt((float(i)+.5)/9.);vec2 q=vUv+vec2(cos(a)*uRes.y/uRes.x,sin(a))*r*pr;
         vec3 s=vpos(q,texture2D(tDepth,q).r)-p;float l=length(s);o+=max(dot(s,n)/l-.12,0.)*smoothstep(R*1.6,R*.4,l);}
       gl_FragColor=vec4(clamp(1.-o/9.*2.6,0.,1.),0,0,1);}`,{tDepth:e.tDepth,uInvP:e.uInvP,uNF:e.uNF,uRes:{value:new Et},uP:{value:new Ct}}),this.mFog=this.mat(`precision highp sampler3D;
#include <packing>
`+t+Fr+`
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
        gl_FragColor=vec4(S,T);}`,{...Wt,tDepth:e.tDepth,uInvP:e.uInvP,uNF:e.uNF,uInvV:e.uInvV,uCam:{value:new I},tShadow:{value:null},uShM:{value:new Ct},uFogD:{value:.012},uFogH:{value:9},uHaze:{value:9e-4},uAniso:{value:.68}},{STEPS:20}),this.mBlur=this.mat(t+`uniform sampler2D tA;uniform vec2 uRes;void main(){float d0=lin(texture2D(tDepth,vUv).r);vec4 s=vec4(0.);float w=0.;
      for(int y=0;y<4;y++)for(int x=0;x<4;x++){vec2 q=vUv+(vec2(x,y)-1.5)/uRes;float d=lin(texture2D(tDepth,q).r);float k=exp(-abs(d-d0)/(d0*.06+.4)*2.)+.0005;s+=texture2D(tA,q)*k;w+=k;}gl_FragColor=s/w;}`,{tA:{value:null},tDepth:e.tDepth,uInvP:e.uInvP,uNF:e.uNF,uRes:{value:new Et}}),this.mComp=this.mat(t+`uniform sampler2D tScene,tAO,tFog,tFx;uniform vec2 uHalf;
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
        c*=mix(ao,1.,smoothstep(.5,3.,lum)*.8);vec4 f=up(tFog,d0);c=c*f.a+f.rgb;vec4 p=texture2D(tFx,vUv);c=c*(1.-p.a)+p.rgb;gl_FragColor=vec4(c,d0);}`,{tScene:{value:null},tAO:{value:null},tFog:{value:null},tFx:{value:null},uHalf:{value:new Et},tDepth:e.tDepth,uInvP:e.uInvP,uNF:e.uNF});let n="uniform float uFocus,uStr;float coc(float d){float c=(d-uFocus)/d;return clamp(c*uStr,-1.,1.);}";this.mDofP=this.mat(`varying vec2 vUv;uniform sampler2D tA;uniform vec2 uPx;${n}void main(){vec3 s=vec3(0.);float w=0.,m=0.;for(int i=0;i<4;i++){vec2 o=vec2(i&1,i>>1)-.5;vec4 c=texture2D(tA,vUv+o*uPx);float k=1./(1.+max(c.r,max(c.g,c.b)));s+=c.rgb*k;w+=k;m+=coc(c.a);}gl_FragColor=vec4(s/w,m*.25);}`,{tA:{value:null},uPx:{value:new Et},uFocus:{value:50},uStr:{value:0}}),this.mDof=this.mat(`varying vec2 vUv;uniform sampler2D tA;uniform vec2 uPx;uniform float uRad;
      void main(){vec4 c0=texture2D(tA,vUv);vec3 s=c0.rgb;float w=1.;float mx=abs(c0.a);float rad=uRad;
       for(int i=1;i<30;i++){float r=sqrt(float(i)/30.);float a=float(i)*2.39996;vec4 c=texture2D(tA,vUv+vec2(cos(a),sin(a))*r*rad*uPx);float cc=c.a>c0.a?min(abs(c.a),abs(c0.a)*1.5):abs(c.a);float k=smoothstep(r-.12,r+.12,cc);s+=mix(s/w,c.rgb,k);w+=1.;mx=max(mx,k*abs(c.a)*step(c.a,0.));}
       gl_FragColor=vec4(s/w,mx);}`,{tA:{value:null},uPx:{value:new Et},uRad:{value:9}}),this.mDown=this.mat(`varying vec2 vUv;uniform sampler2D tA;uniform vec2 uPx;uniform float uFirst;
      vec3 S(vec2 o){vec3 c=texture2D(tA,vUv+o*uPx).rgb;return c;}float K(vec3 c){return uFirst>.5?1./(1.+max(c.r,max(c.g,c.b))*.25):1.;}
      void main(){vec3 a=S(vec2(-2,2)),b=S(vec2(0,2)),c=S(vec2(2,2)),d=S(vec2(-2,0)),e=S(vec2(0)),f=S(vec2(2,0)),g=S(vec2(-2,-2)),h=S(vec2(0,-2)),i=S(vec2(2,-2)),j=S(vec2(-1,1)),k=S(vec2(1,1)),l=S(vec2(-1,-1)),m=S(vec2(1,-1));
       vec3 q0=(j+k+l+m)*.25,q1=(a+b+d+e)*.25,q2=(b+c+e+f)*.25,q3=(d+e+g+h)*.25,q4=(e+f+h+i)*.25;float w0=K(q0)*.5,w1=K(q1)*.125,w2=K(q2)*.125,w3=K(q3)*.125,w4=K(q4)*.125;
       vec3 o=(q0*w0+q1*w1+q2*w2+q3*w3+q4*w4)/(w0+w1+w2+w3+w4);if(uFirst>.5){float l0=max(o.r,max(o.g,o.b));o*=smoothstep(.35,1.8,l0);}gl_FragColor=vec4(min(o,vec3(60.)),1.);}`,{tA:{value:null},uPx:{value:new Et},uFirst:{value:0}}),this.mUp=this.mat("varying vec2 vUv;uniform sampler2D tA;uniform vec2 uPx;uniform float uK;void main(){vec3 s=vec3(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++)s+=texture2D(tA,vUv+vec2(x,y)*uPx).rgb*float((2-abs(x))*(2-abs(y)));gl_FragColor=vec4(s/16.*uK,1.);}",{tA:{value:null},uPx:{value:new Et},uK:{value:1}}),this.mUp.blending=Fn,this.mUp.transparent=!0,this.mFinal=this.mat(`varying vec2 vUv;uniform sampler2D tA,tDof,tBloom;uniform vec2 uPx,uOut;uniform float uTime,uExpo,uDofOn,uSat,uWarm,uVig,uCA,uFade,uHurt,uBars,uFlash,uStorm,uRainLens;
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
       gl_FragColor=vec4(col*(1.-uFade),1.);}`,{tA:{value:null},tDof:{value:null},tBloom:{value:null},uPx:{value:new Et},uOut:{value:new Et(16,9)},uTime:Wt.uTime,uExpo:{value:1},uDofOn:{value:0},uSat:{value:1},uWarm:{value:0},uVig:{value:1},uCA:{value:1},uFade:{value:0},uHurt:{value:0},uBars:{value:0},uFlash:Wt.uFlash,uStorm:Wt.uStorm,uRainLens:{value:0}})}setQ(t){this.q=t;let e=t+1;this.maxPix=[72e4,1280*720,1920*1080,2560*1440][e],this.scaleMax=1,this.mFog.defines.STEPS=[9,12,20,28][e],this.mFog.needsUpdate=!0;for(let i of[this.mComp,this.mFinal])t<0?i.defines.LITE=1:delete i.defines.LITE,i.needsUpdate=!0;let n=this.sun.shadow;n.mapSize.setScalar([1024,1024,2048,3072][e]),n.map?.dispose(),n.map=null,this.r.shadowMap.autoUpdate=t>=0,this.fc=0,this.scale=t<0?.85:1,this.cap=0,this.capD=20,this.drops=0,this.cool=2,this.resize(!0)}makeRT(t,e){for(let l of["main","hdr","ao","ao2","fog","fog2","fxr","dA","dB"])this[l]?.dispose();this.bl?.forEach(l=>l.dispose());let n=(l,u,f={})=>{let d=new sn(Math.max(1,l|0),Math.max(1,u|0),{type:gy,minFilter:ve,magFilter:ve,depthBuffer:!1,...f});return d.texture.generateMipmaps=!1,d};this.w=t,this.h=e;let i=new Hs(t,e,ri);i.minFilter=i.magFilter=De,this.main=n(t,e,{depthBuffer:!0,depthTexture:i,samples:this.q>=1?4:0}),this.hdr=n(t,e);let r=Math.ceil(t/2),o=Math.ceil(e/2);this.ao=n(r,o,{type:fn}),this.ao2=n(r,o,{type:fn}),this.fog=n(r,o),this.fog2=n(r,o),this.fxr=n(r,o),this.dA=n(r,o),this.dB=n(r,o),this.bl=[];let a=r,c=o;for(let l=0;l<(this.q<0?5:6);l++)this.bl.push(n(a,c)),a=Math.max(2,a>>1),c=Math.max(2,c>>1);this.U.tDepth.value=i,this.U.uRes.value.set(t,e)}resize(t){let e=innerWidth,n=innerHeight,i=Math.min(devicePixelRatio||1,2),r=e*n*i*i,o=i*Math.min(1,Math.sqrt(this.maxPix/r))*this.scale,a=Math.max(320,Math.round(e*o/4)*4),c=Math.max(180,Math.round(n*o/4)*4),l=Math.round(e*Math.min(i,1.5)),u=Math.round(n*Math.min(i,1.5));(l!==this.ow||u!==this.oh)&&(this.r.setPixelRatio(1),this.r.setSize(l,u,!1),this.ow=l,this.oh=u),(t||a!==this.w||c!==this.h)&&this.makeRT(a,c),this.camera.aspect=e/n,this.camera.zoom=At(this.camera.aspect/1.05,.55,1),this.camera.updateProjectionMatrix()}pass(t,e,n){this.quad.material=t,this.r.setRenderTarget(e),n&&(this.r.setClearColor(0,0),this.r.clear()),this.r.render(this.qs,this.qc)}frame(t){if(!this.adaptive)return;let e=this.ft=Xe(this.ft,Math.min(t*1e3,60),1.2,t);if(this.cool=(this.cool||0)-t,this.capT=(this.capT||0)-t,this.cool>0)return;let n=(i,r)=>{this.scale=i,this.resize(),this.cool=r};if(e>18.6){if(this.drops||(this.ft0=e),this.drops>=4&&e>this.ft0-2){this.drops=0,this.cap=0,n(Math.min(1,this.scaleMax),30);return}this.scale>.55&&(this.drops++,this.cap=this.scale*.96,this.capT=this.capD=Math.min(240,(this.capD||20)*1.6),n(Math.max(.55,this.scale*.9),1.6))}else if(e<17.4){this.drops=0;let i=this.cap&&this.capT>0?Math.min(this.cap,this.scaleMax):this.scaleMax;this.scale<i-.01&&n(Math.min(i,this.scale*1.07),e<13.5?3:5)}}render(){let t=this.r,e=this.camera,n=this.U,i=t.getContext();t.info.reset();let r=null;this.timer&&this.qry.length<6&&(r=i.createQuery(),i.beginQuery(this.timer.TIME_ELAPSED_EXT,r)),e.updateMatrixWorld();let o=this.sun,a=this.shadowSize,c=o.shadow.camera;c.right!==a&&(c.left=-a,c.right=a,c.top=a*.8,c.bottom=-a*.8,c.near=10,c.far=900,c.updateProjectionMatrix());let l=this.shadowFocus,u=a*2/o.shadow.mapSize.x,f=new I(0,1,0).cross(Wt.uSunDir.value).normalize(),d=Wt.uSunDir.value.clone().cross(f),h=Math.round(l.dot(f)/u)*u,g=Math.round(l.dot(d)/u)*u,v=l.dot(Wt.uSunDir.value);o.target.position.copy(f).multiplyScalar(h).addScaledVector(d,g).addScaledVector(Wt.uSunDir.value,v),o.position.copy(o.target.position).addScaledVector(Wt.uSunDir.value,420),o.color.copy(Wt.uSunCol.value),o.intensity=Wt.uSunI.value*7.5;let m=this.q<0;m&&(this.fc++&1)===0&&(t.shadowMap.needsUpdate=!0),t.setRenderTarget(this.main),t.setClearColor(0,1),t.clear(),t.render(this.scene,e),n.uInvP.value.copy(e.projectionMatrixInverse),n.uInvV.value.copy(e.matrixWorld),n.uNF.value.set(e.near,e.far);let p=this.ao.width,y=this.ao.height;this.mBlur.uniforms.uRes.value.set(p,y),m||(this.mAO.uniforms.uRes.value.set(p,y),this.mAO.uniforms.uP.value.copy(e.projectionMatrix),this.pass(this.mAO,this.ao),this.mBlur.uniforms.tA.value=this.ao.texture,this.pass(this.mBlur,this.ao2));let b=this.mFog.uniforms;b.uCam.value.copy(e.position),b.tShadow.value=o.shadow.map?.texture,b.uShM.value.copy(o.shadow.matrix),this.pass(this.mFog,this.fog),this.mBlur.uniforms.tA.value=this.fog.texture,this.pass(this.mBlur,this.fog2),t.setRenderTarget(this.fxr),t.setClearColor(0,0),t.clear(),this.fx.children.length&&t.render(this.fx,e);let x=this.mComp.uniforms;x.tScene.value=this.main.texture,x.tAO.value=m?this.white:this.ao2.texture,x.tFog.value=this.fog2.texture,x.tFx.value=this.fxr.texture,x.uHalf.value.set(p,y),this.pass(this.mComp,this.hdr);let P=!m&&this.dof.on&&this.dof.strength>.02,T=this.mFinal.uniforms;if(P){let F=this.mDofP.uniforms;F.tA.value=this.hdr.texture,F.uPx.value.set(1/this.w,1/this.h),F.uFocus.value=this.dof.cur,F.uStr.value=this.dof.strength,this.pass(this.mDofP,this.dA);let O=this.mDof.uniforms;O.tA.value=this.dA.texture,O.uPx.value.set(1/p,1/y),O.uRad.value=y*.013,this.pass(this.mDof,this.dB)}let E=this.mDown.uniforms,R=this.bl.length,S=this.hdr;for(let F=0;F<R;F++)E.tA.value=S.texture,E.uPx.value.set(1/S.width,1/S.height),E.uFirst.value=F===0?1:0,this.pass(this.mDown,this.bl[F]),S=this.bl[F];let M=this.mUp.uniforms;for(let F=R-1;F>0;F--)M.tA.value=this.bl[F].texture,M.uPx.value.set(1/this.bl[F].width,1/this.bl[F].height),M.uK.value=.85,this.pass(this.mUp,this.bl[F-1]);T.tA.value=this.hdr.texture,T.tDof.value=this.dB.texture,T.tBloom.value=this.bl[0].texture,T.uPx.value.set(1/this.w,1/this.h),T.uOut.value.set(this.ow,this.oh),T.uDofOn.value=P?1:0,T.uExpo.value=this.expo;let C=this.grade;for(T.uSat.value=C.sat,T.uWarm.value=C.warm,T.uVig.value=C.vig,T.uCA.value=C.ca,T.uFade.value=C.fade,T.uHurt.value=C.hurt,T.uBars.value=C.bars,this.pass(this.mFinal,null),r&&(i.endQuery(this.timer.TIME_ELAPSED_EXT),this.qry.push(r));this.qry.length&&i.getQueryParameter(this.qry[0],i.QUERY_RESULT_AVAILABLE);){let F=i.getQueryParameter(this.qry[0],i.QUERY_RESULT)/1e6;i.deleteQuery(this.qry.shift()),F>0&&F<500&&(this.gpu=this.gpu?this.gpu*.95+F*.05:F)}}};var ca=class{constructor(t){this.e=t;let e=this.W=1536,n=this.H=512;this.strip=0,this.N=12,this.rt=new sn(e,n,{type:vn,depthBuffer:!1,minFilter:ve,magFilter:ve,wrapS:nn});let i=`vec3 dirOf(vec2 u){float a=(u.x-.5)*6.28318;float v=u.y*1.15-.15;float e=sign(v)*v*v*1.5707;return vec3(sin(a)*cos(e),sin(e),-cos(a)*cos(e));}
      vec2 uvOf(vec3 d){float a=atan(d.x,-d.z);float e=asin(clamp(d.y,-1.,1.))/1.5707;float v=sign(e)*sqrt(abs(e));return vec2(a/6.28318+.5,(v+.15)/1.15);}`;this.m=new xe({depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",uniforms:{...Wt,uOpen:{value:0}},fragmentShader:`precision highp sampler3D;varying vec2 vUv;uniform sampler3D tNoise3;uniform float uTime,uStorm,uSunI,uOpen;uniform vec3 uSunDir,uSunCol;${i}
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
        c=c*T+S;gl_FragColor=vec4(c,1.-T);}`}),this.qs=new oi,this.q=new Jt(new On(2,2),this.m),this.q.frustumCulled=!1,this.qs.add(this.q),this.qc=new kn(-1,1,1,-1,0,1),this.dm=new xe({side:Ve,depthWrite:!1,uniforms:{...Wt,tSky:{value:this.rt.texture},uGain:{value:1}},vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 vD;uniform sampler2D tSky,tNoise2;uniform float uFlash,uTime,uSunI,uGain;uniform vec3 uFlashPos,uSunDir,uSunCol;${i}
      void main(){vec3 d=normalize(vD);vec2 u=uvOf(d);vec4 c=texture2D(tSky,u,-8.);vec3 o=c.rgb;float s=dot(d,uSunDir);o+=uSunCol*uSunI*smoothstep(.99966,.99985,s)*60.*(1.-c.a);
        if(uFlash>.001){float k=max(dot(d,normalize(uFlashPos-cameraPosition)),0.);float n=texture2D(tNoise2,u*vec2(9.,4.)).r;o+=vec3(.55,.68,1.)*uFlash*c.a*(pow(k,14.)*2.2*(.4+n)+pow(k,3.)*.16+.02);}
        gl_FragColor=vec4(o*uGain,1.);}`}),this.dome=new Jt(new $i(4e3,48,32),this.dm),this.dome.frustumCulled=!1,this.dome.renderOrder=-10,t.scene.add(this.dome),this.pm=new zs(t.r),this.envS=new oi;let r=this.dome.clone();r.material=this.dm.clone(),r.material.uniforms={...this.dm.uniforms,uFlash:{value:0},uSunI:{value:0}},this.envS.add(r)}update(t){let e=this.e.r,n=t?1:this.N,i=Math.ceil(this.W/n),r=t?0:this.strip*i;this.strip=(this.strip+1)%this.N,this.rt.scissorTest=!0,this.rt.scissor.set(r,0,i,this.H),e.setRenderTarget(this.rt),e.render(this.qs,this.qc),this.rt.scissorTest=!1,e.setRenderTarget(null)}env(){let t=this.envRT;this.envRT=this.pm.fromScene(this.envS,0,.1,5e3),this.e.scene.environment=this.envRT.texture,t?.dispose()}};var Ks=16384,la=class{constructor(t){this.e=t;let e=this.g=new Ji;e.setAttribute("position",new te(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),e.setIndex([0,1,2,0,2,3]);let n=l=>{let u=new mn(new Float32Array(Ks*l),l);return u.setUsage(Pi),u};this.a=n(4),this.b=n(4),this.c=n(4),this.d=n(4);for(let l=0;l<Ks;l++)this.a.array[l*4+3]=-1e4;e.setAttribute("a",this.a),e.setAttribute("b",this.b),e.setAttribute("c",this.c),e.setAttribute("d",this.d),e.instanceCount=Ks,this.head=0,this.from=0,this.dirty=0;let i=l=>`attribute vec4 a,b,c,d;uniform float uTime;varying vec2 vQ;varying vec4 vM;varying vec3 vC;varying float vZ;varying float vF;uniform vec3 uWind;uniform float uAsp;
      // a: pos,birth  b: vel,life  c: size0,size1,type,seed  d: colour,drag
      void main(){float t=(uTime-a.w)/b.w;float ty=c.z;bool mine=${l?"(ty<2.5||ty>5.5)":"(ty>2.5&&ty<5.5)"};if(t<0.||t>=1.||!mine){gl_Position=vec4(2.,2.,2.,1.);return;}
        float s=t*b.w;float k=max(d.w,.01);float dr=(1.-exp(-k*s))/k;vec3 p=a.xyz+b.xyz*dr;float sd=c.w*37.;
        float grav=ty<.5?3.2:ty<1.5?1.7:ty<2.5?-.4:ty<3.5?-9.8:ty<4.5?1.2:ty<5.5?.3:0.;p.y+=grav*(ty<3.5&&ty>2.5?s*s*.5:s*s*.5/(1.+s*.6));
        float tb=ty<2.5?.55:ty<3.5?.05:1.1;p+=vec3(sin(s*1.7+sd),sin(s*1.3+sd*1.7)*.5,cos(s*1.5+sd*2.3))*tb*s*(ty<4.5&&ty>3.5?1.3:.8);p+=uWind*s*(ty<1.5||ty>5.5?.9:ty>3.5?1.:.15)*min(s*.4,1.);
        vec4 mv=viewMatrix*vec4(p,1.);float sz=mix(c.x,c.y,ty<.5?1.-pow(1.-t,2.2):ty<2.5||ty>5.5?1.-pow(1.-t,2.):t);vec2 q=position.xy;
        if(ty>2.5&&ty<4.5){vec3 v=b.xyz*exp(-k*s)+vec3(0.,ty<3.5?-9.8*s:1.2,0.)+vec3(cos(s*1.7+sd),0.,sin(s*1.5+sd))*tb*1.7;vec3 vv=(viewMatrix*vec4(v,0.)).xyz;float l=length(vv.xy);vec2 dn=l>.01?vv.xy/l:vec2(0.,1.);float st=sz+l*(ty<3.5?.022:.012);mv.xy+=dn*q.y*st+vec2(-dn.y,dn.x)*q.x*sz;}
        else{float r=sd+s*(fract(sd)-.5)*(ty<.5?2.2:.7);mv.xy+=mat2(cos(r),sin(r),-sin(r),cos(r))*q*sz;}
        vQ=q;vM=vec4(t,ty,c.w,sz);vC=d.rgb;vZ=-mv.z;vF=exp(-vZ*.0011);gl_Position=projectionMatrix*mv;}`,r={...Wt,uWind:{value:new I(1.6,0,1.2)},tDepth:t.U.tDepth,uNF:t.U.uNF,uHalf:{value:new Et}};this.U=r;let o={transparent:!0,depthWrite:!1,blending:Bl,blendSrc:zl,blendDst:yr,blendEquation:ti};this.mS=new xe({...o,depthTest:!1,uniforms:r,vertexShader:i(!0),fragmentShader:`varying vec2 vQ;varying vec4 vM;varying vec3 vC;varying float vZ,vF;uniform sampler2D tDepth,tNoise2;uniform vec2 uNF,uHalf;uniform float uTime,uSunI,uFlash,uStorm;uniform vec3 uSunCol,uAmb,uSunDir;uniform vec4 uLPos[6];uniform vec3 uLCol[6];
      void main(){float d=texture2D(tDepth,gl_FragCoord.xy/uHalf).r;float z=uNF.x*uNF.y/(uNF.y-d*(uNF.y-uNF.x));float sf=clamp((z-vZ)/(vM.w*.45+.05),0.,1.)*smoothstep(.4,2.,vZ);if(sf<=0.)discard;
        float t=vM.x,r=length(vQ);float sd=vM.z;vec2 u=vQ*.23+vec2(sd*7.3,sd*3.1);float n=texture2D(tNoise2,u+vec2(0.,-t*.22)).r,n2=texture2D(tNoise2,u*2.3+vec2(t*.1,-t*.35)).g;float nn=n*.6+n2*.4;
        if(vM.y<.5){float body=smoothstep(1.,.15,r);float er=smoothstep(t*.95-.12,t*.95+.32,nn*1.05*body+.12*(1.-t));float heat=clamp(body*nn*2.1*(1.05-t*.95),0.,1.35);
          vec3 c=mix(vec3(1.4,.10,.01),vec3(5.2,1.35,.16),smoothstep(.08,.5,heat));c=mix(c,vec3(9.5,5.6,2.0),smoothstep(.55,1.15,heat));c*=vC;float al=er*body*sf;float sm=smoothstep(.45,1.,t);c=mix(c,vec3(.10,.055,.04),sm*.8);
          gl_FragColor=vec4(c*al*vF*.85*smoothstep(1.5,26.,vZ+4.),al*mix(.30,.46,sm));}
        else{float body=smoothstep(1.,.35,r+(nn-.5)*.95);float al=body*smoothstep(vM.y<1.5?.05:0.,vM.y<1.5?.34:.10,t)*pow(1.-t,1.25)*sf*(vM.y<1.5?.38:vM.y<2.5?.45:.26);
          vec3 nr=normalize(vec3(vQ+(vec2(n,n2)-.5)*1.3,sqrt(max(0.,1.-r*r))+.25));vec3 ls=normalize((viewMatrix*vec4(uSunDir,0.)).xyz);float dl=clamp(dot(nr,ls)*.5+.42,0.,1.);
          vec3 L=uAmb*1.25+uSunCol*uSunI*dl*.75+vec3(.6,.72,1.)*uFlash*.5;if(vM.y<1.5)L*=3.1;vec3 c=vC*L;if(vM.y<1.5)c+=vec3(1.7,.42,.06)*exp(-t*9.)*body*.8;gl_FragColor=vec4(c*al,al);}
      }`}),this.mH=new xe({...o,depthTest:!0,uniforms:r,vertexShader:i(!1),fragmentShader:`varying vec2 vQ;varying vec4 vM;varying vec3 vC;varying float vZ,vF;uniform float uTime;
      void main(){float t=vM.x;float r=length(vQ);float a;if(vM.y<4.5){a=smoothstep(1.,.0,abs(vQ.x))*smoothstep(1.,.3,abs(vQ.y));a*=(1.-t)*(vM.y>3.5?.65+.6*sin(uTime*24.+vM.z*90.):1.);}else{a=exp(-r*r*5.)-.0067;a=max(a,0.)*sin(3.14159*min(t*1.4+.12,1.))*(.8+.35*sin(uTime*17.+vM.z*77.));}
        gl_FragColor=vec4(vC*max(a,0.)*vF,0.);}`});let a=new Jt(e,this.mS),c=new Jt(e,this.mH);a.frustumCulled=c.frustumCulled=!1,c.renderOrder=20,t.fx.add(a),t.scene.add(c)}emit(t,e,n,i,r,o,a,c,l,u,f=1,d=1,h=1,g=.8){let v=this.head,m=v*4;this.head=(v+1)%Ks,this.dirty++;let p=this.a.array,y=this.b.array,b=this.c.array,x=this.d.array;p[m]=e,p[m+1]=n,p[m+2]=i,p[m+3]=Wt.uTime.value-(this.back||0),y[m]=r,y[m+1]=o,y[m+2]=a,y[m+3]=c,b[m]=l,b[m+1]=u,b[m+2]=t,b[m+3]=Math.random(),x[m]=f,x[m+1]=d,x[m+2]=h,x[m+3]=g}burst(t,e,n,i,r,o,a,c,{up:l=0,drag:u=1,spread:f=.3,flat:d=1}={}){for(let h=0;h<n;h++){let g=Math.random()*xn,v=Math.random()*2-1,m=Math.sqrt(1-v*v),p=i*(.35+.65*Math.random()),y=Math.cos(g)*m,b=v*d,x=Math.sin(g)*m;this.emit(t,e.x+y*f,e.y+Math.abs(b)*f,e.z+x*f,y*p,b*p+l*(.5+Math.random()),x*p,r*(.6+.6*Math.random()),o*(.7+.6*Math.random()),a*(.7+.6*Math.random()),c[0],c[1],c[2],u)}}flush(){if(this.U.uHalf.value.set(this.e.fxr.width,this.e.fxr.height),!this.dirty)return;let t=this.dirty>=Ks;for(let e of[this.a,this.b,this.c,this.d]){if(e.clearUpdateRanges(),!t){let n=this.head,i=this.from;n>i?e.addUpdateRange(i*4,(n-i)*4):(e.addUpdateRange(i*4,(Ks-i)*4),n&&e.addUpdateRange(0,n*4))}e.needsUpdate=!0}this.from=this.head,this.dirty=0}},ha=class{constructor(t,e=1600){this.max=e;let n=(i,r,o)=>{let a=new Ji;a.setAttribute("position",new te(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),a.setIndex([0,1,2,0,2,3]),a.setAttribute("a",this.a);let c=new Jt(a,new xe({transparent:!0,depthWrite:!1,blending:Fn,uniforms:Wt,vertexShader:i,fragmentShader:r,side:Re}));return c.frustumCulled=!1,c.renderOrder=o,t.scene.add(c),a};this.a=new mn(new Float32Array(e*4),4),this.a.setUsage(Pi),this.n=0,this.g1=n("attribute vec4 a;varying vec2 vQ;varying float vS,vZ;void main(){float s=fract(a.w)*50.;float sz=floor(a.w)*.1;vec4 mv=viewMatrix*vec4(a.xyz,1.);sz*=max(.29,min(1.,-mv.z*.0032));vQ=position.xy;vS=s;mv.xy+=vec2(position.x*.55,position.y+.62)*sz*2.1;vZ=-mv.z;gl_Position=projectionMatrix*mv;}",`varying vec2 vQ;varying float vS,vZ;uniform float uTime;uniform sampler2D tNoise2;void main(){vec2 q=vQ;float y=q.y*.5+.5;float n=texture2D(tNoise2,vec2(q.x*.22+vS,y*.32-uTime*.85+vS)).r-.5;q.x+=n*1.5*y;float w=mix(.55,.05,pow(y,.8))*smoothstep(0.,.16,y);float f=smoothstep(w,w*.15,abs(q.x));f*=smoothstep(1.,.45,y+n*.5);
       vec3 c=mix(vec3(2.6,.42,.04),vec3(7.,3.2,.8),f*f*(1.-y*.6));float halo=exp(-dot(vQ*vec2(1.,.9)+vec2(0.,.2),vQ*vec2(1.,.9)+vec2(0.,.2))*4.5)-.02;gl_FragColor=vec4((c*f+vec3(1.5,.45,.08)*max(halo,0.)*.32)*exp(-vZ*.0016),1.);}`,12),this.g2=n("attribute vec4 a;varying vec2 vQ;varying float vS;void main(){float s=fract(a.w);float sz=floor(a.w)*.1;vQ=position.xy;vS=s;vec3 p=vec3(a.x+position.x*7.5*sz,a.y-(sz<1.2?2.05:1.0*sz)+.12,a.z+position.y*7.5*sz);vec4 q=projectionMatrix*viewMatrix*vec4(p,1.);q.z-=.0009*q.w;gl_Position=q;}","varying vec2 vQ;varying float vS;uniform float uTime;uniform sampler2D tNoise2;void main(){float r=dot(vQ,vQ);float f=max(0.,1.-r);f*=f*f;float fl=.8+.2*sin(uTime*11.+vS*90.)*sin(uTime*7.3+vS*50.);float n=texture2D(tNoise2,vQ*.3+vS).g;gl_FragColor=vec4(vec3(.62,.19,.035)*f*fl*(.35+n)*.17,1.);}",2)}begin(){this.n=0}add(t,e,n,i,r){if(this.n>=this.max)return;let o=this.n++*4,a=this.a.array;a[o]=t,a[o+1]=e,a[o+2]=n,a[o+3]=Math.round(i*10)+Math.min(.99,r)}end(){this.a.clearUpdateRanges(),this.a.addUpdateRange(0,this.n*4),this.a.needsUpdate=!0,this.g1.instanceCount=this.g2.instanceCount=this.n}};var ua=class{constructor(t){this.W=t,this.on=!1,this.vol=.9,this.int=0,this.muted=!1,this.count={}}start(){if(this.on){this.c.resume();return}let t=this.c=new(window.AudioContext||window.webkitAudioContext);this.on=!0;let e=this.master=t.createGain();e.gain.value=this.muted?0:this.vol;let n=t.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=5,n.attack.value=.004,n.release.value=.22,e.connect(n),n.connect(t.destination);let i=3.6*t.sampleRate|0,r=t.createBuffer(2,i,t.sampleRate);for(let m=0;m<2;m++){let p=r.getChannelData(m),y=0;for(let b=0;b<i;b++){let x=b/i;y+=(Math.random()*2-1-y)*(.75-.62*x),p[b]=y*Math.pow(1-x,2.6)*(b<900?b/900:1)}}this.rev=t.createConvolver(),this.rev.buffer=r;let o=t.createGain();o.gain.value=1.5,this.rev.connect(o),o.connect(e),this.sfx=t.createGain(),this.sfx.gain.value=1,this.sfx.connect(e);let a=t.createGain();a.gain.value=.35,this.sfx.connect(a),a.connect(this.rev),this.mus=t.createGain(),this.mus.gain.value=.62,this.mus.connect(e);let c=t.createGain();c.gain.value=.55,this.mus.connect(c),c.connect(this.rev);let l=t.sampleRate*4,u=this.nb=t.createBuffer(1,l,t.sampleRate),f=this.bb=t.createBuffer(1,l,t.sampleRate),d=u.getChannelData(0),h=f.getChannelData(0),g=0;for(let m=0;m<l;m++){let p=Math.random()*2-1;d[m]=p,g=(g+.02*p)/1.02,h[m]=g*3.4}let v=(m,p,y,b,x)=>{let P=t.createBufferSource();P.buffer=m,P.loop=!0;let T=t.createBiquadFilter();T.type=p,T.frequency.value=y,T.Q.value=b;let E=t.createGain();return E.gain.value=x,P.connect(T),T.connect(E),E.connect(this.sfx),P.start(0,Math.random()*3),{g:E.gain,f:T.frequency}};this.wind=v(f,"bandpass",260,.7,.16),this.rain=v(u,"highpass",2600,.4,0),this.rain2=v(f,"lowpass",900,.3,0),this.crowd=v(f,"bandpass",420,1.1,0),this.crowd2=v(u,"bandpass",900,2.2,0),this.fl1=v(f,"lowpass",620,.6,0),this.fl2=v(u,"bandpass",1500,.6,0),this.rush=v(u,"bandpass",700,.5,0),this.next=t.currentTime+.1,this.beat=0,this.pads=[],this.bar=-1}mute(){return this.muted=!this.muted,this.on&&this.master.gain.setTargetAtTime(this.muted?0:this.vol,this.c.currentTime,.05),this.muted}at(t,e=45,n=0){let i=this.c,r=this.W.e.camera,o=1,a=0,c=0;if(t){let d=new I().copy(t).sub(r.position);c=d.length(),o=1/(1+Math.pow(c/e,1.35)),d.applyQuaternion(r.quaternion.clone().invert()),a=At(d.x/(c+8),-.85,.85)}let l=i.createGain(),u=i.createStereoPanner(),f=i.createBiquadFilter();return f.type="lowpass",f.frequency.value=At(19e3/(1+c/90),700,19e3),u.pan.value=a,l.connect(f),f.connect(u),u.connect(this.sfx),{o:l,g:o,d:c,t:i.currentTime+Math.min(c/900,.35)}}ok(t,e=0){if(this.count[t]=(this.count[t]||0)+1,!this.on)return!1;if(e){this.lt=this.lt||{};let n=this.c.currentTime;if(n-(this.lt[t]||-9)<e)return!1;this.lt[t]=n}return!0}noise(t,e,n,i,r,o,a,c=.7,l=this.nb,u=.004){let f=this.c,d=f.createBufferSource();d.buffer=l,d.loop=!0;let h=f.createBiquadFilter();h.type=r,h.Q.value=c,h.frequency.setValueAtTime(o,e),h.frequency.exponentialRampToValueAtTime(Math.max(20,a),e+n);let g=f.createGain();return g.gain.setValueAtTime(0,e),g.gain.linearRampToValueAtTime(i,e+u),g.gain.exponentialRampToValueAtTime(8e-4,e+n),d.connect(h),h.connect(g),g.connect(t),d.start(e,Math.random()*3),d.stop(e+n+.05),g}tone(t,e,n,i,r,o,a="sine",c=.004){let l=this.c,u=l.createOscillator(),f=l.createGain();return u.type=a,u.frequency.setValueAtTime(r,e),u.frequency.exponentialRampToValueAtTime(Math.max(12,o),e+n),f.gain.setValueAtTime(0,e),f.gain.linearRampToValueAtTime(i,e+c),f.gain.exponentialRampToValueAtTime(8e-4,e+n),u.connect(f),f.connect(t),u.start(e),u.stop(e+n+.05),u}thunder(t,e=1,n=0){if(!this.ok("thunder"))return;let{o:i,g:r,t:o}=this.at(t,150),a=o+n,c=r*e;if(e>.5){this.noise(i,a,.22,1.5*c,"highpass",2600,900,.4);for(let l=0;l<7;l++)this.noise(i,a+.03+pt(0,.35),pt(.05,.16),pt(.4,1)*c,"bandpass",pt(900,3200),pt(300,800),.8)}this.noise(i,a+.04,3.8,2.6*c,"lowpass",e>.5?520:190,55,.5,this.bb,.03);for(let l=0;l<5;l++)this.noise(i,a+.3+l*.38+pt(0,.25),pt(.7,1.5),pt(.8,1.8)*c,"lowpass",pt(120,260),50,.8,this.bb,.09);this.tone(i,a,1.4,.9*c,72,26)}boom(t,e=1){if(!this.ok("boom"))return;let{o:n,g:i,t:r}=this.at(t,70),o=i*e;this.tone(n,r,1.1,1.5*o,118,28),this.noise(n,r,1.5,1.9*o,"lowpass",2400,70,.5,this.nb,.006),this.noise(n,r+.05,2.4,1.5*o,"lowpass",420,50,.6,this.bb,.03);for(let a=0;a<5;a++)this.noise(n,r+pt(.1,.9),.06,.25*o,"bandpass",pt(900,3e3),700,3)}crash(t,e=1){if(!this.ok("crash"))return;let{o:n,g:i,t:r}=this.at(t,80),o=i*e;this.tone(n,r,1.6,1.3*o,80,22),this.noise(n,r,2.2,1.6*o,"lowpass",900,60,.5,this.bb,.01);for(let a=0;a<16;a++){let c=r+Math.pow(Pe(),1.5)*1.5;this.noise(n,c,pt(.05,.16),pt(.25,.8)*o,"bandpass",pt(260,1500),pt(120,500),5)}}thud(t){if(!this.ok("thud"))return;let{o:e,g:n,t:i}=this.at(t,45);this.tone(e,i,.7,1.4*n,75,26),this.noise(e,i,.6,1.1*n,"lowpass",500,60,.5,this.bb)}step(t){if(!this.ok("step",.09))return;let{o:e,g:n,t:i}=this.at(t,26);n<.05||(this.tone(e,i,.4,.8*n,58,26),this.noise(e,i,.3,.6*n,"lowpass",300,60,.5,this.bb))}growl(t,e,n,i,r){let{o,g:a,t:c}=this.at(t,r),l=this.c,u=a*e,f=l.createGain();f.gain.setValueAtTime(0,c),f.gain.linearRampToValueAtTime(u,c+i*.1),f.gain.setValueAtTime(u,c+i*.45),f.gain.exponentialRampToValueAtTime(.001,c+i);let d=l.createWaveShaper(),h=new Float32Array(257);for(let y=0;y<257;y++){let b=y/128-1;h[y]=Math.tanh(b*3.6)}d.curve=h,f.connect(d),d.connect(o);let g=[[310,480,230,3,1],[820,1240,560,4,.75],[1900,2500,1300,4,.35]].map(([y,b,x,P,T])=>{let E=l.createBiquadFilter();E.type="bandpass",E.Q.value=P,E.frequency.setValueAtTime(y*n,c),E.frequency.linearRampToValueAtTime(b*n,c+i*.25),E.frequency.linearRampToValueAtTime(x*n,c+i);let R=l.createGain();return R.gain.value=T*2.2,E.connect(R),R.connect(f),E}),v=l.createBiquadFilter();v.type="lowpass",v.frequency.value=230*n,v.connect(f);for(let[y,b]of[[1,"sawtooth"],[1.017,"sawtooth"],[.502,"square"],[1.49,"sawtooth"]]){let x=l.createOscillator();x.type=b;let P=62*n*y;x.frequency.setValueAtTime(P*.8,c),x.frequency.linearRampToValueAtTime(P*1.75,c+i*.18),x.frequency.linearRampToValueAtTime(P*1.35,c+i*.5),x.frequency.exponentialRampToValueAtTime(P*.55,c+i);let T=l.createOscillator(),E=l.createGain();T.frequency.value=pt(23,34)*n,E.gain.value=P*.55,T.connect(E),E.connect(x.frequency);let R=l.createGain();R.gain.value=.3,x.connect(R),g.forEach(S=>R.connect(S)),R.connect(v),x.start(c),T.start(c),x.stop(c+i+.1),T.stop(c+i+.1)}let m=l.createBufferSource();m.buffer=this.nb,m.loop=!0;let p=l.createGain();p.gain.value=.55,m.connect(p),g.forEach(y=>p.connect(y)),m.start(c,Pe()*3),m.stop(c+i+.1)}roar(t,e=1,n=1){this.ok("roar",.6)&&(this.growl(t,e*.95,n,2.9/n**.3,170),this.growl(t,e*.4,n*1.9,2.2,170))}beast(t,e=1){if(!this.ok("beast",.5))return;this.growl(t,e*.8,.62,2.1,80);let{o:n,g:i,t:r}=this.at(t,80),o=this.tone(n,r+.1,1.8,.35*i*e,170,95,"sawtooth",.2)}inhale(t){if(!this.ok("inhale"))return;let{o:e,g:n,t:i}=this.at(t,120);this.noise(e,i,1.35,1.2*n,"bandpass",260,2300,1.1,this.nb,1.05),this.tone(e,i,1.3,.5*n,48,120,"sawtooth",1)}flame(){this.flT=.16,this.count.flame=(this.count.flame||0)+1}whoosh(t,e=1){if(!this.ok("whoosh",.2))return;let{o:n,g:i,t:r}=this.at(t,60);this.noise(n,r,.95,1.9*i*e,"lowpass",160,420,.8,this.bb,.34),this.noise(n,r+.12,.6,.3*i*e,"bandpass",420,240,.8,this.nb,.2)}cast(t,e){if(!this.ok("cast_"+t))return;let{o:n,g:i,t:r}=this.at(e,60);if(t==="fire")this.noise(n,r,.65,1.1*i,"bandpass",380,1700,.8,this.nb,.03),this.tone(n,r,.5,.6*i,210,75,"sawtooth"),this.noise(n,r,.8,.9*i,"lowpass",900,160,.5,this.bb);else if(t==="bolt"){for(let o=0;o<5;o++)this.tone(n,r+o*.03,.5,.13*i,[587,880,1174,1760,2349][o],[587,880,1174,1760,2349][o]*1.5,"triangle",.05);this.noise(n,r,.3,.35*i,"highpass",3e3,8e3,.5,this.nb,.18)}else this.noise(n,r,.35,.7*i,"bandpass",1400,350,.8,this.nb,.02),this.tone(n,r,.3,.16*i,880,330,"triangle")}ward(t=1){if(!this.ok("ward",.12))return;let{o:e,g:n,t:i}=this.at(null);for(let[r,o]of[146.8,220,293.7,440,587.3].entries())this.tone(e,i+r*.015,1.6*t,.15*t,o,o*1.005,"sine",.08);this.noise(e,i,.7*t,.16*t,"bandpass",900,3400,2,this.nb,.15)}swing(t){if(!this.ok("swing"))return;let{o:e,t:n}=this.at(null);this.noise(e,n+.06,.28,.85,"bandpass",t===2?320:520,t===2?1100:1500,1.1,this.nb,.12),this.tone(e,n+.05,.22,.1,440,880,"triangle",.08)}hit(t){if(!this.ok("hit",.04))return;let{o:e,t:n}=this.at(null);this.tone(e,n,.18,.9*t,170,52),this.noise(e,n,.12,.7*t,"bandpass",1900,500,1.2);for(let i of[1240,2170,3310])this.tone(e,n,.28,.07*t,i*pt(.94,1.06),i*.97,"triangle")}hurt(){if(!this.ok("hurt",.25))return;let{o:t,t:e}=this.at(null);this.tone(t,e,.28,.8,120,44),this.noise(t,e,.16,.5,"lowpass",900,200,.6)}foot(t){if(!this.ok("foot"))return;let{o:e,t:n}=this.at(null);this.noise(e,n,.1,.14,"bandpass",t?1500:480,t?700:180,1,this.nb)}horn(t=1){if(!this.ok("horn"))return;let e=this.c,n=e.currentTime+.05;for(let[i,r,o]of[[73.4,0,2.6],[110,0,2.6],[146.8,.9,2.4]])for(let a of[1,1.004,.997]){let c=e.createOscillator();c.type="sawtooth",c.frequency.setValueAtTime(i*a*.97,n+r),c.frequency.linearRampToValueAtTime(i*a,n+r+.15);let l=e.createBiquadFilter();l.type="lowpass",l.Q.value=1.4,l.frequency.setValueAtTime(180,n+r),l.frequency.linearRampToValueAtTime(1150,n+r+.7),l.frequency.linearRampToValueAtTime(300,n+r+o);let u=e.createGain();u.gain.setValueAtTime(0,n+r),u.gain.linearRampToValueAtTime(.17*t,n+r+.16),u.gain.setValueAtTime(.17*t,n+r+o*.6),u.gain.linearRampToValueAtTime(0,n+r+o),c.connect(l),l.connect(u),u.connect(this.mus),c.start(n+r),c.stop(n+r+o+.1)}}taiko(t,e,n=1){let i=this.c,r=this.mus;this.tone(r,t,.62*n,1.25*e,98/n,40/n),this.tone(r,t,.13,.5*e,205/n,85),this.noise(r,t,.09,.5*e,"lowpass",2100,300,.5),this.noise(r,t,.4,.35*e,"lowpass",240,60,.6,this.bb)}choir(t,e,n,i){let r=this.c,o=r.createGain();o.gain.setValueAtTime(0,t),o.gain.linearRampToValueAtTime(i,t+e*.32),o.gain.setValueAtTime(i,t+e*.72),o.gain.linearRampToValueAtTime(0,t+e*1.18),o.connect(this.mus);let a=[[650,7,1],[1080,9,.55],[2650,10,.18]].map(([u,f,d])=>{let h=r.createBiquadFilter();h.type="bandpass",h.frequency.setValueAtTime(u*.82,t),h.frequency.linearRampToValueAtTime(u,t+e*.5),h.Q.value=f*.55;let g=r.createGain();return g.gain.value=d*1.5,h.connect(g),g.connect(o),h}),c=r.createBiquadFilter();c.type="lowpass",c.frequency.value=420;let l=r.createGain();l.gain.value=.5,c.connect(l),l.connect(o);for(let u of n)for(let f=0;f<3;f++){let d=r.createOscillator();d.type="sawtooth",d.frequency.value=u,d.detune.value=pt(-13,13);let h=r.createOscillator(),g=r.createGain();h.frequency.value=pt(4.3,5.8),g.gain.value=pt(5,10),h.connect(g),g.connect(d.detune);let v=r.createGain();v.gain.value=.055,d.connect(v),a.forEach(m=>v.connect(m)),v.connect(c),d.start(t),h.start(t),d.stop(t+e*1.2+.1),h.stop(t+e*1.2+.1)}}low(t,e,n,i){let r=this.c;for(let o of[1,1.006,2.003]){let a=r.createOscillator();a.type="sawtooth",a.frequency.value=n*o;let c=r.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(140,t),c.frequency.linearRampToValueAtTime(o>1.5?380:300,t+e*.4);let l=r.createGain();l.gain.setValueAtTime(0,t),l.gain.linearRampToValueAtTime(i*(o>1.5?.35:1),t+.18),l.gain.linearRampToValueAtTime(0,t+e),a.connect(c),c.connect(l),l.connect(this.mus),a.start(t),a.stop(t+e+.05)}}update(t,e){if(!this.on||this.c.state!=="running")return;let n=this.c,i=n.currentTime,r=(d,h,g=.3)=>d.setTargetAtTime(h,i,g);r(this.wind.g,.12+.1*e.high+.05*Math.sin(e.time*.7)),r(this.wind.f,240+140*Math.sin(e.time*.31)+e.speed*9),r(this.rain.g,.085*e.rain),r(this.rain2.g,.1*e.rain),r(this.crowd.g,.3*e.crowd),r(this.crowd.f,400+90*Math.sin(e.time*1.7)),r(this.crowd2.g,.028*e.crowd*(.7+.3*Math.sin(e.time*2.3))),r(this.rush.g,Math.max(0,e.speed-22)*.006),this.flT=(this.flT||0)-t;let o=this.flT>0?1:0;r(this.fl1.g,o*2+e.fire*.16,.08),r(this.fl2.g,o*.35+e.fire*.02,.08);let a=this.int,c=a>=3?104:a>=2?96:a>=1?88:66,l=60/c,u=[[73.42,[146.8,220,293.7,349.2]],[58.27,[146.8,233.1,293.7,349.2]],[49,[146.8,196,233.1,392]],[55,[138.6,220,277.2,329.6]]],f=[[73.42,[220,293.7,370,440]],[49,[196,293.7,392,493.9]],[61.74,[185,246.9,293.7,493.9]],[55,[220,277.2,329.6,440]]];for(;this.next<i+.22;){let d=this.next,h=this.beat%16,g=this.beat/16|0,v=(a<0?f:u)[g%4];h===0&&(this.choir(d,l*4,a>=3?[...v[1],v[1][0]*4]:v[1],a<0?.55:.34+.1*Math.min(3,a)),this.low(d,l*4.1,v[0],a<0?.1:.12+.02*a),a>=1&&g%4===0&&this.taiko(d,.9,1.5));let m={0:[[0,.55],[10,.3]],1:[[0,.8],[3,.35],[6,.55],[8,.65],[11,.35],[14,.45]],2:[[0,.95],[2,.35],[3,.45],[6,.7],[8,.85],[10,.4],[11,.5],[12,.65],[14,.55],[15,.4]],3:[[0,1],[1,.35],[2,.45],[3,.6],[4,.75],[6,.8],[7,.4],[8,1],[9,.35],[10,.6],[11,.6],[12,.85],[13,.45],[14,.75],[15,.6]]}[Math.max(0,Math.min(3,a))]||[];if(a>=0)for(let[p,y]of m)p===h&&this.taiko(d+pt(0,.008),y*.62,h%8===0?1.18:h%2?.78:1);a>=2&&h%2===0&&this.low(d,l*.22,v[0]*(h%8===6?1.5:2),.085),this.beat++,this.next+=l/4}}};function ed(){let s=document.documentElement;document.fullscreenElement||!s.requestFullscreen||s.requestFullscreen({navigationUI:"hide"}).then(()=>screen.orientation?.lock?.("landscape")).catch(()=>{})}var vy=()=>window.__ASSETS,xy=s=>{let t=atob(s),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e.buffer},fa={n:0,of:21,on:null};async function yy(s){let t=vy(),e;if(t&&t[s])e=xy(t[s]);else{Te&&(s=s.replace("assets/","assets/lite/"));let n=await fetch(s);if(!n.ok)throw new Error("missing "+s);e=await n.arrayBuffer()}return fa.n++,fa.on?.(fa.n/fa.of),e}async function nd(s){let t=await yy(s),e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),i=4+e,r={};for(let[o,a]of Object.entries(n.meshes)){let c=new Se,l=(u,[f,d])=>new u(t,i+f,d);c.setAttribute("position",new te(l(Float32Array,a.p),3)),c.setAttribute("normal",new te(l(Int8Array,a.n),3,!0)),c.setAttribute("uv",new te(l(Float32Array,a.uv),2)),c.setAttribute("aInfo",new te(l(Uint8Array,a.a),4,!0)),c.setAttribute("skinIndex",new te(l(Uint8Array,a.si),4)),c.setAttribute("skinWeight",new te(l(Uint8Array,a.sw),4,!0)),c.setIndex(new te(l(Uint32Array,a.i),1)),r[o]=c}return{head:n,geo:r}}var _y={blink:"early",ward:0,light:.12,heavy:.12,spell:.05},My={blink:"early",ward:.1,light:.24,heavy:.24,spell:.15},da={windup:.1,active:.08,recovery:.22,damage:10,guard:3,strength:"light",cancels:_y},pa={windup:.22,active:.12,recovery:.4,strength:"heavy",cancels:My},Di={active:.12,guard:0,lunge:1.4,strength:"heavy",tell:"white",throwsOwn:!0,cancels:{}};var z={arena:{radius:22.5,soldiers:60,spawnRadius:27,mageStart:[0,12],eliteStart:[0,-2]},mage:{health:100,radius:.45,height:1.85,walk:4.4,run:7.2,accel:16,turn:16,remember:.18,comboReset:.55,lights:["light1","light2","light3","light4"],endings:["lance","uplift","wideArc","nova"],assistAngle:1.25,assistReach:1.6,assistGap:.6,blink:{distance:5.5,time:.2,count:2,recharge:.55,perfect:.12,slowTo:.35,slowFor:.7},ward:{parry:.18,least:.24,again:.4,angle:2.4,walk:2.2},storm:{max:100,start:40,perHit:2.5,perHeavy:4,parry:18,perfect:12,guardBreak:30},finish:{reach:3.6,angle:1.3,move:"finisher",slowTo:.3,slowFor:.35,heal:20},staggerFor:.28,safeAfterHit:.45},moves:{light1:{...da,clip:"sweepRight",shape:{type:"arc",reach:3.1,angle:2.3},push:7,lift:3.4,lunge:.7},light2:{...da,clip:"sweepLeft",shape:{type:"arc",reach:3.1,angle:2.3},push:7,lift:3.4,lunge:.7},light3:{...da,clip:"whirl",shape:{type:"arc",reach:3.4,angle:2.7},push:8,lift:4,lunge:.9},light4:{...da,recovery:.34,clip:"slam",shape:{type:"arc",reach:3.9,angle:3.2},damage:16,guard:6,push:13,lift:5.5,lunge:1.1,strength:"heavy"},lance:{...pa,clip:"thrust",shape:{type:"line",length:9.5,width:1.5},damage:26,guard:16,push:14,lift:3},uplift:{...pa,clip:"raise",shape:{type:"arc",reach:3.6,angle:2.2},damage:22,guard:12,push:2,lift:11,lunge:.6},wideArc:{...pa,clip:"spin",shape:{type:"arc",reach:4.8,angle:3.7},damage:28,guard:14,push:16,lift:6,lunge:.6},finisher:{windup:.52,crouch:.1,active:.1,recovery:.34,clip:"finish",damage:130,guard:0,push:9,lift:7,lunge:.6,strength:"big",blast:{type:"circle",radius:4.6,ahead:0},cancels:{blink:"early",ward:.1,light:.18,heavy:.18,spell:.1}},nova:{...pa,clip:"burst",shape:{type:"circle",radius:5.2,ahead:0},damage:34,guard:16,push:13,lift:8,strength:"big"},soldierSlash:{windup:.6,active:.12,recovery:.7,clip:"soldier",shape:{type:"line",length:2.1,width:.7},damage:12,guard:0,push:3,lift:0,strength:"light",tell:"white",cancels:{}},captainSlash1:{...Di,windup:.62,recovery:.3,clip:"sweepRight",shape:{type:"arc",reach:3.5,angle:2.2},damage:22,push:7,lift:2},captainSlash2:{...Di,windup:.5,recovery:.85,clip:"sweepLeft",shape:{type:"arc",reach:3.7,angle:2.4},damage:26,push:9,lift:3},captainCharge:{...Di,windup:.75,active:.6,recovery:1.05,clip:"charge",shape:{type:"circle",radius:1.1,ahead:.7},damage:26,push:14,lift:5,lunge:0,dash:9,tell:"red"},captainSlam:{...Di,windup:1.1,recovery:1.1,clip:"leap",shape:{type:"circle",radius:3.8,ahead:1.4},damage:32,push:12,lift:7,lunge:0,leap:9,crouch:.5,lead:.35,strength:"big",tell:"mark"},captainRally:{windup:.7,active:.1,recovery:.6,clip:"shout",does:"rally",cancels:{}},captainChange:{windup:.8,active:.1,recovery:.5,clip:"shout",does:"change",cancels:{}},captainString1:{...Di,windup:.52,recovery:.16,clip:"sweepRight",shape:{type:"arc",reach:3.5,angle:2.2},damage:18,push:5,lift:2},captainString2:{...Di,windup:.46,recovery:.16,clip:"sweepLeft",shape:{type:"arc",reach:3.5,angle:2.4},damage:18,push:5,lift:2},captainString3:{...Di,windup:.95,recovery:1.05,clip:"chop",shape:{type:"arc",reach:3.9,angle:1.5},damage:30,push:11,lift:4,lunge:1.8},captainRush:{...Di,windup:.62,active:.36,recovery:.85,clip:"stab",shape:{type:"line",length:2.6,width:1.2},damage:26,push:12,lift:4,lunge:0,dash:6.5,tell:"red"}},elite:{parriedFor:.7,repeat:.35,againstWard:2.5,holdMax:2.5},captain:{name:"The Hollow Captain",health:750,guard:100,guardedDamage:.25,parried:40,bumped:5,stunFor:3,afterStun:.35,radius:.7,height:2.3,walk:2.6,run:5,runFrom:7.5,chaseFor:2,keep:4.6,turn:5,aimLock:.15,firstRest:1.2,rest:[.7,1.5],strafe:1.2,rallyCount:5,changeAt:.5,changeMove:"captainChange",pattern:[{use:"captainSlash1",near:0,far:4.4,weight:3,then:["captainSlash2"],thenChance:.75},{use:"captainCharge",near:2,far:11,weight:1.5},{use:"captainSlam",near:0,far:10,weight:1.2},{use:"captainRally",near:0,far:16,weight:1.2,every:20,soldiers:5}],second:{guard:80,guardedDamage:.35,walk:3.6,run:6.4,turn:6.5,rest:[.45,1.05],strafe:1.8,pattern:[{use:"captainString1",near:0,far:4.6,weight:3,then:["captainString2","captainString3"],thenChance:1},{use:"captainRush",near:1.5,far:8.5,weight:1.5},{use:"captainSlam",near:0,far:10,weight:1.1},{use:"captainRally",near:0,far:16,weight:1,every:24,soldiers:5}]}},crowd:{radius:.36,walk:1.7,run:4.3,turn:7,ring:[2.9,7.5],duelRing:[6,9],strays:.12,strayRing:[3.4,5.6],spread:2.2,eliteRoom:2.6,calledRing:[2.6,3.6],calledFor:7,unseen:4,tauntEvery:[1.2,3],attackFrom:1.75,aimLock:.15,giveUp:4,gravity:17,bumpSpeed:3,lieFor:5,reinforceEvery:.5},director:{attackers:3,duelAttackers:2,rallyAttackers:3,gap:[.35,.95],rallyGap:[.2,.5],firstWait:1.5,duelDistance:11},spells:{chain:{cost:25,cooldown:1.2,reach:13,jump:5.5,targets:9,damage:30,guard:6,push:5,lift:6,strength:"heavy"}},camera:{distance:7.2,height:2.2,side:.95,fov:58,pitch:-.27,minPitch:-1.1,maxPitch:.35,follow:12,mouse:.0021,touch:.0056,lockTurn:5,lockSide:.26,lockNear:.36,lockLift:.2,lockLoose:.1,lockRange:26,lockBack:.32,lockFar:12.5,lockLean:.22,fade:.9,finishZoom:.3,shake:1},feel:{pause:{light:.03,heavy:.07,big:.09,parry:.11,guardBreak:.16,hurt:.06},kick:{light:.08,heavy:.22,big:.4,parry:.3,guardBreak:.6,hurt:.35},vibrate:{parry:30,guardBreak:[40,40,90],hurt:60},flash:.12,pauseEach:.004,pauseMore:.03,soldierKick:.45,push:.55,zoom:.07,pitch:.12}};var ui=.016666666666666666,ma=class{constructor(t,e){this.step=t,this.before=e,this.speed=1,this.reset()}reset(){this.acc=0,this.pauseT=0,this.slowT=0,this.slowK=1,this.part=0,this.alpha=1,this.steps=0,this.time=0,this.queue=[]}pause(t){this.pauseT=Math.max(this.pauseT,t)}slow(t,e){this.slowK=t,this.slowT=e}later(t,e){this.queue.push({at:this.time+t,fn:e})}advance(t){for(this.acc+=Math.min(t,.1)*this.speed;this.acc>=ui;)this.acc-=ui,this.tick();if(this.pauseT<=0){let e=this.slowT>0?this.slowK:1;this.alpha=Math.min(1,this.part+this.acc/ui*e)}}tick(){if(this.pauseT>1e-6){this.pauseT-=ui;return}this.pauseT=0;let t=1;this.slowT>0?(this.slowT-=ui,t=this.slowK):this.part=0,this.part+=t,this.part>=1-1e-6&&(this.part=Math.max(0,this.part-1),this.stepOnce())}stepOnce(){this.before(),this.steps++,this.time=this.steps*ui;let t=this.queue.filter(e=>e.at<=this.time+1e-9);if(t.length){this.queue=this.queue.filter(e=>e.at>this.time+1e-9);for(let e of t)e.fn()}this.step(ui)}};var ga=class{constructor(){this.map=new Map}on(t,e){return this.map.has(t)||this.map.set(t,new Set),this.map.get(t).add(e),()=>this.map.get(t).delete(e)}emit(t,e={}){for(let n of this.map.get(t)||[])n(e,t);for(let n of this.map.get("*")||[])n(e,t)}};var va={Space:"blink",KeyF:"ward",KeyQ:"spell1",KeyE:"spell2",KeyR:"spell3",KeyC:"spell4",KeyV:"ultimate",Tab:"lock"},xa={0:"light",1:"lock",2:"heavy"},nh={KeyW:[0,1],ArrowUp:[0,1],KeyS:[0,-1],ArrowDown:[0,-1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]},fi=52,ya=class{constructor({active:t,onTouchMode:e}){this.active=t,this.onTouchMode=e,this.now=0,this.touch=!1,this.tapAt=null,this.fingers=new Map,this.clear(),this.listen()}clear(){this.pressed=new Map,this.down=new Map,this.letGo=new Set,this.keys=new Set,this.stick=null,this.lookX=this.lookY=0;for(let t of this.fingers.values())t.button?.classList.remove("press");this.fingers.clear(),this.showStick(null)}take(t){return this.waiting(t)?(this.pressed.delete(t),!0):!1}waiting(t){let e=this.pressed.get(t);return e!==void 0&&this.now-e<=z.mage.remember+1e-6}first(...t){return t.filter(n=>this.waiting(n)).sort((n,i)=>this.pressed.get(n)-this.pressed.get(i))[0]}keep(t){this.pressed.has(t)&&this.pressed.set(t,this.now)}held(t){return this.down.has(t)}get move(){if(this.stick)return this.stick;let t=0,e=0;for(let i of this.keys)nh[i]&&(t+=nh[i][0],e+=nh[i][1]);t=At(t,-1,1),e=At(e,-1,1);let n=Math.hypot(t,e)||1;return{x:t/n,y:e/n,run:this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")}}takeLook(){let t={x:this.lookX,y:this.lookY};return this.lookX=this.lookY=0,t}endStep(){for(let t of this.letGo)this.down.delete(t);this.letGo.clear()}press(t){this.pressed.set(t,this.now),this.down.set(t,!0),this.letGo.delete(t)}release(t){this.down.has(t)&&this.letGo.add(t)}setStick(t,e,n=!1){this.stick=t||e?{x:t,y:e,run:n}:null}setTouch(t){this.touch!==t&&(this.touch=t,this.clear(),this.onTouchMode(t))}listen(){let t={passive:!1};addEventListener("keydown",e=>{this.active()&&(/^(Space|Arrow|Tab)/.test(e.code)&&e.preventDefault(),!e.repeat&&(this.keys.add(e.code),va[e.code]&&this.press(va[e.code])))}),addEventListener("keyup",e=>{this.keys.delete(e.code),va[e.code]&&this.release(va[e.code])}),addEventListener("mousedown",e=>{!this.active()||this.touch||e.target.closest?.("button")||(e.button===1&&e.preventDefault(),xa[e.button]&&this.press(xa[e.button]))}),addEventListener("mouseup",e=>xa[e.button]&&this.release(xa[e.button])),addEventListener("mousemove",e=>{!this.active()||this.touch||this.look(At(e.movementX,-160,160),At(e.movementY,-160,160),z.camera.mouse)}),addEventListener("contextmenu",e=>e.preventDefault()),addEventListener("blur",()=>this.clear()),addEventListener("pointerdown",e=>{if(e.pointerType!=="touch")return this.setTouch(!1);this.setTouch(!0),this.active()&&this.fingerDown(e)},t),addEventListener("pointermove",e=>e.pointerType==="touch"&&this.fingerMove(e),t),addEventListener("pointerup",e=>e.pointerType==="touch"&&this.fingerUp(e,!0),t),addEventListener("pointercancel",e=>e.pointerType==="touch"&&this.fingerUp(e,!1),t),addEventListener("touchstart",e=>{this.active()&&e.cancelable&&!e.target.closest?.("button")&&e.preventDefault()},t),addEventListener("touchmove",e=>{this.active()&&e.cancelable&&e.preventDefault()},t);for(let e of["gesturestart","dblclick","selectstart"])addEventListener(e,n=>n.preventDefault(),t)}look(t,e,n){this.lookX-=t*n,this.lookY-=e*n}fingerDown(t){let e=t.target.closest?.("[data-act]"),n={x:t.clientX,y:t.clientY,startX:t.clientX,startY:t.clientY,at:performance.now(),button:e,role:"look"},i=innerWidth>innerHeight;if(e)n.role="button",e.classList.add("press"),this.press(e.dataset.act);else{if(t.target.closest?.("button"))return;t.clientX<innerWidth*(i?.42:.5)&&t.clientY>innerHeight*.28&&!this.stickFinger()&&(n.role="stick",n.startX=At(n.x,fi+14,innerWidth-fi-14),n.startY=At(n.y,fi+14,innerHeight-fi-14))}this.fingers.set(t.pointerId,n),n.role==="stick"&&this.steer(n)}stickFinger(){return[...this.fingers.values()].find(t=>t.role==="stick")}fingerMove(t){let e=this.fingers.get(t.pointerId);if(!e)return;let n=t.clientX-e.x,i=t.clientY-e.y;e.x=t.clientX,e.y=t.clientY,e.role==="stick"?this.steer(e):this.look(At(n,-120,120),At(i,-120,120)*.8,z.camera.touch)}steer(t){let e=t.x-t.startX,n=t.y-t.startY,i=Math.hypot(e,n),r=i<7?0:Math.min(1,(i-7)/(fi*.72)),o=this.stick?.run?i>fi*.92:i>fi*1.12;this.stick={x:i?e/i*r:0,y:i?-n/i*r:0,run:o};let a=i>fi?fi/i:1;this.showStick(t,e*a,n*a,o)}fingerUp(t,e){let n=this.fingers.get(t.pointerId);n&&(this.fingers.delete(t.pointerId),n.role==="stick"?(this.stick=null,this.showStick(null)):n.role==="button"?(n.button.classList.remove("press"),this.release(n.button.dataset.act)):e&&performance.now()-n.at<260&&Math.hypot(n.x-n.startX,n.y-n.startY)<12&&(this.tapAt={x:n.x,y:n.y},this.press("lock"),this.release("lock")))}showStick(t,e=0,n=0,i=!1){let r=document.querySelector("#stick");r&&(r.classList.toggle("on",!!t),r.classList.toggle("run",i),t&&(r.style.transform=`translate(${t.startX}px,${t.startY}px)`,r.firstElementChild.style.transform=`translate(${e}px,${n}px)`))}};function Or(s,t,e,n,i,r,o){let a=Math.sin(n),c=Math.cos(n),l=i-t,u=r-e;if(s.type==="circle")return l-=a*(s.ahead||0),u-=c*(s.ahead||0),l*l+u*u<=(s.radius+o)**2;if(s.type==="line"){let h=l*a+u*c,g=Math.abs(l*c-u*a);return h>=-o&&h<=s.length+o&&g<=s.width/2+o}let f=Math.hypot(l,u);if(f>s.reach+o)return!1;if(f<=o+.35)return!0;let d=Math.asin(Math.min(1,o/f));return Math.abs(ce(n,Math.atan2(l,u)))<=s.angle/2+d}function id(s){return s.type==="line"?s.length:s.type==="circle"?s.radius+(s.ahead||0):s.reach}var _a=class{constructor(t){this.ctx=t}strike(t,e,n,i,r=t){let{mage:o,elites:a,crowd:c}=this.ctx,{x:l,z:u,yaw:f}=r,d=0,h=(g,v)=>{n.has(v)||!g.hittable||Or(e.shape,l,u,f,g.x,g.z,g.radius)&&(n.add(v),d++,g.receive(this.describe(t,g,e,i,r)))};if(t.kind==="mage")for(let g of a)h(g,g);else h(o,o);return(t.kind==="mage"||e.throwsOwn)&&(d+=c.receiveShape(t,e,n,i,r)),d}describe(t,e,n,i=0,r=t){let o=e.x-r.x,a=e.z-r.z,c=Math.hypot(o,a);return c>.05?(o/=c,a/=c):(o=Math.sin(r.yaw||0),a=Math.cos(r.yaw||0)),{source:t,target:e,move:n,told:i,dirX:o,dirZ:a,damage:n.damage,strength:n.strength,soldier:e.kind==="soldier",killed:!1,x:e.x-o*(e.radius||.3),y:(e.y||0)+(e.height||1.8)*.6,z:e.z-a*(e.radius||.3)}}};var Ma=1e-6,$s=class{constructor(t,{kind:e,radius:n,height:i,health:r,guard:o=0}){this.ctx=t,this.kind=e,this.radius=n,this.height=i,this.healthMax=this.health=r,this.guardMax=this.guard=o,this.x=this.y=this.z=this.yaw=0,this.vx=this.vy=this.vz=0,this.kx=this.kz=0,this.state="free",this.stateT=0,this.move=null,this.moveName="",this.phase="",this.phaseT=0,this.moveT=0,this.done=new Set,this.old={x:0,y:0,z:0,yaw:0},this.remember()}get alive(){return this.state!=="dead"}get hittable(){return this.alive}place(t,e,n){this.x=t,this.z=e,this.y=this.ctx.ground(t,e),this.yaw=n,this.remember()}remember(){this.old.x=this.x,this.old.y=this.y,this.old.z=this.z,this.old.yaw=this.yaw}setState(t){this.state=t,this.stateT=0}begin(t){this.move&&this.endMove(!0),this.move=z.moves[t],this.moveName=t,this.phase="windup",this.phaseT=0,this.moveT=0,this.done.clear(),this.setState("move");let{events:e}=this.ctx;e.emit("move",{actor:this,move:this.move}),this.move.tell&&e.emit("telegraph",{actor:this,move:this.move,tell:this.move.tell,time:this.move.windup,shape:this.move.shape,at:this.markAt()})}markAt(){}perform(t){}endMove(t=!1){let e=this.move;this.move=null,this.phase="",this.state==="move"&&this.setState("free"),e&&this.ctx.events.emit("moveEnd",{actor:this,move:e,cancelled:t})}canCancel(t){if(this.state==="free"||this.state==="ward")return!0;if(this.state!=="move")return!1;let e=this.move.cancels[t];return e===void 0||this.phase==="active"?!1:e==="early"?!0:this.phase==="recovery"&&this.phaseT>=e-Ma}advanceMove(t){let e=this.move;if(this.moveT+=t,this.phaseT+=t,this.phase==="windup"&&this.phaseT>=e.windup-Ma&&(this.phase="active",this.phaseT-=e.windup,e.shape?this.ctx.events.emit("swing",{actor:this,move:e}):this.perform(e)),this.phase==="active"){if(e.shape&&this.ctx.hits.strike(this,e,this.done,this.moveT),this.move!==e)return;this.phaseT>=e.active-Ma&&(this.phase="recovery",this.phaseT-=e.active)}else this.phase==="recovery"&&this.phaseT>=e.recovery-Ma&&this.endMove()}turnTo(t,e,n){this.yaw+=ce(this.yaw,t)*Math.min(1,e*n)}shove(t,e,n){this.kx+=t*n,this.kz+=e*n}travel(t){this.x+=(this.vx+this.kx)*t,this.z+=(this.vz+this.kz)*t;let e=Math.exp(-9*t);this.kx*=e,this.kz*=e,this.ctx.keepInside(this),this.y=this.ctx.ground(this.x,this.z)}distanceTo(t){return Math.hypot(t.x-this.x,t.z-this.z)}yawTo(t){return Math.atan2(t.x-this.x,t.z-this.z)}die(t){this.move&&this.endMove(!0),this.health=0,this.vx=this.vz=0,this.setState("dead"),this.ctx.events.emit("kill",{actor:this,source:t})}receive(t){}update(t){}};var sd={id:"chain",name:"Chain",slot:"spell1",cast(s){let{mage:t,elites:e,crowd:n,hits:i,events:r,camera:o}=s,a=z.spells.chain,c=new Set,l=[{x:t.x,y:t.y+1.6,z:t.z}],u=t.locked?t.yawTo(t.locked):o.yaw,f=t,d=a.reach;for(let h=0;h<a.targets;h++){let g=null,v=d,m=p=>{let y=p.kind==="soldier"?p.index:p;if(c.has(y))return;let b=Math.hypot(p.x-f.x,p.z-f.z);h===0&&Math.abs(ce(u,Math.atan2(p.x-f.x,p.z-f.z)))>.9||b<v&&(v=b,g=p)};for(let p of e)p.alive&&m(p);if(n.eachNear(f.x,f.z,d,m),!g)break;c.add(g.kind==="soldier"?g.index:g),l.push({x:g.x,y:(g.y||0)+1.3,z:g.z}),g.receive(i.describe(t,g,a,0,{x:f.x,z:f.z,yaw:u})),f={x:g.x,z:g.z},d=a.jump}return l.length===1?!1:(r.emit("cast",{spell:this,points:l,x:t.x,z:t.z}),!0)}};var ba=[sd];function rd(s,t){let e=ba.find(o=>o.slot===t);if(!e)return!1;let{mage:n}=s,{cost:i,cooldown:r}=z.spells[e.id];return n.storm<i||n.cooldowns[e.id]>0||!e.cast(s)?!1:(n.move&&n.endMove(!0),n.storm-=i,n.cooldowns[e.id]=r,!0)}var wa=class extends $s{constructor(t){super(t,{kind:"mage",radius:z.mage.radius,height:z.mage.height,health:z.mage.health}),this.lights=0,this.comboT=0,this.blinks=z.mage.blink.count,this.blinkT=0,this.safeT=0,this.storm=z.mage.storm.start,this.cooldowns={},this.locked=null,this.god=!1,this.speed=0,this.step=0,this.wardT=9,this.canParry=!1,this.threat=null,this.finishing=null,this.queued=null,this.gesture=null;let e=t.events.on("telegraph",n=>t.mage===this?this.notice(n):e())}update(t){if(this.stateT+=t,this.safeT=Math.max(0,this.safeT-t),this.wardT+=t,this.gesture&&(this.gesture.t+=t)>=this.gesture.time&&(this.gesture=null),this.recharge(t),this.locked&&!this.locked.alive&&this.lockOn(null),!this.alive)return this.travel(t);this.state==="blink"&&this.stateT>=z.mage.blink.time-1e-6&&(this.vx=this.vz=0,this.setState("free")),this.state==="stagger"&&this.stateT>=z.mage.staggerFor&&this.setState("free"),this.act(),this.state==="move"&&this.advanceMove(t),this.state!=="blink"&&this.walk(t),this.travel(t)}recharge(t){let{blink:e}=z.mage;this.blinks<e.count&&(this.blinkT+=t,this.blinkT>=e.recharge&&(this.blinks++,this.blinkT=0));for(let n in this.cooldowns)this.cooldowns[n]=Math.max(0,this.cooldowns[n]-t);this.state!=="move"&&(this.comboT+=t,this.comboT>z.mage.comboReset&&(this.lights=0))}act(){let{input:t}=this.ctx;if(t.take("lock")&&this.toggleLock(),this.canCancel("blink")&&this.blinks>0&&t.take("blink"))return this.blink();for(let n of["spell1","spell2","spell3","spell4"])if(t.waiting(n)&&this.canCancel("spell")&&rd(this.ctx,n)){t.take(n),this.show("cast",.4);return}this.queued&&this.state==="move"&&t.keep(this.queued);let e=t.first("light","heavy");if(e==="heavy"&&this.canCancel("heavy")&&t.take("heavy"))return this.finishTarget?this.finishOff(this.finishTarget):this.strike(z.mage.endings[this.lights]||z.mage.endings[0],!0);if(e==="light"&&this.canCancel("light")&&t.take("light")){let{lights:n}=z.mage;return this.lights>=n.length&&(this.lights=0),this.strike(n[this.lights],this.lights===n.length-1)}this.state==="ward"?t.take("ward")?this.raise():!t.held("ward")&&this.stateT>=z.mage.ward.least-1e-6&&this.setState("free"):(t.held("ward")||t.waiting("ward"))&&this.canCancel("ward")&&(t.take("ward"),this.raise())}get finishTarget(){if(this.lights>0||!this.alive)return null;let{reach:t,angle:e}=z.mage.finish,n=this.pointing(),i=r=>r.canFinish&&this.distanceTo(r)-r.radius<=t&&(r===this.locked||Math.abs(ce(n,this.yawTo(r)))<=e);return this.ctx.elites.find(i)||null}finishOff(t){if(!t.holdForFinish())return;this.begin(z.mage.finish.move);let{move:e}=this;this.finishing=t,this.gesture=null,this.queued=null,this.aim=this.yawTo(t),this.step=Math.max(0,this.distanceTo(t)-t.radius-this.radius-.6),this.safeT=Math.max(this.safeT,e.windup+e.active+.1),this.ctx.events.emit("finisher",{actor:this,target:t,time:e.windup})}perform(t){let{finishing:e}=this;if(!e)return;this.finishing=null;let{hits:n,events:i,loop:r}=this.ctx,o=n.describe(this,e,t);r.slow(z.mage.finish.slowTo,z.mage.finish.slowFor),e.finish(o),this.health=Math.min(this.healthMax,this.health+z.mage.finish.heal),n.strike(this,{...t,shape:t.blast},new Set([e]),0,{x:e.x,z:e.z,yaw:this.yaw}),i.emit("finish",{actor:this,target:e,x:o.x,y:o.y,z:o.z})}endMove(t=!1){this.finishing?.releaseHold(),this.finishing=null,super.endMove(t)}raise(){this.move&&this.endMove(!0),this.canParry=this.wardT>=z.mage.ward.again-1e-6,this.wardT=0,this.setState("ward")}show(t,e){this.gesture={clip:t,t:0,time:e}}begin(t){super.begin(t),this.aim=this.yaw,this.step=this.move.lunge||0}strike(t,e){let n=e?0:this.lights+1;this.begin(t),this.lights=n,this.comboT=0,this.gesture=null,this.queued=this.ctx.input.first("light","heavy");let i=id(this.move.shape),r=this.chooseTarget(i);if(this.aim=r?this.yawTo(r):this.pointing(),r&&this.step){let o=this.distanceTo(r)-r.radius-i*z.mage.assistGap;this.step=At(o,this.step*.4,this.step+z.mage.assistReach)}}wish(){let{input:t,camera:e}=this.ctx,{x:n,y:i,run:r}=t.move,o=Math.hypot(n,i),a=Math.min(1,o),c=n/(o||1),l=i/(o||1),u=Math.sin(e.yaw),f=Math.cos(e.yaw);return{x:u*l-f*c,z:f*l+u*c,amount:a,run:r}}pointing(){let t=this.wish();return t.amount>.2?Math.atan2(t.x,t.z):this.ctx.camera.yaw}chooseTarget(t){if(this.locked)return this.locked;let e=this.pointing(),n=null,i=1/0,r=(o,a)=>{let c=this.distanceTo(o),l=Math.abs(ce(e,this.yawTo(o)));if(c>t+z.mage.assistReach||l>z.mage.assistAngle)return;let u=c+l*2.5-a;u<i&&(i=u,n=o)};for(let o of this.ctx.elites)o.alive&&r(o,2);return this.ctx.crowd.eachNear(this.x,this.z,t+z.mage.assistReach,o=>r(o,0)),n}notice({actor:t,tell:e,time:n}){if(e!=="white"||this.distanceTo(t)>7)return;let i=this.ctx.loop.time+n+.15;this.threatened()&&this.threat.until<=i||(this.threat={x:t.x,z:t.z,actor:t.kind==="elite"?t:null,until:i})}threatened(){let{threat:t}=this;return!!t&&this.ctx.loop.time<=t.until&&(!t.actor||t.actor.state==="move")}toggleLock(){let{input:t,camera:e}=this.ctx,n=t.tapAt;t.tapAt=null;let i=e.pickTarget(n);if(n)return i&&this.lockOn(i===this.locked?null:i);this.lockOn(this.locked?null:i)}lockOn(t){this.locked!==t&&(this.locked=t,this.ctx.events.emit("lock",{target:t}))}blink(){let{blink:t}=z.mage,e=this.wish(),{x:n,z:i}=e;e.amount<.2&&(n=-Math.sin(this.yaw),i=-Math.cos(this.yaw));let r=Math.hypot(n,i)||1;n/=r,i/=r,this.move&&this.endMove(!0),this.blinks--,this.gesture=null,this.queued=null,this.rewarded=!1,this.setState("blink"),this.vx=n*t.distance/t.time,this.vz=i*t.distance/t.time,this.kx=this.kz=0,this.ctx.events.emit("blink",{actor:this,fromX:this.x,fromZ:this.z,dirX:n,dirZ:i})}walk(t){let e=this.wish(),n=e.amount*(e.run?z.mage.run:z.mage.walk),i=e.amount>.1?Math.atan2(e.x,e.z):null;if(this.state==="move"){let{move:o,phase:a}=this;n*=a==="recovery"?.45:0,i=this.aim,a==="windup"&&this.step&&!this.closeAhead()&&(this.x+=Math.sin(this.aim)*this.step*t/o.windup,this.z+=Math.cos(this.aim)*this.step*t/o.windup)}else this.state==="ward"?(n=e.amount*z.mage.ward.walk,i=this.ctx.camera.yaw,this.threatened()?i=this.yawTo(this.threat.actor||this.threat):this.locked&&(i=this.yawTo(this.locked))):this.state==="stagger"?(n=0,i=null):this.locked&&!e.run&&(i=this.yawTo(this.locked));let r=1-Math.exp(-z.mage.accel*t);this.vx+=(e.x*n-this.vx)*r,this.vz+=(e.z*n-this.vz)*r,this.speed=Math.hypot(this.vx,this.vz),i!==null&&this.turnTo(i,this.state==="move"||this.state==="ward"?30:z.mage.turn,t)}closeAhead(){return this.ctx.elites.some(t=>t.alive&&this.distanceTo(t)<t.radius+this.radius+.7)}receive(t){let{events:e,loop:n}=this.ctx;if(this.state==="blink"){let r=!this.rewarded&&this.stateT<=z.mage.blink.perfect+1e-6;r&&(this.rewarded=!0,n.slow(z.mage.blink.slowTo,z.mage.blink.slowFor),this.gainStorm(z.mage.storm.perfect)),e.emit("dodge",{...t,perfect:r});return}if(this.safeT>0)return;if(this.state==="ward"&&t.move.tell==="white"){let r=Math.atan2(-t.dirX,-t.dirZ);if(Math.abs(ce(this.yaw,r))<=z.mage.ward.angle/2){this.show("parry",.3),this.canParry&&this.stateT<=z.mage.ward.parry+1e-6?(this.gainStorm(z.mage.storm.parry),e.emit("parry",t),t.source.parried(t)):(this.shove(t.dirX,t.dirZ,t.move.push*.5),e.emit("block",t));return}}let i=this.god?0:t.damage;if(this.health-=i,this.safeT=z.mage.safeAfterHit,this.shove(t.dirX,t.dirZ,t.move.push),e.emit("hit",{...t,damage:i,killed:this.health<=0}),this.health<=0)return this.die(t.source);t.strength!=="light"&&(this.move&&this.endMove(!0),this.setState("stagger"))}gainStorm(t){this.storm=At(this.storm+t,0,z.mage.storm.max)}};var Sa=class extends $s{constructor(t,e){let n=e.stats();super(t,{kind:"elite",radius:n.radius,height:n.height,health:n.health,guard:n.guard}),this.def=e,this.name=n.name,this.stage=1,this.shield=!0,this.rest=n.firstRest,this.next=null,this.nextT=0,this.follow=null,this.last=null,this.usedAt=new Map,this.side=1,this.staggerFor=0,this.held=!1,this.heldT=0,this.landing=null,this.from={x:0,z:0}}get stats(){return this.def.stats(this.stage)}get changeDue(){return this.stage===1&&this.health<=this.healthMax*this.stats.changeAt}update(t){if(this.vx=this.vz=0,this.held){this.heldT+=t,this.heldT>=z.elite.holdMax&&this.releaseHold();return}this.stateT+=t,this.state==="stunned"&&this.stateT>=this.stats.stunFor&&this.recover(),this.state==="stagger"&&this.stateT>=this.staggerFor&&this.setState("free"),this.state==="move"?this.attack(t):this.state==="free"&&this.think(t),this.travel(t)}think(t){let{mage:e,rng:n}=this.ctx,i=this.stats;if(this.changeDue)return this.begin(i.changeMove);if(!e.alive)return;let r=this.yawTo(e),o=this.distanceTo(e);this.turnTo(r,i.turn,t),this.rest-=t,this.nextT+=t,this.rest<=0&&(!this.next||this.nextT>i.chaseFor)&&(this.next=this.choose(o),this.nextT=0);let a=this.next?this.next.far*.8:i.keep;if(o>a){let c=o>i.runFrom?i.run:i.walk;this.vx=Math.sin(r)*c,this.vz=Math.cos(r)*c}else this.next?this.use(this.next):(n()<t*.5&&(this.side*=-1),this.vx=Math.cos(r)*i.strafe*this.side,this.vz=-Math.sin(r)*i.strafe*this.side)}use(t){this.next=null,this.last=t,this.usedAt.set(t.use,this.ctx.loop.time),this.follow=t.then&&this.ctx.rng()<t.thenChance?[...t.then]:null,this.begin(t.use)}choose(t){let{pattern:e}=this.stats,n=e.filter(o=>this.ready(o)),i=n.filter(o=>t>=o.near&&t<=o.far);i.length||(i=n.filter(o=>t>=o.near)),i.length||(i=e.filter(o=>!o.every));let r=this.ctx.rng()*i.reduce((o,a)=>o+this.weigh(a),0);for(let o of i)if(r-=this.weigh(o),r<=0)return o;return i[0]}ready(t){return t.every&&this.ctx.loop.time-(this.usedAt.get(t.use)??-1/0)<t.every?!1:!t.soldiers||this.ctx.crowd.waiting>=t.soldiers}weigh(t){let{weight:e}=t;return t===this.last&&(e*=z.elite.repeat),this.ctx.mage.state==="ward"&&z.moves[t.use].tell==="red"&&(e*=z.elite.againstWard),e}begin(t){this.landing=null,super.begin(t)}markAt(){let{move:t}=this;if(!t.leap)return;let{mage:e}=this.ctx,n=e.x+e.vx*t.lead,i=e.z+e.vz*t.lead;this.yaw=Math.atan2(n-this.x,i-this.z);let r=Math.min(t.leap,Math.max(0,Math.hypot(n-this.x,i-this.z)-t.shape.ahead)),o={x:this.x+Math.sin(this.yaw)*r,z:this.z+Math.cos(this.yaw)*r,yaw:this.yaw,radius:this.radius};return this.ctx.keepInside(o),this.landing=o,this.from={x:this.x,z:this.z},{x:o.x,z:o.z,yaw:o.yaw}}attack(t){let{move:e}=this;this.steer(e,t),this.advanceMove(t),this.state==="free"&&this.afterMove()}steer(t,e){let{mage:n}=this.ctx,i=this.stats;if(this.phase==="windup"){if(this.landing)return this.leapOn(t,e);t.windup-this.phaseT>i.aimLock?this.turnTo(this.yawTo(n),i.turn,e):t.lunge&&this.distanceTo(n)>this.radius+n.radius+.5&&this.goAhead(t.lunge/i.aimLock)}else this.phase==="active"&&t.dash&&!this.landedOn(n)&&this.goAhead(t.dash/t.active)}landedOn(t){return this.done.has(t)&&t.state==="stagger"}goAhead(t){this.vx=Math.sin(this.yaw)*t,this.vz=Math.cos(this.yaw)*t}leapOn(t,e){let n=Math.min(1,Math.max(0,(this.phaseT+e-t.crouch)/(t.windup-t.crouch)));this.x=this.from.x+(this.landing.x-this.from.x)*n,this.z=this.from.z+(this.landing.z-this.from.z)*n,this.kx=this.kz=0}afterMove(){let{mage:t,rng:e}=this.ctx,n=this.follow?.shift();if(n&&t.alive)return this.begin(n);let[i,r]=this.stats.rest;this.follow=null,this.rest=i+(r-i)*e()}perform(t){let{crowd:e,events:n}=this.ctx;if(t.does==="rally"){let i=e.rally(this.stats.rallyCount);n.emit("rally",{actor:this,count:i})}else t.does==="change"&&(this.stage=2,this.shield=!1,this.guardMax=this.stats.guard,this.guard=this.guardMax,this.last=null,n.emit("change",{actor:this,stage:this.stage}))}receive(t){if(!this.alive||this.held)return;let{events:e,mage:n}=this.ctx,i=this.state==="stunned",r=t.damage*(i?1:this.stats.guardedDamage);if(this.health-=r,n.gainStorm(t.strength==="light"?z.mage.storm.perHit:z.mage.storm.perHeavy),i&&this.shove(t.dirX,t.dirZ,t.move.push*.25),e.emit("hit",{...t,damage:r,guarded:!i,killed:this.health<=0}),this.health<=0)return this.die(t.source);i||this.loseGuard(t.move.guard)}parried(){this.move&&this.endMove(!0),this.follow=null,this.staggerFor=z.elite.parriedFor,this.setState("stagger"),this.loseGuard(this.stats.parried)}bump({x:t,y:e,z:n,dirX:i,dirZ:r}){if(!this.alive||this.state==="stunned")return;let o=this.stats.bumped;this.ctx.events.emit("bump",{actor:this,x:t,y:e,z:n,dirX:i,dirZ:r,guard:o}),this.loseGuard(o)}loseGuard(t){this.state==="stunned"||!this.alive||(this.guard=Math.max(0,this.guard-t),!(this.guard>0)&&(this.move&&this.endMove(!0),this.follow=this.next=null,this.setState("stunned"),this.ctx.mage.gainStorm(z.mage.storm.guardBreak),this.ctx.events.emit("guardBreak",{actor:this})))}recover(){this.guard=this.guardMax,this.rest=this.stats.afterStun,this.setState("free"),this.ctx.events.emit("guardBack",{actor:this})}get canFinish(){return this.alive&&this.state==="stunned"&&!this.held}holdForFinish(){return this.canFinish?(this.held=!0,this.heldT=0,this.kx=this.kz=0,!0):!1}releaseHold(){this.held=!1}finish(t){this.held&&(this.held=!1,this.receive(t),this.alive&&(this.recover(),this.shove(t.dirX,t.dirZ,t.move.push*.5)))}};var ih={id:"captain",stats:(s=1)=>s===2?{...z.captain,...z.captain.second}:z.captain,look:"captain"};var kr=[-58,-47,-33,-22,22,33,47,58];var Fe=5e3,rt={MARCH:0,RUN:1,FIGHT:2,FLY:3,DEAD:4,CLIMB:5,IDLE:6,BURN:7,GONE:8,STAG:9},cd=`attribute vec4 aInfo,skinIndex,skinWeight,iA,iB,iC;varying vec4 vI;varying vec3 vC;varying vec2 vL;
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
  mat3 H=ry(iA.w);p=H*p+iA.xyz;n=H*n;}`,by=`attribute vec4 aInfo,skinIndex,iA,iB,iC;varying vec3 vCol;
 void turn(inout vec2 v,float a){float c=cos(a),s=sin(a);v=vec2(c*v.x-s*v.y,s*v.x+c*v.y);}
 void body(inout vec3 p,inout vec3 n){float st=iB.y,sd=iB.w;int i=int(skinIndex.x+.5);bool walk=st<1.5||st>6.5&&st<7.5,run=walk&&st>.5;
  if(aInfo.z>.4&&aInfo.z<.6){if(abs(iC.x-1.)>.4)p=vec3(0.,.9,0.);else{vec3 h=vec3(-.33,.92,.02);p-=h;turn(p.yz,run?-2.2:-1.65);turn(n.yz,run?-2.2:-1.65);p+=h+vec3(0.,.2,.25);}}
  else if(i==2||i==4){float a=walk?sin(iB.x)*(run?.95:.5):st<2.5?.32:st<5.5&&st>4.5?.6*sin(iB.x):.08;if(i==2)a=-a;p.y-=.95;turn(p.yz,a);p.y+=.95;}
  if(i<2||i>4)p.z+=(p.y-1.)*(run?.24:walk?.08:st>8.5?-.45:.04);
  p*=iC.w;if(abs(iB.z)>.001){float o=iB.y>3.5?.12:.95;p.y-=o;turn(p.yz,iB.z);turn(n.yz,iB.z);p.y+=o;}
  turn(p.zx,iA.w);turn(n.zx,iA.w);p+=iA.xyz;}`,wy="{vec3 pp=position;vec3 nn=normal;body(pp,nn);objectNormal=nn;bodyP=pp;}";function od(s){return Li(new Rn({roughness:.6}),{key:"army"+(s?1:0),vPars:cd+`
vec3 bodyP;`,vNormal:wy,vBegin:"transformed=bodyP;vI=aInfo;vC=vec3(iC.y,iC.z,iB.w);vL=vec2(position.y,position.x);",fPars:"varying vec4 vI;varying vec3 vC;varying vec2 vL;float gM,gRo;vec3 gEm;",fMap:`{float m=vI.y;float sd=vC.z;vec3 c;gM=0.;gRo=.8;gEm=vec3(0.);float n=texture2D(tNoise2,vL*vec2(1.7,2.3)+sd*3.).g;float n1=texture2D(tNoise2,vL*.6+sd*9.).r;
      ${s?"if(m<.1){c=vec3(.56,.58,.62)*(.75+.5*n);gM=.95;gRo=.28+.25*n;}else if(m<.3){c=mix(vec3(.07,.16,.36),vec3(.80,.80,.82),step(.5,vI.w));if(vI.w>.7){float q=step(abs(fract(vL.y*1.6+.5)-.5),.06);c=mix(vec3(.80,.80,.84),vec3(.08,.17,.38),step(.0,vL.x-1.02));}c*=.7+.5*n1;}else if(m<.5){c=vec3(.10,.07,.05);}else if(m<.7){c=vec3(.01);}else if(m<.85){c=vec3(.03);}else if(m<.95){c=vec3(.16,.10,.06);}else{c=vec3(.75,.52,.20);gM=1.;gRo=.35;}":"float ty=fract(sd*5.);if(m<.1){c=mix(vec3(.085,.082,.090),vec3(.16,.085,.05),smoothstep(.52,.75,n1)*.75)*(.6+.8*n);gM=.8;gRo=.36+.35*n;if(vI.w>.4){c*=1.1;}}else if(m<.23){c=mix(vec3(.055,.018,.018),vec3(.035,.032,.036),step(.35,ty))*(.6+.8*n1);gRo=.95;}else if(m<.3){c=mix(vec3(.075,.016,.014),vec3(.03,.028,.032),step(.3,ty))*(.55+.8*n);gRo=.95;}else if(m<.5){c=vec3(.050,.036,.028)*(.6+.8*n);}else if(m<.7){c=vec3(.01);}else if(m<.85){c=vec3(.02);gEm=vec3(3.2,.50,.05)*step(vI.z,.1);}else if(m<.95){c=vec3(.075,.05,.035)*(.6+.7*n);}else{c=vec3(.20,.17,.13)*(.6+.6*n);gRo=.55;}"}
      c*=mix(vI.x,1.,.25);float mud=smoothstep(.55,.02,vL.x)*.8;c=mix(c,vec3(.055,.045,.036),mud*(.5+.5*n));gM*=1.-mud*.8;c=mix(c,vec3(.008),vC.y*.92);gM*=1.-vC.y;gEm+=vec3(2.6,.55,.06)*vC.y*smoothstep(.55,.8,n)*step(.05,1.-vC.y);gRo=mix(gRo,.25,uWet*.45);diffuseColor.rgb=c;}`,fRough:"roughnessFactor=gRo;",fEmis:"totalEmissiveRadiance+=gEm;metalnessFactor=gM;",trans:`reflectedLight.indirectDiffuse*=vI.x;reflectedLight.indirectSpecular*=vI.x;{vec3 wn2=inverseTransformDirection(normal,viewMatrix);float fl=.8+.2*sin(uTime*9.+vC.z*50.);reflectedLight.directDiffuse+=(diffuseColor.rgb+.02)*vec3(2.4,.80,.18)*vC.x*fl*(.35+.65*clamp(wn2.y*.5+.5+.3*wn2.x,0.,1.));
      float rim=pow(1.-max(dot(normal,normalize(vViewPosition)),0.),3.);float bk=pow(max(dot(normalize(wPos-cameraPosition),uSunDir),0.),3.);reflectedLight.directSpecular+=uSunCol*uSunI*rim*bk*.9*sunHorizon(wPos)*cloudGobo(wPos);}`})}function ad(s){return new xe({uniforms:{...Wt},vertexShader:Fr+by+`void main(){vec3 p=position,n=normal;body(p,n);n=normalize(n);float m=aInfo.y,sd=iB.w,k=.6+.5*fract(sd*31.),ty=fract(sd*5.);vec3 c;
   ${s?"c=m<.1?vec3(.40,.41,.44):m<.3?mix(vec3(.07,.16,.36),vec3(.7),step(.5,aInfo.w)):vec3(.10,.07,.05);":"c=m<.1?mix(vec3(.085,.082,.090),vec3(.14,.083,.06),step(.6,fract(sd*17.))):m<.23?mix(vec3(.055,.018,.018),vec3(.035,.032,.036),step(.35,ty)):m<.3?mix(vec3(.075,.016,.014),vec3(.03,.028,.032),step(.3,ty)):vec3(.06,.042,.03);"}
   c=mix(c*k,vec3(.055,.045,.036)*.75,smoothstep(.55,.02,position.y)*.6);c=mix(c,vec3(.008),iC.z*.92);
   vec3 V=normalize(cameraPosition-p);float s=sunHorizon(p)*cloudGobo(p);vec3 sun=uSunCol*uSunI*s;
   vec3 e=c*(sun*max(dot(n,uSunDir),0.)*SUNK+uAmb*(AMBK+AMBK*.4*n.y));
   e+=(c+.02)*vec3(2.4,.80,.18)*iC.y*(.8+.2*sin(uTime*9.+sd*50.))*(.35+.65*clamp(n.y*.5+.5+.3*n.x,0.,1.))*.318;
   e+=sun*pow(1.-max(dot(n,V),0.),3.)*pow(max(dot(-V,uSunDir),0.),3.)*.9;e+=vec3(2.6,.55,.06)*iC.z*.25*step(iC.z,.95);
   if(uFlash>.001)e+=c*vec3(.62,.75,1.)*uFlash*(max(dot(n,normalize(uFlashPos-p)),0.)*.9+.12);
   for(int i=0;i<6;i++){vec3 L=uLPos[i].xyz-p;float d2=dot(L,L),r=uLPos[i].w,at=clamp(1.-d2/(r*r),0.,1.);at*=at/(1.+d2*.018);e+=c*uLCol[i]*at*.6;}
   vCol=e*mix(1.,aInfo.x,.6);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`.replace(/SUNK/g,"1.0").replace(/AMBK/g,"1.0"),fragmentShader:"varying vec3 vCol;void main(){gl_FragColor=vec4(vCol,1.);}"})}function Sy(){let s=new Sr({depthPacking:Zl,side:Re});return s.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
`+cd).replace("#include <begin_vertex>","vec3 transformed=position;{vec3 nn=normal;body(transformed,nn);}").replace("#include <beginnormal_vertex>","")},s.customProgramCacheKey=()=>"armyDepth",s}var Ta=class{constructor(t,e,n,i,r,o){this.l=[],this.dist=r;let a=Sy();this.top=i.length-1,["l0","l1","l2","l3"].slice(0,i.length).forEach((c,l)=>{let u=new Ji;for(let g in e[c].attributes)u.setAttribute(g,e[c].attributes[g]);u.setIndex(e[c].index);let f=i[l],d={n:0,cap:f,g:u};for(let g of["iA","iB","iC"])d[g]=new mn(new Float32Array(f*4),4),d[g].setUsage(Pi),u.setAttribute(g,d[g]);let h=new Jt(u,l===3?o:n);h.frustumCulled=!1,h.castShadow=l<3,h.receiveShadow=l<3,h.customDepthMaterial=a,t.scene.add(h),d.mesh=h,this.l.push(d)})}begin(t){for(let n of this.l)n.n=0;this.cam=t.position,t.updateMatrixWorld();let e=new Ct().multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);this.fr=new Zi().setFromProjectionMatrix(e).planes,this.zf=Math.tan(t.fov*Math.PI/360)/.52}add(t,e,n,i,r,o,a,c,l,u,f,d){let h=this.fr;for(let x=0;x<5;x++){let P=h[x];if(P.normal.x*t+P.normal.y*(e+1)+P.normal.z*n+P.constant<-5)return}let g=this.cam,v=Math.hypot(t-g.x,e-g.y,n-g.z)*this.zf,m=0;for(;m<this.top&&v>=this.dist[m];)m++;for(;m<this.top&&this.l[m].n>=this.l[m].cap;)m++;let p=this.l[m];if(p.n>=p.cap)return;let y=p.n++*4,b=p.iA.array;b[y]=t,b[y+1]=e,b[y+2]=n,b[y+3]=i,b=p.iB.array,b[y]=r,b[y+1]=o,b[y+2]=a,b[y+3]=c,b=p.iC.array,b[y]=l,b[y+1]=u,b[y+2]=f,b[y+3]=d}end(){for(let t of this.l){for(let e of["iA","iB","iC"])t[e].clearUpdateRanges(),t[e].addUpdateRange(0,t.n*4),t[e].needsUpdate=!0;t.g.instanceCount=t.n,t.mesh.visible=t.n>0}}},rh=280,ld=352,Ty=-140,Ey=-350,Cn=new Int16Array(rh*ld),sh=new Float32Array(4032),Ea=class{constructor(t,e,n,i,r){this.e=t,this.P=i,this.torches=r,this.c=new Ta(t,e.geo,od(!1),Te?[28,180,1100,Fe]:[70,560,Fe],Te?[10,30,65]:[15,46],Te&&ad(!1)),this.k=new Ta(t,n.geo,od(!0),Te?[20,100,260,420]:[60,200,420],Te?[10,30,60]:[15,46],Te&&ad(!0));let o=()=>new Float32Array(Fe);this.x=o(),this.y=o(),this.z=o(),this.vx=o(),this.vy=o(),this.vz=o(),this.h=o(),this.ph=o(),this.t=o(),this.sp=o(),this.sd=o(),this.tb=o(),this.tv=o(),this.sx=o(),this.sz=o(),this.ch=o(),this.hp=o(),this.lx=o(),this.cd=o(),this.st=new Uint8Array(Fe),this.ty=new Uint8Array(Fe),this.co=new Uint8Array(Fe),this.alive=Fe,this.killed=0,this.atWall=0,this.onKill=null,this.hero=null,this.breach=0,this.ladderOn=!1,this.obst=[],this.lcd=kr.map(()=>0),this.ext=[],this.reset(),this.kn=[];for(let a=0;a<190;a++){let c=-84+a/189*168,l=a%3===0?1:0;Math.abs(c)<18||this.kn.push({x:c+pt(-.3,.3),y:25.35,z:-2.4+l*2.2+pt(-.3,.3),h:Math.PI+pt(-.25,.25),ph:pt(0,9),sp:pt(.8,1.3),ty:a%7===0?2:a%2,sd:Pe(),m:Pe()<.45?rt.FIGHT:rt.IDLE,sc:pt(1,1.08)})}for(let a of[[-12.5,-3,34.1],[12.5,-3,34.1],[0,-2.5,29.3]])for(let c=0;c<9;c++){let l=Math.PI+c/8*Math.PI;this.kn.push({x:a[0]+Math.cos(l)*4.6,y:a[2],z:a[1]+Math.sin(l)*4.2,h:Math.PI+pt(-.3,.3),ph:pt(0,9),sp:1,ty:c%2,sd:Pe(),m:rt.IDLE,sc:1.05})}this.shield=[];for(let a=0;a<72;a++){let c=a/24|0,u={x:(a%24-11.5)*1.25,z:-15+c*1.7,h:Math.PI,ph:pt(0,9),sp:pt(.8,1.4),ty:c===0?0:1,sd:Pe(),m:rt.IDLE,sc:pt(1,1.08),g:1,dead:0};u.y=Hn(u.x,u.z),this.kn.push(u),this.shield.push(u)}}reset(){for(let t=0;t<Fe;t++){let e=t/250|0,n=t%250,i=e%4,r=e/4|0,o=n%25,a=n/25|0,c=-125-r*34-a*2.1,l=eh(c)*.6+(i-1.5)*47;this.sx[t]=l+(o-12)*1.72+pt(-.28,.28),this.sz[t]=c+pt(-.28,.28),this.co[t]=e,this.x[t]=this.sx[t]+pt(-.5,.5),this.z[t]=this.sz[t]-26-r*4+pt(-.6,.6),this.y[t]=Hn(this.x[t],this.z[t]),this.h[t]=0,this.ph[t]=pt(0,xn),this.sp[t]=pt(.86,1.16),this.sd[t]=Pe(),this.st[t]=rt.MARCH,this.t[t]=0,this.tb[t]=0,this.ch[t]=0,this.hp[t]=1,this.cd[t]=0,this.ty[t]=a===0||o%8===3?Pe()<.7?2:1:a<3?1:Pe()<.55?0:1,this.lx[t]=At(this.sx[t]*.62+pt(-9,9),-68,68)}this.alive=Fe,this.killed=0}crew(...t){this.ext.push(t)}charge(t){for(let e=t*250;e<t*250+250;e++)(this.st[e]===rt.IDLE||this.st[e]===rt.MARCH)&&(this.st[e]=rt.RUN,this.t[e]=-pt(0,2.5))}kill(t,e){return this.hp[t]<=0?!1:(this.hp[t]=0,this.alive--,this.killed++,!0)}blast(t,e,n,i={}){let r=0,o=e*e;for(let a=0;a<Fe;a++){let c=this.st[a];if(c===rt.GONE)continue;let l=this.x[a]-t.x,u=this.z[a]-t.z,f=l*l+u*u;if(f>o)continue;let d=this.y[a]-t.y;if(Math.abs(d)>e)continue;let h=Math.sqrt(f)+.1,g=1-h/e;if(c===rt.DEAD&&g<.35)continue;this.kill(a)&&r++;let v=n*(.45+.75*g)*pt(.7,1.25);this.vx[a]=l/h*v*(i.out??1)+pt(-1,1),this.vz[a]=u/h*v*(i.out??1)+pt(-1,1),this.vy[a]=n*(.35+.65*g)*pt(.7,1.2)*(i.up??1),this.st[a]=rt.FLY,this.t[a]=0,this.tv[a]=pt(3,9)*(Pe()<.5?-1:1),this.h[a]=Math.atan2(-l,-u)+pt(-.5,.5),i.char&&(this.ch[a]=Math.max(this.ch[a],At(g*1.4)*i.char))}return r}ignite(t,e,n=1){let i=0,r=e*e;for(let o=0;o<Fe;o++){let a=this.st[o];if(a>=rt.FLY&&a!==rt.CLIMB&&a!==rt.IDLE&&a!==rt.STAG)continue;let c=this.x[o]-t.x,l=this.z[o]-t.z;c*c+l*l>r||Pe()>n||Math.abs(this.y[o]-t.y)>12||(this.kill(o)&&i++,this.st[o]=rt.BURN,this.t[o]=0,this.cd[o]=pt(1.2,3.4),this.h[o]=Math.atan2(c,l)+pt(-1,1))}return i}strike(t,e,n,i,r,o){let a=0,c=0;for(let l=0;l<Fe;l++){let u=this.st[l];if(u===rt.GONE||u===rt.DEAD||u===rt.FLY)continue;let f=this.x[l]-t.x,d=this.z[l]-t.z,h=Math.hypot(f,d);if(!(h>n||Math.abs(this.y[l]-t.y)>3)&&!(h>.7&&Math.abs(ce(e,Math.atan2(f,d)))>i)){if(c++,this.hp[l]-=o,this.hp[l]<=.001){this.hp[l]=.001,this.kill(l)&&a++;let g=r*pt(.8,1.3);this.vx[l]=f/(h+.1)*g,this.vz[l]=d/(h+.1)*g,this.vy[l]=r*pt(.35,.7),this.st[l]=rt.FLY,this.t[l]=0,this.tv[l]=pt(4,9)*(Pe()<.5?-1:1)}else this.st[l]=rt.STAG,this.t[l]=0,this.vx[l]=f/(h+.1)*r*.35,this.vz[l]=d/(h+.1)*r*.35;this.P.burst(3,{x:this.x[l],y:this.y[l]+1.2,z:this.z[l]},7,7,.4,.018,.006,[5,3.6,2.2],{drag:1})}}return{n:a,hit:c}}nearest(t,e,n){let i=-1,r=n*n;for(let o=0;o<Fe;o++){if(this.hp[o]<=0||this.st[o]===rt.GONE)continue;let a=this.x[o]-t,c=this.z[o]-e,l=a*a+c*c;l<r&&(r=l,i=o)}return i}update(t,e){let n=this.x,i=this.y,r=this.z,o=this.st,a=this.h,c=this.t,l=this.hero;Cn.fill(-1),this.atWall=0,this.heroHits=0;let u=0,f=(h,g)=>{let v=h-Ty|0,m=g-Ey|0;return v<0||m<0||v>=rh||m>=ld?-1:m*rh+v};for(let h of this.shield)if(!h.dead){let g=f(h.x,h.z);g>=0&&(Cn[g]=Fe)}for(let h=0;h<Fe;h++){let g=o[h];if(g<=rt.FIGHT||g===rt.IDLE||g===rt.STAG){let v=f(n[h],r[h]);v>=0&&Cn[v]<0&&(Cn[v]=h)}}for(let h=0;h<this.lcd.length;h++)this.lcd[h]-=t;sh.fill(0);let d=this.e.camera;this.c.begin(d),this.k.begin(d);for(let h of this.ext)this.c.add(...h);this.ext.length=0;for(let h=0;h<Fe;h++){let g=o[h];if(g===rt.GONE)continue;c[h]+=t;let v=this.sp[h];if(g===rt.MARCH){let T=this.sx[h]-n[h],E=this.sz[h]-r[h],R=Math.hypot(T,E);if(R<.25)o[h]=rt.IDLE;else{let S=Math.min(R*2,1.75);n[h]+=T/R*S*t,r[h]+=E/R*S*t,this.ph[h]+=t*4.6*v,a[h]+=ce(a[h],Math.atan2(T,Math.max(E,.6)))*Math.min(1,t*3),i[h]=Hn(n[h],r[h])}}else if(g===rt.IDLE)this.ph[h]+=t*2.6*v,a[h]+=ce(a[h],0)*t*2,l&&l.ground&&Math.hypot(l.x-n[h],l.z-r[h])<24&&(o[h]=rt.RUN);else if(g===rt.RUN||g===rt.FIGHT)if(c[h]<0)this.ph[h]+=t*2;else{let T=this.lx[h],E=-7.2,R=!1,S=T,M=0;if(l&&l.ground){let Z=Math.hypot(l.x-n[h],l.z-r[h]);Z<26&&(T=l.x,E=l.z,R=!0,S=T,M=E,Z<1.95&&(u++,g!==rt.FIGHT&&(o[h]=g=rt.FIGHT,this.cd[h]=pt(.4,1.1)),this.cd[h]-=t,this.cd[h]<=0&&(this.cd[h]=pt(1,1.9),l.dodge||this.heroHits++)))}let C=T-n[h],F=E-r[h],O=Math.hypot(C,F),G=!R&&r[h]>-11.5;if(G&&this.atWall++,O<(R?1.55:.6))g!==rt.FIGHT&&(o[h]=rt.FIGHT),this.ph[h]+=t*4.2*v;else{let Z=(R?4.3:3.9)*v*(r[h]<-60&&!R?1.75:1),q=C/O,Q=F/O,W=Math.sin(e*.7+this.sd[h]*40)*.18,ot=q+Q*W,dt=Q-q*W,Mt=n[h]+ot*Z*t,Ft=r[h]+dt*Z*t,se=f(n[h],r[h]),Y=f(Mt+ot*.55,Ft+dt*.55),tt=Y===se||Y<0||Cn[Y]<0||Cn[Y]===h;for(let at of this.obst){let it=Mt-at.x,St=Ft-at.z;if(it*it+St*St<at.r*at.r&&at.r>0){let It=Math.hypot(it,St)||1;n[h]=at.x+it/It*at.r,r[h]=at.z+St/It*at.r,tt=!1;break}}if(tt)n[h]=Mt,r[h]=Ft,g!==rt.RUN&&(o[h]=rt.RUN),this.ph[h]+=t*Z*2.35;else{let at=h&1?1:-1,it=n[h]+Q*at*Z*.5*t,St=r[h]-q*at*Z*.5*t,It=f(it+Q*at*.5,St-q*at*.5);(It<0||Cn[It]<0||Cn[It]===h)&&(n[h]=it,r[h]=St);let zt=Cn[Y]===Fe;zt||G||O<9?(o[h]!==rt.FIGHT&&(o[h]=rt.FIGHT),this.ph[h]+=t*4.4*v,zt&&Pe()<t*.1&&(this.kill(h),this.vx[h]=pt(-1,1),this.vz[h]=-3,this.vy[h]=2,o[h]=rt.FLY,c[h]=0,this.tv[h]=-4)):(o[h]=rt.RUN,this.ph[h]+=t*4)}}if(a[h]+=ce(a[h],Math.atan2(S-n[h],(R?M:1)-r[h]))*Math.min(1,t*6),i[h]=Hn(n[h],r[h]),this.ladderOn&&G&&!R){for(let Z=0;Z<kr.length;Z++)if(this.lcd[Z]<=0&&Math.abs(n[h]-kr[Z])<3.2){this.lcd[Z]=pt(1,1.9),n[h]=kr[Z]+pt(-.15,.15),r[h]=-9.2,o[h]=rt.CLIMB,c[h]=0;break}}}else if(g===rt.CLIMB){let T=Hn(n[h],-9);i[h]+=2.5*v*t,this.ph[h]+=t*6*v;let E=At((i[h]-T)/(26.2-T));r[h]=Vt(-9.45,-5,E),a[h]=0,E>=1&&(this.breach+=t,this.cd[h]<=0&&(this.cd[h]=pt(.6,2.2)),this.cd[h]-=t,i[h]=26.2,this.cd[h]<=0&&(this.kill(h),o[h]=rt.FLY,c[h]=0,this.vx[h]=pt(-2,2),this.vy[h]=2,this.vz[h]=-pt(3,6),this.tv[h]=-pt(3,6)))}else if(g===rt.FLY){this.vy[h]-=16*t,n[h]+=this.vx[h]*t,r[h]+=this.vz[h]*t,i[h]+=this.vy[h]*t,this.tb[h]+=this.tv[h]*t,this.ph[h]+=t*7;let T=Hn(n[h],r[h]);if(r[h]>-5&&i[h]<25&&(r[h]=-5,this.vz[h]*=-.3),i[h]<=T&&this.vy[h]<0)if(this.vy[h]<-9)this.vy[h]*=-.25,this.vx[h]*=.5,this.vz[h]*=.5,i[h]=T+.02,Pe()<.4&&this.P.emit(2,n[h],T+.3,r[h],0,1,0,1.3,.4,1.8,.1,.085,.07,1);else{i[h]=T,o[h]=rt.DEAD,c[h]=0;let E=this.tb[h];this.tb[h]=(Math.sin(E)>=0?1:-1)*1.52}}else if(g===rt.BURN)a[h]+=Math.sin(e*2.1+this.sd[h]*30)*t*2.4,n[h]+=Math.sin(a[h])*4.4*t,r[h]+=Math.cos(a[h])*4.4*t,r[h]>-6&&(r[h]=-6),this.ph[h]+=t*10,i[h]=Hn(n[h],r[h]),this.ch[h]=Math.min(1,this.ch[h]+t*.5),Pe()<t*9&&this.P.emit(0,n[h]+pt(-.2,.2),i[h]+pt(.6,1.7),r[h]+pt(-.2,.2),0,1.6,0,pt(.4,.8),.28,.75,1,1,1,1),c[h]>this.cd[h]&&(o[h]=rt.DEAD,c[h]=0,this.tb[h]=1.5,this.vy[h]=0);else if(g===rt.DEAD){if(c[h]>15&&(i[h]-=t*.35,c[h]>19)){o[h]=rt.GONE;continue}}else if(g===rt.STAG){let T=Math.exp(-c[h]*5);n[h]+=this.vx[h]*T*t*3,r[h]+=this.vz[h]*T*t*3,i[h]=Hn(n[h],r[h]),c[h]>.55&&(o[h]=rt.RUN,c[h]=0)}g=o[h];let m=n[h],p=i[h],y=r[h],b=0,x=(m+140)/5|0,P=(y+350)/5|0;if(this.ty[h]===2&&(g<=rt.FIGHT||g===rt.IDLE)){x>=0&&P>=0&&x<56&&P<72&&(sh[P*56+x]+=1),b=.9;let T=a[h],E=g===rt.IDLE?.62:.55,R=g===rt.FIGHT?2.2:2.12,S=Math.sin(T),M=Math.cos(T);this.torches.add(m+S*E-M*.31,p+R*1.02,y+M*E+S*.31,1,this.sd[h])}else this.pw&&x>=0&&P>=0&&x<56&&P<72&&(b=Math.min(1,this.pw[P*56+x]*.42));this.c.add(m,p+(g===rt.DEAD?.04:0),y,a[h],this.ph[h],g,g===rt.FLY||g===rt.DEAD?g===rt.DEAD?Vt(0,this.tb[h],At(c[h]*4+(this.vy[h]?1:0))):this.tb[h]:0,this.sd[h],this.ty[h],b,this.ch[h],.98+.14*this.sd[h])}this.pw=this.pw||new Float32Array(4032),this.pw.set(sh),this.near=u;for(let h of this.kn)if(!h.gone){if(h.ph+=t*(h.m===rt.FIGHT?3.6:2.2)*h.sp,h.g){let g=f(h.x,h.z-1.4);h.m=g>=0&&Cn[g]>=0&&Cn[g]<Fe?rt.FIGHT:rt.IDLE}else h.y<26&&Pe()<t*.12&&(h.m=h.m===rt.FIGHT?rt.IDLE:rt.FIGHT);h.ty===2&&this.torches.add(h.x+Math.sin(h.h)*.6-Math.cos(h.h)*.3,h.y+2.12,h.z+Math.cos(h.h)*.6+Math.sin(h.h)*.3,1,h.sd),this.k.add(h.x,h.y,h.z,h.h,h.ph,h.m,0,h.sd,h.ty,h.ty===2?.9:.25,0,h.sc)}this.c.end(),this.k.end()}};var ns={GONE:0,WALK:1,GO:2,WINDUP:3,SWING:4,RECOVER:5,STAGGER:6,FLY:7,DEAD:8},Qi=400,di=16,{GONE:ts,WALK:Vn,GO:hd,WINDUP:Aa,SWING:Ra,RECOVER:oh,STAGGER:ah,FLY:es,DEAD:Br}=ns,Ca=class{constructor(t,e){this.ctx=t,this.army=new Ea(e.engine,e.soldier,e.soldier,e.particles,e.torches),this.army.k.begin(e.engine.camera),this.army.k.end(),this.army.kn.length=0,this.army.shield.length=0;for(let n of["x","y","z","yaw","ox","oy","oz","vx","vy","vz","t","walkPhase","seed","tumble","spin","speed","told","calledT"])this[n]=new Float32Array(Qi);this.mode=new Uint8Array(Qi),this.weapon=new Uint8Array(Qi),this.thrown=new Uint8Array(Qi),this.sectors=new Float32Array(di),this.drift=new Float32Array(di),this.done=Array.from({length:Qi},()=>new Set),this.target=0,this.killed=0}reset(t){this.mode.fill(ts),this.killed=0,this.reinforceT=0,this.tauntT=z.crowd.tauntEvery[1],this.setCount(t);for(let e=0;e<this.target;e++){let n=this.ctx.rng()*xn,i=8.5+Math.sqrt(this.ctx.rng())*(z.arena.radius-10);this.spawn(e,Math.sin(n)*i,Math.cos(n)*i);let{mage:r}=this.ctx;Math.hypot(this.x[e]-r.x,this.z[e]-r.z)<5&&this.place(e,-this.x[e],-this.z[e])}}setCount(t){this.target=Math.min(t,Qi);for(let e=this.target;e<Qi;e++)this.mode[e]=ts,this.ctx.director?.release(e)}spawn(t,e,n){let{rng:i}=this.ctx;this.place(t,e,n),this.yaw[t]=Math.atan2(-e,-n),this.seed[t]=i(),this.weapon[t]=i()<.35?1:0,this.walkPhase[t]=i()*xn,this.vx[t]=this.vy[t]=this.vz[t]=this.tumble[t]=this.spin[t]=this.calledT[t]=0,this.thrown[t]=0,this.set(t,Vn)}place(t,e,n){this.x[t]=this.ox[t]=e,this.z[t]=this.oz[t]=n,this.y[t]=this.oy[t]=this.ctx.ground(e,n)}set(t,e){this.mode[t]=e,this.t[t]=0}standing(t){return this.mode[t]!==ts&&this.mode[t]<es}get alive(){let t=0;for(let e=0;e<this.target;e++)this.standing(e)&&t++;return t}body(t){return{kind:"soldier",index:t,x:this.x[t],y:this.y[t],z:this.z[t],yaw:this.yaw[t],radius:z.crowd.radius,height:1.8,hittable:!0,receive:e=>this.receive(t,e),parried:()=>this.parried(t)}}eachNear(t,e,n,i){for(let r=0;r<this.target;r++)this.standing(r)&&(this.x[r]-t)**2+(this.z[r]-e)**2<=n*n&&i(this.body(r))}nextAttacker(t){let{mage:e,camera:n,rng:i}=this.ctx,r=-1,o=14;for(let a=0;a<this.target;a++){if(this.mode[a]!==Vn||t.has(a))continue;let c=this.x[a]-e.x,l=this.z[a]-e.z,u=Math.hypot(c,l)+i()*2.5;c*Math.sin(n.yaw)+l*Math.cos(n.yaw)<0&&(u+=z.crowd.unseen),this.calledT[a]>0&&(u-=10),u<o&&(o=u,r=a)}return r}sendIn(t){this.set(t,hd)}get waiting(){let t=0;for(let e=0;e<this.target;e++)this.mode[e]===Vn&&t++;return t}get called(){let t=0;for(let e=0;e<this.target;e++)this.calledT[e]>0&&this.standing(e)&&t++;return t}rally(t){let{mage:e}=this.ctx,n=[];for(let r=0;r<this.target;r++)this.mode[r]===Vn&&n.push([Math.hypot(this.x[r]-e.x,this.z[r]-e.z),r]);n.sort((r,o)=>r[0]-o[0]);let i=n.slice(0,t);for(let[,r]of i)this.calledT[r]=z.crowd.calledFor;return i.length}remember(){this.ox.set(this.x),this.oy.set(this.y),this.oz.set(this.z)}update(t){let{mage:e,director:n}=this.ctx;this.wanted=n.duel?z.crowd.duelRing:z.crowd.ring,this.reinforce(t),this.taunt(t),this.countSectors();for(let i=0;i<this.target;i++){let r=this.mode[i];if(r!==ts)if(this.t[i]+=t,this.speed[i]=0,this.calledT[i]=Math.max(0,this.calledT[i]-t),r===es)this.fly(i,t);else if(r===Br)this.t[i]>z.crowd.lieFor&&(this.y[i]-=t*.4),this.t[i]>z.crowd.lieFor+1.5&&this.set(i,ts);else if(r===Vn)this.wander(i,t);else if(r===hd)this.goIn(i,t);else if(r===ah){let o=Math.exp(-this.t[i]*6);this.x[i]+=this.vx[i]*o*t,this.z[i]+=this.vz[i]*o*t,this.t[i]>.7&&this.set(i,Vn)}else this.swing(i,t)}this.separate(e)}sectorOf(t){let{mage:e}=this.ctx,n=Math.atan2(this.x[t]-e.x,this.z[t]-e.z)/xn+1;return Math.floor(n*di)%di}countSectors(){this.sectors.fill(0);let t=0;for(let e=0;e<this.target;e++)this.mode[e]===Vn&&(this.sectors[this.sectorOf(e)]++,t++);for(let e=0;e<di;e++){let n=0;for(let i=1;i<di/2-1;i++)n+=this.sectors[(e+i)%di]-this.sectors[(e-i+di)%di];this.drift[e]=t?At(n/t*z.crowd.spread,-1,1):0}}wander(t,e){let{mage:n,loop:i,elites:r,director:o}=this.ctx,{crowd:a}=z,c=n.x-this.x[t],l=n.z-this.z[t],u=Math.hypot(c,l)||1,f=this.calledT[t]>0,d=this.seed[t],[h,g]=this.wanted;f?[h,g]=a.calledRing:o.duel&&d*37%1<a.strays&&([h,g]=a.strayRing);let v=h+(g-h)*Math.sqrt(d),m=u-v,p=At(m*.8,-1,1),y=this.drift[this.sectorOf(t)],b=Math.sin(i.time*.35+d*40)*.45*(1-Math.abs(y))+y,x=m>3||f||Math.abs(y)>.6?a.run:a.walk,P=c/u,T=l/u,E=0,R=0;(Math.abs(m)>=.5||Math.abs(b)>=.25)&&(E=(P*p+T*b)*x,R=(T*p-P*b)*x);for(let C of r){let F=this.x[t]-C.x,O=this.z[t]-C.z,G=Math.hypot(F,O)||1;!C.alive||G>a.eliteRoom||(E+=F/G*a.walk,R+=O/G*a.walk)}let S=Math.hypot(this.x[t],this.z[t]),M=(E*this.x[t]+R*this.z[t])/(S||1);S>z.arena.radius-a.radius&&M>0&&(E-=this.x[t]/S*M,R-=this.z[t]/S*M),(E||R)&&this.walkBy(t,E,R,e),this.face(t,Math.atan2(c,l),e)}taunt(t){let{rng:e,events:n,mage:i}=this.ctx;if(this.tauntT-=t,this.tauntT>0||!i.alive)return;let[r,o]=z.crowd.tauntEvery;this.tauntT=r+(o-r)*e();let a=Math.floor(e()*this.target);a<this.target&&this.mode[a]===Vn&&n.emit("taunt",{actor:this.body(a)})}goIn(t,e){let{mage:n,director:i}=this.ctx,r=n.x-this.x[t],o=n.z-this.z[t],a=Math.hypot(r,o)||1;if(this.face(t,Math.atan2(r,o),e),!n.alive||this.t[t]>z.crowd.giveUp)return i.release(t),this.set(t,Vn);if(a>z.crowd.attackFrom)return this.walkBy(t,r/a*z.crowd.run,o/a*z.crowd.run,e);this.set(t,Aa),this.told[t]=0,this.done[t].clear();let c=z.moves.soldierSlash;this.ctx.events.emit("telegraph",{actor:this.body(t),move:c,tell:c.tell,time:c.windup,shape:c.shape})}swing(t,e){let{mage:n,events:i,hits:r,director:o}=this.ctx,a=z.moves.soldierSlash;this.told[t]+=e;let c=this.t[t];this.mode[t]===Aa&&(a.windup-c>z.crowd.aimLock&&this.face(t,Math.atan2(n.x-this.x[t],n.z-this.z[t]),e),c>=a.windup-1e-6&&(this.set(t,Ra),i.emit("swing",{actor:this.body(t),move:a}))),this.mode[t]===Ra?(r.strike(this.body(t),a,this.done[t],this.told[t]),this.mode[t]===Ra&&this.t[t]>=a.active-1e-6&&this.set(t,oh)):this.mode[t]===oh&&c>=a.recovery&&(o.release(t),this.calledT[t]=0,this.set(t,Vn))}walkBy(t,e,n,i){this.x[t]+=e*i,this.z[t]+=n*i,this.speed[t]=Math.hypot(e,n),this.walkPhase[t]+=this.speed[t]*i*2.5}face(t,e,n){this.yaw[t]+=ce(this.yaw[t],e)*Math.min(1,z.crowd.turn*n)}fly(t,e){this.vy[t]-=z.crowd.gravity*e,this.x[t]+=this.vx[t]*e,this.y[t]+=this.vy[t]*e,this.z[t]+=this.vz[t]*e,this.tumble[t]+=this.spin[t]*e,this.walkPhase[t]+=e*7,this.thrown[t]&&this.hitElite(t);let n=this.ctx.ground(this.x[t],this.z[t]);if(!(this.y[t]>n||this.vy[t]>0)){if(this.y[t]=n,this.vy[t]<-9){this.vy[t]*=-.25,this.vx[t]*=.5,this.vz[t]*=.5;return}this.tumble[t]=Math.sin(this.tumble[t])>=0?1.52:-1.52,this.set(t,Br)}}hitElite(t){let e=Math.hypot(this.vx[t],this.vz[t]);if(!(e<z.crowd.bumpSpeed))for(let n of this.ctx.elites){let i=n.x-this.x[t],r=n.z-this.z[t],o=Math.hypot(i,r)||1,a=this.vx[t]*i+this.vz[t]*r>0;if(!(!n.alive||!a||o>n.radius+z.crowd.radius||this.y[t]>n.y+n.height)){this.thrown[t]=0,n.bump({x:this.x[t],y:this.y[t]+.9,z:this.z[t],dirX:this.vx[t]/e,dirZ:this.vz[t]/e}),this.vx[t]*=-.3,this.vz[t]*=-.3;return}}}separate(t){let e=z.crowd.radius*2,n=[t,...this.ctx.elites].filter(i=>i.alive);for(let i=0;i<this.target;i++)if(this.standing(i)){for(let r=i+1;r<this.target;r++){if(!this.standing(r))continue;let o=this.x[r]-this.x[i],a=this.z[r]-this.z[i],c=o*o+a*a;if(c>=e*e||c===0)continue;let l=Math.sqrt(c),u=(e-l)/l*.25;this.x[i]-=o*u,this.z[i]-=a*u,this.x[r]+=o*u,this.z[r]+=a*u}for(let r of n){let o=this.x[i]-r.x,a=this.z[i]-r.z,c=r.radius+z.crowd.radius,l=Math.hypot(o,a);l>=c||l===0||(this.x[i]=r.x+o/l*c,this.z[i]=r.z+a/l*c)}this.y[i]=this.ctx.ground(this.x[i],this.z[i])}}reinforce(t){if(this.reinforceT-=t,!(this.reinforceT>0)){this.reinforceT=z.crowd.reinforceEvery;for(let e=0;e<this.target;e++){if(this.mode[e]!==ts)continue;let n=this.unseenPlace();n&&this.spawn(e,...n);return}}}unseenPlace(){let{camera:t,mage:e,rng:n}=this.ctx;for(let i=0;i<6;i++){let r=t.yaw+Math.PI+(n()-.5)*2.4,o=Math.sin(r)*z.arena.spawnRadius,a=Math.cos(r)*z.arena.spawnRadius;if((o-e.x)*Math.sin(t.yaw)+(a-e.z)*Math.cos(t.yaw)<0)return[o,a]}return null}receiveShape(t,e,n,i,r){let o=0;for(let a=0;a<this.target;a++){let c=this.mode[a]===es&&this.y[a]<3;!this.standing(a)&&!c||n.has(a)||t.kind==="soldier"&&t.index===a||Or(e.shape,r.x,r.z,r.yaw,this.x[a],this.z[a],z.crowd.radius)&&(n.add(a),o++,this.receive(a,this.ctx.hits.describe(t,this.body(a),e,i,r)))}return o}receive(t,e){let{events:n,mage:i,rng:r,director:o}=this.ctx,a=this.mode[t]===es,c=e.source===i;o.release(t);let l=.75+r()*.5;this.vx[t]=e.dirX*e.move.push*l+(r()-.5)*2,this.vz[t]=e.dirZ*e.move.push*l+(r()-.5)*2,this.vy[t]=e.move.lift*(.75+r()*.5),this.spin[t]=(3+r()*6)*(r()<.5?-1:1),this.yaw[t]=Math.atan2(-e.dirX,-e.dirZ)+(r()-.5),this.set(t,es),this.calledT[t]=0,this.thrown[t]=c?1:0,c&&!a&&(this.killed++,i.gainStorm(z.mage.storm.perHit)),n.emit("hit",{...e,soldier:!0,killed:!a}),a||n.emit("kill",{actor:e.target,source:e.source})}parried(t){let{mage:e}=this.ctx;this.ctx.director.release(t);let n=Math.hypot(this.x[t]-e.x,this.z[t]-e.z)||1;this.vx[t]=(this.x[t]-e.x)/n*9,this.vz[t]=(this.z[t]-e.z)/n*9,this.set(t,ah)}draw(t,e){let{c:n}=this.army;n.begin(this.ctx.engine.camera);for(let i=0;i<this.target;i++){let r=this.mode[i];if(r===ts)continue;let o=this.pose(i,r,e);n.add(Vt(this.ox[i],this.x[i],t),Vt(this.oy[i],this.y[i],t)+(r===Br?.04:0),Vt(this.oz[i],this.z[i],t),this.yaw[i],o.phase,o.state,r===es||r===Br?this.tumble[i]:0,this.seed[i],this.weapon[i],.25,0,.98+.14*this.seed[i])}n.end()}pose(t,e,n){if(e===es)return{state:rt.FLY,phase:this.walkPhase[t]};if(e===Br)return{state:rt.DEAD,phase:0};if(e===ah)return{state:rt.STAG,phase:0};if(e>=Aa&&e<=oh){let i=z.moves.soldierSlash,r=this.t[t],o=.62+.38*At(r/i.recovery);return e===Aa&&(o=.45*At(r/(i.windup*.8))),e===Ra&&(o=.45+.17*At(r/i.active)),{state:rt.FIGHT,phase:o*.999/.159}}return this.speed[t]>2.5?{state:rt.RUN,phase:this.walkPhase[t]}:this.speed[t]>.15?{state:rt.MARCH,phase:this.walkPhase[t]}:(this.walkPhase[t]+=n*2.6,{state:rt.IDLE,phase:this.walkPhase[t]})}};var Ia=class{constructor(t){this.ctx=t,this.turns=new Set,this.wait=z.director.firstWait}get duel(){let{mage:t,elites:e}=this.ctx;return e.some(n=>n.alive&&(t.locked===n||t.distanceTo(n)<z.director.duelDistance))}get rally(){return this.ctx.crowd.called>0}get limit(){let{attackers:t,duelAttackers:e,rallyAttackers:n}=z.director;return this.rally?n:this.duel?e:t}release(t){this.turns.delete(t)}update(t){let{mage:e,crowd:n,rng:i}=this.ctx;if(this.wait-=t,this.wait>0||!e.alive||this.turns.size>=this.limit)return;let[r,o]=this.rally?z.director.rallyGap:z.director.gap;this.wait=r+(o-r)*i();let a=n.nextAttacker(this.turns);a<0||(this.turns.add(a),n.sendIn(a))}};var ch={fadeTo:{value:new I},fadeWidth:{value:.9}},ud=new WeakSet,Ay=`uniform vec3 fadeTo;uniform float fadeWidth;
`,Ry=`{
  vec3 fp = cameraPosition + transpose(mat3(viewMatrix)) * (-vViewPosition);
  vec3 line = fadeTo - cameraPosition;
  float along = dot(fp - cameraPosition, line) / dot(line, line);
  float off = length(fp - cameraPosition - line * clamp(along, 0., 1.));
  float solid = max(smoothstep(fadeWidth * .55, fadeWidth, off), smoothstep(.84, .92, along));
  solid = min(solid, smoothstep(.7, 1.8, length(vViewPosition)));
  float grain = fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(.06711056, .00583715))));
  if (solid < .98 && grain > .12 + .88 * solid) discard;
}
`;function lh(s){s.traverse(t=>{for(let e of[t.material].flat()){if(!e?.isMeshStandardMaterial||ud.has(e))continue;ud.add(e);let n=e.onBeforeCompile,i=e.customProgramCacheKey();e.onBeforeCompile=function(o,a){n.call(this,o,a),Object.assign(o.uniforms,ch),o.fragmentShader=Ay+o.fragmentShader.replace("#include <map_fragment>",`${Ry}#include <map_fragment>`)},e.customProgramCacheKey=()=>`${i}+fade`,e.needsUpdate=!0}})}function fd(s,t,e,n){ch.fadeTo.value.set(s,t,e),ch.fadeWidth.value=n}var hh=matchMedia("(prefers-reduced-motion: reduce)").matches?.3:1,Pa=class{constructor(t){this.ctx=t,this.focus=new I,this.point=new I,this.push=new I,this.reset(Math.PI)}reset(t){this.yaw=t,this.pitch=z.camera.pitch,this.shake=0,this.zoom=0,this.back=0,this.lift=0,this.leanX=this.leanZ=0,this.push.set(0,0,0),this.fresh=!0}kick(t,e=0,n=0){let i=t*z.camera.shake*hh;this.shake=Math.min(1,this.shake+i*(e||n?.6:1)),this.push.x+=e*i*z.feel.push,this.push.z+=n*i*z.feel.push,this.push.clampLength(0,.7)}zoomIn(){this.zoom=z.feel.zoom*hh}step(){let{mage:t}=this.ctx;t.locked&&t.distanceTo(t.locked)>z.camera.lockRange*1.25&&t.lockOn(null)}update(t,e){let{input:n,mage:i,engine:r}=this.ctx,o=z.camera,a=n.takeLook();this.yaw+=a.x,this.pitch=At(this.pitch+a.y,o.minPitch,o.maxPitch);let c=Vt(i.old.x,i.x,t),l=Vt(i.old.y,i.y,t)+o.height,u=Vt(i.old.z,i.z,t),f=innerWidth>innerHeight?o.side:0,d=0,h=0,g=0,v=0;if(i.locked){let E=i.locked,R=Vt(E.old.x,E.x,t)-c,S=Vt(E.old.z,E.z,t)-u,M=Math.hypot(R,S)||1,C=Math.min(3,M*o.lockLean)/M;g=R*C,v=S*C,d=At((M-3)*o.lockBack,0,Math.max(0,o.lockFar-o.distance));let F=At((5-M)/3);h=F*o.lockLift;let O=ce(this.yaw,Math.atan2(R,S)+o.lockSide+F*o.lockNear),G=Math.sign(O)*Math.max(0,Math.abs(O)-o.lockLoose);this.yaw+=G*(1-Math.exp(-o.lockTurn*e))}let m=this.fresh?1:1-Math.exp(-o.follow*e);this.fresh=!1,this.back=Xe(this.back,d,4,e),this.lift=Xe(this.lift,h,4,e);let p=At(this.pitch-this.lift,o.minPitch,o.maxPitch);this.leanX=Xe(this.leanX,g,5,e),this.leanZ=Xe(this.leanZ,v,5,e),this.focus.x+=(c-this.focus.x)*m,this.focus.y+=(l-this.focus.y)*m,this.focus.z+=(u-this.focus.z)*m;let y=r.camera,b=(o.distance+this.back)*(1-this.zoom),x=Math.cos(p)*b,P=this.focus.x+this.leanX+this.push.x,T=this.focus.z+this.leanZ+this.push.z;if(y.position.set(P-Math.sin(this.yaw)*x-Math.cos(this.yaw)*f,this.focus.y-Math.sin(p)*b,T-Math.cos(this.yaw)*x+Math.sin(this.yaw)*f),y.position.y=Math.max(y.position.y,this.ctx.ground(y.position.x,y.position.z)+.35),y.lookAt(P-Math.cos(this.yaw)*f,this.focus.y,T+Math.sin(this.yaw)*f),y.fov!==o.fov&&(y.fov=o.fov,y.updateProjectionMatrix()),i.finishing?this.zoom=Xe(this.zoom,o.finishZoom*hh,8,e):this.zoom=Xe(this.zoom,0,6,e),this.push.multiplyScalar(Math.exp(-11*e)),this.shake=Xe(this.shake,0,7,e),this.shake>.002){let E=performance.now()*.001,R=this.shake*.3;y.position.x+=Math.sin(E*61)*R,y.position.y+=Math.sin(E*73+1)*R,y.rotateZ(Math.sin(E*57+2)*R*.08)}y.updateMatrixWorld(),fd(c,l-o.height+1.1,u,o.fade)}pickTarget(t){let{elites:e,mage:n,engine:i}=this.ctx,r=null,o=1/0;for(let a of e){if(!a.alive||n.distanceTo(a)>z.camera.lockRange)continue;let c=Math.abs(ce(this.yaw,n.yawTo(a)));if(t){if(this.point.set(a.x,a.y+a.height*.55,a.z).project(i.camera),this.point.z>1)continue;let l=(this.point.x*.5+.5)*innerWidth,u=(.5-this.point.y*.5)*innerHeight;if(c=Math.hypot(l-t.x,u-t.y),c>Math.max(70,innerHeight*.16))continue}c<o&&(o=c,r=a)}return r}};var dd=2,La=3,Js=5,zr=[.9,2,5.2],Hr=[5,3.2,1.6],Cy=new Set(["sweepLeft","whirl","spin"]),uh={white:[5,5,5],red:[6,.4,.2],mark:[2.6,.42,.06]},Iy=`varying vec2 p;
void main() {
  p = position.xz;
  vec4 q = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  q.z -= .003 * q.w;
  gl_Position = q;
}`,Py=`varying vec2 p;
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
}`,Da=class{constructor(t){this.ctx=t,this.pool=[],this.at=new I,this.colour=new I,this.tells=[],this.blow={step:-1,count:0,kick:0};let{events:e}=t,n=i=>r=>{t.particles.back=.035,i(r),t.particles.back=0};e.on("hit",n(i=>this.hit(i))),e.on("swing",i=>this.swing(i)),e.on("telegraph",i=>this.telegraph(i)),e.on("parry",n(i=>this.special("parry",i.x,i.y,i.z,Hr))),e.on("block",n(i=>this.block(i))),e.on("dodge",i=>i.perfect&&this.sound("cast","dash")),e.on("guardBreak",n(({actor:i})=>this.special("guardBreak",i.x,i.y+1.4,i.z,Hr))),e.on("finish",n(i=>this.special("guardBreak",i.x,i.y,i.z,zr))),e.on("blink",i=>this.blink(i)),e.on("cast",i=>this.cast(i)),e.on("kill",({actor:i})=>i.kind!=="soldier"&&this.sound("boom",{x:i.x,y:1,z:i.z},.7)),e.on("rally",({actor:i})=>this.shout(i,150,95)),e.on("change",({actor:i})=>this.change(i)),e.on("bump",i=>this.bump(i)),e.on("restart",()=>this.clear())}hit(t){let{strength:e}=t,{feel:n}=z,i=t.target.kind==="mage",r=i?"hurt":e;if(this.sparks(t,i?Hr:zr,e==="light"?7:12),i){this.ctx.loop.pause(n.pause.hurt),this.ctx.camera.kick(n.kick.hurt,t.dirX,t.dirZ),this.ctx.engine.grade.hurt=1,this.ctx.bodies.get(t.target)?.flash([.9,.06,.03],n.flash),this.sound("hurt"),this.vibrate("hurt");return}if(t.source.kind!=="mage")return;let{blow:o}=this;o.step!==this.ctx.loop.steps&&Object.assign(o,{step:this.ctx.loop.steps,count:0,kick:0}),o.count++,this.ctx.loop.pause(n.pause[r]+Math.min(n.pauseMore,(o.count-1)*n.pauseEach));let a=n.kick[r]*(t.soldier?n.soldierKick:1);if(a>o.kick&&this.ctx.camera.kick(a-o.kick,t.dirX,t.dirZ),o.kick=Math.max(o.kick,a),o.count===1){let c=e!=="light";this.sound("hit",c?.8:.5),this.tone(c?150:230,c?48:90,c?.2:.11,c?.55:.32,null,z.feel.pitch)}t.soldier?o.count<=12&&this.ctx.particles.emit(Js,t.x-t.dirX*.3,t.y+.15,t.z-t.dirZ*.3,0,0,0,n.flash+.035,e==="light"?.75:1.05,.3,1.5,2.3,4.6,1):this.ctx.bodies.get(t.target)?.flash(t.guarded?[.12,.16,.26]:[.5,.6,.9],n.flash)}bump(t){this.sparks(t,Hr,9),this.ctx.camera.kick(z.feel.kick.light,t.dirX,t.dirZ),this.tone(120,45,.18,.6,t,z.feel.pitch)}shout(t,e,n){let i={x:t.x,y:t.y+.07,z:t.z,yaw:0};this.shape({type:"circle",radius:6},i,[2.2,1,.35],.5),this.tone(e,n,.6,.6,i)}change(t){this.shout(t,95,60),this.ctx.camera.kick(z.feel.kick.big),this.at.set(t.x,t.y+1.2,t.z),this.ctx.particles.burst(La,this.at,40,11,.8,.03,.01,Hr,{up:4,drag:1})}swing({actor:t,move:e}){if(t.kind==="soldier"||!e.shape)return;let n=t.kind==="mage",i={x:t.x,y:t.y+(e.shape.type==="circle"?.06:.95),z:t.z,yaw:t.yaw};this.shape(e.shape,i,n?[.5,1.2,3.2]:[3,1.1,.4],e.active+.14,{sweep:Cy.has(e.clip)?-1:1}),this.sound("swing",e.strength==="light"?0:2),e.strength==="big"&&(this.at.set(t.x,t.y+.2,t.z),this.ctx.particles.burst(dd,this.at,14,8,1.4,.8,3,[.12,.1,.08],{flat:.15,drag:1.8}),this.ctx.camera.kick(.15))}telegraph({actor:t,move:e,tell:n,time:i,shape:r,at:o}){let a=uh[n];if(n==="mark"){let l=o||t,u={x:l.x,y:t.y+.05,z:l.z,yaw:l.yaw};this.shape(r,u,a,i,{grow:!0,follow:t,fixed:!!o}),this.tone(150,70,i,.5,u);return}let c=t.kind==="soldier";if(this.at.set(t.x+Math.sin(t.yaw)*.4,t.y+(c?2:2.5),t.z+Math.cos(t.yaw)*.4),c){this.glint(this.at,.34,a),this.tone(1500,1300,.09,.05,this.at);return}this.tells.push({actor:t,move:e,tell:n,time:i,t:0,next:0}),n==="red"?this.tone(110,60,Math.max(.4,i),.6,this.at):this.tone(2100,1700,.25,.16,this.at)}glint(t,e,n){this.ctx.particles.emit(Js,t.x,t.y,t.z,0,.3,0,.34,e,.05,...n,1)}showTells(t){this.tells=this.tells.filter(e=>e.t<e.time&&e.actor.move===e.move);for(let e of this.tells){if(e.t+=t,e.t<e.next)continue;e.next=e.t+.06;let{actor:n}=e,i=this.ctx.bodies.get(n);if(e.tell==="red"){let r=.45+.55*(e.t/e.time);i?.flash([1.7*r,.03*r,.01*r],.14);let o=Math.random()*6.28;this.at.set(n.x+Math.sin(o)*.6,n.y+.4+Math.random()*1.7,n.z+Math.cos(o)*.6),this.ctx.particles.emit(Js,this.at.x,this.at.y,this.at.z,0,1.2,0,.4,.9*r,.2,...uh.red,1)}else e.t<.22&&i&&(i.flash([.16,.16,.2],.12),this.glint(i.weaponTip(this.at),.75,uh.white))}}block(t){this.sparks(t,zr,8),this.ctx.camera.kick(.12),this.sound("ward",.4)}special(t,e,n,i,r){this.ctx.loop.pause(z.feel.pause[t]),this.ctx.camera.kick(z.feel.kick[t]),this.ctx.camera.zoomIn(),this.vibrate(t),this.at.set(e,n,i),this.ctx.particles.burst(La,this.at,34,13,.6,.03,.01,r,{up:3,drag:1}),this.shape({type:"circle",radius:2.6},{x:e,y:.08,z:i,yaw:0},r,.3),oa.burst(this.at,this.colour.set(...r).multiplyScalar(1.6),14,.35),this.sound("hit",1.2),this.tone(t==="parry"?1500:520,t==="parry"?2400:160,.45,.3)}blink({fromX:t,fromZ:e,actor:n,dirX:i,dirZ:r}){let o=z.mage.blink.distance;for(let a=0;a<26;a++){let c=a/26*o;this.ctx.particles.emit(Js,t+i*c+(Math.random()-.5)*.5,n.y+.3+Math.random()*1.5,e+r*c+(Math.random()-.5)*.5,0,.6,0,.45,.24,.04,.7,1.7,4.5,1)}this.sound("cast","dash")}cast({points:t}){for(let e=1;e<t.length;e++){let n=t[e-1],i=t[e],r=Math.ceil(Math.hypot(i.x-n.x,i.z-n.z)*5);for(let o=0;o<=r;o++){let a=o/r,c=Math.sin(a*Math.PI)*.5;this.ctx.particles.emit(Js,n.x+(i.x-n.x)*a+(Math.random()-.5)*c,n.y+(i.y-n.y)*a+(Math.random()-.5)*c,n.z+(i.z-n.z)*a+(Math.random()-.5)*c,0,0,0,.22+Math.random()*.15,.22,.05,1.4,2.8,7,1)}}this.sound("cast","bolt")}sparks(t,e,n){for(let i=0;i<n;i++){let r=4+Math.random()*7;this.ctx.particles.emit(La,t.x,t.y,t.z,t.dirX*r+(Math.random()-.5)*5,Math.random()*4,t.dirZ*r+(Math.random()-.5)*5,.25+Math.random()*.25,.022,.006,...e,1)}}shape(t,e,n,i,{grow:r=!1,follow:o=null,fixed:a=!1,sweep:c=1}={}){let l=this.pool.find(f=>f.t>=f.time);if(!l){let f=new On(2,2).rotateX(-Math.PI/2),d={kind:{value:0},size:{value:1},width:{value:1},fill:{value:0},power:{value:1},sweep:{value:1},colour:{value:new I}},h=new Jt(f,new xe({uniforms:d,vertexShader:Iy,fragmentShader:Py,transparent:!0,depthWrite:!1,blending:Fn,side:Re}));h.frustumCulled=!1,h.renderOrder=15,this.ctx.engine.scene.add(h),l={mesh:h,uniforms:d},this.pool.push(l)}let u=t.radius||t.length||t.reach;Object.assign(l,{t:0,time:i,grow:r,follow:o,fixed:a,move:o?.move,ahead:t.ahead||0}),l.uniforms.kind.value={arc:0,circle:1,line:2}[t.type],l.uniforms.size.value=u,l.uniforms.width.value=t.angle||t.width||1,l.uniforms.sweep.value=c,l.uniforms.colour.value.set(...n),l.mesh.visible=!0,l.mesh.geometry.attributes.position.array.set([-u,0,-u,u,0,-u,-u,0,u,u,0,u]),l.mesh.geometry.attributes.position.needsUpdate=!0,this.put(l,e.x,e.y,e.z,e.yaw)}put(t,e,n,i,r){t.mesh.position.set(e+Math.sin(r)*t.ahead,n,i+Math.cos(r)*t.ahead),t.mesh.rotation.y=r}update(t,e){this.showTells(t);for(let i of this.pool){if(!i.mesh.visible)continue;if(i.t+=t,i.follow&&i.follow.move!==i.move&&(i.t=i.time),i.t>=i.time){i.mesh.visible=!1;continue}let r=i.t/i.time;i.follow&&!i.fixed&&this.put(i,i.follow.x,i.mesh.position.y,i.follow.z,i.follow.yaw),i.uniforms.fill.value=i.grow?r:0,i.uniforms.power.value=i.grow?.35+.65*r:(1-r)**1.5}let{grade:n}=this.ctx.engine;n.hurt=Math.max(0,n.hurt-e*2.5)}clear(){this.tells=[],this.blow.step=-1;for(let t of this.pool)t.t=t.time,t.mesh.visible=!1;this.ctx.engine.grade.hurt=0}warmUp(){let t={x:0,y:1,z:6,yaw:0};for(let e of["arc","line","circle"])this.shape({type:e,reach:2,length:2,radius:2,angle:2,width:1},t,zr,.1);this.at.set(0,1,6);for(let e of[dd,La,Js])this.ctx.particles.burst(e,this.at,2,1,.2,.1,.1,zr)}sound(t,...e){this.ctx.audio?.[t](...e)}tone(t,e,n,i,r=null,o=.04){let{audio:a}=this.ctx;if(!a?.on)return;let{o:c,t:l}=a.at(r&&{x:r.x,y:r.y||1,z:r.z}),u=1+(Math.random()*2-1)*o;a.tone(c,l,n,i,t*u,e*u,"triangle",.01)}vibrate(t){this.ctx.input.touch&&navigator.vibrate?.(z.feel.vibrate[t])}};var js=s=>document.querySelector(s),fh=4,Ly=3,Dy=5,Ua=class{constructor(t){this.ctx=t,this.shown=new Map,this.trails=new Map,this.sayT=0,this.warnings=[],this.point=new I,this.arrows=Array.from({length:fh},()=>js("#edge").appendChild(document.createElement("i")));for(let n of ba){let i=js(`#buttons [data-act=${n.slot}]`);i.hidden=!1,i.querySelector("span").textContent=n.name}let{events:e}=t;e.on("parry",()=>this.say("Parry")),e.on("dodge",n=>n.perfect&&this.say("Perfect blink")),e.on("guardBreak",()=>this.say("Guard broken: strike now")),e.on("telegraph",n=>this.warn(n)),e.on("kill",({actor:n,source:i})=>n.kind==="soldier"&&i?.kind==="mage"&&this.addStreak()),e.on("restart",()=>this.clear()),this.clear()}clear(){this.say("",0),this.warnings=[],this.trails.clear(),this.streak=0,this.streakT=0}say(t,e=1.1){this.sayT=e,this.put("#say","text",t),this.put("#say","class",e>0?"on":"")}addStreak(){this.streak++,this.streakT=Ly}put(t,e,n){let i=t+e;if(this.shown.get(i)===n)return;this.shown.set(i,n);let r=js(t);e==="text"?r.textContent=n:e==="class"?r.className=n:e==="hidden"?r.hidden=n:r.style.transform=n}bar(t,e){this.put(t,"width",`scaleX(${At(e).toFixed(3)})`)}lossBar(t,e,n){let i=this.trails.get(t)||{at:e,last:e,wait:0};this.trails.set(t,i),e<i.last&&(i.wait=.45),i.last=e,i.wait-=n,i.at<e?i.at=e:i.wait<=0&&(i.at=Math.max(e,i.at-n*.6)),this.bar(`${t} i`,e),this.bar(`${t} b`,i.at)}update(t){let{mage:e,elites:n,crowd:i}=this.ctx;this.lossBar("#health",e.health/e.healthMax,t),this.put("#health","class",e.health<e.healthMax*.3?"bar low":"bar"),this.bar("#storm i",e.storm/z.mage.storm.max),this.put("#kills b","text",String(i.killed)),this.showBlinks(e),this.showStreak(t),this.showElite(e,n,t),this.showMark(e),this.showFinish(e),this.showWarnings(e);for(let r of ba){let{cost:o,cooldown:a}=z.spells[r.id],c=(e.cooldowns[r.id]||0)/a,l=`#buttons [data-act=${r.slot}]`;this.put(`${l} u`,"height",`scaleY(${c.toFixed(2)})`),this.put(l,"class",e.storm<o?"low":"")}this.sayT>0&&(this.sayT-=t,this.sayT<=0&&this.put("#say","class",""))}showBlinks(t){let{count:e}=z.mage.blink,n=js("#blinks");for(;n.childElementCount<e;)n.appendChild(document.createElement("i"));for(;n.childElementCount>e;)n.lastChild.remove();for(let i=0;i<e;i++)n.children[i].classList.toggle("full",i<t.blinks)}showStreak(t){this.streakT-=t*this.ctx.loop.speed,this.streakT<=0&&(this.streak=0);let e=this.streak>=Dy;this.put("#streak","class",e?"on":""),e&&this.put("#streak","text",`${this.streak} in a row`)}showElite(t,e,n){let i=t.locked||e[0];if(this.put("#elite","hidden",!i),!i)return;let r=i.state==="stunned";this.put("#elite span","text",i.name),this.lossBar("#elite .life",i.health/i.healthMax,n),this.bar("#elite .guard i",r?1-i.stateT/i.stats.stunFor:i.guard/i.guardMax),this.put("#elite","class",`${r?"stunned":""} ${t.locked===i?"locked":""}`)}spot(t,e,n){this.point.set(t,e,n).project(this.ctx.engine.camera);let{x:i,y:r,z:o}=this.point;return{x:(i*.5+.5)*innerWidth,y:(.5-r*.5)*innerHeight,seen:o<1&&Math.abs(i)<.97&&Math.abs(r)<1}}showMark(t){let e=t.locked,{alpha:n}=this.ctx.loop,i=e&&this.spot(e.old.x+(e.x-e.old.x)*n,e.y+e.height*.62,e.old.z+(e.z-e.old.z)*n);this.put("#mark","class",i?.seen?"on":""),i?.seen&&this.put("#mark","place",`translate(${i.x.toFixed(1)}px, ${i.y.toFixed(1)}px)`)}showFinish(t){let e=t.finishTarget,n=e&&this.spot(e.x,e.y+e.height+.45,e.z),i=!!n?.seen;if(this.finishOn!==i){this.finishOn=i,js("#finish").classList.toggle("on",i);let r=js("#buttons [data-act=heavy]");r.classList.toggle("ready",i),r.querySelector("span").textContent=i?"Finish":"Heavy",i&&this.say("",0)}i&&this.put("#finish","place",`translate(${n.x.toFixed(1)}px, ${n.y.toFixed(1)}px)`)}warn({actor:t,move:e,tell:n,time:i}){!n||t.kind==="mage"||this.warnings.push({actor:t,move:e,tell:n,until:this.ctx.loop.time+i+.1})}showWarnings(t){let{loop:e,camera:n}=this.ctx;this.warnings=this.warnings.filter(r=>e.time<r.until&&(r.actor.kind==="soldier"||r.actor.move===r.move));let i=0;for(let{actor:r,tell:o}of this.warnings){if(i===fh)break;if(this.spot(r.x,(r.y||0)+1.2,r.z).seen)continue;let a=ce(n.yaw,Math.atan2(r.x-t.x,r.z-t.z)),c=innerWidth*(.5-Math.sin(a)*.36),l=innerHeight*(.5-Math.cos(a)*.34),u=this.arrows[i++];u.className=`on ${o}`,u.style.transform=`translate(${c.toFixed(0)}px, ${l.toFixed(0)}px) rotate(${(-a).toFixed(2)}rad)`}for(;i<fh;i++)this.arrows[i].className&&(this.arrows[i].className="")}};var Gr={};$d(Gr,{changed:()=>ss,get:()=>Vr,has:()=>Fa,load:()=>tr,names:()=>Na,onChange:()=>is,range:()=>Ba,reset:()=>ka,set:()=>Ui,tidy:()=>pi,toCode:()=>Qs,usualOf:()=>Oa});var Uy=new Set(["arena"]);function pd(s,t=new Set){for(let e of Object.keys(s)){let n=s[e];typeof n!="object"||n===null||(t.has(n)&&(n=s[e]=structuredClone(n)),t.add(n),pd(n,t))}}pd(z);var Gn=new Map;(function s(t,e){for(let n of Object.keys(t)){if(!e&&Uy.has(n))continue;let i=e?`${e}.${n}`:n;typeof t[n]=="number"?Gn.set(i,t[n]):typeof t[n]=="object"&&t[n]&&s(t[n],i)}})(z,"");var md=new Set,Na=[...Gn.keys()],Fa=s=>Gn.has(s),Oa=s=>Gn.get(s),is=s=>md.add(s);function gd(s){let t=s.split("."),e=t.pop();return[t.reduce((n,i)=>n[i],z),e]}function Vr(s){let[t,e]=gd(s);return t[e]}function Ui(s,t){if(!Fa(s)||!Number.isFinite(t))return!1;let{min:e,max:n}=Ba(s),[i,r]=gd(s),o=Math.min(n,Math.max(e,t));if(i[r]===o)return!0;i[r]=o;for(let a of md)a(s,o);return!0}function ka(){for(let[s,t]of Gn)Ui(s,t)}function ss(){return Na.filter(s=>Vr(s)!==Gn.get(s)).map(s=>[s,Vr(s),Gn.get(s)])}var Qs=()=>ss().map(([s,t])=>`${s}~${t}`).join("~");function tr(s){ka();let t=(s||"").split("~"),e=[];for(let n=0;n+1<t.length;n+=2)(!t[n+1]||!Ui(t[n],+t[n+1]))&&e.push(t[n]);return e}var Ny={damage:[0,100,1],guard:[0,100,1],push:[0,30,.5],lift:[0,20,.5],lunge:[0,5,.1],ahead:[0,6,.1],thenChance:[0,1,.05],guardedDamage:[0,1,.05],slowTo:[.05,1,.05],start:[0,100,1]},Fy=new Set(["count","attackers","duelAttackers","targets"]),Oy=/^(feel|camera)\./;function Ba(s){let t=ky(s),e=i=>Math.abs((Gn.get(s)-t.min)/i%1)<1e-6||Math.abs((Gn.get(s)-t.min)/i%1)>1-1e-6,n=[1,.5,.1,.05,.01].map(i=>pi(t.step*i)).find(e);return{...t,step:n||t.step}}function ky(s){let t=Gn.get(s),e=s.split(".").pop();if(Fy.has(e))return{min:1,max:Math.max(6,t*3),step:1};if(s.includes(".cancels."))return{min:0,max:1,step:.01};let n=Ny[e];if(n&&t<=n[1])return{min:n[0],max:n[1],step:n[2]};if(t===0)return{min:0,max:1,step:.01};let i=Math.abs(t),r=Math.min(1,10**(Math.floor(Math.log10(i))-1)),o=pi(Math.ceil(i*3/r)*r);return t<0?{min:-o,max:o,step:r}:{min:Oy.test(s)?0:pi(r),max:o,step:pi(r)}}var pi=s=>+s.toFixed(6);var By=[{id:"soldiers",label:"Soldiers",values:[[0,"0"],[60,"60"],[200,"200"]]},{id:"elite",label:"Captain",values:[[1,"In"],[0,"Out"]]},{id:"god",label:"Cannot be hurt",values:[[0,"Off"],[1,"On"]]},{id:"speed",label:"Speed",values:[[1,"100 %"],[.5,"50 %"],[.25,"25 %"]]},{id:"bot",label:"Who plays",values:[[0,"You"],[1,"Weak bot"],[2,"Strong bot"]]},{id:"areas",label:"Hit areas",values:[[0,"Off"],[1,"On"]]}],zy=["mage.blink.distance","mage.blink.time","mage.blink.recharge","mage.ward.parry","mage.run","mage.remember","moves.light1.windup","moves.light1.recovery","feel.pause.light","feel.pause.heavy","feel.pause.parry","feel.kick.heavy","captain.health","captain.guardedDamage","captain.stunFor","captain.rest.0","captain.rest.1","director.attackers","camera.distance","camera.fov"],vd={first:"Most useful",mage:"Mage",moves:"Attacks",captain:"Captain",crowd:"Soldiers",director:"Attack turns",spells:"Spells",camera:"Camera",feel:"Hit feel"},xd={windup:"wind-up",active:"hit time",kick:"camera kick",pause:"hit pause",fov:"view angle",cancels:"can be broken by",accel:"speed-up",near:"nearest",far:"furthest",aimLock:"aim stops before hit",remember:"remembered press",count:"in a row",parry:"parry",stunFor:"stun time",lunge:"step forward",use:"",kill:""};function er(s,t){let e=s.split(".").slice(t).map(n=>xd[n]!==void 0?xd[n]:/^\d+$/.test(n)?String(+n+1):n.replace(/([a-z])([A-Z0-9])/g,"$1 $2").toLowerCase());return e.length>1?`${e.slice(0,-1).join(" ")}: ${e.at(-1)}`:e[0]}function In(s,t,e){let n=document.createElement(s);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n}var za=class{constructor(t,e,n){this.root=t,this.options=e,this.rows=new Map;for(let i of By){let r=In("div","choice");r.append(In("span","",i.label));for(let[o,a]of i.values){let c=In("button","pick",a);c.dataset.set=`${i.id}=${o}`,c.onclick=()=>{this.options[i.id]=o,n(i.id,o),this.show()},r.append(c)}t.append(r)}is(i=>this.refresh(i)),this.show()}show(){for(let t of document.querySelectorAll("[data-set]")){let[e,n]=t.dataset.set.split("=");t.setAttribute("aria-pressed",String(this.options[e]===+n))}}build(t,e){this.panel=t,this.on=e;let n=r=>t.querySelector(r);this.list=n("#sliders"),this.count=n("#changes");let i=n("#tabs");for(let[r,o]of Object.entries(vd)){let a=In("option","",o);a.value=r,i.append(a)}i.onchange=()=>this.section(i.value),n("#close").onclick=e.close,n("#run").onclick=e.run,n("#step").onclick=e.step,n("#usual").onclick=()=>ka(),n("#copy").onclick=()=>this.copy();for(let r of["mousedown","mousemove","pointerdown","pointermove","touchstart","touchmove","keydown","dblclick"])t.addEventListener(r,o=>{r==="keydown"&&(o.code==="Escape"||o.code==="KeyT")||o.stopPropagation()});this.section("first"),this.refresh()}section(t){if(this.rows.clear(),this.list.replaceChildren(),this.list.scrollTop=0,t==="first"){for(let n of zy)Fa(n)&&this.list.append(this.row(n,`${vd[n.split(".")[0]]}, ${er(n,1)}`));return}let e=Na.filter(n=>n.startsWith(`${t}.`));if(t!=="moves"&&t!=="spells"){for(let n of e)this.list.append(this.row(n,this.title(n)));return}for(let n of Object.keys(z[t])){let i=In("details");i.append(In("summary","",er(n,0))),i.ontoggle=()=>{if(!(!i.open||i.childElementCount>1))for(let r of e)r.startsWith(`${t}.${n}.`)&&i.append(this.row(r,er(r,2)))},this.list.append(i)}}title(t){let[e,n,i]=t.split("."),r=n==="pattern"&&z[e].pattern[i].use;return r?`${er(r,0)}: ${er(t,3)}`:er(t,1)}row(t,e){let{min:n,max:i,step:r}=Ba(t),o=In("div","slider"),a=In("label","",e),c=In("input");Object.assign(c,{type:"range",min:n,max:i,step:r,id:`n-${t}`}),c.dataset.number=t,a.htmlFor=c.id;let l=In("button","value");l.title="Put this number back",c.oninput=()=>Ui(t,+c.value),l.onclick=()=>Ui(t,Oa(t)),o.append(a,l,c);let u=()=>{let f=Vr(t);c.value=f,l.textContent=String(pi(f)),o.classList.toggle("changed",f!==Oa(t))};return u(),this.rows.set(t,[...this.rows.get(t)||[],u]),o}refresh(t){if(!this.panel)return;for(let[n,i]of this.rows)if(!t||n===t)for(let r of i)r();let e=ss().length;this.count.textContent=e?`${e} changed`:"All as usual"}async copy(){let t=ss().map(([n,i,r])=>`${n} = ${pi(i)} (was ${pi(r)})`),e=[this.on.link(),...t].join(`
`);try{await navigator.clipboard.writeText(e),this.on.say("Copied. Paste it into a message.")}catch{let n=In("textarea");n.value=e,this.panel.append(n),n.select();let i=document.execCommand("copy");n.remove(),this.on.say(i?"Copied. Paste it into a message.":"Copy the address of this page: it holds your numbers.")}}};var Hy={weak:{defends:!1,strikeEvery:.42,heavyChance:.1,spells:!1},strong:{defends:!0,notice:.22,misses:.07,strikeEvery:.2,spells:!0}},yd=["light","light","light","heavy"],Ha=class{constructor(t){this.ctx=t,this.skill=null,t.events.on("telegraph",e=>this.see(e)),t.events.on("restart",()=>this.reset()),this.reset()}use(t){let{input:e}=this.ctx;this.skill=Hy[t]||null,e.clear(),this.reset(),this.skill?Object.defineProperty(e,"move",{configurable:!0,get:()=>this.stick}):delete e.move}reset(){this.rng=ji(11),this.threats=[],this.stick={x:0,y:0,run:!1},this.strikeT=0,this.combo=0,this.warding=0}see({actor:t,move:e,tell:n,time:i,shape:r,at:o}){if(!this.skill?.defends||!r)return;let a=this.ctx.loop.time;this.threats.push({actor:t,move:e,tell:n,shape:r,at:o||t,from:a+this.skill.notice,hitAt:a+i,missed:this.rng()<this.skill.misses})}step(t){if(!this.skill)return;let{mage:e,input:n}=this.ctx,i=this.chooseTarget();this.stick={x:0,y:0,run:!1},!(!e.alive||!i||(i.kind==="elite"&&!e.locked&&this.tap("lock"),i.kind!=="elite"&&(n.lookX=At(ce(this.ctx.camera.yaw,e.yawTo(i)),-.04,.04)),this.skill.defends&&this.defend()))&&(this.approach(i),this.strike(i,t))}tap(t){this.ctx.input.press(t),this.ctx.input.release(t)}chooseTarget(){let{elites:t,crowd:e,mage:n}=this.ctx,i=t.find(o=>o.alive);if(i)return i;let r=null;return e.eachNear(n.x,n.z,60,o=>{(!r||n.distanceTo(o)<n.distanceTo(r))&&(r=o)}),r}push(t,e,n=!1){let{yaw:i}=this.ctx.camera,r=Math.hypot(t,e)||1,o=Math.sin(i),a=Math.cos(i);this.stick={x:(o*e-a*t)/r,y:(o*t+a*e)/r,run:n}}defend(){let{mage:t,input:e,loop:n}=this.ctx,i=n.time;this.warding&&i>=this.warding&&(e.release("ward"),this.warding=0),this.threats=this.threats.filter(l=>i<l.hitAt+.12&&(l.actor.kind==="soldier"||l.actor.move===l.move));let r=this.threats.filter(l=>i>=l.from&&!l.missed&&this.reaches(l)).sort((l,u)=>l.hitAt-u.hitAt),[o]=r;if(!o)return!!this.warding;let a=o.hitAt-i,c=this.awayFrom(o);return o.tell==="mark"?(this.push(...c,!0),a<.45&&t.blinks>0&&t.canCancel("blink")&&this.tap("blink"),!0):o.tell==="white"&&!r.some(l=>l.tell==="red")?(a<=.11&&!this.warding&&t.canCancel("ward")?(e.press("ward"),this.warding=o.hitAt+.14):a<=.05&&!this.warding&&t.canCancel("blink")&&this.tap("blink"),a<.55):(a<=.09&&t.canCancel("blink")&&(this.push(...c),this.tap("blink")),a<.55)}reaches({at:t,shape:e,move:n}){let{mage:i}=this.ctx,r=t.x-Math.sin(t.yaw)*.2,o=t.z-Math.cos(t.yaw)*.2;return Or(e,r,o,t.yaw,i.x,i.z,i.radius+.7+(n.lunge||0)+(n.dash||0))}awayFrom({at:t,shape:e}){let{mage:n}=this.ctx,i=e.ahead||0,r=n.x-t.x-Math.sin(t.yaw)*i,o=n.z-t.z-Math.cos(t.yaw)*i,a=Math.hypot(r,o)||1;return Math.hypot(n.x+r/a*5,n.z+o/a*5)>z.arena.radius-1&&([r,o]=[-o-n.x*.1,r-n.z*.1]),[r,o]}approach(t){let{mage:e}=this.ctx,n=e.distanceTo(t)-t.radius-e.radius;n>1.5&&this.push(t.x-e.x,t.z-e.z,n>5)}strike(t,e){let{mage:n}=this.ctx,{skill:i}=this;this.strikeT-=e;let r=n.distanceTo(t)-t.radius-n.radius,[o]=Object.values(z.spells);if(i.spells&&r<9&&n.storm>=o.cost&&!(n.cooldowns[Object.keys(z.spells)[0]]>0)&&n.canCancel("spell")){this.tap("spell1");return}if(r>2.6||this.strikeT>0)return;if(this.strikeT=i.strikeEvery*(.8+.4*this.rng()),!i.defends)return this.tap(this.rng()<i.heavyChance?"heavy":"light");let a=yd[this.combo%yd.length];n.canCancel(a)&&(this.tap(a),this.combo++)}};var _d=1,Va=class{constructor(t){this.ctx=t,this.playing=null,this.passing=!1,this.tape=null,this.ended=()=>{};let{input:e,camera:n}=t;for(let r of["press","release","clear"]){let o=e[r].bind(e);e[r]=a=>{this.playing&&!this.passing&&this.n>0||(this.playing||this.note(r,a,e.now),o(a))}}let i=n.pickTarget.bind(n);n.pickTarget=r=>{if(this.playing)return t.elites[this.picks.shift()]||null;let o=i(r);return this.tape?.picks.push(t.elites.indexOf(o)),o},is((r,o)=>!this.playing&&this.note("set",r,o))}note(t,...e){this.tape?.events.push([this.n,t,...e])}noteOption(t,e){this.playing||this.note("option",t,e)}start(){if(this.n=0,this.last={x:0,y:0,run:!1,yaw:null},this.playing)return;let{soldiers:t,elite:e,god:n}=this.ctx.options;this.tape={version:_d,options:{soldiers:t,elite:e,god:n},numbers:Qs(),steps:0,events:[],picks:[]}}step(){this.playing?this.replayStep():this.tape&&this.recordStep(),this.n++}recordStep(){let{input:t,camera:e}=this.ctx,{last:n}=this,{x:i,y:r,run:o}=t.move;(i!==n.x||r!==n.y||!!o!==n.run)&&(Object.assign(n,{x:i,y:r,run:!!o}),this.note("move",i,r,n.run)),e.yaw!==n.yaw&&(n.yaw=e.yaw,this.note("yaw",e.yaw)),t.tapAt&&this.note("tap"),this.tape.steps=this.n+1}play(t){if(t?.version!==_d||!Array.isArray(t.events)||!Array.isArray(t.picks))throw new Error("This is not a recording of the arena.");this.stop(),this.n=0,this.before=Qs(),this.playing=t,this.at=0,this.picks=[...t.picks],this.driven={x:0,y:0,run:!1},tr(t.numbers),Object.defineProperty(this.ctx.input,"move",{configurable:!0,get:()=>this.driven})}stop(){this.playing&&(this.playing=null,this.tape=null,delete this.ctx.input.move,tr(this.before))}replayStep(){let{input:t,camera:e}=this.ctx,{events:n,steps:i}=this.playing;if(this.n>=i)return this.ended();let r=t.now;for(this.passing=!0;this.at<n.length&&n[this.at][0]<=this.n;this.at++){let[,o,a,c,l]=n[this.at];o==="move"?this.driven={x:a,y:c,run:l}:o==="yaw"?e.yaw=this.last.yaw=a:o==="tap"?t.tapAt={x:0,y:0}:o==="set"?Ui(a,c):o==="option"?this.ctx.applyOption(a,c):(t.now=c,t[o](a))}this.last.yaw!==null&&(e.yaw=this.last.yaw),t.now=r,this.passing=!1}};var dh=24e3,ph=14,Md={mage:[.3,1,2.4],elite:[2.4,.9,.3],soldier:[.55,.5,.45]},Vy={white:[1.6,1.6,1.6],red:[3,.2,.1],mark:[3,.9,.1],none:[.4,1.4,3]},Gy=Object.fromEntries(Object.entries(ns).map(([s,t])=>[t,s.toLowerCase()])),Ga=class{constructor(t,e){this.ctx=t,this.root=e,this.on=!1;let n=new Se;this.place=new te(new Float32Array(dh*3),3).setUsage(Pi),this.colour=new te(new Float32Array(dh*3),3).setUsage(Pi),n.setAttribute("position",this.place),n.setAttribute("color",this.colour),this.lines=new Ws(n,new Ki({vertexColors:!0,depthTest:!1,transparent:!0,toneMapped:!1})),this.lines.frustumCulled=!1,this.lines.renderOrder=30,this.lines.visible=!1,t.engine.scene.add(this.lines),this.point=new I,this.labels=Array.from({length:ph},()=>e.appendChild(document.createElement("span")))}show(t){this.on=t,this.lines.visible=t,this.root.hidden=!t}update(){if(!this.on)return;let{mage:t,elites:e,crowd:n}=this.ctx;this.n=0,this.used=0;for(let i of[t,...e]){if(!i.alive)continue;this.ring(i,i.radius,Md[i.kind]),i.move?.shape&&this.shape(i,i.move,i.phase);let r=i.move?`${i.moveName} ${i.phase}`:i.state;this.label(i,i.height,i.guardMax?`${r}  guard ${Math.round(i.guard)}`:r)}for(let i=0;i<n.target;i++){if(!n.standing(i))continue;let r={x:n.x[i],y:n.y[i],z:n.z[i],yaw:n.yaw[i]};if(Math.hypot(r.x-t.x,r.z-t.z)>14)continue;let o=n.mode[i],a=o===ns.WINDUP||o===ns.SWING;this.ring(r,z.crowd.radius,Md.soldier,10),a&&this.shape(r,z.moves.soldierSlash,o===ns.SWING?"active":"windup"),o!==ns.WALK&&this.label(r,1.9,Gy[o])}for(let i=this.used;i<ph;i++)this.labels[i].hidden=!0;this.lines.geometry.setDrawRange(0,this.n),this.place.needsUpdate=this.colour.needsUpdate=!0}label(t,e,n){if(this.used>=ph||(this.point.set(t.x,t.y+e+.25,t.z).project(this.ctx.engine.camera),this.point.z>1||Math.abs(this.point.x)>1))return;let i=this.labels[this.used++];i.hidden=!1,i.textContent=n,i.style.transform=`translate(${(this.point.x*.5+.5)*innerWidth}px, ${(.5-this.point.y*.5)*innerHeight}px) translate(-50%, -100%)`}shape(t,e,n){if(n==="recovery")return;let i=n==="active"?2.5:.6,r=Vy[e.tell||"none"].map(f=>f*i),{shape:o}=e;if(o.type==="circle"){let f=o.ahead||0;this.ring({x:t.x+Math.sin(t.yaw)*f,y:t.y,z:t.z+Math.cos(t.yaw)*f},o.radius,r,40);return}let a=[];if(o.type==="line"){let f=o.width/2;a.push([-f,0],[-f,o.length],[f,o.length],[f,0],[-f,0])}else{a.push([0,0]);for(let f=0;f<=18;f++){let d=(f/18-.5)*o.angle;a.push([Math.sin(d)*o.reach,Math.cos(d)*o.reach])}a.push([0,0])}let c=Math.sin(t.yaw),l=Math.cos(t.yaw),u=a.map(([f,d])=>[t.x+f*l+d*c,t.z-f*c+d*l]);for(let f=1;f<u.length;f++)this.line(u[f-1],u[f],t.y,r)}ring(t,e,n,i=20){for(let r=0;r<i;r++){let o=r/i*Math.PI*2,a=(r+1)/i*Math.PI*2;this.line([t.x+Math.sin(o)*e,t.z+Math.cos(o)*e],[t.x+Math.sin(a)*e,t.z+Math.cos(a)*e],t.y,n)}}line(t,e,n,i){if(!(this.n+2>dh))for(let[r,o]of[t,e])this.place.setXYZ(this.n,r,n+.07,o),this.colour.setXYZ(this.n,...i),this.n++}};function mh(s,t){if(t===Bf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(t===Pr||t===ea){let e=s.getIndex();if(e===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),e=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=e.count-2,i=[];if(t===Pr)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),s}var Wa=class extends hi{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new bh(e)}),this.register(function(e){return new wh(e)}),this.register(function(e){return new Lh(e)}),this.register(function(e){return new Dh(e)}),this.register(function(e){return new Uh(e)}),this.register(function(e){return new Th(e)}),this.register(function(e){return new Eh(e)}),this.register(function(e){return new Ah(e)}),this.register(function(e){return new Rh(e)}),this.register(function(e){return new Mh(e)}),this.register(function(e){return new Ch(e)}),this.register(function(e){return new Sh(e)}),this.register(function(e){return new Ph(e)}),this.register(function(e){return new Ih(e)}),this.register(function(e){return new yh(e)}),this.register(function(e){return new Nh(e)}),this.register(function(e){return new Fh(e)})}load(t,e,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Ii.extractUrlBase(t);o=Ii.resolveURL(l,this.path)}else o=Ii.extractUrlBase(t);this.manager.itemStart(t);let a=function(l){i?i(l):console.error(l),r.manager.itemError(t),r.manager.itemEnd(t)},c=new Cr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(l){try{r.parse(l,o,function(u){e(u),r.manager.itemEnd(t)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let r,o={},a={},c=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===Ed){try{o[Xt.KHR_BINARY_GLTF]=new Oh(t)}catch(f){i&&i(f);return}r=JSON.parse(o[Xt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Wh(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let f=this.pluginCallbacks[u](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let f=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(f){case Xt.KHR_MATERIALS_UNLIT:o[f]=new _h;break;case Xt.KHR_DRACO_MESH_COMPRESSION:o[f]=new kh(r,this.dracoLoader);break;case Xt.KHR_TEXTURE_TRANSFORM:o[f]=new Bh;break;case Xt.KHR_MESH_QUANTIZATION:o[f]=new zh;break;default:d.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(t,e){let n=this;return new Promise(function(i,r){n.parse(t,e,i,r)})}};function Wy(){let s={};return{get:function(t){return s[t]},add:function(t,e){s[t]=e},remove:function(t){delete s[t]},removeAll:function(){s={}}}}var Xt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},yh=class{constructor(t){this.parser=t,this.name=Xt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){let r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,i=e.cache.get(n);if(i)return i;let r=e.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t],l,u=new Tt(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Ne);let f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new qs(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Jo(u),l.distance=f;break;case"spot":l=new $o(u),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,mi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=e.createUniqueName(c.name||"light_"+t),i=Promise.resolve(l),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(e.cache,a,c)})}},_h=class{constructor(){this.name=Xt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ke}extendParams(t,e,n){let i=[];t.color=new Tt(1,1,1),t.opacity=1;let r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],Ne),t.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",r.baseColorTexture,Ee))}return Promise.all(i)}},Mh=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(e.emissiveIntensity=r),Promise.resolve()}},bh=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Et(a,a)}return Promise.all(r)}},wh=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_DISPERSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return e.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Sh=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Th=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_SHEEN}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];e.sheenColor=new Tt(0,0,0),e.sheenRoughness=0,e.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],Ne)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,Ee)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Eh=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Ah=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_VOLUME}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return e.attenuationColor=new Tt().setRGB(a[0],a[1],a[2],Ne),Promise.all(r)}},Rh=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_IOR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return e.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Ch=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_SPECULAR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return e.specularColor=new Tt().setRGB(a[0],a[1],a[2],Ne),o.specularColorTexture!==void 0&&r.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,Ee)),Promise.all(r)}},Ih=class{constructor(t){this.parser=t,this.name=Xt.EXT_MATERIALS_BUMP}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(r)}},Ph=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Lh=class{constructor(t){this.parser=t,this.name=Xt.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}},Dh=class{constructor(t){this.parser=t,this.name=Xt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},Uh=class{constructor(t){this.parser=t,this.name=Xt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},Nh=class{constructor(t){this.name=Xt.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,u=i.count,f=i.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,f,d,i.mode,i.filter).then(function(h){return h.buffer}):o.ready.then(function(){let h=new ArrayBuffer(u*f);return o.decodeGltfBuffer(new Uint8Array(h),u,f,d,i.mode,i.filter),h})})}else return null}},Fh=class{constructor(t){this.name=Xt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=e.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==yn.TRIANGLES&&l.mode!==yn.TRIANGLE_STRIP&&l.mode!==yn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(l=>{let u=l.pop(),f=u.isGroup?u.children:[u],d=l[0].count,h=[];for(let g of f){let v=new Ct,m=new I,p=new Ze,y=new I(1,1,1),b=new Vs(g.geometry,g.material,d);for(let x=0;x<d;x++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,x),c.SCALE&&y.fromBufferAttribute(c.SCALE,x),b.setMatrixAt(x,v.compose(m,p,y));for(let x in c)if(x==="_COLOR_0"){let P=c[x];b.instanceColor=new mn(P.array,P.itemSize,P.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,c[x]);me.prototype.copy.call(b,g),this.parser.assignFinalMaterial(b),h.push(b)}return u.isGroup?(u.clear(),u.add(...h),u):h[0]}))}},Ed="glTF",Wr=12,bd={JSON:1313821514,BIN:5130562},Oh=class{constructor(t){this.name=Xt.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,Wr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Ed)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Wr,r=new DataView(t,Wr),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===bd.JSON){let l=new Uint8Array(t,Wr+o,a);this.content=n.decode(l)}else if(c===bd.BIN){let l=Wr+o;this.body=t.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},kh=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Xt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,i=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let f=Vh[u]||u.toLowerCase();a[f]=o[u]}for(let u in t.attributes){let f=Vh[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[t.attributes[u]],h=nr[d.componentType];l[f]=h.name,c[f]=d.normalized===!0}}return e.getDependency("bufferView",r).then(function(u){return new Promise(function(f,d){i.decodeDracoFile(u,function(h){for(let g in h.attributes){let v=h.attributes[g],m=c[g];m!==void 0&&(v.normalized=m)}f(h)},a,l,Ne,d)})})}},Bh=class{constructor(){this.name=Xt.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}},zh=class{constructor(){this.name=Xt.KHR_MESH_QUANTIZATION}},Xa=class extends Ai{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=i-e,f=(n-e)/u,d=f*f,h=d*f,g=t*l,v=g-l,m=-2*h+3*d,p=h-d,y=1-m,b=p-d+f;for(let x=0;x!==a;x++){let P=o[v+x+a],T=o[v+x+c]*u,E=o[g+x+a],R=o[g+x]*u;r[x]=y*P+b*T+m*E+p*R}return r}},Xy=new Ze,Hh=class extends Xa{interpolate_(t,e,n,i){let r=super.interpolate_(t,e,n,i);return Xy.fromArray(r).normalize().toArray(r),r}},yn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},nr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},wd={9728:De,9729:ve,9984:Hl,9985:mr,9986:ws,9987:tn},Sd={33071:ni,33648:_r,10497:nn},gh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Vh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ni={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},qy={CUBICSPLINE:void 0,LINEAR:Ns,STEP:Us},vh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Yy(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Rn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Nn})),s.DefaultMaterial}function rs(s,t,e){for(let n in e.extensions)s[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function mi(s,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(s.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function Zy(s,t,e){let n=!1,i=!1,r=!1;for(let l=0,u=t.length;l<u;l++){let f=t[l];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(i=!0),f.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,u=t.length;l<u;l++){let f=t[l];if(n){let d=f.POSITION!==void 0?e.getDependency("accessor",f.POSITION):s.attributes.position;o.push(d)}if(i){let d=f.NORMAL!==void 0?e.getDependency("accessor",f.NORMAL):s.attributes.normal;a.push(d)}if(r){let d=f.COLOR_0!==void 0?e.getDependency("accessor",f.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],f=l[1],d=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=f),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function Ky(s,t){if(s.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)s.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(s.morphTargetInfluences.length===e.length){s.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)s.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function $y(s){let t,e=s.extensions&&s.extensions[Xt.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+xh(e.attributes):t=s.indices+":"+xh(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)t+=":"+xh(s.targets[n]);return t}function xh(s){let t="",e=Object.keys(s).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+s[e[n]]+";";return t}function Gh(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Jy(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var jy=new Ct,Wh=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new Wy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Zo(this.options.manager):this.textureLoader=new jo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Cr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return rs(r,a,i),mi(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=e.length;i<r;i++){let o=e[i].joints;for(let a=0,c=o.length;a<c;a++)t[o[a]].isBone=!0}for(let i=0,r=t.length;i<r;i++){let o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let i=t(e[n]);if(i)return i}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let i=0;i<e.length;i++){let r=t(e[i]);r&&n.push(r)}return n}getDependency(t,e){let n=t+":"+e,i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[Xt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Ii.resolveURL(e.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let i=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(t){let e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){let o=gh[i.type],a=nr[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new te(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=gh[i.type],l=nr[i.componentType],u=l.BYTES_PER_ELEMENT,f=u*c,d=i.byteOffset||0,h=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,v,m;if(h&&h!==f){let p=Math.floor(d/h),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,b=e.cache.get(y);b||(v=new l(a,p*h,i.count*h/u),b=new Tr(v,h/u),e.cache.add(y,b)),m=new Er(b,c,d%h/u,g)}else a===null?v=new l(i.count*c):v=new l(a,d,i.count*c),m=new te(v,c,g);if(i.sparse!==void 0){let p=gh.SCALAR,y=nr[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,P=new y(o[1],b,i.sparse.count*p),T=new l(o[2],x,i.sparse.count*c);a!==null&&(m=new te(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let E=0,R=P.length;E<R;E++){let S=P[E];if(m.setX(S,T[E*c]),c>=2&&m.setY(S,T[E*c+1]),c>=3&&m.setZ(S,T[E*c+2]),c>=4&&m.setW(S,T[E*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(t){let e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){let i=this,r=this.json,o=r.textures[t],a=r.images[e],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(e,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=wd[d.magFilter]||ve,u.minFilter=wd[d.minFilter]||tn,u.wrapS=Sd[d.wrapS]||nn,u.wrapT=Sd[d.wrapT]||nn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==De&&u.minFilter!==ve,i.associations.set(u,{textures:t}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(t,e){let n=this,i=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(f=>f.clone());let o=i.images[t],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(f){l=!0;let d=new Blob([f],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(f){return new Promise(function(d,h){let g=d;e.isImageBitmapLoader===!0&&(g=function(v){let m=new Ue(v);m.needsUpdate=!0,d(m)}),e.load(Ii.resolveURL(f,r.path),g,void 0,h)})}).then(function(f){return l===!0&&a.revokeObjectURL(c),mi(f,o),f.userData.mimeType=o.mimeType||Jy(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[t]=u,u}assignTexture(t,e,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Xt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Xt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[Xt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){let e=t.geometry,n=t.material,i=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Rr,on.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(t.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Ki,on.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}t.material=n}getMaterialType(){return Rn}loadMaterial(t){let e=this,n=this.json,i=this.extensions,r=n.materials[t],o,a={},c=r.extensions||{},l=[];if(c[Xt.KHR_MATERIALS_UNLIT]){let f=i[Xt.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),l.push(f.extendParams(a,r,e))}else{let f=r.pbrMetallicRoughness||{};if(a.color=new Tt(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){let d=f.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Ne),a.opacity=d[3]}f.baseColorTexture!==void 0&&l.push(e.assignTexture(a,"map",f.baseColorTexture,Ee)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(e.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),l.push(e.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=Re);let u=r.alphaMode||vh.OPAQUE;if(u===vh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===vh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ke&&(l.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Et(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==Ke&&(l.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ke){let f=r.emissiveFactor;a.emissive=new Tt().setRGB(f[0],f[1],f[2],Ne)}return r.emissiveTexture!==void 0&&o!==Ke&&l.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,Ee)),Promise.all(l).then(function(){let f=new o(a);return r.name&&(f.name=r.name),mi(f,r),e.associations.set(f,{materials:t}),r.extensions&&rs(i,f,r),f})}createUniqueName(t){let e=ue.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Xt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(c){return Td(c,a,e)})}let o=[];for(let a=0,c=t.length;a<c;a++){let l=t[a],u=$y(l),f=i[u];if(f)o.push(f.promise);else{let d;l.extensions&&l.extensions[Xt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Td(new Se,l,e),i[u]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(t){let e=this,n=this.json,i=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?Yy(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],f=[];for(let h=0,g=u.length;h<g;h++){let v=u[h],m=o[h],p,y=l[h];if(m.mode===yn.TRIANGLES||m.mode===yn.TRIANGLE_STRIP||m.mode===yn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new ko(v,y):new Jt(v,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===yn.TRIANGLE_STRIP?p.geometry=mh(p.geometry,ea):m.mode===yn.TRIANGLE_FAN&&(p.geometry=mh(p.geometry,Pr));else if(m.mode===yn.LINES)p=new Ws(v,y);else if(m.mode===yn.LINE_STRIP)p=new Gs(v,y);else if(m.mode===yn.LINE_LOOP)p=new Vo(v,y);else if(m.mode===yn.POINTS)p=new Go(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Ky(p,r),p.name=e.createUniqueName(r.name||"mesh_"+t),mi(p,r),m.extensions&&rs(i,p,m),e.assignFinalMaterial(p),f.push(p)}for(let h=0,g=f.length;h<g;h++)e.associations.set(f[h],{meshes:t,primitives:h});if(f.length===1)return r.extensions&&rs(i,f[0],r),f[0];let d=new en;r.extensions&&rs(i,d,r),e.associations.set(d,{meshes:t});for(let h=0,g=f.length;h<g;h++)d.add(f[h]);return d})}loadCamera(t){let e,n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Ae(Vf.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new kn(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),mi(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let i=0,r=e.joints.length;i<r;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let f=o[l];if(f){a.push(f);let d=new Ct;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[l])}return new Bo(a,c)})}loadAnimation(t){let e=this.json,n=this,i=e.animations[t],r=i.name?i.name:"animation_"+t,o=[],a=[],c=[],l=[],u=[];for(let f=0,d=i.channels.length;f<d;f++){let h=i.channels[f],g=i.samplers[h.sampler],v=h.target,m=v.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,y=i.parameters!==void 0?i.parameters[g.output]:g.output;v.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(g),u.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(f){let d=f[0],h=f[1],g=f[2],v=f[3],m=f[4],p=[];for(let y=0,b=d.length;y<b;y++){let x=d[y],P=h[y],T=g[y],E=v[y],R=m[y];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();let S=n._createAnimationTracks(x,P,T,E,R);if(S)for(let M=0;M<S.length;M++)p.push(S[M])}return new Yo(r,void 0,p)})}createNodeMesh(t){let e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(t){let e=this.json,n=this,i=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=i.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],f=l[1],d=l[2];d!==null&&u.traverse(function(h){h.isSkinnedMesh&&h.bind(d,jy)});for(let h=0,g=f.length;h<g;h++)u.add(f[h]);return u})}_loadNodeShallow(t){let e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let r=e.nodes[t],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(t)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(t)}).forEach(function(l){a.push(l)}),this.nodeCache[t]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new Ar:l.length>1?u=new en:l.length===1?u=l[0]:u=new me,u!==l[0])for(let f=0,d=l.length;f<d;f++)u.add(l[f]);if(r.name&&(u.userData.name=r.name,u.name=o),mi(u,r),r.extensions&&rs(n,u,r),r.matrix!==void 0){let f=new Ct;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return i.associations.has(u)||i.associations.set(u,{}),i.associations.get(u).nodes=t,u}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],i=this,r=new en;n.name&&(r.name=i.createUniqueName(n.name)),mi(r,n),n.extensions&&rs(e,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,f=c.length;u<f;u++)r.add(c[u]);let l=u=>{let f=new Map;for(let[d,h]of i.associations)(d instanceof on||d instanceof Ue)&&f.set(d,h);return u.traverse(d=>{let h=i.associations.get(d);h!=null&&f.set(d,h)}),f};return i.associations=l(r),r})}_createAnimationTracks(t,e,n,i,r){let o=[],a=t.name?t.name:t.uuid,c=[];Ni[r.path]===Ni.weights?t.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(Ni[r.path]){case Ni.weights:l=ai;break;case Ni.rotation:l=ci;break;case Ni.position:case Ni.scale:l=li;break;default:n.itemSize===1?l=ai:l=li;break}let u=i.interpolation!==void 0?qy[i.interpolation]:Ns,f=this._getArrayFromAccessor(n);for(let d=0,h=c.length;d<h;d++){let g=new l(c[d]+"."+Ni[r.path],e.array,f,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=Gh(e.constructor),i=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)i[r]=e[r]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let i=this instanceof ci?Hh:Xa;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Qy(s,t,e){let n=t.attributes,i=new dn;if(n.POSITION!==void 0){let a=e.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),a.normalized){let u=Gh(nr[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let a=new I,c=new I;for(let l=0,u=r.length;l<u;l++){let f=r[l];if(f.POSITION!==void 0){let d=e.json.accessors[f.POSITION],h=d.min,g=d.max;if(h!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(h[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(h[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(h[2]),Math.abs(g[2]))),d.normalized){let v=Gh(nr[d.componentType]);c.multiplyScalar(v)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new rn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Td(s,t,e){let n=t.attributes,i=[];function r(o,a){return e.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=Vh[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(t.indices!==void 0&&!s.index){let o=e.getDependency("accessor",t.indices).then(function(a){s.setIndex(a)});i.push(o)}return qt.workingColorSpace!==Ne&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${qt.workingColorSpace}" not supported.`),mi(s,t),Qy(s,t,e),Promise.all(i).then(function(){return t.targets!==void 0?Zy(s,t.targets,e):s})}function Ad(s){let t=new Map,e=new Map,n=s.clone();return Rd(s,n,function(i,r){t.set(r,i),e.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,o=t.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return e.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Rd(s,t,e){e(s,t);for(let n=0;n<s.children.length;n++)Rd(s.children[n],t.children[n],e)}var qa={mage:{sweepRight:["2H_Melee_Attack_Spin",.8,.8,.6,0],sweepLeft:["2H_Melee_Attack_Slice",.2,.34,.46,1.1],whirl:["2H_Melee_Attack_Spinning",0,.02,.6,.66],thrust:["2H_Melee_Attack_Stab",.07,.34,.45,1.45],raise:["2H_Melee_Attack_Chop",.93,.9,.66,.1],slam:["2H_Melee_Attack_Chop",.4,.68,.87,1.5],spin:["2H_Melee_Attack_Spin",.45,.62,1.3,2.3],burst:["Spellcast_Summon",2,2.4,3.1,4.2],finish:["1H_Melee_Attack_Jump_Chop",.1,.68,.79,1.33],cast:["Spellcast_Shoot",.1,.22,.4,.9],parry:["Block_Attack",.2,.33,.5,.9]},captain:{sweepRight:["1H_Melee_Attack_Slice_Horizontal",.4,.38,.17,0],sweepLeft:["1H_Melee_Attack_Slice_Diagonal",.1,.34,.47,1],slam:["1H_Melee_Attack_Chop",.1,.54,.62,1.05],chop:["1H_Melee_Attack_Chop",.1,.54,.62,1.05],thrust:["1H_Melee_Attack_Stab",.07,.34,.45,1.5],stab:["1H_Melee_Attack_Stab",.07,.34,.45,1.5],spin:["2H_Melee_Attack_Spin",.2,.62,1.3,2.3],charge:["Block_Attack",0,.3,.5,1.05],leap:["1H_Melee_Attack_Jump_Chop",0,.68,.79,1.33],shout:["Taunt_Longer",1.05,1.45,2,2.8]}},Xh=.19,qh={mage:{idle:["2H_Melee_Idle"],walk:["Walking_A",.9],run:["Running_A",2.8],back:["Walking_Backwards",.9],left:["Running_Strafe_Left",2.6],right:["Running_Strafe_Right",2.6],ward:["Blocking"],stagger:["Hit_A"],stunned:["Hit_B"],dead:["Death_A"]},captain:{idle:["Idle_Combat"],walk:["Walking_D_Skeletons",.8],run:["Running_A",2.8],back:["Walking_Backwards",.9],left:["Running_Strafe_Left",2.6],right:["Running_Strafe_Right",2.6],ward:["Blocking"],stagger:["Hit_B"],stunned:["Hit_B"],dead:["Death_B"]}};var t_="assets/combat/",e_=/^(upperleg|lowerleg|foot|toes)/,n_=1.7,Xr={};async function Cd(){let s=new Wa,t=["mage","captain","clips"],e=await Promise.all(t.map(n=>s.loadAsync(`${t_}${n}.glb`)));t.forEach((n,i)=>Xr[n]=e[i]),Xr.byName=new Map(Xr.clips.animations.map(n=>[n.name,n]))}var Yh=class{constructor(t){this.bones=new Map,t.traverse(e=>{e.isBone&&this.bones.set(e.name,{bone:e,legs:e_.test(e.name),turn:e.quaternion.clone(),place:e.position.clone(),oldTurn:e.quaternion.clone(),oldPlace:e.position.clone()})}),this.readers=new Map,this.q=new Ze}reader(t){if(!this.readers.has(t)){let e=Xr.byName.get(t),n=e.tracks.map(i=>{let r=i.name.lastIndexOf(".");return{to:this.bones.get(i.name.slice(0,r)),turns:i.name.endsWith("quaternion"),at:i.createInterpolant()}});this.readers.set(t,{length:e.duration,tracks:n.filter(i=>i.to)})}return this.readers.get(t)}read(t,e,n="all",i=!1){let{length:r,tracks:o}=this.reader(t),a=i?(e%r+r)%r:At(e,0,r);for(let{to:c,turns:l,at:u}of o){if(n!=="all"&&c.legs!==(n==="legs"))continue;let f=u.evaluate(a);l?c.turn.set(f[0],f[1],f[2],f[3]):c.place.set(f[0],f[1],f[2])}}hold(){for(let t of this.bones.values())t.oldTurn.copy(t.bone.quaternion),t.oldPlace.copy(t.bone.position)}show(t){for(let e of this.bones.values())e.bone.quaternion.copy(e.oldTurn).slerp(e.turn,t),e.bone.position.copy(e.oldPlace).lerp(e.place,t)}},Zh=class{constructor(t,e){this.look=e,this.group=new en,this.lean=new en,this.group.add(this.lean),this.model=Ad(Xr[e.file].scene),this.model.scale.setScalar(e.scale),this.lean.add(this.model),this.materials=[];let n=new Map;this.model.traverse(i=>{i.isMesh&&(n.has(i.material)||n.set(i.material,this.dress(i.material)),i.material=n.get(i.material),i.castShadow=i.receiveShadow=!i.material.isMeshBasicMaterial,i.frustumCulled=!1)}),this.rig=new Yh(this.model),this.rig.bones.get("head").bone.scale.setScalar(e.head),this.weapon=this.model.getObjectByName("weapon"),this.tip=new me,this.tip.position.set(0,e.tip,0),this.model.getObjectByName("handslotr").add(this.tip),this.key="",this.fade=0,this.fadeFor=.001,this.stride=0,this.time=0,this.flashT=0,this.flashFor=1,this.flashColour=new Tt,t.scene.add(this.group)}dress(t){if(t.name==="Glow")return new Ke({color:new Tt(...this.look.eyes)});let e=Li(t.clone(),{key:"arena-body"});return e.metalness=.05,e.roughness=.8,e.color.set(this.look.tint),this.materials.push(e),e}flash(t,e=.12){this.flashColour.set(...t),this.flashT=this.flashFor=e}knows(t){return!!qa[this.look.file][t]}weaponTip(t){return this.tip.getWorldPosition(t)}remove(){this.group.removeFromParent(),this.fallen?.mesh.removeFromParent(),this.model.traverse(t=>t.isSkinnedMesh&&t.skeleton.dispose());for(let t of this.materials)t.dispose()}update(t,e,n){this.time+=n;let{old:i}=t,{group:r}=this;r.position.set(Vt(i.x,t.x,e),Vt(i.y,t.y,e),Vt(i.z,t.z,e)),r.rotation.y=i.yaw+ce(i.yaw,t.yaw)*e,r.visible=t.state!=="blink";let o=(e-1)*ui;this.choose(t,o,n),this.fade=Math.min(1,this.fade+n/this.fadeFor),this.rig.show(this.fade*this.fade*(3-2*this.fade)),this.tilt(t,n),t.shield===!1&&!this.fallen&&this.dropShield(),this.fallen&&this.fallShield(n),this.more?.(t,n),this.flashT=Math.max(0,this.flashT-n);let a=this.flashT>0?this.flashT/this.flashFor:0;for(let c of this.materials)c.emissive.copy(this.flashColour).multiplyScalar(a)}turnInto(t,e){if(this.key===t)return;let n=this.key==="";this.key=t,this.rig.hold(),this.fade=n?1:0,this.fadeFor=Math.max(.02,e)}choose(t,e,n){let{rig:i,look:r}=this,{state:o}=t,a=qh[r.file],c=this.gait(t,n),l=o==="move"&&qa[r.file][t.move.clip];if(l){let{move:u,phase:f}=t;(this.move!==u||t.moveT<this.moveT)&&(this.key=this.key&&"again"),this.move=u,this.moveT=t.moveT,this.turnInto("move",Math.min(.14,u.windup*.75)),i.read(l[0],this.cutTime(l,u,f,Math.max(0,t.phaseT+e))),c&&f!=="windup"&&i.read(c,this.stride,"legs",!0);return}if(this.move=null,o==="dead")this.turnInto("dead",.1),i.read(a.dead[0],t.stateT+e);else if(o==="stunned")this.turnInto("stunned",.2),i.read(a.stunned[0],.2+.06*Math.sin(this.time*2.6));else if(o==="stagger")this.turnInto("stagger",.06),i.read(a.stagger[0],t.stateT+e);else if(t.gesture){let{clip:u,t:f,time:d}=t.gesture,[h,,g,,v]=qa[r.file][u];this.turnInto(u,.05),i.read(h,Vt(g,v,At((f+e)/d))),c&&i.read(c,this.stride,"legs",!0)}else o==="ward"?(this.turnInto(c?"ward-walk":"ward",.07),i.read(a.ward[0],this.time,"all",!0),c&&i.read(c,this.stride,"legs",!0)):(this.turnInto(c||"idle",.16),c?i.read(c,this.stride,"all",!0):i.read(a.idle[0],this.time,"all",!0))}cutTime(t,e,n,i){let[,r,o,a,c]=t;if(n==="windup"){if(e.crouch){let f=At((i-e.crouch)/Math.max(.01,e.windup-e.crouch));return i<e.crouch?Vt(r,Xh,i/e.crouch):Vt(Xh,o,f)}let u=At(i/e.windup);return Vt(r,o,1-(1-u)**2)}if(n==="active")return Vt(o,a,At(i/e.active));let l=At(i/e.recovery);return Vt(a,c,l*l*(1.6-.6*l))}gait(t,e){let n=Math.hypot(t.vx,t.vz);if(n<.35)return"";let i=qh[this.look.file],r=ce(t.yaw,Math.atan2(t.vx,t.vz)),o=Math.abs(r),a="walk";o>2.3?a="back":o>.95?a=r>0?"left":"right":n>(this.running?2.4:3)&&(a="run"),this.running=a==="run";let[c,l]=i[a];return this.stride+=e*Math.min(n_,n/(l*this.look.scale)),c}tilt(t,e){let{lean:n}=this,i=Math.hypot(t.vx,t.vz),r=t.state==="free"?Math.min(.2,i*.024):0,o=0;t.state==="stunned"&&(r=.18+.05*Math.sin(this.time*3),o=.1*Math.sin(this.time*2.1)),n.rotation.x=Xe(n.rotation.x,r,12,e),n.rotation.z=Xe(n.rotation.z,o,12,e)}dropShield(){let t=this.model.getObjectByName("shield");t&&(this.group.parent.attach(t),this.fallen={mesh:t,vy:2.4,t:0})}fallShield(t){let{mesh:e}=this.fallen,n=this.group.position.y+.1;e.position.y<=n&&this.fallen.vy<=0||(this.fallen.vy-=14*t,e.position.y=Math.max(n,e.position.y+this.fallen.vy*t),e.position.x+=Math.cos(this.group.rotation.y)*t*1.6,e.position.z-=Math.sin(this.group.rotation.y)*t*1.6,this.fallen.t+=t,e.quaternion.slerp(i_,1-Math.exp(-6*t)))}},i_=new Ze().setFromEuler(new pn(-Math.PI/2,0,.4)),s_={mage:{file:"mage",scale:.98,head:.78,tint:16777215,tip:1.15},captain:{file:"captain",scale:1.28,head:.8,tint:14209740,tip:1.05,eyes:[6,1.1,.25]}};function Kh(s,t){let e=new Zh(t,s_[s]);return s==="mage"&&r_(e),e}function r_(s){let t=new Jt(new $i(.09,16,12),new Ke({color:new Tt(1.1,2.8,6.5)}));s.tip.add(t);let e=new Jt(new $i(1.25,28,18,Math.PI/2-1.1,2.2,.75,1.5),new Ke({color:new Tt(.25,.7,1.9),transparent:!0,opacity:0,blending:Fn,side:Re,depthWrite:!1}));e.position.y=1.05,s.group.add(e),s.more=(n,i)=>{let r=n.state==="ward",o=e.material;o.opacity=Xe(o.opacity,r?n.stateT<.18?.8:.38:0,24,i),e.visible=o.opacity>.01;let a=n.state==="move"||!!n.gesture;t.scale.setScalar(Xe(t.scale.x,a?1.4:1,14,i))}}var Gt=s=>document.querySelector(s),os=(s,t)=>cn.has(s)&&Number.isFinite(+cn.get(s))?+cn.get(s):t,k=window.ARENA={state:"load",options:{soldiers:os("soldiers",z.arena.soldiers),elite:os("elite",1),god:os("god",0),speed:os("speed",1),bot:os("bot",0),areas:os("areas",0)},elites:[],bodies:new Map,rng:ji(1),ground:()=>0,keepInside(s){let t=Math.hypot(s.x,s.z),e=z.arena.radius-s.radius;t<=e||(s.x*=e/t,s.z*=e/t)}};function o_(s){let t=new Bn(new Uint16Array([$l.toHalfFloat(-900)]),1,1,Ys,vn);t.needsUpdate=!0,Wt.tHorizon.value=t,Wt.uSunDir.value.set(-.62,.62,.42).normalize(),Wt.uSunCol.value.setRGB(1,.8,.58),Wt.uSunI.value=1.7,Wt.uAmb.value.setRGB(.3,.33,.42);let e=z.arena.radius.toFixed(2),n=Li(new Rn({roughness:.92}),{key:"arena-floor",fMap:`{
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
    }`}),i=new Jt(new Wo(400,64).rotateX(-Math.PI/2),n);i.receiveShadow=!0,s.scene.add(i);let r=20,o=Li(new Rn({color:7169885,roughness:.9}),{key:"arena-post"}),a=new Vs(new Xo(.34,.5,2.6,7),o,r),c=new Ct;k.torchAt=[];for(let l=0;l<r;l++){let u=(l+.5)/r*Math.PI*2,f=Math.sin(u)*(z.arena.radius+1.2),d=Math.cos(u)*(z.arena.radius+1.2);a.setMatrixAt(l,c.makeTranslation(f,1.3,d)),k.torchAt.push([f,2.62,d])}a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1,s.scene.add(a)}async function a_(){let s=k.engine=new aa(Gt("#c"));s.setQ(os("q",Te?-1:1)),s.adaptive=!cn.has("noadapt"),s.dof.on=!1,s.mFog.uniforms.uFogD.value=.0012,await new Promise(n=>setTimeout(n,30)),Qf(),td();let[t]=await Promise.all([nd("assets/mesh/soldier.bin"),Cd()]),e=new ca(s);o_(s),k.particles=new la(s),k.torches=new ha(s),k.audio=new ua({e:s}),k.audio.int=1,k.events=new ga,k.loop=new ma(h_,Dd),k.input=new ya({active:()=>k.state==="play"||k.state==="over",onTouchMode:n=>document.body.classList.toggle("touch",n)}),(Te||cn.has("touch"))&&k.input.setTouch(!0),k.hits=new _a(k),k.crowd=new Ca(k,{engine:s,soldier:t,particles:k.particles,torches:k.torches}),k.camera=new Pa(k),k.feel=new Da(k),k.hud=new Ua(k),k.recorder=new Va(k),k.recorder.ended=x_,k.bot=new Ha(k),k.areas=new Ga(k,Gt("#states"));for(let n of k.crowd.army.c.l)lh(n.mesh);k.tuner=new za(Gt("#choices"),k.options,c_),k.tuner.build(Gt("#panel"),{link:g_,close:f_,run:()=>k.state==="menu"?d_():p_(),step:Bd,say:Ka}),v_(),k.events.on("kill",({actor:n})=>n.kind!=="soldier"&&l_(n)),e.update(!0),e.env(),s.scene.environmentIntensity=2.4,s.hemi.intensity=.9,s.shadowSize=34,s.resize(!0),qr(),k.feel.warmUp(),Ya(1/60),Ya(1/60),k.state="ready",Gt("#go").disabled=!1,Gt("#go").textContent="Fight",window.READY=!0}function qr(){let{loop:s,input:t}=k;k.rng=ji(7),s.reset(),s.speed=k.options.speed,t.clear(),t.now=0;for(let e of k.bodies.values())e.remove();if(k.bodies.clear(),k.elites=[],k.mage=new wa(k),k.mage.god=!!k.options.god,k.mage.place(...z.arena.mageStart,Math.PI),k.bodies.set(k.mage,Kh("mage",k.engine)),k.options.elite){let e=new Sa(k,ih);e.place(...z.arena.eliteStart,0),k.elites.push(e);let n=Kh(ih.look,k.engine);lh(n.group),k.bodies.set(e,n)}k.camera.reset(Math.PI),k.director=new Ia(k),k.crowd.reset(k.options.soldiers),Dd(),s.alpha=1,k.events.emit("restart"),k.recorder.start(),Gt("#over").hidden=!0}function c_(s,t){k.recorder.noteOption(s,t),Ld(s,t),Hd()}function Ld(s,t){s==="bot"?Za():s==="areas"?(k.areas.show(!!t),Yr(0)):s==="speed"?k.loop.speed=t:s==="god"?k.mage.god=!!t:s==="soldiers"?k.crowd.setCount(t):qr()}function Za(){k.bot.use(["","weak","strong"][k.recorder.playing?0:k.options.bot])}function l_(s){let t=s.kind==="elite";k.state="over",k.loop.later(1.2,()=>{let{crowd:e,loop:n}=k;Gt("#over h2").textContent=t?`${s.name} has fallen`:"You fell",Gt("#over p").textContent=`${Math.round(n.time)} seconds. ${e.killed} soldiers defeated.`,Gt("#over").hidden=!1,document.exitPointerLock?.()})}function Dd(){k.mage.remember();for(let s of k.elites)s.remember();k.crowd.remember()}function h_(s){k.input.now=k.loop.time,k.bot.step(s),k.recorder.step(),k.camera.step(),k.mage.update(s);for(let t of k.elites)t.update(s),u_(k.mage,t);k.director.update(s),k.crowd.update(s),k.input.endStep()}function u_(s,t){if(!s.alive||!t.alive||s.state==="blink")return;let e=s.x-t.x,n=s.z-t.z,i=Math.hypot(e,n)||.01,r=s.radius+t.radius;i>=r||(s.x=t.x+e/i*r,s.z=t.z+n/i*r,k.keepInside(s))}var $h=0;function Yr(s){let{engine:t,loop:e,camera:n,bodies:i,crowd:r,torches:o,particles:a,feel:c,hud:l,mage:u,audio:f}=k,h=e.pauseT>0?0:s*e.speed*(e.slowT>0?e.slowK:1);$h+=h,Wt.uTime.value=$h,n.update(e.alpha,s);for(let[g,v]of i)v.update(g,e.alpha,h);r.draw(e.alpha,h),o.begin(),k.torchAt.forEach(([g,v,m],p)=>o.add(g,v,m,1.7,p*.137%1)),o.end(),c.update(h,s),oa.update(h),a.flush(),l.update(s),k.areas.update(),t.shadowFocus.set(u.x,0,u.z),f.update(s,{time:$h,rain:0,high:0,speed:0,crowd:Math.min(1,r.alive/80)*.6,fire:.1}),t.render()}function Ya(s){k.state!=="menu"&&k.state!=="load"&&k.state!=="ready"&&k.loop.advance(s),Yr(s)}var Jh=0;function Ud(s){if(requestAnimationFrame(Ud),Te&&s-Jh<10)return;let t=Math.min(.05,(s-Jh)/1e3||.016);Jh=s,jh&&k.state==="menu"&&Yr(0),jh=!1,!(k.manual||k.state==="load"||k.state==="menu")&&(Ya(t),k.engine.frame(t))}function Nd(){if(!k.input.touch)try{Gt("#c").requestPointerLock?.()?.catch?.(()=>{})}catch{}}function Fd(){k.state=k.mage.alive&&(!k.elites.length||k.elites[0].alive)?"play":"over",k.audio.start()}function Fi(){Gt("#start").hidden=!0,Gt("#panel").hidden=!0,document.body.classList.remove("tuning"),Gt("#menu").hidden=!0,document.activeElement?.blur(),Fd(),k.input.touch?cn.has("test")||ed():Nd()}function Od(){k.recorder.playing&&Wd(),qr(),Fi()}function Oi(){if(k.state!=="play"&&k.state!=="over")return;k.state="menu",k.input.clear();let s=!Gt("#panel").hidden;Gt("#menu").hidden=s,Gt("#run").textContent="Run",document.exitPointerLock?.(),k.audio.on&&k.audio.c.suspend()}function kd(){k.state!=="play"&&k.state!=="over"&&k.state!=="menu"||(Gt("#panel").hidden=!1,document.body.classList.add("tuning"),Gt("#menu").hidden=!0,Ka(""),k.state!=="menu"&&Oi())}function f_(){Fi()}function d_(){Fd(),Gt("#run").textContent="Hold"}function p_(){Oi()}function Bd(){k.state!=="menu"&&Oi(),k.loop.pauseT=0,k.loop.stepOnce(),k.loop.alpha=1,Yr(1/60)}function Ka(s){Gt("#note").textContent=s}var m_={soldiers:z.arena.soldiers,elite:1,god:0,speed:1,bot:0,areas:0};function zd(s){let t=new URLSearchParams(s);t.delete("set");for(let[i,r]of Object.entries(m_))k.options[i]===r?t.delete(i):t.set(i,k.options[i]);let e=Qs(),n=[t.toString(),e&&`set=${e}`].filter(Boolean).join("&");return location.pathname+(n?`?${n}`:"")}var g_=()=>location.origin+zd(""),Id=0;function Hd(){clearTimeout(Id),Id=setTimeout(()=>{k.recorder.playing||history.replaceState(null,"",zd(location.search))},300)}var jh=!1;function v_(){let s=tr(cn.get("set"));is(()=>{Hd(),jh=!0});let t=ss().length;Gt("#linked").hidden=!t&&!s.length,Gt("#linked").textContent=`This link changes ${t} ${t===1?"number":"numbers"}.${s.length?` It also has ${s.length} that this version does not know.`:""}`,k.areas.show(!!k.options.areas),Za()}var Qh=null,Vd=null;function Gd(s){k.bot.use("");try{k.recorder.play(s)}catch(t){Ka(t.message),Za();return}Vd=s,Qh||={...k.options},Object.assign(k.options,s.options),qr(),k.tuner.show(),Fi(),k.hud.say("Recording",1.5)}function Wd(){k.recorder.stop(),Object.assign(k.options,Qh),Qh=null,Za(),k.tuner.show()}function x_(){Wd(),k.hud.say("End of the recording",2),Oi()}var Xd=()=>k.recorder.playing||k.recorder.tape||Vd;function y_(){let s=document.createElement("a");s.href=URL.createObjectURL(new Blob([JSON.stringify(Xd())],{type:"application/json"})),s.download="arena-fight.json",s.click(),setTimeout(()=>URL.revokeObjectURL(s.href),1e3)}Gt("#numbers").onclick=kd;Gt("#repeat").onclick=()=>Gd(Xd());Gt("#save").onclick=y_;Gt("#open-fight").onclick=()=>Gt("#file").click();Gt("#file").onchange=async s=>{let[t]=s.target.files;if(s.target.value="",!!t)try{Gd(JSON.parse(await t.text()))}catch{Ka("This file is not a recording of the arena.")}};Gt("#go").onclick=Fi;Gt("#resume").onclick=Fi;Gt("#open").onclick=Oi;for(let s of document.querySelectorAll(".again"))s.onclick=Od;Gt("#c").addEventListener("mousedown",()=>k.state==="play"&&!document.pointerLockElement&&Nd());Gt("#c").addEventListener("webglcontextlost",s=>{s.preventDefault(),k.manual=!0,Gt("#over h2").textContent="The picture was lost",Gt("#over p").textContent="Your device ran short of graphics memory. Close other tabs, then load this page again.",Gt("#over").hidden=!1});var Pd=!1;document.addEventListener("pointerlockchange",()=>{let s=!!document.pointerLockElement;Pd&&!s&&k.state==="play"&&Oi(),Pd=s});document.addEventListener("visibilitychange",()=>document.hidden&&!cn.has("test")&&Oi());addEventListener("keydown",s=>{s.repeat||!window.READY||(s.code==="Escape"&&(k.state==="menu"?Fi():Oi()),s.code==="KeyT"&&kd(),s.code==="Period"&&k.state==="menu"&&Bd(),s.code==="Enter"&&s.target.tagName!=="BUTTON"&&(k.state==="ready"?Fi():Od()))});addEventListener("resize",()=>k.engine?.resize());addEventListener("orientationchange",()=>setTimeout(()=>k.engine?.resize(),350));Object.assign(k,{T:z,restart:qr,frame:Ya,draw:Yr,play:Fi,applyOption:Ld,settings:Gr});a_().then(()=>requestAnimationFrame(Ud)).catch(s=>{console.error(s.stack||s),Gt("#go").textContent="The arena could not be built. Load the page again."});})();
