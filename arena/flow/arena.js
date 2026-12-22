(()=>{var Xp=Object.defineProperty;var Yp=(r,t)=>{for(var e in t)Xp(r,e,{get:t[e],enumerable:!0})};/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Kp=0,qu=1,Zp=2;var hd=0,ud=1,_h=2,ai=3,Gn=0,Ze=1,ie=2,Hn=0,qs=1,Ee=2,Xu=3,Yu=4,ms=5,li=100,$p=101,jp=102,Jp=103,Qp=104,tm=200,gs=201,em=202,nm=203,hl=204,pi=205,im=206,sm=207,rm=208,om=209,am=210,cm=211,lm=212,hm=213,um=214,ul=0,fl=1,dl=2,Zs=3,pl=4,ml=5,gl=6,vl=7,fd=0,fm=1,dm=2,Vn=0,pm=1,mm=2,gm=3,vm=4,xm=5,ym=6,_m=7,Ku="attached",Mm="detached",dd=300,$s=301,js=302,xl=303,yl=304,wa=306,ln=1e3,ui=1001,Vr=1002,Oe=1003,Mh=1004;var Gs=1005;var xe=1006,zr=1007;var cn=1008;var Mn=1009,pd=1010,md=1011,Gr=1012,wh=1013,mi=1014,Ln=1015,mn=1016,bh=1017,Sh=1018,Js=1020,gd=35902,vd=1021,xd=1022,en=1023,yd=1024,_d=1025,Xs=1026,Qs=1027,ur=1028,Th=1029,ba=1030,Eh=1031;var Ah=1033,Zo=33776,$o=33777,jo=33778,Jo=33779,_l=35840,Ml=35841,wl=35842,bl=35843,Sl=36196,Tl=37492,El=37496,Al=37808,Rl=37809,Cl=37810,Il=37811,Pl=37812,Ll=37813,Dl=37814,Nl=37815,Ul=37816,kl=37817,Fl=37818,zl=37819,Ol=37820,Bl=37821,Qo=36492,Hl=36494,Vl=36495,Md=36283,Gl=36284,Wl=36285,ql=36286;var tr=2300,er=2301,Lc=2302,Zu=2400,$u=2401,ju=2402,wm=2500;var wd=0,Sa=1,Jr=2,bm=3200,Rh=3201;var bd=0,Sm=1,Fi="",Ne="srgb",Ve="srgb-linear",Ta="linear",pe="srgb";var Rs=7680;var Ju=519,Tm=512,Em=513,Am=514,Sd=515,Rm=516,Cm=517,Im=518,Pm=519,Xl=35044,gn=35048;var Qu="300 es",fi=2e3,ta=2001,Oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},Xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tf=1234567,Or=Math.PI/180,nr=180/Math.PI;function Dn(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xe[r&255]+Xe[r>>8&255]+Xe[r>>16&255]+Xe[r>>24&255]+"-"+Xe[t&255]+Xe[t>>8&255]+"-"+Xe[t>>16&15|64]+Xe[t>>24&255]+"-"+Xe[e&63|128]+Xe[e>>8&255]+"-"+Xe[e>>16&255]+Xe[e>>24&255]+Xe[n&255]+Xe[n>>8&255]+Xe[n>>16&255]+Xe[n>>24&255]).toLowerCase()}function We(r,t,e){return Math.max(t,Math.min(e,r))}function Ch(r,t){return(r%t+t)%t}function Lm(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function Dm(r,t,e){return r!==t?(e-r)/(t-r):0}function Br(r,t,e){return(1-e)*r+e*t}function Nm(r,t,e,n){return Br(r,t,1-Math.exp(-e*n))}function Um(r,t=1){return t-Math.abs(Ch(r,t*2)-t)}function km(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function Fm(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function zm(r,t){return r+Math.floor(Math.random()*(t-r+1))}function Om(r,t){return r+Math.random()*(t-r)}function Bm(r){return r*(.5-Math.random())}function Hm(r){r!==void 0&&(tf=r);let t=tf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Vm(r){return r*Or}function Gm(r){return r*nr}function Wm(r){return(r&r-1)===0&&r!==0}function qm(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Xm(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Ym(r,t,e,n,i){let s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+n)/2),u=o((t+n)/2),f=s((t-n)/2),d=o((t-n)/2),h=s((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":r.set(a*u,c*f,c*d,a*l);break;case"YZY":r.set(c*d,a*u,c*f,a*l);break;case"ZXZ":r.set(c*f,c*d,a*u,a*l);break;case"XZX":r.set(a*u,c*g,c*h,a*l);break;case"YXY":r.set(c*h,a*u,c*g,a*l);break;case"ZYZ":r.set(c*g,c*h,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Pn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function fe(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var Td={DEG2RAD:Or,RAD2DEG:nr,generateUUID:Dn,clamp:We,euclideanModulo:Ch,mapLinear:Lm,inverseLerp:Dm,lerp:Br,damp:Nm,pingpong:Um,smoothstep:km,smootherstep:Fm,randInt:zm,randFloat:Om,randFloatSpread:Bm,seededRandom:Hm,degToRad:Vm,radToDeg:Gm,isPowerOfTwo:Wm,ceilPowerOfTwo:qm,floorPowerOfTwo:Xm,setQuaternionFromProperEuler:Ym,normalize:fe,denormalize:Pn},Rt=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(We(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gt=class r{constructor(t,e,n,i,s,o,a,c,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,c,l)}set(t,e,n,i,s,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=i,u[2]=a,u[3]=e,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],d=n[2],h=n[5],g=n[8],v=i[0],m=i[3],p=i[6],x=i[1],_=i[4],y=i[7],A=i[2],S=i[5],T=i[8];return s[0]=o*v+a*x+c*A,s[3]=o*m+a*_+c*S,s[6]=o*p+a*y+c*T,s[1]=l*v+u*x+f*A,s[4]=l*m+u*_+f*S,s[7]=l*p+u*y+f*T,s[2]=d*v+h*x+g*A,s[5]=d*m+h*_+g*S,s[8]=d*p+h*y+g*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*s*u+n*a*c+i*s*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=u*o-a*l,d=a*c-u*s,h=l*s-o*c,g=e*f+n*d+i*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=f*v,t[1]=(i*l-u*n)*v,t[2]=(a*n-i*o)*v,t[3]=d*v,t[4]=(u*e-i*c)*v,t[5]=(i*s-a*e)*v,t[6]=h*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*s)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Dc.makeScale(t,e)),this}rotate(t){return this.premultiply(Dc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Dc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Dc=new Gt;function Ed(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Wr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Km(){let r=Wr("canvas");return r.style.display="block",r}var ef={};function kr(r){r in ef||(ef[r]=!0,console.warn(r))}function Zm(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function $m(r){let t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function jm(r){let t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Zt={enabled:!0,workingColorSpace:Ve,spaces:{},convert:function(r,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===pe&&(r.r=di(r.r),r.g=di(r.g),r.b=di(r.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===pe&&(r.r=Ys(r.r),r.g=Ys(r.g),r.b=Ys(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Fi?Ta:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,e){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function di(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Ys(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var nf=[.64,.33,.3,.6,.15,.06],sf=[.2126,.7152,.0722],rf=[.3127,.329],of=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),af=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Zt.define({[Ve]:{primaries:nf,whitePoint:rf,transfer:Ta,toXYZ:of,fromXYZ:af,luminanceCoefficients:sf,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:nf,whitePoint:rf,transfer:pe,toXYZ:of,fromXYZ:af,luminanceCoefficients:sf,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}});var Cs,Yl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Cs===void 0&&(Cs=Wr("canvas")),Cs.width=t.width,Cs.height=t.height;let n=Cs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Cs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Wr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=di(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(di(e[n]/255)*255):e[n]=di(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Jm=0,ea=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=Dn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Nc(i[o].image)):s.push(Nc(i[o]))}else s=Nc(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function Nc(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Yl.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Qm=0,Be=class r extends Oi{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=ui,i=ui,s=xe,o=cn,a=en,c=Mn,l=r.DEFAULT_ANISOTROPY,u=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=Dn(),this.name="",this.source=new ea(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==dd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ln:t.x=t.x-Math.floor(t.x);break;case ui:t.x=t.x<0?0:1;break;case Vr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ln:t.y=t.y-Math.floor(t.y);break;case ui:t.y=t.y<0?0:1;break;case Vr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=dd;Be.DEFAULT_ANISOTROPY=1;var Qt=class r{constructor(t=0,e=0,n=0,i=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,c=t.elements,l=c[0],u=c[4],f=c[8],d=c[1],h=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+h+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,y=(h+1)/2,A=(p+1)/2,S=(u+d)/4,T=(f+v)/4,R=(g+m)/4;return _>y&&_>A?_<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(_),i=S/n,s=T/n):y>A?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=S/i,s=R/i):A<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(A),n=T/s,i=R/s),this.set(n,i,s,e),this}let x=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(f-v)/x,this.z=(d-u)/x,this.w=Math.acos((l+h+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Kl=class extends Oi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Qt(0,0,t,e),this.scissorTest=!1,this.viewport=new Qt(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Be(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ea(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Je=class extends Kl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},na=class extends Be{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var qr=class extends Be{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var be=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],f=n[i+3],d=s[o+0],h=s[o+1],g=s[o+2],v=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=h,t[e+2]=g,t[e+3]=v;return}if(f!==v||c!==d||l!==h||u!==g){let m=1-a,p=c*d+l*h+u*g+f*v,x=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let A=Math.sqrt(_),S=Math.atan2(A,p*x);m=Math.sin(m*S)/A,a=Math.sin(a*S)/A}let y=a*x;if(c=c*m+d*y,l=l*m+h*y,u=u*m+g*y,f=f*m+v*y,m===1-a){let A=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=A,l*=A,u*=A,f*=A}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],f=s[o],d=s[o+1],h=s[o+2],g=s[o+3];return t[e]=a*g+u*f+c*h-l*d,t[e+1]=c*g+u*d+l*f-a*h,t[e+2]=l*g+u*h+a*d-c*f,t[e+3]=u*g-a*f-c*d-l*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),f=a(s/2),d=c(n/2),h=c(i/2),g=c(s/2);switch(o){case"XYZ":this._x=d*u*f+l*h*g,this._y=l*h*f-d*u*g,this._z=l*u*g+d*h*f,this._w=l*u*f-d*h*g;break;case"YXZ":this._x=d*u*f+l*h*g,this._y=l*h*f-d*u*g,this._z=l*u*g-d*h*f,this._w=l*u*f+d*h*g;break;case"ZXY":this._x=d*u*f-l*h*g,this._y=l*h*f+d*u*g,this._z=l*u*g+d*h*f,this._w=l*u*f-d*h*g;break;case"ZYX":this._x=d*u*f-l*h*g,this._y=l*h*f+d*u*g,this._z=l*u*g-d*h*f,this._w=l*u*f+d*h*g;break;case"YZX":this._x=d*u*f+l*h*g,this._y=l*h*f+d*u*g,this._z=l*u*g-d*h*f,this._w=l*u*f-d*h*g;break;case"XZY":this._x=d*u*f-l*h*g,this._y=l*h*f-d*u*g,this._z=l*u*g+d*h*f,this._w=l*u*f+d*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],f=e[10],d=n+a+f;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-c)*h,this._y=(s-l)*h,this._z=(o-i)*h}else if(n>a&&n>f){let h=2*Math.sqrt(1+n-a-f);this._w=(u-c)/h,this._x=.25*h,this._y=(i+o)/h,this._z=(s+l)/h}else if(a>f){let h=2*Math.sqrt(1+a-n-f);this._w=(s-l)/h,this._x=(i+o)/h,this._y=.25*h,this._z=(c+u)/h}else{let h=2*Math.sqrt(1+f-n-a);this._w=(o-i)/h,this._x=(s+l)/h,this._y=(c+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(We(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+i*l-s*c,this._y=i*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let h=1-e;return this._w=h*o+e*this._w,this._x=h*n+e*this._x,this._y=h*i+e*this._y,this._z=h*s+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-e)*u)/l,d=Math.sin(e*u)/l;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=i*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(cf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(cf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),u=2*(a*e-s*i),f=2*(s*n-o*e);return this.x=e+c*l+o*f-a*u,this.y=n+c*u+a*l-s*f,this.z=i+c*f+s*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-s*a,this.y=s*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Uc.copy(this).projectOnVector(t),this.sub(Uc)}reflect(t){return this.sub(Uc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(We(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Uc=new I,cf=new be,wn=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Rn):Rn.fromBufferAttribute(s,o),Rn.applyMatrix4(t.matrixWorld),this.expandByPoint(Rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wo.copy(n.boundingBox)),wo.applyMatrix4(t.matrixWorld),this.union(wo)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Rn),Rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Rr),bo.subVectors(this.max,Rr),Is.subVectors(t.a,Rr),Ps.subVectors(t.b,Rr),Ls.subVectors(t.c,Rr),Pi.subVectors(Ps,Is),Li.subVectors(Ls,Ps),Qi.subVectors(Is,Ls);let e=[0,-Pi.z,Pi.y,0,-Li.z,Li.y,0,-Qi.z,Qi.y,Pi.z,0,-Pi.x,Li.z,0,-Li.x,Qi.z,0,-Qi.x,-Pi.y,Pi.x,0,-Li.y,Li.x,0,-Qi.y,Qi.x,0];return!kc(e,Is,Ps,Ls,bo)||(e=[1,0,0,0,1,0,0,0,1],!kc(e,Is,Ps,Ls,bo))?!1:(So.crossVectors(Pi,Li),e=[So.x,So.y,So.z],kc(e,Is,Ps,Ls,bo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ei),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ei=[new I,new I,new I,new I,new I,new I,new I,new I],Rn=new I,wo=new wn,Is=new I,Ps=new I,Ls=new I,Pi=new I,Li=new I,Qi=new I,Rr=new I,bo=new I,So=new I,ts=new I;function kc(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){ts.fromArray(r,s);let a=i.x*Math.abs(ts.x)+i.y*Math.abs(ts.y)+i.z*Math.abs(ts.z),c=t.dot(ts),l=e.dot(ts),u=n.dot(ts);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var t0=new wn,Cr=new I,Fc=new I,hn=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):t0.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Cr.subVectors(t,this.center);let e=Cr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Cr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Cr.copy(t.center).add(Fc)),this.expandByPoint(Cr.copy(t.center).sub(Fc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ni=new I,zc=new I,To=new I,Di=new I,Oc=new I,Eo=new I,Bc=new I,ir=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ni)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ni.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ni.copy(this.origin).addScaledVector(this.direction,e),ni.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){zc.copy(t).add(e).multiplyScalar(.5),To.copy(e).sub(t).normalize(),Di.copy(this.origin).sub(zc);let s=t.distanceTo(e)*.5,o=-this.direction.dot(To),a=Di.dot(this.direction),c=-Di.dot(To),l=Di.lengthSq(),u=Math.abs(1-o*o),f,d,h,g;if(u>0)if(f=o*c-a,d=o*a-c,g=s*u,f>=0)if(d>=-g)if(d<=g){let v=1/u;f*=v,d*=v,h=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*c)+l;else d=-s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*c)+l;else d<=-g?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-c),s),h=-f*f+d*(d+2*c)+l):d<=g?(f=0,d=Math.min(Math.max(-s,-c),s),h=d*(d+2*c)+l):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-c),s),h=-f*f+d*(d+2*c)+l);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(zc).addScaledVector(To,d),h}intersectSphere(t,e){ni.subVectors(t.center,this.origin);let n=ni.dot(this.direction),i=ni.dot(ni)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),u>=0?(s=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(s=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),f>=0?(a=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ni)!==null}intersectTriangle(t,e,n,i,s){Oc.subVectors(e,t),Eo.subVectors(n,t),Bc.crossVectors(Oc,Eo);let o=this.direction.dot(Bc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Di.subVectors(this.origin,t);let c=a*this.direction.dot(Eo.crossVectors(Di,Eo));if(c<0)return null;let l=a*this.direction.dot(Oc.cross(Di));if(l<0||c+l>o)return null;let u=-a*Di.dot(Bc);return u<0?null:this.at(u/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},At=class r{constructor(t,e,n,i,s,o,a,c,l,u,f,d,h,g,v,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,c,l,u,f,d,h,g,v,m)}set(t,e,n,i,s,o,a,c,l,u,f,d,h,g,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=f,p[14]=d,p[3]=h,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Ds.setFromMatrixColumn(t,0).length(),s=1/Ds.setFromMatrixColumn(t,1).length(),o=1/Ds.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let d=o*u,h=o*f,g=a*u,v=a*f;e[0]=c*u,e[4]=-c*f,e[8]=l,e[1]=h+g*l,e[5]=d-v*l,e[9]=-a*c,e[2]=v-d*l,e[6]=g+h*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*u,h=c*f,g=l*u,v=l*f;e[0]=d+v*a,e[4]=g*a-h,e[8]=o*l,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=h*a-g,e[6]=v+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*u,h=c*f,g=l*u,v=l*f;e[0]=d-v*a,e[4]=-o*f,e[8]=g+h*a,e[1]=h+g*a,e[5]=o*u,e[9]=v-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*u,h=o*f,g=a*u,v=a*f;e[0]=c*u,e[4]=g*l-h,e[8]=d*l+v,e[1]=c*f,e[5]=v*l+d,e[9]=h*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,h=o*l,g=a*c,v=a*l;e[0]=c*u,e[4]=v-d*f,e[8]=g*f+h,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=h*f+g,e[10]=d-v*f}else if(t.order==="XZY"){let d=o*c,h=o*l,g=a*c,v=a*l;e[0]=c*u,e[4]=-f,e[8]=l*u,e[1]=d*f+v,e[5]=o*u,e[9]=h*f-g,e[2]=g*f-h,e[6]=a*u,e[10]=v*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(e0,t,n0)}lookAt(t,e,n){let i=this.elements;return on.subVectors(t,e),on.lengthSq()===0&&(on.z=1),on.normalize(),Ni.crossVectors(n,on),Ni.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),Ni.crossVectors(n,on)),Ni.normalize(),Ao.crossVectors(on,Ni),i[0]=Ni.x,i[4]=Ao.x,i[8]=on.x,i[1]=Ni.y,i[5]=Ao.y,i[9]=on.y,i[2]=Ni.z,i[6]=Ao.z,i[10]=on.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],d=n[9],h=n[13],g=n[2],v=n[6],m=n[10],p=n[14],x=n[3],_=n[7],y=n[11],A=n[15],S=i[0],T=i[4],R=i[8],w=i[12],M=i[1],P=i[5],L=i[9],z=i[13],G=i[2],Y=i[6],q=i[10],Q=i[14],W=i[3],st=i[7],pt=i[11],wt=i[15];return s[0]=o*S+a*M+c*G+l*W,s[4]=o*T+a*P+c*Y+l*st,s[8]=o*R+a*L+c*q+l*pt,s[12]=o*w+a*z+c*Q+l*wt,s[1]=u*S+f*M+d*G+h*W,s[5]=u*T+f*P+d*Y+h*st,s[9]=u*R+f*L+d*q+h*pt,s[13]=u*w+f*z+d*Q+h*wt,s[2]=g*S+v*M+m*G+p*W,s[6]=g*T+v*P+m*Y+p*st,s[10]=g*R+v*L+m*q+p*pt,s[14]=g*w+v*z+m*Q+p*wt,s[3]=x*S+_*M+y*G+A*W,s[7]=x*T+_*P+y*Y+A*st,s[11]=x*R+_*L+y*q+A*pt,s[15]=x*w+_*z+y*Q+A*wt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],f=t[6],d=t[10],h=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+s*c*f-i*l*f-s*a*d+n*l*d+i*a*h-n*c*h)+v*(+e*c*h-e*l*d+s*o*d-i*o*h+i*l*u-s*c*u)+m*(+e*l*f-e*a*h-s*o*f+n*o*h+s*a*u-n*l*u)+p*(-i*a*u-e*c*f+e*a*d+i*o*f-n*o*d+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=t[9],d=t[10],h=t[11],g=t[12],v=t[13],m=t[14],p=t[15],x=f*m*l-v*d*l+v*c*h-a*m*h-f*c*p+a*d*p,_=g*d*l-u*m*l-g*c*h+o*m*h+u*c*p-o*d*p,y=u*v*l-g*f*l+g*a*h-o*v*h-u*a*p+o*f*p,A=g*f*c-u*v*c-g*a*d+o*v*d+u*a*m-o*f*m,S=e*x+n*_+i*y+s*A;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return t[0]=x*T,t[1]=(v*d*s-f*m*s-v*i*h+n*m*h+f*i*p-n*d*p)*T,t[2]=(a*m*s-v*c*s+v*i*l-n*m*l-a*i*p+n*c*p)*T,t[3]=(f*c*s-a*d*s-f*i*l+n*d*l+a*i*h-n*c*h)*T,t[4]=_*T,t[5]=(u*m*s-g*d*s+g*i*h-e*m*h-u*i*p+e*d*p)*T,t[6]=(g*c*s-o*m*s-g*i*l+e*m*l+o*i*p-e*c*p)*T,t[7]=(o*d*s-u*c*s+u*i*l-e*d*l-o*i*h+e*c*h)*T,t[8]=y*T,t[9]=(g*f*s-u*v*s-g*n*h+e*v*h+u*n*p-e*f*p)*T,t[10]=(o*v*s-g*a*s+g*n*l-e*v*l-o*n*p+e*a*p)*T,t[11]=(u*a*s-o*f*s-u*n*l+e*f*l+o*n*h-e*a*h)*T,t[12]=A*T,t[13]=(u*v*i-g*f*i+g*n*d-e*v*d-u*n*m+e*f*m)*T,t[14]=(g*a*i-o*v*i-g*n*c+e*v*c+o*n*m-e*a*m)*T,t[15]=(o*f*i-u*a*i+u*n*c-e*f*c-o*n*d+e*a*d)*T,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,u=o+o,f=a+a,d=s*l,h=s*u,g=s*f,v=o*u,m=o*f,p=a*f,x=c*l,_=c*u,y=c*f,A=n.x,S=n.y,T=n.z;return i[0]=(1-(v+p))*A,i[1]=(h+y)*A,i[2]=(g-_)*A,i[3]=0,i[4]=(h-y)*S,i[5]=(1-(d+p))*S,i[6]=(m+x)*S,i[7]=0,i[8]=(g+_)*T,i[9]=(m-x)*T,i[10]=(1-(d+v))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=Ds.set(i[0],i[1],i[2]).length(),o=Ds.set(i[4],i[5],i[6]).length(),a=Ds.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Cn.copy(this);let l=1/s,u=1/o,f=1/a;return Cn.elements[0]*=l,Cn.elements[1]*=l,Cn.elements[2]*=l,Cn.elements[4]*=u,Cn.elements[5]*=u,Cn.elements[6]*=u,Cn.elements[8]*=f,Cn.elements[9]*=f,Cn.elements[10]*=f,e.setFromRotationMatrix(Cn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=fi){let c=this.elements,l=2*s/(e-t),u=2*s/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i),h,g;if(a===fi)h=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===ta)h=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=fi){let c=this.elements,l=1/(e-t),u=1/(n-i),f=1/(o-s),d=(e+t)*l,h=(n+i)*u,g,v;if(a===fi)g=(o+s)*f,v=-2*f;else if(a===ta)g=s*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-h,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ds=new I,Cn=new At,e0=new I(0,0,0),n0=new I(1,1,1),Ni=new I,Ao=new I,on=new I,lf=new At,hf=new be,nn=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],f=i[2],d=i[6],h=i[10];switch(e){case"XYZ":this._y=Math.asin(We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-We(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(We(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-We(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(We(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return lf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hf.setFromEuler(this),this.setFromQuaternion(hf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nn.DEFAULT_ORDER="XYZ";var ia=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},i0=0,uf=new I,Ns=new be,ii=new At,Ro=new I,Ir=new I,s0=new I,r0=new be,ff=new I(1,0,0),df=new I(0,1,0),pf=new I(0,0,1),mf={type:"added"},o0={type:"removed"},Us={type:"childadded",child:null},Hc={type:"childremoved",child:null},ye=class r extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=Dn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new I,e=new nn,n=new be,i=new I(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new At},normalMatrix:{value:new Gt}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.premultiply(Ns),this}rotateX(t){return this.rotateOnAxis(ff,t)}rotateY(t){return this.rotateOnAxis(df,t)}rotateZ(t){return this.rotateOnAxis(pf,t)}translateOnAxis(t,e){return uf.copy(t).applyQuaternion(this.quaternion),this.position.add(uf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ff,t)}translateY(t){return this.translateOnAxis(df,t)}translateZ(t){return this.translateOnAxis(pf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ro.copy(t):Ro.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(Ir,Ro,this.up):ii.lookAt(Ro,Ir,this.up),this.quaternion.setFromRotationMatrix(ii),i&&(ii.extractRotation(i.matrixWorld),Ns.setFromRotationMatrix(ii),this.quaternion.premultiply(Ns.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(mf),Us.child=t,this.dispatchEvent(Us),Us.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(o0),Hc.child=t,this.dispatchEvent(Hc),Hc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ii.multiply(t.parent.matrixWorld)),t.applyMatrix4(ii),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(mf),Us.child=t,this.dispatchEvent(Us),Us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,t,s0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,r0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];s(t.shapes,f)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(s(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),f=o(t.shapes),d=o(t.skeletons),h=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};ye.DEFAULT_UP=new I(0,1,0);ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var In=new I,si=new I,Vc=new I,ri=new I,ks=new I,Fs=new I,gf=new I,Gc=new I,Wc=new I,qc=new I,Xc=new Qt,Yc=new Qt,Kc=new Qt,os=class r{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),In.subVectors(t,e),i.cross(In);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){In.subVectors(i,e),si.subVectors(n,e),Vc.subVectors(t,e);let o=In.dot(In),a=In.dot(si),c=In.dot(Vc),l=si.dot(si),u=si.dot(Vc),f=o*l-a*a;if(f===0)return s.set(0,0,0),null;let d=1/f,h=(l*c-a*u)*d,g=(o*u-a*c)*d;return s.set(1-h-g,g,h)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(t,e,n,i,s,o,a,c){return this.getBarycoord(t,e,n,i,ri)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ri.x),c.addScaledVector(o,ri.y),c.addScaledVector(a,ri.z),c)}static getInterpolatedAttribute(t,e,n,i,s,o){return Xc.setScalar(0),Yc.setScalar(0),Kc.setScalar(0),Xc.fromBufferAttribute(t,e),Yc.fromBufferAttribute(t,n),Kc.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Xc,s.x),o.addScaledVector(Yc,s.y),o.addScaledVector(Kc,s.z),o}static isFrontFacing(t,e,n,i){return In.subVectors(n,e),si.subVectors(t,e),In.cross(si).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),si.subVectors(this.a,this.b),In.cross(si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;ks.subVectors(i,n),Fs.subVectors(s,n),Gc.subVectors(t,n);let c=ks.dot(Gc),l=Fs.dot(Gc);if(c<=0&&l<=0)return e.copy(n);Wc.subVectors(t,i);let u=ks.dot(Wc),f=Fs.dot(Wc);if(u>=0&&f<=u)return e.copy(i);let d=c*f-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(ks,o);qc.subVectors(t,s);let h=ks.dot(qc),g=Fs.dot(qc);if(g>=0&&h<=g)return e.copy(s);let v=h*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Fs,a);let m=u*g-h*f;if(m<=0&&f-u>=0&&h-g>=0)return gf.subVectors(s,i),a=(f-u)/(f-u+(h-g)),e.copy(i).addScaledVector(gf,a);let p=1/(m+v+d);return o=v*p,a=d*p,e.copy(n).addScaledVector(ks,o).addScaledVector(Fs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ad={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},Co={h:0,s:0,l:0};function Zc(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var Ct=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Zt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Zt.workingColorSpace){if(t=Ch(t,1),e=We(e,0,1),n=We(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Zc(o,s,t+1/3),this.g=Zc(o,s,t),this.b=Zc(o,s,t-1/3)}return Zt.toWorkingColorSpace(this,i),this}setStyle(t,e=Ne){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){let n=Ad[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=di(t.r),this.g=di(t.g),this.b=di(t.b),this}copyLinearToSRGB(t){return this.r=Ys(t.r),this.g=Ys(t.g),this.b=Ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return Zt.fromWorkingColorSpace(Ye.copy(this),t),Math.round(We(Ye.r*255,0,255))*65536+Math.round(We(Ye.g*255,0,255))*256+Math.round(We(Ye.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.fromWorkingColorSpace(Ye.copy(this),e);let n=Ye.r,i=Ye.g,s=Ye.b,o=Math.max(n,i,s),a=Math.min(n,i,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(i-s)/f+(i<s?6:0);break;case i:c=(s-n)/f+2;break;case s:c=(n-i)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Zt.workingColorSpace){return Zt.fromWorkingColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=Ne){Zt.fromWorkingColorSpace(Ye.copy(this),t);let e=Ye.r,n=Ye.g,i=Ye.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ui),this.setHSL(Ui.h+t,Ui.s+e,Ui.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ui),t.getHSL(Co);let n=Br(Ui.h,Co.h,e),i=Br(Ui.s,Co.s,e),s=Br(Ui.l,Co.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ye=new Ct;Ct.NAMES=Ad;var a0=0,un=class extends Oi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=Dn(),this.name="",this.blending=qs,this.side=Gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hl,this.blendDst=pi,this.blendEquation=li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ju,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rs,this.stencilZFail=Rs,this.stencilZPass=Rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qs&&(n.blending=this.blending),this.side!==Gn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==hl&&(n.blendSrc=this.blendSrc),this.blendDst!==pi&&(n.blendDst=this.blendDst),this.blendEquation!==li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ju&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Rs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Rs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Rs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Wn=class extends un{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=fd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},hi=c0();function c0(){let r=new ArrayBuffer(4),t=new Float32Array(r),e=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,s[c]=l|u}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:o,offsetTable:a}}function l0(r){Math.abs(r)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),r=We(r,-65504,65504),hi.floatView[0]=r;let t=hi.uint32View[0],e=t>>23&511;return hi.baseTable[e]+((t&8388607)>>hi.shiftTable[e])}function h0(r){let t=r>>10;return hi.uint32View[0]=hi.mantissaTable[hi.offsetTable[t]+(r&1023)]+hi.exponentTable[t],hi.floatView[0]}var Ih={toHalfFloat:l0,fromHalfFloat:h0},Pe=new I,Io=new Rt,zt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xl,this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Io.fromBufferAttribute(this,e),Io.applyMatrix3(t),this.setXY(e,Io.x,Io.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Pn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Pn(e,this.array)),e}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Pn(e,this.array)),e}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Pn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Pn(e,this.array)),e}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),i=fe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),i=fe(i,this.array),s=fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Xl&&(t.usage=this.usage),t}};var sa=class extends zt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ra=class extends zt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var se=class extends zt{constructor(t,e,n){super(new Float32Array(t),e,n)}},u0=0,_n=new At,$c=new ye,zs=new I,an=new wn,Pr=new wn,ze=new I,oe=class r extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=Dn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ed(t)?ra:sa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Gt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return _n.makeRotationFromQuaternion(t),this.applyMatrix4(_n),this}rotateX(t){return _n.makeRotationX(t),this.applyMatrix4(_n),this}rotateY(t){return _n.makeRotationY(t),this.applyMatrix4(_n),this}rotateZ(t){return _n.makeRotationZ(t),this.applyMatrix4(_n),this}translate(t,e,n){return _n.makeTranslation(t,e,n),this.applyMatrix4(_n),this}scale(t,e,n){return _n.makeScale(t,e,n),this.applyMatrix4(_n),this}lookAt(t){return $c.lookAt(t),$c.updateMatrix(),this.applyMatrix4($c.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new se(n,3))}else{for(let n=0,i=e.count;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];an.setFromBufferAttribute(s),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(an.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Pr.setFromBufferAttribute(a),this.morphTargetsRelative?(ze.addVectors(an.min,Pr.min),an.expandByPoint(ze),ze.addVectors(an.max,Pr.max),an.expandByPoint(ze)):(an.expandByPoint(Pr.min),an.expandByPoint(Pr.max))}an.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)ze.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(ze));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)ze.fromBufferAttribute(a,l),c&&(zs.fromBufferAttribute(t,l),ze.add(zs)),i=Math.max(i,n.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new zt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new I,c[R]=new I;let l=new I,u=new I,f=new I,d=new Rt,h=new Rt,g=new Rt,v=new I,m=new I;function p(R,w,M){l.fromBufferAttribute(n,R),u.fromBufferAttribute(n,w),f.fromBufferAttribute(n,M),d.fromBufferAttribute(s,R),h.fromBufferAttribute(s,w),g.fromBufferAttribute(s,M),u.sub(l),f.sub(l),h.sub(d),g.sub(d);let P=1/(h.x*g.y-g.x*h.y);isFinite(P)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(f,-h.y).multiplyScalar(P),m.copy(f).multiplyScalar(h.x).addScaledVector(u,-g.x).multiplyScalar(P),a[R].add(v),a[w].add(v),a[M].add(v),c[R].add(m),c[w].add(m),c[M].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let R=0,w=x.length;R<w;++R){let M=x[R],P=M.start,L=M.count;for(let z=P,G=P+L;z<G;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let _=new I,y=new I,A=new I,S=new I;function T(R){A.fromBufferAttribute(i,R),S.copy(A);let w=a[R];_.copy(w),_.sub(A.multiplyScalar(A.dot(w))).normalize(),y.crossVectors(S,w);let P=y.dot(c[R])<0?-1:1;o.setXYZW(R,_.x,_.y,_.z,P)}for(let R=0,w=x.length;R<w;++R){let M=x[R],P=M.start,L=M.count;for(let z=P,G=P+L;z<G;z+=3)T(t.getX(z+0)),T(t.getX(z+1)),T(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new zt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);let i=new I,s=new I,o=new I,a=new I,c=new I,l=new I,u=new I,f=new I;if(t)for(let d=0,h=t.count;d<h;d+=3){let g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),u.subVectors(o,s),f.subVectors(i,s),u.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,h=e.count;d<h;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,s),f.subVectors(i,s),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ze.fromBufferAttribute(t,e),ze.normalize(),t.setXYZ(e,ze.x,ze.y,ze.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,f=a.normalized,d=new l.constructor(c.length*u),h=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?h=c[v]*a.data.stride+a.offset:h=c[v]*u;for(let p=0;p<u;p++)d[g++]=l[h++]}return new zt(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,f=l.length;u<f;u++){let d=l[u],h=t(d,n);c.push(h)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,d=l.length;f<d;f++){let h=l[f];u.push(h.toJSON(t.data))}u.length>0&&(i[c]=u,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let l in i){let u=i[l];this.setAttribute(l,u.clone(e))}let s=t.morphAttributes;for(let l in s){let u=[],f=s[l];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vf=new At,es=new ir,Po=new hn,xf=new I,Lo=new I,Do=new I,No=new I,jc=new I,Uo=new I,yf=new I,ko=new I,It=class extends ye{constructor(t=new oe,e=new Wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){Uo.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],f=s[c];u!==0&&(jc.fromBufferAttribute(f,t),o?Uo.addScaledVector(jc,u):Uo.addScaledVector(jc.sub(e),u))}e.add(Uo)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(s),es.copy(t.ray).recast(t.near),!(Po.containsPoint(es.origin)===!1&&(es.intersectSphere(Po,xf)===null||es.origin.distanceToSquared(xf)>(t.far-t.near)**2))&&(vf.copy(s).invert(),es.copy(t.ray).applyMatrix4(vf),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=o[m.materialIndex],x=Math.max(m.start,h.start),_=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let y=x,A=_;y<A;y+=3){let S=a.getX(y),T=a.getX(y+1),R=a.getX(y+2);i=Fo(this,p,t,n,l,u,f,S,T,R),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,h.start),v=Math.min(a.count,h.start+h.count);for(let m=g,p=v;m<p;m+=3){let x=a.getX(m),_=a.getX(m+1),y=a.getX(m+2);i=Fo(this,o,t,n,l,u,f,x,_,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=o[m.materialIndex],x=Math.max(m.start,h.start),_=Math.min(c.count,Math.min(m.start+m.count,h.start+h.count));for(let y=x,A=_;y<A;y+=3){let S=y,T=y+1,R=y+2;i=Fo(this,p,t,n,l,u,f,S,T,R),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,h.start),v=Math.min(c.count,h.start+h.count);for(let m=g,p=v;m<p;m+=3){let x=m,_=m+1,y=m+2;i=Fo(this,o,t,n,l,u,f,x,_,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function f0(r,t,e,n,i,s,o,a){let c;if(t.side===Ze?c=n.intersectTriangle(o,s,i,!0,a):c=n.intersectTriangle(i,s,o,t.side===Gn,a),c===null)return null;ko.copy(a),ko.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo(ko);return l<e.near||l>e.far?null:{distance:l,point:ko.clone(),object:r}}function Fo(r,t,e,n,i,s,o,a,c,l){r.getVertexPosition(a,Lo),r.getVertexPosition(c,Do),r.getVertexPosition(l,No);let u=f0(r,t,e,n,Lo,Do,No,yf);if(u){let f=new I;os.getBarycoord(yf,Lo,Do,No,f),i&&(u.uv=os.getInterpolatedAttribute(i,a,c,l,f,new Rt)),s&&(u.uv1=os.getInterpolatedAttribute(s,a,c,l,f,new Rt)),o&&(u.normal=os.getInterpolatedAttribute(o,a,c,l,f,new I),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new I,materialIndex:0};os.getNormal(Lo,Do,No,d.normal),u.face=d,u.barycoord=f}return u}var fn=class r extends oe{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],f=[],d=0,h=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(u,3)),this.setAttribute("uv",new se(f,2));function g(v,m,p,x,_,y,A,S,T,R,w){let M=y/T,P=A/R,L=y/2,z=A/2,G=S/2,Y=T+1,q=R+1,Q=0,W=0,st=new I;for(let pt=0;pt<q;pt++){let wt=pt*P-z;for(let Bt=0;Bt<Y;Bt++){let he=Bt*M-L;st[v]=he*x,st[m]=wt*_,st[p]=G,l.push(st.x,st.y,st.z),st[v]=0,st[m]=0,st[p]=S>0?1:-1,u.push(st.x,st.y,st.z),f.push(Bt/T),f.push(1-pt/R),Q+=1}}for(let pt=0;pt<R;pt++)for(let wt=0;wt<T;wt++){let Bt=d+wt+Y*pt,he=d+wt+Y*(pt+1),K=d+(wt+1)+Y*(pt+1),tt=d+(wt+1)+Y*pt;c.push(Bt,he,tt),c.push(he,K,tt),W+=6}a.addGroup(h,W,w),h+=W,d+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function sr(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function je(r){let t={};for(let e=0;e<r.length;e++){let n=sr(r[e]);for(let i in n)t[i]=n[i]}return t}function d0(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Rd(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}var p0={clone:sr,merge:je},m0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,g0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ot=class extends un{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=m0,this.fragmentShader=g0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=sr(t.uniforms),this.uniformsGroups=d0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},oa=class extends ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=fi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ki=new I,_f=new Rt,Mf=new Rt,Re=class extends oa{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=nr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Or*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(Or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ki.x,ki.y).multiplyScalar(-t/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ki.x,ki.y).multiplyScalar(-t/ki.z)}getViewSize(t,e){return this.getViewBounds(t,_f,Mf),e.subVectors(Mf,_f)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Or*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Os=-90,Bs=1,Zl=class extends ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Re(Os,Bs,t,e);i.layers=this.layers,this.add(i);let s=new Re(Os,Bs,t,e);s.layers=this.layers,this.add(s);let o=new Re(Os,Bs,t,e);o.layers=this.layers,this.add(o);let a=new Re(Os,Bs,t,e);a.layers=this.layers,this.add(a);let c=new Re(Os,Bs,t,e);c.layers=this.layers,this.add(c);let l=new Re(Os,Bs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,c]=e;for(let l of e)this.remove(l);if(t===fi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ta)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,u),t.setRenderTarget(f,d,h),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},aa=class extends Be{constructor(t,e,n,i,s,o,a,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:$s,super(t,e,n,i,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$l=class extends Je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new aa(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:xe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new fn(5,5,5),s=new Ot({name:"CubemapFromEquirect",uniforms:sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:Hn});s.uniforms.tEquirect.value=e;let o=new It(i,s),a=e.minFilter;return e.minFilter===cn&&(e.minFilter=xe),new Zl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}},Jc=new I,v0=new I,x0=new Gt,ci=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Jc.subVectors(n,e).cross(v0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Jc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||x0.getNormalMatrix(t),i=this.coplanarPoint(Jc).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ns=new hn,zo=new I,cs=class{constructor(t=new ci,e=new ci,n=new ci,i=new ci,s=new ci,o=new ci){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fi){let n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],c=i[3],l=i[4],u=i[5],f=i[6],d=i[7],h=i[8],g=i[9],v=i[10],m=i[11],p=i[12],x=i[13],_=i[14],y=i[15];if(n[0].setComponents(c-s,d-l,m-h,y-p).normalize(),n[1].setComponents(c+s,d+l,m+h,y+p).normalize(),n[2].setComponents(c+o,d+u,m+g,y+x).normalize(),n[3].setComponents(c-o,d-u,m-g,y-x).normalize(),n[4].setComponents(c-a,d-f,m-v,y-_).normalize(),e===fi)n[5].setComponents(c+a,d+f,m+v,y+_).normalize();else if(e===ta)n[5].setComponents(a,f,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(t){return ns.center.set(0,0,0),ns.radius=.7071067811865476,ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(zo.x=i.normal.x>0?t.max.x:t.min.x,zo.y=i.normal.y>0?t.max.y:t.min.y,zo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(zo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Cd(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function y0(r){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,f=l.byteLength,d=r.createBuffer();r.bindBuffer(c,d),r.bufferData(c,l,u),a.onUploadCallback();let h;if(l instanceof Float32Array)h=r.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?h=r.HALF_FLOAT:h=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=r.SHORT;else if(l instanceof Uint32Array)h=r.UNSIGNED_INT;else if(l instanceof Int32Array)h=r.INT;else if(l instanceof Int8Array)h=r.BYTE;else if(l instanceof Uint8Array)h=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let u=c.array,f=c.updateRanges;if(r.bindBuffer(l,a),f.length===0)r.bufferSubData(l,0,u);else{f.sort((h,g)=>h.start-g.start);let d=0;for(let h=1;h<f.length;h++){let g=f[d],v=f[h];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,f[d]=v)}f.length=d+1;for(let h=0,g=f.length;h<g;h++){let v=f[h];r.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(r.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:s,update:o}}var He=class r extends oe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,f=t/a,d=e/c,h=[],g=[],v=[],m=[];for(let p=0;p<u;p++){let x=p*d-o;for(let _=0;_<l;_++){let y=_*f-s;g.push(y,-x,0),v.push(0,0,1),m.push(_/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<a;x++){let _=x+l*p,y=x+l*(p+1),A=x+1+l*(p+1),S=x+1+l*p;h.push(_,y,S),h.push(y,A,S)}this.setIndex(h),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(v,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},_0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,M0=`#ifdef USE_ALPHAHASH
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
#endif`,w0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,b0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,S0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,T0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,E0=`#ifdef USE_AOMAP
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
#endif`,A0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,R0=`#ifdef USE_BATCHING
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
#endif`,C0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,I0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,P0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,L0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,D0=`#ifdef USE_IRIDESCENCE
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
#endif`,N0=`#ifdef USE_BUMPMAP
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
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,O0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,B0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,H0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,V0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,G0=`#define PI 3.141592653589793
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
} // validated`,W0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,q0=`vec3 transformedNormal = objectNormal;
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
#endif`,X0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Y0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,K0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Z0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$0="gl_FragColor = linearToOutputTexel( gl_FragColor );",j0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,J0=`#ifdef USE_ENVMAP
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
#endif`,Q0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,tg=`#ifdef USE_ENVMAP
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
#endif`,eg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ng=`#ifdef USE_ENVMAP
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
#endif`,ig=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,og=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ag=`#ifdef USE_GRADIENTMAP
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
}`,cg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ug=`uniform bool receiveShadow;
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
#endif`,fg=`#ifdef USE_ENVMAP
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
#endif`,dg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vg=`PhysicalMaterial material;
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
#endif`,xg=`struct PhysicalMaterial {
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
}`,yg=`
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
#endif`,_g=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Eg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ag=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cg=`#if defined( USE_POINTS_UV )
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
#endif`,Ig=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ng=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ug=`#ifdef USE_MORPHTARGETS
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
#endif`,kg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vg=`#ifdef USE_NORMALMAP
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
#endif`,Gg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$g=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ev=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sv=`float getShadowMask() {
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
}`,rv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ov=`#ifdef USE_SKINNING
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
#endif`,av=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cv=`#ifdef USE_SKINNING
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
#endif`,lv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dv=`#ifdef USE_TRANSMISSION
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
#endif`,pv=`#ifdef USE_TRANSMISSION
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
#endif`,mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_v=`uniform sampler2D t2D;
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
}`,Mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tv=`#include <common>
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
}`,Ev=`#if DEPTH_PACKING == 3200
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
}`,Av=`#define DISTANCE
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
}`,Rv=`#define DISTANCE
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
}`,Cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Iv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pv=`uniform float scale;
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
}`,Lv=`uniform vec3 diffuse;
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
}`,Dv=`#include <common>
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
}`,Nv=`uniform vec3 diffuse;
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
}`,Uv=`#define LAMBERT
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
}`,kv=`#define LAMBERT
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
}`,Fv=`#define MATCAP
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
}`,zv=`#define MATCAP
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
}`,Ov=`#define NORMAL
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
}`,Bv=`#define NORMAL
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
}`,Hv=`#define PHONG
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
}`,Vv=`#define PHONG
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
}`,Gv=`#define STANDARD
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
}`,Wv=`#define STANDARD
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
}`,qv=`#define TOON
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
}`,Xv=`#define TOON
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
}`,Yv=`uniform float size;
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
}`,Kv=`uniform vec3 diffuse;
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
}`,Zv=`#include <common>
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
}`,$v=`uniform vec3 color;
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
}`,jv=`uniform float rotation;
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
}`,Jv=`uniform vec3 diffuse;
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
}`,kt={alphahash_fragment:_0,alphahash_pars_fragment:M0,alphamap_fragment:w0,alphamap_pars_fragment:b0,alphatest_fragment:S0,alphatest_pars_fragment:T0,aomap_fragment:E0,aomap_pars_fragment:A0,batching_pars_vertex:R0,batching_vertex:C0,begin_vertex:I0,beginnormal_vertex:P0,bsdfs:L0,iridescence_fragment:D0,bumpmap_pars_fragment:N0,clipping_planes_fragment:U0,clipping_planes_pars_fragment:k0,clipping_planes_pars_vertex:F0,clipping_planes_vertex:z0,color_fragment:O0,color_pars_fragment:B0,color_pars_vertex:H0,color_vertex:V0,common:G0,cube_uv_reflection_fragment:W0,defaultnormal_vertex:q0,displacementmap_pars_vertex:X0,displacementmap_vertex:Y0,emissivemap_fragment:K0,emissivemap_pars_fragment:Z0,colorspace_fragment:$0,colorspace_pars_fragment:j0,envmap_fragment:J0,envmap_common_pars_fragment:Q0,envmap_pars_fragment:tg,envmap_pars_vertex:eg,envmap_physical_pars_fragment:fg,envmap_vertex:ng,fog_vertex:ig,fog_pars_vertex:sg,fog_fragment:rg,fog_pars_fragment:og,gradientmap_pars_fragment:ag,lightmap_pars_fragment:cg,lights_lambert_fragment:lg,lights_lambert_pars_fragment:hg,lights_pars_begin:ug,lights_toon_fragment:dg,lights_toon_pars_fragment:pg,lights_phong_fragment:mg,lights_phong_pars_fragment:gg,lights_physical_fragment:vg,lights_physical_pars_fragment:xg,lights_fragment_begin:yg,lights_fragment_maps:_g,lights_fragment_end:Mg,logdepthbuf_fragment:wg,logdepthbuf_pars_fragment:bg,logdepthbuf_pars_vertex:Sg,logdepthbuf_vertex:Tg,map_fragment:Eg,map_pars_fragment:Ag,map_particle_fragment:Rg,map_particle_pars_fragment:Cg,metalnessmap_fragment:Ig,metalnessmap_pars_fragment:Pg,morphinstance_vertex:Lg,morphcolor_vertex:Dg,morphnormal_vertex:Ng,morphtarget_pars_vertex:Ug,morphtarget_vertex:kg,normal_fragment_begin:Fg,normal_fragment_maps:zg,normal_pars_fragment:Og,normal_pars_vertex:Bg,normal_vertex:Hg,normalmap_pars_fragment:Vg,clearcoat_normal_fragment_begin:Gg,clearcoat_normal_fragment_maps:Wg,clearcoat_pars_fragment:qg,iridescence_pars_fragment:Xg,opaque_fragment:Yg,packing:Kg,premultiplied_alpha_fragment:Zg,project_vertex:$g,dithering_fragment:jg,dithering_pars_fragment:Jg,roughnessmap_fragment:Qg,roughnessmap_pars_fragment:tv,shadowmap_pars_fragment:ev,shadowmap_pars_vertex:nv,shadowmap_vertex:iv,shadowmask_pars_fragment:sv,skinbase_vertex:rv,skinning_pars_vertex:ov,skinning_vertex:av,skinnormal_vertex:cv,specularmap_fragment:lv,specularmap_pars_fragment:hv,tonemapping_fragment:uv,tonemapping_pars_fragment:fv,transmission_fragment:dv,transmission_pars_fragment:pv,uv_pars_fragment:mv,uv_pars_vertex:gv,uv_vertex:vv,worldpos_vertex:xv,background_vert:yv,background_frag:_v,backgroundCube_vert:Mv,backgroundCube_frag:wv,cube_vert:bv,cube_frag:Sv,depth_vert:Tv,depth_frag:Ev,distanceRGBA_vert:Av,distanceRGBA_frag:Rv,equirect_vert:Cv,equirect_frag:Iv,linedashed_vert:Pv,linedashed_frag:Lv,meshbasic_vert:Dv,meshbasic_frag:Nv,meshlambert_vert:Uv,meshlambert_frag:kv,meshmatcap_vert:Fv,meshmatcap_frag:zv,meshnormal_vert:Ov,meshnormal_frag:Bv,meshphong_vert:Hv,meshphong_frag:Vv,meshphysical_vert:Gv,meshphysical_frag:Wv,meshtoon_vert:qv,meshtoon_frag:Xv,points_vert:Yv,points_frag:Kv,shadow_vert:Zv,shadow_frag:$v,sprite_vert:jv,sprite_frag:Jv},rt={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},Bn={basic:{uniforms:je([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:je([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new Ct(0)}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:je([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:je([rt.common,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.roughnessmap,rt.metalnessmap,rt.fog,rt.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:je([rt.common,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.gradientmap,rt.fog,rt.lights,{emissive:{value:new Ct(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:je([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:je([rt.points,rt.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:je([rt.common,rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:je([rt.common,rt.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:je([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:je([rt.sprite,rt.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distanceRGBA:{uniforms:je([rt.common,rt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distanceRGBA_vert,fragmentShader:kt.distanceRGBA_frag},shadow:{uniforms:je([rt.lights,rt.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};Bn.physical={uniforms:je([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};var Oo={r:0,b:0,g:0},is=new nn,Qv=new At;function tx(r,t,e,n,i,s,o){let a=new Ct(0),c=s===!0?0:1,l,u,f=null,d=0,h=null;function g(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?e:t).get(_)),_}function v(x){let _=!1,y=g(x);y===null?p(a,c):y&&y.isColor&&(p(y,1),_=!0);let A=r.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(x,_){let y=g(_);y&&(y.isCubeTexture||y.mapping===wa)?(u===void 0&&(u=new It(new fn(1,1,1),new Ot({name:"BackgroundCubeMaterial",uniforms:sr(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),is.copy(_.backgroundRotation),is.x*=-1,is.y*=-1,is.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Qv.makeRotationFromEuler(is)),u.material.toneMapped=Zt.getTransfer(y.colorSpace)!==pe,(f!==y||d!==y.version||h!==r.toneMapping)&&(u.material.needsUpdate=!0,f=y,d=y.version,h=r.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new It(new He(2,2),new Ot({name:"BackgroundMaterial",uniforms:sr(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Zt.getTransfer(y.colorSpace)!==pe,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||d!==y.version||h!==r.toneMapping)&&(l.material.needsUpdate=!0,f=y,d=y.version,h=r.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,_){x.getRGB(Oo,Rd(r)),n.buffers.color.setClear(Oo.r,Oo.g,Oo.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,p(a,c)},render:v,addToRenderList:m}}function ex(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,o=!1;function a(M,P,L,z,G){let Y=!1,q=f(z,L,P);s!==q&&(s=q,l(s.object)),Y=h(M,z,L,G),Y&&g(M,z,L,G),G!==null&&t.update(G,r.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,y(M,P,L,z),G!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return r.createVertexArray()}function l(M){return r.bindVertexArray(M)}function u(M){return r.deleteVertexArray(M)}function f(M,P,L){let z=L.wireframe===!0,G=n[M.id];G===void 0&&(G={},n[M.id]=G);let Y=G[P.id];Y===void 0&&(Y={},G[P.id]=Y);let q=Y[z];return q===void 0&&(q=d(c()),Y[z]=q),q}function d(M){let P=[],L=[],z=[];for(let G=0;G<e;G++)P[G]=0,L[G]=0,z[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:L,attributeDivisors:z,object:M,attributes:{},index:null}}function h(M,P,L,z){let G=s.attributes,Y=P.attributes,q=0,Q=L.getAttributes();for(let W in Q)if(Q[W].location>=0){let pt=G[W],wt=Y[W];if(wt===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(wt=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(wt=M.instanceColor)),pt===void 0||pt.attribute!==wt||wt&&pt.data!==wt.data)return!0;q++}return s.attributesNum!==q||s.index!==z}function g(M,P,L,z){let G={},Y=P.attributes,q=0,Q=L.getAttributes();for(let W in Q)if(Q[W].location>=0){let pt=Y[W];pt===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(pt=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(pt=M.instanceColor));let wt={};wt.attribute=pt,pt&&pt.data&&(wt.data=pt.data),G[W]=wt,q++}s.attributes=G,s.attributesNum=q,s.index=z}function v(){let M=s.newAttributes;for(let P=0,L=M.length;P<L;P++)M[P]=0}function m(M){p(M,0)}function p(M,P){let L=s.newAttributes,z=s.enabledAttributes,G=s.attributeDivisors;L[M]=1,z[M]===0&&(r.enableVertexAttribArray(M),z[M]=1),G[M]!==P&&(r.vertexAttribDivisor(M,P),G[M]=P)}function x(){let M=s.newAttributes,P=s.enabledAttributes;for(let L=0,z=P.length;L<z;L++)P[L]!==M[L]&&(r.disableVertexAttribArray(L),P[L]=0)}function _(M,P,L,z,G,Y,q){q===!0?r.vertexAttribIPointer(M,P,L,G,Y):r.vertexAttribPointer(M,P,L,z,G,Y)}function y(M,P,L,z){v();let G=z.attributes,Y=L.getAttributes(),q=P.defaultAttributeValues;for(let Q in Y){let W=Y[Q];if(W.location>=0){let st=G[Q];if(st===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(st=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(st=M.instanceColor)),st!==void 0){let pt=st.normalized,wt=st.itemSize,Bt=t.get(st);if(Bt===void 0)continue;let he=Bt.buffer,K=Bt.type,tt=Bt.bytesPerElement,at=K===r.INT||K===r.UNSIGNED_INT||st.gpuType===wh;if(st.isInterleavedBufferAttribute){let it=st.data,Et=it.stride,Lt=st.offset;if(it.isInstancedInterleavedBuffer){for(let Wt=0;Wt<W.locationSize;Wt++)p(W.location+Wt,it.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Wt=0;Wt<W.locationSize;Wt++)m(W.location+Wt);r.bindBuffer(r.ARRAY_BUFFER,he);for(let Wt=0;Wt<W.locationSize;Wt++)_(W.location+Wt,wt/W.locationSize,K,pt,Et*tt,(Lt+wt/W.locationSize*Wt)*tt,at)}else{if(st.isInstancedBufferAttribute){for(let it=0;it<W.locationSize;it++)p(W.location+it,st.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let it=0;it<W.locationSize;it++)m(W.location+it);r.bindBuffer(r.ARRAY_BUFFER,he);for(let it=0;it<W.locationSize;it++)_(W.location+it,wt/W.locationSize,K,pt,wt*tt,wt/W.locationSize*it*tt,at)}}else if(q!==void 0){let pt=q[Q];if(pt!==void 0)switch(pt.length){case 2:r.vertexAttrib2fv(W.location,pt);break;case 3:r.vertexAttrib3fv(W.location,pt);break;case 4:r.vertexAttrib4fv(W.location,pt);break;default:r.vertexAttrib1fv(W.location,pt)}}}}x()}function A(){R();for(let M in n){let P=n[M];for(let L in P){let z=P[L];for(let G in z)u(z[G].object),delete z[G];delete P[L]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;let P=n[M.id];for(let L in P){let z=P[L];for(let G in z)u(z[G].object),delete z[G];delete P[L]}delete n[M.id]}function T(M){for(let P in n){let L=n[P];if(L[M.id]===void 0)continue;let z=L[M.id];for(let G in z)u(z[G].object),delete z[G];delete L[M.id]}}function R(){w(),o=!0,s!==i&&(s=i,l(s.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function nx(r,t,e){let n;function i(l){n=l}function s(l,u){r.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,f){f!==0&&(r.drawArraysInstanced(n,l,u,f),e.update(u,n,f))}function a(l,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let h=0;for(let g=0;g<f;g++)h+=u[g];e.update(h,n,1)}function c(l,u,f,d){if(f===0)return;let h=t.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<l.length;g++)o(l[g],u[g],d[g]);else{h.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,f);let g=0;for(let v=0;v<f;v++)g+=u[v]*d[v];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function ix(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==en&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let R=T===mn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Mn&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Ln&&!R)}function c(T){if(T==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),x=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),_=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,S=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:h,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:A,maxSamples:S}}function sx(r){let t=this,e=null,n=0,i=!1,s=!1,o=new ci,a=new Gt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let h=f.length!==0||d||n!==0||i;return i=d,n=f.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,h){let g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,p=r.get(f);if(!i||g===null||g.length===0||s&&!m)s?u(null):l();else{let x=s?0:n,_=x*4,y=p.clippingState||null;c.value=y,y=u(g,d,_,h);for(let A=0;A!==_;++A)y[A]=e[A];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,d,h,g){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let p=h+v*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,y=h;_!==v;++_,y+=4)o.copy(f[_]).applyMatrix4(x,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function rx(r){let t=new WeakMap;function e(o,a){return a===xl?o.mapping=$s:a===yl&&(o.mapping=js),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===xl||a===yl)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new $l(c.height);return l.fromEquirectangularTexture(r,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var qn=class extends oa{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ws=4,wf=[.125,.215,.35,.446,.526,.582],as=20,Qc=new qn,bf=new Ct,tl=null,el=0,nl=0,il=!1,rs=(1+Math.sqrt(5))/2,Hs=1/rs,Sf=[new I(-rs,Hs,0),new I(rs,Hs,0),new I(-Hs,0,rs),new I(Hs,0,rs),new I(0,rs,-Hs),new I(0,rs,Hs),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],rr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){tl=this._renderer.getRenderTarget(),el=this._renderer.getActiveCubeFace(),nl=this._renderer.getActiveMipmapLevel(),il=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Af(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ef(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(tl,el,nl),this._renderer.xr.enabled=il,t.scissorTest=!1,Bo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===$s||t.mapping===js?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),tl=this._renderer.getRenderTarget(),el=this._renderer.getActiveCubeFace(),nl=this._renderer.getActiveMipmapLevel(),il=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:xe,minFilter:xe,generateMipmaps:!1,type:mn,format:en,colorSpace:Ve,depthBuffer:!1},i=Tf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tf(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ox(s)),this._blurMaterial=ax(s,t,e)}return i}_compileMaterial(t){let e=new It(this._lodPlanes[0],t);this._renderer.compile(e,Qc)}_sceneToCubeUV(t,e,n,i){let a=new Re(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(bf),u.toneMapping=Vn,u.autoClear=!1;let h=new Wn({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1}),g=new It(new fn,h),v=!1,m=t.background;m?m.isColor&&(h.color.copy(m),t.background=null,v=!0):(h.color.copy(bf),v=!0);for(let p=0;p<6;p++){let x=p%3;x===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):x===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let _=this._cubeSize;Bo(i,x*_,p>2?_:0,_,_),u.setRenderTarget(i),v&&u.render(g,a),u.render(t,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===$s||t.mapping===js;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Af()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ef());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new It(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let c=this._cubeSize;Bo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Qc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Sf[(i-s-1)%Sf.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new It(this._lodPlanes[i],l),d=l.uniforms,h=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*as-1),v=s/g,m=isFinite(s)?1+Math.floor(u*v):as;m>as&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${as}`);let p=[],x=0;for(let T=0;T<as;++T){let R=T/v,w=Math.exp(-R*R/2);p.push(w),T===0?x+=w:T<m&&(x+=2*w)}for(let T=0;T<p.length;T++)p[T]=p[T]/x;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;let y=this._sizeLods[i],A=3*y*(i>_-Ws?i-_+Ws:0),S=4*(this._cubeSize-y);Bo(e,A,S,3*y,2*y),c.setRenderTarget(e),c.render(f,Qc)}};function ox(r){let t=[],e=[],n=[],i=r,s=r-Ws+1+wf.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>r-Ws?c=wf[o-r+Ws-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,f=1+l,d=[u,u,f,u,f,f,u,u,f,f,u,f],h=6,g=6,v=3,m=2,p=1,x=new Float32Array(v*g*h),_=new Float32Array(m*g*h),y=new Float32Array(p*g*h);for(let S=0;S<h;S++){let T=S%3*2/3-1,R=S>2?0:-1,w=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];x.set(w,v*g*S),_.set(d,m*g*S);let M=[S,S,S,S,S,S];y.set(M,p*g*S)}let A=new oe;A.setAttribute("position",new zt(x,v)),A.setAttribute("uv",new zt(_,m)),A.setAttribute("faceIndex",new zt(y,p)),t.push(A),i>Ws&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Tf(r,t,e){let n=new Je(r,t,e);return n.texture.mapping=wa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Bo(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function ax(r,t,e){let n=new Float32Array(as),i=new I(0,1,0);return new Ot({name:"SphericalGaussianBlur",defines:{n:as,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ph(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Ef(){return new Ot({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ph(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Af(){return new Ot({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Ph(){return`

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
	`}function cx(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===xl||c===yl,u=c===$s||c===js;if(l||u){let f=t.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new rr(r)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let h=a.image;return l&&h&&h.height>0||u&&h&&i(h)?(e===null&&(e=new rr(r)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function i(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function lx(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&kr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function hx(r,t,e,n){let i={},s=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let v=d.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}d.removeEventListener("dispose",o),delete i[d.id];let h=s.get(d);h&&(t.remove(h),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function c(f){let d=f.attributes;for(let g in d)t.update(d[g],r.ARRAY_BUFFER);let h=f.morphAttributes;for(let g in h){let v=h[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],r.ARRAY_BUFFER)}}function l(f){let d=[],h=f.index,g=f.attributes.position,v=0;if(h!==null){let x=h.array;v=h.version;for(let _=0,y=x.length;_<y;_+=3){let A=x[_+0],S=x[_+1],T=x[_+2];d.push(A,S,S,T,T,A)}}else if(g!==void 0){let x=g.array;v=g.version;for(let _=0,y=x.length/3-1;_<y;_+=3){let A=_+0,S=_+1,T=_+2;d.push(A,S,S,T,T,A)}}else return;let m=new(Ed(d)?ra:sa)(d,1);m.version=v;let p=s.get(f);p&&t.remove(p),s.set(f,m)}function u(f){let d=s.get(f);if(d){let h=f.index;h!==null&&d.version<h.version&&l(f)}else l(f);return s.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function ux(r,t,e){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,h){r.drawElements(n,h,s,d*o),e.update(h,n,1)}function l(d,h,g){g!==0&&(r.drawElementsInstanced(n,h,s,d*o,g),e.update(h,n,g))}function u(d,h,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=h[p];e.update(m,n,1)}function f(d,h,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,h[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,h,0,s,d,0,v,0,g);let p=0;for(let x=0;x<g;x++)p+=h[x]*v[x];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function fx(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function dx(r,t,e){let n=new WeakMap,i=new Qt;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==f){let w=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let h=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],_=0;h===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let y=a.attributes.position.count*_,A=1;y>t.maxTextureSize&&(A=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*A*4*f),T=new na(S,y,A,f);T.type=Ln,T.needsUpdate=!0;let R=_*4;for(let M=0;M<f;M++){let P=m[M],L=p[M],z=x[M],G=y*A*4*M;for(let Y=0;Y<P.count;Y++){let q=Y*R;h===!0&&(i.fromBufferAttribute(P,Y),S[G+q+0]=i.x,S[G+q+1]=i.y,S[G+q+2]=i.z,S[G+q+3]=0),g===!0&&(i.fromBufferAttribute(L,Y),S[G+q+4]=i.x,S[G+q+5]=i.y,S[G+q+6]=i.z,S[G+q+7]=0),v===!0&&(i.fromBufferAttribute(z,Y),S[G+q+8]=i.x,S[G+q+9]=i.y,S[G+q+10]=i.z,S[G+q+11]=z.itemSize===4?i.w:1)}}d={count:f,texture:T,size:new Rt(y,A)},n.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let h=0;for(let v=0;v<l.length;v++)h+=l[v];let g=a.morphTargetsRelative?1:1-h;c.getUniforms().setValue(r,"morphTargetBaseInfluence",g),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function px(r,t,e,n){let i=new WeakMap;function s(c){let l=n.render.frame,u=c.geometry,f=t.get(c,u);if(i.get(f)!==l&&(t.update(f),i.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return f}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}var or=class extends Be{constructor(t,e,n,i,s,o,a,c,l,u=Xs){if(u!==Xs&&u!==Qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Xs&&(n=mi),n===void 0&&u===Qs&&(n=Js),super(null,i,s,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Oe,this.minFilter=c!==void 0?c:Oe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Id=new Be,Rf=new or(1,1),Pd=new na,Ld=new qr,Dd=new aa,Cf=[],If=[],Pf=new Float32Array(16),Lf=new Float32Array(9),Df=new Float32Array(4);function fr(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=Cf[i];if(s===void 0&&(s=new Float32Array(i),Cf[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function Ue(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function ke(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Ea(r,t){let e=If[t];e===void 0&&(e=new Int32Array(t),If[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function mx(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function gx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;r.uniform2fv(this.addr,t),ke(e,t)}}function vx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;r.uniform3fv(this.addr,t),ke(e,t)}}function xx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;r.uniform4fv(this.addr,t),ke(e,t)}}function yx(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(Ue(e,n))return;Df.set(n),r.uniformMatrix2fv(this.addr,!1,Df),ke(e,n)}}function _x(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(Ue(e,n))return;Lf.set(n),r.uniformMatrix3fv(this.addr,!1,Lf),ke(e,n)}}function Mx(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(Ue(e,n))return;Pf.set(n),r.uniformMatrix4fv(this.addr,!1,Pf),ke(e,n)}}function wx(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function bx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;r.uniform2iv(this.addr,t),ke(e,t)}}function Sx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;r.uniform3iv(this.addr,t),ke(e,t)}}function Tx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;r.uniform4iv(this.addr,t),ke(e,t)}}function Ex(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Ax(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;r.uniform2uiv(this.addr,t),ke(e,t)}}function Rx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;r.uniform3uiv(this.addr,t),ke(e,t)}}function Cx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;r.uniform4uiv(this.addr,t),ke(e,t)}}function Ix(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Rf.compareFunction=Sd,s=Rf):s=Id,e.setTexture2D(t||s,i)}function Px(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Ld,i)}function Lx(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Dd,i)}function Dx(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Pd,i)}function Nx(r){switch(r){case 5126:return mx;case 35664:return gx;case 35665:return vx;case 35666:return xx;case 35674:return yx;case 35675:return _x;case 35676:return Mx;case 5124:case 35670:return wx;case 35667:case 35671:return bx;case 35668:case 35672:return Sx;case 35669:case 35673:return Tx;case 5125:return Ex;case 36294:return Ax;case 36295:return Rx;case 36296:return Cx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ix;case 35679:case 36299:case 36307:return Px;case 35680:case 36300:case 36308:case 36293:return Lx;case 36289:case 36303:case 36311:case 36292:return Dx}}function Ux(r,t){r.uniform1fv(this.addr,t)}function kx(r,t){let e=fr(t,this.size,2);r.uniform2fv(this.addr,e)}function Fx(r,t){let e=fr(t,this.size,3);r.uniform3fv(this.addr,e)}function zx(r,t){let e=fr(t,this.size,4);r.uniform4fv(this.addr,e)}function Ox(r,t){let e=fr(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Bx(r,t){let e=fr(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Hx(r,t){let e=fr(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Vx(r,t){r.uniform1iv(this.addr,t)}function Gx(r,t){r.uniform2iv(this.addr,t)}function Wx(r,t){r.uniform3iv(this.addr,t)}function qx(r,t){r.uniform4iv(this.addr,t)}function Xx(r,t){r.uniform1uiv(this.addr,t)}function Yx(r,t){r.uniform2uiv(this.addr,t)}function Kx(r,t){r.uniform3uiv(this.addr,t)}function Zx(r,t){r.uniform4uiv(this.addr,t)}function $x(r,t,e){let n=this.cache,i=t.length,s=Ea(e,i);Ue(n,s)||(r.uniform1iv(this.addr,s),ke(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Id,s[o])}function jx(r,t,e){let n=this.cache,i=t.length,s=Ea(e,i);Ue(n,s)||(r.uniform1iv(this.addr,s),ke(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Ld,s[o])}function Jx(r,t,e){let n=this.cache,i=t.length,s=Ea(e,i);Ue(n,s)||(r.uniform1iv(this.addr,s),ke(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Dd,s[o])}function Qx(r,t,e){let n=this.cache,i=t.length,s=Ea(e,i);Ue(n,s)||(r.uniform1iv(this.addr,s),ke(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Pd,s[o])}function ty(r){switch(r){case 5126:return Ux;case 35664:return kx;case 35665:return Fx;case 35666:return zx;case 35674:return Ox;case 35675:return Bx;case 35676:return Hx;case 5124:case 35670:return Vx;case 35667:case 35671:return Gx;case 35668:case 35672:return Wx;case 35669:case 35673:return qx;case 5125:return Xx;case 36294:return Yx;case 36295:return Kx;case 36296:return Zx;case 35678:case 36198:case 36298:case 36306:case 35682:return $x;case 35679:case 36299:case 36307:return jx;case 35680:case 36300:case 36308:case 36293:return Jx;case 36289:case 36303:case 36311:case 36292:return Qx}}var jl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Nx(e.type)}},Jl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ty(e.type)}},Ql=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},sl=/(\w+)(\])?(\[|\.)?/g;function Nf(r,t){r.seq.push(t),r.map[t.id]=t}function ey(r,t,e){let n=r.name,i=n.length;for(sl.lastIndex=0;;){let s=sl.exec(n),o=sl.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Nf(e,l===void 0?new jl(a,r,t):new Jl(a,r,t));break}else{let f=e.map[a];f===void 0&&(f=new Ql(a),Nf(e,f)),e=f}}}var Ks=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);ey(s,o,this)}}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Uf(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var ny=37297,iy=0;function sy(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var kf=new Gt;function ry(r){Zt._getMatrix(kf,Zt.workingColorSpace,r);let t=`mat3( ${kf.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(r)){case Ta:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Ff(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+sy(r.getShaderSource(t),o)}else return i}function oy(r,t){let e=ry(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ay(r,t){let e;switch(t){case pm:e="Linear";break;case mm:e="Reinhard";break;case gm:e="Cineon";break;case vm:e="ACESFilmic";break;case ym:e="AgX";break;case _m:e="Neutral";break;case xm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ho=new I;function cy(){Zt.getLuminanceCoefficients(Ho);let r=Ho.x.toFixed(4),t=Ho.y.toFixed(4),e=Ho.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ly(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fr).join(`
`)}function hy(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function uy(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Fr(r){return r!==""}function zf(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Of(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var fy=/^[ \t]*#include +<([\w\d./]+)>/gm;function th(r){return r.replace(fy,py)}var dy=new Map;function py(r,t){let e=kt[t];if(e===void 0){let n=dy.get(t);if(n!==void 0)e=kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return th(e)}var my=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bf(r){return r.replace(my,gy)}function gy(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Hf(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function vy(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===ud?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===_h?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===ai&&(t="SHADOWMAP_TYPE_VSM"),t}function xy(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case $s:case js:t="ENVMAP_TYPE_CUBE";break;case wa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function yy(r){let t="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===js&&(t="ENVMAP_MODE_REFRACTION"),t}function _y(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case fd:t="ENVMAP_BLENDING_MULTIPLY";break;case fm:t="ENVMAP_BLENDING_MIX";break;case dm:t="ENVMAP_BLENDING_ADD";break}return t}function My(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function wy(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,c=vy(e),l=xy(e),u=yy(e),f=_y(e),d=My(e),h=ly(e),g=hy(s),v=i.createProgram(),m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Fr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Fr).join(`
`),p.length>0&&(p+=`
`)):(m=[Hf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fr).join(`
`),p=[Hf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vn?"#define TONE_MAPPING":"",e.toneMapping!==Vn?kt.tonemapping_pars_fragment:"",e.toneMapping!==Vn?ay("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,oy("linearToOutputTexel",e.outputColorSpace),cy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fr).join(`
`)),o=th(o),o=zf(o,e),o=Of(o,e),a=th(a),a=zf(a,e),a=Of(a,e),o=Bf(o),a=Bf(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Qu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=x+m+o,y=x+p+a,A=Uf(i,i.VERTEX_SHADER,_),S=Uf(i,i.FRAGMENT_SHADER,y);i.attachShader(v,A),i.attachShader(v,S),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function T(P){if(r.debug.checkShaderErrors){let L=i.getProgramInfoLog(v).trim(),z=i.getShaderInfoLog(A).trim(),G=i.getShaderInfoLog(S).trim(),Y=!0,q=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(Y=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,v,A,S);else{let Q=Ff(i,A,"vertex"),W=Ff(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+L+`
`+Q+`
`+W)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(z===""||G==="")&&(q=!1);q&&(P.diagnostics={runnable:Y,programLog:L,vertexShader:{log:z,prefix:m},fragmentShader:{log:G,prefix:p}})}i.deleteShader(A),i.deleteShader(S),R=new Ks(i,v),w=uy(i,v)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(v,ny)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=iy++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=S,this}var by=0,eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new nh(t),e.set(t,n)),n}},nh=class{constructor(t){this.id=by++,this.code=t,this.usedTimes=0}};function Sy(r,t,e,n,i,s,o){let a=new ia,c=new eh,l=new Set,u=[],f=i.logarithmicDepthBuffer,d=i.vertexTextures,h=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,M,P,L,z){let G=L.fog,Y=z.geometry,q=w.isMeshStandardMaterial?L.environment:null,Q=(w.isMeshStandardMaterial?e:t).get(w.envMap||q),W=Q&&Q.mapping===wa?Q.image.height:null,st=g[w.type];w.precision!==null&&(h=i.getMaxPrecision(w.precision),h!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",h,"instead."));let pt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,wt=pt!==void 0?pt.length:0,Bt=0;Y.morphAttributes.position!==void 0&&(Bt=1),Y.morphAttributes.normal!==void 0&&(Bt=2),Y.morphAttributes.color!==void 0&&(Bt=3);let he,K,tt,at;if(st){let ue=Bn[st];he=ue.vertexShader,K=ue.fragmentShader}else he=w.vertexShader,K=w.fragmentShader,c.update(w),tt=c.getVertexShaderID(w),at=c.getFragmentShaderID(w);let it=r.getRenderTarget(),Et=r.state.buffers.depth.getReversed(),Lt=z.isInstancedMesh===!0,Wt=z.isBatchedMesh===!0,Se=!!w.map,te=!!w.matcap,Ae=!!Q,F=!!w.aoMap,xn=!!w.lightMap,$t=!!w.bumpMap,jt=!!w.normalMap,Dt=!!w.displacementMap,_e=!!w.emissiveMap,Pt=!!w.metalnessMap,C=!!w.roughnessMap,b=w.anisotropy>0,B=w.clearcoat>0,$=w.dispersion>0,J=w.iridescence>0,Z=w.sheen>0,bt=w.transmission>0,lt=b&&!!w.anisotropyMap,gt=B&&!!w.clearcoatMap,ee=B&&!!w.clearcoatNormalMap,et=B&&!!w.clearcoatRoughnessMap,vt=J&&!!w.iridescenceMap,Nt=J&&!!w.iridescenceThicknessMap,Ut=Z&&!!w.sheenColorMap,xt=Z&&!!w.sheenRoughnessMap,Jt=!!w.specularMap,qt=!!w.specularColorMap,me=!!w.specularIntensityMap,N=bt&&!!w.transmissionMap,ct=bt&&!!w.thicknessMap,X=!!w.gradientMap,j=!!w.alphaMap,ft=w.alphaTest>0,ht=!!w.alphaHash,Ht=!!w.extensions,Te=Vn;w.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Te=r.toneMapping);let qe={shaderID:st,shaderType:w.type,shaderName:w.name,vertexShader:he,fragmentShader:K,defines:w.defines,customVertexShaderID:tt,customFragmentShaderID:at,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:h,batching:Wt,batchingColor:Wt&&z._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&z.instanceColor!==null,instancingMorph:Lt&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:it===null?r.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Ve,alphaToCoverage:!!w.alphaToCoverage,map:Se,matcap:te,envMap:Ae,envMapMode:Ae&&Q.mapping,envMapCubeUVHeight:W,aoMap:F,lightMap:xn,bumpMap:$t,normalMap:jt,displacementMap:d&&Dt,emissiveMap:_e,normalMapObjectSpace:jt&&w.normalMapType===Sm,normalMapTangentSpace:jt&&w.normalMapType===bd,metalnessMap:Pt,roughnessMap:C,anisotropy:b,anisotropyMap:lt,clearcoat:B,clearcoatMap:gt,clearcoatNormalMap:ee,clearcoatRoughnessMap:et,dispersion:$,iridescence:J,iridescenceMap:vt,iridescenceThicknessMap:Nt,sheen:Z,sheenColorMap:Ut,sheenRoughnessMap:xt,specularMap:Jt,specularColorMap:qt,specularIntensityMap:me,transmission:bt,transmissionMap:N,thicknessMap:ct,gradientMap:X,opaque:w.transparent===!1&&w.blending===qs&&w.alphaToCoverage===!1,alphaMap:j,alphaTest:ft,alphaHash:ht,combine:w.combine,mapUv:Se&&v(w.map.channel),aoMapUv:F&&v(w.aoMap.channel),lightMapUv:xn&&v(w.lightMap.channel),bumpMapUv:$t&&v(w.bumpMap.channel),normalMapUv:jt&&v(w.normalMap.channel),displacementMapUv:Dt&&v(w.displacementMap.channel),emissiveMapUv:_e&&v(w.emissiveMap.channel),metalnessMapUv:Pt&&v(w.metalnessMap.channel),roughnessMapUv:C&&v(w.roughnessMap.channel),anisotropyMapUv:lt&&v(w.anisotropyMap.channel),clearcoatMapUv:gt&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:ee&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:xt&&v(w.sheenRoughnessMap.channel),specularMapUv:Jt&&v(w.specularMap.channel),specularColorMapUv:qt&&v(w.specularColorMap.channel),specularIntensityMapUv:me&&v(w.specularIntensityMap.channel),transmissionMapUv:N&&v(w.transmissionMap.channel),thicknessMapUv:ct&&v(w.thicknessMap.channel),alphaMapUv:j&&v(w.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(jt||b),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!Y.attributes.uv&&(Se||j),fog:!!G,useFog:w.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Et,skinning:z.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:Bt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:r.shadowMap.enabled&&P.length>0,shadowMapType:r.shadowMap.type,toneMapping:Te,decodeVideoTexture:Se&&w.map.isVideoTexture===!0&&Zt.getTransfer(w.map.colorSpace)===pe,decodeVideoTextureEmissive:_e&&w.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(w.emissiveMap.colorSpace)===pe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===ie,flipSided:w.side===Ze,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ht&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&w.extensions.multiDraw===!0||Wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return qe.vertexUv1s=l.has(1),qe.vertexUv2s=l.has(2),qe.vertexUv3s=l.has(3),l.clear(),qe}function p(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let P in w.defines)M.push(P),M.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(x(M,w),_(M,w),M.push(r.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function x(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function _(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){let M=g[w.type],P;if(M){let L=Bn[M];P=p0.clone(L.uniforms)}else P=w.uniforms;return P}function A(w,M){let P;for(let L=0,z=u.length;L<z;L++){let G=u[L];if(G.cacheKey===M){P=G,++P.usedTimes;break}}return P===void 0&&(P=new wy(r,M,w,s),u.push(P)),P}function S(w){if(--w.usedTimes===0){let M=u.indexOf(w);u[M]=u[u.length-1],u.pop(),w.destroy()}}function T(w){c.remove(w)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:A,releaseProgram:S,releaseShaderCache:T,programs:u,dispose:R}}function Ty(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,c){r.get(o)[a]=c}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function Ey(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Vf(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Gf(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(f,d,h,g,v,m){let p=r[t];return p===void 0?(p={id:f.id,object:f,geometry:d,material:h,groupOrder:g,renderOrder:f.renderOrder,z:v,group:m},r[t]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=h,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=v,p.group=m),t++,p}function a(f,d,h,g,v,m){let p=o(f,d,h,g,v,m);h.transmission>0?n.push(p):h.transparent===!0?i.push(p):e.push(p)}function c(f,d,h,g,v,m){let p=o(f,d,h,g,v,m);h.transmission>0?n.unshift(p):h.transparent===!0?i.unshift(p):e.unshift(p)}function l(f,d){e.length>1&&e.sort(f||Ey),n.length>1&&n.sort(d||Vf),i.length>1&&i.sort(d||Vf)}function u(){for(let f=t,d=r.length;f<d;f++){let h=r[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:c,finish:u,sort:l}}function Ay(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new Gf,r.set(n,[o])):i>=s.length?(o=new Gf,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function Ry(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Ct};break;case"SpotLight":e={position:new I,direction:new I,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":e={color:new Ct,position:new I,halfWidth:new I,halfHeight:new I};break}return r[t.id]=e,e}}}function Cy(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var Iy=0;function Py(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Ly(r){let t=new Ry,e=Cy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);let i=new I,s=new At,o=new At;function a(l){let u=0,f=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let h=0,g=0,v=0,m=0,p=0,x=0,_=0,y=0,A=0,S=0,T=0;l.sort(Py);for(let w=0,M=l.length;w<M;w++){let P=l[w],L=P.color,z=P.intensity,G=P.distance,Y=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=L.r*z,f+=L.g*z,d+=L.b*z;else if(P.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(P.sh.coefficients[q],z);T++}else if(P.isDirectionalLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Q=P.shadow,W=e.get(P);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,n.directionalShadow[h]=W,n.directionalShadowMap[h]=Y,n.directionalShadowMatrix[h]=P.shadow.matrix,x++}n.directional[h]=q,h++}else if(P.isSpotLight){let q=t.get(P);q.position.setFromMatrixPosition(P.matrixWorld),q.color.copy(L).multiplyScalar(z),q.distance=G,q.coneCos=Math.cos(P.angle),q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),q.decay=P.decay,n.spot[v]=q;let Q=P.shadow;if(P.map&&(n.spotLightMap[A]=P.map,A++,Q.updateMatrices(P),P.castShadow&&S++),n.spotLightMatrix[v]=Q.matrix,P.castShadow){let W=e.get(P);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,n.spotShadow[v]=W,n.spotShadowMap[v]=Y,y++}v++}else if(P.isRectAreaLight){let q=t.get(P);q.color.copy(L).multiplyScalar(z),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=q,m++}else if(P.isPointLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),q.distance=P.distance,q.decay=P.decay,P.castShadow){let Q=P.shadow,W=e.get(P);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,W.shadowCameraNear=Q.camera.near,W.shadowCameraFar=Q.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=P.shadow.matrix,_++}n.point[g]=q,g++}else if(P.isHemisphereLight){let q=t.get(P);q.skyColor.copy(P.color).multiplyScalar(z),q.groundColor.copy(P.groundColor).multiplyScalar(z),n.hemi[p]=q,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=rt.LTC_FLOAT_1,n.rectAreaLTC2=rt.LTC_FLOAT_2):(n.rectAreaLTC1=rt.LTC_HALF_1,n.rectAreaLTC2=rt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==h||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==x||R.numPointShadows!==_||R.numSpotShadows!==y||R.numSpotMaps!==A||R.numLightProbes!==T)&&(n.directional.length=h,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+A-S,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=T,R.directionalLength=h,R.pointLength=g,R.spotLength=v,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=x,R.numPointShadows=_,R.numSpotShadows=y,R.numSpotMaps=A,R.numLightProbes=T,n.version=Iy++)}function c(l,u){let f=0,d=0,h=0,g=0,v=0,m=u.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){let _=l[p];if(_.isDirectionalLight){let y=n.directional[f];y.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),f++}else if(_.isSpotLight){let y=n.spot[h];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),h++}else if(_.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),o.identity(),s.copy(_.matrixWorld),s.premultiply(m),o.extractRotation(s),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function Wf(r){let t=new Ly(r),e=[],n=[];function i(u){l.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function Dy(r){let t=new WeakMap;function e(i,s=0){let o=t.get(i),a;return o===void 0?(a=new Wf(r),t.set(i,[a])):s>=o.length?(a=new Wf(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Xr=class extends un{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=bm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ih=class extends un{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Ny=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Uy=`uniform sampler2D shadow_pass;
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
}`;function ky(r,t,e){let n=new cs,i=new Rt,s=new Rt,o=new Qt,a=new Xr({depthPacking:Rh}),c=new ih,l={},u=e.maxTextureSize,f={[Gn]:Ze,[Ze]:Gn,[ie]:ie},d=new Ot({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:Ny,fragmentShader:Uy}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let g=new oe;g.setAttribute("position",new zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new It(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ud;let p=this.type;this.render=function(S,T,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let w=r.getRenderTarget(),M=r.getActiveCubeFace(),P=r.getActiveMipmapLevel(),L=r.state;L.setBlending(Hn),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let z=p!==ai&&this.type===ai,G=p===ai&&this.type!==ai;for(let Y=0,q=S.length;Y<q;Y++){let Q=S[Y],W=Q.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);let st=W.getFrameExtents();if(i.multiply(st),s.copy(W.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/st.x),i.x=s.x*st.x,W.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/st.y),i.y=s.y*st.y,W.mapSize.y=s.y)),W.map===null||z===!0||G===!0){let wt=this.type!==ai?{minFilter:Oe,magFilter:Oe}:{};W.map!==null&&W.map.dispose(),W.map=new Je(i.x,i.y,wt),W.map.texture.name=Q.name+".shadowMap",W.camera.updateProjectionMatrix()}r.setRenderTarget(W.map),r.clear();let pt=W.getViewportCount();for(let wt=0;wt<pt;wt++){let Bt=W.getViewport(wt);o.set(s.x*Bt.x,s.y*Bt.y,s.x*Bt.z,s.y*Bt.w),L.viewport(o),W.updateMatrices(Q,wt),n=W.getFrustum(),y(T,R,W.camera,Q,this.type)}W.isPointLightShadow!==!0&&this.type===ai&&x(W,R),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(w,M,P)};function x(S,T){let R=t.update(v);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,h.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Je(i.x,i.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(T,null,R,d,v,null),h.uniforms.shadow_pass.value=S.mapPass.texture,h.uniforms.resolution.value=S.mapSize,h.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(T,null,R,h,v,null)}function _(S,T,R,w){let M=null,P=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)M=P;else if(M=R.isPointLight===!0?c:a,r.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let L=M.uuid,z=T.uuid,G=l[L];G===void 0&&(G={},l[L]=G);let Y=G[z];Y===void 0&&(Y=M.clone(),G[z]=Y,T.addEventListener("dispose",A)),M=Y}if(M.visible=T.visible,M.wireframe=T.wireframe,w===ai?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:f[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let L=r.properties.get(M);L.light=R}return M}function y(S,T,R,w,M){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===ai)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);let z=t.update(S),G=S.material;if(Array.isArray(G)){let Y=z.groups;for(let q=0,Q=Y.length;q<Q;q++){let W=Y[q],st=G[W.materialIndex];if(st&&st.visible){let pt=_(S,st,w,M);S.onBeforeShadow(r,S,T,R,z,pt,W),r.renderBufferDirect(R,null,z,pt,S,W),S.onAfterShadow(r,S,T,R,z,pt,W)}}}else if(G.visible){let Y=_(S,G,w,M);S.onBeforeShadow(r,S,T,R,z,Y,null),r.renderBufferDirect(R,null,z,Y,S,null),S.onAfterShadow(r,S,T,R,z,Y,null)}}let L=S.children;for(let z=0,G=L.length;z<G;z++)y(L[z],T,R,w,M)}function A(S){S.target.removeEventListener("dispose",A);for(let R in l){let w=l[R],M=S.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var Fy={[ul]:fl,[dl]:gl,[pl]:vl,[Zs]:ml,[fl]:ul,[gl]:dl,[vl]:pl,[ml]:Zs};function zy(r,t){function e(){let N=!1,ct=new Qt,X=null,j=new Qt(0,0,0,0);return{setMask:function(ft){X!==ft&&!N&&(r.colorMask(ft,ft,ft,ft),X=ft)},setLocked:function(ft){N=ft},setClear:function(ft,ht,Ht,Te,qe){qe===!0&&(ft*=Te,ht*=Te,Ht*=Te),ct.set(ft,ht,Ht,Te),j.equals(ct)===!1&&(r.clearColor(ft,ht,Ht,Te),j.copy(ct))},reset:function(){N=!1,X=null,j.set(-1,0,0,0)}}}function n(){let N=!1,ct=!1,X=null,j=null,ft=null;return{setReversed:function(ht){if(ct!==ht){let Ht=t.get("EXT_clip_control");ct?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT);let Te=ft;ft=null,this.setClear(Te)}ct=ht},getReversed:function(){return ct},setTest:function(ht){ht?it(r.DEPTH_TEST):Et(r.DEPTH_TEST)},setMask:function(ht){X!==ht&&!N&&(r.depthMask(ht),X=ht)},setFunc:function(ht){if(ct&&(ht=Fy[ht]),j!==ht){switch(ht){case ul:r.depthFunc(r.NEVER);break;case fl:r.depthFunc(r.ALWAYS);break;case dl:r.depthFunc(r.LESS);break;case Zs:r.depthFunc(r.LEQUAL);break;case pl:r.depthFunc(r.EQUAL);break;case ml:r.depthFunc(r.GEQUAL);break;case gl:r.depthFunc(r.GREATER);break;case vl:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}j=ht}},setLocked:function(ht){N=ht},setClear:function(ht){ft!==ht&&(ct&&(ht=1-ht),r.clearDepth(ht),ft=ht)},reset:function(){N=!1,X=null,j=null,ft=null,ct=!1}}}function i(){let N=!1,ct=null,X=null,j=null,ft=null,ht=null,Ht=null,Te=null,qe=null;return{setTest:function(ue){N||(ue?it(r.STENCIL_TEST):Et(r.STENCIL_TEST))},setMask:function(ue){ct!==ue&&!N&&(r.stencilMask(ue),ct=ue)},setFunc:function(ue,En,Qn){(X!==ue||j!==En||ft!==Qn)&&(r.stencilFunc(ue,En,Qn),X=ue,j=En,ft=Qn)},setOp:function(ue,En,Qn){(ht!==ue||Ht!==En||Te!==Qn)&&(r.stencilOp(ue,En,Qn),ht=ue,Ht=En,Te=Qn)},setLocked:function(ue){N=ue},setClear:function(ue){qe!==ue&&(r.clearStencil(ue),qe=ue)},reset:function(){N=!1,ct=null,X=null,j=null,ft=null,ht=null,Ht=null,Te=null,qe=null}}}let s=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap,u={},f={},d=new WeakMap,h=[],g=null,v=!1,m=null,p=null,x=null,_=null,y=null,A=null,S=null,T=new Ct(0,0,0),R=0,w=!1,M=null,P=null,L=null,z=null,G=null,Y=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,Q=0,W=r.getParameter(r.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),q=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),q=Q>=2);let st=null,pt={},wt=r.getParameter(r.SCISSOR_BOX),Bt=r.getParameter(r.VIEWPORT),he=new Qt().fromArray(wt),K=new Qt().fromArray(Bt);function tt(N,ct,X,j){let ft=new Uint8Array(4),ht=r.createTexture();r.bindTexture(N,ht),r.texParameteri(N,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(N,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ht=0;Ht<X;Ht++)N===r.TEXTURE_3D||N===r.TEXTURE_2D_ARRAY?r.texImage3D(ct,0,r.RGBA,1,1,j,0,r.RGBA,r.UNSIGNED_BYTE,ft):r.texImage2D(ct+Ht,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ft);return ht}let at={};at[r.TEXTURE_2D]=tt(r.TEXTURE_2D,r.TEXTURE_2D,1),at[r.TEXTURE_CUBE_MAP]=tt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[r.TEXTURE_2D_ARRAY]=tt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),at[r.TEXTURE_3D]=tt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),it(r.DEPTH_TEST),o.setFunc(Zs),$t(!1),jt(qu),it(r.CULL_FACE),F(Hn);function it(N){u[N]!==!0&&(r.enable(N),u[N]=!0)}function Et(N){u[N]!==!1&&(r.disable(N),u[N]=!1)}function Lt(N,ct){return f[N]!==ct?(r.bindFramebuffer(N,ct),f[N]=ct,N===r.DRAW_FRAMEBUFFER&&(f[r.FRAMEBUFFER]=ct),N===r.FRAMEBUFFER&&(f[r.DRAW_FRAMEBUFFER]=ct),!0):!1}function Wt(N,ct){let X=h,j=!1;if(N){X=d.get(ct),X===void 0&&(X=[],d.set(ct,X));let ft=N.textures;if(X.length!==ft.length||X[0]!==r.COLOR_ATTACHMENT0){for(let ht=0,Ht=ft.length;ht<Ht;ht++)X[ht]=r.COLOR_ATTACHMENT0+ht;X.length=ft.length,j=!0}}else X[0]!==r.BACK&&(X[0]=r.BACK,j=!0);j&&r.drawBuffers(X)}function Se(N){return g!==N?(r.useProgram(N),g=N,!0):!1}let te={[li]:r.FUNC_ADD,[$p]:r.FUNC_SUBTRACT,[jp]:r.FUNC_REVERSE_SUBTRACT};te[Jp]=r.MIN,te[Qp]=r.MAX;let Ae={[tm]:r.ZERO,[gs]:r.ONE,[em]:r.SRC_COLOR,[hl]:r.SRC_ALPHA,[am]:r.SRC_ALPHA_SATURATE,[rm]:r.DST_COLOR,[im]:r.DST_ALPHA,[nm]:r.ONE_MINUS_SRC_COLOR,[pi]:r.ONE_MINUS_SRC_ALPHA,[om]:r.ONE_MINUS_DST_COLOR,[sm]:r.ONE_MINUS_DST_ALPHA,[cm]:r.CONSTANT_COLOR,[lm]:r.ONE_MINUS_CONSTANT_COLOR,[hm]:r.CONSTANT_ALPHA,[um]:r.ONE_MINUS_CONSTANT_ALPHA};function F(N,ct,X,j,ft,ht,Ht,Te,qe,ue){if(N===Hn){v===!0&&(Et(r.BLEND),v=!1);return}if(v===!1&&(it(r.BLEND),v=!0),N!==ms){if(N!==m||ue!==w){if((p!==li||y!==li)&&(r.blendEquation(r.FUNC_ADD),p=li,y=li),ue)switch(N){case qs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ee:r.blendFunc(r.ONE,r.ONE);break;case Xu:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Yu:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case qs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ee:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Xu:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Yu:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}x=null,_=null,A=null,S=null,T.set(0,0,0),R=0,m=N,w=ue}return}ft=ft||ct,ht=ht||X,Ht=Ht||j,(ct!==p||ft!==y)&&(r.blendEquationSeparate(te[ct],te[ft]),p=ct,y=ft),(X!==x||j!==_||ht!==A||Ht!==S)&&(r.blendFuncSeparate(Ae[X],Ae[j],Ae[ht],Ae[Ht]),x=X,_=j,A=ht,S=Ht),(Te.equals(T)===!1||qe!==R)&&(r.blendColor(Te.r,Te.g,Te.b,qe),T.copy(Te),R=qe),m=N,w=!1}function xn(N,ct){N.side===ie?Et(r.CULL_FACE):it(r.CULL_FACE);let X=N.side===Ze;ct&&(X=!X),$t(X),N.blending===qs&&N.transparent===!1?F(Hn):F(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);let j=N.stencilWrite;a.setTest(j),j&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),_e(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?it(r.SAMPLE_ALPHA_TO_COVERAGE):Et(r.SAMPLE_ALPHA_TO_COVERAGE)}function $t(N){M!==N&&(N?r.frontFace(r.CW):r.frontFace(r.CCW),M=N)}function jt(N){N!==Kp?(it(r.CULL_FACE),N!==P&&(N===qu?r.cullFace(r.BACK):N===Zp?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Et(r.CULL_FACE),P=N}function Dt(N){N!==L&&(q&&r.lineWidth(N),L=N)}function _e(N,ct,X){N?(it(r.POLYGON_OFFSET_FILL),(z!==ct||G!==X)&&(r.polygonOffset(ct,X),z=ct,G=X)):Et(r.POLYGON_OFFSET_FILL)}function Pt(N){N?it(r.SCISSOR_TEST):Et(r.SCISSOR_TEST)}function C(N){N===void 0&&(N=r.TEXTURE0+Y-1),st!==N&&(r.activeTexture(N),st=N)}function b(N,ct,X){X===void 0&&(st===null?X=r.TEXTURE0+Y-1:X=st);let j=pt[X];j===void 0&&(j={type:void 0,texture:void 0},pt[X]=j),(j.type!==N||j.texture!==ct)&&(st!==X&&(r.activeTexture(X),st=X),r.bindTexture(N,ct||at[N]),j.type=N,j.texture=ct)}function B(){let N=pt[st];N!==void 0&&N.type!==void 0&&(r.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function $(){try{r.compressedTexImage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function J(){try{r.compressedTexImage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Z(){try{r.texSubImage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function bt(){try{r.texSubImage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function lt(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function gt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ee(){try{r.texStorage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function et(){try{r.texStorage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function vt(){try{r.texImage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Nt(){try{r.texImage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ut(N){he.equals(N)===!1&&(r.scissor(N.x,N.y,N.z,N.w),he.copy(N))}function xt(N){K.equals(N)===!1&&(r.viewport(N.x,N.y,N.z,N.w),K.copy(N))}function Jt(N,ct){let X=l.get(ct);X===void 0&&(X=new WeakMap,l.set(ct,X));let j=X.get(N);j===void 0&&(j=r.getUniformBlockIndex(ct,N.name),X.set(N,j))}function qt(N,ct){let j=l.get(ct).get(N);c.get(ct)!==j&&(r.uniformBlockBinding(ct,j,N.__bindingPointIndex),c.set(ct,j))}function me(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),u={},st=null,pt={},f={},d=new WeakMap,h=[],g=null,v=!1,m=null,p=null,x=null,_=null,y=null,A=null,S=null,T=new Ct(0,0,0),R=0,w=!1,M=null,P=null,L=null,z=null,G=null,he.set(0,0,r.canvas.width,r.canvas.height),K.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:it,disable:Et,bindFramebuffer:Lt,drawBuffers:Wt,useProgram:Se,setBlending:F,setMaterial:xn,setFlipSided:$t,setCullFace:jt,setLineWidth:Dt,setPolygonOffset:_e,setScissorTest:Pt,activeTexture:C,bindTexture:b,unbindTexture:B,compressedTexImage2D:$,compressedTexImage3D:J,texImage2D:vt,texImage3D:Nt,updateUBOMapping:Jt,uniformBlockBinding:qt,texStorage2D:ee,texStorage3D:et,texSubImage2D:Z,texSubImage3D:bt,compressedTexSubImage2D:lt,compressedTexSubImage3D:gt,scissor:Ut,viewport:xt,reset:me}}function qf(r,t,e,n){let i=Oy(n);switch(e){case vd:return r*t;case yd:return r*t;case _d:return r*t*2;case ur:return r*t/i.components*i.byteLength;case Th:return r*t/i.components*i.byteLength;case ba:return r*t*2/i.components*i.byteLength;case Eh:return r*t*2/i.components*i.byteLength;case xd:return r*t*3/i.components*i.byteLength;case en:return r*t*4/i.components*i.byteLength;case Ah:return r*t*4/i.components*i.byteLength;case Zo:case $o:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case jo:case Jo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ml:case bl:return Math.max(r,16)*Math.max(t,8)/4;case _l:case wl:return Math.max(r,8)*Math.max(t,8)/2;case Sl:case Tl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case El:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Al:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Il:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Ul:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case kl:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case zl:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Ol:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Bl:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Qo:case Hl:case Vl:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Md:case Gl:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Wl:case ql:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Oy(r){switch(r){case Mn:case pd:return{byteLength:1,components:1};case Gr:case md:case mn:return{byteLength:2,components:1};case bh:case Sh:return{byteLength:2,components:4};case mi:case wh:case Ln:return{byteLength:4,components:1};case gd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function By(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Rt,u=new WeakMap,f,d=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,b){return h?new OffscreenCanvas(C,b):Wr("canvas")}function v(C,b,B){let $=1,J=Pt(C);if((J.width>B||J.height>B)&&($=B/Math.max(J.width,J.height)),$<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Z=Math.floor($*J.width),bt=Math.floor($*J.height);f===void 0&&(f=g(Z,bt));let lt=b?g(Z,bt):f;return lt.width=Z,lt.height=bt,lt.getContext("2d").drawImage(C,0,0,Z,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+Z+"x"+bt+")."),lt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){r.generateMipmap(C)}function x(C){return C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?r.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function _(C,b,B,$,J=!1){if(C!==null){if(r[C]!==void 0)return r[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Z=b;if(b===r.RED&&(B===r.FLOAT&&(Z=r.R32F),B===r.HALF_FLOAT&&(Z=r.R16F),B===r.UNSIGNED_BYTE&&(Z=r.R8)),b===r.RED_INTEGER&&(B===r.UNSIGNED_BYTE&&(Z=r.R8UI),B===r.UNSIGNED_SHORT&&(Z=r.R16UI),B===r.UNSIGNED_INT&&(Z=r.R32UI),B===r.BYTE&&(Z=r.R8I),B===r.SHORT&&(Z=r.R16I),B===r.INT&&(Z=r.R32I)),b===r.RG&&(B===r.FLOAT&&(Z=r.RG32F),B===r.HALF_FLOAT&&(Z=r.RG16F),B===r.UNSIGNED_BYTE&&(Z=r.RG8)),b===r.RG_INTEGER&&(B===r.UNSIGNED_BYTE&&(Z=r.RG8UI),B===r.UNSIGNED_SHORT&&(Z=r.RG16UI),B===r.UNSIGNED_INT&&(Z=r.RG32UI),B===r.BYTE&&(Z=r.RG8I),B===r.SHORT&&(Z=r.RG16I),B===r.INT&&(Z=r.RG32I)),b===r.RGB_INTEGER&&(B===r.UNSIGNED_BYTE&&(Z=r.RGB8UI),B===r.UNSIGNED_SHORT&&(Z=r.RGB16UI),B===r.UNSIGNED_INT&&(Z=r.RGB32UI),B===r.BYTE&&(Z=r.RGB8I),B===r.SHORT&&(Z=r.RGB16I),B===r.INT&&(Z=r.RGB32I)),b===r.RGBA_INTEGER&&(B===r.UNSIGNED_BYTE&&(Z=r.RGBA8UI),B===r.UNSIGNED_SHORT&&(Z=r.RGBA16UI),B===r.UNSIGNED_INT&&(Z=r.RGBA32UI),B===r.BYTE&&(Z=r.RGBA8I),B===r.SHORT&&(Z=r.RGBA16I),B===r.INT&&(Z=r.RGBA32I)),b===r.RGB&&B===r.UNSIGNED_INT_5_9_9_9_REV&&(Z=r.RGB9_E5),b===r.RGBA){let bt=J?Ta:Zt.getTransfer($);B===r.FLOAT&&(Z=r.RGBA32F),B===r.HALF_FLOAT&&(Z=r.RGBA16F),B===r.UNSIGNED_BYTE&&(Z=bt===pe?r.SRGB8_ALPHA8:r.RGBA8),B===r.UNSIGNED_SHORT_4_4_4_4&&(Z=r.RGBA4),B===r.UNSIGNED_SHORT_5_5_5_1&&(Z=r.RGB5_A1)}return(Z===r.R16F||Z===r.R32F||Z===r.RG16F||Z===r.RG32F||Z===r.RGBA16F||Z===r.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function y(C,b){let B;return C?b===null||b===mi||b===Js?B=r.DEPTH24_STENCIL8:b===Ln?B=r.DEPTH32F_STENCIL8:b===Gr&&(B=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===mi||b===Js?B=r.DEPTH_COMPONENT24:b===Ln?B=r.DEPTH_COMPONENT32F:b===Gr&&(B=r.DEPTH_COMPONENT16),B}function A(C,b){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Oe&&C.minFilter!==xe?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function S(C){let b=C.target;b.removeEventListener("dispose",S),R(b),b.isVideoTexture&&u.delete(b)}function T(C){let b=C.target;b.removeEventListener("dispose",T),M(b)}function R(C){let b=n.get(C);if(b.__webglInit===void 0)return;let B=C.source,$=d.get(B);if($){let J=$[b.__cacheKey];J.usedTimes--,J.usedTimes===0&&w(C),Object.keys($).length===0&&d.delete(B)}n.remove(C)}function w(C){let b=n.get(C);r.deleteTexture(b.__webglTexture);let B=C.source,$=d.get(B);delete $[b.__cacheKey],o.memory.textures--}function M(C){let b=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(b.__webglFramebuffer[$]))for(let J=0;J<b.__webglFramebuffer[$].length;J++)r.deleteFramebuffer(b.__webglFramebuffer[$][J]);else r.deleteFramebuffer(b.__webglFramebuffer[$]);b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer[$])}else{if(Array.isArray(b.__webglFramebuffer))for(let $=0;$<b.__webglFramebuffer.length;$++)r.deleteFramebuffer(b.__webglFramebuffer[$]);else r.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&r.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let $=0;$<b.__webglColorRenderbuffer.length;$++)b.__webglColorRenderbuffer[$]&&r.deleteRenderbuffer(b.__webglColorRenderbuffer[$]);b.__webglDepthRenderbuffer&&r.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let B=C.textures;for(let $=0,J=B.length;$<J;$++){let Z=n.get(B[$]);Z.__webglTexture&&(r.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(B[$])}n.remove(C)}let P=0;function L(){P=0}function z(){let C=P;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),P+=1,C}function G(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function Y(C,b){let B=n.get(C);if(C.isVideoTexture&&Dt(C),C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){let $=C.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(B,C,b);return}}e.bindTexture(r.TEXTURE_2D,B.__webglTexture,r.TEXTURE0+b)}function q(C,b){let B=n.get(C);if(C.version>0&&B.__version!==C.version){K(B,C,b);return}e.bindTexture(r.TEXTURE_2D_ARRAY,B.__webglTexture,r.TEXTURE0+b)}function Q(C,b){let B=n.get(C);if(C.version>0&&B.__version!==C.version){K(B,C,b);return}e.bindTexture(r.TEXTURE_3D,B.__webglTexture,r.TEXTURE0+b)}function W(C,b){let B=n.get(C);if(C.version>0&&B.__version!==C.version){tt(B,C,b);return}e.bindTexture(r.TEXTURE_CUBE_MAP,B.__webglTexture,r.TEXTURE0+b)}let st={[ln]:r.REPEAT,[ui]:r.CLAMP_TO_EDGE,[Vr]:r.MIRRORED_REPEAT},pt={[Oe]:r.NEAREST,[Mh]:r.NEAREST_MIPMAP_NEAREST,[Gs]:r.NEAREST_MIPMAP_LINEAR,[xe]:r.LINEAR,[zr]:r.LINEAR_MIPMAP_NEAREST,[cn]:r.LINEAR_MIPMAP_LINEAR},wt={[Tm]:r.NEVER,[Pm]:r.ALWAYS,[Em]:r.LESS,[Sd]:r.LEQUAL,[Am]:r.EQUAL,[Im]:r.GEQUAL,[Rm]:r.GREATER,[Cm]:r.NOTEQUAL};function Bt(C,b){if(b.type===Ln&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===xe||b.magFilter===zr||b.magFilter===Gs||b.magFilter===cn||b.minFilter===xe||b.minFilter===zr||b.minFilter===Gs||b.minFilter===cn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(C,r.TEXTURE_WRAP_S,st[b.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,st[b.wrapT]),(C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY)&&r.texParameteri(C,r.TEXTURE_WRAP_R,st[b.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,pt[b.magFilter]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,pt[b.minFilter]),b.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,wt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Oe||b.minFilter!==Gs&&b.minFilter!==cn||b.type===Ln&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");r.texParameterf(C,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function he(C,b){let B=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",S));let $=b.source,J=d.get($);J===void 0&&(J={},d.set($,J));let Z=G(b);if(Z!==C.__cacheKey){J[Z]===void 0&&(J[Z]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,B=!0),J[Z].usedTimes++;let bt=J[C.__cacheKey];bt!==void 0&&(J[C.__cacheKey].usedTimes--,bt.usedTimes===0&&w(b)),C.__cacheKey=Z,C.__webglTexture=J[Z].texture}return B}function K(C,b,B){let $=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&($=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&($=r.TEXTURE_3D);let J=he(C,b),Z=b.source;e.bindTexture($,C.__webglTexture,r.TEXTURE0+B);let bt=n.get(Z);if(Z.version!==bt.__version||J===!0){e.activeTexture(r.TEXTURE0+B);let lt=Zt.getPrimaries(Zt.workingColorSpace),gt=b.colorSpace===Fi?null:Zt.getPrimaries(b.colorSpace),ee=b.colorSpace===Fi||lt===gt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let et=v(b.image,!1,i.maxTextureSize);et=_e(b,et);let vt=s.convert(b.format,b.colorSpace),Nt=s.convert(b.type),Ut=_(b.internalFormat,vt,Nt,b.colorSpace,b.isVideoTexture);Bt($,b);let xt,Jt=b.mipmaps,qt=b.isVideoTexture!==!0,me=bt.__version===void 0||J===!0,N=Z.dataReady,ct=A(b,et);if(b.isDepthTexture)Ut=y(b.format===Qs,b.type),me&&(qt?e.texStorage2D(r.TEXTURE_2D,1,Ut,et.width,et.height):e.texImage2D(r.TEXTURE_2D,0,Ut,et.width,et.height,0,vt,Nt,null));else if(b.isDataTexture)if(Jt.length>0){qt&&me&&e.texStorage2D(r.TEXTURE_2D,ct,Ut,Jt[0].width,Jt[0].height);for(let X=0,j=Jt.length;X<j;X++)xt=Jt[X],qt?N&&e.texSubImage2D(r.TEXTURE_2D,X,0,0,xt.width,xt.height,vt,Nt,xt.data):e.texImage2D(r.TEXTURE_2D,X,Ut,xt.width,xt.height,0,vt,Nt,xt.data);b.generateMipmaps=!1}else qt?(me&&e.texStorage2D(r.TEXTURE_2D,ct,Ut,et.width,et.height),N&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,et.width,et.height,vt,Nt,et.data)):e.texImage2D(r.TEXTURE_2D,0,Ut,et.width,et.height,0,vt,Nt,et.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){qt&&me&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ct,Ut,Jt[0].width,Jt[0].height,et.depth);for(let X=0,j=Jt.length;X<j;X++)if(xt=Jt[X],b.format!==en)if(vt!==null)if(qt){if(N)if(b.layerUpdates.size>0){let ft=qf(xt.width,xt.height,b.format,b.type);for(let ht of b.layerUpdates){let Ht=xt.data.subarray(ht*ft/xt.data.BYTES_PER_ELEMENT,(ht+1)*ft/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,X,0,0,ht,xt.width,xt.height,1,vt,Ht)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,X,0,0,0,xt.width,xt.height,et.depth,vt,xt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,X,Ut,xt.width,xt.height,et.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qt?N&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,X,0,0,0,xt.width,xt.height,et.depth,vt,Nt,xt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,X,Ut,xt.width,xt.height,et.depth,0,vt,Nt,xt.data)}else{qt&&me&&e.texStorage2D(r.TEXTURE_2D,ct,Ut,Jt[0].width,Jt[0].height);for(let X=0,j=Jt.length;X<j;X++)xt=Jt[X],b.format!==en?vt!==null?qt?N&&e.compressedTexSubImage2D(r.TEXTURE_2D,X,0,0,xt.width,xt.height,vt,xt.data):e.compressedTexImage2D(r.TEXTURE_2D,X,Ut,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?N&&e.texSubImage2D(r.TEXTURE_2D,X,0,0,xt.width,xt.height,vt,Nt,xt.data):e.texImage2D(r.TEXTURE_2D,X,Ut,xt.width,xt.height,0,vt,Nt,xt.data)}else if(b.isDataArrayTexture)if(qt){if(me&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ct,Ut,et.width,et.height,et.depth),N)if(b.layerUpdates.size>0){let X=qf(et.width,et.height,b.format,b.type);for(let j of b.layerUpdates){let ft=et.data.subarray(j*X/et.data.BYTES_PER_ELEMENT,(j+1)*X/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,j,et.width,et.height,1,vt,Nt,ft)}b.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,vt,Nt,et.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Ut,et.width,et.height,et.depth,0,vt,Nt,et.data);else if(b.isData3DTexture)qt?(me&&e.texStorage3D(r.TEXTURE_3D,ct,Ut,et.width,et.height,et.depth),N&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,vt,Nt,et.data)):e.texImage3D(r.TEXTURE_3D,0,Ut,et.width,et.height,et.depth,0,vt,Nt,et.data);else if(b.isFramebufferTexture){if(me)if(qt)e.texStorage2D(r.TEXTURE_2D,ct,Ut,et.width,et.height);else{let X=et.width,j=et.height;for(let ft=0;ft<ct;ft++)e.texImage2D(r.TEXTURE_2D,ft,Ut,X,j,0,vt,Nt,null),X>>=1,j>>=1}}else if(Jt.length>0){if(qt&&me){let X=Pt(Jt[0]);e.texStorage2D(r.TEXTURE_2D,ct,Ut,X.width,X.height)}for(let X=0,j=Jt.length;X<j;X++)xt=Jt[X],qt?N&&e.texSubImage2D(r.TEXTURE_2D,X,0,0,vt,Nt,xt):e.texImage2D(r.TEXTURE_2D,X,Ut,vt,Nt,xt);b.generateMipmaps=!1}else if(qt){if(me){let X=Pt(et);e.texStorage2D(r.TEXTURE_2D,ct,Ut,X.width,X.height)}N&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,vt,Nt,et)}else e.texImage2D(r.TEXTURE_2D,0,Ut,vt,Nt,et);m(b)&&p($),bt.__version=Z.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function tt(C,b,B){if(b.image.length!==6)return;let $=he(C,b),J=b.source;e.bindTexture(r.TEXTURE_CUBE_MAP,C.__webglTexture,r.TEXTURE0+B);let Z=n.get(J);if(J.version!==Z.__version||$===!0){e.activeTexture(r.TEXTURE0+B);let bt=Zt.getPrimaries(Zt.workingColorSpace),lt=b.colorSpace===Fi?null:Zt.getPrimaries(b.colorSpace),gt=b.colorSpace===Fi||bt===lt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let ee=b.isCompressedTexture||b.image[0].isCompressedTexture,et=b.image[0]&&b.image[0].isDataTexture,vt=[];for(let j=0;j<6;j++)!ee&&!et?vt[j]=v(b.image[j],!0,i.maxCubemapSize):vt[j]=et?b.image[j].image:b.image[j],vt[j]=_e(b,vt[j]);let Nt=vt[0],Ut=s.convert(b.format,b.colorSpace),xt=s.convert(b.type),Jt=_(b.internalFormat,Ut,xt,b.colorSpace),qt=b.isVideoTexture!==!0,me=Z.__version===void 0||$===!0,N=J.dataReady,ct=A(b,Nt);Bt(r.TEXTURE_CUBE_MAP,b);let X;if(ee){qt&&me&&e.texStorage2D(r.TEXTURE_CUBE_MAP,ct,Jt,Nt.width,Nt.height);for(let j=0;j<6;j++){X=vt[j].mipmaps;for(let ft=0;ft<X.length;ft++){let ht=X[ft];b.format!==en?Ut!==null?qt?N&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft,0,0,ht.width,ht.height,Ut,ht.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft,Jt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?N&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft,0,0,ht.width,ht.height,Ut,xt,ht.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft,Jt,ht.width,ht.height,0,Ut,xt,ht.data)}}}else{if(X=b.mipmaps,qt&&me){X.length>0&&ct++;let j=Pt(vt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,ct,Jt,j.width,j.height)}for(let j=0;j<6;j++)if(et){qt?N&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,vt[j].width,vt[j].height,Ut,xt,vt[j].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Jt,vt[j].width,vt[j].height,0,Ut,xt,vt[j].data);for(let ft=0;ft<X.length;ft++){let Ht=X[ft].image[j].image;qt?N&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft+1,0,0,Ht.width,Ht.height,Ut,xt,Ht.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft+1,Jt,Ht.width,Ht.height,0,Ut,xt,Ht.data)}}else{qt?N&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Ut,xt,vt[j]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Jt,Ut,xt,vt[j]);for(let ft=0;ft<X.length;ft++){let ht=X[ft];qt?N&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft+1,0,0,Ut,xt,ht.image[j]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft+1,Jt,Ut,xt,ht.image[j])}}}m(b)&&p(r.TEXTURE_CUBE_MAP),Z.__version=J.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function at(C,b,B,$,J,Z){let bt=s.convert(B.format,B.colorSpace),lt=s.convert(B.type),gt=_(B.internalFormat,bt,lt,B.colorSpace),ee=n.get(b),et=n.get(B);if(et.__renderTarget=b,!ee.__hasExternalTextures){let vt=Math.max(1,b.width>>Z),Nt=Math.max(1,b.height>>Z);J===r.TEXTURE_3D||J===r.TEXTURE_2D_ARRAY?e.texImage3D(J,Z,gt,vt,Nt,b.depth,0,bt,lt,null):e.texImage2D(J,Z,gt,vt,Nt,0,bt,lt,null)}e.bindFramebuffer(r.FRAMEBUFFER,C),jt(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,$,J,et.__webglTexture,0,$t(b)):(J===r.TEXTURE_2D||J>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,$,J,et.__webglTexture,Z),e.bindFramebuffer(r.FRAMEBUFFER,null)}function it(C,b,B){if(r.bindRenderbuffer(r.RENDERBUFFER,C),b.depthBuffer){let $=b.depthTexture,J=$&&$.isDepthTexture?$.type:null,Z=y(b.stencilBuffer,J),bt=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,lt=$t(b);jt(b)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,lt,Z,b.width,b.height):B?r.renderbufferStorageMultisample(r.RENDERBUFFER,lt,Z,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,Z,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,bt,r.RENDERBUFFER,C)}else{let $=b.textures;for(let J=0;J<$.length;J++){let Z=$[J],bt=s.convert(Z.format,Z.colorSpace),lt=s.convert(Z.type),gt=_(Z.internalFormat,bt,lt,Z.colorSpace),ee=$t(b);B&&jt(b)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ee,gt,b.width,b.height):jt(b)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ee,gt,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,gt,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Et(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(b.depthTexture);$.__renderTarget=b,(!$.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Y(b.depthTexture,0);let J=$.__webglTexture,Z=$t(b);if(b.depthTexture.format===Xs)jt(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,J,0,Z):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,J,0);else if(b.depthTexture.format===Qs)jt(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,J,0,Z):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Lt(C){let b=n.get(C),B=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let $=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),$){let J=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,$.removeEventListener("dispose",J)};$.addEventListener("dispose",J),b.__depthDisposeCallback=J}b.__boundDepthTexture=$}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Et(b.__webglFramebuffer,C)}else if(B){b.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[$]),b.__webglDepthbuffer[$]===void 0)b.__webglDepthbuffer[$]=r.createRenderbuffer(),it(b.__webglDepthbuffer[$],C,!1);else{let J=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer[$];r.bindRenderbuffer(r.RENDERBUFFER,Z),r.framebufferRenderbuffer(r.FRAMEBUFFER,J,r.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=r.createRenderbuffer(),it(b.__webglDepthbuffer,C,!1);else{let $=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,J=b.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,J),r.framebufferRenderbuffer(r.FRAMEBUFFER,$,r.RENDERBUFFER,J)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Wt(C,b,B){let $=n.get(C);b!==void 0&&at($.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),B!==void 0&&Lt(C)}function Se(C){let b=C.texture,B=n.get(C),$=n.get(b);C.addEventListener("dispose",T);let J=C.textures,Z=C.isWebGLCubeRenderTarget===!0,bt=J.length>1;if(bt||($.__webglTexture===void 0&&($.__webglTexture=r.createTexture()),$.__version=b.version,o.memory.textures++),Z){B.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer[lt]=[];for(let gt=0;gt<b.mipmaps.length;gt++)B.__webglFramebuffer[lt][gt]=r.createFramebuffer()}else B.__webglFramebuffer[lt]=r.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer=[];for(let lt=0;lt<b.mipmaps.length;lt++)B.__webglFramebuffer[lt]=r.createFramebuffer()}else B.__webglFramebuffer=r.createFramebuffer();if(bt)for(let lt=0,gt=J.length;lt<gt;lt++){let ee=n.get(J[lt]);ee.__webglTexture===void 0&&(ee.__webglTexture=r.createTexture(),o.memory.textures++)}if(C.samples>0&&jt(C)===!1){B.__webglMultisampledFramebuffer=r.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let lt=0;lt<J.length;lt++){let gt=J[lt];B.__webglColorRenderbuffer[lt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,B.__webglColorRenderbuffer[lt]);let ee=s.convert(gt.format,gt.colorSpace),et=s.convert(gt.type),vt=_(gt.internalFormat,ee,et,gt.colorSpace,C.isXRRenderTarget===!0),Nt=$t(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,Nt,vt,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+lt,r.RENDERBUFFER,B.__webglColorRenderbuffer[lt])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(B.__webglDepthRenderbuffer=r.createRenderbuffer(),it(B.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Z){e.bindTexture(r.TEXTURE_CUBE_MAP,$.__webglTexture),Bt(r.TEXTURE_CUBE_MAP,b);for(let lt=0;lt<6;lt++)if(b.mipmaps&&b.mipmaps.length>0)for(let gt=0;gt<b.mipmaps.length;gt++)at(B.__webglFramebuffer[lt][gt],C,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,gt);else at(B.__webglFramebuffer[lt],C,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);m(b)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let lt=0,gt=J.length;lt<gt;lt++){let ee=J[lt],et=n.get(ee);e.bindTexture(r.TEXTURE_2D,et.__webglTexture),Bt(r.TEXTURE_2D,ee),at(B.__webglFramebuffer,C,ee,r.COLOR_ATTACHMENT0+lt,r.TEXTURE_2D,0),m(ee)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let lt=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(lt=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(lt,$.__webglTexture),Bt(lt,b),b.mipmaps&&b.mipmaps.length>0)for(let gt=0;gt<b.mipmaps.length;gt++)at(B.__webglFramebuffer[gt],C,b,r.COLOR_ATTACHMENT0,lt,gt);else at(B.__webglFramebuffer,C,b,r.COLOR_ATTACHMENT0,lt,0);m(b)&&p(lt),e.unbindTexture()}C.depthBuffer&&Lt(C)}function te(C){let b=C.textures;for(let B=0,$=b.length;B<$;B++){let J=b[B];if(m(J)){let Z=x(C),bt=n.get(J).__webglTexture;e.bindTexture(Z,bt),p(Z),e.unbindTexture()}}}let Ae=[],F=[];function xn(C){if(C.samples>0){if(jt(C)===!1){let b=C.textures,B=C.width,$=C.height,J=r.COLOR_BUFFER_BIT,Z=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,bt=n.get(C),lt=b.length>1;if(lt)for(let gt=0;gt<b.length;gt++)e.bindFramebuffer(r.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+gt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,bt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+gt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let gt=0;gt<b.length;gt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(J|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(J|=r.STENCIL_BUFFER_BIT)),lt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,bt.__webglColorRenderbuffer[gt]);let ee=n.get(b[gt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ee,0)}r.blitFramebuffer(0,0,B,$,0,0,B,$,J,r.NEAREST),c===!0&&(Ae.length=0,F.length=0,Ae.push(r.COLOR_ATTACHMENT0+gt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ae.push(Z),F.push(Z),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,F)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Ae))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),lt)for(let gt=0;gt<b.length;gt++){e.bindFramebuffer(r.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+gt,r.RENDERBUFFER,bt.__webglColorRenderbuffer[gt]);let ee=n.get(b[gt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,bt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+gt,r.TEXTURE_2D,ee,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let b=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}}function $t(C){return Math.min(i.maxSamples,C.samples)}function jt(C){let b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Dt(C){let b=o.render.frame;u.get(C)!==b&&(u.set(C,b),C.update())}function _e(C,b){let B=C.colorSpace,$=C.format,J=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||B!==Ve&&B!==Fi&&(Zt.getTransfer(B)===pe?($!==en||J!==Mn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),b}function Pt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=L,this.setTexture2D=Y,this.setTexture2DArray=q,this.setTexture3D=Q,this.setTextureCube=W,this.rebindTextures=Wt,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=xn,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=at,this.useMultisampledRTT=jt}function Hy(r,t){function e(n,i=Fi){let s,o=Zt.getTransfer(i);if(n===Mn)return r.UNSIGNED_BYTE;if(n===bh)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Sh)return r.UNSIGNED_SHORT_5_5_5_1;if(n===gd)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===pd)return r.BYTE;if(n===md)return r.SHORT;if(n===Gr)return r.UNSIGNED_SHORT;if(n===wh)return r.INT;if(n===mi)return r.UNSIGNED_INT;if(n===Ln)return r.FLOAT;if(n===mn)return r.HALF_FLOAT;if(n===vd)return r.ALPHA;if(n===xd)return r.RGB;if(n===en)return r.RGBA;if(n===yd)return r.LUMINANCE;if(n===_d)return r.LUMINANCE_ALPHA;if(n===Xs)return r.DEPTH_COMPONENT;if(n===Qs)return r.DEPTH_STENCIL;if(n===ur)return r.RED;if(n===Th)return r.RED_INTEGER;if(n===ba)return r.RG;if(n===Eh)return r.RG_INTEGER;if(n===Ah)return r.RGBA_INTEGER;if(n===Zo||n===$o||n===jo||n===Jo)if(o===pe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Zo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$o)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===jo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Jo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Zo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$o)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===jo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Jo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_l||n===Ml||n===wl||n===bl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===_l)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ml)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sl||n===Tl||n===El)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Sl||n===Tl)return o===pe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===El)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Al||n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===Nl||n===Ul||n===kl||n===Fl||n===zl||n===Ol||n===Bl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Al)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Rl)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Cl)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Il)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pl)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ll)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dl)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nl)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ul)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kl)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fl)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zl)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ol)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bl)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qo||n===Hl||n===Vl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Qo)return o===pe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Md||n===Gl||n===Wl||n===ql)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Qo)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Gl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ql)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Js?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var sh=class extends Re{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ke=class extends ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vy={type:"move"},Hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,g=.005;l.inputState.pinching&&d>h+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=h-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Vy)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ke;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Gy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wy=`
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

}`,rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new Be,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ot({vertexShader:Gy,fragmentShader:Wy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new It(new He(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},oh=class extends Oi{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,d=null,h=null,g=null,v=new rh,m=e.getContextAttributes(),p=null,x=null,_=[],y=[],A=new Rt,S=null,T=new Re;T.viewport=new Qt;let R=new Re;R.viewport=new Qt;let w=[T,R],M=new sh,P=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let tt=_[K];return tt===void 0&&(tt=new Hr,_[K]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(K){let tt=_[K];return tt===void 0&&(tt=new Hr,_[K]=tt),tt.getGripSpace()},this.getHand=function(K){let tt=_[K];return tt===void 0&&(tt=new Hr,_[K]=tt),tt.getHandSpace()};function z(K){let tt=y.indexOf(K.inputSource);if(tt===-1)return;let at=_[tt];at!==void 0&&(at.update(K.inputSource,K.frame,l||o),at.dispatchEvent({type:K.type,data:K.inputSource}))}function G(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",Y);for(let K=0;K<_.length;K++){let tt=y[K];tt!==null&&(y[K]=null,_[K].disconnect(tt))}P=null,L=null,v.reset(),t.setRenderTarget(p),h=null,d=null,f=null,i=null,x=null,he.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",G),i.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(A),i.renderState.layers===void 0){let tt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(i,e,tt),i.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),x=new Je(h.framebufferWidth,h.framebufferHeight,{format:en,type:Mn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let tt=null,at=null,it=null;m.depth&&(it=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=m.stencil?Qs:Xs,at=m.stencil?Js:mi);let Et={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:s};f=new XRWebGLBinding(i,e),d=f.createProjectionLayer(Et),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new Je(d.textureWidth,d.textureHeight,{format:en,type:Mn,depthTexture:new or(d.textureWidth,d.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),he.setContext(i),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Y(K){for(let tt=0;tt<K.removed.length;tt++){let at=K.removed[tt],it=y.indexOf(at);it>=0&&(y[it]=null,_[it].disconnect(at))}for(let tt=0;tt<K.added.length;tt++){let at=K.added[tt],it=y.indexOf(at);if(it===-1){for(let Lt=0;Lt<_.length;Lt++)if(Lt>=y.length){y.push(at),it=Lt;break}else if(y[Lt]===null){y[Lt]=at,it=Lt;break}if(it===-1)break}let Et=_[it];Et&&Et.connect(at)}}let q=new I,Q=new I;function W(K,tt,at){q.setFromMatrixPosition(tt.matrixWorld),Q.setFromMatrixPosition(at.matrixWorld);let it=q.distanceTo(Q),Et=tt.projectionMatrix.elements,Lt=at.projectionMatrix.elements,Wt=Et[14]/(Et[10]-1),Se=Et[14]/(Et[10]+1),te=(Et[9]+1)/Et[5],Ae=(Et[9]-1)/Et[5],F=(Et[8]-1)/Et[0],xn=(Lt[8]+1)/Lt[0],$t=Wt*F,jt=Wt*xn,Dt=it/(-F+xn),_e=Dt*-F;if(tt.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(_e),K.translateZ(Dt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Et[10]===-1)K.projectionMatrix.copy(tt.projectionMatrix),K.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let Pt=Wt+Dt,C=Se+Dt,b=$t-_e,B=jt+(it-_e),$=te*Se/C*Pt,J=Ae*Se/C*Pt;K.projectionMatrix.makePerspective(b,B,$,J,Pt,C),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function st(K,tt){tt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(tt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let tt=K.near,at=K.far;v.texture!==null&&(v.depthNear>0&&(tt=v.depthNear),v.depthFar>0&&(at=v.depthFar)),M.near=R.near=T.near=tt,M.far=R.far=T.far=at,(P!==M.near||L!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,L=M.far),T.layers.mask=K.layers.mask|2,R.layers.mask=K.layers.mask|4,M.layers.mask=T.layers.mask|R.layers.mask;let it=K.parent,Et=M.cameras;st(M,it);for(let Lt=0;Lt<Et.length;Lt++)st(Et[Lt],it);Et.length===2?W(M,T,R):M.projectionMatrix.copy(T.projectionMatrix),pt(K,M,it)};function pt(K,tt,at){at===null?K.matrix.copy(tt.matrixWorld):(K.matrix.copy(at.matrixWorld),K.matrix.invert(),K.matrix.multiply(tt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(tt.projectionMatrix),K.projectionMatrixInverse.copy(tt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=nr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&h===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=K)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let wt=null;function Bt(K,tt){if(u=tt.getViewerPose(l||o),g=tt,u!==null){let at=u.views;h!==null&&(t.setRenderTargetFramebuffer(x,h.framebuffer),t.setRenderTarget(x));let it=!1;at.length!==M.cameras.length&&(M.cameras.length=0,it=!0);for(let Lt=0;Lt<at.length;Lt++){let Wt=at[Lt],Se=null;if(h!==null)Se=h.getViewport(Wt);else{let Ae=f.getViewSubImage(d,Wt);Se=Ae.viewport,Lt===0&&(t.setRenderTargetTextures(x,Ae.colorTexture,d.ignoreDepthValues?void 0:Ae.depthStencilTexture),t.setRenderTarget(x))}let te=w[Lt];te===void 0&&(te=new Re,te.layers.enable(Lt),te.viewport=new Qt,w[Lt]=te),te.matrix.fromArray(Wt.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(Wt.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(Se.x,Se.y,Se.width,Se.height),Lt===0&&(M.matrix.copy(te.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),it===!0&&M.cameras.push(te)}let Et=i.enabledFeatures;if(Et&&Et.includes("depth-sensing")){let Lt=f.getDepthInformation(at[0]);Lt&&Lt.isValid&&Lt.texture&&v.init(t,Lt,i.renderState)}}for(let at=0;at<_.length;at++){let it=y[at],Et=_[at];it!==null&&Et!==void 0&&Et.update(it,tt,l||o)}wt&&wt(K,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),g=null}let he=new Cd;he.setAnimationLoop(Bt),this.setAnimationLoop=function(K){wt=K},this.dispose=function(){}}},ss=new nn,qy=new At;function Xy(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Rd(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,x,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),f(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&h(m,p,y)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,x,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ze&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ze&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=t.get(p),_=x.envMap,y=x.envMapRotation;_&&(m.envMap.value=_,ss.copy(y),ss.x*=-1,ss.y*=-1,ss.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),m.envMapRotation.value.setFromMatrix4(qy.makeRotationFromEuler(ss)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,x,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ze&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Yy(r,t,e,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,_){let y=_.program;n.uniformBlockBinding(x,y)}function l(x,_){let y=i[x.id];y===void 0&&(g(x),y=u(x),i[x.id]=y,x.addEventListener("dispose",m));let A=_.program;n.updateUBOMapping(x,A);let S=t.render.frame;s[x.id]!==S&&(d(x),s[x.id]=S)}function u(x){let _=f();x.__bindingPointIndex=_;let y=r.createBuffer(),A=x.__size,S=x.usage;return r.bindBuffer(r.UNIFORM_BUFFER,y),r.bufferData(r.UNIFORM_BUFFER,A,S),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,_,y),y}function f(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let _=i[x.id],y=x.uniforms,A=x.__cache;r.bindBuffer(r.UNIFORM_BUFFER,_);for(let S=0,T=y.length;S<T;S++){let R=Array.isArray(y[S])?y[S]:[y[S]];for(let w=0,M=R.length;w<M;w++){let P=R[w];if(h(P,S,w,A)===!0){let L=P.__offset,z=Array.isArray(P.value)?P.value:[P.value],G=0;for(let Y=0;Y<z.length;Y++){let q=z[Y],Q=v(q);typeof q=="number"||typeof q=="boolean"?(P.__data[0]=q,r.bufferSubData(r.UNIFORM_BUFFER,L+G,P.__data)):q.isMatrix3?(P.__data[0]=q.elements[0],P.__data[1]=q.elements[1],P.__data[2]=q.elements[2],P.__data[3]=0,P.__data[4]=q.elements[3],P.__data[5]=q.elements[4],P.__data[6]=q.elements[5],P.__data[7]=0,P.__data[8]=q.elements[6],P.__data[9]=q.elements[7],P.__data[10]=q.elements[8],P.__data[11]=0):(q.toArray(P.__data,G),G+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,L,P.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(x,_,y,A){let S=x.value,T=_+"_"+y;if(A[T]===void 0)return typeof S=="number"||typeof S=="boolean"?A[T]=S:A[T]=S.clone(),!0;{let R=A[T];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return A[T]=S,!0}else if(R.equals(S)===!1)return R.copy(S),!0}return!1}function g(x){let _=x.uniforms,y=0,A=16;for(let T=0,R=_.length;T<R;T++){let w=Array.isArray(_[T])?_[T]:[_[T]];for(let M=0,P=w.length;M<P;M++){let L=w[M],z=Array.isArray(L.value)?L.value:[L.value];for(let G=0,Y=z.length;G<Y;G++){let q=z[G],Q=v(q),W=y%A,st=W%Q.boundary,pt=W+st;y+=st,pt!==0&&A-pt<Q.storage&&(y+=A-pt),L.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=y,y+=Q.storage}}}let S=y%A;return S>0&&(y+=A-S),x.__size=y,x.__cache={},this}function v(x){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function m(x){let _=x.target;_.removeEventListener("dispose",m);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),r.deleteBuffer(i[_.id]),delete i[_.id],delete s[_.id]}function p(){for(let x in i)r.deleteBuffer(i[x]);o=[],i={},s={}}return{bind:c,update:l,dispose:p}}var ca=class{constructor(t={}){let{canvas:e=Km(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,x=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ne,this.toneMapping=Vn,this.toneMappingExposure=1;let y=this,A=!1,S=0,T=0,R=null,w=-1,M=null,P=new Qt,L=new Qt,z=null,G=new Ct(0),Y=0,q=e.width,Q=e.height,W=1,st=null,pt=null,wt=new Qt(0,0,q,Q),Bt=new Qt(0,0,q,Q),he=!1,K=new cs,tt=!1,at=!1,it=new At,Et=new At,Lt=new I,Wt=new Qt,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},te=!1;function Ae(){return R===null?W:1}let F=n;function xn(E,U){return e.getContext(E,U)}try{let E={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",ht,!1),F===null){let U="webgl2";if(F=xn(U,E),F===null)throw xn(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let $t,jt,Dt,_e,Pt,C,b,B,$,J,Z,bt,lt,gt,ee,et,vt,Nt,Ut,xt,Jt,qt,me,N;function ct(){$t=new lx(F),$t.init(),qt=new Hy(F,$t),jt=new ix(F,$t,t,qt),Dt=new zy(F,$t),jt.reverseDepthBuffer&&d&&Dt.buffers.depth.setReversed(!0),_e=new fx(F),Pt=new Ty,C=new By(F,$t,Dt,Pt,jt,qt,_e),b=new rx(y),B=new cx(y),$=new y0(F),me=new ex(F,$),J=new hx(F,$,_e,me),Z=new px(F,J,$,_e),Ut=new dx(F,jt,C),et=new sx(Pt),bt=new Sy(y,b,B,$t,jt,me,et),lt=new Xy(y,Pt),gt=new Ay,ee=new Dy($t),Nt=new tx(y,b,B,Dt,Z,h,c),vt=new ky(y,Z,jt),N=new Yy(F,_e,jt,Dt),xt=new nx(F,$t,_e),Jt=new ux(F,$t,_e),_e.programs=bt.programs,y.capabilities=jt,y.extensions=$t,y.properties=Pt,y.renderLists=gt,y.shadowMap=vt,y.state=Dt,y.info=_e}ct();let X=new oh(y,F);this.xr=X,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let E=$t.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=$t.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(E){E!==void 0&&(W=E,this.setSize(q,Q,!1))},this.getSize=function(E){return E.set(q,Q)},this.setSize=function(E,U,H=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=E,Q=U,e.width=Math.floor(E*W),e.height=Math.floor(U*W),H===!0&&(e.style.width=E+"px",e.style.height=U+"px"),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(q*W,Q*W).floor()},this.setDrawingBufferSize=function(E,U,H){q=E,Q=U,W=H,e.width=Math.floor(E*H),e.height=Math.floor(U*H),this.setViewport(0,0,E,U)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(wt)},this.setViewport=function(E,U,H,V){E.isVector4?wt.set(E.x,E.y,E.z,E.w):wt.set(E,U,H,V),Dt.viewport(P.copy(wt).multiplyScalar(W).round())},this.getScissor=function(E){return E.copy(Bt)},this.setScissor=function(E,U,H,V){E.isVector4?Bt.set(E.x,E.y,E.z,E.w):Bt.set(E,U,H,V),Dt.scissor(L.copy(Bt).multiplyScalar(W).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(E){Dt.setScissorTest(he=E)},this.setOpaqueSort=function(E){st=E},this.setTransparentSort=function(E){pt=E},this.getClearColor=function(E){return E.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor.apply(Nt,arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha.apply(Nt,arguments)},this.clear=function(E=!0,U=!0,H=!0){let V=0;if(E){let k=!1;if(R!==null){let nt=R.texture.format;k=nt===Ah||nt===Eh||nt===Th}if(k){let nt=R.texture.type,ut=nt===Mn||nt===mi||nt===Gr||nt===Js||nt===bh||nt===Sh,yt=Nt.getClearColor(),_t=Nt.getClearAlpha(),Ft=yt.r,Vt=yt.g,Mt=yt.b;ut?(g[0]=Ft,g[1]=Vt,g[2]=Mt,g[3]=_t,F.clearBufferuiv(F.COLOR,0,g)):(v[0]=Ft,v[1]=Vt,v[2]=Mt,v[3]=_t,F.clearBufferiv(F.COLOR,0,v))}else V|=F.COLOR_BUFFER_BIT}U&&(V|=F.DEPTH_BUFFER_BIT),H&&(V|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),gt.dispose(),ee.dispose(),Pt.dispose(),b.dispose(),B.dispose(),Z.dispose(),me.dispose(),N.dispose(),bt.dispose(),X.dispose(),X.removeEventListener("sessionstart",Fu),X.removeEventListener("sessionend",zu),Ji.stop()};function j(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function ft(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let E=_e.autoReset,U=vt.enabled,H=vt.autoUpdate,V=vt.needsUpdate,k=vt.type;ct(),_e.autoReset=E,vt.enabled=U,vt.autoUpdate=H,vt.needsUpdate=V,vt.type=k}function ht(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ht(E){let U=E.target;U.removeEventListener("dispose",Ht),Te(U)}function Te(E){qe(E),Pt.remove(E)}function qe(E){let U=Pt.get(E).programs;U!==void 0&&(U.forEach(function(H){bt.releaseProgram(H)}),E.isShaderMaterial&&bt.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,H,V,k,nt){U===null&&(U=Se);let ut=k.isMesh&&k.matrixWorld.determinant()<0,yt=Gp(E,U,H,V,k);Dt.setMaterial(V,ut);let _t=H.index,Ft=1;if(V.wireframe===!0){if(_t=J.getWireframeAttribute(H),_t===void 0)return;Ft=2}let Vt=H.drawRange,Mt=H.attributes.position,ne=Vt.start*Ft,ge=(Vt.start+Vt.count)*Ft;nt!==null&&(ne=Math.max(ne,nt.start*Ft),ge=Math.min(ge,(nt.start+nt.count)*Ft)),_t!==null?(ne=Math.max(ne,0),ge=Math.min(ge,_t.count)):Mt!=null&&(ne=Math.max(ne,0),ge=Math.min(ge,Mt.count));let Me=ge-ne;if(Me<0||Me===1/0)return;me.setup(k,V,yt,H,_t);let tn,ae=xt;if(_t!==null&&(tn=$.get(_t),ae=Jt,ae.setIndex(tn)),k.isMesh)V.wireframe===!0?(Dt.setLineWidth(V.wireframeLinewidth*Ae()),ae.setMode(F.LINES)):ae.setMode(F.TRIANGLES);else if(k.isLine){let St=V.linewidth;St===void 0&&(St=1),Dt.setLineWidth(St*Ae()),k.isLineSegments?ae.setMode(F.LINES):k.isLineLoop?ae.setMode(F.LINE_LOOP):ae.setMode(F.LINE_STRIP)}else k.isPoints?ae.setMode(F.POINTS):k.isSprite&&ae.setMode(F.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)ae.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if($t.get("WEBGL_multi_draw"))ae.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let St=k._multiDrawStarts,ti=k._multiDrawCounts,ce=k._multiDrawCount,An=_t?$.get(_t).bytesPerElement:1,As=Pt.get(V).currentProgram.getUniforms();for(let rn=0;rn<ce;rn++)As.setValue(F,"_gl_DrawID",rn),ae.render(St[rn]/An,ti[rn])}else if(k.isInstancedMesh)ae.renderInstances(ne,Me,k.count);else if(H.isInstancedBufferGeometry){let St=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,ti=Math.min(H.instanceCount,St);ae.renderInstances(ne,Me,ti)}else ae.render(ne,Me)};function ue(E,U,H){E.transparent===!0&&E.side===ie&&E.forceSinglePass===!1?(E.side=Ze,E.needsUpdate=!0,Mo(E,U,H),E.side=Gn,E.needsUpdate=!0,Mo(E,U,H),E.side=ie):Mo(E,U,H)}this.compile=function(E,U,H=null){H===null&&(H=E),p=ee.get(H),p.init(U),_.push(p),H.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),E!==H&&E.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let V=new Set;return E.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let nt=k.material;if(nt)if(Array.isArray(nt))for(let ut=0;ut<nt.length;ut++){let yt=nt[ut];ue(yt,H,k),V.add(yt)}else ue(nt,H,k),V.add(nt)}),_.pop(),p=null,V},this.compileAsync=function(E,U,H=null){let V=this.compile(E,U,H);return new Promise(k=>{function nt(){if(V.forEach(function(ut){Pt.get(ut).currentProgram.isReady()&&V.delete(ut)}),V.size===0){k(E);return}setTimeout(nt,10)}$t.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let En=null;function Qn(E){En&&En(E)}function Fu(){Ji.stop()}function zu(){Ji.start()}let Ji=new Cd;Ji.setAnimationLoop(Qn),typeof self<"u"&&Ji.setContext(self),this.setAnimationLoop=function(E){En=E,X.setAnimationLoop(E),E===null?Ji.stop():Ji.start()},X.addEventListener("sessionstart",Fu),X.addEventListener("sessionend",zu),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(U),U=X.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,U,R),p=ee.get(E,_.length),p.init(U),_.push(p),Et.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),K.setFromProjectionMatrix(Et),at=this.localClippingEnabled,tt=et.init(this.clippingPlanes,at),m=gt.get(E,x.length),m.init(),x.push(m),X.enabled===!0&&X.isPresenting===!0){let nt=y.xr.getDepthSensingMesh();nt!==null&&Pc(nt,U,-1/0,y.sortObjects)}Pc(E,U,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(st,pt),te=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,te&&Nt.addToRenderList(m,E),this.info.render.frame++,tt===!0&&et.beginShadows();let H=p.state.shadowsArray;vt.render(H,E,U),tt===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=m.opaque,k=m.transmissive;if(p.setupLights(),U.isArrayCamera){let nt=U.cameras;if(k.length>0)for(let ut=0,yt=nt.length;ut<yt;ut++){let _t=nt[ut];Bu(V,k,E,_t)}te&&Nt.render(E);for(let ut=0,yt=nt.length;ut<yt;ut++){let _t=nt[ut];Ou(m,E,_t,_t.viewport)}}else k.length>0&&Bu(V,k,E,U),te&&Nt.render(E),Ou(m,E,U);R!==null&&(C.updateMultisampleRenderTarget(R),C.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(y,E,U),me.resetDefaultState(),w=-1,M=null,_.pop(),_.length>0?(p=_[_.length-1],tt===!0&&et.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Pc(E,U,H,V){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)H=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||K.intersectsSprite(E)){V&&Wt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Et);let ut=Z.update(E),yt=E.material;yt.visible&&m.push(E,ut,yt,H,Wt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||K.intersectsObject(E))){let ut=Z.update(E),yt=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Wt.copy(E.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Wt.copy(ut.boundingSphere.center)),Wt.applyMatrix4(E.matrixWorld).applyMatrix4(Et)),Array.isArray(yt)){let _t=ut.groups;for(let Ft=0,Vt=_t.length;Ft<Vt;Ft++){let Mt=_t[Ft],ne=yt[Mt.materialIndex];ne&&ne.visible&&m.push(E,ut,ne,H,Wt.z,Mt)}}else yt.visible&&m.push(E,ut,yt,H,Wt.z,null)}}let nt=E.children;for(let ut=0,yt=nt.length;ut<yt;ut++)Pc(nt[ut],U,H,V)}function Ou(E,U,H,V){let k=E.opaque,nt=E.transmissive,ut=E.transparent;p.setupLightsView(H),tt===!0&&et.setGlobalState(y.clippingPlanes,H),V&&Dt.viewport(P.copy(V)),k.length>0&&_o(k,U,H),nt.length>0&&_o(nt,U,H),ut.length>0&&_o(ut,U,H),Dt.buffers.depth.setTest(!0),Dt.buffers.depth.setMask(!0),Dt.buffers.color.setMask(!0),Dt.setPolygonOffset(!1)}function Bu(E,U,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new Je(1,1,{generateMipmaps:!0,type:$t.has("EXT_color_buffer_half_float")||$t.has("EXT_color_buffer_float")?mn:Mn,minFilter:cn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));let nt=p.state.transmissionRenderTarget[V.id],ut=V.viewport||P;nt.setSize(ut.z,ut.w);let yt=y.getRenderTarget();y.setRenderTarget(nt),y.getClearColor(G),Y=y.getClearAlpha(),Y<1&&y.setClearColor(16777215,.5),y.clear(),te&&Nt.render(H);let _t=y.toneMapping;y.toneMapping=Vn;let Ft=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),tt===!0&&et.setGlobalState(y.clippingPlanes,V),_o(E,H,V),C.updateMultisampleRenderTarget(nt),C.updateRenderTargetMipmap(nt),$t.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let Mt=0,ne=U.length;Mt<ne;Mt++){let ge=U[Mt],Me=ge.object,tn=ge.geometry,ae=ge.material,St=ge.group;if(ae.side===ie&&Me.layers.test(V.layers)){let ti=ae.side;ae.side=Ze,ae.needsUpdate=!0,Hu(Me,H,V,tn,ae,St),ae.side=ti,ae.needsUpdate=!0,Vt=!0}}Vt===!0&&(C.updateMultisampleRenderTarget(nt),C.updateRenderTargetMipmap(nt))}y.setRenderTarget(yt),y.setClearColor(G,Y),Ft!==void 0&&(V.viewport=Ft),y.toneMapping=_t}function _o(E,U,H){let V=U.isScene===!0?U.overrideMaterial:null;for(let k=0,nt=E.length;k<nt;k++){let ut=E[k],yt=ut.object,_t=ut.geometry,Ft=V===null?ut.material:V,Vt=ut.group;yt.layers.test(H.layers)&&Hu(yt,U,H,_t,Ft,Vt)}}function Hu(E,U,H,V,k,nt){E.onBeforeRender(y,U,H,V,k,nt),E.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),k.onBeforeRender(y,U,H,V,E,nt),k.transparent===!0&&k.side===ie&&k.forceSinglePass===!1?(k.side=Ze,k.needsUpdate=!0,y.renderBufferDirect(H,U,V,k,E,nt),k.side=Gn,k.needsUpdate=!0,y.renderBufferDirect(H,U,V,k,E,nt),k.side=ie):y.renderBufferDirect(H,U,V,k,E,nt),E.onAfterRender(y,U,H,V,k,nt)}function Mo(E,U,H){U.isScene!==!0&&(U=Se);let V=Pt.get(E),k=p.state.lights,nt=p.state.shadowsArray,ut=k.state.version,yt=bt.getParameters(E,k.state,nt,U,H),_t=bt.getProgramCacheKey(yt),Ft=V.programs;V.environment=E.isMeshStandardMaterial?U.environment:null,V.fog=U.fog,V.envMap=(E.isMeshStandardMaterial?B:b).get(E.envMap||V.environment),V.envMapRotation=V.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,Ft===void 0&&(E.addEventListener("dispose",Ht),Ft=new Map,V.programs=Ft);let Vt=Ft.get(_t);if(Vt!==void 0){if(V.currentProgram===Vt&&V.lightsStateVersion===ut)return Gu(E,yt),Vt}else yt.uniforms=bt.getUniforms(E),E.onBeforeCompile(yt,y),Vt=bt.acquireProgram(yt,_t),Ft.set(_t,Vt),V.uniforms=yt.uniforms;let Mt=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Mt.clippingPlanes=et.uniform),Gu(E,yt),V.needsLights=qp(E),V.lightsStateVersion=ut,V.needsLights&&(Mt.ambientLightColor.value=k.state.ambient,Mt.lightProbe.value=k.state.probe,Mt.directionalLights.value=k.state.directional,Mt.directionalLightShadows.value=k.state.directionalShadow,Mt.spotLights.value=k.state.spot,Mt.spotLightShadows.value=k.state.spotShadow,Mt.rectAreaLights.value=k.state.rectArea,Mt.ltc_1.value=k.state.rectAreaLTC1,Mt.ltc_2.value=k.state.rectAreaLTC2,Mt.pointLights.value=k.state.point,Mt.pointLightShadows.value=k.state.pointShadow,Mt.hemisphereLights.value=k.state.hemi,Mt.directionalShadowMap.value=k.state.directionalShadowMap,Mt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Mt.spotShadowMap.value=k.state.spotShadowMap,Mt.spotLightMatrix.value=k.state.spotLightMatrix,Mt.spotLightMap.value=k.state.spotLightMap,Mt.pointShadowMap.value=k.state.pointShadowMap,Mt.pointShadowMatrix.value=k.state.pointShadowMatrix),V.currentProgram=Vt,V.uniformsList=null,Vt}function Vu(E){if(E.uniformsList===null){let U=E.currentProgram.getUniforms();E.uniformsList=Ks.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function Gu(E,U){let H=Pt.get(E);H.outputColorSpace=U.outputColorSpace,H.batching=U.batching,H.batchingColor=U.batchingColor,H.instancing=U.instancing,H.instancingColor=U.instancingColor,H.instancingMorph=U.instancingMorph,H.skinning=U.skinning,H.morphTargets=U.morphTargets,H.morphNormals=U.morphNormals,H.morphColors=U.morphColors,H.morphTargetsCount=U.morphTargetsCount,H.numClippingPlanes=U.numClippingPlanes,H.numIntersection=U.numClipIntersection,H.vertexAlphas=U.vertexAlphas,H.vertexTangents=U.vertexTangents,H.toneMapping=U.toneMapping}function Gp(E,U,H,V,k){U.isScene!==!0&&(U=Se),C.resetTextureUnits();let nt=U.fog,ut=V.isMeshStandardMaterial?U.environment:null,yt=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Ve,_t=(V.isMeshStandardMaterial?B:b).get(V.envMap||ut),Ft=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Vt=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Mt=!!H.morphAttributes.position,ne=!!H.morphAttributes.normal,ge=!!H.morphAttributes.color,Me=Vn;V.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Me=y.toneMapping);let tn=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ae=tn!==void 0?tn.length:0,St=Pt.get(V),ti=p.state.lights;if(tt===!0&&(at===!0||E!==M)){let yn=E===M&&V.id===w;et.setState(V,E,yn)}let ce=!1;V.version===St.__version?(St.needsLights&&St.lightsStateVersion!==ti.state.version||St.outputColorSpace!==yt||k.isBatchedMesh&&St.batching===!1||!k.isBatchedMesh&&St.batching===!0||k.isBatchedMesh&&St.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&St.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&St.instancing===!1||!k.isInstancedMesh&&St.instancing===!0||k.isSkinnedMesh&&St.skinning===!1||!k.isSkinnedMesh&&St.skinning===!0||k.isInstancedMesh&&St.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&St.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&St.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&St.instancingMorph===!1&&k.morphTexture!==null||St.envMap!==_t||V.fog===!0&&St.fog!==nt||St.numClippingPlanes!==void 0&&(St.numClippingPlanes!==et.numPlanes||St.numIntersection!==et.numIntersection)||St.vertexAlphas!==Ft||St.vertexTangents!==Vt||St.morphTargets!==Mt||St.morphNormals!==ne||St.morphColors!==ge||St.toneMapping!==Me||St.morphTargetsCount!==ae)&&(ce=!0):(ce=!0,St.__version=V.version);let An=St.currentProgram;ce===!0&&(An=Mo(V,U,k));let As=!1,rn=!1,Er=!1,we=An.getUniforms(),On=St.uniforms;if(Dt.useProgram(An.program)&&(As=!0,rn=!0,Er=!0),V.id!==w&&(w=V.id,rn=!0),As||M!==E){Dt.buffers.depth.getReversed()?(it.copy(E.projectionMatrix),$m(it),jm(it),we.setValue(F,"projectionMatrix",it)):we.setValue(F,"projectionMatrix",E.projectionMatrix),we.setValue(F,"viewMatrix",E.matrixWorldInverse);let Ci=we.map.cameraPosition;Ci!==void 0&&Ci.setValue(F,Lt.setFromMatrixPosition(E.matrixWorld)),jt.logarithmicDepthBuffer&&we.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&we.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,rn=!0,Er=!0)}if(k.isSkinnedMesh){we.setOptional(F,k,"bindMatrix"),we.setOptional(F,k,"bindMatrixInverse");let yn=k.skeleton;yn&&(yn.boneTexture===null&&yn.computeBoneTexture(),we.setValue(F,"boneTexture",yn.boneTexture,C))}k.isBatchedMesh&&(we.setOptional(F,k,"batchingTexture"),we.setValue(F,"batchingTexture",k._matricesTexture,C),we.setOptional(F,k,"batchingIdTexture"),we.setValue(F,"batchingIdTexture",k._indirectTexture,C),we.setOptional(F,k,"batchingColorTexture"),k._colorsTexture!==null&&we.setValue(F,"batchingColorTexture",k._colorsTexture,C));let Ar=H.morphAttributes;if((Ar.position!==void 0||Ar.normal!==void 0||Ar.color!==void 0)&&Ut.update(k,H,An),(rn||St.receiveShadow!==k.receiveShadow)&&(St.receiveShadow=k.receiveShadow,we.setValue(F,"receiveShadow",k.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(On.envMap.value=_t,On.flipEnvMap.value=_t.isCubeTexture&&_t.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&U.environment!==null&&(On.envMapIntensity.value=U.environmentIntensity),rn&&(we.setValue(F,"toneMappingExposure",y.toneMappingExposure),St.needsLights&&Wp(On,Er),nt&&V.fog===!0&&lt.refreshFogUniforms(On,nt),lt.refreshMaterialUniforms(On,V,W,Q,p.state.transmissionRenderTarget[E.id]),Ks.upload(F,Vu(St),On,C)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ks.upload(F,Vu(St),On,C),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&we.setValue(F,"center",k.center),we.setValue(F,"modelViewMatrix",k.modelViewMatrix),we.setValue(F,"normalMatrix",k.normalMatrix),we.setValue(F,"modelMatrix",k.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let yn=V.uniformsGroups;for(let Ci=0,Ii=yn.length;Ci<Ii;Ci++){let Wu=yn[Ci];N.update(Wu,An),N.bind(Wu,An)}}return An}function Wp(E,U){E.ambientLightColor.needsUpdate=U,E.lightProbe.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function qp(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,U,H){Pt.get(E.texture).__webglTexture=U,Pt.get(E.depthTexture).__webglTexture=H;let V=Pt.get(E);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=H===void 0,V.__autoAllocateDepthBuffer||$t.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,U){let H=Pt.get(E);H.__webglFramebuffer=U,H.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,H=0){R=E,S=U,T=H;let V=!0,k=null,nt=!1,ut=!1;if(E){let _t=Pt.get(E);if(_t.__useDefaultFramebuffer!==void 0)Dt.bindFramebuffer(F.FRAMEBUFFER,null),V=!1;else if(_t.__webglFramebuffer===void 0)C.setupRenderTarget(E);else if(_t.__hasExternalTextures)C.rebindTextures(E,Pt.get(E.texture).__webglTexture,Pt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Mt=E.depthTexture;if(_t.__boundDepthTexture!==Mt){if(Mt!==null&&Pt.has(Mt)&&(E.width!==Mt.image.width||E.height!==Mt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(E)}}let Ft=E.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(ut=!0);let Vt=Pt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Vt[U])?k=Vt[U][H]:k=Vt[U],nt=!0):E.samples>0&&C.useMultisampledRTT(E)===!1?k=Pt.get(E).__webglMultisampledFramebuffer:Array.isArray(Vt)?k=Vt[H]:k=Vt,P.copy(E.viewport),L.copy(E.scissor),z=E.scissorTest}else P.copy(wt).multiplyScalar(W).floor(),L.copy(Bt).multiplyScalar(W).floor(),z=he;if(Dt.bindFramebuffer(F.FRAMEBUFFER,k)&&V&&Dt.drawBuffers(E,k),Dt.viewport(P),Dt.scissor(L),Dt.setScissorTest(z),nt){let _t=Pt.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,_t.__webglTexture,H)}else if(ut){let _t=Pt.get(E.texture),Ft=U||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,_t.__webglTexture,H||0,Ft)}w=-1},this.readRenderTargetPixels=function(E,U,H,V,k,nt,ut){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Pt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ut!==void 0&&(yt=yt[ut]),yt){Dt.bindFramebuffer(F.FRAMEBUFFER,yt);try{let _t=E.texture,Ft=_t.format,Vt=_t.type;if(!jt.textureFormatReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!jt.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-V&&H>=0&&H<=E.height-k&&F.readPixels(U,H,V,k,qt.convert(Ft),qt.convert(Vt),nt)}finally{let _t=R!==null?Pt.get(R).__webglFramebuffer:null;Dt.bindFramebuffer(F.FRAMEBUFFER,_t)}}},this.readRenderTargetPixelsAsync=async function(E,U,H,V,k,nt,ut){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Pt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ut!==void 0&&(yt=yt[ut]),yt){let _t=E.texture,Ft=_t.format,Vt=_t.type;if(!jt.textureFormatReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!jt.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=E.width-V&&H>=0&&H<=E.height-k){Dt.bindFramebuffer(F.FRAMEBUFFER,yt);let Mt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Mt),F.bufferData(F.PIXEL_PACK_BUFFER,nt.byteLength,F.STREAM_READ),F.readPixels(U,H,V,k,qt.convert(Ft),qt.convert(Vt),0);let ne=R!==null?Pt.get(R).__webglFramebuffer:null;Dt.bindFramebuffer(F.FRAMEBUFFER,ne);let ge=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Zm(F,ge,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Mt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,nt),F.deleteBuffer(Mt),F.deleteSync(ge),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,U=null,H=0){E.isTexture!==!0&&(kr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,E=arguments[1]);let V=Math.pow(2,-H),k=Math.floor(E.image.width*V),nt=Math.floor(E.image.height*V),ut=U!==null?U.x:0,yt=U!==null?U.y:0;C.setTexture2D(E,0),F.copyTexSubImage2D(F.TEXTURE_2D,H,0,0,ut,yt,k,nt),Dt.unbindTexture()},this.copyTextureToTexture=function(E,U,H=null,V=null,k=0){E.isTexture!==!0&&(kr("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,E=arguments[1],U=arguments[2],k=arguments[3]||0,H=null);let nt,ut,yt,_t,Ft,Vt,Mt,ne,ge,Me=E.isCompressedTexture?E.mipmaps[k]:E.image;H!==null?(nt=H.max.x-H.min.x,ut=H.max.y-H.min.y,yt=H.isBox3?H.max.z-H.min.z:1,_t=H.min.x,Ft=H.min.y,Vt=H.isBox3?H.min.z:0):(nt=Me.width,ut=Me.height,yt=Me.depth||1,_t=0,Ft=0,Vt=0),V!==null?(Mt=V.x,ne=V.y,ge=V.z):(Mt=0,ne=0,ge=0);let tn=qt.convert(U.format),ae=qt.convert(U.type),St;U.isData3DTexture?(C.setTexture3D(U,0),St=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(C.setTexture2DArray(U,0),St=F.TEXTURE_2D_ARRAY):(C.setTexture2D(U,0),St=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let ti=F.getParameter(F.UNPACK_ROW_LENGTH),ce=F.getParameter(F.UNPACK_IMAGE_HEIGHT),An=F.getParameter(F.UNPACK_SKIP_PIXELS),As=F.getParameter(F.UNPACK_SKIP_ROWS),rn=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Me.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Me.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,_t),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ft),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Vt);let Er=E.isDataArrayTexture||E.isData3DTexture,we=U.isDataArrayTexture||U.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let On=Pt.get(E),Ar=Pt.get(U),yn=Pt.get(On.__renderTarget),Ci=Pt.get(Ar.__renderTarget);Dt.bindFramebuffer(F.READ_FRAMEBUFFER,yn.__webglFramebuffer),Dt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ci.__webglFramebuffer);for(let Ii=0;Ii<yt;Ii++)Er&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Pt.get(E).__webglTexture,k,Vt+Ii),E.isDepthTexture?(we&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Pt.get(U).__webglTexture,k,ge+Ii),F.blitFramebuffer(_t,Ft,nt,ut,Mt,ne,nt,ut,F.DEPTH_BUFFER_BIT,F.NEAREST)):we?F.copyTexSubImage3D(St,k,Mt,ne,ge+Ii,_t,Ft,nt,ut):F.copyTexSubImage2D(St,k,Mt,ne,ge+Ii,_t,Ft,nt,ut);Dt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Dt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else we?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(St,k,Mt,ne,ge,nt,ut,yt,tn,ae,Me.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(St,k,Mt,ne,ge,nt,ut,yt,tn,Me.data):F.texSubImage3D(St,k,Mt,ne,ge,nt,ut,yt,tn,ae,Me):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,k,Mt,ne,nt,ut,tn,ae,Me.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,k,Mt,ne,Me.width,Me.height,tn,Me.data):F.texSubImage2D(F.TEXTURE_2D,k,Mt,ne,nt,ut,tn,ae,Me);F.pixelStorei(F.UNPACK_ROW_LENGTH,ti),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ce),F.pixelStorei(F.UNPACK_SKIP_PIXELS,An),F.pixelStorei(F.UNPACK_SKIP_ROWS,As),F.pixelStorei(F.UNPACK_SKIP_IMAGES,rn),k===0&&U.generateMipmaps&&F.generateMipmap(St),Dt.unbindTexture()},this.copyTextureToTexture3D=function(E,U,H=null,V=null,k=0){return E.isTexture!==!0&&(kr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,V=arguments[1]||null,E=arguments[2],U=arguments[3],k=arguments[4]||0),kr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,U,H,V,k)},this.initRenderTarget=function(E){Pt.get(E).__webglFramebuffer===void 0&&C.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?C.setTextureCube(E,0):E.isData3DTexture?C.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?C.setTexture2DArray(E,0):C.setTexture2D(E,0),Dt.unbindTexture()},this.resetState=function(){S=0,T=0,R=null,Dt.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}};var gi=class extends ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Yr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Xl,this.updateRanges=[],this.version=0,this.uuid=Dn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},$e=new I,Kr=class r{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Pn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Pn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Pn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Pn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Pn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),i=fe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),i=fe(i,this.array),s=fe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new zt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Xf=new I,Yf=new Qt,Kf=new Qt,Ky=new I,Zf=new At,Vo=new I,rl=new hn,$f=new At,ol=new ir,ls=class extends It{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ku,this.bindMatrix=new At,this.bindMatrixInverse=new At,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new wn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Vo),this.boundingBox.expandByPoint(Vo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new hn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Vo),this.boundingSphere.expandByPoint(Vo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rl.copy(this.boundingSphere),rl.applyMatrix4(i),t.ray.intersectsSphere(rl)!==!1&&($f.copy(i).invert(),ol.copy(t.ray).applyMatrix4($f),!(this.boundingBox!==null&&ol.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ol)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Qt,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Ku?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Mm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Yf.fromBufferAttribute(i.attributes.skinIndex,t),Kf.fromBufferAttribute(i.attributes.skinWeight,t),Xf.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){let o=Kf.getComponent(s);if(o!==0){let a=Yf.getComponent(s);Zf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Ky.copy(Xf).applyMatrix4(Zf),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},hs=class extends ye{constructor(){super(),this.isBone=!0,this.type="Bone"}},Xn=class extends Be{constructor(t=null,e=1,n=1,i,s,o,a,c,l=Oe,u=Oe,f,d){super(null,o,a,c,l,u,i,s,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},jf=new At,Zy=new At,us=class r{constructor(t=[],e=[]){this.uuid=Dn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new At)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new At;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=t.length;s<o;s++){let a=t[s]?t[s].matrixWorld:Zy;jf.multiplyMatrices(a,e[s]),jf.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Xn(e,t,t,en,Ln);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let s=t.bones[n],o=e[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new hs),this.bones.push(o),this.boneInverses.push(new At().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},dn=class extends zt{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Vs=new At,Jf=new At,Go=[],Qf=new wn,$y=new At,Lr=new It,Dr=new hn,fs=class extends It{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new dn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,$y)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new wn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vs),Qf.copy(t.boundingBox).applyMatrix4(Vs),this.boundingBox.union(Qf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vs),Dr.copy(t.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(Dr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Lr.geometry=this.geometry,Lr.material=this.material,Lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dr.copy(this.boundingSphere),Dr.applyMatrix4(n),t.ray.intersectsSphere(Dr)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Vs),Jf.multiplyMatrices(n,Vs),Lr.matrixWorld=Jf,Lr.raycast(t,Go);for(let o=0,a=Go.length;o<a;o++){let c=Go[o];c.instanceId=s,c.object=this,e.push(c)}Go.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new dn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xn(new Float32Array(i*this.count),i,this.count,ur,Ln));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ds=class extends un{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},la=new I,ha=new I,td=new At,Nr=new ir,Wo=new hn,al=new I,ed=new I,ar=class extends ye{constructor(t=new oe,e=new ds){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)la.fromBufferAttribute(e,i-1),ha.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=la.distanceTo(ha);t.setAttribute("lineDistance",new se(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(i),Wo.radius+=s,t.ray.intersectsSphere(Wo)===!1)return;td.copy(i).invert(),Nr.copy(t.ray).applyMatrix4(td);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let h=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=h,m=g-1;v<m;v+=l){let p=u.getX(v),x=u.getX(v+1),_=qo(this,t,Nr,c,p,x);_&&e.push(_)}if(this.isLineLoop){let v=u.getX(g-1),m=u.getX(h),p=qo(this,t,Nr,c,v,m);p&&e.push(p)}}else{let h=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let v=h,m=g-1;v<m;v+=l){let p=qo(this,t,Nr,c,v,v+1);p&&e.push(p)}if(this.isLineLoop){let v=qo(this,t,Nr,c,g-1,h);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function qo(r,t,e,n,i,s){let o=r.geometry.attributes.position;if(la.fromBufferAttribute(o,i),ha.fromBufferAttribute(o,s),e.distanceSqToSegment(la,ha,al,ed)>n)return;al.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(al);if(!(c<t.near||c>t.far))return{distance:c,point:ed.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}var nd=new I,id=new I,cr=class extends ar{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)nd.fromBufferAttribute(e,i),id.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+nd.distanceTo(id);t.setAttribute("lineDistance",new se(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ua=class extends ar{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Zr=class extends un{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},sd=new At,ah=new ir,Xo=new hn,Yo=new I,fa=class extends ye{constructor(t=new oe,e=new Zr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xo.copy(n.boundingSphere),Xo.applyMatrix4(i),Xo.radius+=s,t.ray.intersectsSphere(Xo)===!1)return;sd.copy(i).invert(),ah.copy(t.ray).applyMatrix4(sd);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),h=Math.min(l.count,o.start+o.count);for(let g=d,v=h;g<v;g++){let m=l.getX(g);Yo.fromBufferAttribute(f,m),rd(Yo,m,c,i,t,e,this)}}else{let d=Math.max(0,o.start),h=Math.min(f.count,o.start+o.count);for(let g=d,v=h;g<v;g++)Yo.fromBufferAttribute(f,g),rd(Yo,g,c,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function rd(r,t,e,n,i,s,o){let a=ah.distanceSqToPoint(r);if(a<e){let c=new I;ah.closestPointToPoint(r,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var da=class r extends oe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],o=[],a=[],c=[],l=new I,u=new Rt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let h=n+f/e*i;l.x=t*Math.cos(h),l.y=t*Math.sin(h),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,c.push(u.x,u.y)}for(let f=1;f<=e;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(a,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ps=class r extends oe{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),s=Math.floor(s);let u=[],f=[],d=[],h=[],g=0,v=[],m=n/2,p=0;x(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new se(f,3)),this.setAttribute("normal",new se(d,3)),this.setAttribute("uv",new se(h,2));function x(){let y=new I,A=new I,S=0,T=(e-t)/n;for(let R=0;R<=s;R++){let w=[],M=R/s,P=M*(e-t)+t;for(let L=0;L<=i;L++){let z=L/i,G=z*c+a,Y=Math.sin(G),q=Math.cos(G);A.x=P*Y,A.y=-M*n+m,A.z=P*q,f.push(A.x,A.y,A.z),y.set(Y,T,q).normalize(),d.push(y.x,y.y,y.z),h.push(z,1-M),w.push(g++)}v.push(w)}for(let R=0;R<i;R++)for(let w=0;w<s;w++){let M=v[w][R],P=v[w+1][R],L=v[w+1][R+1],z=v[w][R+1];(t>0||w!==0)&&(u.push(M,P,z),S+=3),(e>0||w!==s-1)&&(u.push(P,L,z),S+=3)}l.addGroup(p,S,0),p+=S}function _(y){let A=g,S=new Rt,T=new I,R=0,w=y===!0?t:e,M=y===!0?1:-1;for(let L=1;L<=i;L++)f.push(0,m*M,0),d.push(0,M,0),h.push(.5,.5),g++;let P=g;for(let L=0;L<=i;L++){let G=L/i*c+a,Y=Math.cos(G),q=Math.sin(G);T.x=w*q,T.y=m*M,T.z=w*Y,f.push(T.x,T.y,T.z),d.push(0,M,0),S.x=Y*.5+.5,S.y=q*.5*M+.5,h.push(S.x,S.y),g++}for(let L=0;L<i;L++){let z=A+L,G=P+L;y===!0?u.push(G,G+1,z):u.push(G+1,G,z),R+=3}l.addGroup(p,R,y===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ch=class r extends oe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],o=[];a(i),l(n),u(),this.setAttribute("position",new se(s,3)),this.setAttribute("normal",new se(s.slice(),3)),this.setAttribute("uv",new se(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let _=new I,y=new I,A=new I;for(let S=0;S<e.length;S+=3)h(e[S+0],_),h(e[S+1],y),h(e[S+2],A),c(_,y,A,x)}function c(x,_,y,A){let S=A+1,T=[];for(let R=0;R<=S;R++){T[R]=[];let w=x.clone().lerp(y,R/S),M=_.clone().lerp(y,R/S),P=S-R;for(let L=0;L<=P;L++)L===0&&R===S?T[R][L]=w:T[R][L]=w.clone().lerp(M,L/P)}for(let R=0;R<S;R++)for(let w=0;w<2*(S-R)-1;w++){let M=Math.floor(w/2);w%2===0?(d(T[R][M+1]),d(T[R+1][M]),d(T[R][M])):(d(T[R][M+1]),d(T[R+1][M+1]),d(T[R+1][M]))}}function l(x){let _=new I;for(let y=0;y<s.length;y+=3)_.x=s[y+0],_.y=s[y+1],_.z=s[y+2],_.normalize().multiplyScalar(x),s[y+0]=_.x,s[y+1]=_.y,s[y+2]=_.z}function u(){let x=new I;for(let _=0;_<s.length;_+=3){x.x=s[_+0],x.y=s[_+1],x.z=s[_+2];let y=m(x)/2/Math.PI+.5,A=p(x)/Math.PI+.5;o.push(y,1-A)}g(),f()}function f(){for(let x=0;x<o.length;x+=6){let _=o[x+0],y=o[x+2],A=o[x+4],S=Math.max(_,y,A),T=Math.min(_,y,A);S>.9&&T<.1&&(_<.2&&(o[x+0]+=1),y<.2&&(o[x+2]+=1),A<.2&&(o[x+4]+=1))}}function d(x){s.push(x.x,x.y,x.z)}function h(x,_){let y=x*3;_.x=t[y+0],_.y=t[y+1],_.z=t[y+2]}function g(){let x=new I,_=new I,y=new I,A=new I,S=new Rt,T=new Rt,R=new Rt;for(let w=0,M=0;w<s.length;w+=9,M+=6){x.set(s[w+0],s[w+1],s[w+2]),_.set(s[w+3],s[w+4],s[w+5]),y.set(s[w+6],s[w+7],s[w+8]),S.set(o[M+0],o[M+1]),T.set(o[M+2],o[M+3]),R.set(o[M+4],o[M+5]),A.copy(x).add(_).add(y).divideScalar(3);let P=m(A);v(S,M+0,x,P),v(T,M+2,_,P),v(R,M+4,y,P)}}function v(x,_,y,A){A<0&&x.x===1&&(o[_]=x.x-1),y.x===0&&y.z===0&&(o[_]=A/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.details)}},pa=class r extends ch{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var Bi=class r extends oe{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],f=new I,d=new I,h=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let x=[],_=p/n,y=0;p===0&&o===0?y=.5/e:p===n&&c===Math.PI&&(y=-.5/e);for(let A=0;A<=e;A++){let S=A/e;f.x=-t*Math.cos(i+S*s)*Math.sin(o+_*a),f.y=t*Math.cos(o+_*a),f.z=t*Math.sin(i+S*s)*Math.sin(o+_*a),g.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),m.push(S+y,1-_),x.push(l++)}u.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){let _=u[p][x+1],y=u[p][x],A=u[p+1][x],S=u[p+1][x+1];(p!==0||o>0)&&h.push(_,y,S),(p!==n-1||c<Math.PI)&&h.push(y,A,S)}this.setIndex(h),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(v,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var sn=class extends un{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bd,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},pn=class extends sn{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Rt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return We(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ct(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ct(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ct(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Ko(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function jy(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Jy(r){function t(i,s){return r[i]-r[s]}let e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function od(r,t,e){let n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){let a=e[s]*t;for(let c=0;c!==t;++c)i[o++]=r[a+c]}return i}function Nd(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(t.push(s.time),e.push.apply(e,o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(t.push(s.time),o.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(t.push(s.time),e.push(o)),s=r[i++];while(s!==void 0)}var Hi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},lh=class extends Hi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zu,endingEnd:Zu}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case $u:s=t,a=2*e-n;break;case ju:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case $u:o=t,c=2*n-e;break;case ju:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,h=this._weightNext,g=(n-e)/(i-e),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,x=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,_=(-1-h)*m+(1.5+h)*v+.5*g,y=h*m-h*v;for(let A=0;A!==a;++A)s[A]=p*o[u+A]+x*o[l+A]+_*o[c+A]+y*o[f+A];return s}},hh=class extends Hi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(i-e),f=1-u;for(let d=0;d!==a;++d)s[d]=o[l+d]*f+o[c+d]*u;return s}},uh=class extends Hi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},bn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ko(e,this.TimeBufferType),this.values=Ko(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ko(t.times,Array),values:Ko(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new uh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new hh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new lh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case tr:e=this.InterpolantFactoryMethodDiscrete;break;case er:e=this.InterpolantFactoryMethodLinear;break;case Lc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return tr;case this.InterpolantFactoryMethodLinear:return er;case this.InterpolantFactoryMethodSmooth:return Lc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&jy(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Lc,s=t.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(i)c=!0;else{let f=a*n,d=f-n,h=f+n;for(let g=0;g!==n;++g){let v=e[f+g];if(v!==e[d+g]||v!==e[h+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let h=0;h!==n;++h)e[d+h]=e[f+h]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=er;var Vi=class extends bn{constructor(t,e,n){super(t,e,n)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=tr;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var ma=class extends bn{};ma.prototype.ValueTypeName="color";var vi=class extends bn{};vi.prototype.ValueTypeName="number";var fh=class extends Hi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let u=l+a;l!==u;l+=4)be.slerpFlat(s,0,o,l-a,o,l,c);return s}},xi=class extends bn{InterpolantFactoryMethodLinear(t){return new fh(this.times,this.values,this.getValueSize(),t)}};xi.prototype.ValueTypeName="quaternion";xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends bn{constructor(t,e,n){super(t,e,n)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=tr;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var yi=class extends bn{};yi.prototype.ValueTypeName="vector";var ga=class{constructor(t="",e=-1,n=[],i=wm){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Dn(),this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(t1(n[o]).scale(i));let s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let s=0,o=n.length;s!==o;++s)e.push(bn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let s=e.length,o=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);let u=Jy(c);c=od(c,1,u),l=od(l,1,u),!i&&c[0]===0&&(c.push(s),l.push(l[0])),o.push(new vi(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){let l=t[a],u=l.name.match(s);if(u&&u.length>1){let f=u[1],d=i[f];d||(i[f]=d=[]),d.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(f,d,h,g,v){if(h.length!==0){let m=[],p=[];Nd(h,m,p,g),m.length!==0&&v.push(new f(d,m,p))}},i=[],s=t.name||"default",o=t.fps||30,a=t.blendMode,c=t.length||-1,l=t.hierarchy||[];for(let f=0;f<l.length;f++){let d=l[f].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let h={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let v=0;v<d[g].morphTargets.length;v++)h[d[g].morphTargets[v]]=-1;for(let v in h){let m=[],p=[];for(let x=0;x!==d[g].morphTargets.length;++x){let _=d[g];m.push(_.time),p.push(_.morphTarget===v?1:0)}i.push(new vi(".morphTargetInfluence["+v+"]",m,p))}c=h.length*o}else{let h=".bones["+e[f].name+"]";n(yi,h+".position",d,"pos",i),n(xi,h+".quaternion",d,"rot",i),n(yi,h+".scale",d,"scl",i)}}return i.length===0?null:new this(s,c,i,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Qy(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return vi;case"vector":case"vector2":case"vector3":case"vector4":return yi;case"color":return ma;case"quaternion":return xi;case"bool":case"boolean":return Vi;case"string":return Gi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function t1(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=Qy(r.type);if(r.times===void 0){let e=[],n=[];Nd(r.keys,e,n,"value"),r.times=e,r.values=n}return t.parse!==void 0?t.parse(r):new t(r.name,r.times,r.values,r.interpolation)}var zi={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},dh=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,s===!1&&i.onStart!==void 0&&i.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=l.length;f<d;f+=2){let h=l[f],g=l[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return g}return null}}},e1=new dh,_i=class{constructor(t){this.manager=t!==void 0?t:e1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};_i.DEFAULT_MATERIAL_NAME="__DEFAULT";var oi={},ph=class extends Error{constructor(t,e){super(t),this.response=e}},$r=class extends _i{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=zi.get(t);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if(oi[t]!==void 0){oi[t].push({onLoad:e,onProgress:n,onError:i});return}oi[t]=[],oi[t].push({onLoad:e,onProgress:n,onError:i});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=oi[t],f=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),h=d?parseInt(d):0,g=h!==0,v=0,m=new ReadableStream({start(p){x();function x(){f.read().then(({done:_,value:y})=>{if(_)p.close();else{v+=y.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:h});for(let S=0,T=u.length;S<T;S++){let R=u[S];R.onProgress&&R.onProgress(A)}p.enqueue(y),x()}},_=>{p.error(_)})}}});return new Response(m)}else throw new ph(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a===void 0)return l.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),d=f&&f[1]?f[1].toLowerCase():void 0,h=new TextDecoder(d);return l.arrayBuffer().then(g=>h.decode(g))}}}).then(l=>{zi.add(t,l);let u=oi[t];delete oi[t];for(let f=0,d=u.length;f<d;f++){let h=u[f];h.onLoad&&h.onLoad(l)}}).catch(l=>{let u=oi[t];if(u===void 0)throw this.manager.itemError(t),l;delete oi[t];for(let f=0,d=u.length;f<d;f++){let h=u[f];h.onError&&h.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}};var mh=class extends _i{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=zi.get(t);if(o!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o;let a=Wr("img");function c(){u(),zi.add(t,this),e&&e(this),s.manager.itemEnd(t)}function l(f){u(),i&&i(f),s.manager.itemError(t),s.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(t),a.src=t,a}};var va=class extends _i{constructor(t){super(t)}load(t,e,n,i){let s=new Be,o=new mh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}},lr=class extends ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},xa=class extends lr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ct(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},cl=new At,ad=new I,cd=new I,jr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cs,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new Qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;ad.setFromMatrixPosition(t.matrixWorld),e.position.copy(ad),cd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cd),e.updateMatrixWorld(),cl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(cl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},gh=class extends jr{constructor(){super(new Re(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=nr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},ya=class extends lr{constructor(t,e,n=0,i=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.target=new ye,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new gh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},ld=new At,Ur=new I,ll=new I,vh=class extends jr{constructor(){super(new Re(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Rt(4,2),this._viewportCount=6,this._viewports=[new Qt(2,1,1,1),new Qt(0,1,1,1),new Qt(3,1,1,1),new Qt(1,1,1,1),new Qt(3,0,1,1),new Qt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Ur.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ur),ll.copy(n.position),ll.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ll),n.updateMatrixWorld(),i.makeTranslation(-Ur.x,-Ur.y,-Ur.z),ld.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ld)}},_a=class extends lr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new vh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},xh=class extends jr{constructor(){super(new qn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hr=class extends lr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.target=new ye,this.shadow=new xh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Wi=class{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},qi=class extends oe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ma=class extends _i{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=zi.get(t);if(o!==void 0){if(s.manager.itemStart(t),o.then){o.then(l=>{e&&e(l),s.manager.itemEnd(t)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(t,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return zi.add(t,l),e&&e(l),s.manager.itemEnd(t),l}).catch(function(l){i&&i(l),zi.remove(t),s.manager.itemError(t),s.manager.itemEnd(t)});zi.add(t,c),s.manager.itemStart(t)}};var Lh="\\[\\]\\.:\\/",n1=new RegExp("["+Lh+"]","g"),Dh="[^"+Lh+"]",i1="[^"+Lh.replace("\\.","")+"]",s1=/((?:WC+[\/:])*)/.source.replace("WC",Dh),r1=/(WCOD+)?/.source.replace("WCOD",i1),o1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dh),a1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dh),c1=new RegExp("^"+s1+r1+o1+a1+"$"),l1=["material","materials","bones","map"],yh=class{constructor(t,e,n){let i=n||ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ve=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(n1,"")}static parseTrackName(t){let e=c1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);l1.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ve.Composite=yh;ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ve.prototype.GetterByBindingType=[ve.prototype._getValue_direct,ve.prototype._getValue_array,ve.prototype._getValue_arrayElement,ve.prototype._getValue_toArray];ve.prototype.SetterByBindingTypeAndVersioning=[[ve.prototype._setValue_direct,ve.prototype._setValue_direct_setNeedsUpdate,ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_array,ve.prototype._setValue_array_setNeedsUpdate,ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_arrayElement,ve.prototype._setValue_arrayElement_setNeedsUpdate,ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_fromArray,ve.prototype._setValue_fromArray_setNeedsUpdate,ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nM=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Qe=new URLSearchParams(location.search),h1=matchMedia("(pointer:coarse)").matches&&navigator.maxTouchPoints>0,Ce=Qe.has("phone")?Qe.get("phone")!=="0":h1;var dt=(r,t=0,e=1)=>r<t?t:r>e?e:r,Xt=(r,t,e)=>r+(t-r)*e,De=(r,t,e)=>{let n=dt((e-r)/(t-r));return n*n*(3-2*n)},le=(r,t,e,n)=>r+(t-r)*(1-Math.exp(-e*n)),Sn=Math.PI*2;function Yn(r){let t=r>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Fe=Yn(1234),mt=(r,t)=>r+(t-r)*Fe(),de=(r,t)=>{let e=(t-r)%Sn;return e>Math.PI&&(e-=Sn),e<-Math.PI&&(e+=Sn),e},Aa=(r,t)=>{let e=Math.imul(r,374761393)+Math.imul(t,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296};function Qr(r,t){let e=Math.floor(r),n=Math.floor(t),i=r-e,s=t-n;return i=i*i*i*(i*(i*6-15)+10),s=s*s*s*(s*(s*6-15)+10),Xt(Xt(Aa(e,n),Aa(e+1,n),i),Xt(Aa(e,n+1),Aa(e+1,n+1),i),s)}function to(r,t,e=5){let n=0,i=.5;for(let s=0;s<e;s++){n+=i*Qr(r,t);let o=r*.8-t*.6;t=(r*.6+t*.8)*2.03+7.1,r=o*2.03+3.7,i*=.5}return n}function eo(r,t,e=5){let n=0,i=.5,s=1;for(let o=0;o<e;o++){let a=1-Math.abs(Qr(r,t)*2-1);a*=a,n+=i*a*s,s=dt(a*1.6);let c=r*.8-t*.6;t=(r*.6+t*.8)*2.05+5.1,r=c*2.05+1.7,i*=.5}return n}var no=new I(-.4,.185,-1).normalize(),Nh={x0:-512,z0:-768,size:1024,n:256},Ra={x0:-160,z0:-330,sx:320,sz:400},Uh=r=>-.0011*Math.pow(Math.max(0,-r-140),2)*.55,u1=r=>Xt(106,190,De(20,-520,r))+De(-520,-1500,r)*260-De(40,130,r)*44+De(170,900,r)*330;function Ud(r,t){let e=Uh(t),n=u1(t)+(Qr(t*.021+4,r>e?1.5:8.2)-.5)*44*De(-30,-110,t),i=Math.abs(r-e)-n,s=5*De(-170,-10,t)+(to(r*.018+3,t*.018,4)-.5)*7*De(4,-46,t)+(Qr(r*.13,t*.13)-.5)*.7*De(0,-20,t);if(i>-14){let a=De(-14,190,i),c=De(-14,24,i),l=(to(r*.004+5,t*.004,3)-.5)*130,u=(to(r*.004,t*.004+9,3)-.5)*130,f=eo((r+l)*.0021+11,(t+u)*.0021+3,7),d=eo((r+u*.4)*.0125,(t+l*.4)*.0125,5);s+=c*(16+26*d)+a*(30+330*f+46*d)+De(120,1100,i)*230*to(r*.0013,t*.0013,3)}{let a=Math.hypot(r,t+60);if(a>420&&t<0){let c=(r*no.x+(t+60)*no.z)/(a*Math.hypot(no.x,no.z)),l=De(.955,.995,c)*De(420,900,a);s=Xt(s,Math.min(s,30+s*.22),l)}}let o=De(120,420,t);if(o>0){let a=De(60,330,Math.abs(r+10));s+=o*eo(r*.004+2,t*.004+9,6)*Xt(70,330,a)+o*Xt(10,110,a)+De(900,1700,t)*260*eo(r*.0016+5,t*.0016+1,6)}return s}var Ie={x0:-260,z0:-560,n:330,m:460,c:1.6,d:null};function kd(){Ie.d=new Float32Array(Ie.n*Ie.m);for(let r=0;r<Ie.m;r++)for(let t=0;t<Ie.n;t++)Ie.d[r*Ie.n+t]=Ud(Ie.x0+t*Ie.c,Ie.z0+r*Ie.c)}function Zn(r,t){let e=(r-Ie.x0)/Ie.c,n=(t-Ie.z0)/Ie.c,i=e|0,s=n|0;if(e<0||n<0||i>=Ie.n-1||s>=Ie.m-1)return Ud(r,t);let o=e-i,a=n-s,c=s*Ie.n+i,l=Ie.d;return(l[c]*(1-o)+l[c+1]*o)*(1-a)+(l[c+Ie.n]*(1-o)+l[c+Ie.n+1]*o)*a}var Tt={uTime:{value:0},uSunDir:{value:no.clone()},uSunCol:{value:new Ct(1,.56,.26)},uSunI:{value:1},uAmb:{value:new Ct(.16,.2,.3)},uStorm:{value:0},uWet:{value:0},uFlash:{value:0},uFlashPos:{value:new I(0,300,-300)},tHorizon:{value:null},uHz:{value:new I(Nh.x0,Nh.z0,Nh.size)},tNoise3:{value:null},tNoise2:{value:null},tBurn:{value:null},uBurn:{value:new Qt(Ra.x0,Ra.z0,Ra.sx,Ra.sz)},uLPos:{value:[0,1,2,3,4,5].map(()=>new Qt(0,-999,0,1))},uLCol:{value:[0,1,2,3,4,5].map(()=>new I)}},io=`
uniform float uTime,uSunI,uStorm,uWet,uFlash;uniform vec3 uSunDir,uSunCol,uAmb,uFlashPos,uHz;uniform vec4 uBurn;
uniform sampler2D tHorizon,tNoise2,tBurn;uniform vec4 uLPos[6];uniform vec3 uLCol[6];
float sunHorizon(vec3 p){vec2 q=(p.xz-uHz.xy)/uHz.z;float h=texture2D(tHorizon,clamp(q,.002,.998)).r;return smoothstep(-5.,9.,p.y-h);}
float cloudGobo(vec3 p){vec2 q=p.xz-uSunDir.xz/uSunDir.y*p.y*.35;q=q*.0022+vec2(uTime*.0024,uTime*.0011);
  float n=texture2D(tNoise2,q).r*.65+texture2D(tNoise2,q*2.7+.3).r*.35;return mix(1.,smoothstep(.40,.62,n),.72+.2*uStorm);}
`;function Fd(){let t=(d,h,g,v)=>{d=(d%g+g)%g,h=(h%g+g)%g;let m=Math.imul(d+v*131,374761393)+Math.imul(h+v*17,668265263);return m=Math.imul(m^m>>>13,1274126177),((m^m>>>16)>>>0)/4294967296},e=new Uint8Array(262144),n=d=>d*d*(3-2*d),i=(d,h,g,v)=>{let m=Math.floor(d),p=Math.floor(h),x=n(d-m),_=n(h-p);return Xt(Xt(t(m,p,g,v),t(m+1,p,g,v),x),Xt(t(m,p+1,g,v),t(m+1,p+1,g,v),x),_)};for(let d=0;d<256;d++)for(let h=0;h<256;h++){let g=(d*256+h)*4;for(let v=0;v<4;v++){let m=0,p=.5,x=v===3?32:v===1?16:6;for(let _=0;_<5;_++)m+=p*i(h/256*x,d/256*x,x,v*9+_),x*=2,p*=.5;e[g+v]=dt((m-.5)*1.5+.5)*255}}let s=new Xn(e,256,256,en);s.wrapS=s.wrapT=ln,s.minFilter=cn,s.magFilter=xe,s.generateMipmaps=!0,s.needsUpdate=!0,Tt.tNoise2.value=s;let o=48,a=new Uint8Array(o*o*o*2),c=(d,h,g,v,m)=>{d=(d+v)%v,h=(h+v)%v,g=(g+v)%v;let p=Math.imul(d+m*31,374761393)+Math.imul(h,668265263)+Math.imul(g,1440662683);return p=Math.imul(p^p>>>13,1274126177),((p^p>>>16)>>>0)/4294967296},l=(d,h,g,v,m)=>{let p=Math.floor(d),x=Math.floor(h),_=Math.floor(g),y=n(d-p),A=n(h-x),S=n(g-_),T=R=>Xt(Xt(c(p,x,_+R,v,m),c(p+1,x,_+R,v,m),y),Xt(c(p,x+1,_+R,v,m),c(p+1,x+1,_+R,v,m),y),A);return Xt(T(0),T(1),S)},u=(d,h,g,v,m)=>{let p=Math.floor(d),x=Math.floor(h),_=Math.floor(g),y=9;for(let A=-1;A<2;A++)for(let S=-1;S<2;S++)for(let T=-1;T<2;T++){let R=p+A,w=x+S,M=_+T,P=R+c(R,w,M,v,m)-d,L=w+c(R,w,M,v,m+1)-h,z=M+c(R,w,M,v,m+2)-g;y=Math.min(y,P*P+L*L+z*z)}return 1-Math.sqrt(y)};for(let d=0;d<o;d++)for(let h=0;h<o;h++)for(let g=0;g<o;g++){let v=(d*o*o+h*o+g)*2,m=g/o,p=h/o,x=d/o,_=l(m*4,p*4,x*4,4,1)*.55+l(m*8,p*8,x*8,8,2)*.3+l(m*16,p*16,x*16,16,3)*.15,y=u(m*4,p*4,x*4,4,5)*.65+u(m*8,p*8,x*8,8,8)*.35;a[v]=dt(_*.5+y*.6)*255,a[v+1]=dt(u(m*12,p*12,x*12,12,11))*255}let f=new qr(a,o,o,o);f.format=ba,f.wrapS=f.wrapT=f.wrapR=ln,f.minFilter=f.magFilter=xe,f.unpackAlignment=1,f.needsUpdate=!0,Tt.tNoise3.value=f}function Mi(r,t={}){return r.onBeforeCompile=e=>{Object.assign(e.uniforms,Tt,t.uniforms||{}),Ce&&(e.fragmentShader=`#define LITE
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
`+(t.fEmis||"")).replace("#include <lights_fragment_begin>",kt.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );",`getDirectionalLightInfo( directionalLight, directLight );
 directLight.color*=sunHorizon(wPos)*cloudGobo(wPos);`)).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
       {vec3 dfc=diffuseColor.rgb*(1.-metalnessFactor*.6);vec3 wn=inverseTransformDirection(normal,viewMatrix);
        if(uFlash>.001){vec3 fl=normalize(uFlashPos-wPos);reflectedLight.directDiffuse+=dfc*vec3(.62,.75,1.)*uFlash*(max(dot(wn,fl),0.)*.9+.12);
          vec3 h=normalize(fl+normalize(cameraPosition-wPos));reflectedLight.directSpecular+=vec3(.6,.75,1.)*uFlash*pow(max(dot(wn,h),0.),mix(90.,8.,material.roughness))*(1.-material.roughness)*.9;}
        for(int i=0;i<6;i++){vec3 L=uLPos[i].xyz-wPos;float d2=dot(L,L);float r=uLPos[i].w;float at=clamp(1.-d2/(r*r),0.,1.);at*=at/(1.+d2*.018);
          if(at>0.){L*=inversesqrt(d2+.01);reflectedLight.directDiffuse+=dfc*uLCol[i]*at*(max(dot(wn,L),0.)*.85+.15);}}
        ${t.trans||""}}`).replace("#include <opaque_fragment>",(t.fEnd||"")+`
#include <opaque_fragment>`),t.after&&t.after(e)},r.customProgramCacheKey=()=>t.key||r.uuid,r}var Kn=[];for(let r=0;r<6;r++)Kn.push({t:0,life:0});var vn={set(r,t,e,n){Tt.uLPos.value[r].set(t.x,t.y,t.z,n),Tt.uLCol.value[r].copy(e),Kn[r].hold=!0},off(r){Tt.uLCol.value[r].set(0,0,0),Kn[r].life=0},burst(r,t,e,n){let i=2;for(let s=2;s<6;s++)if(Kn[s].life<=0){i=s;break}else Kn[s].life-Kn[s].t<Kn[i].life-Kn[i].t&&(i=s);Kn[i]={t:0,life:n,col:t.clone()},Tt.uLPos.value[i].set(r.x,r.y,r.z,e)},update(r){for(let t=2;t<6;t++){let e=Kn[t];if(e.life>0){e.t+=r;let n=Math.max(0,1-e.t/e.life);Tt.uLCol.value[t].copy(e.col).multiplyScalar(n*n*(.85+.15*Math.sin(e.t*60))),n<=0&&(e.life=0,Tt.uLCol.value[t].set(0,0,0))}}}};var f1="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",d1=mn;Ce&&(kt.shadowmap_pars_fragment=kt.shadowmap_pars_fragment.replace("shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );",`{vec2 q=shadowCoord.xy*shadowMapSize-.5,f=fract(q),b=(floor(q)+.5)/shadowMapSize,e=1./shadowMapSize;float z=shadowCoord.z;
 shadow=mix(mix(texture2DCompare(shadowMap,b,z),texture2DCompare(shadowMap,b+vec2(e.x,0.),z),f.x),mix(texture2DCompare(shadowMap,b+vec2(0.,e.y),z),texture2DCompare(shadowMap,b+e,z),f.x),f.y);}`));var Ca=class{constructor(t){let e=this.r=new ca({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1,depth:!1,preserveDrawingBuffer:/shot/.test(location.search)});e.outputColorSpace=Ve,e.toneMapping=Vn,e.autoClear=!1,e.shadowMap.enabled=!0,e.shadowMap.type=Ce?hd:_h,e.info.autoReset=!1,this.scene=new gi,this.fx=new gi,this.camera=new Re(55,1,.3,6e3);let n=this.sun=new hr(16777215,1);n.castShadow=!0,n.shadow.mapSize.set(2048,2048),n.shadow.bias=-6e-4,n.shadow.normalBias=.35,n.shadow.radius=2.2,this.scene.add(n,n.target),this.hemi=new xa(9413832,3813936,1),this.scene.add(this.hemi),this.shadowFocus=new I(0,10,-60),this.shadowSize=150,this.scale=1,this.maxPix=1920*1080,this.dof={on:!0,focus:60,strength:0,cur:60},this.expo=1,this.grade={sat:1,warm:0,vig:1,ca:1,fade:0,hurt:0,bars:0},this.adaptive=!0,this.ft=16,this.q=2;let i=this.quad=new It(new He(2,2));i.frustumCulled=!1,this.qs=new gi,this.qs.add(i),this.qc=new qn(-1,1,1,-1,0,1);let s=this.white=new Xn(new Uint8Array([255,255,255,255]),1,1);s.needsUpdate=!0,this.fc=0,this.mats(),this.makeRT(16,16),this.timer=Ce&&!Qe.has("test")?null:e.getContext().getExtension("EXT_disjoint_timer_query_webgl2"),this.gpu=0,this.qry=[]}mat(t,e,n){return new Ot({vertexShader:f1,fragmentShader:t,uniforms:e,depthTest:!1,depthWrite:!1,defines:n||{},blending:Hn})}mats(){let t=`uniform sampler2D tDepth;uniform mat4 uInvP;uniform vec2 uNF;varying vec2 vUv;
      float lin(float d){return uNF.x*uNF.y/(uNF.y-d*(uNF.y-uNF.x));}
      vec3 vpos(vec2 uv,float d){vec4 q=uInvP*vec4(uv*2.-1.,d*2.-1.,1.);return q.xyz/q.w;}`;this.U={tDepth:{value:null},uInvP:{value:new At},uNF:{value:new Rt},uInvV:{value:new At},uRes:{value:new Rt},uFrame:{value:0}};let e=this.U;this.mAO=this.mat(t+`uniform vec2 uRes;uniform mat4 uP;
      float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
      void main(){float d=texture2D(tDepth,vUv).r;if(d>=.99999){gl_FragColor=vec4(1.);return;}vec3 p=vpos(vUv,d);
       vec2 e=1./uRes;vec3 dx1=vpos(vUv+vec2(e.x,0),texture2D(tDepth,vUv+vec2(e.x,0)).r)-p,dx2=p-vpos(vUv-vec2(e.x,0),texture2D(tDepth,vUv-vec2(e.x,0)).r);
       vec3 dy1=vpos(vUv+vec2(0,e.y),texture2D(tDepth,vUv+vec2(0,e.y)).r)-p,dy2=p-vpos(vUv-vec2(0,e.y),texture2D(tDepth,vUv-vec2(0,e.y)).r);
       vec3 n=normalize(cross(abs(dx1.z)<abs(dx2.z)?dx1:dx2,abs(dy1.z)<abs(dy2.z)?dy1:dy2));
       float R=clamp(-p.z*.03,.5,3.5);float rot=ign(gl_FragCoord.xy)*6.283;float o=0.;float pr=R/(-p.z)*uP[1][1]*.5;
       for(int i=0;i<9;i++){float a=rot+float(i)*2.4;float r=sqrt((float(i)+.5)/9.);vec2 q=vUv+vec2(cos(a)*uRes.y/uRes.x,sin(a))*r*pr;
         vec3 s=vpos(q,texture2D(tDepth,q).r)-p;float l=length(s);o+=max(dot(s,n)/l-.12,0.)*smoothstep(R*1.6,R*.4,l);}
       gl_FragColor=vec4(clamp(1.-o/9.*2.6,0.,1.),0,0,1);}`,{tDepth:e.tDepth,uInvP:e.uInvP,uNF:e.uNF,uRes:{value:new Rt},uP:{value:new At}}),this.mFog=this.mat(`precision highp sampler3D;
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
        gl_FragColor=vec4(S,T);}`,{...Tt,tDepth:e.tDepth,uInvP:e.uInvP,uNF:e.uNF,uInvV:e.uInvV,uCam:{value:new I},tShadow:{value:null},uShM:{value:new At},uFogD:{value:.012},uFogH:{value:9},uHaze:{value:9e-4},uAniso:{value:.68}},{STEPS:20}),this.mBlur=this.mat(t+`uniform sampler2D tA;uniform vec2 uRes;void main(){float d0=lin(texture2D(tDepth,vUv).r);vec4 s=vec4(0.);float w=0.;
      for(int y=0;y<4;y++)for(int x=0;x<4;x++){vec2 q=vUv+(vec2(x,y)-1.5)/uRes;float d=lin(texture2D(tDepth,q).r);float k=exp(-abs(d-d0)/(d0*.06+.4)*2.)+.0005;s+=texture2D(tA,q)*k;w+=k;}gl_FragColor=s/w;}`,{tA:{value:null},tDepth:e.tDepth,uInvP:e.uInvP,uNF:e.uNF,uRes:{value:new Rt}}),this.mComp=this.mat(t+`uniform sampler2D tScene,tAO,tFog,tFx;uniform vec2 uHalf;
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
        c*=mix(ao,1.,smoothstep(.5,3.,lum)*.8);vec4 f=up(tFog,d0);c=c*f.a+f.rgb;vec4 p=texture2D(tFx,vUv);c=c*(1.-p.a)+p.rgb;gl_FragColor=vec4(c,d0);}`,{tScene:{value:null},tAO:{value:null},tFog:{value:null},tFx:{value:null},uHalf:{value:new Rt},tDepth:e.tDepth,uInvP:e.uInvP,uNF:e.uNF});let n="uniform float uFocus,uStr;float coc(float d){float c=(d-uFocus)/d;return clamp(c*uStr,-1.,1.);}";this.mDofP=this.mat(`varying vec2 vUv;uniform sampler2D tA;uniform vec2 uPx;${n}void main(){vec3 s=vec3(0.);float w=0.,m=0.;for(int i=0;i<4;i++){vec2 o=vec2(i&1,i>>1)-.5;vec4 c=texture2D(tA,vUv+o*uPx);float k=1./(1.+max(c.r,max(c.g,c.b)));s+=c.rgb*k;w+=k;m+=coc(c.a);}gl_FragColor=vec4(s/w,m*.25);}`,{tA:{value:null},uPx:{value:new Rt},uFocus:{value:50},uStr:{value:0}}),this.mDof=this.mat(`varying vec2 vUv;uniform sampler2D tA;uniform vec2 uPx;uniform float uRad;
      void main(){vec4 c0=texture2D(tA,vUv);vec3 s=c0.rgb;float w=1.;float mx=abs(c0.a);float rad=uRad;
       for(int i=1;i<30;i++){float r=sqrt(float(i)/30.);float a=float(i)*2.39996;vec4 c=texture2D(tA,vUv+vec2(cos(a),sin(a))*r*rad*uPx);float cc=c.a>c0.a?min(abs(c.a),abs(c0.a)*1.5):abs(c.a);float k=smoothstep(r-.12,r+.12,cc);s+=mix(s/w,c.rgb,k);w+=1.;mx=max(mx,k*abs(c.a)*step(c.a,0.));}
       gl_FragColor=vec4(s/w,mx);}`,{tA:{value:null},uPx:{value:new Rt},uRad:{value:9}}),this.mDown=this.mat(`varying vec2 vUv;uniform sampler2D tA;uniform vec2 uPx;uniform float uFirst;
      vec3 S(vec2 o){vec3 c=texture2D(tA,vUv+o*uPx).rgb;return c;}float K(vec3 c){return uFirst>.5?1./(1.+max(c.r,max(c.g,c.b))*.25):1.;}
      void main(){vec3 a=S(vec2(-2,2)),b=S(vec2(0,2)),c=S(vec2(2,2)),d=S(vec2(-2,0)),e=S(vec2(0)),f=S(vec2(2,0)),g=S(vec2(-2,-2)),h=S(vec2(0,-2)),i=S(vec2(2,-2)),j=S(vec2(-1,1)),k=S(vec2(1,1)),l=S(vec2(-1,-1)),m=S(vec2(1,-1));
       vec3 q0=(j+k+l+m)*.25,q1=(a+b+d+e)*.25,q2=(b+c+e+f)*.25,q3=(d+e+g+h)*.25,q4=(e+f+h+i)*.25;float w0=K(q0)*.5,w1=K(q1)*.125,w2=K(q2)*.125,w3=K(q3)*.125,w4=K(q4)*.125;
       vec3 o=(q0*w0+q1*w1+q2*w2+q3*w3+q4*w4)/(w0+w1+w2+w3+w4);if(uFirst>.5){float l0=max(o.r,max(o.g,o.b));o*=smoothstep(.35,1.8,l0);}gl_FragColor=vec4(min(o,vec3(60.)),1.);}`,{tA:{value:null},uPx:{value:new Rt},uFirst:{value:0}}),this.mUp=this.mat("varying vec2 vUv;uniform sampler2D tA;uniform vec2 uPx;uniform float uK;void main(){vec3 s=vec3(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++)s+=texture2D(tA,vUv+vec2(x,y)*uPx).rgb*float((2-abs(x))*(2-abs(y)));gl_FragColor=vec4(s/16.*uK,1.);}",{tA:{value:null},uPx:{value:new Rt},uK:{value:1}}),this.mUp.blending=Ee,this.mUp.transparent=!0,this.mFinal=this.mat(`varying vec2 vUv;uniform sampler2D tA,tDof,tBloom;uniform vec2 uPx,uOut;uniform float uTime,uExpo,uDofOn,uSat,uWarm,uVig,uCA,uFade,uHurt,uBars,uFlash,uStorm,uRainLens;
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
       gl_FragColor=vec4(col*(1.-uFade),1.);}`,{tA:{value:null},tDof:{value:null},tBloom:{value:null},uPx:{value:new Rt},uOut:{value:new Rt(16,9)},uTime:Tt.uTime,uExpo:{value:1},uDofOn:{value:0},uSat:{value:1},uWarm:{value:0},uVig:{value:1},uCA:{value:1},uFade:{value:0},uHurt:{value:0},uBars:{value:0},uFlash:Tt.uFlash,uStorm:Tt.uStorm,uRainLens:{value:0}})}setQ(t){this.q=t;let e=t+1;this.maxPix=[72e4,1280*720,1920*1080,2560*1440][e],this.scaleMax=1,this.mFog.defines.STEPS=[9,12,20,28][e],this.mFog.needsUpdate=!0;for(let i of[this.mComp,this.mFinal])t<0?i.defines.LITE=1:delete i.defines.LITE,i.needsUpdate=!0;let n=this.sun.shadow;n.mapSize.setScalar([1024,1024,2048,3072][e]),n.map?.dispose(),n.map=null,this.r.shadowMap.autoUpdate=t>=0,this.fc=0,this.scale=t<0?.85:1,this.cap=0,this.capD=20,this.drops=0,this.cool=2,this.resize(!0)}makeRT(t,e){for(let l of["main","hdr","ao","ao2","fog","fog2","fxr","dA","dB"])this[l]?.dispose();this.bl?.forEach(l=>l.dispose());let n=(l,u,f={})=>{let d=new Je(Math.max(1,l|0),Math.max(1,u|0),{type:d1,minFilter:xe,magFilter:xe,depthBuffer:!1,...f});return d.texture.generateMipmaps=!1,d};this.w=t,this.h=e;let i=new or(t,e,mi);i.minFilter=i.magFilter=Oe,this.main=n(t,e,{depthBuffer:!0,depthTexture:i,samples:this.q>=1?4:0}),this.hdr=n(t,e);let s=Math.ceil(t/2),o=Math.ceil(e/2);this.ao=n(s,o,{type:Mn}),this.ao2=n(s,o,{type:Mn}),this.fog=n(s,o),this.fog2=n(s,o),this.fxr=n(s,o),this.dA=n(s,o),this.dB=n(s,o),this.bl=[];let a=s,c=o;for(let l=0;l<(this.q<0?5:6);l++)this.bl.push(n(a,c)),a=Math.max(2,a>>1),c=Math.max(2,c>>1);this.U.tDepth.value=i,this.U.uRes.value.set(t,e)}resize(t){let e=innerWidth,n=innerHeight,i=Math.min(devicePixelRatio||1,2),s=e*n*i*i,o=i*Math.min(1,Math.sqrt(this.maxPix/s))*this.scale,a=Math.max(320,Math.round(e*o/4)*4),c=Math.max(180,Math.round(n*o/4)*4),l=Math.round(e*Math.min(i,1.5)),u=Math.round(n*Math.min(i,1.5));(l!==this.ow||u!==this.oh)&&(this.r.setPixelRatio(1),this.r.setSize(l,u,!1),this.ow=l,this.oh=u),(t||a!==this.w||c!==this.h)&&this.makeRT(a,c),this.camera.aspect=e/n,this.camera.zoom=dt(this.camera.aspect/1.05,.55,1),this.camera.updateProjectionMatrix()}pass(t,e,n){this.quad.material=t,this.r.setRenderTarget(e),n&&(this.r.setClearColor(0,0),this.r.clear()),this.r.render(this.qs,this.qc)}frame(t){if(!this.adaptive)return;let e=this.ft=le(this.ft,Math.min(t*1e3,60),1.2,t);if(this.cool=(this.cool||0)-t,this.capT=(this.capT||0)-t,this.cool>0)return;let n=(i,s)=>{this.scale=i,this.resize(),this.cool=s};if(e>18.6){if(this.drops||(this.ft0=e),this.drops>=4&&e>this.ft0-2){this.drops=0,this.cap=0,n(Math.min(1,this.scaleMax),30);return}this.scale>.55&&(this.drops++,this.cap=this.scale*.96,this.capT=this.capD=Math.min(240,(this.capD||20)*1.6),n(Math.max(.55,this.scale*.9),1.6))}else if(e<17.4){this.drops=0;let i=this.cap&&this.capT>0?Math.min(this.cap,this.scaleMax):this.scaleMax;this.scale<i-.01&&n(Math.min(i,this.scale*1.07),e<13.5?3:5)}}render(){let t=this.r,e=this.camera,n=this.U,i=t.getContext();t.info.reset();let s=null;this.timer&&this.qry.length<6&&(s=i.createQuery(),i.beginQuery(this.timer.TIME_ELAPSED_EXT,s)),e.updateMatrixWorld();let o=this.sun,a=this.shadowSize,c=o.shadow.camera;c.right!==a&&(c.left=-a,c.right=a,c.top=a*.8,c.bottom=-a*.8,c.near=10,c.far=900,c.updateProjectionMatrix());let l=this.shadowFocus,u=a*2/o.shadow.mapSize.x,f=new I(0,1,0).cross(Tt.uSunDir.value).normalize(),d=Tt.uSunDir.value.clone().cross(f),h=Math.round(l.dot(f)/u)*u,g=Math.round(l.dot(d)/u)*u,v=l.dot(Tt.uSunDir.value);o.target.position.copy(f).multiplyScalar(h).addScaledVector(d,g).addScaledVector(Tt.uSunDir.value,v),o.position.copy(o.target.position).addScaledVector(Tt.uSunDir.value,420),o.color.copy(Tt.uSunCol.value),o.intensity=Tt.uSunI.value*7.5;let m=this.q<0;m&&(this.fc++&1)===0&&(t.shadowMap.needsUpdate=!0),t.setRenderTarget(this.main),t.setClearColor(0,1),t.clear(),t.render(this.scene,e),n.uInvP.value.copy(e.projectionMatrixInverse),n.uInvV.value.copy(e.matrixWorld),n.uNF.value.set(e.near,e.far);let p=this.ao.width,x=this.ao.height;this.mBlur.uniforms.uRes.value.set(p,x),m||(this.mAO.uniforms.uRes.value.set(p,x),this.mAO.uniforms.uP.value.copy(e.projectionMatrix),this.pass(this.mAO,this.ao),this.mBlur.uniforms.tA.value=this.ao.texture,this.pass(this.mBlur,this.ao2));let _=this.mFog.uniforms;_.uCam.value.copy(e.position),_.tShadow.value=o.shadow.map?.texture,_.uShM.value.copy(o.shadow.matrix),this.pass(this.mFog,this.fog),this.mBlur.uniforms.tA.value=this.fog.texture,this.pass(this.mBlur,this.fog2),t.setRenderTarget(this.fxr),t.setClearColor(0,0),t.clear(),this.fx.children.length&&t.render(this.fx,e);let y=this.mComp.uniforms;y.tScene.value=this.main.texture,y.tAO.value=m?this.white:this.ao2.texture,y.tFog.value=this.fog2.texture,y.tFx.value=this.fxr.texture,y.uHalf.value.set(p,x),this.pass(this.mComp,this.hdr);let A=!m&&this.dof.on&&this.dof.strength>.02,S=this.mFinal.uniforms;if(A){let L=this.mDofP.uniforms;L.tA.value=this.hdr.texture,L.uPx.value.set(1/this.w,1/this.h),L.uFocus.value=this.dof.cur,L.uStr.value=this.dof.strength,this.pass(this.mDofP,this.dA);let z=this.mDof.uniforms;z.tA.value=this.dA.texture,z.uPx.value.set(1/p,1/x),z.uRad.value=x*.013,this.pass(this.mDof,this.dB)}let T=this.mDown.uniforms,R=this.bl.length,w=this.hdr;for(let L=0;L<R;L++)T.tA.value=w.texture,T.uPx.value.set(1/w.width,1/w.height),T.uFirst.value=L===0?1:0,this.pass(this.mDown,this.bl[L]),w=this.bl[L];let M=this.mUp.uniforms;for(let L=R-1;L>0;L--)M.tA.value=this.bl[L].texture,M.uPx.value.set(1/this.bl[L].width,1/this.bl[L].height),M.uK.value=.85,this.pass(this.mUp,this.bl[L-1]);S.tA.value=this.hdr.texture,S.tDof.value=this.dB.texture,S.tBloom.value=this.bl[0].texture,S.uPx.value.set(1/this.w,1/this.h),S.uOut.value.set(this.ow,this.oh),S.uDofOn.value=A?1:0,S.uExpo.value=this.expo;let P=this.grade;for(S.uSat.value=P.sat,S.uWarm.value=P.warm,S.uVig.value=P.vig,S.uCA.value=P.ca,S.uFade.value=P.fade,S.uHurt.value=P.hurt,S.uBars.value=P.bars,this.pass(this.mFinal,null),s&&(i.endQuery(this.timer.TIME_ELAPSED_EXT),this.qry.push(s));this.qry.length&&i.getQueryParameter(this.qry[0],i.QUERY_RESULT_AVAILABLE);){let L=i.getQueryParameter(this.qry[0],i.QUERY_RESULT)/1e6;i.deleteQuery(this.qry.shift()),L>0&&L<500&&(this.gpu=this.gpu?this.gpu*.95+L*.05:L)}}};var Ia=class{constructor(t){this.e=t;let e=this.W=1536,n=this.H=512;this.strip=0,this.N=12,this.rt=new Je(e,n,{type:mn,depthBuffer:!1,minFilter:xe,magFilter:xe,wrapS:ln});let i=`vec3 dirOf(vec2 u){float a=(u.x-.5)*6.28318;float v=u.y*1.15-.15;float e=sign(v)*v*v*1.5707;return vec3(sin(a)*cos(e),sin(e),-cos(a)*cos(e));}
      vec2 uvOf(vec3 d){float a=atan(d.x,-d.z);float e=asin(clamp(d.y,-1.,1.))/1.5707;float v=sign(e)*sqrt(abs(e));return vec2(a/6.28318+.5,(v+.15)/1.15);}`;this.m=new Ot({depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",uniforms:{...Tt,uOpen:{value:0}},fragmentShader:`precision highp sampler3D;varying vec2 vUv;uniform sampler3D tNoise3;uniform float uTime,uStorm,uSunI,uOpen;uniform vec3 uSunDir,uSunCol;${i}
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
        c=c*T+S;gl_FragColor=vec4(c,1.-T);}`}),this.qs=new gi,this.q=new It(new He(2,2),this.m),this.q.frustumCulled=!1,this.qs.add(this.q),this.qc=new qn(-1,1,1,-1,0,1),this.dm=new Ot({side:Ze,depthWrite:!1,uniforms:{...Tt,tSky:{value:this.rt.texture},uGain:{value:1}},vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 vD;uniform sampler2D tSky,tNoise2;uniform float uFlash,uTime,uSunI,uGain;uniform vec3 uFlashPos,uSunDir,uSunCol;${i}
      void main(){vec3 d=normalize(vD);vec2 u=uvOf(d);vec4 c=texture2D(tSky,u,-8.);vec3 o=c.rgb;float s=dot(d,uSunDir);o+=uSunCol*uSunI*smoothstep(.99966,.99985,s)*60.*(1.-c.a);
        if(uFlash>.001){float k=max(dot(d,normalize(uFlashPos-cameraPosition)),0.);float n=texture2D(tNoise2,u*vec2(9.,4.)).r;o+=vec3(.55,.68,1.)*uFlash*c.a*(pow(k,14.)*2.2*(.4+n)+pow(k,3.)*.16+.02);}
        gl_FragColor=vec4(o*uGain,1.);}`}),this.dome=new It(new Bi(4e3,48,32),this.dm),this.dome.frustumCulled=!1,this.dome.renderOrder=-10,t.scene.add(this.dome),this.pm=new rr(t.r),this.envS=new gi;let s=this.dome.clone();s.material=this.dm.clone(),s.material.uniforms={...this.dm.uniforms,uFlash:{value:0},uSunI:{value:0}},this.envS.add(s)}update(t){let e=this.e.r,n=t?1:this.N,i=Math.ceil(this.W/n),s=t?0:this.strip*i;this.strip=(this.strip+1)%this.N,this.rt.scissorTest=!0,this.rt.scissor.set(s,0,i,this.H),e.setRenderTarget(this.rt),e.render(this.qs,this.qc),this.rt.scissorTest=!1,e.setRenderTarget(null)}env(){let t=this.envRT;this.envRT=this.pm.fromScene(this.envS,0,.1,5e3),this.e.scene.environment=this.envRT.texture,t?.dispose()}};var dr=16384,Pa=class{constructor(t){this.e=t;let e=this.g=new qi;e.setAttribute("position",new zt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),e.setIndex([0,1,2,0,2,3]);let n=l=>{let u=new dn(new Float32Array(dr*l),l);return u.setUsage(gn),u};this.a=n(4),this.b=n(4),this.c=n(4),this.d=n(4);for(let l=0;l<dr;l++)this.a.array[l*4+3]=-1e4;e.setAttribute("a",this.a),e.setAttribute("b",this.b),e.setAttribute("c",this.c),e.setAttribute("d",this.d),e.instanceCount=dr,this.head=0,this.from=0,this.dirty=0;let i=l=>`attribute vec4 a,b,c,d;uniform float uTime;varying vec2 vQ;varying vec4 vM;varying vec3 vC;varying float vZ;varying float vF;uniform vec3 uWind;uniform float uAsp;
      // a: pos,birth  b: vel,life  c: size0,size1,type,seed  d: colour,drag
      void main(){float t=(uTime-a.w)/b.w;float ty=c.z;bool mine=${l?"(ty<2.5||ty>5.5)":"(ty>2.5&&ty<5.5)"};if(t<0.||t>=1.||!mine){gl_Position=vec4(2.,2.,2.,1.);return;}
        float s=t*b.w;float k=max(d.w,.01);float dr=(1.-exp(-k*s))/k;vec3 p=a.xyz+b.xyz*dr;float sd=c.w*37.;
        float grav=ty<.5?3.2:ty<1.5?1.7:ty<2.5?-.4:ty<3.5?-9.8:ty<4.5?1.2:ty<5.5?.3:0.;p.y+=grav*(ty<3.5&&ty>2.5?s*s*.5:s*s*.5/(1.+s*.6));
        float tb=ty<2.5?.55:ty<3.5?.05:1.1;p+=vec3(sin(s*1.7+sd),sin(s*1.3+sd*1.7)*.5,cos(s*1.5+sd*2.3))*tb*s*(ty<4.5&&ty>3.5?1.3:.8);p+=uWind*s*(ty<1.5||ty>5.5?.9:ty>3.5?1.:.15)*min(s*.4,1.);
        vec4 mv=viewMatrix*vec4(p,1.);float sz=mix(c.x,c.y,ty<.5?1.-pow(1.-t,2.2):ty<2.5||ty>5.5?1.-pow(1.-t,2.):t);vec2 q=position.xy;
        if(ty>2.5&&ty<4.5){vec3 v=b.xyz*exp(-k*s)+vec3(0.,ty<3.5?-9.8*s:1.2,0.)+vec3(cos(s*1.7+sd),0.,sin(s*1.5+sd))*tb*1.7;vec3 vv=(viewMatrix*vec4(v,0.)).xyz;float l=length(vv.xy);vec2 dn=l>.01?vv.xy/l:vec2(0.,1.);float st=sz+l*(ty<3.5?.022:.012);mv.xy+=dn*q.y*st+vec2(-dn.y,dn.x)*q.x*sz;}
        else{float r=sd+s*(fract(sd)-.5)*(ty<.5?2.2:.7);mv.xy+=mat2(cos(r),sin(r),-sin(r),cos(r))*q*sz;}
        vQ=q;vM=vec4(t,ty,c.w,sz);vC=d.rgb;vZ=-mv.z;vF=exp(-vZ*.0011);gl_Position=projectionMatrix*mv;}`,s={...Tt,uWind:{value:new I(1.6,0,1.2)},tDepth:t.U.tDepth,uNF:t.U.uNF,uHalf:{value:new Rt}};this.U=s;let o={transparent:!0,depthWrite:!1,blending:ms,blendSrc:gs,blendDst:pi,blendEquation:li};this.mS=new Ot({...o,depthTest:!1,uniforms:s,vertexShader:i(!0),fragmentShader:`varying vec2 vQ;varying vec4 vM;varying vec3 vC;varying float vZ,vF;uniform sampler2D tDepth,tNoise2;uniform vec2 uNF,uHalf;uniform float uTime,uSunI,uFlash,uStorm;uniform vec3 uSunCol,uAmb,uSunDir;uniform vec4 uLPos[6];uniform vec3 uLCol[6];
      void main(){float d=texture2D(tDepth,gl_FragCoord.xy/uHalf).r;float z=uNF.x*uNF.y/(uNF.y-d*(uNF.y-uNF.x));float sf=clamp((z-vZ)/(vM.w*.45+.05),0.,1.)*smoothstep(.4,2.,vZ);if(sf<=0.)discard;
        float t=vM.x,r=length(vQ);float sd=vM.z;vec2 u=vQ*.23+vec2(sd*7.3,sd*3.1);float n=texture2D(tNoise2,u+vec2(0.,-t*.22)).r,n2=texture2D(tNoise2,u*2.3+vec2(t*.1,-t*.35)).g;float nn=n*.6+n2*.4;
        if(vM.y<.5){float body=smoothstep(1.,.15,r);float er=smoothstep(t*.95-.12,t*.95+.32,nn*1.05*body+.12*(1.-t));float heat=clamp(body*nn*2.1*(1.05-t*.95),0.,1.35);
          vec3 c=mix(vec3(1.4,.10,.01),vec3(5.2,1.35,.16),smoothstep(.08,.5,heat));c=mix(c,vec3(9.5,5.6,2.0),smoothstep(.55,1.15,heat));c*=vC;float al=er*body*sf;float sm=smoothstep(.45,1.,t);c=mix(c,vec3(.10,.055,.04),sm*.8);
          gl_FragColor=vec4(c*al*vF*.85*smoothstep(1.5,26.,vZ+4.),al*mix(.30,.46,sm));}
        else{float body=smoothstep(1.,.35,r+(nn-.5)*.95);float al=body*smoothstep(vM.y<1.5?.05:0.,vM.y<1.5?.34:.10,t)*pow(1.-t,1.25)*sf*(vM.y<1.5?.38:vM.y<2.5?.45:.26);
          vec3 nr=normalize(vec3(vQ+(vec2(n,n2)-.5)*1.3,sqrt(max(0.,1.-r*r))+.25));vec3 ls=normalize((viewMatrix*vec4(uSunDir,0.)).xyz);float dl=clamp(dot(nr,ls)*.5+.42,0.,1.);
          vec3 L=uAmb*1.25+uSunCol*uSunI*dl*.75+vec3(.6,.72,1.)*uFlash*.5;if(vM.y<1.5)L*=3.1;vec3 c=vC*L;if(vM.y<1.5)c+=vec3(1.7,.42,.06)*exp(-t*9.)*body*.8;gl_FragColor=vec4(c*al,al);}
      }`}),this.mH=new Ot({...o,depthTest:!0,uniforms:s,vertexShader:i(!1),fragmentShader:`varying vec2 vQ;varying vec4 vM;varying vec3 vC;varying float vZ,vF;uniform float uTime;
      void main(){float t=vM.x;float r=length(vQ);float a;if(vM.y<4.5){a=smoothstep(1.,.0,abs(vQ.x))*smoothstep(1.,.3,abs(vQ.y));a*=(1.-t)*(vM.y>3.5?.65+.6*sin(uTime*24.+vM.z*90.):1.);}else{a=exp(-r*r*5.)-.0067;a=max(a,0.)*sin(3.14159*min(t*1.4+.12,1.))*(.8+.35*sin(uTime*17.+vM.z*77.));}
        gl_FragColor=vec4(vC*max(a,0.)*vF,0.);}`});let a=new It(e,this.mS),c=new It(e,this.mH);a.frustumCulled=c.frustumCulled=!1,c.renderOrder=20,t.fx.add(a),t.scene.add(c)}emit(t,e,n,i,s,o,a,c,l,u,f=1,d=1,h=1,g=.8){let v=this.head,m=v*4;this.head=(v+1)%dr,this.dirty++;let p=this.a.array,x=this.b.array,_=this.c.array,y=this.d.array;p[m]=e,p[m+1]=n,p[m+2]=i,p[m+3]=Tt.uTime.value-(this.back||0),x[m]=s,x[m+1]=o,x[m+2]=a,x[m+3]=c,_[m]=l,_[m+1]=u,_[m+2]=t,_[m+3]=Math.random(),y[m]=f,y[m+1]=d,y[m+2]=h,y[m+3]=g}burst(t,e,n,i,s,o,a,c,{up:l=0,drag:u=1,spread:f=.3,flat:d=1}={}){for(let h=0;h<n;h++){let g=Math.random()*Sn,v=Math.random()*2-1,m=Math.sqrt(1-v*v),p=i*(.35+.65*Math.random()),x=Math.cos(g)*m,_=v*d,y=Math.sin(g)*m;this.emit(t,e.x+x*f,e.y+Math.abs(_)*f,e.z+y*f,x*p,_*p+l*(.5+Math.random()),y*p,s*(.6+.6*Math.random()),o*(.7+.6*Math.random()),a*(.7+.6*Math.random()),c[0],c[1],c[2],u)}}flush(){if(this.U.uHalf.value.set(this.e.fxr.width,this.e.fxr.height),!this.dirty)return;let t=this.dirty>=dr;for(let e of[this.a,this.b,this.c,this.d]){if(e.clearUpdateRanges(),!t){let n=this.head,i=this.from;n>i?e.addUpdateRange(i*4,(n-i)*4):(e.addUpdateRange(i*4,(dr-i)*4),n&&e.addUpdateRange(0,n*4))}e.needsUpdate=!0}this.from=this.head,this.dirty=0}},La=class{constructor(t,e=1600){this.max=e;let n=(i,s,o)=>{let a=new qi;a.setAttribute("position",new zt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),a.setIndex([0,1,2,0,2,3]),a.setAttribute("a",this.a);let c=new It(a,new Ot({transparent:!0,depthWrite:!1,blending:Ee,uniforms:Tt,vertexShader:i,fragmentShader:s,side:ie}));return c.frustumCulled=!1,c.renderOrder=o,t.scene.add(c),a};this.a=new dn(new Float32Array(e*4),4),this.a.setUsage(gn),this.n=0,this.g1=n("attribute vec4 a;varying vec2 vQ;varying float vS,vZ;void main(){float s=fract(a.w)*50.;float sz=floor(a.w)*.1;vec4 mv=viewMatrix*vec4(a.xyz,1.);sz*=max(.29,min(1.,-mv.z*.0032));vQ=position.xy;vS=s;mv.xy+=vec2(position.x*.55,position.y+.62)*sz*2.1;vZ=-mv.z;gl_Position=projectionMatrix*mv;}",`varying vec2 vQ;varying float vS,vZ;uniform float uTime;uniform sampler2D tNoise2;void main(){vec2 q=vQ;float y=q.y*.5+.5;float n=texture2D(tNoise2,vec2(q.x*.22+vS,y*.32-uTime*.85+vS)).r-.5;q.x+=n*1.5*y;float w=mix(.55,.05,pow(y,.8))*smoothstep(0.,.16,y);float f=smoothstep(w,w*.15,abs(q.x));f*=smoothstep(1.,.45,y+n*.5);
       vec3 c=mix(vec3(2.6,.42,.04),vec3(7.,3.2,.8),f*f*(1.-y*.6));float halo=exp(-dot(vQ*vec2(1.,.9)+vec2(0.,.2),vQ*vec2(1.,.9)+vec2(0.,.2))*4.5)-.02;gl_FragColor=vec4((c*f+vec3(1.5,.45,.08)*max(halo,0.)*.32)*exp(-vZ*.0016),1.);}`,12),this.g2=n("attribute vec4 a;varying vec2 vQ;varying float vS;void main(){float s=fract(a.w);float sz=floor(a.w)*.1;vQ=position.xy;vS=s;vec3 p=vec3(a.x+position.x*7.5*sz,a.y-(sz<1.2?2.05:1.0*sz)+.12,a.z+position.y*7.5*sz);vec4 q=projectionMatrix*viewMatrix*vec4(p,1.);q.z-=.0009*q.w;gl_Position=q;}","varying vec2 vQ;varying float vS;uniform float uTime;uniform sampler2D tNoise2;void main(){float r=dot(vQ,vQ);float f=max(0.,1.-r);f*=f*f;float fl=.8+.2*sin(uTime*11.+vS*90.)*sin(uTime*7.3+vS*50.);float n=texture2D(tNoise2,vQ*.3+vS).g;gl_FragColor=vec4(vec3(.62,.19,.035)*f*fl*(.35+n)*.17,1.);}",2)}begin(){this.n=0}add(t,e,n,i,s){if(this.n>=this.max)return;let o=this.n++*4,a=this.a.array;a[o]=t,a[o+1]=e,a[o+2]=n,a[o+3]=Math.round(i*10)+Math.min(.99,s)}end(){this.a.clearUpdateRanges(),this.a.addUpdateRange(0,this.n*4),this.a.needsUpdate=!0,this.g1.instanceCount=this.g2.instanceCount=this.n}},Da=class{constructor(t){let e=Ce?4500:9e3,n=new qi;n.setAttribute("position",new zt(new Float32Array([-1,0,0,1,0,0,1,1,0,-1,1,0]),3)),n.setIndex([0,1,2,0,2,3]);let i=new Float32Array(e*4);for(let o=0;o<e*4;o++)i[o]=Math.random();n.setAttribute("a",new dn(i,4)),this.g=n,this.n=e,this.U={...Tt,uK:{value:0},uCamV:{value:new I}};let s=new It(n,new Ot({transparent:!0,depthWrite:!1,blending:Ee,uniforms:this.U,vertexShader:"attribute vec4 a;uniform float uTime;uniform vec3 uCamV;varying float vA;varying vec2 vQ;void main(){float B=a.w<.6?26.:60.;vec3 v=vec3(5.,-(26.+8.*a.w),3.);vec3 p=a.xyz*B*2.+v*uTime;p=mod(p-cameraPosition,vec3(B*2.))-B+cameraPosition;vec3 dir=normalize(v-uCamV*.5);float L=a.w<.6?.75:1.7;vec3 tc=normalize(cameraPosition-p);vec3 sd=normalize(cross(dir,tc));float d=length(cameraPosition-p);p+=dir*L*position.y+sd*position.x*(.006+d*.0005);vQ=position.xy;vA=smoothstep(B,B*.4,d)*smoothstep(1.,4.,d);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"varying float vA;varying vec2 vQ;uniform float uK,uFlash,uSunI;uniform vec3 uAmb,uSunCol;void main(){float f=(1.-abs(vQ.x))*sin(vQ.y*3.14);gl_FragColor=vec4((uAmb*1.1+uSunCol*uSunI*.12+vec3(.7,.8,1.)*uFlash*1.2)*f*vA*uK*.55,1.);}"}));s.frustumCulled=!1,s.renderOrder=25,this.m=s,t.scene.add(s)}set(t,e){this.U.uK.value=t,this.U.uCamV.value.copy(e),this.g.instanceCount=Math.floor(this.n*Math.min(1,t)),this.m.visible=t>.02}};var Na=class{constructor(t){this.W=t,this.on=!1,this.vol=.9,this.int=0,this.muted=!1,this.count={}}start(){if(this.on){this.c.resume();return}let t=this.c=new(window.AudioContext||window.webkitAudioContext);this.on=!0;let e=this.master=t.createGain();e.gain.value=this.muted?0:this.vol;let n=t.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=5,n.attack.value=.004,n.release.value=.22,e.connect(n),n.connect(t.destination);let i=3.6*t.sampleRate|0,s=t.createBuffer(2,i,t.sampleRate);for(let m=0;m<2;m++){let p=s.getChannelData(m),x=0;for(let _=0;_<i;_++){let y=_/i;x+=(Math.random()*2-1-x)*(.75-.62*y),p[_]=x*Math.pow(1-y,2.6)*(_<900?_/900:1)}}this.rev=t.createConvolver(),this.rev.buffer=s;let o=t.createGain();o.gain.value=1.5,this.rev.connect(o),o.connect(e),this.sfx=t.createGain(),this.sfx.gain.value=1,this.sfx.connect(e);let a=t.createGain();a.gain.value=.35,this.sfx.connect(a),a.connect(this.rev),this.mus=t.createGain(),this.mus.gain.value=.62,this.mus.connect(e);let c=t.createGain();c.gain.value=.55,this.mus.connect(c),c.connect(this.rev);let l=t.sampleRate*4,u=this.nb=t.createBuffer(1,l,t.sampleRate),f=this.bb=t.createBuffer(1,l,t.sampleRate),d=u.getChannelData(0),h=f.getChannelData(0),g=0;for(let m=0;m<l;m++){let p=Math.random()*2-1;d[m]=p,g=(g+.02*p)/1.02,h[m]=g*3.4}let v=(m,p,x,_,y)=>{let A=t.createBufferSource();A.buffer=m,A.loop=!0;let S=t.createBiquadFilter();S.type=p,S.frequency.value=x,S.Q.value=_;let T=t.createGain();return T.gain.value=y,A.connect(S),S.connect(T),T.connect(this.sfx),A.start(0,Math.random()*3),{g:T.gain,f:S.frequency}};this.wind=v(f,"bandpass",260,.7,.16),this.rain=v(u,"highpass",2600,.4,0),this.rain2=v(f,"lowpass",900,.3,0),this.crowd=v(f,"bandpass",420,1.1,0),this.crowd2=v(u,"bandpass",900,2.2,0),this.fl1=v(f,"lowpass",620,.6,0),this.fl2=v(u,"bandpass",1500,.6,0),this.rush=v(u,"bandpass",700,.5,0),this.next=t.currentTime+.1,this.beat=0,this.pads=[],this.bar=-1}mute(){return this.muted=!this.muted,this.on&&this.master.gain.setTargetAtTime(this.muted?0:this.vol,this.c.currentTime,.05),this.muted}at(t,e=45,n=0){let i=this.c,s=this.W.e.camera,o=1,a=0,c=0;if(t){let d=new I().copy(t).sub(s.position);c=d.length(),o=1/(1+Math.pow(c/e,1.35)),d.applyQuaternion(s.quaternion.clone().invert()),a=dt(d.x/(c+8),-.85,.85)}let l=i.createGain(),u=i.createStereoPanner(),f=i.createBiquadFilter();return f.type="lowpass",f.frequency.value=dt(19e3/(1+c/90),700,19e3),u.pan.value=a,l.connect(f),f.connect(u),u.connect(this.sfx),{o:l,g:o,d:c,t:i.currentTime+Math.min(c/900,.35)}}ok(t,e=0){if(this.count[t]=(this.count[t]||0)+1,!this.on)return!1;if(e){this.lt=this.lt||{};let n=this.c.currentTime;if(n-(this.lt[t]||-9)<e)return!1;this.lt[t]=n}return!0}noise(t,e,n,i,s,o,a,c=.7,l=this.nb,u=.004){let f=this.c,d=f.createBufferSource();d.buffer=l,d.loop=!0;let h=f.createBiquadFilter();h.type=s,h.Q.value=c,h.frequency.setValueAtTime(o,e),h.frequency.exponentialRampToValueAtTime(Math.max(20,a),e+n);let g=f.createGain();return g.gain.setValueAtTime(0,e),g.gain.linearRampToValueAtTime(i,e+u),g.gain.exponentialRampToValueAtTime(8e-4,e+n),d.connect(h),h.connect(g),g.connect(t),d.start(e,Math.random()*3),d.stop(e+n+.05),g}tone(t,e,n,i,s,o,a="sine",c=.004){let l=this.c,u=l.createOscillator(),f=l.createGain();return u.type=a,u.frequency.setValueAtTime(s,e),u.frequency.exponentialRampToValueAtTime(Math.max(12,o),e+n),f.gain.setValueAtTime(0,e),f.gain.linearRampToValueAtTime(i,e+c),f.gain.exponentialRampToValueAtTime(8e-4,e+n),u.connect(f),f.connect(t),u.start(e),u.stop(e+n+.05),u}thunder(t,e=1,n=0){if(!this.ok("thunder"))return;let{o:i,g:s,t:o}=this.at(t,150),a=o+n,c=s*e;if(e>.5){this.noise(i,a,.22,1.5*c,"highpass",2600,900,.4);for(let l=0;l<7;l++)this.noise(i,a+.03+mt(0,.35),mt(.05,.16),mt(.4,1)*c,"bandpass",mt(900,3200),mt(300,800),.8)}this.noise(i,a+.04,3.8,2.6*c,"lowpass",e>.5?520:190,55,.5,this.bb,.03);for(let l=0;l<5;l++)this.noise(i,a+.3+l*.38+mt(0,.25),mt(.7,1.5),mt(.8,1.8)*c,"lowpass",mt(120,260),50,.8,this.bb,.09);this.tone(i,a,1.4,.9*c,72,26)}boom(t,e=1){if(!this.ok("boom"))return;let{o:n,g:i,t:s}=this.at(t,70),o=i*e;this.tone(n,s,1.1,1.5*o,118,28),this.noise(n,s,1.5,1.9*o,"lowpass",2400,70,.5,this.nb,.006),this.noise(n,s+.05,2.4,1.5*o,"lowpass",420,50,.6,this.bb,.03);for(let a=0;a<5;a++)this.noise(n,s+mt(.1,.9),.06,.25*o,"bandpass",mt(900,3e3),700,3)}crash(t,e=1){if(!this.ok("crash"))return;let{o:n,g:i,t:s}=this.at(t,80),o=i*e;this.tone(n,s,1.6,1.3*o,80,22),this.noise(n,s,2.2,1.6*o,"lowpass",900,60,.5,this.bb,.01);for(let a=0;a<16;a++){let c=s+Math.pow(Fe(),1.5)*1.5;this.noise(n,c,mt(.05,.16),mt(.25,.8)*o,"bandpass",mt(260,1500),mt(120,500),5)}}thud(t){if(!this.ok("thud"))return;let{o:e,g:n,t:i}=this.at(t,45);this.tone(e,i,.7,1.4*n,75,26),this.noise(e,i,.6,1.1*n,"lowpass",500,60,.5,this.bb)}step(t){if(!this.ok("step",.09))return;let{o:e,g:n,t:i}=this.at(t,26);n<.05||(this.tone(e,i,.4,.8*n,58,26),this.noise(e,i,.3,.6*n,"lowpass",300,60,.5,this.bb))}growl(t,e,n,i,s){let{o,g:a,t:c}=this.at(t,s),l=this.c,u=a*e,f=l.createGain();f.gain.setValueAtTime(0,c),f.gain.linearRampToValueAtTime(u,c+i*.1),f.gain.setValueAtTime(u,c+i*.45),f.gain.exponentialRampToValueAtTime(.001,c+i);let d=l.createWaveShaper(),h=new Float32Array(257);for(let x=0;x<257;x++){let _=x/128-1;h[x]=Math.tanh(_*3.6)}d.curve=h,f.connect(d),d.connect(o);let g=[[310,480,230,3,1],[820,1240,560,4,.75],[1900,2500,1300,4,.35]].map(([x,_,y,A,S])=>{let T=l.createBiquadFilter();T.type="bandpass",T.Q.value=A,T.frequency.setValueAtTime(x*n,c),T.frequency.linearRampToValueAtTime(_*n,c+i*.25),T.frequency.linearRampToValueAtTime(y*n,c+i);let R=l.createGain();return R.gain.value=S*2.2,T.connect(R),R.connect(f),T}),v=l.createBiquadFilter();v.type="lowpass",v.frequency.value=230*n,v.connect(f);for(let[x,_]of[[1,"sawtooth"],[1.017,"sawtooth"],[.502,"square"],[1.49,"sawtooth"]]){let y=l.createOscillator();y.type=_;let A=62*n*x;y.frequency.setValueAtTime(A*.8,c),y.frequency.linearRampToValueAtTime(A*1.75,c+i*.18),y.frequency.linearRampToValueAtTime(A*1.35,c+i*.5),y.frequency.exponentialRampToValueAtTime(A*.55,c+i);let S=l.createOscillator(),T=l.createGain();S.frequency.value=mt(23,34)*n,T.gain.value=A*.55,S.connect(T),T.connect(y.frequency);let R=l.createGain();R.gain.value=.3,y.connect(R),g.forEach(w=>R.connect(w)),R.connect(v),y.start(c),S.start(c),y.stop(c+i+.1),S.stop(c+i+.1)}let m=l.createBufferSource();m.buffer=this.nb,m.loop=!0;let p=l.createGain();p.gain.value=.55,m.connect(p),g.forEach(x=>p.connect(x)),m.start(c,Fe()*3),m.stop(c+i+.1)}roar(t,e=1,n=1){this.ok("roar",.6)&&(this.growl(t,e*.95,n,2.9/n**.3,170),this.growl(t,e*.4,n*1.9,2.2,170))}beast(t,e=1){if(!this.ok("beast",.5))return;this.growl(t,e*.8,.62,2.1,80);let{o:n,g:i,t:s}=this.at(t,80),o=this.tone(n,s+.1,1.8,.35*i*e,170,95,"sawtooth",.2)}inhale(t){if(!this.ok("inhale"))return;let{o:e,g:n,t:i}=this.at(t,120);this.noise(e,i,1.35,1.2*n,"bandpass",260,2300,1.1,this.nb,1.05),this.tone(e,i,1.3,.5*n,48,120,"sawtooth",1)}flame(){this.flT=.16,this.count.flame=(this.count.flame||0)+1}whoosh(t,e=1){if(!this.ok("whoosh",.2))return;let{o:n,g:i,t:s}=this.at(t,60);this.noise(n,s,.95,1.9*i*e,"lowpass",160,420,.8,this.bb,.34),this.noise(n,s+.12,.6,.3*i*e,"bandpass",420,240,.8,this.nb,.2)}cast(t,e){if(!this.ok("cast_"+t))return;let{o:n,g:i,t:s}=this.at(e,60);if(t==="fire")this.noise(n,s,.65,1.1*i,"bandpass",380,1700,.8,this.nb,.03),this.tone(n,s,.5,.6*i,210,75,"sawtooth"),this.noise(n,s,.8,.9*i,"lowpass",900,160,.5,this.bb);else if(t==="bolt"){for(let o=0;o<5;o++)this.tone(n,s+o*.03,.5,.13*i,[587,880,1174,1760,2349][o],[587,880,1174,1760,2349][o]*1.5,"triangle",.05);this.noise(n,s,.3,.35*i,"highpass",3e3,8e3,.5,this.nb,.18)}else this.noise(n,s,.35,.7*i,"bandpass",1400,350,.8,this.nb,.02),this.tone(n,s,.3,.16*i,880,330,"triangle")}ward(t=1){if(!this.ok("ward",.12))return;let{o:e,g:n,t:i}=this.at(null);for(let[s,o]of[146.8,220,293.7,440,587.3].entries())this.tone(e,i+s*.015,1.6*t,.15*t,o,o*1.005,"sine",.08);this.noise(e,i,.7*t,.16*t,"bandpass",900,3400,2,this.nb,.15)}swing(t){if(!this.ok("swing"))return;let{o:e,t:n}=this.at(null);this.noise(e,n+.06,.28,.85,"bandpass",t===2?320:520,t===2?1100:1500,1.1,this.nb,.12),this.tone(e,n+.05,.22,.1,440,880,"triangle",.08)}hit(t){if(!this.ok("hit",.04))return;let{o:e,t:n}=this.at(null);this.tone(e,n,.18,.9*t,170,52),this.noise(e,n,.12,.7*t,"bandpass",1900,500,1.2);for(let i of[1240,2170,3310])this.tone(e,n,.28,.07*t,i*mt(.94,1.06),i*.97,"triangle")}hurt(){if(!this.ok("hurt",.25))return;let{o:t,t:e}=this.at(null);this.tone(t,e,.28,.8,120,44),this.noise(t,e,.16,.5,"lowpass",900,200,.6)}foot(t){if(!this.ok("foot"))return;let{o:e,t:n}=this.at(null);this.noise(e,n,.1,.14,"bandpass",t?1500:480,t?700:180,1,this.nb)}horn(t=1){if(!this.ok("horn"))return;let e=this.c,n=e.currentTime+.05;for(let[i,s,o]of[[73.4,0,2.6],[110,0,2.6],[146.8,.9,2.4]])for(let a of[1,1.004,.997]){let c=e.createOscillator();c.type="sawtooth",c.frequency.setValueAtTime(i*a*.97,n+s),c.frequency.linearRampToValueAtTime(i*a,n+s+.15);let l=e.createBiquadFilter();l.type="lowpass",l.Q.value=1.4,l.frequency.setValueAtTime(180,n+s),l.frequency.linearRampToValueAtTime(1150,n+s+.7),l.frequency.linearRampToValueAtTime(300,n+s+o);let u=e.createGain();u.gain.setValueAtTime(0,n+s),u.gain.linearRampToValueAtTime(.17*t,n+s+.16),u.gain.setValueAtTime(.17*t,n+s+o*.6),u.gain.linearRampToValueAtTime(0,n+s+o),c.connect(l),l.connect(u),u.connect(this.mus),c.start(n+s),c.stop(n+s+o+.1)}}taiko(t,e,n=1){let i=this.c,s=this.mus;this.tone(s,t,.62*n,1.25*e,98/n,40/n),this.tone(s,t,.13,.5*e,205/n,85),this.noise(s,t,.09,.5*e,"lowpass",2100,300,.5),this.noise(s,t,.4,.35*e,"lowpass",240,60,.6,this.bb)}choir(t,e,n,i){let s=this.c,o=s.createGain();o.gain.setValueAtTime(0,t),o.gain.linearRampToValueAtTime(i,t+e*.32),o.gain.setValueAtTime(i,t+e*.72),o.gain.linearRampToValueAtTime(0,t+e*1.18),o.connect(this.mus);let a=[[650,7,1],[1080,9,.55],[2650,10,.18]].map(([u,f,d])=>{let h=s.createBiquadFilter();h.type="bandpass",h.frequency.setValueAtTime(u*.82,t),h.frequency.linearRampToValueAtTime(u,t+e*.5),h.Q.value=f*.55;let g=s.createGain();return g.gain.value=d*1.5,h.connect(g),g.connect(o),h}),c=s.createBiquadFilter();c.type="lowpass",c.frequency.value=420;let l=s.createGain();l.gain.value=.5,c.connect(l),l.connect(o);for(let u of n)for(let f=0;f<3;f++){let d=s.createOscillator();d.type="sawtooth",d.frequency.value=u,d.detune.value=mt(-13,13);let h=s.createOscillator(),g=s.createGain();h.frequency.value=mt(4.3,5.8),g.gain.value=mt(5,10),h.connect(g),g.connect(d.detune);let v=s.createGain();v.gain.value=.055,d.connect(v),a.forEach(m=>v.connect(m)),v.connect(c),d.start(t),h.start(t),d.stop(t+e*1.2+.1),h.stop(t+e*1.2+.1)}}low(t,e,n,i){let s=this.c;for(let o of[1,1.006,2.003]){let a=s.createOscillator();a.type="sawtooth",a.frequency.value=n*o;let c=s.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(140,t),c.frequency.linearRampToValueAtTime(o>1.5?380:300,t+e*.4);let l=s.createGain();l.gain.setValueAtTime(0,t),l.gain.linearRampToValueAtTime(i*(o>1.5?.35:1),t+.18),l.gain.linearRampToValueAtTime(0,t+e),a.connect(c),c.connect(l),l.connect(this.mus),a.start(t),a.stop(t+e+.05)}}update(t,e){if(!this.on||this.c.state!=="running")return;let n=this.c,i=n.currentTime,s=(d,h,g=.3)=>d.setTargetAtTime(h,i,g);s(this.wind.g,.12+.1*e.high+.05*Math.sin(e.time*.7)),s(this.wind.f,240+140*Math.sin(e.time*.31)+e.speed*9),s(this.rain.g,.085*e.rain),s(this.rain2.g,.1*e.rain),s(this.crowd.g,.3*e.crowd),s(this.crowd.f,400+90*Math.sin(e.time*1.7)),s(this.crowd2.g,.028*e.crowd*(.7+.3*Math.sin(e.time*2.3))),s(this.rush.g,Math.max(0,e.speed-22)*.006),this.flT=(this.flT||0)-t;let o=this.flT>0?1:0;s(this.fl1.g,o*2+e.fire*.16,.08),s(this.fl2.g,o*.35+e.fire*.02,.08);let a=this.int,c=a>=3?104:a>=2?96:a>=1?88:66,l=60/c,u=[[73.42,[146.8,220,293.7,349.2]],[58.27,[146.8,233.1,293.7,349.2]],[49,[146.8,196,233.1,392]],[55,[138.6,220,277.2,329.6]]],f=[[73.42,[220,293.7,370,440]],[49,[196,293.7,392,493.9]],[61.74,[185,246.9,293.7,493.9]],[55,[220,277.2,329.6,440]]];for(;this.next<i+.22;){let d=this.next,h=this.beat%16,g=this.beat/16|0,v=(a<0?f:u)[g%4];h===0&&(this.choir(d,l*4,a>=3?[...v[1],v[1][0]*4]:v[1],a<0?.55:.34+.1*Math.min(3,a)),this.low(d,l*4.1,v[0],a<0?.1:.12+.02*a),a>=1&&g%4===0&&this.taiko(d,.9,1.5));let m={0:[[0,.55],[10,.3]],1:[[0,.8],[3,.35],[6,.55],[8,.65],[11,.35],[14,.45]],2:[[0,.95],[2,.35],[3,.45],[6,.7],[8,.85],[10,.4],[11,.5],[12,.65],[14,.55],[15,.4]],3:[[0,1],[1,.35],[2,.45],[3,.6],[4,.75],[6,.8],[7,.4],[8,1],[9,.35],[10,.6],[11,.6],[12,.85],[13,.45],[14,.75],[15,.6]]}[Math.max(0,Math.min(3,a))]||[];if(a>=0)for(let[p,x]of m)p===h&&this.taiko(d+mt(0,.008),x*.62,h%8===0?1.18:h%2?.78:1);a>=2&&h%2===0&&this.low(d,l*.22,v[0]*(h%8===6?1.5:2),.085),this.beat++,this.next+=l/4}}};function zd(){let r=document.documentElement;document.fullscreenElement||!r.requestFullscreen||r.requestFullscreen({navigationUI:"hide"}).then(()=>screen.orientation?.lock?.("landscape")).catch(()=>{})}var p1=()=>window.__ASSETS,m1=r=>{let t=atob(r),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e.buffer},Ua={n:0,of:21,on:null};async function g1(r){let t=p1(),e;if(t&&t[r])e=m1(t[r]);else{Ce&&(r=r.replace("assets/","assets/lite/"));let n=await fetch(r);if(!n.ok)throw new Error("missing "+r);e=await n.arrayBuffer()}return Ua.n++,Ua.on?.(Ua.n/Ua.of),e}async function ka(r){let t=await g1(r),e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),i=4+e,s={};for(let[o,a]of Object.entries(n.meshes)){let c=new oe,l=(u,[f,d])=>new u(t,i+f,d);c.setAttribute("position",new zt(l(Float32Array,a.p),3)),c.setAttribute("normal",new zt(l(Int8Array,a.n),3,!0)),c.setAttribute("uv",new zt(l(Float32Array,a.uv),2)),c.setAttribute("aInfo",new zt(l(Uint8Array,a.a),4,!0)),c.setAttribute("skinIndex",new zt(l(Uint8Array,a.si),4)),c.setAttribute("skinWeight",new zt(l(Uint8Array,a.sw),4,!0)),c.setIndex(new zt(l(Uint32Array,a.i),1)),s[o]=c}return{head:n,geo:s}}var v1={blink:"early",ward:"early",light:.1,heavy:.1,spell:.02},x1={blink:"early",ward:"early",light:.22,heavy:.22,spell:.08},vs={windup:.1,active:.08,recovery:.22,damage:10,guard:3,strength:"light",cancels:v1},so={windup:.22,active:.12,recovery:.4,strength:"heavy",cancels:x1},Xi={active:.12,guard:0,lunge:1.4,strength:"heavy",tell:"white",throwsOwn:!0,cancels:{}};var D={arena:{radius:22.5,soldiers:60,spawnRadius:27,mageStart:[0,12],eliteStart:[0,-2]},mage:{health:100,radius:.45,height:1.85,walk:4.4,run:7.8,strafe:5.2,strafeWithin:5,accel:18,turn:16,remember:.22,comboReset:.6,lights:["light1","light2","light3","light4","light5"],endings:["lance","uplift","wideArc","nova","nova"],holdFor:.24,assistAngle:1.25,assistReach:2.2,assistGap:.6,blink:{distance:5,time:.24,count:2,recharge:.7,perfect:.2,slowTo:.22,slowFor:.9},ward:{parry:.38,late:.075,least:.4,again:.45,spam:.13,glow:.36,angle:2.6,walk:2.6,chip:.2,refund:1.5},riposte:{time:.95,move:"riposte"},counter:{time:1.1,move:"counter"},rush:{time:.3,move:"rushStrike"},runUp:.28,chase:8,storm:{max:100,start:0,perHit:1.1,perHeavy:2.2,parry:9,chained:4,perfect:8,guardBreak:14},finish:{reach:4.4,angle:1.3,move:"finisher",slowTo:.3,slowFor:.35,heal:15},staggerFor:.28,safeAfterHit:.45},moves:{light1:{...vs,clip:"sweepRight",shape:{type:"arc",reach:3.1,angle:2.3},push:7,lift:3.4,lunge:.7},light2:{...vs,clip:"sweepLeft",shape:{type:"arc",reach:3.1,angle:2.3},push:7,lift:3.4,lunge:.7},light3:{...vs,clip:"whirl",shape:{type:"arc",reach:3.4,angle:2.7},push:8,lift:4,lunge:.9},light4:{...vs,clip:"sweepLeft",shape:{type:"arc",reach:3.7,angle:3},damage:13,guard:4,push:9,lift:4.5,lunge:1},light5:{...so,windup:.26,recovery:.42,clip:"slam",shape:{type:"circle",radius:3.1,ahead:2.3},damage:36,guard:12,push:14,lift:8,lunge:1.5,strength:"big"},rushStrike:{...vs,windup:.15,clip:"sweepLeft",shape:{type:"arc",reach:3.5,angle:2.6},damage:16,guard:5,push:10,lift:5,lunge:2.4,strength:"heavy",flies:1.7},counter:{...vs,windup:.16,recovery:.26,clip:"whirl",shape:{type:"arc",reach:3.8,angle:3.4},damage:34,guard:16,push:14,lift:7,lunge:2.4,strength:"big",flies:1.9},riposte:{...vs,windup:.14,recovery:.26,clip:"thrust",shape:{type:"line",length:4.6,width:1.9},damage:32,guard:16,push:13,lift:5,lunge:1.6,strength:"big",flies:1.7},lance:{...so,clip:"thrust",shape:{type:"line",length:9.5,width:1.5},damage:26,guard:16,push:14,lift:3},uplift:{...so,clip:"raise",shape:{type:"arc",reach:3.6,angle:2.2},damage:22,guard:12,push:2,lift:11,lunge:.6},wideArc:{...so,clip:"spin",shape:{type:"arc",reach:4.8,angle:3.7},damage:28,guard:14,push:16,lift:6,lunge:.6},finisher:{windup:.52,crouch:.1,active:.1,recovery:.34,clip:"finish",damage:150,guard:0,push:9,lift:7,lunge:.6,strength:"big",blast:{type:"circle",radius:4.6,ahead:0},cancels:{blink:"early",ward:.1,light:.18,heavy:.18,spell:.1}},nova:{...so,clip:"burst",shape:{type:"circle",radius:5.2,ahead:0},damage:34,guard:16,push:13,lift:8,strength:"big"},soldierSlash:{windup:.72,active:.12,recovery:.7,clip:"soldier",shape:{type:"line",length:2.1,width:.7},damage:8,guard:0,push:3,lift:0,strength:"light",tell:"white",cancels:{}},captainSlash1:{...Xi,windup:.62,recovery:.3,clip:"sweepRight",shape:{type:"arc",reach:3.5,angle:2.2},damage:15,push:7,lift:2},captainSlash2:{...Xi,windup:.5,recovery:.85,clip:"sweepLeft",shape:{type:"arc",reach:3.7,angle:2.4},damage:18,push:9,lift:3},captainCharge:{...Xi,windup:.75,active:.6,recovery:1.05,clip:"charge",shape:{type:"circle",radius:1.1,ahead:.7},damage:20,push:14,lift:5,lunge:0,dash:9,tell:"red"},captainSlam:{...Xi,windup:1.1,recovery:1.1,clip:"leap",shape:{type:"circle",radius:3.8,ahead:1.4},damage:24,push:12,lift:7,lunge:0,leap:9,crouch:.5,lead:.35,strength:"big",tell:"mark"},captainRally:{windup:.7,active:.1,recovery:.6,clip:"shout",does:"rally",cancels:{}},captainChange:{windup:.8,active:.1,recovery:.5,clip:"shout",does:"change",cancels:{}},captainString1:{...Xi,windup:.52,recovery:.16,clip:"sweepRight",shape:{type:"arc",reach:3.5,angle:2.2},damage:12,push:5,lift:2},captainString2:{...Xi,windup:.46,recovery:.16,clip:"sweepLeft",shape:{type:"arc",reach:3.5,angle:2.4},damage:12,push:5,lift:2},captainString3:{...Xi,windup:.95,recovery:1.05,clip:"chop",shape:{type:"arc",reach:3.9,angle:1.5},damage:22,push:11,lift:4,lunge:1.8},captainRush:{...Xi,windup:.62,active:.36,recovery:.85,clip:"stab",shape:{type:"line",length:2.6,width:1.2},damage:19,push:12,lift:4,lunge:0,dash:6.5,tell:"red"}},elite:{parriedFor:.95,recoil:.14,rhythm:.3,memory:6,fresh:1.5,repeat:.35,againstWard:2.2,againstBlink:1.8,mercy:1.2,holdMax:2.5},captain:{name:"The Hollow Captain",health:1600,guard:200,guardedDamage:.3,parried:20,bumped:3,stunFor:3,afterStun:.35,radius:.75,height:2.75,walk:2.6,run:5,runFrom:7.5,chaseFor:2,keep:4.6,turn:5,aimLock:.15,firstRest:1.2,rest:[.7,1.5],strafe:1.2,rallyCount:5,changeAt:.5,changeMove:"captainChange",pattern:[{use:"captainSlash1",near:0,far:4.4,weight:3,then:["captainSlash2"],thenChance:.75},{use:"captainString1",near:0,far:4.4,weight:1.6,then:["captainString2","captainSlash2"],thenChance:1},{use:"captainCharge",near:2,far:11,weight:1.5},{use:"captainSlam",near:0,far:10,weight:1.2},{use:"captainRally",near:0,far:16,weight:1.2,every:20,soldiers:5}],second:{guard:170,guardedDamage:.35,walk:3.6,run:6.4,turn:6.5,rest:[.45,1.05],strafe:1.8,pattern:[{use:"captainString1",near:0,far:4.6,weight:3,then:["captainString2","captainString3"],thenChance:1},{use:"captainString1",near:0,far:4.6,weight:1.6,every:9,then:["captainString2","captainString1","captainString2","captainString3"],thenChance:1},{use:"captainRush",near:1.5,far:8.5,weight:1.5},{use:"captainSlam",near:0,far:10,weight:1.1},{use:"captainRally",near:0,far:16,weight:1,every:24,soldiers:5}]}},crowd:{radius:.36,walk:1.7,run:4.3,turn:7,ring:[2.9,7.5],duelRing:[6,9],strays:.12,strayRing:[3.4,5.6],spread:2.2,eliteRoom:2.6,calledRing:[2.6,3.6],calledFor:7,unseen:9,tauntEvery:[1.2,3],attackFrom:1.75,aimLock:.15,giveUp:4,gravity:17,bumpSpeed:3,lieFor:5,reinforceEvery:.5},director:{attackers:3,duelAttackers:1,rallyAttackers:3,gap:[.45,1.05],duelGap:[1.1,2.2],rallyGap:[.3,.6],firstWait:1.5,duelDistance:11,mercy:1.1},spells:{chain:{cost:0,cooldown:3.5,reach:14,aim:1.1,jump:6,targets:10,damage:34,guard:8,push:6,lift:7,strength:"heavy"},step:{cost:0,cooldown:7,reach:10,aim:1.5,marks:6,onElite:3,hop:.075,draw:.1,breath:.24,damage:30,guard:9,push:7,lift:9,strength:"heavy",splash:1.7},eye:{cost:0,cooldown:11,ahead:6.5,reach:11,radius:6.8,time:1.45,delay:.24,damage:62,guard:22,push:13,lift:11,strength:"big",burst:6.4},call:{cost:100,cooldown:1,rise:.75,bolts:16,every:.085,reach:17,damage:28,guard:6,push:8,lift:9,strength:"heavy",splash:2.3,onElite:4,last:.4,lastDamage:110,lastGuard:30,lastRadius:13,land:.45}},camera:{distance:5.1,height:1.62,side:.7,fov:57,pitch:-.17,minPitch:-1.1,maxPitch:.35,follow:14,mouse:.0021,touch:.0056,lockTurn:6,lockSide:.2,lockNear:.34,lockLift:.09,lockLoose:.1,lockRange:34,lockBack:.16,lockFar:7.4,lockLean:.2,fade:.9,finishZoom:.24,punch:1,runFov:5,sceneIn:5,sceneOut:3.2,opening:4.2,hold:2.1,shake:1},feel:{pause:{light:.042,heavy:.07,big:.1,parry:.12,chained:.05,spell:.017,guardBreak:.17,finish:.2,hurt:.06},kick:{light:.1,heavy:.24,big:.42,parry:.34,guardBreak:.65,hurt:.4},vibrate:{parry:30,guardBreak:[40,40,90],hurt:60},glintLead:.36,flash:.12,pauseEach:.004,pauseMore:.03,soldierKick:.45,push:.4,zoom:.09,slowSat:.45,pitch:.12}};var Nn=.016666666666666666,Fa=class{constructor(t,e){this.step=t,this.before=e,this.speed=1,this.reset()}reset(){this.acc=0,this.pauseT=0,this.slowT=0,this.slowK=1,this.part=0,this.alpha=1,this.steps=0,this.time=0,this.worldK=1,this.worldT=0,this.worldTime=0,this.queue=[]}pause(t){this.pauseT=Math.max(this.pauseT,t)}slow(t,e){this.slowK=t,this.slowT=e}hush(t,e){this.worldK=t,this.worldT=e}later(t,e){this.queue.push({at:this.time+t,fn:e})}advance(t){for(this.acc+=Math.min(t,.1)*this.speed;this.acc>=Nn;)this.acc-=Nn,this.tick();if(this.pauseT<=0){let e=this.slowT>0?this.slowK:1;this.alpha=Math.min(1,this.part+this.acc/Nn*e)}}tick(){if(this.pauseT>1e-6){this.pauseT-=Nn;return}this.pauseT=0;let t=1;this.slowT>0?(this.slowT-=Nn,t=this.slowK):this.part=0,this.part+=t,this.part>=1-1e-6&&(this.part=Math.max(0,this.part-1),this.stepOnce())}stepOnce(){this.before(),this.steps++,this.time=this.steps*Nn;let t=this.queue.filter(e=>e.at<=this.time+1e-9);if(t.length){this.queue=this.queue.filter(e=>e.at>this.time+1e-9);for(let e of t)e.fn()}this.worldT>0?this.worldT-=Nn:this.worldK+=(1-this.worldK)*.16,this.worldK>.98&&(this.worldK=1),this.worldTime+=Nn*this.worldK,this.step(Nn)}};var za=class{constructor(){this.map=new Map}on(t,e){return this.map.has(t)||this.map.set(t,new Set),this.map.get(t).add(e),()=>this.map.get(t).delete(e)}emit(t,e={}){for(let n of this.map.get(t)||[])n(e,t);for(let n of this.map.get("*")||[])n(e,t)}};var Oa={Space:"blink",ShiftLeft:"blink",ShiftRight:"blink",KeyQ:"spell1",KeyE:"spell2",KeyR:"spell3",KeyF:"spell4",KeyJ:"light",KeyK:"ward",KeyC:"heavy",Tab:"lock"},Ba={0:"light",1:"lock",2:"ward"},Ha={KeyW:[0,1],ArrowUp:[0,1],KeyS:[0,-1],ArrowDown:[0,-1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]},wi=52,Va=class{constructor({active:t,onTouchMode:e}){this.active=t,this.onTouchMode=e,this.now=0,this.touch=!1,this.tapAt=null,this.fingers=new Map,this.clear(),this.listen()}clear(){this.pressed=new Map,this.down=new Map,this.letGo=new Set,this.keys=new Set,this.stick=null,this.lookX=this.lookY=0;for(let t of this.fingers.values())t.button?.classList.remove("press");this.fingers.clear(),this.showStick(null)}take(t){return this.waiting(t)?(this.pressed.delete(t),!0):!1}waiting(t){let e=this.pressed.get(t);return e!==void 0&&this.now-e<=D.mage.remember+1e-6}first(...t){return t.filter(n=>this.waiting(n)).sort((n,i)=>this.pressed.get(n)-this.pressed.get(i))[0]}keep(t){this.pressed.has(t)&&this.pressed.set(t,this.now)}held(t){return this.down.has(t)}heldFor(t){return this.down.has(t)?this.now-this.down.get(t):0}get move(){if(this.stick)return this.stick;let t=0,e=0;for(let i of this.keys)Ha[i]&&(t+=Ha[i][0],e+=Ha[i][1]);t=dt(t,-1,1),e=dt(e,-1,1);let n=Math.hypot(t,e)||1;return{x:t/n,y:e/n,run:!0}}busy(){return this.pressed.size>0||[...this.keys].some(t=>Ha[t])}takeLook(){let t={x:this.lookX,y:this.lookY};return this.lookX=this.lookY=0,t}endStep(){for(let t of this.letGo)this.down.delete(t);this.letGo.clear()}press(t){this.pressed.set(t,this.now),this.down.set(t,this.now),this.letGo.delete(t)}release(t){this.down.has(t)&&this.letGo.add(t)}setStick(t,e,n=!1){this.stick=t||e?{x:t,y:e,run:n}:null}setTouch(t){this.touch!==t&&(this.touch=t,this.clear(),this.onTouchMode(t))}listen(){let t={passive:!1};addEventListener("keydown",e=>{this.active()&&(/^(Space|Arrow|Tab)/.test(e.code)&&e.preventDefault(),!e.repeat&&(this.keys.add(e.code),Oa[e.code]&&this.press(Oa[e.code])))}),addEventListener("keyup",e=>{this.keys.delete(e.code),Oa[e.code]&&this.release(Oa[e.code])}),addEventListener("mousedown",e=>{!this.active()||this.touch||e.target.closest?.("button")||(e.button===1&&e.preventDefault(),Ba[e.button]&&this.press(Ba[e.button]))}),addEventListener("mouseup",e=>Ba[e.button]&&this.release(Ba[e.button])),addEventListener("mousemove",e=>{!this.active()||this.touch||this.look(dt(e.movementX,-160,160),dt(e.movementY,-160,160),D.camera.mouse)}),addEventListener("contextmenu",e=>e.preventDefault()),addEventListener("blur",()=>this.clear()),addEventListener("pointerdown",e=>{if(e.pointerType!=="touch")return this.setTouch(!1);this.setTouch(!0),this.active()&&this.fingerDown(e)},t),addEventListener("pointermove",e=>e.pointerType==="touch"&&this.fingerMove(e),t),addEventListener("pointerup",e=>e.pointerType==="touch"&&this.fingerUp(e,!0),t),addEventListener("pointercancel",e=>e.pointerType==="touch"&&this.fingerUp(e,!1),t),addEventListener("touchstart",e=>{this.active()&&e.cancelable&&!e.target.closest?.("button")&&e.preventDefault()},t),addEventListener("touchmove",e=>{this.active()&&e.cancelable&&e.preventDefault()},t);for(let e of["gesturestart","dblclick","selectstart"])addEventListener(e,n=>n.preventDefault(),t)}look(t,e,n){this.lookX-=t*n,this.lookY-=e*n}fingerDown(t){let e=t.target.closest?.("[data-act]"),n={x:t.clientX,y:t.clientY,startX:t.clientX,startY:t.clientY,at:performance.now(),button:e,role:"look"},i=innerWidth>innerHeight;if(e)n.role="button",e.classList.add("press"),this.press(e.dataset.act);else{if(t.target.closest?.("button"))return;t.clientX<innerWidth*(i?.42:.5)&&t.clientY>innerHeight*.28&&!this.stickFinger()&&(n.role="stick",n.startX=dt(n.x,wi+14,innerWidth-wi-14),n.startY=dt(n.y,wi+14,innerHeight-wi-14))}this.fingers.set(t.pointerId,n),n.role==="stick"&&this.steer(n)}stickFinger(){return[...this.fingers.values()].find(t=>t.role==="stick")}fingerMove(t){let e=this.fingers.get(t.pointerId);if(!e)return;let n=t.clientX-e.x,i=t.clientY-e.y;e.x=t.clientX,e.y=t.clientY,e.role==="stick"?this.steer(e):this.look(dt(n,-120,120),dt(i,-120,120)*.8,D.camera.touch)}steer(t){let e=t.x-t.startX,n=t.y-t.startY,i=Math.hypot(e,n),s=i<7?0:Math.min(1,(i-7)/(wi*.72)),o=this.stick?.run?i>wi*.92:i>wi*1.12;this.stick={x:i?e/i*s:0,y:i?-n/i*s:0,run:o};let a=i>wi?wi/i:1;this.showStick(t,e*a,n*a,o)}fingerUp(t,e){let n=this.fingers.get(t.pointerId);n&&(this.fingers.delete(t.pointerId),n.role==="stick"?(this.stick=null,this.showStick(null)):n.role==="button"?(n.button.classList.remove("press"),this.release(n.button.dataset.act)):e&&performance.now()-n.at<260&&Math.hypot(n.x-n.startX,n.y-n.startY)<12&&(this.tapAt={x:n.x,y:n.y},this.press("lock"),this.release("lock")))}showStick(t,e=0,n=0,i=!1){let s=document.querySelector("#stick");s&&(s.classList.toggle("on",!!t),s.classList.toggle("run",i),t&&(s.style.transform=`translate(${t.startX}px,${t.startY}px)`,s.firstElementChild.style.transform=`translate(${e}px,${n}px)`))}};function pr(r,t,e,n,i,s,o){let a=Math.sin(n),c=Math.cos(n),l=i-t,u=s-e;if(r.type==="circle")return l-=a*(r.ahead||0),u-=c*(r.ahead||0),l*l+u*u<=(r.radius+o)**2;if(r.type==="line"){let h=l*a+u*c,g=Math.abs(l*c-u*a);return h>=-o&&h<=r.length+o&&g<=r.width/2+o}let f=Math.hypot(l,u);if(f>r.reach+o)return!1;if(f<=o+.35)return!0;let d=Math.asin(Math.min(1,o/f));return Math.abs(de(n,Math.atan2(l,u)))<=r.angle/2+d}function Od(r){return r.type==="line"?r.length:r.type==="circle"?r.radius+(r.ahead||0):r.reach}var Ga=class{constructor(t){this.ctx=t}strike(t,e,n,i,s=t){let{mage:o,elites:a,crowd:c}=this.ctx,{x:l,z:u,yaw:f}=s,d=0,h=(g,v)=>{if(n.has(v)||!g.hittable)return;let{ghost:m}=g;!pr(e.shape,l,u,f,g.x,g.z,g.radius)&&!(m&&pr(e.shape,l,u,f,m.x,m.z,g.radius))||(n.add(v),d++,g.receive(this.describe(t,g,e,i,s)))};if(t.kind==="mage")for(let g of a)h(g,g);else h(o,o);return(t.kind==="mage"||e.throwsOwn)&&(d+=c.receiveShape(t,e,n,i,s)),d}describe(t,e,n,i=0,s=t){let o=e.x-s.x,a=e.z-s.z,c=Math.hypot(o,a);return c>.05?(o/=c,a/=c):(o=Math.sin(s.yaw||0),a=Math.cos(s.yaw||0)),{source:t,target:e,move:n,told:i,dirX:o,dirZ:a,damage:n.damage,strength:n.strength,soldier:e.kind==="soldier",killed:!1,x:e.x-o*(e.radius||.3),y:(e.y||0)+(e.height||1.8)*.6,z:e.z-a*(e.radius||.3)}}};var Wa=1e-6,mr=class{constructor(t,{kind:e,radius:n,height:i,health:s,guard:o=0}){this.ctx=t,this.kind=e,this.radius=n,this.height=i,this.healthMax=this.health=s,this.guardMax=this.guard=o,this.x=this.y=this.z=this.yaw=0,this.vx=this.vy=this.vz=0,this.kx=this.kz=0,this.state="free",this.stateT=0,this.move=null,this.moveName="",this.phase="",this.phaseT=0,this.moveT=0,this.done=new Set,this.old={x:0,y:0,z:0,yaw:0},this.remember()}get alive(){return this.state!=="dead"}get hittable(){return this.alive}place(t,e,n){this.x=t,this.z=e,this.y=this.ctx.ground(t,e),this.yaw=n,this.remember()}remember(){this.old.x=this.x,this.old.y=this.y,this.old.z=this.z,this.old.yaw=this.yaw}setState(t){this.state=t,this.stateT=0}begin(t,e=1){this.move&&this.endMove(!0),this.move=e===1?D.moves[t]:{...D.moves[t],windup:D.moves[t].windup*e},this.moveName=t,this.phase="windup",this.phaseT=0,this.moveT=0,this.done.clear(),this.setState("move");let{events:n}=this.ctx;n.emit("move",{actor:this,move:this.move}),this.move.tell&&n.emit("telegraph",{actor:this,move:this.move,tell:this.move.tell,time:this.move.windup,shape:this.move.shape,at:this.markAt()})}markAt(){}perform(t){}endMove(t=!1){let e=this.move;this.move=null,this.phase="",this.state==="move"&&this.setState("free"),e&&this.ctx.events.emit("moveEnd",{actor:this,move:e,cancelled:t})}canCancel(t){if(this.state==="free"||this.state==="ward")return!0;if(this.state!=="move")return!1;let e=this.move.cancels[t];return e===void 0||this.phase==="active"?!1:e==="early"?!0:this.phase==="recovery"&&this.phaseT>=e-Wa}advanceMove(t){let e=this.move;if(this.moveT+=t,this.phaseT+=t,this.phase==="windup"&&this.phaseT>=e.windup-Wa&&(this.phase="active",this.phaseT-=e.windup,e.shape?this.ctx.events.emit("swing",{actor:this,move:e}):this.perform(e)),this.phase==="active"){if(e.shape&&this.ctx.hits.strike(this,e,this.done,this.moveT),this.move!==e)return;this.phaseT>=e.active-Wa&&(this.phase="recovery",this.phaseT-=e.active)}else this.phase==="recovery"&&this.phaseT>=e.recovery-Wa&&this.endMove()}turnTo(t,e,n){this.yaw+=de(this.yaw,t)*Math.min(1,e*n)}shove(t,e,n){this.kx+=t*n,this.kz+=e*n}travel(t){this.x+=(this.vx+this.kx)*t,this.z+=(this.vz+this.kz)*t;let e=Math.exp(-9*t);this.kx*=e,this.kz*=e,this.ctx.keepInside(this),this.y=this.ctx.ground(this.x,this.z)}distanceTo(t){return Math.hypot(t.x-this.x,t.z-this.z)}yawTo(t){return Math.atan2(t.x-this.x,t.z-this.z)}die(t){this.move&&this.endMove(!0),this.health=0,this.vx=this.vz=0,this.setState("dead"),this.ctx.events.emit("kill",{actor:this,source:t})}receive(t){}update(t){}};var Bd={id:"chain",name:"Chain bolt",slot:"spell1",hue:"#7fc4ff",cast(r){let{mage:t,elites:e,crowd:n,hits:i,events:s,camera:o}=r,a=D.spells.chain,c=new Set,l=[{x:t.x,y:t.y+1.6,z:t.z}],u=t.locked?t.yawTo(t.locked):o.yaw,f=t,d=a.reach;for(let h=0;h<a.targets;h++){let g=null,v=d,m=p=>{let x=p.kind==="soldier"?p.index:p;if(c.has(x))return;let _=Math.hypot(p.x-f.x,p.z-f.z);h===0&&Math.abs(de(u,Math.atan2(p.x-f.x,p.z-f.z)))>a.aim||_<v&&(v=_,g=p)};for(let p of e)p.alive&&m(p);if(n.eachNear(f.x,f.z,d,m),!g)break;c.add(g.kind==="soldier"?g.index:g),l.push({x:g.x,y:(g.y||0)+1.3,z:g.z}),g.receive(i.describe(t,g,a,0,{x:f.x,z:f.z,yaw:u})),f={x:g.x,z:g.z},d=a.jump}return l.length===1?!1:(t.yaw=u,s.emit("spell",{id:"chain",stage:"strike",points:l,x:t.x,z:t.z}),!0)}};function kh(r){let{mage:t,camera:e}=r;return t.locked?t.yawTo(t.locked):e.yaw}function qa(r,t,e=Math.PI){let{mage:n,elites:i,crowd:s}=r,o=kh(r),a=[],c=l=>{let u=n.distanceTo(l),f=Math.abs(de(o,n.yawTo(l)));u<=t&&(f<=e||l===n.locked)&&a.push({body:l,d:u+f*1.5})};for(let l of i)l.alive&&c(l);return s.eachNear(n.x,n.z,t,c),a.sort((l,u)=>l.d-u.d).map(l=>l.body)}function ro(r,t){if(t.kind!=="soldier")return{x:t.x,y:t.y,z:t.z};let{crowd:e}=r;return{x:e.x[t.index],y:e.y[t.index],z:e.z[t.index]}}function y1(r,t){let e=qa(r,t.reach,t.aim),n=e.find(a=>a.kind==="elite"),i=e.filter(a=>a.kind==="soldier").slice(0,t.marks-(n?1:0));if(!n)return i;let s=[...i],o=Math.max(1,Math.min(t.onElite,t.marks-i.length));for(let a=0;a<o;a++)s.splice(s.length-a*2,0,n);return s.slice(-t.marks)}var Hd={id:"step",name:"Storm step",slot:"spell2",hue:"#b79bff",cast(r){let{mage:t,events:e,loop:n,hits:i,crowd:s}=r,o=D.spells.step,a=y1(r,o);if(!a.length)return!1;let c=o.draw+a.length*o.hop,l=[],u=0;n.hush(.08,c+o.breath),e.emit("spell",{id:"step",stage:"draw",x:t.x,z:t.z,time:o.draw});let f=v=>{let m=ro(r,v),p=m.x-t.x,x=m.z-t.z,_=Math.hypot(p,x)||1;p/=_,x/=_;let y=l.length%2?.7:-.7,A=p*Math.cos(y)-x*Math.sin(y),S=p*Math.sin(y)+x*Math.cos(y),T={x:t.x,z:t.z},R=v.radius+1.1;t.x=m.x+A*R,t.z=m.z+S*R,r.keepInside(t),t.yaw=Math.atan2(m.x-t.x,m.z-t.z);let w={body:v,x:m.x,y:m.y+v.height*.55,z:m.z,size:v.height};l.push(w),e.emit("spell",{id:"step",stage:"cut",from:T,to:{x:t.x,z:t.z},cut:w,last:l.length===a.length,open:c+o.breath-u})},d=()=>{let v=new Set;l.forEach(({body:m})=>{let p=ro(r,m),x={x:p.x-Math.sin(t.yaw),z:p.z-Math.cos(t.yaw),yaw:t.yaw};if(m.kind==="elite"){m.alive&&m.receive(i.describe(t,m,o,0,x));return}s.receiveShape(t,{...o,shape:{type:"circle",radius:o.splash}},v,0,{...p,yaw:t.yaw})}),e.emit("spell",{id:"step",stage:"open",cuts:l})},h=o.draw,g=0;return t.carry({id:"step",step(v){for(u+=v,this.hidden=u>o.draw&&u<c;g<a.length&&u>=h;)f(a[g++]),h+=o.hop;return u<c+o.breath?!1:(d(),!0)}}),!0}};var Vd={id:"eye",name:"Storm's eye",slot:"spell3",hue:"#5fd6ff",cast(r){let{mage:t,events:e,crowd:n,elites:i,hits:s,zones:o}=r,a=D.spells.eye,c=kh(r),l=t.locked?Math.min(a.reach,t.distanceTo(t.locked)):a.ahead,u={x:t.x+Math.sin(c)*l,z:t.z+Math.cos(c)*l,yaw:c,radius:2};r.keepInside(u),t.yaw=c,e.emit("spell",{id:"eye",stage:"throw",x:u.x,z:u.z,delay:a.delay,time:a.time,radius:a.radius});let f=-a.delay;return o.push({step(d){if(f+=d,f<0)return!1;if(f<a.time){n.drag(u.x,u.z,a.radius,d);for(let h of i){let g=h.distanceTo(u);h.alive&&!h.landing&&g<a.radius&&g>1&&h.shove((u.x-h.x)/g,(u.z-h.z)/g,16*d)}return!1}return s.strike(t,{...a,shape:{type:"circle",radius:a.burst}},new Set,0,u),e.emit("spell",{id:"eye",stage:"burst",x:u.x,z:u.z,radius:a.burst}),!0}}),!0}};var _1=3.4,Gd={id:"call",name:"Stormcall",slot:"spell4",hue:"#ffd27a",cast(r){let{mage:t,events:e,loop:n,hits:i,rng:s}=r,o=D.spells.call,a=o.rise+o.bolts*o.every,c=a+o.last,l=c+o.land,u=new Map,f=t.y,d=0,h=0,g=!1;n.hush(.12,c),e.emit("spell",{id:"call",stage:"rise",x:t.x,z:t.z,time:o.rise,storm:a-o.rise,last:o.last});let v=()=>{let m=qa(r,o.reach),p=m.find(w=>w.kind==="elite"&&(u.get(w)||0)<o.onElite),x=m.filter(w=>w.kind==="soldier"),_=x[Math.floor(s()*x.length)];p&&(h%4===1||!_)&&(_=p,u.set(p,(u.get(p)||0)+1));let y=s()*Math.PI*2,A=4+s()*8,S=_?ro(r,_):{x:t.x+Math.sin(y)*A,y:0,z:t.z+Math.cos(y)*A};e.emit("spell",{id:"call",stage:"bolt",x:S.x,z:S.z});let T={...o,pierce:.6,shape:{type:"circle",radius:o.splash}},R=new Set(r.elites.filter(w=>w!==_));i.strike(t,T,R,0,{x:S.x,z:S.z,yaw:0})};return t.carry({id:"call",step(m){d+=m;let p=Math.min(1,d/o.rise),x=Math.max(0,(d-c+.09)/.09);for(t.y=f+_1*(1-(1-p)**3)*(1-Math.min(1,x)),this.k=d<a?0:Math.min(1,(d-a)/o.last);h<o.bolts&&d>=o.rise+h*o.every;)v(),h++;if(d>=c&&!g){g=!0,t.y=f,e.emit("spell",{id:"call",stage:"blow",x:t.x,z:t.z,radius:o.lastRadius});let _={...o,pierce:.6,damage:o.lastDamage,guard:o.lastGuard,push:17,lift:13,strength:"big",shape:{type:"circle",radius:o.lastRadius}};i.strike(t,_,new Set,0,{x:t.x,z:t.z,yaw:t.yaw})}return d>=l}}),!0}};var gr=[Bd,Hd,Vd,Gd];function Wd(r,t){let e=gr.find(o=>o.slot===t);if(!e)return!1;let{mage:n}=r,{cost:i,cooldown:s}=D.spells[e.id];return n.storm<i||n.cooldowns[e.id]>0||!e.cast(r)?!1:(n.move&&n.endMove(!0),n.storm-=i,n.cooldowns[e.id]=s,!0)}var Xa=class extends mr{constructor(t){super(t,{kind:"mage",radius:D.mage.radius,height:D.mage.height,health:D.mage.health}),this.lights=0,this.comboT=0,this.blinks=D.mage.blink.count,this.blinkT=0,this.safeT=0,this.storm=D.mage.storm.start,this.cooldowns={},this.locked=null,this.god=!1,this.speed=0,this.step=0,this.wardT=9,this.parryFor=0,this.glowT=0,this.late=[],this.openings={riposte:0,counter:0,rush:0},this.runT=0,this.flight=null,this.spell=null,this.ghost=null,this.freed=!1,this.charged=!1,this.threat=null,this.finishing=null,this.queued=null,this.gesture=null;let e=t.events.on("telegraph",i=>t.mage===this?this.notice(i):e()),n=t.events.on("kill",i=>{if(t.mage!==this)return n();i.actor.kind==="elite"&&this.open("rush",1)})}update(t){this.stateT+=t,this.safeT=Math.max(0,this.safeT-t),this.wardT+=t,this.glowT=Math.max(0,this.glowT-t);for(let e in this.openings)this.openings[e]=Math.max(0,this.openings[e]-t);if(this.gesture&&(this.gesture.t+=t)>=this.gesture.time&&(this.gesture=null),this.recharge(t),this.locked&&!this.locked.alive&&this.lockOn(null),!this.alive)return this.travel(t);if(this.settleLate(),!!this.alive){if(this.autoLock(),this.ghost&&this.stateT>D.mage.blink.perfect&&(this.ghost=null),this.state==="spell")return this.vx=this.vz=this.kx=this.kz=0,this.spell.step(t)&&this.endSpell(),this.ctx.keepInside(this);this.state==="blink"&&this.stateT>=D.mage.blink.time-1e-6&&(this.vx*=.3,this.vz*=.3,this.ghost=null,this.setState("free")),this.state==="stagger"&&this.stateT>=D.mage.staggerFor&&this.setState("free"),this.act(),this.state==="move"&&this.advanceMove(t),this.state!=="blink"&&this.walk(t),this.travel(t)}}recharge(t){let{blink:e}=D.mage;this.blinks<e.count&&(this.blinkT+=t,this.blinkT>=e.recharge&&(this.blinks++,this.blinkT=0));for(let n in this.cooldowns)this.cooldowns[n]=Math.max(0,this.cooldowns[n]-t);this.state!=="move"&&(this.comboT+=t,this.comboT>D.mage.comboReset&&(this.lights=0))}act(){let{input:t}=this.ctx;if(t.take("lock")&&this.toggleLock(),this.canCancel("blink")&&this.blinks>0&&t.take("blink"))return this.blink();for(let n of["spell1","spell2","spell3","spell4"])if(t.waiting(n)&&this.canCancel("spell")&&Wd(this.ctx,n)){t.take(n),this.state!=="spell"&&this.show("cast",.4);return}if(this.queued&&this.state==="move"&&t.keep(this.queued),this.state!=="ward"&&(t.waiting("ward")||t.held("ward")&&!t.waiting("light"))&&this.canCancel("ward"))return t.take("ward"),this.raise();if(t.held("light")||(this.charged=!1),!this.charged&&!t.waiting("light")&&this.move&&t.heldFor("light")>=D.mage.holdFor&&this.canCancel("heavy")&&this.phase==="recovery")return this.charged=!0,this.finishTarget?this.finishOff(this.finishTarget):this.strike(D.mage.endings[this.lights]||D.mage.endings[0],!0);let e=t.first("light","heavy");if(e==="heavy"&&this.canCancel("heavy")&&t.take("heavy"))return this.finishTarget?this.finishOff(this.finishTarget):this.strike(D.mage.endings[this.lights]||D.mage.endings[0],!0);if(e==="light"&&this.canCancel("light")&&t.take("light")){let{lights:n}=D.mage;return this.finishTarget?this.finishOff(this.finishTarget):this.specialStrike()?void 0:(this.lights>=n.length&&(this.lights=0),this.strike(n[this.lights],this.lights===n.length-1))}this.state==="ward"&&(t.take("ward")?this.raise():!t.held("ward")&&this.stateT>=D.mage.ward.least-1e-6&&this.setState("free"))}open(t,e=D.mage[t].time){this.openings[t]=Math.max(this.openings[t],e)}specialStrike(){let{openings:t}=this,e=["riposte","counter","rush"].find(i=>t[i]>0)||(this.runT>=D.mage.runUp&&this.lights===0?"rush":"");if(!e)return!1;let n=this.chooseTarget(D.mage.chase-D.mage.assistReach);return!n||e==="rush"&&this.distanceTo(n)-n.radius<2.6?!1:(t.riposte=t.counter=t.rush=0,this.begin(D.mage[e].move),this.lights=1,this.comboT=0,this.gesture=null,this.queued=this.ctx.input.first("light","heavy"),this.fly(n),this.ctx.events.emit("special",{actor:this,name:e,target:n}),!0)}fly(t){this.aim=this.yaw=this.yawTo(t),this.step=Math.max(0,this.distanceTo(t)-t.radius-this.radius-.75),this.flight={x:this.x,z:this.z,target:t},this.step>1.2&&this.ctx.events.emit("fly",{actor:this,fromX:this.x,fromZ:this.z,dirX:Math.sin(this.aim),dirZ:Math.cos(this.aim),length:this.step,time:this.move.windup})}cutTheWay(){let{flight:t,move:e}=this;this.flight=null;let n=Math.hypot(this.x-t.x,this.z-t.z);if(n<.8)return;let i={type:"line",length:n,width:e.flies*2};this.ctx.crowd.receiveShape(this,{...e,shape:i,push:6},this.done,0,{x:t.x,z:t.z,yaw:this.aim})}carry(t){this.move&&this.endMove(!0),this.spell=t,this.queued=null,this.gesture=null,this.setState("spell")}endSpell(){this.spell=null,this.safeT=Math.max(this.safeT,.3),this.setState("free"),this.open("rush")}get finishTarget(){if(!this.alive)return null;let{reach:t,angle:e}=D.mage.finish,n=this.pointing(),i=s=>s.canFinish&&this.distanceTo(s)-s.radius<=t&&(s===this.locked||Math.abs(de(n,this.yawTo(s)))<=e);return this.ctx.elites.find(i)||null}finishOff(t){if(!t.holdForFinish())return;this.begin(D.mage.finish.move);let{move:e}=this;this.finishing=t,this.gesture=null,this.queued=null,this.aim=this.yawTo(t),this.step=Math.max(0,this.distanceTo(t)-t.radius-this.radius-.6),this.safeT=Math.max(this.safeT,e.windup+e.active+.1),this.ctx.events.emit("finisher",{actor:this,target:t,time:e.windup})}perform(t){let{finishing:e}=this;if(!e)return;this.finishing=null;let{hits:n,events:i,loop:s}=this.ctx,o=n.describe(this,e,t);s.slow(D.mage.finish.slowTo,D.mage.finish.slowFor),e.finish(o),this.health=Math.min(this.healthMax,this.health+D.mage.finish.heal),n.strike(this,{...t,shape:t.blast},new Set([e]),0,{x:e.x,z:e.z,yaw:this.yaw}),i.emit("finish",{actor:this,target:e,x:o.x,y:o.y,z:o.z})}endMove(t=!1){this.finishing?.releaseHold(),this.finishing=null,this.flight=null,super.endMove(t)}raise(){this.move&&this.endMove(!0);let{ward:t}=D.mage;this.parryFor=this.wardT>=t.again-1e-6?t.parry:t.spam,this.wardT=0,this.gesture=null,this.setState("ward"),this.ctx.events.emit("ward",{actor:this});let{late:e}=this;this.late=[];for(let{hit:n}of e)this.receive(n)}show(t,e){this.gesture={clip:t,t:0,time:e}}begin(t){super.begin(t),this.aim=this.yaw,this.step=this.move.lunge||0}strike(t,e){let n=e?0:this.lights+1;this.begin(t),this.lights=n,this.comboT=0,this.gesture=null,this.queued=this.ctx.input.first("light","heavy");let i=Od(this.move.shape),s=this.chooseTarget(i);if(this.aim=s?this.yawTo(s):this.pointing(),s&&this.step){let o=this.distanceTo(s)-s.radius-i*D.mage.assistGap;this.step=dt(o,this.step*.4,this.step+D.mage.assistReach)}}wish(){let{input:t,camera:e}=this.ctx,{x:n,y:i,run:s}=t.move,o=Math.hypot(n,i),a=Math.min(1,o),c=n/(o||1),l=i/(o||1),u=Math.sin(e.yaw),f=Math.cos(e.yaw);return{x:u*l-f*c,z:f*l+u*c,amount:a,run:s}}pointing(){let t=this.wish();return t.amount>.2?Math.atan2(t.x,t.z):this.ctx.camera.yaw}chooseTarget(t){let e=this.wish(),n=e.amount>.2,i=n?Math.atan2(e.x,e.z):this.locked?this.yawTo(this.locked):this.ctx.camera.yaw,s=t+D.mage.assistReach,o=this.openings.riposte>0||this.openings.counter>0,a=null,c=1/0,l=(u,f)=>{let d=this.distanceTo(u)-u.radius,h=Math.abs(de(i,this.yawTo(u))),g=u===this.locked&&(o||!n||d<3.4);if(d>s||h>D.mage.assistAngle&&!g)return;let v=d+h*2.5-f-(g?o?20:3:0);v<c&&(c=v,a=u)};for(let u of this.ctx.elites)u.alive&&l(u,2);return this.ctx.crowd.eachNear(this.x,this.z,s+1,u=>l(u,0)),a}notice({actor:t,tell:e,time:n}){if(e!=="white"||this.distanceTo(t)>7)return;let i=this.ctx.loop.worldTime+n+.15;this.threatened()&&this.threat.until<=i||(this.threat={x:t.x,z:t.z,actor:t.kind==="elite"?t:null,until:i})}threatened(){let{threat:t}=this;return!!t&&this.ctx.loop.worldTime<=t.until&&(!t.actor||t.actor.state==="move")}toggleLock(){let{input:t,camera:e}=this.ctx,n=t.tapAt;t.tapAt=null;let i=e.pickTarget(n),s=i===this.locked||!n&&this.locked?null:i;n&&!i||(this.freed=!s,this.lockOn(s))}autoLock(){if(this.locked||this.freed)return;let t=this.ctx.elites.find(e=>e.alive&&this.distanceTo(e)<D.camera.lockRange*.7);t&&this.lockOn(t)}lockOn(t){this.locked!==t&&(this.locked=t,this.ctx.events.emit("lock",{target:t}))}blink(){let{blink:t}=D.mage,e=this.wish(),{x:n,z:i}=e;e.amount<.2&&(n=-Math.sin(this.yaw),i=-Math.cos(this.yaw));let s=Math.hypot(n,i)||1;n/=s,i/=s,this.move&&this.endMove(!0),this.blinks--,this.gesture=null,this.queued=null,this.rewarded=!1,this.late=[],this.ghost={x:this.x,z:this.z},this.setState("blink"),this.open("rush"),this.vx=n*t.distance/t.time,this.vz=i*t.distance/t.time,this.kx=this.kz=0,this.ctx.events.emit("blink",{actor:this,fromX:this.x,fromZ:this.z,dirX:n,dirZ:i})}walk(t){let e=this.wish(),n=e.amount*(e.run?D.mage.run:D.mage.walk),i=e.amount>.1?Math.atan2(e.x,e.z):null;if(this.state==="move"){let{move:o,phase:a}=this;n*=a==="recovery"?.45:0,i=this.aim,a==="windup"&&this.step&&(this.flight||!this.closeAhead())&&(this.x+=Math.sin(this.aim)*this.step*t/o.windup,this.z+=Math.cos(this.aim)*this.step*t/o.windup),a==="active"&&this.flight&&this.cutTheWay()}else this.state==="ward"?(n=e.amount*D.mage.ward.walk,i=this.ctx.camera.yaw,this.threatened()?i=this.yawTo(this.threat.actor||this.threat):this.locked&&(i=this.yawTo(this.locked))):this.state==="stagger"?(n=0,i=null):this.locked&&this.distanceTo(this.locked)<D.mage.strafeWithin&&(n=Math.min(n,D.mage.strafe),i=this.yawTo(this.locked));let s=1-Math.exp(-D.mage.accel*t);this.vx+=(e.x*n-this.vx)*s,this.vz+=(e.z*n-this.vz)*s,this.speed=Math.hypot(this.vx,this.vz),this.runT=this.state==="free"&&this.speed>D.mage.strafe*.9?this.runT+t:this.state==="move"&&this.phase==="windup"?this.runT:0,i!==null&&this.turnTo(i,this.state==="move"||this.state==="ward"?30:D.mage.turn,t)}closeAhead(){return this.ctx.elites.some(t=>t.alive&&this.distanceTo(t)<t.radius+this.radius+.7)}receive(t){let{loop:e,events:n}=this.ctx,{ward:i,blink:s,storm:o}=D.mage;if(this.state==="blink"){let a=!this.rewarded&&this.stateT<=s.perfect+1e-6;a&&(this.rewarded=!0,e.hush(s.slowTo,s.slowFor),this.gainStorm(o.perfect),this.open("counter"),this.blinks=Math.min(s.count,this.blinks+1)),n.emit("dodge",{...t,perfect:a});return}if(!(this.safeT>0||this.state==="spell")){if(t.move.tell==="white"){if(this.glowT>0)return this.parry(t,!0);if(this.state==="ward"){if(this.stateT<=this.parryFor+1e-6)return this.parry(t,!1);let a=Math.atan2(-t.dirX,-t.dirZ);if(Math.abs(de(this.yaw,a))<=i.angle/2)return this.block(t)}else if(!t.settled){this.late.push({hit:{...t,settled:!0},until:e.time+i.late});return}}this.hurt(t)}}settleLate(){if(!this.late.length)return;let{time:t}=this.ctx.loop;if(this.ctx.input.waiting("ward")&&this.canCancel("ward"))return;let e=this.late.filter(n=>n.until<=t+1e-6);if(e.length){this.late=this.late.filter(n=>n.until>t+1e-6);for(let{hit:n}of e)this.receive(n)}}parry(t,e){let{ward:n,storm:i}=D.mage;this.glowT=Math.max(this.glowT,n.glow),this.wardT=9,this.yaw=Math.atan2(-t.dirX,-t.dirZ),this.show("parry",.3),this.open("riposte"),this.gainStorm(e?i.chained:i.parry);for(let s in this.cooldowns)this.cooldowns[s]=Math.max(0,this.cooldowns[s]-n.refund);this.ctx.events.emit("parry",{...t,chained:e}),t.source.parried(t)}block(t){let e=this.god?0:t.damage*D.mage.ward.chip;this.show("parry",.3),this.health=Math.max(1,this.health-e),this.shove(t.dirX,t.dirZ,t.move.push*.5),this.ctx.events.emit("block",{...t,damage:e})}hurt(t){let e=this.god?0:t.damage;if(this.health-=e,this.safeT=D.mage.safeAfterHit,this.shove(t.dirX,t.dirZ,t.move.push),this.ctx.events.emit("hit",{...t,damage:e,killed:this.health<=0}),this.health<=0)return this.die(t.source);t.strength!=="light"&&(this.move&&this.endMove(!0),this.setState("stagger"))}gainStorm(t){this.spell?.id!=="call"&&(this.storm=dt(this.storm+t,0,D.mage.storm.max))}};var Ya=class extends mr{constructor(t,e){let n=e.stats();super(t,{kind:"elite",radius:n.radius,height:n.height,health:n.health,guard:n.guard}),this.def=e,this.name=n.name,this.stage=1,this.shield=!0,this.rest=n.firstRest,this.next=null,this.nextT=0,this.follow=null,this.last=null,this.seen=new Set,this.memory={ward:0,blink:0},this.usedAt=new Map,this.side=1,this.staggerFor=0,this.held=!1,this.heldT=0,this.landing=null,this.from={x:0,z:0};let{events:i}=t,s=[i.on("parry",o=>o.source===this&&this.memory.ward++),i.on("block",o=>o.source===this&&this.memory.ward++),i.on("dodge",o=>o.source===this&&this.memory.blink++),i.on("hit",o=>o.target===t.mage&&this.beKind()),i.on("restart",()=>t.elites.includes(this)||s.forEach(o=>o()))]}beKind(){this.rest=Math.max(this.rest,D.elite.mercy)}get stats(){return this.def.stats(this.stage)}get changeDue(){return this.stage===1&&this.health<=this.healthMax*this.stats.changeAt}update(t){if(this.vx=this.vz=0,this.held){this.heldT+=t,this.heldT>=D.elite.holdMax&&this.releaseHold();return}this.stateT+=t;let e=Math.exp(-t/D.elite.memory);this.memory.ward*=e,this.memory.blink*=e,this.state==="stunned"&&this.stateT>=this.stats.stunFor&&this.recover(),this.state==="stagger"&&this.stateT>=this.staggerFor&&(this.setState("free"),this.follow&&this.afterMove()),this.state==="move"?this.attack(t):this.state==="free"&&this.think(t),this.travel(t)}think(t){let{mage:e,rng:n}=this.ctx,i=this.stats;if(this.changeDue)return this.begin(i.changeMove);if(!e.alive)return;let s=this.yawTo(e),o=this.distanceTo(e);this.turnTo(s,i.turn,t),this.rest-=t,this.nextT+=t,this.rest<=0&&(!this.next||this.nextT>i.chaseFor)&&(this.next=this.choose(o),this.nextT=0);let a=this.next?this.next.far*.8:i.keep;if(o>a){let c=o>i.runFrom?i.run:i.walk;this.vx=Math.sin(s)*c,this.vz=Math.cos(s)*c}else this.next?this.use(this.next):(n()<t*.5&&(this.side*=-1),this.vx=Math.cos(s)*i.strafe*this.side,this.vz=-Math.sin(s)*i.strafe*this.side)}use(t){this.next=null,this.last=t,this.seen.add(t),this.usedAt.set(t,this.ctx.loop.worldTime),this.follow=t.then&&this.ctx.rng()<t.thenChance?[...t.then]:null,this.begin(t.use)}choose(t){let{pattern:e}=this.stats,n=e.filter(o=>this.ready(o)),i=n.filter(o=>t>=o.near&&t<=o.far);i.length||(i=n.filter(o=>t>=o.near)),i.length||(i=e.filter(o=>!o.every));let s=this.ctx.rng()*i.reduce((o,a)=>o+this.weigh(a),0);for(let o of i)if(s-=this.weigh(o),s<=0)return o;return i[0]}ready(t){return t.every&&this.ctx.loop.worldTime-(this.usedAt.get(t)??-1/0)<t.every?!1:!t.soldiers||this.ctx.crowd.waiting>=t.soldiers}weigh(t){let{weight:e}=t;t===this.last?e*=D.elite.repeat:this.seen.has(t)||(e*=D.elite.fresh);let n=Math.min(1,this.memory.ward/2+(this.ctx.mage.state==="ward"?.6:0)),i=Math.min(1,this.memory.blink/2);return D.moves[t.use].tell!=="white"&&(e*=1+(D.elite.againstWard-1)*n),t.then&&(e*=1+(D.elite.againstBlink-1)*i),e}begin(t,e){this.landing=null,super.begin(t,e)}markAt(){let{move:t}=this;if(!t.leap)return;let{mage:e}=this.ctx,n=e.x+e.vx*t.lead,i=e.z+e.vz*t.lead;this.yaw=Math.atan2(n-this.x,i-this.z);let s=Math.min(t.leap,Math.max(0,Math.hypot(n-this.x,i-this.z)-t.shape.ahead)),o={x:this.x+Math.sin(this.yaw)*s,z:this.z+Math.cos(this.yaw)*s,yaw:this.yaw,radius:this.radius};return this.ctx.keepInside(o),this.landing=o,this.from={x:this.x,z:this.z},{x:o.x,z:o.z,yaw:o.yaw}}attack(t){let{move:e}=this;this.steer(e,t),this.advanceMove(t),this.state==="free"&&this.afterMove()}steer(t,e){let{mage:n}=this.ctx,i=this.stats;if(this.phase==="windup"){if(this.landing)return this.leapOn(t,e);t.windup-this.phaseT>i.aimLock?this.turnTo(this.yawTo(n),i.turn,e):t.lunge&&this.distanceTo(n)>this.radius+n.radius+.5&&this.goAhead(t.lunge/i.aimLock)}else this.phase==="active"&&t.dash&&!this.landedOn(n)&&this.goAhead(t.dash/t.active)}landedOn(t){return this.done.has(t)&&t.state==="stagger"}goAhead(t){this.vx=Math.sin(this.yaw)*t,this.vz=Math.cos(this.yaw)*t}leapOn(t,e){let n=Math.min(1,Math.max(0,(this.phaseT+e-t.crouch)/(t.windup-t.crouch)));this.x=this.from.x+(this.landing.x-this.from.x)*n,this.z=this.from.z+(this.landing.z-this.from.z)*n,this.kx=this.kz=0}afterMove(){let{mage:t,rng:e}=this.ctx,n=this.follow?.shift();if(n&&t.alive)return this.begin(n,1+e()*D.elite.rhythm);let[i,s]=this.stats.rest;this.follow=null,this.rest=i+(s-i)*e()}perform(t){let{crowd:e,events:n}=this.ctx;if(t.does==="rally"){let i=e.rally(this.stats.rallyCount);n.emit("rally",{actor:this,count:i})}else t.does==="change"&&(this.stage=2,this.shield=!1,this.guardMax=this.stats.guard,this.guard=this.guardMax,this.last=null,n.emit("change",{actor:this,stage:this.stage}))}receive(t){if(!this.alive||this.held)return;let{events:e,mage:n}=this.ctx,i=this.state==="stunned",s=t.damage*(i?1:Math.max(this.stats.guardedDamage,t.move.pierce||0));if(this.health-=s,n.gainStorm(t.strength==="light"?D.mage.storm.perHit:D.mage.storm.perHeavy),i&&this.shove(t.dirX,t.dirZ,t.move.push*.25),e.emit("hit",{...t,damage:s,guarded:!i,killed:this.health<=0}),this.health<=0)return this.die(t.source);i||this.loseGuard(t.move.guard)}parried(){this.move&&this.endMove(!0),this.follow?.length||(this.follow=null),this.staggerFor=this.follow?D.elite.recoil:D.elite.parriedFor,this.setState("stagger"),this.loseGuard(this.stats.parried)}bump({x:t,y:e,z:n,dirX:i,dirZ:s}){if(!this.alive||this.state==="stunned")return;let o=this.stats.bumped;this.ctx.events.emit("bump",{actor:this,x:t,y:e,z:n,dirX:i,dirZ:s,guard:o}),this.loseGuard(o)}loseGuard(t){this.state==="stunned"||!this.alive||(this.guard=Math.max(0,this.guard-t),!(this.guard>0)&&(this.move&&this.endMove(!0),this.follow=this.next=null,this.setState("stunned"),this.ctx.mage.gainStorm(D.mage.storm.guardBreak),this.ctx.events.emit("guardBreak",{actor:this})))}recover(){this.guard=this.guardMax,this.rest=this.stats.afterStun,this.setState("free"),this.ctx.events.emit("guardBack",{actor:this})}get canFinish(){return this.alive&&this.state==="stunned"&&!this.held}holdForFinish(){return this.canFinish?(this.held=!0,this.heldT=0,this.kx=this.kz=0,!0):!1}releaseHold(){this.held=!1}finish(t){this.held&&(this.held=!1,this.receive(t),this.alive&&(this.recover(),this.shove(t.dirX,t.dirZ,t.move.push*.5)))}};var Fh={id:"captain",stats:(r=1)=>r===2?{...D.captain,...D.captain.second}:D.captain,look:"captain"};var oo=[-58,-47,-33,-22,22,33,47,58];var Ge=5e3,ot={MARCH:0,RUN:1,FIGHT:2,FLY:3,DEAD:4,CLIMB:5,IDLE:6,BURN:7,GONE:8,STAG:9},Yd=`attribute vec4 aInfo,skinIndex,skinWeight,iA,iB,iC;varying vec4 vI;varying vec3 vC;varying vec2 vL;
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
  mat3 H=ry(iA.w);p=H*p+iA.xyz;n=H*n;}`,M1=`attribute vec4 aInfo,skinIndex,iA,iB,iC;varying vec3 vCol;
 void turn(inout vec2 v,float a){float c=cos(a),s=sin(a);v=vec2(c*v.x-s*v.y,s*v.x+c*v.y);}
 void body(inout vec3 p,inout vec3 n){float st=iB.y,sd=iB.w;int i=int(skinIndex.x+.5);bool walk=st<1.5||st>6.5&&st<7.5,run=walk&&st>.5;
  if(aInfo.z>.4&&aInfo.z<.6){if(abs(iC.x-1.)>.4)p=vec3(0.,.9,0.);else{vec3 h=vec3(-.33,.92,.02);p-=h;turn(p.yz,run?-2.2:-1.65);turn(n.yz,run?-2.2:-1.65);p+=h+vec3(0.,.2,.25);}}
  else if(i==2||i==4){float a=walk?sin(iB.x)*(run?.95:.5):st<2.5?.32:st<5.5&&st>4.5?.6*sin(iB.x):.08;if(i==2)a=-a;p.y-=.95;turn(p.yz,a);p.y+=.95;}
  if(i<2||i>4)p.z+=(p.y-1.)*(run?.24:walk?.08:st>8.5?-.45:.04);
  p*=iC.w;if(abs(iB.z)>.001){float o=iB.y>3.5?.12:.95;p.y-=o;turn(p.yz,iB.z);turn(n.yz,iB.z);p.y+=o;}
  turn(p.zx,iA.w);turn(n.zx,iA.w);p+=iA.xyz;}`,w1="{vec3 pp=position;vec3 nn=normal;body(pp,nn);objectNormal=nn;bodyP=pp;}";function qd(r){return Mi(new sn({roughness:.6}),{key:"army"+(r?1:0),vPars:Yd+`
vec3 bodyP;`,vNormal:w1,vBegin:"transformed=bodyP;vI=aInfo;vC=vec3(iC.y,iC.z,iB.w);vL=vec2(position.y,position.x);",fPars:"varying vec4 vI;varying vec3 vC;varying vec2 vL;float gM,gRo;vec3 gEm;",fMap:`{float m=vI.y;float sd=vC.z;vec3 c;gM=0.;gRo=.8;gEm=vec3(0.);float n=texture2D(tNoise2,vL*vec2(1.7,2.3)+sd*3.).g;float n1=texture2D(tNoise2,vL*.6+sd*9.).r;
      ${r?"if(m<.1){c=vec3(.56,.58,.62)*(.75+.5*n);gM=.95;gRo=.28+.25*n;}else if(m<.3){c=mix(vec3(.07,.16,.36),vec3(.80,.80,.82),step(.5,vI.w));if(vI.w>.7){float q=step(abs(fract(vL.y*1.6+.5)-.5),.06);c=mix(vec3(.80,.80,.84),vec3(.08,.17,.38),step(.0,vL.x-1.02));}c*=.7+.5*n1;}else if(m<.5){c=vec3(.10,.07,.05);}else if(m<.7){c=vec3(.01);}else if(m<.85){c=vec3(.03);}else if(m<.95){c=vec3(.16,.10,.06);}else{c=vec3(.75,.52,.20);gM=1.;gRo=.35;}":"float ty=fract(sd*5.);if(m<.1){c=mix(vec3(.085,.082,.090),vec3(.16,.085,.05),smoothstep(.52,.75,n1)*.75)*(.6+.8*n);gM=.8;gRo=.36+.35*n;if(vI.w>.4){c*=1.1;}}else if(m<.23){c=mix(vec3(.055,.018,.018),vec3(.035,.032,.036),step(.35,ty))*(.6+.8*n1);gRo=.95;}else if(m<.3){c=mix(vec3(.075,.016,.014),vec3(.03,.028,.032),step(.3,ty))*(.55+.8*n);gRo=.95;}else if(m<.5){c=vec3(.050,.036,.028)*(.6+.8*n);}else if(m<.7){c=vec3(.01);}else if(m<.85){c=vec3(.02);gEm=vec3(3.2,.50,.05)*step(vI.z,.1);}else if(m<.95){c=vec3(.075,.05,.035)*(.6+.7*n);}else{c=vec3(.20,.17,.13)*(.6+.6*n);gRo=.55;}"}
      c*=mix(vI.x,1.,.25);float mud=smoothstep(.55,.02,vL.x)*.8;c=mix(c,vec3(.055,.045,.036),mud*(.5+.5*n));gM*=1.-mud*.8;c=mix(c,vec3(.008),vC.y*.92);gM*=1.-vC.y;gEm+=vec3(2.6,.55,.06)*vC.y*smoothstep(.55,.8,n)*step(.05,1.-vC.y);gRo=mix(gRo,.25,uWet*.45);diffuseColor.rgb=c;}`,fRough:"roughnessFactor=gRo;",fEmis:"totalEmissiveRadiance+=gEm;metalnessFactor=gM;",trans:`reflectedLight.indirectDiffuse*=vI.x;reflectedLight.indirectSpecular*=vI.x;{vec3 wn2=inverseTransformDirection(normal,viewMatrix);float fl=.8+.2*sin(uTime*9.+vC.z*50.);reflectedLight.directDiffuse+=(diffuseColor.rgb+.02)*vec3(2.4,.80,.18)*vC.x*fl*(.35+.65*clamp(wn2.y*.5+.5+.3*wn2.x,0.,1.));
      float rim=pow(1.-max(dot(normal,normalize(vViewPosition)),0.),3.);float bk=pow(max(dot(normalize(wPos-cameraPosition),uSunDir),0.),3.);reflectedLight.directSpecular+=uSunCol*uSunI*rim*bk*.9*sunHorizon(wPos)*cloudGobo(wPos);}`})}function Xd(r){return new Ot({uniforms:{...Tt},vertexShader:io+M1+`void main(){vec3 p=position,n=normal;body(p,n);n=normalize(n);float m=aInfo.y,sd=iB.w,k=.6+.5*fract(sd*31.),ty=fract(sd*5.);vec3 c;
   ${r?"c=m<.1?vec3(.40,.41,.44):m<.3?mix(vec3(.07,.16,.36),vec3(.7),step(.5,aInfo.w)):vec3(.10,.07,.05);":"c=m<.1?mix(vec3(.085,.082,.090),vec3(.14,.083,.06),step(.6,fract(sd*17.))):m<.23?mix(vec3(.055,.018,.018),vec3(.035,.032,.036),step(.35,ty)):m<.3?mix(vec3(.075,.016,.014),vec3(.03,.028,.032),step(.3,ty)):vec3(.06,.042,.03);"}
   c=mix(c*k,vec3(.055,.045,.036)*.75,smoothstep(.55,.02,position.y)*.6);c=mix(c,vec3(.008),iC.z*.92);
   vec3 V=normalize(cameraPosition-p);float s=sunHorizon(p)*cloudGobo(p);vec3 sun=uSunCol*uSunI*s;
   vec3 e=c*(sun*max(dot(n,uSunDir),0.)*SUNK+uAmb*(AMBK+AMBK*.4*n.y));
   e+=(c+.02)*vec3(2.4,.80,.18)*iC.y*(.8+.2*sin(uTime*9.+sd*50.))*(.35+.65*clamp(n.y*.5+.5+.3*n.x,0.,1.))*.318;
   e+=sun*pow(1.-max(dot(n,V),0.),3.)*pow(max(dot(-V,uSunDir),0.),3.)*.9;e+=vec3(2.6,.55,.06)*iC.z*.25*step(iC.z,.95);
   if(uFlash>.001)e+=c*vec3(.62,.75,1.)*uFlash*(max(dot(n,normalize(uFlashPos-p)),0.)*.9+.12);
   for(int i=0;i<6;i++){vec3 L=uLPos[i].xyz-p;float d2=dot(L,L),r=uLPos[i].w,at=clamp(1.-d2/(r*r),0.,1.);at*=at/(1.+d2*.018);e+=c*uLCol[i]*at*.6;}
   vCol=e*mix(1.,aInfo.x,.6);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`.replace(/SUNK/g,"1.0").replace(/AMBK/g,"1.0"),fragmentShader:"varying vec3 vCol;void main(){gl_FragColor=vec4(vCol,1.);}"})}function b1(){let r=new Xr({depthPacking:Rh,side:ie});return r.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
`+Yd).replace("#include <begin_vertex>","vec3 transformed=position;{vec3 nn=normal;body(transformed,nn);}").replace("#include <beginnormal_vertex>","")},r.customProgramCacheKey=()=>"armyDepth",r}var Ka=class{constructor(t,e,n,i,s,o){this.l=[],this.dist=s;let a=b1();this.top=i.length-1,["l0","l1","l2","l3"].slice(0,i.length).forEach((c,l)=>{let u=new qi;for(let g in e[c].attributes)u.setAttribute(g,e[c].attributes[g]);u.setIndex(e[c].index);let f=i[l],d={n:0,cap:f,g:u};for(let g of["iA","iB","iC"])d[g]=new dn(new Float32Array(f*4),4),d[g].setUsage(gn),u.setAttribute(g,d[g]);let h=new It(u,l===3?o:n);h.frustumCulled=!1,h.castShadow=l<3,h.receiveShadow=l<3,h.customDepthMaterial=a,t.scene.add(h),d.mesh=h,this.l.push(d)})}begin(t){for(let n of this.l)n.n=0;this.cam=t.position,t.updateMatrixWorld();let e=new At().multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);this.fr=new cs().setFromProjectionMatrix(e).planes,this.zf=Math.tan(t.fov*Math.PI/360)/.52}add(t,e,n,i,s,o,a,c,l,u,f,d){let h=this.fr;for(let y=0;y<5;y++){let A=h[y];if(A.normal.x*t+A.normal.y*(e+1)+A.normal.z*n+A.constant<-5)return}let g=this.cam,v=Math.hypot(t-g.x,e-g.y,n-g.z)*this.zf,m=0;for(;m<this.top&&v>=this.dist[m];)m++;for(;m<this.top&&this.l[m].n>=this.l[m].cap;)m++;let p=this.l[m];if(p.n>=p.cap)return;let x=p.n++*4,_=p.iA.array;_[x]=t,_[x+1]=e,_[x+2]=n,_[x+3]=i,_=p.iB.array,_[x]=s,_[x+1]=o,_[x+2]=a,_[x+3]=c,_=p.iC.array,_[x]=l,_[x+1]=u,_[x+2]=f,_[x+3]=d}end(){for(let t of this.l){for(let e of["iA","iB","iC"])t[e].clearUpdateRanges(),t[e].addUpdateRange(0,t.n*4),t[e].needsUpdate=!0;t.g.instanceCount=t.n,t.mesh.visible=t.n>0}}},Oh=280,Kd=352,S1=-140,T1=-350,Un=new Int16Array(Oh*Kd),zh=new Float32Array(4032),Za=class{constructor(t,e,n,i,s){this.e=t,this.P=i,this.torches=s,this.c=new Ka(t,e.geo,qd(!1),Ce?[28,180,1100,Ge]:[70,560,Ge],Ce?[10,30,65]:[15,46],Ce&&Xd(!1)),this.k=new Ka(t,n.geo,qd(!0),Ce?[20,100,260,420]:[60,200,420],Ce?[10,30,60]:[15,46],Ce&&Xd(!0));let o=()=>new Float32Array(Ge);this.x=o(),this.y=o(),this.z=o(),this.vx=o(),this.vy=o(),this.vz=o(),this.h=o(),this.ph=o(),this.t=o(),this.sp=o(),this.sd=o(),this.tb=o(),this.tv=o(),this.sx=o(),this.sz=o(),this.ch=o(),this.hp=o(),this.lx=o(),this.cd=o(),this.st=new Uint8Array(Ge),this.ty=new Uint8Array(Ge),this.co=new Uint8Array(Ge),this.alive=Ge,this.killed=0,this.atWall=0,this.onKill=null,this.hero=null,this.breach=0,this.ladderOn=!1,this.obst=[],this.lcd=oo.map(()=>0),this.ext=[],this.reset(),this.kn=[];for(let a=0;a<190;a++){let c=-84+a/189*168,l=a%3===0?1:0;Math.abs(c)<18||this.kn.push({x:c+mt(-.3,.3),y:25.35,z:-2.4+l*2.2+mt(-.3,.3),h:Math.PI+mt(-.25,.25),ph:mt(0,9),sp:mt(.8,1.3),ty:a%7===0?2:a%2,sd:Fe(),m:Fe()<.45?ot.FIGHT:ot.IDLE,sc:mt(1,1.08)})}for(let a of[[-12.5,-3,34.1],[12.5,-3,34.1],[0,-2.5,29.3]])for(let c=0;c<9;c++){let l=Math.PI+c/8*Math.PI;this.kn.push({x:a[0]+Math.cos(l)*4.6,y:a[2],z:a[1]+Math.sin(l)*4.2,h:Math.PI+mt(-.3,.3),ph:mt(0,9),sp:1,ty:c%2,sd:Fe(),m:ot.IDLE,sc:1.05})}this.shield=[];for(let a=0;a<72;a++){let c=a/24|0,u={x:(a%24-11.5)*1.25,z:-15+c*1.7,h:Math.PI,ph:mt(0,9),sp:mt(.8,1.4),ty:c===0?0:1,sd:Fe(),m:ot.IDLE,sc:mt(1,1.08),g:1,dead:0};u.y=Zn(u.x,u.z),this.kn.push(u),this.shield.push(u)}}reset(){for(let t=0;t<Ge;t++){let e=t/250|0,n=t%250,i=e%4,s=e/4|0,o=n%25,a=n/25|0,c=-125-s*34-a*2.1,l=Uh(c)*.6+(i-1.5)*47;this.sx[t]=l+(o-12)*1.72+mt(-.28,.28),this.sz[t]=c+mt(-.28,.28),this.co[t]=e,this.x[t]=this.sx[t]+mt(-.5,.5),this.z[t]=this.sz[t]-26-s*4+mt(-.6,.6),this.y[t]=Zn(this.x[t],this.z[t]),this.h[t]=0,this.ph[t]=mt(0,Sn),this.sp[t]=mt(.86,1.16),this.sd[t]=Fe(),this.st[t]=ot.MARCH,this.t[t]=0,this.tb[t]=0,this.ch[t]=0,this.hp[t]=1,this.cd[t]=0,this.ty[t]=a===0||o%8===3?Fe()<.7?2:1:a<3?1:Fe()<.55?0:1,this.lx[t]=dt(this.sx[t]*.62+mt(-9,9),-68,68)}this.alive=Ge,this.killed=0}crew(...t){this.ext.push(t)}charge(t){for(let e=t*250;e<t*250+250;e++)(this.st[e]===ot.IDLE||this.st[e]===ot.MARCH)&&(this.st[e]=ot.RUN,this.t[e]=-mt(0,2.5))}kill(t,e){return this.hp[t]<=0?!1:(this.hp[t]=0,this.alive--,this.killed++,!0)}blast(t,e,n,i={}){let s=0,o=e*e;for(let a=0;a<Ge;a++){let c=this.st[a];if(c===ot.GONE)continue;let l=this.x[a]-t.x,u=this.z[a]-t.z,f=l*l+u*u;if(f>o)continue;let d=this.y[a]-t.y;if(Math.abs(d)>e)continue;let h=Math.sqrt(f)+.1,g=1-h/e;if(c===ot.DEAD&&g<.35)continue;this.kill(a)&&s++;let v=n*(.45+.75*g)*mt(.7,1.25);this.vx[a]=l/h*v*(i.out??1)+mt(-1,1),this.vz[a]=u/h*v*(i.out??1)+mt(-1,1),this.vy[a]=n*(.35+.65*g)*mt(.7,1.2)*(i.up??1),this.st[a]=ot.FLY,this.t[a]=0,this.tv[a]=mt(3,9)*(Fe()<.5?-1:1),this.h[a]=Math.atan2(-l,-u)+mt(-.5,.5),i.char&&(this.ch[a]=Math.max(this.ch[a],dt(g*1.4)*i.char))}return s}ignite(t,e,n=1){let i=0,s=e*e;for(let o=0;o<Ge;o++){let a=this.st[o];if(a>=ot.FLY&&a!==ot.CLIMB&&a!==ot.IDLE&&a!==ot.STAG)continue;let c=this.x[o]-t.x,l=this.z[o]-t.z;c*c+l*l>s||Fe()>n||Math.abs(this.y[o]-t.y)>12||(this.kill(o)&&i++,this.st[o]=ot.BURN,this.t[o]=0,this.cd[o]=mt(1.2,3.4),this.h[o]=Math.atan2(c,l)+mt(-1,1))}return i}strike(t,e,n,i,s,o){let a=0,c=0;for(let l=0;l<Ge;l++){let u=this.st[l];if(u===ot.GONE||u===ot.DEAD||u===ot.FLY)continue;let f=this.x[l]-t.x,d=this.z[l]-t.z,h=Math.hypot(f,d);if(!(h>n||Math.abs(this.y[l]-t.y)>3)&&!(h>.7&&Math.abs(de(e,Math.atan2(f,d)))>i)){if(c++,this.hp[l]-=o,this.hp[l]<=.001){this.hp[l]=.001,this.kill(l)&&a++;let g=s*mt(.8,1.3);this.vx[l]=f/(h+.1)*g,this.vz[l]=d/(h+.1)*g,this.vy[l]=s*mt(.35,.7),this.st[l]=ot.FLY,this.t[l]=0,this.tv[l]=mt(4,9)*(Fe()<.5?-1:1)}else this.st[l]=ot.STAG,this.t[l]=0,this.vx[l]=f/(h+.1)*s*.35,this.vz[l]=d/(h+.1)*s*.35;this.P.burst(3,{x:this.x[l],y:this.y[l]+1.2,z:this.z[l]},7,7,.4,.018,.006,[5,3.6,2.2],{drag:1})}}return{n:a,hit:c}}nearest(t,e,n){let i=-1,s=n*n;for(let o=0;o<Ge;o++){if(this.hp[o]<=0||this.st[o]===ot.GONE)continue;let a=this.x[o]-t,c=this.z[o]-e,l=a*a+c*c;l<s&&(s=l,i=o)}return i}update(t,e){let n=this.x,i=this.y,s=this.z,o=this.st,a=this.h,c=this.t,l=this.hero;Un.fill(-1),this.atWall=0,this.heroHits=0;let u=0,f=(h,g)=>{let v=h-S1|0,m=g-T1|0;return v<0||m<0||v>=Oh||m>=Kd?-1:m*Oh+v};for(let h of this.shield)if(!h.dead){let g=f(h.x,h.z);g>=0&&(Un[g]=Ge)}for(let h=0;h<Ge;h++){let g=o[h];if(g<=ot.FIGHT||g===ot.IDLE||g===ot.STAG){let v=f(n[h],s[h]);v>=0&&Un[v]<0&&(Un[v]=h)}}for(let h=0;h<this.lcd.length;h++)this.lcd[h]-=t;zh.fill(0);let d=this.e.camera;this.c.begin(d),this.k.begin(d);for(let h of this.ext)this.c.add(...h);this.ext.length=0;for(let h=0;h<Ge;h++){let g=o[h];if(g===ot.GONE)continue;c[h]+=t;let v=this.sp[h];if(g===ot.MARCH){let S=this.sx[h]-n[h],T=this.sz[h]-s[h],R=Math.hypot(S,T);if(R<.25)o[h]=ot.IDLE;else{let w=Math.min(R*2,1.75);n[h]+=S/R*w*t,s[h]+=T/R*w*t,this.ph[h]+=t*4.6*v,a[h]+=de(a[h],Math.atan2(S,Math.max(T,.6)))*Math.min(1,t*3),i[h]=Zn(n[h],s[h])}}else if(g===ot.IDLE)this.ph[h]+=t*2.6*v,a[h]+=de(a[h],0)*t*2,l&&l.ground&&Math.hypot(l.x-n[h],l.z-s[h])<24&&(o[h]=ot.RUN);else if(g===ot.RUN||g===ot.FIGHT)if(c[h]<0)this.ph[h]+=t*2;else{let S=this.lx[h],T=-7.2,R=!1,w=S,M=0;if(l&&l.ground){let Y=Math.hypot(l.x-n[h],l.z-s[h]);Y<26&&(S=l.x,T=l.z,R=!0,w=S,M=T,Y<1.95&&(u++,g!==ot.FIGHT&&(o[h]=g=ot.FIGHT,this.cd[h]=mt(.4,1.1)),this.cd[h]-=t,this.cd[h]<=0&&(this.cd[h]=mt(1,1.9),l.dodge||this.heroHits++)))}let P=S-n[h],L=T-s[h],z=Math.hypot(P,L),G=!R&&s[h]>-11.5;if(G&&this.atWall++,z<(R?1.55:.6))g!==ot.FIGHT&&(o[h]=ot.FIGHT),this.ph[h]+=t*4.2*v;else{let Y=(R?4.3:3.9)*v*(s[h]<-60&&!R?1.75:1),q=P/z,Q=L/z,W=Math.sin(e*.7+this.sd[h]*40)*.18,st=q+Q*W,pt=Q-q*W,wt=n[h]+st*Y*t,Bt=s[h]+pt*Y*t,he=f(n[h],s[h]),K=f(wt+st*.55,Bt+pt*.55),tt=K===he||K<0||Un[K]<0||Un[K]===h;for(let at of this.obst){let it=wt-at.x,Et=Bt-at.z;if(it*it+Et*Et<at.r*at.r&&at.r>0){let Lt=Math.hypot(it,Et)||1;n[h]=at.x+it/Lt*at.r,s[h]=at.z+Et/Lt*at.r,tt=!1;break}}if(tt)n[h]=wt,s[h]=Bt,g!==ot.RUN&&(o[h]=ot.RUN),this.ph[h]+=t*Y*2.35;else{let at=h&1?1:-1,it=n[h]+Q*at*Y*.5*t,Et=s[h]-q*at*Y*.5*t,Lt=f(it+Q*at*.5,Et-q*at*.5);(Lt<0||Un[Lt]<0||Un[Lt]===h)&&(n[h]=it,s[h]=Et);let Wt=Un[K]===Ge;Wt||G||z<9?(o[h]!==ot.FIGHT&&(o[h]=ot.FIGHT),this.ph[h]+=t*4.4*v,Wt&&Fe()<t*.1&&(this.kill(h),this.vx[h]=mt(-1,1),this.vz[h]=-3,this.vy[h]=2,o[h]=ot.FLY,c[h]=0,this.tv[h]=-4)):(o[h]=ot.RUN,this.ph[h]+=t*4)}}if(a[h]+=de(a[h],Math.atan2(w-n[h],(R?M:1)-s[h]))*Math.min(1,t*6),i[h]=Zn(n[h],s[h]),this.ladderOn&&G&&!R){for(let Y=0;Y<oo.length;Y++)if(this.lcd[Y]<=0&&Math.abs(n[h]-oo[Y])<3.2){this.lcd[Y]=mt(1,1.9),n[h]=oo[Y]+mt(-.15,.15),s[h]=-9.2,o[h]=ot.CLIMB,c[h]=0;break}}}else if(g===ot.CLIMB){let S=Zn(n[h],-9);i[h]+=2.5*v*t,this.ph[h]+=t*6*v;let T=dt((i[h]-S)/(26.2-S));s[h]=Xt(-9.45,-5,T),a[h]=0,T>=1&&(this.breach+=t,this.cd[h]<=0&&(this.cd[h]=mt(.6,2.2)),this.cd[h]-=t,i[h]=26.2,this.cd[h]<=0&&(this.kill(h),o[h]=ot.FLY,c[h]=0,this.vx[h]=mt(-2,2),this.vy[h]=2,this.vz[h]=-mt(3,6),this.tv[h]=-mt(3,6)))}else if(g===ot.FLY){this.vy[h]-=16*t,n[h]+=this.vx[h]*t,s[h]+=this.vz[h]*t,i[h]+=this.vy[h]*t,this.tb[h]+=this.tv[h]*t,this.ph[h]+=t*7;let S=Zn(n[h],s[h]);if(s[h]>-5&&i[h]<25&&(s[h]=-5,this.vz[h]*=-.3),i[h]<=S&&this.vy[h]<0)if(this.vy[h]<-9)this.vy[h]*=-.25,this.vx[h]*=.5,this.vz[h]*=.5,i[h]=S+.02,Fe()<.4&&this.P.emit(2,n[h],S+.3,s[h],0,1,0,1.3,.4,1.8,.1,.085,.07,1);else{i[h]=S,o[h]=ot.DEAD,c[h]=0;let T=this.tb[h];this.tb[h]=(Math.sin(T)>=0?1:-1)*1.52}}else if(g===ot.BURN)a[h]+=Math.sin(e*2.1+this.sd[h]*30)*t*2.4,n[h]+=Math.sin(a[h])*4.4*t,s[h]+=Math.cos(a[h])*4.4*t,s[h]>-6&&(s[h]=-6),this.ph[h]+=t*10,i[h]=Zn(n[h],s[h]),this.ch[h]=Math.min(1,this.ch[h]+t*.5),Fe()<t*9&&this.P.emit(0,n[h]+mt(-.2,.2),i[h]+mt(.6,1.7),s[h]+mt(-.2,.2),0,1.6,0,mt(.4,.8),.28,.75,1,1,1,1),c[h]>this.cd[h]&&(o[h]=ot.DEAD,c[h]=0,this.tb[h]=1.5,this.vy[h]=0);else if(g===ot.DEAD){if(c[h]>15&&(i[h]-=t*.35,c[h]>19)){o[h]=ot.GONE;continue}}else if(g===ot.STAG){let S=Math.exp(-c[h]*5);n[h]+=this.vx[h]*S*t*3,s[h]+=this.vz[h]*S*t*3,i[h]=Zn(n[h],s[h]),c[h]>.55&&(o[h]=ot.RUN,c[h]=0)}g=o[h];let m=n[h],p=i[h],x=s[h],_=0,y=(m+140)/5|0,A=(x+350)/5|0;if(this.ty[h]===2&&(g<=ot.FIGHT||g===ot.IDLE)){y>=0&&A>=0&&y<56&&A<72&&(zh[A*56+y]+=1),_=.9;let S=a[h],T=g===ot.IDLE?.62:.55,R=g===ot.FIGHT?2.2:2.12,w=Math.sin(S),M=Math.cos(S);this.torches.add(m+w*T-M*.31,p+R*1.02,x+M*T+w*.31,1,this.sd[h])}else this.pw&&y>=0&&A>=0&&y<56&&A<72&&(_=Math.min(1,this.pw[A*56+y]*.42));this.c.add(m,p+(g===ot.DEAD?.04:0),x,a[h],this.ph[h],g,g===ot.FLY||g===ot.DEAD?g===ot.DEAD?Xt(0,this.tb[h],dt(c[h]*4+(this.vy[h]?1:0))):this.tb[h]:0,this.sd[h],this.ty[h],_,this.ch[h],.98+.14*this.sd[h])}this.pw=this.pw||new Float32Array(4032),this.pw.set(zh),this.near=u;for(let h of this.kn)if(!h.gone){if(h.ph+=t*(h.m===ot.FIGHT?3.6:2.2)*h.sp,h.g){let g=f(h.x,h.z-1.4);h.m=g>=0&&Un[g]>=0&&Un[g]<Ge?ot.FIGHT:ot.IDLE}else h.y<26&&Fe()<t*.12&&(h.m=h.m===ot.FIGHT?ot.IDLE:ot.FIGHT);h.ty===2&&this.torches.add(h.x+Math.sin(h.h)*.6-Math.cos(h.h)*.3,h.y+2.12,h.z+Math.cos(h.h)*.6+Math.sin(h.h)*.3,1,h.sd),this.k.add(h.x,h.y,h.z,h.h,h.ph,h.m,0,h.sd,h.ty,h.ty===2?.9:.25,0,h.sc)}this.c.end(),this.k.end()}};var Ms={GONE:0,WALK:1,GO:2,WINDUP:3,SWING:4,RECOVER:5,STAGGER:6,FLY:7,DEAD:8,HELD:9},xs=400,bi=16,{GONE:ys,WALK:$n,GO:Zd,WINDUP:$a,SWING:ja,RECOVER:Bh,STAGGER:Ja,FLY:_s,DEAD:Qa,HELD:ao}=Ms,tc=class{constructor(t,e){this.ctx=t,this.army=new Za(e.engine,e.soldier,e.soldier,e.particles,e.torches),this.army.k.begin(e.engine.camera),this.army.k.end(),this.army.kn.length=0,this.army.shield.length=0;for(let n of["x","y","z","yaw","ox","oy","oz","vx","vy","vz","t","walkPhase","seed","tumble","spin","speed","told","calledT"])this[n]=new Float32Array(xs);this.mode=new Uint8Array(xs),this.weapon=new Uint8Array(xs),this.thrown=new Uint8Array(xs),this.sectors=new Float32Array(bi),this.drift=new Float32Array(bi),this.done=Array.from({length:xs},()=>new Set),this.target=0,this.killed=0}reset(t){this.mode.fill(ys),this.killed=0,this.reinforceT=0,this.tauntT=D.crowd.tauntEvery[1],this.setCount(t);for(let e=0;e<this.target;e++){let n=this.ctx.rng()*Sn,i=8.5+Math.sqrt(this.ctx.rng())*(D.arena.radius-10);this.spawn(e,Math.sin(n)*i,Math.cos(n)*i);let{mage:s}=this.ctx;Math.hypot(this.x[e]-s.x,this.z[e]-s.z)<5&&this.place(e,-this.x[e],-this.z[e])}}setCount(t){this.target=Math.min(t,xs);for(let e=this.target;e<xs;e++)this.mode[e]=ys,this.ctx.director?.release(e)}spawn(t,e,n){let{rng:i}=this.ctx;this.place(t,e,n),this.yaw[t]=Math.atan2(-e,-n),this.seed[t]=i(),this.weapon[t]=i()<.35?1:0,this.walkPhase[t]=i()*Sn,this.vx[t]=this.vy[t]=this.vz[t]=this.tumble[t]=this.spin[t]=this.calledT[t]=0,this.thrown[t]=0,this.set(t,$n)}place(t,e,n){this.x[t]=this.ox[t]=e,this.z[t]=this.oz[t]=n,this.y[t]=this.oy[t]=this.ctx.ground(e,n)}set(t,e){this.mode[t]=e,this.t[t]=0}standing(t){return this.mode[t]!==ys&&this.mode[t]<_s}get alive(){let t=0;for(let e=0;e<this.target;e++)this.standing(e)&&t++;return t}body(t){return{kind:"soldier",index:t,x:this.x[t],y:this.y[t],z:this.z[t],yaw:this.yaw[t],radius:D.crowd.radius,height:1.8,hittable:!0,receive:e=>this.receive(t,e),parried:()=>this.parried(t)}}eachNear(t,e,n,i){for(let s=0;s<this.target;s++)this.standing(s)&&(this.x[s]-t)**2+(this.z[s]-e)**2<=n*n&&i(this.body(s))}nextAttacker(t){let{mage:e,camera:n,rng:i}=this.ctx,s=-1,o=14;for(let a=0;a<this.target;a++){if(this.mode[a]!==$n||t.has(a))continue;let c=this.x[a]-e.x,l=this.z[a]-e.z,u=Math.hypot(c,l)+i()*2.5;c*Math.sin(n.yaw)+l*Math.cos(n.yaw)<0&&(u+=D.crowd.unseen),this.calledT[a]>0&&(u-=10),u<o&&(o=u,s=a)}return s}sendIn(t){this.set(t,Zd)}get waiting(){let t=0;for(let e=0;e<this.target;e++)this.mode[e]===$n&&t++;return t}get called(){let t=0;for(let e=0;e<this.target;e++)this.calledT[e]>0&&this.standing(e)&&t++;return t}rally(t){let{mage:e}=this.ctx,n=[];for(let s=0;s<this.target;s++)this.mode[s]===$n&&n.push([Math.hypot(this.x[s]-e.x,this.z[s]-e.z),s]);n.sort((s,o)=>s[0]-o[0]);let i=n.slice(0,t);for(let[,s]of i)this.calledT[s]=D.crowd.calledFor;return i.length}remember(){this.ox.set(this.x),this.oy.set(this.y),this.oz.set(this.z)}update(t){let{mage:e,director:n}=this.ctx;this.wanted=n.duel?D.crowd.duelRing:D.crowd.ring,this.reinforce(t),this.taunt(t),this.countSectors();for(let i=0;i<this.target;i++){let s=this.mode[i];if(s!==ys)if(this.t[i]+=t,this.speed[i]=0,this.calledT[i]=Math.max(0,this.calledT[i]-t),s===_s)this.fly(i,t);else if(s===ao)this.hang(i,t);else if(s===Qa)this.t[i]>D.crowd.lieFor&&(this.y[i]-=t*.4),this.t[i]>D.crowd.lieFor+1.5&&this.set(i,ys);else if(s===$n)this.wander(i,t);else if(s===Zd)this.goIn(i,t);else if(s===Ja){let o=Math.exp(-this.t[i]*6);this.x[i]+=this.vx[i]*o*t,this.z[i]+=this.vz[i]*o*t,this.t[i]>.7&&this.set(i,$n)}else this.swing(i,t)}this.separate(e)}sectorOf(t){let{mage:e}=this.ctx,n=Math.atan2(this.x[t]-e.x,this.z[t]-e.z)/Sn+1;return Math.floor(n*bi)%bi}countSectors(){this.sectors.fill(0);let t=0;for(let e=0;e<this.target;e++)this.mode[e]===$n&&(this.sectors[this.sectorOf(e)]++,t++);for(let e=0;e<bi;e++){let n=0;for(let i=1;i<bi/2-1;i++)n+=this.sectors[(e+i)%bi]-this.sectors[(e-i+bi)%bi];this.drift[e]=t?dt(n/t*D.crowd.spread,-1,1):0}}wander(t,e){let{mage:n,loop:i,elites:s,director:o}=this.ctx,{crowd:a}=D,c=n.x-this.x[t],l=n.z-this.z[t],u=Math.hypot(c,l)||1,f=this.calledT[t]>0,d=this.seed[t],[h,g]=this.wanted;f?[h,g]=a.calledRing:o.duel&&d*37%1<a.strays&&([h,g]=a.strayRing);let v=h+(g-h)*Math.sqrt(d),m=u-v,p=dt(m*.8,-1,1),x=this.drift[this.sectorOf(t)],_=Math.sin(i.time*.35+d*40)*.45*(1-Math.abs(x))+x,y=m>3||f||Math.abs(x)>.6?a.run:a.walk,A=c/u,S=l/u,T=0,R=0;(Math.abs(m)>=.5||Math.abs(_)>=.25)&&(T=(A*p+S*_)*y,R=(S*p-A*_)*y);for(let P of s){let L=this.x[t]-P.x,z=this.z[t]-P.z,G=Math.hypot(L,z)||1;!P.alive||G>a.eliteRoom||(T+=L/G*a.walk,R+=z/G*a.walk)}let w=Math.hypot(this.x[t],this.z[t]),M=(T*this.x[t]+R*this.z[t])/(w||1);w>D.arena.radius-a.radius&&M>0&&(T-=this.x[t]/w*M,R-=this.z[t]/w*M),(T||R)&&this.walkBy(t,T,R,e),this.face(t,Math.atan2(c,l),e)}taunt(t){let{rng:e,events:n,mage:i}=this.ctx;if(this.tauntT-=t,this.tauntT>0||!i.alive)return;let[s,o]=D.crowd.tauntEvery;this.tauntT=s+(o-s)*e();let a=Math.floor(e()*this.target);a<this.target&&this.mode[a]===$n&&n.emit("taunt",{actor:this.body(a)})}goIn(t,e){let{mage:n,director:i}=this.ctx,s=n.x-this.x[t],o=n.z-this.z[t],a=Math.hypot(s,o)||1;if(this.face(t,Math.atan2(s,o),e),!n.alive||this.t[t]>D.crowd.giveUp)return i.release(t),this.set(t,$n);if(a>D.crowd.attackFrom)return this.walkBy(t,s/a*D.crowd.run,o/a*D.crowd.run,e);this.set(t,$a),this.told[t]=0,this.done[t].clear();let c=D.moves.soldierSlash;this.ctx.events.emit("telegraph",{actor:this.body(t),move:c,tell:c.tell,time:c.windup,shape:c.shape})}swing(t,e){let{mage:n,events:i,hits:s,director:o}=this.ctx,a=D.moves.soldierSlash;this.told[t]+=e;let c=this.t[t];this.mode[t]===$a&&(a.windup-c>D.crowd.aimLock&&this.face(t,Math.atan2(n.x-this.x[t],n.z-this.z[t]),e),c>=a.windup-1e-6&&(this.set(t,ja),i.emit("swing",{actor:this.body(t),move:a}))),this.mode[t]===ja?(s.strike(this.body(t),a,this.done[t],this.told[t]),this.mode[t]===ja&&this.t[t]>=a.active-1e-6&&this.set(t,Bh)):this.mode[t]===Bh&&c>=a.recovery&&(o.release(t),this.calledT[t]=0,this.set(t,$n))}walkBy(t,e,n,i){this.x[t]+=e*i,this.z[t]+=n*i,this.speed[t]=Math.hypot(e,n),this.walkPhase[t]+=this.speed[t]*i*2.5}face(t,e,n){this.yaw[t]+=de(this.yaw[t],e)*Math.min(1,D.crowd.turn*n)}drag(t,e,n,i){let s=0;for(let o=0;o<this.target;o++){let a=this.mode[o]===ao;if(!this.standing(o)&&!a)continue;let c=t-this.x[o],l=e-this.z[o],u=Math.hypot(c,l)||.01;if(u>n)continue;s++,a||(this.ctx.director.release(o),this.calledT[o]=0,this.spin[o]=(2+this.seed[o]*5)*(this.seed[o]<.5?-1:1),this.vx[o]=this.vy[o]=this.vz[o]=0,this.set(o,ao)),this.t[o]=0;let f=.8+this.seed[o]*2,d=(u-f)*5,h=7+5*this.seed[o],g=1-Math.exp(-7*i);this.vx[o]+=(c/u*d+l/u*h-this.vx[o])*g,this.vz[o]+=(l/u*d-c/u*h-this.vz[o])*g;let v=.7+2.6*(this.seed[o]*7.3%1)*Math.min(1,3/u);this.vy[o]+=((v-this.y[o])*4-this.vy[o])*g}return s}hang(t,e){this.x[t]+=this.vx[t]*e,this.y[t]=Math.max(0,this.y[t]+this.vy[t]*e),this.z[t]+=this.vz[t]*e,this.tumble[t]+=this.spin[t]*e,this.walkPhase[t]+=e*7,this.t[t]>.12&&this.set(t,Ja)}fly(t,e){this.vy[t]-=D.crowd.gravity*e,this.x[t]+=this.vx[t]*e,this.y[t]+=this.vy[t]*e,this.z[t]+=this.vz[t]*e,this.tumble[t]+=this.spin[t]*e,this.walkPhase[t]+=e*7,this.thrown[t]&&this.hitElite(t);let n=this.ctx.ground(this.x[t],this.z[t]);if(!(this.y[t]>n||this.vy[t]>0)){if(this.y[t]=n,this.vy[t]<-9){this.vy[t]*=-.25,this.vx[t]*=.5,this.vz[t]*=.5;return}this.tumble[t]=Math.sin(this.tumble[t])>=0?1.52:-1.52,this.set(t,Qa)}}hitElite(t){let e=Math.hypot(this.vx[t],this.vz[t]);if(!(e<D.crowd.bumpSpeed))for(let n of this.ctx.elites){let i=n.x-this.x[t],s=n.z-this.z[t],o=Math.hypot(i,s)||1,a=this.vx[t]*i+this.vz[t]*s>0;if(!(!n.alive||!a||o>n.radius+D.crowd.radius||this.y[t]>n.y+n.height)){this.thrown[t]=0,n.bump({x:this.x[t],y:this.y[t]+.9,z:this.z[t],dirX:this.vx[t]/e,dirZ:this.vz[t]/e}),this.vx[t]*=-.3,this.vz[t]*=-.3;return}}}separate(t){let e=D.crowd.radius*2,n=[t,...this.ctx.elites].filter(i=>i.alive);for(let i=0;i<this.target;i++)if(this.standing(i)){for(let s=i+1;s<this.target;s++){if(!this.standing(s))continue;let o=this.x[s]-this.x[i],a=this.z[s]-this.z[i],c=o*o+a*a;if(c>=e*e||c===0)continue;let l=Math.sqrt(c),u=(e-l)/l*.25;this.x[i]-=o*u,this.z[i]-=a*u,this.x[s]+=o*u,this.z[s]+=a*u}for(let s of n){let o=this.x[i]-s.x,a=this.z[i]-s.z,c=s.radius+D.crowd.radius,l=Math.hypot(o,a);l>=c||l===0||(this.x[i]=s.x+o/l*c,this.z[i]=s.z+a/l*c)}this.y[i]=this.ctx.ground(this.x[i],this.z[i])}}reinforce(t){if(this.reinforceT-=t,!(this.reinforceT>0)){this.reinforceT=D.crowd.reinforceEvery;for(let e=0;e<this.target;e++){if(this.mode[e]!==ys)continue;let n=this.unseenPlace();n&&this.spawn(e,...n);return}}}unseenPlace(){let{camera:t,mage:e,rng:n}=this.ctx;for(let i=0;i<6;i++){let s=t.yaw+Math.PI+(n()-.5)*2.4,o=Math.sin(s)*D.arena.spawnRadius,a=Math.cos(s)*D.arena.spawnRadius;if((o-e.x)*Math.sin(t.yaw)+(a-e.z)*Math.cos(t.yaw)<0)return[o,a]}return null}receiveShape(t,e,n,i,s){let o=0;for(let a=0;a<this.target;a++){let c=this.mode[a]===ao||this.mode[a]===_s&&this.y[a]<3;!this.standing(a)&&!c||n.has(a)||t.kind==="soldier"&&t.index===a||pr(e.shape,s.x,s.z,s.yaw,this.x[a],this.z[a],D.crowd.radius)&&(n.add(a),o++,this.receive(a,this.ctx.hits.describe(t,this.body(a),e,i,s)))}return o}receive(t,e){let{events:n,mage:i,rng:s,director:o}=this.ctx,a=this.mode[t]===_s,c=e.source===i;o.release(t);let l=.75+s()*.5;this.vx[t]=e.dirX*e.move.push*l+(s()-.5)*2,this.vz[t]=e.dirZ*e.move.push*l+(s()-.5)*2,this.vy[t]=e.move.lift*(.75+s()*.5),this.spin[t]=(3+s()*6)*(s()<.5?-1:1),this.yaw[t]=Math.atan2(-e.dirX,-e.dirZ)+(s()-.5),this.set(t,_s),this.calledT[t]=0,this.thrown[t]=c?1:0,c&&!a&&(this.killed++,i.gainStorm(D.mage.storm.perHit)),n.emit("hit",{...e,soldier:!0,killed:!a}),a||n.emit("kill",{actor:e.target,source:e.source})}parried(t){let{mage:e}=this.ctx;this.ctx.director.release(t);let n=Math.hypot(this.x[t]-e.x,this.z[t]-e.z)||1;this.vx[t]=(this.x[t]-e.x)/n*9,this.vz[t]=(this.z[t]-e.z)/n*9,this.set(t,Ja)}draw(t,e){let{c:n}=this.army;n.begin(this.ctx.engine.camera);for(let i=0;i<this.target;i++){let s=this.mode[i];if(s===ys)continue;let o=this.pose(i,s,e);n.add(Xt(this.ox[i],this.x[i],t),Xt(this.oy[i],this.y[i],t)+(s===Qa?.04:0),Xt(this.oz[i],this.z[i],t),this.yaw[i],o.phase,o.state,s>=_s?this.tumble[i]:0,this.seed[i],this.weapon[i],.25,0,.98+.14*this.seed[i])}n.end()}pose(t,e,n){if(e===_s||e===ao)return{state:ot.FLY,phase:this.walkPhase[t]};if(e===Qa)return{state:ot.DEAD,phase:0};if(e===Ja)return{state:ot.STAG,phase:0};if(e>=$a&&e<=Bh){let i=D.moves.soldierSlash,s=this.t[t],o=.62+.38*dt(s/i.recovery);return e===$a&&(o=.45*dt(s/(i.windup*.8))),e===ja&&(o=.45+.17*dt(s/i.active)),{state:ot.FIGHT,phase:o*.999/.159}}return this.speed[t]>2.5?{state:ot.RUN,phase:this.walkPhase[t]}:this.speed[t]>.15?{state:ot.MARCH,phase:this.walkPhase[t]}:(this.walkPhase[t]+=n*2.6,{state:ot.IDLE,phase:this.walkPhase[t]})}};var ec=class{constructor(t){this.ctx=t,this.turns=new Set,this.wait=D.director.firstWait;let e=t.events.on("hit",n=>{if(t.director!==this)return e();n.target===t.mage&&(this.wait=Math.max(this.wait,D.director.mercy))})}get busy(){return this.ctx.elites.some(t=>t.state==="move"&&t.phase==="windup")}get duel(){let{mage:t,elites:e}=this.ctx;return e.some(n=>n.alive&&(t.locked===n||t.distanceTo(n)<D.director.duelDistance))}get rally(){return this.ctx.crowd.called>0}get limit(){let{attackers:t,duelAttackers:e,rallyAttackers:n}=D.director;return this.rally?n:this.duel?e:t}release(t){this.turns.delete(t)}update(t){let{mage:e,crowd:n,rng:i}=this.ctx;if(this.wait-=t,this.wait>0||!e.alive||this.turns.size>=this.limit||this.busy)return;let[s,o]=this.rally?D.director.rallyGap:this.duel?D.director.duelGap:D.director.gap;this.wait=s+(o-s)*i();let a=n.nextAttacker(this.turns);a<0||(this.turns.add(a),n.sendIn(a))}};var Hh={fadeTo:{value:new I},fadeWidth:{value:.9}},$d=new WeakSet,E1=`uniform vec3 fadeTo;uniform float fadeWidth;
`,A1=`{
  vec3 fp = cameraPosition + transpose(mat3(viewMatrix)) * (-vViewPosition);
  vec3 line = fadeTo - cameraPosition;
  float along = dot(fp - cameraPosition, line) / dot(line, line);
  float off = length(fp - cameraPosition - line * clamp(along, 0., 1.));
  float solid = max(smoothstep(fadeWidth * .55, fadeWidth, off), smoothstep(.84, .92, along));
  solid = min(solid, smoothstep(.7, 1.8, length(vViewPosition)));
  float grain = fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(.06711056, .00583715))));
  if (solid < .98 && grain > .12 + .88 * solid) discard;
}
`;function Vh(r){r.traverse(t=>{for(let e of[t.material].flat()){if(!e?.isMeshStandardMaterial||$d.has(e))continue;$d.add(e);let n=e.onBeforeCompile,i=e.customProgramCacheKey();e.onBeforeCompile=function(o,a){n.call(this,o,a),Object.assign(o.uniforms,Hh),o.fragmentShader=E1+o.fragmentShader.replace("#include <map_fragment>",`${A1}#include <map_fragment>`)},e.customProgramCacheKey=()=>`${i}+fade`,e.needsUpdate=!0}})}function jd(r,t,e,n){Hh.fadeTo.value.set(r,t,e),Hh.fadeWidth.value=n}var vr=matchMedia("(prefers-reduced-motion: reduce)").matches?.3:1,nc=class{constructor(t){this.ctx=t,this.focus=new I,this.point=new I,this.push=new I,this.home=new I,this.quiet=new be,this.reset(Math.PI)}reset(t){this.yaw=t,this.pitch=D.camera.pitch,this.shake=0,this.zoom=0,this.back=0,this.lift=0,this.leanX=this.leanZ=0,this.push.set(0,0,0),this.wide={back:0,lift:0,fov:0,turn:0,time:0},this.now={back:0,lift:0,fov:0,turn:0},this.wideFov=0,this.roll=0,this.shot=null,this.fresh=!0}kick(t,e=0,n=0){let i=t*D.camera.shake*vr;this.shake=Math.min(1,this.shake+i*(e||n?.6:1)),this.push.x+=e*i*D.feel.push,this.push.z+=n*i*D.feel.push,this.push.clampLength(0,.7)}zoomIn(){this.zoom=D.feel.zoom*vr}punch(t){let e=t*D.camera.punch*vr;Math.abs(e)>Math.abs(this.wideFov)&&(this.wideFov=e),this.roll+=(Math.random()<.5?-1:1)*Math.abs(e)*.0022}scene({back:t=0,lift:e=0,fov:n=0,turn:i=0,time:s=1}){this.wide={back:t,lift:e,fov:n,turn:i,time:s}}opening(t,e){this.shot={target:t,t:0,time:e}}blendShot(t,e){let{shot:n}=this;n.t+=e;let{hold:i}=D.camera,s=dt((n.t-i)/(n.time-i)),o=s*s*s*(s*(6*s-15)+10),{target:a}=n,c=a.yaw+.62-.12*dt(n.t/i),l=4.3-.5*dt(n.t/i);this.point.set(a.x+Math.sin(c)*l,.75+.2*n.t,a.z+Math.cos(c)*l);let u=this.quiet.copy(t.quaternion),f=this.home.copy(t.position);t.position.copy(this.point),t.lookAt(a.x,1.75,a.z);let d=Math.sin(Math.PI*o)*4.5;t.position.lerp(f,o),t.position.x+=d,t.position.y+=d*.12,t.quaternion.slerp(u,o),t.updateMatrixWorld(),n.t>=n.time&&(this.shot=null)}step(){let{mage:t}=this.ctx;t.locked&&t.distanceTo(t.locked)>D.camera.lockRange*1.25&&t.lockOn(null)}update(t,e){let{input:n,mage:i,engine:s}=this.ctx,o=D.camera,a=n.takeLook();this.yaw+=a.x,this.pitch=dt(this.pitch+a.y,o.minPitch,o.maxPitch);let c=Xt(i.old.x,i.x,t),l=Xt(i.old.y,i.y,t)+o.height,u=Xt(i.old.z,i.z,t),f=innerWidth>innerHeight?o.side:0,d=0,h=0,g=0,v=0;if(i.locked){let L=i.locked,z=Xt(L.old.x,L.x,t)-c,G=Xt(L.old.z,L.z,t)-u,Y=Math.hypot(z,G)||1,q=Math.min(3,Y*o.lockLean)/Y;g=z*q,v=G*q,d=dt((Y-3)*o.lockBack,0,Math.max(0,o.lockFar-o.distance));let Q=dt((5-Y)/3);h=Q*o.lockLift;let W=de(this.yaw,Math.atan2(z,G)+o.lockSide+Q*o.lockNear),st=Math.sign(W)*Math.max(0,Math.abs(W)-o.lockLoose);this.yaw+=st*(1-Math.exp(-o.lockTurn*e))}let m=this.fresh?1:1-Math.exp(-o.follow*e);this.fresh=!1,this.back=le(this.back,d,4,e),this.lift=le(this.lift,h,4,e);let{wide:p,now:x}=this;p.time-=e,i.state==="spell"&&(p.time=Math.max(p.time,.1));for(let L of["back","lift","fov","turn"])x[L]=le(x[L],p.time>0?p[L]*(L==="back"?1:vr):0,p.time>0?o.sceneIn:o.sceneOut,e);let _=dt(this.pitch-this.lift+x.lift,o.minPitch,o.maxPitch),y=this.yaw+x.turn;this.leanX=le(this.leanX,g,5,e),this.leanZ=le(this.leanZ,v,5,e),this.focus.x+=(c-this.focus.x)*m,this.focus.y+=(l-this.focus.y)*m,this.focus.z+=(u-this.focus.z)*m;let A=s.camera,S=(o.distance+this.back)*(1-this.zoom)+x.back,T=Math.cos(_)*S,R=this.focus.x+this.leanX+this.push.x,w=this.focus.z+this.leanZ+this.push.z;A.position.set(R-Math.sin(y)*T-Math.cos(y)*f,this.focus.y-Math.sin(_)*S,w-Math.cos(y)*T+Math.sin(y)*f),A.position.y=Math.max(A.position.y,this.ctx.ground(A.position.x,A.position.z)+.35),A.lookAt(R-Math.cos(y)*f,this.focus.y,w+Math.sin(y)*f),this.wideFov=le(this.wideFov,0,7,e),this.roll=le(this.roll,0,8,e);let M=dt((Math.hypot(i.vx,i.vz)-D.mage.strafe)/(D.mage.run-D.mage.strafe))*(i.state==="free"?1:0);this.fast=le(this.fast||0,M,4,e);let P=o.fov+this.wideFov+x.fov+this.fast*o.runFov*vr;if(Math.abs(A.fov-P)>.01&&(A.fov=P,A.updateProjectionMatrix()),A.rotateZ(this.roll),i.finishing?this.zoom=le(this.zoom,o.finishZoom*vr,8,e):this.zoom=le(this.zoom,0,6,e),this.push.multiplyScalar(Math.exp(-11*e)),this.shake=le(this.shake,0,7,e),this.shake>.002){let L=performance.now()*.001,z=this.shake*.3;A.position.x+=Math.sin(L*61)*z,A.position.y+=Math.sin(L*73+1)*z,A.rotateZ(Math.sin(L*57+2)*z*.08)}A.updateMatrixWorld(),this.shot&&this.blendShot(A,e),jd(c,l-o.height+1.1,u,o.fade)}pickTarget(t){let{elites:e,mage:n,engine:i}=this.ctx,s=null,o=1/0;for(let a of e){if(!a.alive||n.distanceTo(a)>D.camera.lockRange)continue;let c=Math.abs(de(this.yaw,n.yawTo(a)));if(t){if(this.point.set(a.x,a.y+a.height*.55,a.z).project(i.camera),this.point.z>1)continue;let l=(this.point.x*.5+.5)*innerWidth,u=(.5-this.point.y*.5)*innerHeight;if(c=Math.hypot(l-t.x,u-t.y),c>Math.max(70,innerHeight*.16))continue}c<o&&(o=c,s=a)}return s}};var ic=260,xr=(r,t)=>r+(t-r)*Math.random(),R1=`attribute vec3 along;
attribute vec3 side; // which edge, half width, how far along the bolt
uniform float wide;
varying float vS, vK;
void main() {
  vec3 see = normalize(cameraPosition - position);
  vec3 across = normalize(cross(along, see) + vec3(1e-5));
  float far = length(cameraPosition - position);
  float w = clamp(side.y * wide, far * .0016, far * .03); // thin ones stay visible, near ones do not fill the picture
  vS = side.x;
  vK = side.z;
  vec4 p = projectionMatrix * viewMatrix * vec4(position + across * side.x * w, 1.);
  p.z -= .0008 * p.w;
  gl_Position = p;
}`,C1=`varying float vS, vK;
uniform float k, from, to, core;
uniform vec3 colour;
void main() {
  float a = abs(vS);
  float white = smoothstep(.26, .08, a), glow = exp(-a * a * 6.) - .0025;
  float shown = smoothstep(from - .02, from + .02, vK) * smoothstep(to + .02, to - .02, vK);
  gl_FragColor = vec4((mix(colour, vec3(1.), .7) * white * core + colour * glow) * k * shown, 1.);
}`,sc=class{constructor(t,e=40){this.list=Array.from({length:e},()=>this.make(t)),this.a=new I}make(t){let e=new oe,n=(a,c)=>e.setAttribute(a,new zt(new Float32Array(ic*4*c),c).setUsage(gn));n("position",3),n("along",3),n("side",3);let i=new Uint16Array(ic*6);for(let a=0;a<ic;a++)i.set([a*4,a*4+1,a*4+2,a*4+2,a*4+1,a*4+3],a*6);e.setIndex(new zt(i,1));let s={k:{value:0},wide:{value:1},from:{value:-1},to:{value:2},core:{value:9},colour:{value:new I}},o=new It(e,new Ot({uniforms:s,vertexShader:R1,fragmentShader:C1,transparent:!0,depthWrite:!1,blending:Ee,side:ie}));return o.frustumCulled=!1,o.visible=!1,o.renderOrder=30,t.add(o),{mesh:o,uniforms:s,t:1,life:1,n:0}}strike(t,e,{width:n=.12,life:i=.3,jag:s=.1,branches:o=0,colour:a=[.9,2,5.2],curve:c=null,taper:l=!1,core:u=9,wide:f=null,run:d=0}={}){let h=this.list[0];for(let p of this.list)p.t/p.life>h.t/h.life&&(h=p);h.n=0;let g=this.path(h,[t.x,t.y,t.z],[e.x,e.y,e.z],s?5:1,s,l?n*.15:n,l?n*.15:n*.8,0,1,l?n:0),v=Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z);for(let p=0;p<o;p++){let x=Math.floor(g.length*xr(.1,.85)),_=g[x],y=v*xr(.1,.3),A=[0,1,2].map(T=>_[T]+([e.x-t.x,e.y-t.y,e.z-t.z][T]/v*xr(.2,1)+xr(-.9,.9))*y),S=x/g.length;this.path(h,_,A,3,.2,n*.45,n*.05,S,Math.min(1,S+.3))}let m=h.mesh.geometry;m.setDrawRange(0,h.n*6);for(let p of["position","along","side"]){let x=m.attributes[p];x.clearUpdateRanges(),x.addUpdateRange(0,h.n*12),x.needsUpdate=!0}return Object.assign(h,{t:0,life:i,curve:c,wide:f,run:d}),h.uniforms.colour.value.set(...a),h.uniforms.core.value=u,h.uniforms.from.value=-1,h.uniforms.to.value=d?0:2,h.uniforms.wide.value=f?f(0):1,h.uniforms.k.value=c?c(0):1,h.mesh.visible=!0,h}path(t,e,n,i,s,o,a,c,l,u=0){let f=[e,n],d=Math.hypot(n[0]-e[0],n[1]-e[1],n[2]-e[2])*s;if(!s)f=Array.from({length:13},(x,_)=>e.map((y,A)=>y+(n[A]-y)*_/12));else for(let x=0;x<i;x++){let _=[f[0]];for(let y=1;y<f.length;y++){let A=xr(.4,.6);_.push(f[y-1].map((S,T)=>S+(f[y][T]-S)*A+xr(-d,d)),f[y])}f=_,d*=.52}let{position:h,along:g,side:v}=t.mesh.geometry.attributes,m=f.length-1,p=x=>u?o+(u-o)*Math.sin(Math.PI*x)**.7:o+(a-o)*x;for(let x=0;x<m&&t.n<ic;x++){let[_,y]=[f[x],f[x+1]],A=f[x-1]||_,S=f[x+2]||y,T=y.map((G,Y)=>G-A[Y]),R=S.map((G,Y)=>G-_[Y]),w=t.n*12;h.array.set([..._,..._,...y,...y],w),g.array.set([...T,...T,...R,...R],w);let[M,P]=[x/m,(x+1)/m],[L,z]=[c+(l-c)*M,c+(l-c)*P];v.array.set([-1,p(M),L,1,p(M),L,-1,p(P),z,1,p(P),z],w),t.n++}return f}update(t){for(let e of this.list){if(!e.mesh.visible)continue;e.t+=t;let n=e.t/e.life;if(n>=1){e.mesh.visible=!1;continue}let{k:i,wide:s,to:o}=e.uniforms;i.value=e.curve?e.curve(n):(1-n)**1.6*(.7+.5*Math.abs(Math.sin(e.t*70))),e.wide&&(s.value=e.wide(n)),e.run&&(o.value=Math.min(2,e.t/e.run))}}clear(){for(let t of this.list)t.t=t.life,t.mesh.visible=!1}};var I1=56,P1=`varying vec2 q;
uniform float angle, reach, thick;
void main() {
  q = uv;
  float a = (uv.x - .5) * angle;
  float belly = pow(max(sin(3.14159 * clamp(uv.x, .0, 1.)), 0.), .55);
  float r = reach * mix(1. - thick * belly, 1., uv.y);
  vec4 p = projectionMatrix * modelViewMatrix * vec4(sin(a) * r, 0., cos(a) * r, 1.);
  p.z -= .002 * p.w;
  gl_Position = p;
}`,L1=`varying vec2 q;
uniform float t, seed, k;
uniform vec3 colour;
uniform sampler2D tNoise2;
void main() {
  float across = clamp(q.y, 0., 1.); // at the rim of a triangle it can leave this range, and pow() of less than nothing is not a number
  float head = 1. - pow(1. - clamp(t / .38, 0., 1.), 2.2);
  float behind = head * 1.08 - q.x;
  if (behind < 0.) discard;
  float n = texture2D(tNoise2, vec2(q.x * .55 + seed - t * .25, across * .38 + seed)).g;
  float n2 = texture2D(tNoise2, vec2(q.x * .18 + seed, across * 1.1)).r;
  float gone = smoothstep(.25, 1., t);
  float body = smoothstep(gone * 1.1 - .15, gone * 1.1 + .25, n * .75 + n2 * .35 + (across - .5) * .35);
  float edge = smoothstep(.72, .93, across) * smoothstep(1.005, .965, across);
  float inner = pow(across, 2.6) * smoothstep(1., .94, across);
  float lead = exp(-behind * 7.);
  float fade = smoothstep(0., .1, q.x) * smoothstep(1., .93, q.x) * (.3 + .7 * exp(-behind * 1.6));
  float light = (1. - t) * (1. - t);
  vec3 c = colour * inner * (.35 + 1.1 * n) * 1.2 + mix(colour, vec3(2.6, 2.8, 3.2), .3) * edge * (.9 + 1.6 * lead);
  gl_FragColor = vec4(c * body * fade * light * k, 1.);
}`,rc=class{constructor(t,e=14){let n=new He(1,1,I1,4);this.list=Array.from({length:e},()=>{let i={t:{value:1},seed:{value:0},k:{value:1},angle:{value:1},reach:{value:1},thick:{value:.4},colour:{value:new I},tNoise2:Tt.tNoise2},s=new It(n,new Ot({uniforms:i,vertexShader:P1,fragmentShader:L1,transparent:!0,depthWrite:!1,blending:Ee,side:ie}));return s.rotation.order="YXZ",s.frustumCulled=!1,s.visible=!1,s.renderOrder=21,t.add(s),{mesh:s,uniforms:i,t:1,life:1}})}cut({x:t,y:e,z:n},i,{reach:s=3,angle:o=2.4,thick:a=.42,roll:c=0,pitch:l=0,from:u=1,colour:f=[.7,1.7,4.6],life:d=.3,k:h=1}={}){let g=this.list[0];for(let m of this.list)m.t/m.life>g.t/g.life&&(g=m);g.t=0,g.life=d;let v=g.uniforms;v.reach.value=s,v.angle.value=o,v.thick.value=a,v.seed.value=Math.random(),v.colour.value.set(...f),v.k.value=h,v.t.value=0,g.mesh.position.set(t,e,n),g.mesh.rotation.set(-l,i,c),g.mesh.scale.set(u,1,1),g.mesh.visible=!0}update(t){for(let e of this.list)e.mesh.visible&&(e.t+=t,e.uniforms.t.value=e.t/e.life,e.t>=e.life&&(e.mesh.visible=!1))}clear(){for(let t of this.list)t.t=t.life,t.mesh.visible=!1}},co=44,D1="attribute vec2 at;varying vec2 q;void main(){q=at;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",N1=`varying vec2 q;
uniform vec3 colour;
uniform float k;
void main() {
  float age = q.x;
  float a = pow(max(0., 1. - age), 2.) * smoothstep(0., .8, clamp(q.y, 0., 1.));
  float edge = smoothstep(.8, .97, q.y) * smoothstep(1.01, .985, q.y);
  gl_FragColor = vec4((colour * a * .55 + mix(colour, vec3(2.5), .4) * edge * a * 1.5) * k, 1.);
}`,lo=class{constructor(t,e,n=.16){this.time=n,this.points=[];let i=new oe;i.setAttribute("position",new zt(new Float32Array(co*6),3).setUsage(gn)),i.setAttribute("at",new zt(new Float32Array(co*4),2).setUsage(gn));let s=[];for(let o=0;o<co-1;o++)s.push(o*2,o*2+1,o*2+2,o*2+2,o*2+1,o*2+3);i.setIndex(s),this.uniforms={colour:{value:new I(...e)},k:{value:1}},this.mesh=new It(i,new Ot({uniforms:this.uniforms,vertexShader:D1,fragmentShader:N1,transparent:!0,depthWrite:!1,blending:Ee,side:ie})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=20,t.add(this.mesh)}update(t,e,n,i){if(i<=0)return;for(let d of this.points)d.age+=i;for(;this.points.length&&this.points[this.points.length-1].age>this.time;)this.points.pop();n&&this.points.unshift({tip:t.clone(),mid:e.clone(),age:0});let s=this.points.length;if(this.mesh.visible=s>1,s<2)return;let{position:o,at:a}=this.mesh.geometry.attributes,c=0,l=Math.max(1,Math.floor((co-1)/(s-1))),u=(d,h,g,v)=>{let m=A=>this.points[Math.max(0,Math.min(s-1,A))][d].getComponent(v),[p,x,_,y]=[m(h-1),m(h),m(h+1),m(h+2)];return x+.5*g*(_-p+g*(2*p-5*x+4*_-y+g*(3*(x-_)+y-p)))},f=(d,h)=>{let g=(this.points[d].age+((this.points[d+1]||this.points[d]).age-this.points[d].age)*h)/this.time;for(let v=0;v<3;v++)o.array[c*6+v]=u("mid",d,h,v),o.array[c*6+3+v]=u("tip",d,h,v);a.array.set([g,0,g,1],c*4),c++};for(let d=0;d<s-1;d++)for(let h=0;h<l&&c<co-1;h++)f(d,h/l);f(s-1,0),this.mesh.geometry.setDrawRange(0,(c-1)*6),o.needsUpdate=a.needsUpdate=!0}clear(){this.points=[],this.mesh.visible=!1}};var U1=`varying vec2 q;
void main() {
  q = uv * 2. - 1.;
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  p.z -= .0035 * p.w;
  gl_Position = p;
}`,k1={ring:`float r = length(q);
    float n = texture2D(tNoise2, vec2(atan(q.x, q.y) * .8, t * .3 + seed)).g;
    float w = .03 + .2 * (1. - t);
    float a = smoothstep(w, 0., abs(r - t * .93)) * (.5 + n) + smoothstep(t, t * .2, r) * .12;
    o = colour * a * (1. - t) * (1. - t);`,runes:`float r = length(q), a = atan(q.x, q.y);
    float grown = clamp(t * life / grow, 0., 1.);
    float drawn = step(fract(a / 6.2832 + .5), grown * 1.02);
    float w = .012;
    float band = clamp(.36 / size, .05, .2), low = .96 - band;
    w = max(.004, min(w, .022 / size));
    float s = smoothstep(w, 0., abs(r - .96)) + smoothstep(w * .7, 0., abs(r - low)) + smoothstep(w * .7, 0., abs(r - .42));
    float turn = a + uTime * .9 / size;
    float cell = turn / 6.2832 * floor(5.6 / band);
    float id = fract(sin(floor(cell) * 91.7) * 43.7);
    vec2 c = vec2(abs(fract(cell) - .5), (r - .96 + band * .5) / band);
    float sign = step(c.x, .32) * step(abs(c.y), .32) * step(.42, fract(sin(dot(floor(vec2(c.x * 9.4, c.y * 7.8)), vec2(12.9, 78.2)) + id * 40.) * 43758.5));
    s += sign * .9;
    float back = a - uTime * .35;
    float star = min(abs(sin(back * 3.)), abs(sin(back * 3. + 1.5708)));
    s += smoothstep(w * 2.6 / max(r, .1), 0., star) * step(r, low) * step(.42, r) * .5;
    s += (1. - smoothstep(.2, .96, r)) * .05 + smoothstep(.75, 1., r) * step(r, .97) * .12;
    float end = smoothstep(1., .8, t);
    o = colour * s * drawn * end * (.8 + .2 * sin(uTime * 14.));`,cracks:`float r = length(q), a = atan(q.x, q.y);
    float n = texture2D(tNoise2, q * .33 + seed).r - .5, n2 = texture2D(tNoise2, q * .9 + seed * 3.).g - .5;
    float arms = 7. + floor(seed * 5.);
    float line = abs(fract((a + n * 1.7 + n2 * .7) / 6.2832 * arms + seed) - .5) / arms * 6.2832 * r;
    float fine = abs(fract((a - n * 2.6) / 6.2832 * arms * 2. + seed * 7.) - .5) / arms * 3.1416 * r;
    float reach = 1. - smoothstep(.35 + .6 * fract(seed * 13. + floor((a + n) / 6.2832 * arms)), 1., r);
    float c = smoothstep(.045 * (1.1 - r), .0, line) + .6 * smoothstep(.022 * (1. - r), 0., fine) * step(.25, r);
    float heat = pow(1. - t, 2.2);
    o = colour * c * reach * heat * 1.6 + colour * (1. - smoothstep(0., .55, r)) * pow(1. - t, 9.) * .8;`},oc=class{constructor(t){this.scene=t,this.plane=new He(2,2).rotateX(-Math.PI/2),this.pools={ring:[],runes:[],cracks:[]}}add(t,e,n,i,{colour:s=[.9,2,5.2],life:o=.5,grow:a=.35,y:c=.05}={}){let l=this.pools[t],u=l.find(f=>!f.mesh.visible);if(!u&&l.length>=26&&(u=l.reduce((f,d)=>f.t/f.life>d.t/d.life?f:d)),!u){let f={t:{value:0},seed:{value:0},life:{value:1},grow:{value:1},size:{value:1},colour:{value:new I},tNoise2:Tt.tNoise2,uTime:Tt.uTime},d=`varying vec2 q;uniform float t, seed, life, grow, uTime, size;uniform vec3 colour;uniform sampler2D tNoise2;void main() { vec3 o; ${k1[t]} gl_FragColor = vec4(max(o, vec3(0.)), 1.); }`,h=new It(this.plane,new Ot({uniforms:f,vertexShader:U1,fragmentShader:d,transparent:!0,depthWrite:!1,blending:Ee,side:ie}));h.frustumCulled=!1,h.renderOrder=11,this.scene.add(h),u={mesh:h,uniforms:f},l.push(u)}return u.t=0,u.life=o,u.uniforms.life.value=o,u.uniforms.grow.value=a,u.uniforms.size.value=i,u.uniforms.seed.value=Math.random(),u.uniforms.colour.value.set(...s),u.uniforms.t.value=0,u.mesh.position.set(e,c,n),u.mesh.rotation.y=Math.random()*6.28,u.mesh.scale.setScalar(i),u.mesh.visible=!0,u}update(t){for(let e of Object.values(this.pools))for(let n of e){if(!n.mesh.visible)continue;n.t+=t;let i=n.t/n.life;n.uniforms.t.value=e===this.pools.ring?1-(1-i)**2.4:i,i>=1&&(n.mesh.visible=!1)}}clear(){for(let t of Object.values(this.pools))for(let e of t)e.mesh.visible=!1}};var F1=`varying vec2 q;
uniform float speed, dark, seed, wide;
uniform vec3 colour;
float hash(float n) { return fract(sin(n * 127.1) * 43758.5453); }
void main() {
  vec2 p = q * vec2(wide, 1.);
  float r = length(p), a = atan(p.x, p.y) / 6.2832 * 150.;
  float id = floor(a), h = hash(id + seed);
  float line = smoothstep(.5, .1, abs(fract(a) - .5)) * step(.62, h);
  float from = .62 + .5 * hash(id * 1.7 + seed);
  float s = line * smoothstep(from, from + .55, r) * speed;
  float shade = dark * (.42 + .5 * smoothstep(.25, 1.35, r));
  gl_FragColor = vec4(colour * s * .5, shade * (1. - s));
}`,ac=class{constructor(t){this.uniforms={speed:{value:0},dark:{value:0},seed:{value:0},wide:{value:1.7},colour:{value:new I(.75,1.1,1.8)}};let e=new Ot({uniforms:this.uniforms,vertexShader:"varying vec2 q;void main(){q=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:F1,transparent:!0,depthTest:!1,depthWrite:!1,blending:ms,blendSrc:gs,blendDst:pi});this.mesh=new It(new He(2,2),e),this.mesh.frustumCulled=!1,this.mesh.renderOrder=13,t.add(this.mesh),this.clear()}rush(t){this.speed=Math.max(this.speed,t)}dim(t,e){this.darkTo=t,this.darkT=e}update(t,e){this.speed=le(this.speed,0,6,e),this.darkT-=t,this.dark=le(this.dark,this.darkT>0?this.darkTo:0,this.darkT>0?14:9,e),this.tick=(this.tick||0)+e,this.uniforms.speed.value=this.speed,this.uniforms.dark.value=this.dark,this.uniforms.seed.value=Math.floor(this.tick*24)%61,this.uniforms.wide.value=innerWidth/innerHeight,this.mesh.visible=this.speed>.02||this.dark>.01}clear(){this.speed=this.dark=this.darkT=this.darkTo=0}};var z1=3,Jd=4,ho=5,Qd=2,cc=[.9,2.1,5.4],jn=[2.6,1.3,6.2],uo=[.4,2.4,4.6],tp=[.3,.33,.4],Si=[5.2,3,.9],re=(r,t)=>r+(t-r)*Math.random(),lc=class{constructor(t,e){this.ctx=t,this.feel=e,this.at=new I,this.colour=new I,this.ball=this.makeEye(),this.hanging=[],this.waits=[],this.pillar=null,t.events.on("spell",n=>this[n.id](n))}light(t,e,n,i,s,o,a){vn.burst(this.at.set(t,e,n),this.colour.set(...i).multiplyScalar(s),o,a)}later(t,e){this.waits.push({t,fn:e})}sparks(t,e,n,i,s,o,a=3){this.ctx.particles.burst(z1,this.at.set(t,e,n),i,s,.7,.028,.008,o,{up:a,drag:1.1})}chain({points:t}){let{bolts:e,marks:n}=this.feel;for(let i=1;i<t.length;i++){let[s,o]=[t[i-1],t[i]];this.later((i-1)*.028,()=>{e.strike(s,o,{width:.2,life:.34,jag:.12,branches:3,colour:cc}),e.strike(s,o,{width:.1,life:.2,jag:.2,colour:cc}),this.sparks(o.x,o.y,o.z,12,11,[2,3.6,7]),n.add("ring",o.x,o.z,1.5,{colour:cc,life:.3}),this.ctx.particles.emit(ho,o.x,o.y,o.z,0,0,0,.13,.7,.2,1.2,2.4,5.4,.7),i<4&&this.light(o.x,o.y+.6,o.z,cc,1.7,9,.28)})}this.ctx.camera.kick(.3),this.feel.sound("cast","bolt"),this.feel.sound("thunder",t[1],.5)}step({stage:t,x:e,z:n,time:i,from:s,to:o,cut:a,last:c,open:l,cuts:u}){let{bolts:f,marks:d,ghosts:h,screen:g,slashes:v}=this.feel,{mage:m,bodies:p,camera:x,particles:_}=this.ctx;if(t==="draw"){x.scene({back:3.2,lift:-.12,fov:6,time:1.1}),g.dim(.85,1.05),d.add("runes",e,n,1.8,{colour:jn,life:.9,grow:.09});for(let A=0;A<26;A++){let S=re(0,6.28),T=re(1.4,2.6);_.emit(ho,e+Math.sin(S)*T,re(.2,2),n+Math.cos(S)*T,-Math.sin(S)*T*8,0,-Math.cos(S)*T*8,i*1.3,.08,.03,...jn,1)}h.leave(p.get(m).figure,[1.6,1,3.6],.7),this.feel.sound("cast","dash");return}if(t==="cut"){let A=a.y;f.strike({x:s.x,y:1.1,z:s.z},{x:o.x,y:1.1,z:o.z},{width:.26,life:.22,jag:.03,colour:jn,taper:!0});let S=re(-.9,.9),T=re(0,3.14),R=Math.max(1.7,a.size*.95),w=Math.cos(T)*Math.cos(S)*R,M=Math.sin(S)*R,P=Math.sin(T)*Math.cos(S)*R,L=[{x:a.x-w,y:Math.max(.1,A-M),z:a.z-P},{x:a.x+w,y:Math.max(.1,A+M),z:a.z+P}];f.strike(L[0],L[1],{width:.075,life:l+.02,jag:0,colour:jn,taper:!0,core:14,run:.05,curve:()=>.85}),this.hanging.push(L),this.sparks(a.x,A,a.z,8,8,[3,2.4,6]),h.leave(p.get(m).figure,[1.6,1,3.6],.42),this.feel.sound("swing",0),c&&x.kick(.15);return}let y=new Set;u.forEach((A,S)=>{let T=this.hanging[S];T&&(f.strike(T[0],T[1],{width:.36,life:.42,jag:0,colour:jn,taper:!0,core:6,wide:R=>.35+1.1*(1-(1-Math.min(1,R*4))**2)*(1-R*.8),curve:R=>(1-R)**1.4}),f.strike(T[0],T[1],{width:.1,life:.3,jag:.1,branches:4,colour:jn}),!y.has(A.body)&&(y.add(A.body),this.sparks(A.x,A.y,A.z,16,15,[3.6,2.6,7],5),d.add("cracks",A.x,A.z,2.2,{colour:jn,life:2.4}),v.cut({x:A.x,y:A.y,z:A.z},re(0,6.28),{reach:2.1,angle:4.6,roll:re(-.8,.8),colour:jn,life:.36})))}),this.hanging=[],d.add("ring",m.x,m.z,7,{colour:jn,life:.5}),this.light(m.x,2.4,m.z,jn,2.6,22,.45),this.ctx.place.strike(.3,m.x,m.z),x.kick(.75),this.feel.sound("thunder",{x:m.x,y:2,z:m.z},.8),this.feel.sound("boom",{x:m.x,y:1,z:m.z},.6)}makeEye(){let t={uTime:Tt.uTime,k:{value:0},tNoise2:Tt.tNoise2},e=new It(new Bi(1,40,28),new Ot({uniforms:t,transparent:!0,depthWrite:!1,blending:ms,blendSrc:gs,blendDst:pi,vertexShader:"varying vec3 vN,vV,vL;void main(){vL=position;vec4 p=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*normal);vV=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:`varying vec3 vN,vV,vL;uniform float uTime,k;uniform sampler2D tNoise2;
          void main(){float f=1.-max(dot(vN,vV),0.);float a=atan(vL.x,vL.z)/6.2832;float n=texture2D(tNoise2,vec2(a*2.+uTime*1.2+vL.y*.6,vL.y*.5)).g;float arc=smoothstep(.05,.0,abs(n-.55));
          gl_FragColor=vec4((vec3(.35,2.,4.4)*pow(f,2.6)*2.6+vec3(1.2,3.,5.)*arc*(.4+f))*k,(1.-pow(f,3.))*.96*k);}`})),n=new It(new He(2,2).rotateX(-Math.PI/2),new Ot({uniforms:t,transparent:!0,depthWrite:!1,side:ie,blending:Ee,vertexShader:"varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 q;uniform float uTime,k;uniform sampler2D tNoise2;
          void main(){float r=length(q);float a=atan(q.x,q.y)/6.2832;float n=texture2D(tNoise2,vec2(a*2.+uTime*(1.1-r*.4)+r*1.1,r*.8)).g,n2=texture2D(tNoise2,vec2(a*4.+uTime*1.7+r*2.2,r*1.5)).r;
          float b=smoothstep(.16,.3,r)*pow(max(0.,1.-r),1.5);gl_FragColor=vec4(mix(vec3(.15,.9,2.6),vec3(2.4,4.,5.5),pow(max(0.,1.-r),3.))*b*smoothstep(.35,.75,n*.6+n2*.5)*2.6*k,1.);}`}));for(let i of[e,n])i.visible=!1,i.frustumCulled=!1,i.renderOrder=23,this.ctx.engine.scene.add(i);return{ball:e,disc:n,uniforms:t,on:!1,t:0}}eye({stage:t,x:e,z:n,delay:i,time:s,radius:o}){let{marks:a,bolts:c,screen:l}=this.feel,{mage:u,camera:f,bodies:d}=this.ctx,{ball:h}=this;if(t==="throw"){d.get(u).weaponTip(this.at);let g={x:this.at.x,y:this.at.y,z:this.at.z};c.strike(g,{x:e,y:2.1,z:n},{width:.2,life:.25,jag:.05,colour:uo}),a.add("runes",e,n,o,{colour:uo,life:i+s+.1,grow:i}),f.scene({back:2.6,lift:-.13,fov:4,time:i+s+.4}),Object.assign(h,{on:!0,t:-i,time:s,x:e,z:n,arc:0}),this.feel.sound("whoosh",{x:e,y:1,z:n},1.1),this.feel.tone(70,150,i+s,.7,{x:e,y:1,z:n});return}h.on=!1,l.dim(.5,.1),a.add("ring",e,n,o*1.5,{colour:[1,3.4,6],life:.6}),a.add("ring",e,n,o*.8,{colour:[3,5,7],life:.35}),a.add("cracks",e,n,o*.95,{colour:[.2,1.2,2.4],life:3});for(let g=0;g<9;g++){let v=g/9*6.28+re(-.3,.3),m=o*re(.7,1.15);c.strike({x:e,y:1.9,z:n},{x:e+Math.sin(v)*m,y:re(0,1.5),z:n+Math.cos(v)*m},{width:.19,life:re(.25,.45),jag:.16,branches:2,colour:uo})}this.sparks(e,1.8,n,70,24,[2,4.4,7],6),this.ctx.particles.burst(Qd,this.at.set(e,.3,n),26,14,1.6,1,4,tp,{flat:.15,drag:1.8}),this.ctx.particles.emit(ho,e,1.9,n,0,0,0,.16,3.4,1,1,3,5,.8),this.light(e,2.8,n,uo,3,22,.5),this.ctx.place.strike(.4,e,n),this.ctx.loop.pause(.09),f.kick(1),this.feel.sound("boom",{x:e,y:1,z:n},1),this.feel.sound("thunder",{x:e,y:1,z:n},.9)}drawEye(t){let{ball:e,feel:n}=this,{ball:i,disc:s,uniforms:o}=e;if(o.k.value=le(o.k.value,e.on&&e.t>0?1:0,e.on?16:40,t),i.visible=s.visible=o.k.value>.02,!e.on||(e.t+=t,e.t<0))return;let a=Math.min(1,e.t/e.time),c=(.55+.5*a)*(a>.9?1-(a-.9)/.1*.75:1)*(1+.05*Math.sin(Tt.uTime.value*40));if(i.position.set(e.x,2.05,e.z),i.scale.setScalar(c),s.position.copy(i.position),s.rotation.set(.28,0,.16),s.scale.setScalar(c*4.4),e.arc-=t,e.arc<0){e.arc=.055;let l=re(0,6.28),u=re(2,6);n.bolts.strike({x:e.x,y:2.05,z:e.z},{x:e.x+Math.sin(l)*u,y:re(0,2.4),z:e.z+Math.cos(l)*u},{width:.09,life:.16,jag:.17,colour:uo}),vn.burst(this.at.set(e.x,2,e.z),this.colour.set(1.5,6,11),15,.14)}for(let l=0;l<5;l++){let u=re(0,6.28),f=re(3,7),[d,h]=[Math.sin(u),Math.cos(u)];this.ctx.particles.emit(Jd,e.x+d*f,re(.1,2.6),e.z+h*f,-d*f*2.4+h*6,re(0,1.4),-h*f*2.4-d*6,.45,.03,.012,.8,3,5.5,.6)}this.ctx.camera.shake=Math.max(this.ctx.camera.shake,.06+.12*a)}call({stage:t,x:e,z:n,time:i,storm:s,last:o,radius:a}){let{marks:c,bolts:l,screen:u,ghosts:f}=this.feel,{mage:d,camera:h,bodies:g,particles:v,place:m}=this.ctx,p=(x,_,y)=>l.strike({x:x+re(-7,7),y:34,z:_+re(-7,7)},{x,y:0,z:_},y);if(t==="rise"){h.scene({back:6.5,lift:-.2,fov:8,turn:.55,time:i+s+o*.4}),u.dim(.7,i+s+o),c.add("runes",e,n,11,{colour:[2.6,1.7,.7],life:i+s+o,grow:i}),c.add("runes",e,n,3.2,{colour:Si,life:i+s+o,grow:i*.6}),this.pillar={x:e,z:n,t:0,time:i+s+o,arc:0},f.leave(g.get(d).figure,[3.4,2,.7],.8),c.add("ring",e,n,6,{colour:Si,life:.6}),this.feel.sound("thunder",{x:e,y:30,z:n},.7),this.feel.tone(55,220,i+s,.8,{x:e,y:1,z:n});return}if(t==="bolt"){p(e,n,{width:.34,life:.32,jag:.07,branches:5,colour:[1.5,2.2,5.4]}),p(e,n,{width:.14,life:.2,jag:.09,colour:Si}),c.add("ring",e,n,3.4,{colour:[2.6,2.6,4.5],life:.4}),c.add("cracks",e,n,2.1,{colour:Si,life:2.6}),this.sparks(e,.3,n,26,15,[4.5,3.6,4],7),v.emit(ho,e,.6,n,0,0,0,.14,1.5,.4,2,2.4,4.6,.8),this.light(e,2,n,[3,3,5],1.8,12,.22),m.strike(.28,e,n),h.kick(.24),this.feel.sound("thunder",{x:e,y:2,z:n},.55);return}this.pillar=null;for(let x=0;x<6;x++)p(e+re(-.7,.7),n+re(-.7,.7),{width:x?.4:1.1,life:.5+x*.07,jag:.05,branches:7,colour:x%2?Si:[2,2.6,5.8]});for(let x=0;x<12;x++){let _=x/12*6.28+re(-.2,.2),y=a*re(.7,1);l.strike({x:e,y:.4,z:n},{x:e+Math.sin(_)*y,y:.15,z:n+Math.cos(_)*y},{width:.2,life:re(.35,.6),jag:.12,branches:2,colour:x%2?Si:[1.6,2.4,5.6]})}c.add("ring",e,n,a*1.35,{colour:[5,3.6,2],life:.9}),c.add("ring",e,n,a*.8,{colour:[3,3.6,7],life:.55}),c.add("cracks",e,n,8.5,{colour:Si,life:5}),this.sparks(e,.5,n,150,28,[6,4,2.4],9),v.burst(Qd,this.at.set(e,.3,n),44,20,2,1.4,5.5,tp,{flat:.12,drag:1.6}),v.emit(ho,e,1.2,n,0,0,0,.22,5,1.6,4,3.4,4,.8),this.light(e,3.4,n,[5,4,4],4.5,34,.8),m.strike(.9,e,n),h.scene({back:3.5,lift:-.1,fov:12,time:.3}),h.kick(1.5),this.ctx.loop.pause(.16),this.feel.sound("thunder",{x:e,y:2,z:n},1),this.feel.sound("boom",{x:e,y:1,z:n},1.2),this.feel.sound("crash",{x:e,y:1,z:n},.7)}drawPillar(t){let{pillar:e,ctx:n,feel:i}=this;if(!e)return;e.t+=t;let{mage:s,particles:o}=n;for(let a=0;a<7;a++){let c=re(0,6.28),l=re(.6,4.5);o.emit(Jd,e.x+Math.sin(c)*l,.1,e.z+Math.cos(c)*l,-Math.cos(c)*2,re(3,9),Math.sin(c)*2,re(.5,1),.035,.01,...Si,.5)}if(e.arc-=t,e.arc<0){e.arc=.07;let a=re(0,6.28),c=s.y+re(.3,1.8);i.bolts.strike({x:s.x,y:c,z:s.z},{x:s.x+Math.sin(a)*1.7,y:c+re(-1,1.4),z:s.z+Math.cos(a)*1.7},{width:.06,life:.14,jag:.2,colour:Si}),vn.burst(this.at.set(s.x,s.y+1,s.z),this.colour.set(14,9,3),15,.16)}}update(t){for(let n of this.waits)n.t-=t;let e=this.waits.filter(n=>n.t<=0);if(e.length){this.waits=this.waits.filter(n=>n.t>0);for(let n of e)n.fn()}this.drawEye(t),this.drawPillar(t)}clear(){this.waits=[],this.hanging=[],this.pillar=null,this.ball.on=!1,this.ball.uniforms.k.value=0}};var kn={},fo=r=>new I(...r),O1=new be().setFromUnitVectors(new I(0,0,1),new I(0,1,0));async function sp(r){kn.soldier=r,kn.wizard=await ka("assets/mesh/wizard.bin")}var rp={armL:"upperarml",foreL:"lowerarml",armR:"upperarmr",foreR:"lowerarmr"},op={legL:"upperlegl",shinL:"lowerlegl",legR:"upperlegr",shinR:"lowerlegr"},ep={armL:"foreL",armR:"foreR",legL:"shinL",legR:"shinR"},B1={upperarml:"lowerarml",lowerarml:"wristl",upperarmr:"lowerarmr",lowerarmr:"wristr",upperlegl:"lowerlegl",lowerlegl:"footl",upperlegr:"lowerlegr",lowerlegr:"footr"},qh={map:{hips:"hips",spine:"chest",head:"head",...rp,...op},hand:[-.335,.85,.035],handL:[.335,.85,.035],foot:[.11,.03,.05]},Xh={bones:[["chest",11,[0,1,0]],["head",0,[0,1.53,0]],["legL",11,[.11,.95,0]],["shinL",2,[.12,.52,.02]],["legR",11,[-.11,.95,0]],["shinR",4,[-.12,.52,.02]],["armL",0,[.235,1.44,-.01]],["foreL",6,[.295,1.16,-.02]],["armR",0,[-.235,1.44,-.01]],["foreR",8,[-.295,1.16,-.02]],["cape",0,[0,1.46,-.12]],["hips",-1,[0,.98,0]]],map:{hips:"hips",chest:"chest",head:"head",...rp,...op},hand:[-.31,.89,.05],handL:[.31,.89,.05],foot:[.12,.03,.05]},H1=`varying vec4 vI;
varying vec3 vR;
uniform float uCharge, uCast;
float gM, gR;
vec3 gE;
`,Gh=(r,t)=>`{
  reflectedLight.indirectDiffuse *= vI.x;
  float rim = pow(1. - max(dot(normal, normalize(vViewPosition)), 0.), 3.2);
  reflectedLight.directSpecular += ${r} * rim * ${t} * vI.x;
}`;function np(r,t,e,n){let i=new sn({roughness:.8,side:ie});return Mi(i,{key:r,uniforms:t,vPars:"attribute vec4 aInfo;varying vec4 vI;varying vec3 vR;",vBegin:"vI = aInfo; vR = position;",fPars:H1,fMap:e,fRough:"roughnessFactor = gR;",fNormal:"if (dot(normal, vViewPosition) < 0.) normal = -normal;",fEmis:"totalEmissiveRadiance += gE; metalnessFactor = gM;",trans:n})}var V1=`{
  float m = vI.y;
  gM = 0.; gR = .86; gE = vec3(0.);
  float n = texture2D(tNoise2, vec2(vR.x + vR.z, vR.y) * 2.1).g, n1 = texture2D(tNoise2, vR.xy * .5).r;
  float weave = .92 + .08 * sin(vR.y * 520.) * sin((vR.x + vR.z) * 520.);
  float glow = .25 + 1.5 * uCharge * uCharge + 2.5 * uCast;
  vec3 storm = vec3(.35, .95, 2.9);
  vec3 c;
  if (m < .22) {
    c = mix(vec3(.030, .040, .085), vec3(.060, .078, .145), n1) * weave;
    float hem = smoothstep(.10, .12, vR.y) * smoothstep(.2, .18, vR.y);
    float cell = fract(atan(vR.x, vR.z) * 5.);
    float rune = step(.22, cell) * step(cell, .78) * step(.45, fract(sin(floor(atan(vR.x, vR.z) * 5.) * 17.3 + floor(vR.y * 90.) * 3.1) * 43.7));
    gE += storm * hem * rune * glow;
    float trim = smoothstep(.022, .015, abs(vR.y - .225)) + smoothstep(.014, .008, abs(vR.y - .085));
    c = mix(c, vec3(.62, .43, .15), clamp(trim, 0., 1.) * .9);
    gR = mix(gR, .38, clamp(trim, 0., 1.)); gM = clamp(trim, 0., 1.) * .9;
  } else if (m < .27) {
    c = mix(vec3(.040, .052, .11), vec3(.075, .095, .175), n1) * weave;
    if (vI.w > .5) {
      float edge = smoothstep(.03, .0, abs(vR.y - .30)) + smoothstep(.02, .0, abs(vR.y - .36));
      c = mix(c, vec3(.60, .43, .16), clamp(edge, 0., 1.) * .9);
      gM = clamp(edge, 0., 1.) * .8; gR = mix(gR, .4, gM);
      // a storm eye on the back
      vec2 q = vec2(vR.x * 1.25, vR.y - 1.02);
      float s = length(q), a = atan(q.x, q.y);
      float eye = smoothstep(.014, .004, abs(s - .15)) + smoothstep(.012, .003, abs(s - .115 - .02 * sin(a * 6.))) + smoothstep(.045, .02, s);
      eye += smoothstep(.016, .004, abs(q.x)) * smoothstep(.34, .30, abs(q.y)) * step(.17, s);
      gE += storm * clamp(eye, 0., 1.) * glow * .8;
    } else {
      float seam = smoothstep(.012, .004, abs(abs(vR.x) - .06)) * step(0., vR.z) * step(1.05, vR.y);
      c = mix(c, vec3(.60, .43, .16), seam);
    }
  } else if (m < .35) { c = vec3(.46, .32, .12) * (.7 + .5 * n); gR = .45; gM = .5; }
  else if (m < .5) c = vec3(.05, .035, .03);
  else if (m < .65) { c = vec3(.50, .32, .23) * (.8 + .25 * n); gR = .55; }
  else if (m < .75) { float h = texture2D(tNoise2, vec2(vR.x * 16., vR.y * 1.2)).a; c = vec3(.74, .76, .82) * (.5 + .6 * h); gR = .6; }
  else if (m < .85) { c = vec3(.02); gE = mix(vec3(.5, 1.5, 4.6), vec3(3.4, 5., 8.), clamp(uCast + uCharge * .4, 0., 1.)) * (1.4 + uCast * 3.5) * (.85 + .15 * sin(uTime * 5.)); gR = .1; }
  else if (m < .95) { float g = texture2D(tNoise2, vec2(vR.x * 9., vR.z * .9)).g; c = vec3(.10, .07, .05) * (.45 + g); gR = .5; gE += storm * smoothstep(.58, .66, g) * glow * .35; }
  else { c = vec3(.80, .56, .22); gM = 1.; gR = .28; }
  c *= mix(1., .7, uWet * .8); gR = mix(gR, gR * .55, uWet * .7);
  diffuseColor.rgb = c * mix(.4, 1., vI.x);
}`,G1=`{
  float m = vI.y;
  gM = 0.; gR = .8; gE = vec3(0.);
  vec2 q = vec2(vR.y * 1.3 + vR.z * .7, vR.x * 1.6 + vR.z);
  float n = texture2D(tNoise2, q * 1.4).g, n1 = texture2D(tNoise2, q * .5).r, n2 = texture2D(tNoise2, q * 2.7 + .3).r;
  float crack = smoothstep(.035, .0, abs(n1 + n2 * .35 - .68));
  float breath = .75 + .25 * sin(uTime * 2.6 + vR.y * 4.);
  vec3 fire = mix(vec3(2.2, .34, .04), vec3(5., 1.5, .25), crack);
  vec3 c;
  if (m < .1) {
    c = mix(vec3(.055, .052, .058), vec3(.11, .075, .055), smoothstep(.52, .75, n1)) * (.6 + .8 * n);
    gM = .85; gR = .3 + .3 * n;
    float edge = smoothstep(.75, .4, vI.x);
    gE = fire * crack * (.35 + 1.4 * uCharge) * breath * (1. - edge * .6);
  } else if (m < .3) { c = mix(vec3(.16, .018, .014), vec3(.05, .012, .012), n1) * (.6 + .8 * n); gR = .92; gE = fire * smoothstep(.75, .5, vR.y) * smoothstep(.62, .75, n) * .25 * (.4 + uCharge); }
  else if (m < .5) c = vec3(.045, .032, .026) * (.6 + .8 * n);
  else if (m < .7) c = vec3(.01);
  else if (m < .85) { c = vec3(.02); gE = vec3(7., 1.3, .15) * (1. + uCharge) * step(vI.z, .1); }
  else if (m < .95) c = vec3(.07, .045, .03);
  else { c = vec3(.42, .30, .15) * (.6 + .6 * n); gR = .4; gM = .8; }
  gR = mix(gR, gR * .6, uWet * .6);
  gE += vec3(4., .8, .1) * uCast * crack;
  diffuseColor.rgb = c * mix(.35, 1., vI.x);
}`,W1=`{
  float along = vR.z, across = abs(vR.x);
  float n = texture2D(tNoise2, vec2(vR.x * 3., vR.z * .8)).g;
  diffuseColor.rgb = vec3(.07, .065, .07) * (.6 + .8 * n);
  gM = .9; gR = .28 + .25 * n; gE = vec3(0.);
  float core = smoothstep(.022, .006, across) * smoothstep(.2, .4, along) * smoothstep(1.75, 1.5, along);
  float beat = .6 + .4 * sin(uTime * 4. - along * 6.);
  gE = vec3(5.5, 1.05, .1) * core * (.7 + 1.6 * uCharge + 3. * uCast) * beat + vec3(3., .55, .06) * uCast * .4;
}`;function q1(){let{head:r,geo:t}=kn.wizard;if(!kn.cloak){kn.cloak=!0;let{position:e,aInfo:n,skinIndex:i,skinWeight:s}=t.body.attributes,o=r.bones.findIndex(a=>a.name==="robeB");for(let a=0;a<e.count;a++){let c=n.array[a*4+1]/255;if(c<.22||c>.27||n.array[a*4+3]<128)continue;let l=Math.round(255*De(1.3,.75,e.getY(a)));i.array.set([1,o,0,0],a*4),s.array.set([255-l,l,0,0],a*4)}t.staff.translate(...qh.hand.map(a=>-a))}return{bones:r.bones.map(e=>[e.name,e.parent,e.pos]),body:t.body,tip:r.tip[2]-qh.hand[2]}}function X1(){if(kn.captain)return kn.captain;let r=kn.soldier.geo.l0,{aInfo:t,position:e}=r.attributes,n=l=>{let u=[],f=r.index.array;for(let h=0;h<f.length;h+=3)l(t.array[f[h]*4+2])&&u.push(f[h],f[h+1],f[h+2]);let d=new oe;for(let h of Object.keys(r.attributes))d.setAttribute(h,r.attributes[h]);return d.setIndex(u),d},i=n(l=>l<25),s=new Uint8Array(r.attributes.skinIndex.array),o=new Uint8Array(r.attributes.skinWeight.array);for(let l=0;l<e.count;l++){let[u,f]=[s[l*4],s[l*4+1]],d=u===0?0:f===0&&o[l*4+1]?1:-1;if(d<0)continue;let h=o[l*4+d],g=Math.round(h*De(1.16,1,e.getY(l)));o[l*4+d]=h-g,s[l*4+2]=11,o[l*4+2]=g}i.setAttribute("skinIndex",new zt(s,4)),i.setAttribute("skinWeight",new zt(o,4,!0));let a=n(l=>l>217).toNonIndexed(),c=Xh.bones[7][2];return a.translate(-c[0],-c[1],-c[2]),kn.captain={bones:Xh.bones,body:i,shield:a,blade:Y1(),tip:1.72},kn.captain}function Y1(){let r=[[-.05,.16],[-.085,.22],[-.075,.6],[-.1,.66],[-.082,1.05],[-.105,1.12],[-.06,1.5],[.02,1.76],[.07,1.42],[.095,1.36],[.078,.9],[.1,.82],[.075,.4],[.085,.22],[.05,.16]],t=[],e=(o,a,c)=>t.push(...o,...a,...c),n=.022;for(let o=0;o<r.length;o++){let[a,c]=r[o],[l,u]=r[(o+1)%r.length];e([a,0,c],[0,n,c],[l,0,u]),e([l,0,u],[0,n,c],[0,n,u]),e([a,0,c],[l,0,u],[0,-n,c]),e([l,0,u],[0,-n,u],[0,-n,c])}let i=(o,a,c,l)=>{let u=new fn(o,a,c).translate(0,0,l).toNonIndexed();t.push(...u.attributes.position.array)};i(.36,.05,.05,.13),i(.035,.04,.5,-.12),i(.075,.075,.075,-.38);let s=new oe;return s.setAttribute("position",new se(t,3)),s.setAttribute("aInfo",new se(new Float32Array(t.length/3*4).fill(1),4)),s.computeVertexNormals(),s}var Wh=new be,K1=new be,yr=new At,Ti=new I,ip=new I,Z1=new I,hc=class{constructor(t,e,n,i){let s=t==="mage",o=s?qh:Xh,a=s?q1():X1();this.plan=o,this.parent=n,this.root=new Ke,this.root.scale.setScalar(i),n.add(this.root),this.uniforms={uCharge:{value:0},uCast:{value:0}},this.materials=[];let c=np(`figure-${t}`,this.uniforms,s?V1:G1,s?Gh("vec3(.35, .62, 1.25)",".42"):Gh("vec3(1.5, .42, .12)",".35"));this.materials.push(c),this.rest={},this.bones={},this.order=a.bones.map(([f,d,h])=>{let g=new hs;return g.name=f,this.rest[f]=fo(h),this.bones[f]=g,{name:f,parent:d,bone:g,turn:new be}});for(let f of this.order){let d=this.order[f.parent];f.up=d,f.bone.position.copy(this.rest[f.name]),d?(f.bone.position.sub(this.rest[d.name]),d.bone.add(f.bone)):this.root.add(f.bone)}let l=f=>f.up?l(f.up)+1:0;this.sorted=[...this.order].sort((f,d)=>l(f)-l(d)),this.root.updateMatrixWorld(!0),this.skeleton=new us(this.order.map(f=>f.bone)),this.skin=new ls(a.body,c),this.root.add(this.skin),this.skin.updateMatrixWorld(!0),this.skin.bind(this.skeleton),this.solid(this.skin),this.grip=new Ke,this.root.add(this.grip);let u=s?c:np("figure-blade",this.uniforms,W1,Gh("vec3(1.5, .42, .12)",".5"));s||this.materials.push(u),this.weapon=new It(s?kn.wizard.geo.staff:a.blade,u),s||this.weapon.scale.setScalar(1.12),this.solid(this.weapon),this.grip.add(this.weapon),this.tip=new ye,this.tip.position.z=a.tip*(s?1:1.12),this.grip.add(this.tip),this.mid=new ye,this.mid.position.z=this.tip.position.z*.45,this.grip.add(this.mid),a.shield&&(this.shield=new It(a.shield,c),this.solid(this.shield),this.bones.foreL.add(this.shield)),this.learn(e),this.cloak={x:0,vx:0,z:0,vz:0,yaw:0}}solid(t){t.castShadow=t.receiveShadow=!0,t.frustumCulled=!1}learn(t){let e=null;t.traverse(c=>{c.isSkinnedMesh&&(!e||c.skeleton.bones.length>e.skeleton.bones.length)&&(e=c)});let{bones:n,boneInverses:i}=e.skeleton,s={};n.forEach((c,l)=>{yr.copy(i[l]).invert().decompose(Ti,Wh,Z1),s[c.name]={bone:c,at:Ti.clone(),back:Wh.clone().invert()}}),this.theirs=s;let o={foreL:fo(this.plan.handL),foreR:fo(this.plan.hand)},a=c=>fo([this.plan.foot[0]*c,.05,0]);for(let c of this.order){let l=this.plan.map[c.name];if(!l)continue;c.from=s[l],c.fit=new be;let u=B1[l];if(!u)continue;let d=(o[c.name]||(ep[c.name]?this.rest[ep[c.name]]:a(c.name.endsWith("L")?1:-1))).clone().sub(this.rest[c.name]).normalize();c.fit.setFromUnitVectors(d,s[u].at.clone().sub(s[l].at).normalize())}this.size=this.rest.hips.y/(s.hips.at.y-s.root.at.y),this.toe=s.toesl.at.y-s.root.at.y,this.handAt=fo(this.plan.hand).sub(this.rest.foreR)}theirPlace(t,e){return this.puppetRoot.worldToLocal(this.theirs[t].bone.getWorldPosition(e))}follow(t){this.puppetRoot=t,t.updateWorldMatrix(!0,!0);let e=K1.setFromRotationMatrix(yr.extractRotation(this.parent.matrixWorld)).invert().clone();for(let c of this.sorted){if(!c.from)continue;yr.extractRotation(c.from.bone.matrixWorld),c.turn.setFromRotationMatrix(yr).premultiply(e).multiply(c.from.back).multiply(c.fit);let{up:l}=c;for(;l&&!l.from;)l=l.up;c.bone.quaternion.copy(c.turn),l&&c.bone.quaternion.premultiply(Wh.copy(l.turn).invert())}let{hips:n}=this.bones;this.theirPlace("hips",Ti);let i=this.theirs.hips.at.y-this.theirs.root.at.y;n.position.set(Ti.x*this.size,this.rest.hips.y+(Ti.y-i)*this.size,Ti.z*this.size);let s=Math.min(this.theirPlace("toesl",Ti).y,this.theirPlace("toesr",ip).y)-this.toe;this.root.updateWorldMatrix(!0,!0);let o=(c,l,u)=>this.root.worldToLocal(this.bones[c].localToWorld(u.set(this.plan.foot[0]*l,this.plan.foot[1],this.plan.foot[2]).sub(this.rest[c]))),a=Math.min(o("shinL",1,Ti).y,o("shinR",-1,ip).y);n.position.y+=dt(s*this.size-a,-.5,.5),this.root.updateWorldMatrix(!1,!0),this.grip.position.copy(this.root.worldToLocal(this.bones.foreR.localToWorld(Ti.copy(this.handAt)))),yr.extractRotation(this.theirs.handslotr.bone.matrixWorld),this.grip.quaternion.setFromRotationMatrix(yr).premultiply(e).multiply(O1),this.grip.updateWorldMatrix(!1,!0)}swing(t,e,n){if(e<=0)return;let i=this.cloak,s=Math.sin(t.yaw),o=Math.cos(t.yaw),a=t.vx*s+t.vz*o,c=t.vx*o-t.vz*s,l=t.yaw-i.yaw;l-=Math.round(l/(Math.PI*2))*Math.PI*2,i.yaw=t.yaw;let u=.07+.05*Math.sin(n*1.9)+.03*Math.sin(n*4.3),f=Math.max(0,t.y)*.18,d=dt(u+a*.105+f+Math.min(.5,Math.abs(l/e)*.03),-.12,1.15),h=dt(c*.05-l/e*.03,-.5,.5)+.03*Math.sin(n*2.7),g=Math.min(e,1/30);i.vx+=((d-i.x)*90-i.vx*11)*g,i.vz+=((h-i.z)*90-i.vz*11)*g,i.x=dt(i.x+i.vx*g,-.15,1.5),i.z=dt(i.z+i.vz*g,-.7,.7);let{robeB:v,robeF:m,beard:p,cape:x}=this.bones;(v||x).rotation.set(i.x,0,i.z),m&&(m.rotation.x=dt(a*.035,-.1,.3)+.03*Math.sin(n*3)),p&&p.rotation.set(dt(a*.03,-.1,.35)+.05*Math.sin(n*2.1),0,i.z*.4)}glow(t,e,n){let{uCharge:i,uCast:s}=this.uniforms;i.value=le(i.value,t,5,n),s.value=le(s.value,e,e>s.value?26:7,n)}remove(){this.skeleton.dispose();for(let t of this.materials)t.dispose()}},$1=`#include <common>
#include <skinning_pars_vertex>
varying vec3 vN, vV;
void main() {
  #include <skinbase_vertex>
  vec3 objectNormal = normal;
  #include <skinnormal_vertex>
  vec3 transformed = position;
  #include <skinning_vertex>
  vec4 at = modelViewMatrix * vec4(transformed, 1.);
  vN = normalize(normalMatrix * objectNormal);
  vV = normalize(-at.xyz);
  gl_Position = projectionMatrix * at;
}`,j1=`varying vec3 vN, vV;
uniform vec3 colour;
uniform float k;
void main() {
  float rim = 1. - abs(dot(normalize(vN), vV));
  gl_FragColor = vec4(colour * (.03 + 1.1 * rim * rim) * k, 1.);
}`,uc=class{constructor(t,e=10){this.scene=t,this.count=e,this.list=[]}leave(t,e,n){let i=this.list.find(s=>s.t>=s.time);if(!i){if(this.list.length>=this.count)return;i={material:new Ot({uniforms:{colour:{value:new I},k:{value:0}},vertexShader:$1,fragmentShader:j1,transparent:!0,depthWrite:!1,blending:Ee}),skin:null,t:9,time:1},this.list.push(i)}if(i.from!==t){i.skin?.removeFromParent(),i.weapon?.removeFromParent();let s=new us(t.skeleton.bones,t.skeleton.boneInverses);s.update=()=>{},i.skin=new ls(t.skin.geometry,i.material),i.skin.bind(s,t.skin.bindMatrix),i.weapon=new It(t.weapon.geometry,i.material),i.weapon.matrixAutoUpdate=!1;for(let o of[i.skin,i.weapon])o.frustumCulled=!1,o.renderOrder=14,this.scene.add(o);i.from=t}t.root.updateWorldMatrix(!0,!0),t.skeleton.update(),i.skin.skeleton.boneMatrices.set(t.skeleton.boneMatrices.subarray(0,t.skeleton.bones.length*16)),i.skin.skeleton.boneTexture&&(i.skin.skeleton.boneTexture.needsUpdate=!0),i.weapon.matrix.copy(t.weapon.matrixWorld),i.material.uniforms.colour.value.set(...e),i.t=0,i.time=n,i.skin.visible=i.weapon.visible=!0}update(t){for(let e of this.list)e.skin.visible&&(e.t+=t,e.material.uniforms.k.value=Math.max(0,1-e.t/e.time)**1.4,e.t>=e.time&&(e.skin.visible=e.weapon.visible=!1))}clear(){for(let t of this.list)t.t=t.time,t.from=null,t.skin.removeFromParent(),t.weapon.removeFromParent()}};var Yh=2,_r=3,fc=4,dc=5,Fn=[.9,2,5.2],Mr=[1.6,3,5.6],Ei=[5,3.2,1.6],ws=[5,1.25,.2],ap=[.3,.33,.4],Kh={white:[5,5,5],red:[6,.4,.2],mark:[2.6,.42,.06]},J1={mage:{light1:[{roll:.38,from:1,y:1.05}],light2:[{roll:.42,from:-1,y:1.05}],light3:[{roll:-.12,from:-1,y:1,angle:4.4}],light4:[{roll:-.5,from:-1,y:1.15,angle:3.2},{roll:.5,from:1,y:1.05,angle:3,k:.6}],light5:[{roll:1.5,from:1,y:1.3,angle:3.4,reach:3.6,colour:Mr}],rushStrike:[{roll:-.25,from:-1,y:1.1,angle:3.2,colour:Mr}],counter:[{roll:-.15,from:-1,y:1.05,angle:5.6,colour:[2.2,2.4,6],life:.42},{roll:.9,from:1,y:1.2,angle:3,colour:[2.2,2.4,6]}],riposte:[{roll:1.1,from:1,y:1.3,angle:3.2,reach:3.8,colour:[5.4,4,2.2],life:.38}],uplift:[{roll:1.35,from:-1,y:1.2,angle:3.2,reach:3.8}],wideArc:[{roll:.1,from:-1,y:.95,angle:5.2,reach:4.9,life:.4},{roll:-.06,from:-1,y:1.35,angle:4.6,reach:4.2,k:.55}],finisher:[{roll:1.5,from:1,y:1.6,angle:3.6,reach:4.4,colour:[5.4,4.2,2.6],life:.5}]},elite:{captainSlash1:[{roll:.22,from:1,y:1.35}],captainSlash2:[{roll:.4,from:-1,y:1.35}],captainString1:[{roll:.22,from:1,y:1.35}],captainString2:[{roll:.4,from:-1,y:1.35}],captainString3:[{roll:1.4,from:1,y:1.6,angle:3.2}]}},Q1=`varying vec2 p;
void main() {
  p = position.xz;
  vec4 q = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  q.z -= .003 * q.w;
  gl_Position = q;
}`,t_=`varying vec2 p;
uniform float kind, size, width, fill, power;
uniform vec3 colour;
void main() {
  float a;
  if (kind > 1.5) { // line
    if (p.y < 0. || p.y > size || abs(p.x) > width * .5) discard;
    float edge = abs(p.x) / (width * .5);
    a = smoothstep(.8, .97, edge) + .1 + (p.y < size * fill ? .3 : 0.);
  } else {
    float r = length(p);
    if (r > size) discard;
    if (kind < .5 && abs(atan(p.x, p.y)) > width * .5) discard;
    a = smoothstep(size - .16, size - .04, r) + (r < size * fill ? .3 + .5 * smoothstep(size * fill - .25, size * fill, r) : .07);
  }
  gl_FragColor = vec4(colour * a * power, 1.);
}`,pc=class{constructor(t){this.ctx=t;let{scene:e}=t.engine;this.bolts=new sc(e),this.slashes=new rc(e),this.marks=new oc(e),this.screen=new ac(e),this.ghosts=new uc(e,14),this.trails={mage:new lo(e,[.7,1.7,4.6],.15),elite:new lo(e,ws,.2)},this.pool=[],this.at=new I,this.tip=new I,this.mid=new I,this.colour=new I,this.right=new I,this.up=new I,this.tells=[],this.blow={step:-1,count:0,kick:0},this.ghostT=0,this.sat=null;let{events:n}=t,i=s=>o=>{t.particles.back=.035,s(o),t.particles.back=0};n.on("hit",i(s=>this.hit(s))),n.on("swing",s=>this.swing(s)),n.on("telegraph",s=>this.telegraph(s)),n.on("parry",i(s=>this.parry(s))),n.on("block",i(s=>this.block(s))),n.on("dodge",i(s=>s.perfect&&this.perfect(s))),n.on("ward",({actor:s})=>this.ward(s)),n.on("fly",s=>this.fly(s)),n.on("guardBreak",i(({actor:s})=>this.guardBreak(s))),n.on("finisher",({actor:s,target:o,time:a})=>this.finisher(s,o,a)),n.on("finish",i(s=>this.finish(s))),n.on("blink",s=>this.blink(s)),n.on("kill",({actor:s})=>s.kind==="elite"&&this.fall(s)),n.on("rally",({actor:s})=>this.shout(s,150,95)),n.on("change",({actor:s})=>this.change(s)),n.on("bump",s=>this.bump(s)),n.on("restart",()=>this.clear()),this.scenes=new lc(t,this)}hit(t){let{strength:e}=t,{feel:n}=D;if(t.target.kind==="mage"){this.sparks(t,ws,16),this.ctx.loop.pause(n.pause.hurt),this.ctx.camera.kick(n.kick.hurt,t.dirX,t.dirZ),this.ctx.engine.grade.hurt=1,this.ctx.bodies.get(t.target)?.flash([.9,.06,.03],n.flash),this.sound("hurt"),this.vibrate("hurt");return}if(t.source.kind!=="mage")return;let{blow:s}=this;s.step!==this.ctx.loop.steps&&Object.assign(s,{step:this.ctx.loop.steps,count:0,kick:0}),s.count++,s.count<=14&&this.sparks(t,t.guarded?Ei:Mr,e==="light"?6:10),t.source.state==="spell"?this.ctx.loop.pause(n.pause.spell):this.ctx.loop.pause(n.pause[e]+Math.min(n.pauseMore,(s.count-1)*n.pauseEach));let o=n.kick[e]*(t.soldier?n.soldierKick:1);if(o>s.kick&&this.ctx.camera.kick(o-s.kick,t.dirX,t.dirZ),s.kick=Math.max(s.kick,o),s.count===1){let a=e!=="light";this.sound("hit",a?.85:.55),this.tone(a?150:230,a?44:90,a?.24:.12,a?.65:.36,null,n.pitch),this.at.set(t.x,t.y,t.z),vn.burst(this.at,this.colour.set(1.4,2.6,5).multiplyScalar(a?1.2:.7),a?9:6,.18)}t.soldier?s.count<=6&&this.star(t,e==="light"?.4:.6,Mr):(this.ctx.bodies.get(t.target)?.flash(t.guarded?[.07,.08,.12]:[.26,.32,.5],n.flash),this.star(t,e==="light"?.75:1.35,t.guarded?Ei:Mr))}star(t,e,n){let i=this.ctx.engine.camera;this.right.setFromMatrixColumn(i.matrixWorld,0),this.up.setFromMatrixColumn(i.matrixWorld,1);let s=Math.random()*3.14,o=e>.7?3:2;for(let a=0;a<o;a++){let c=s+a/o*Math.PI+(Math.random()-.5)*.5,l=e*(a?.55+Math.random()*.4:1.25),u=Math.cos(c)*l,f=Math.sin(c)*l,d=this.right.x*u+this.up.x*f,h=this.right.y*u+this.up.y*f,g=this.right.z*u+this.up.z*f;this.bolts.strike({x:t.x-d,y:t.y-h,z:t.z-g},{x:t.x+d,y:t.y+h,z:t.z+g},{width:.07*e,life:.13+e*.05,jag:0,taper:!0,colour:n,core:7,curve:v=>1-v*v})}this.ctx.particles.emit(dc,t.x,t.y,t.z,0,0,0,.1,e*.6,e*.2,...n,.5)}bump(t){this.sparks(t,Ei,9),this.ctx.camera.kick(D.feel.kick.light,t.dirX,t.dirZ),this.tone(120,45,.18,.6,t,D.feel.pitch)}swing({actor:t,move:e}){if(t.kind==="soldier"||!e.shape)return;let n=t.kind==="mage",i=Object.keys(D.moves).find(o=>D.moves[o]===e),s=e.shape.reach||e.shape.radius||3;for(let o of J1[t.kind]?.[i]||[])this.slashes.cut({x:t.x,y:t.y+o.y,z:t.z},t.yaw,{reach:s*1.02,angle:(e.shape.angle||2.4)+.5,colour:n?Fn:ws,life:n?.28:.32,thick:n?.4:.34,...o});this.sound("swing",e.strength==="light"?0:2),e.shape.type==="line"&&n&&this.lance(t,e),e.shape.type==="circle"&&e.clip!=="charge"&&this.slam(t,e,n)}lance(t,e){let{length:n}=e.shape,s=e===D.moves.riposte?[5.4,4,2.2]:Fn,[o,a]=[Math.sin(t.yaw),Math.cos(t.yaw)],c={x:t.x+o*.6,y:t.y+1.25,z:t.z+a*.6},l={x:t.x+o*n,y:t.y+1.1,z:t.z+a*n};this.bolts.strike(c,l,{width:.42,life:.24,jag:0,taper:!0,colour:s,core:9,curve:u=>(1-u)**1.5});for(let u=0;u<3;u++)this.bolts.strike(c,l,{width:.12,life:.3,jag:.07,branches:3,colour:s});this.ctx.camera.punch(5),this.sound("cast","bolt")}slam(t,e,n){let{radius:i,ahead:s}=e.shape,o=t.x+Math.sin(t.yaw)*s,a=t.z+Math.cos(t.yaw)*s,c=n?Fn:ws;if(this.marks.add("ring",o,a,i*1.25,{colour:c,life:.45}),this.marks.add("cracks",o,a,i*.95,{colour:c,life:2.6}),this.at.set(o,.25,a),this.ctx.particles.burst(Yh,this.at,20,10,1.4,.8,3.2,ap,{flat:.15,drag:1.8}),this.ctx.particles.burst(_r,this.at,34,13,.7,.028,.008,n?Mr:Ei,{up:5,drag:1}),n)for(let l=0;l<6;l++){let u=l/6*6.28+Math.random();this.bolts.strike({x:o,y:.3,z:a},{x:o+Math.sin(u)*i,y:.1+Math.random()*.9,z:a+Math.cos(u)*i},{width:.13,life:.3,jag:.16,branches:1,colour:c})}vn.burst(this.at.setY(1.2),this.colour.set(...c).multiplyScalar(4),15,.35),this.ctx.camera.kick(n?.3:.45),this.sound("thud",{x:o,y:.5,z:a}),n&&this.sound("thunder",{x:o,y:1,z:a},.35)}ward(t){this.sound("ward",.25),this.marks.add("ring",t.x,t.z,1.7,{colour:[.4,1,2.6],life:.25})}parry(t){let{feel:e}=D,{chained:n}=t,{mage:i}=this.ctx;this.ctx.loop.pause(n?e.pause.chained:e.pause.parry),this.ctx.camera.kick(n?.14:e.kick.parry,-t.dirX,-t.dirZ),this.ctx.bodies.get(i)?.wardHit?.();let s={x:i.x-t.dirX*.95,y:i.y+1.35,z:i.z-t.dirZ*.95};this.star(s,n?1:1.9,[5,4.6,4]),this.sparks({...s,dirX:-t.dirX,dirZ:-t.dirZ},Ei,n?14:34),this.at.set(s.x,s.y,s.z),vn.burst(this.at,this.colour.set(9,7.4,5),11,.3),this.marks.add("ring",i.x,i.z,n?2:3.4,{colour:[3.4,3.2,3],life:.35}),this.clang(n?.6:1,n?1.22:1),!n&&(this.ctx.camera.zoomIn(),this.ctx.camera.punch(-5),this.vibrate("parry"))}block(t){this.sparks(t,Ei,12),this.ctx.bodies.get(this.ctx.mage)?.wardHit?.(),this.ctx.camera.kick(.18,t.dirX,t.dirZ),this.sound("ward",.4),this.tone(320,140,.16,.5)}perfect(t){let{mage:e,camera:n}=this.ctx;n.punch(9),this.screen.rush(.8),this.marks.add("ring",e.x,e.z,5,{colour:[1.4,1.6,4],life:.6}),this.star({x:e.x-(t.dirX||0)*.5,y:e.y+1.2,z:e.z-(t.dirZ||0)*.5},1.1,[2.4,2.6,6]),this.sound("cast","dash"),this.tone(900,180,.5,.35),this.tone(70,46,.7,.8)}blink({fromX:t,fromZ:e,actor:n,dirX:i,dirZ:s}){let{ghosts:o,bolts:a,marks:c,ctx:l}=this,u=D.mage.blink.distance;o.leave(l.bodies.get(n).figure,[.5,1.2,3.2],.45),c.add("ring",t,e,1.5,{colour:Fn,life:.25});let f=n.y+.9;for(let d=0;d<2;d++)a.strike({x:t,y:f,z:e},{x:t+i*u,y:f,z:e+s*u},{width:.16,life:.26,jag:.06,colour:Fn});for(let d=0;d<18;d++){let h=Math.random()*u;l.particles.emit(fc,t+i*h+(Math.random()-.5)*.7,n.y+.2+Math.random()*1.6,e+s*h+(Math.random()-.5)*.7,i*3,.6,s*3,.5,.035,.01,.7,1.7,4.5,1)}this.screen.rush(.45),l.camera.punch(4),this.sound("cast","dash")}fly({actor:t,fromX:e,fromZ:n,dirX:i,dirZ:s,length:o,time:a}){let c={x:e+i*o,y:t.y+1.05,z:n+s*o};this.ghosts.leave(this.ctx.bodies.get(t).figure,[.6,1.4,3.6],.4),this.bolts.strike({x:e,y:c.y,z:n},c,{width:.34,life:a+.22,jag:0,taper:!0,colour:Fn,core:5,run:a,curve:l=>(1-l)**1.2}),this.bolts.strike({x:e,y:c.y,z:n},c,{width:.1,life:a+.2,jag:.06,branches:3,colour:Fn,run:a}),this.at.set(e,.2,n),this.ctx.particles.burst(Yh,this.at,8,6,.8,.5,1.8,ap,{flat:.2,drag:2}),this.screen.rush(Math.min(1,.4+o/9)),this.ctx.camera.punch(3+o),this.sound("whoosh",{x:e,y:1,z:n},1)}guardBreak(t){let{feel:e}=D,n={x:t.x,y:t.y+1.6,z:t.z};this.ctx.loop.pause(e.pause.guardBreak),this.ctx.camera.kick(e.kick.guardBreak),this.ctx.camera.zoomIn(),this.ctx.camera.punch(8),this.vibrate("guardBreak"),this.star(n,2,[5.4,4,2]),this.at.set(n.x,n.y,n.z),this.ctx.particles.burst(_r,this.at,70,17,.8,.035,.01,Ei,{up:4,drag:1}),this.marks.add("ring",n.x,n.z,5,{colour:[5,3.4,1.4],life:.5}),vn.burst(this.at,this.colour.set(8,5.4,2.6),16,.45),this.clang(1.1,.62),this.sound("crash",n,.45)}finisher(t,e,n){this.screen.dim(.6,n+.05),this.ghosts.leave(this.ctx.bodies.get(t).figure,[3,2.2,1],.5),this.marks.add("runes",e.x,e.z,2.6,{colour:[4.4,3,1.2],life:n+.35,grow:n*.7}),this.tone(120,520,n,.4)}finish(t){let{feel:e}=D;this.ctx.loop.pause(e.pause.finish),this.ctx.camera.kick(1),this.ctx.camera.punch(12);for(let n=0;n<4;n++)this.bolts.strike({x:t.x+(Math.random()-.5)*9,y:26,z:t.z+(Math.random()-.5)*9},{x:t.x,y:0,z:t.z},{width:n?.26:.6,life:.4,jag:.06,branches:5,colour:n%2?[5.4,4,2.2]:Fn});this.star(t,1.8,[3.6,3,2]),this.marks.add("ring",t.x,t.z,7,{colour:[5,3.8,2.2],life:.6}),this.marks.add("cracks",t.x,t.z,4.6,{colour:[4,2.8,1],life:4}),this.at.set(t.x,t.y,t.z),this.ctx.particles.burst(_r,this.at,90,20,.9,.035,.01,Ei,{up:6,drag:1}),vn.burst(this.at,this.colour.set(4.5,3.5,2.3),20,.6),this.ctx.place.strike(.5,t.x,t.z),this.vibrate("guardBreak"),this.sound("thunder",t,.9),this.sound("boom",t,.9)}fall(t){this.sound("boom",{x:t.x,y:1,z:t.z},.9),this.at.set(t.x,t.y+1.2,t.z),this.ctx.particles.burst(fc,this.at,120,7,2.6,.06,.01,ws,{up:5,drag:.7}),this.ctx.loop.slow(.25,1.1),this.ctx.camera.scene({back:1.4,lift:-.06,fov:-6,time:1.6})}shout(t,e,n){this.marks.add("ring",t.x,t.z,8,{colour:[2.6,.9,.2],life:.7}),this.tone(e,n,.6,.7,{x:t.x,y:1.5,z:t.z}),this.ctx.camera.kick(.2)}change(t){this.shout(t,95,60),this.ctx.camera.kick(D.feel.kick.big),this.ctx.camera.punch(9),this.at.set(t.x,t.y+1.2,t.z),this.ctx.particles.burst(_r,this.at,60,14,.9,.035,.01,Ei,{up:5,drag:1}),this.ctx.particles.burst(fc,this.at,90,6,1.8,.05,.01,ws,{up:5,drag:.8}),this.marks.add("cracks",t.x,t.z,5,{colour:ws,life:4}),vn.burst(this.at,this.colour.set(12,3.6,.7),20,.8),this.sound("boom",{x:t.x,y:1,z:t.z},.8)}telegraph({actor:t,move:e,tell:n,time:i,shape:s,at:o}){if(!n)return;if(n==="mark"){let l=o||t;this.shape(s,{x:l.x,y:t.y+.05,z:l.z,yaw:l.yaw},Kh.mark,i,{follow:t,fixed:!!o}),this.tone(150,70,i,.5,l);return}let a=t.kind==="soldier",c=a?{x:t.x,y:t.y||0,z:t.z,yaw:t.yaw,index:t.index}:t;this.tells.push({actor:c,soldier:a,move:e,tell:n,time:i,t:0,next:0,shown:!1}),n==="red"&&this.tone(110,60,Math.max(.4,i),.6,c)}showTells(t){this.tells=this.tells.filter(e=>e.t<e.time&&(e.soldier||e.actor.move===e.move));for(let e of this.tells){e.t+=t;let{actor:n}=e,i=e.soldier?null:this.ctx.bodies.get(n);if(e.tell==="white"){if(e.shown||e.t<e.time-D.feel.glintLead)continue;e.shown=!0,i?i.weaponTip(this.at):this.at.set(n.x+Math.sin(n.yaw)*.4,n.y+1.9,n.z+Math.cos(n.yaw)*.4),this.glint(this.at,e.soldier?.5:1,i),this.tone(e.soldier?1750:2100,e.soldier?1600:1900,.22,e.soldier?.1:.2,this.at,0);continue}if(e.t<e.next)continue;e.next=e.t+.05;let s=.45+.55*(e.t/e.time);i?.flash([1.7*s,.03*s,.01*s],.14);let o=Math.random()*6.28;this.ctx.particles.emit(dc,n.x+Math.sin(o)*.8,n.y+.4+Math.random()*2.2,n.z+Math.cos(o)*.8,0,1.4,0,.4,1.1*s,.2,...Kh.red,1)}}glint(t,e,n){let i=this.ctx.engine.camera;this.right.setFromMatrixColumn(i.matrixWorld,0),this.up.setFromMatrixColumn(i.matrixWorld,1);let s=t.clone(),o=(a,c)=>this.bolts.strike({x:s.x-a.x*c,y:s.y-a.y*c,z:s.z-a.z*c},{x:s.x+a.x*c,y:s.y+a.y*c,z:s.z+a.z*c},{width:.06*e,life:.26,jag:0,taper:!0,colour:[3,3.2,3.6],core:10,curve:l=>Math.sin(Math.PI*Math.min(1,.25+l))});o(this.right,1.5*e),o(this.up,.95*e),this.ctx.particles.emit(dc,s.x,s.y,s.z,0,0,0,.24,e*.9,.1,...Kh.white,1),n?.flash([.2,.2,.24],.12)}sparks(t,e,n){for(let i=0;i<n;i++){let s=4+Math.random()*9;this.ctx.particles.emit(_r,t.x,t.y,t.z,t.dirX*s+(Math.random()-.5)*7,Math.random()*5,t.dirZ*s+(Math.random()-.5)*7,.25+Math.random()*.3,.024,.006,...e,1)}}shape(t,e,n,i,{follow:s=null,fixed:o=!1}={}){let a=this.pool.find(l=>l.t>=l.time);if(!a){let l=new He(2,2).rotateX(-Math.PI/2),u={kind:{value:0},size:{value:1},width:{value:1},fill:{value:0},power:{value:1},colour:{value:new I}},f=new It(l,new Ot({uniforms:u,vertexShader:Q1,fragmentShader:t_,transparent:!0,depthWrite:!1,blending:Ee,side:ie}));f.frustumCulled=!1,f.renderOrder=15,this.ctx.engine.scene.add(f),a={mesh:f,uniforms:u},this.pool.push(a)}let c=t.radius||t.length||t.reach;Object.assign(a,{t:0,time:i,follow:s,fixed:o,move:s?.move,ahead:t.ahead||0}),a.uniforms.kind.value={arc:0,circle:1,line:2}[t.type],a.uniforms.size.value=c,a.uniforms.width.value=t.angle||t.width||1,a.uniforms.colour.value.set(...n),a.mesh.visible=!0,a.mesh.geometry.attributes.position.array.set([-c,0,-c,c,0,-c,-c,0,c,c,0,c]),a.mesh.geometry.attributes.position.needsUpdate=!0,this.put(a,e.x,e.y,e.z,e.yaw)}put(t,e,n,i,s){t.mesh.position.set(e+Math.sin(s)*t.ahead,n,i+Math.cos(s)*t.ahead),t.mesh.rotation.y=s}drawShapes(t){for(let e of this.pool){if(!e.mesh.visible)continue;if(e.t+=t,e.follow&&e.follow.move!==e.move&&(e.t=e.time),e.t>=e.time){e.mesh.visible=!1;continue}let n=e.t/e.time;e.follow&&!e.fixed&&this.put(e,e.follow.x,e.mesh.position.y,e.follow.z,e.follow.yaw),e.uniforms.fill.value=n,e.uniforms.power.value=.4+.6*n}}drawTrails(t,e){let{mage:n,elites:i,bodies:s}=this.ctx,o=(a,c,l)=>{let u=c&&s.get(c);if(!u)return a.clear();u.weaponTip(this.tip),u.figure.mid.getWorldPosition(this.mid);let f=c.state==="move"&&!!c.move.shape&&(c.phase==="active"||c.phase==="recovery"&&c.phaseT<.07||c.phase==="windup"&&c.move.windup-c.phaseT<.05);a.update(this.tip,this.mid,f||c===n&&!!n.finishing,l)};o(this.trails.mage,n,t),o(this.trails.elite,i[0],e),this.ghostT-=t,this.ghostT<0&&(n.state==="blink"||n.flight)&&(this.ghostT=.05,this.ghosts.leave(s.get(n).figure,[.35,.85,2.3],.3))}update(t,e){let n=t*this.ctx.loop.worldK;this.showTells(n),this.drawShapes(n),this.drawTrails(t,n),this.scenes.update(t);let i=Math.max(t,e*.25);this.bolts.update(i),this.slashes.update(i),this.marks.update(t),this.ghosts.update(t),this.screen.update(t,e);let{grade:s}=this.ctx.engine;s.hurt=Math.max(0,s.hurt-e*2.5),this.sat??=s.sat;let o=this.ctx.loop.worldK<.6&&this.ctx.mage.state!=="spell";s.sat=le(s.sat,this.sat*(o?D.feel.slowSat:1),o?14:5,e)}clear(){this.tells=[],this.blow.step=-1;for(let t of this.pool)t.t=t.time,t.mesh.visible=!1;for(let t of[this.bolts,this.slashes,this.marks,this.screen,this.ghosts,this.trails.mage,this.trails.elite,this.scenes])t.clear();this.ctx.engine.grade.hurt=0}warmUp(){let t={x:0,y:1,z:6,yaw:0};for(let e of["arc","line","circle"])this.shape({type:e,reach:2,length:2,radius:2,angle:2,width:1},t,Fn,.1);this.at.set(0,1,6);for(let e of[Yh,_r,fc,dc])this.ctx.particles.burst(e,this.at,2,1,.2,.1,.1,Fn);this.slashes.cut(t,0,{life:.1}),this.bolts.strike(t,{x:1,y:2,z:6},{life:.1});for(let e of["ring","runes","cracks"])this.marks.add(e,0,6,1,{life:.1});this.screen.rush(.1),this.scenes.ball.uniforms.k.value=.05,this.ghosts.leave(this.ctx.bodies.get(this.ctx.mage).figure,Fn,.1)}sound(t,...e){this.ctx.audio?.[t](...e)}clang(t,e=1){let{audio:n}=this.ctx;if(!n?.on)return;let{o:i,t:s}=n.at(null);n.noise(i,s,.07,1.3*t,"highpass",4200,2600,.7);for(let[o,a,c]of[[1318,.2,.7],[1979,.16,.95],[2793,.12,.6],[4186,.08,.4]])n.tone(i,s,c,a*t,o*e,o*e*.995,"triangle",.002);n.tone(i,s,.25,.9*t,190*e,60,"sine",.002)}tone(t,e,n,i,s=null,o=.04){let{audio:a}=this.ctx;if(!a?.on)return;let{o:c,t:l}=a.at(s&&{x:s.x,y:s.y||1,z:s.z}),u=1+(Math.random()*2-1)*o;a.tone(c,l,n,i,t*u,e*u,"triangle",.01)}vibrate(t){this.ctx.input.touch&&navigator.vibrate?.(D.feel.vibrate[t])}};var Yi=r=>document.querySelector(r),Zh=4,cp=3,e_=4,n_=[[150,"Unstoppable"],[90,"Tempest"],[50,"Merciless"],[25,"Fierce"],[10,"Rising"]],i_=14,s_={parry:"Strike now",dodge:"Strike now"},r_={spell1:"Q",spell2:"E",spell3:"R",spell4:"F"},o_={chain:'<path d="M24 4 12 21h8l-5 15 14-19h-8z"/>',step:'<path d="M5 32 27 6M13 35 34 11M9 20l14 14" fill="none" stroke-width="3"/>',eye:'<path d="M20 20c0-3 5-3 5 1s-7 6-10 1 2-13 9-11 10 11 5 17-17 5-20-3" fill="none" stroke-width="3"/>',call:'<path d="M10 17c-6 0-6-8 0-8 2-6 11-6 13-1 7-2 10 9 3 9z"/><path d="m22 19-7 10h5l-3 8 9-11h-5l4-7z"/>'},mc=class{constructor(t){this.ctx=t,this.shown=new Map,this.trails=new Map,this.sayT=0,this.warnings=[],this.point=new I,this.arrows=Array.from({length:Zh},()=>Yi("#edge").appendChild(document.createElement("i"))),this.numbers=Array.from({length:i_},()=>({el:Yi("#numbers-in-air").appendChild(document.createElement("b")),t:9})),this.lessons={parry:0,dodge:0};for(let n of gr){let i=Yi(`#buttons [data-act=${n.slot}]`);i.hidden=!1,i.querySelector("span").textContent=n.name;let s=Yi("#spells").appendChild(document.createElement("div"));s.id=n.slot,s.style.setProperty("--hue",n.hue),s.innerHTML=`<svg viewBox="0 0 40 40" aria-hidden="true">${o_[n.id]}</svg><u></u><em></em><b>${r_[n.slot]}</b><span></span>`,s.querySelector("span").textContent=n.name}let{events:e}=t;e.on("parry",n=>n.chained?this.call("Parry","white"):this.call("Parry","white","parry")),e.on("dodge",n=>n.perfect&&this.call("Perfect blink","violet","dodge")),e.on("block",()=>this.call("Blocked","dim")),e.on("special",({name:n})=>{n==="riposte"&&this.lessons.parry++,n==="counter"&&this.lessons.dodge++,n!=="rush"&&this.call({riposte:"Riposte",counter:"Counter"}[n],n==="riposte"?"gold":"violet")}),e.on("guardBreak",()=>this.call("Guard broken","gold")),e.on("finish",()=>this.call("Finished","gold")),e.on("spell",({id:n,stage:i})=>["strike","draw","throw","rise"].includes(i)&&this.call(gr.find(s=>s.id===n).name,`of-${n}`)),e.on("telegraph",n=>this.warn(n)),e.on("hit",n=>this.hit(n)),e.on("restart",()=>this.clear()),this.clear()}clear(){this.say("",0),this.warnings=[],this.trails.clear(),this.combo=0,this.comboT=0,this.best=0,this.sum=null;for(let t of this.numbers)t.t=9,t.el.style.opacity=0}say(t,e=1.1){this.sayT=e,this.put("#say","text",t),this.put("#say","class",e>0?"on":"")}call(t,e="",n=""){let i=n&&this.lessons[n]<3?s_[n]:"";this.put("#say","text",t),this.put("#hint","text",i),this.beat=!this.beat,this.sayT=.85,this.put("#say","class",`on ${e} ${this.beat?"a":"b"}`),this.put("#hint","class",i?"on":"")}hit(t){if(t.target.kind==="mage"){this.combo=0;return}if(t.source.kind!=="mage"||(this.combo++,this.best=Math.max(this.best,this.combo),this.comboT=cp,this.jump=1,t.soldier))return;let{steps:e}=this.ctx.loop;if(this.sum&&e-this.sum.step<4&&this.sum.n.t<.2){this.sum.total+=t.damage,this.sum.step=e,this.sum.n.el.textContent=Math.round(this.sum.total);return}let n=this.numbers.reduce((i,s)=>i.t>s.t?i:s);Object.assign(n,{t:0,x:t.x,y:t.y+.5,z:t.z,side:Math.random()-.5}),n.el.textContent=Math.round(t.damage),n.el.className=`${t.strength} ${t.guarded?"guarded":""}`,this.sum={n,total:t.damage,step:e}}showNumbers(t){for(let e of this.numbers){if(e.t>1)continue;e.t+=t/.85;let n=this.spot(e.x,e.y,e.z),i=1-(1-Math.min(1,e.t))**3,s=1+.7*Math.max(0,1-e.t*7);e.el.style.opacity=n.seen?Math.min(1,(1-e.t)*2.5).toFixed(2):0,e.el.style.transform=`translate(${(n.x+e.side*110*i).toFixed(1)}px, ${(n.y-62*i).toFixed(1)}px) translate(-50%, -50%) scale(${s.toFixed(2)})`}}put(t,e,n){let i=t+e;if(this.shown.get(i)===n)return;this.shown.set(i,n);let s=Yi(t);e==="text"?s.textContent=n:e==="class"?s.className=n:e==="hidden"?s.hidden=n:e==="part"?s.style.setProperty("--k",n):s.style.transform=n}bar(t,e){this.put(t,"width",`scaleX(${dt(e).toFixed(3)})`)}lossBar(t,e,n){let i=this.trails.get(t)||{at:e,last:e,wait:0};this.trails.set(t,i),e<i.last&&(i.wait=.45),i.last=e,i.wait-=n,i.at<e?i.at=e:i.wait<=0&&(i.at=Math.max(e,i.at-n*.6)),this.bar(`${t} i`,e),this.bar(`${t} b`,i.at)}update(t){let{mage:e,elites:n,crowd:i}=this.ctx;this.lossBar("#health",e.health/e.healthMax,t),this.put("#health","class",e.health<e.healthMax*.3?"bar low":"bar"),this.bar("#storm i",e.storm/D.mage.storm.max),this.put("#kills b","text",String(i.killed)),this.showBlinks(e),this.showCombo(t),this.showNumbers(t),this.showSpells(e),this.showElite(e,n,t),this.showMark(e),this.showFinish(e),this.showWarnings(e);for(let o of gr){let{cost:a,cooldown:c}=D.spells[o.id],l=(e.cooldowns[o.id]||0)/c,u=`#buttons [data-act=${o.slot}]`;this.put(`${u} u`,"height",`scaleY(${l.toFixed(2)})`),this.put(u,"class",e.storm<a?"low":"")}let s=this.ctx.state==="over";this.put("#hud","class",`${s?"over":""} ${this.ctx.camera.shot?"shot":""}`),this.sayT>0&&(this.sayT-=t,this.sayT<=0&&(this.put("#say","class",""),this.put("#hint","class","")))}showBlinks(t){let{count:e}=D.mage.blink,n=Yi("#blinks");for(;n.childElementCount<e;)n.appendChild(document.createElement("i"));for(;n.childElementCount>e;)n.lastChild.remove();for(let i=0;i<e;i++)n.children[i].classList.toggle("full",i<t.blinks)}showCombo(t){this.comboT-=t*this.ctx.loop.speed,this.comboT<=0&&(this.combo=0);let e=this.combo>=e_,n=n_.find(([i])=>this.combo>=i);this.put("#combo","class",`${e?"on":""} ${n&&this.combo>=50?"high":""}`),e&&(this.put("#combo b","text",String(this.combo)),this.put("#combo span","text",n?n[1]:"hits"),this.put("#combo i","width",`scaleX(${dt(this.comboT/cp).toFixed(2)})`),this.jump=Math.max(0,(this.jump||0)-t*7),this.put("#combo b","width",`scale(${(1+.32*this.jump).toFixed(2)})`))}showSpells(t){for(let{id:e,slot:n}of gr){let{cost:i,cooldown:s}=D.spells[e],o=t.cooldowns[e]||0,a=i?dt(t.storm/i):1-o/s,c=o<=0&&t.storm>=i,l=`#spells #${n}`;this.put(l,"part",a.toFixed(3)),this.put(l,"class",`${c?"ready":"wait"} ${t.spell?.id===e?"cast":""} ${i?"storm":""}`),this.put(`${l} em`,"text",!c&&!i?o<1?o.toFixed(1):String(Math.ceil(o)):"")}}showElite(t,e,n){let i=t.locked||e[0];if(this.put("#elite","hidden",!i),!i)return;let s=i.state==="stunned";this.put("#elite span","text",i.name),this.lossBar("#elite .life",i.health/i.healthMax,n),this.bar("#elite .guard i",s?1-i.stateT/i.stats.stunFor:i.guard/i.guardMax),this.put("#elite","class",`${s?"stunned":""} ${t.locked===i?"locked":""}`)}spot(t,e,n){this.point.set(t,e,n).project(this.ctx.engine.camera);let{x:i,y:s,z:o}=this.point;return{x:(i*.5+.5)*innerWidth,y:(.5-s*.5)*innerHeight,seen:o<1&&Math.abs(i)<.97&&Math.abs(s)<1}}showMark(t){let e=t.locked,{alpha:n}=this.ctx.loop,i=e&&this.spot(e.old.x+(e.x-e.old.x)*n,e.y+e.height*.62,e.old.z+(e.z-e.old.z)*n);this.put("#mark","class",i?.seen?"on":""),i?.seen&&this.put("#mark","place",`translate(${i.x.toFixed(1)}px, ${i.y.toFixed(1)}px)`)}showFinish(t){let e=t.finishTarget,n=e&&this.spot(e.x,e.y+e.height+.45,e.z),i=!!n?.seen;if(this.finishOn!==i){this.finishOn=i,Yi("#finish").classList.toggle("on",i);let s=Yi("#buttons [data-act=heavy]");s.classList.toggle("ready",i),s.querySelector("span").textContent=i?"Finish":"Heavy",i&&this.say("",0)}i&&this.put("#finish","place",`translate(${n.x.toFixed(1)}px, ${n.y.toFixed(1)}px)`)}warn({actor:t,move:e,tell:n,time:i}){!n||t.kind==="mage"||this.warnings.push({actor:t,move:e,tell:n,until:this.ctx.loop.worldTime+i+.1})}showWarnings(t){let{loop:e,camera:n}=this.ctx;this.warnings=this.warnings.filter(s=>e.worldTime<s.until&&(s.actor.kind==="soldier"||s.actor.move===s.move));let i=0;for(let{actor:s,tell:o}of this.warnings){if(i===Zh)break;if(this.spot(s.x,(s.y||0)+1.2,s.z).seen)continue;let a=de(n.yaw,Math.atan2(s.x-t.x,s.z-t.z)),c=innerWidth*(.5-Math.sin(a)*.36),l=innerHeight*(.5-Math.cos(a)*.34),u=this.arrows[i++];u.className=`on ${o}`,u.style.transform=`translate(${c.toFixed(0)}px, ${l.toFixed(0)}px) rotate(${(-a).toFixed(2)}rad)`}for(;i<Zh;i++)this.arrows[i].className&&(this.arrows[i].className="")}};var mo={};Yp(mo,{changed:()=>Ss,get:()=>po,has:()=>vc,load:()=>br,names:()=>gc,onChange:()=>bs,range:()=>_c,reset:()=>yc,set:()=>Ki,tidy:()=>Ai,toCode:()=>wr,usualOf:()=>xc});var a_=new Set(["arena"]);function lp(r,t=new Set){for(let e of Object.keys(r)){let n=r[e];typeof n!="object"||n===null||(t.has(n)&&(n=r[e]=structuredClone(n)),t.add(n),lp(n,t))}}lp(D);var Jn=new Map;(function r(t,e){for(let n of Object.keys(t)){if(!e&&a_.has(n))continue;let i=e?`${e}.${n}`:n;typeof t[n]=="number"?Jn.set(i,t[n]):typeof t[n]=="object"&&t[n]&&r(t[n],i)}})(D,"");var hp=new Set,gc=[...Jn.keys()],vc=r=>Jn.has(r),xc=r=>Jn.get(r),bs=r=>hp.add(r);function up(r){let t=r.split("."),e=t.pop();return[t.reduce((n,i)=>n[i],D),e]}function po(r){let[t,e]=up(r);return t[e]}function Ki(r,t){if(!vc(r)||!Number.isFinite(t))return!1;let{min:e,max:n}=_c(r),[i,s]=up(r),o=Math.min(n,Math.max(e,t));if(i[s]===o)return!0;i[s]=o;for(let a of hp)a(r,o);return!0}function yc(){for(let[r,t]of Jn)Ki(r,t)}function Ss(){return gc.filter(r=>po(r)!==Jn.get(r)).map(r=>[r,po(r),Jn.get(r)])}var wr=()=>Ss().map(([r,t])=>`${r}~${t}`).join("~");function br(r){yc();let t=(r||"").split("~"),e=[];for(let n=0;n+1<t.length;n+=2)(!t[n+1]||!Ki(t[n],+t[n+1]))&&e.push(t[n]);return e}var c_={damage:[0,200,1],guard:[0,400,1],push:[0,30,.5],lift:[0,20,.5],lunge:[0,5,.1],ahead:[0,6,.1],thenChance:[0,1,.05],guardedDamage:[0,1,.05],slowTo:[.05,1,.05],start:[0,100,1]},l_=new Set(["count","attackers","duelAttackers","targets"]),h_=/^(feel|camera)\./;function _c(r){let t=u_(r),e=i=>Math.abs((Jn.get(r)-t.min)/i%1)<1e-6||Math.abs((Jn.get(r)-t.min)/i%1)>1-1e-6,n=[1,.5,.1,.05,.01].map(i=>Ai(t.step*i)).find(e);return{...t,step:n||t.step}}function u_(r){let t=Jn.get(r),e=r.split(".").pop();if(l_.has(e))return{min:1,max:Math.max(6,t*3),step:1};if(r.includes(".cancels."))return{min:0,max:1,step:.01};let n=c_[e];if(n&&t<=n[1])return{min:n[0],max:n[1],step:n[2]};if(t===0)return{min:0,max:1,step:.01};let i=Math.abs(t),s=Math.min(1,10**(Math.floor(Math.log10(i))-1)),o=Ai(Math.ceil(i*3/s)*s);return t<0?{min:-o,max:o,step:s}:{min:h_.test(r)?0:Ai(s),max:o,step:Ai(s)}}var Ai=r=>+r.toFixed(6);var f_=[{id:"soldiers",label:"Soldiers",values:[[0,"0"],[60,"60"],[200,"200"]]},{id:"elite",label:"Captain",values:[[1,"In"],[0,"Out"]]},{id:"god",label:"Cannot be hurt",values:[[0,"Off"],[1,"On"]]},{id:"speed",label:"Speed",values:[[1,"100 %"],[.5,"50 %"],[.25,"25 %"]]},{id:"bot",label:"Who plays",values:[[0,"You"],[1,"Weak bot"],[2,"Strong bot"]]},{id:"areas",label:"Hit areas",values:[[0,"Off"],[1,"On"]]}],d_=["mage.blink.distance","mage.blink.time","mage.blink.recharge","mage.ward.parry","mage.run","mage.remember","moves.light1.windup","moves.light1.recovery","feel.pause.light","feel.pause.heavy","feel.pause.parry","feel.kick.heavy","captain.health","captain.guardedDamage","captain.stunFor","captain.rest.0","captain.rest.1","director.attackers","camera.distance","camera.fov"],fp={first:"Most useful",mage:"Mage",moves:"Attacks",captain:"Captain",crowd:"Soldiers",director:"Attack turns",spells:"Spells",camera:"Camera",feel:"Hit feel"},dp={windup:"wind-up",active:"hit time",kick:"camera kick",pause:"hit pause",fov:"view angle",cancels:"can be broken by",accel:"speed-up",near:"nearest",far:"furthest",aimLock:"aim stops before hit",remember:"remembered press",count:"in a row",parry:"parry",stunFor:"stun time",lunge:"step forward",use:"",kill:""};function Sr(r,t){let e=r.split(".").slice(t).map(n=>dp[n]!==void 0?dp[n]:/^\d+$/.test(n)?String(+n+1):n.replace(/([a-z])([A-Z0-9])/g,"$1 $2").toLowerCase());return e.length>1?`${e.slice(0,-1).join(" ")}: ${e.at(-1)}`:e[0]}function zn(r,t,e){let n=document.createElement(r);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n}var Mc=class{constructor(t,e,n){this.root=t,this.options=e,this.rows=new Map;for(let i of f_){let s=zn("div","choice");s.append(zn("span","",i.label));for(let[o,a]of i.values){let c=zn("button","pick",a);c.dataset.set=`${i.id}=${o}`,c.onclick=()=>{this.options[i.id]=o,n(i.id,o),this.show()},s.append(c)}t.append(s)}bs(i=>this.refresh(i)),this.show()}show(){for(let t of document.querySelectorAll("[data-set]")){let[e,n]=t.dataset.set.split("=");t.setAttribute("aria-pressed",String(this.options[e]===+n))}}build(t,e){this.panel=t,this.on=e;let n=s=>t.querySelector(s);this.list=n("#sliders"),this.count=n("#changes");let i=n("#tabs");for(let[s,o]of Object.entries(fp)){let a=zn("option","",o);a.value=s,i.append(a)}i.onchange=()=>this.section(i.value),n("#close").onclick=e.close,n("#run").onclick=e.run,n("#step").onclick=e.step,n("#usual").onclick=()=>yc(),n("#copy").onclick=()=>this.copy();for(let s of["mousedown","mousemove","pointerdown","pointermove","touchstart","touchmove","keydown","dblclick"])t.addEventListener(s,o=>{s==="keydown"&&(o.code==="Escape"||o.code==="KeyT")||o.stopPropagation()});this.section("first"),this.refresh()}section(t){if(this.rows.clear(),this.list.replaceChildren(),this.list.scrollTop=0,t==="first"){for(let n of d_)vc(n)&&this.list.append(this.row(n,`${fp[n.split(".")[0]]}, ${Sr(n,1)}`));return}let e=gc.filter(n=>n.startsWith(`${t}.`));if(t!=="moves"&&t!=="spells"){for(let n of e)this.list.append(this.row(n,this.title(n)));return}for(let n of Object.keys(D[t])){let i=zn("details");i.append(zn("summary","",Sr(n,0))),i.ontoggle=()=>{if(!(!i.open||i.childElementCount>1))for(let s of e)s.startsWith(`${t}.${n}.`)&&i.append(this.row(s,Sr(s,2)))},this.list.append(i)}}title(t){let[e,n,i]=t.split("."),s=n==="pattern"&&D[e].pattern[i].use;return s?`${Sr(s,0)}: ${Sr(t,3)}`:Sr(t,1)}row(t,e){let{min:n,max:i,step:s}=_c(t),o=zn("div","slider"),a=zn("label","",e),c=zn("input");Object.assign(c,{type:"range",min:n,max:i,step:s,id:`n-${t}`}),c.dataset.number=t,a.htmlFor=c.id;let l=zn("button","value");l.title="Put this number back",c.oninput=()=>Ki(t,+c.value),l.onclick=()=>Ki(t,xc(t)),o.append(a,l,c);let u=()=>{let f=po(t);c.value=f,l.textContent=String(Ai(f)),o.classList.toggle("changed",f!==xc(t))};return u(),this.rows.set(t,[...this.rows.get(t)||[],u]),o}refresh(t){if(!this.panel)return;for(let[n,i]of this.rows)if(!t||n===t)for(let s of i)s();let e=Ss().length;this.count.textContent=e?`${e} changed`:"All as usual"}async copy(){let t=Ss().map(([n,i,s])=>`${n} = ${Ai(i)} (was ${Ai(s)})`),e=[this.on.link(),...t].join(`
`);try{await navigator.clipboard.writeText(e),this.on.say("Copied. Paste it into a message.")}catch{let n=zn("textarea");n.value=e,this.panel.append(n),n.select();let i=document.execCommand("copy");n.remove(),this.on.say(i?"Copied. Paste it into a message.":"Copy the address of this page: it holds your numbers.")}}};var p_={weak:{defends:!1,strikeEvery:.42,heavyChance:.1,spells:!1},strong:{defends:!0,notice:.22,misses:.07,strikeEvery:.2,spells:!0}},pp=["light","light","light","heavy"],wc=class{constructor(t){this.ctx=t,this.skill=null,t.events.on("telegraph",e=>this.see(e)),t.events.on("restart",()=>this.reset()),this.reset()}use(t){let{input:e}=this.ctx;this.skill=p_[t]||null,e.clear(),this.reset(),this.skill?Object.defineProperty(e,"move",{configurable:!0,get:()=>this.stick}):delete e.move}reset(){this.rng=Yn(11),this.threats=[],this.stick={x:0,y:0,run:!1},this.strikeT=0,this.combo=0,this.warding=0}see({actor:t,move:e,tell:n,time:i,shape:s,at:o}){if(!this.skill?.defends||!s)return;let a=this.ctx.loop.worldTime;this.threats.push({actor:t,move:e,tell:n,shape:s,at:o||t,from:a+this.skill.notice,hitAt:a+i,missed:this.rng()<this.skill.misses})}step(t){if(!this.skill)return;let{mage:e,input:n}=this.ctx,i=this.chooseTarget();this.stick={x:0,y:0,run:!1},!(!e.alive||!i||(i.kind==="elite"&&!e.locked&&this.tap("lock"),i.kind!=="elite"&&(n.lookX=dt(de(this.ctx.camera.yaw,e.yawTo(i)),-.04,.04)),this.skill.defends&&this.defend()))&&(this.approach(i),this.strike(i,t))}tap(t){this.ctx.input.press(t),this.ctx.input.release(t)}chooseTarget(){let{elites:t,crowd:e,mage:n}=this.ctx,i=t.find(o=>o.alive);if(i)return i;let s=null;return e.eachNear(n.x,n.z,60,o=>{(!s||n.distanceTo(o)<n.distanceTo(s))&&(s=o)}),s}push(t,e,n=!1){let{yaw:i}=this.ctx.camera,s=Math.hypot(t,e)||1,o=Math.sin(i),a=Math.cos(i);this.stick={x:(o*e-a*t)/s,y:(o*t+a*e)/s,run:n}}defend(){let{mage:t,input:e,loop:n}=this.ctx,i=n.worldTime;this.warding&&i>=this.warding&&(e.release("ward"),this.warding=0),this.threats=this.threats.filter(l=>i<l.hitAt+.12&&(l.actor.kind==="soldier"||l.actor.move===l.move));let s=this.threats.filter(l=>i>=l.from&&!l.missed&&this.reaches(l)).sort((l,u)=>l.hitAt-u.hitAt),[o]=s;if(!o)return!!this.warding;let a=o.hitAt-i,c=this.awayFrom(o);return o.tell==="mark"?(this.push(...c,!0),a<.45&&t.blinks>0&&t.canCancel("blink")&&this.tap("blink"),!0):o.tell==="white"&&!s.some(l=>l.tell==="red")?(a<=.11&&!this.warding&&t.canCancel("ward")?(e.press("ward"),this.warding=o.hitAt+.14):a<=.05&&!this.warding&&t.canCancel("blink")&&this.tap("blink"),a<.55):(a<=.09&&t.canCancel("blink")&&(this.push(...c),this.tap("blink")),a<.55)}reaches({at:t,shape:e,move:n}){let{mage:i}=this.ctx,s=t.x-Math.sin(t.yaw)*.2,o=t.z-Math.cos(t.yaw)*.2;return pr(e,s,o,t.yaw,i.x,i.z,i.radius+.7+(n.lunge||0)+(n.dash||0))}awayFrom({at:t,shape:e}){let{mage:n}=this.ctx,i=e.ahead||0,s=n.x-t.x-Math.sin(t.yaw)*i,o=n.z-t.z-Math.cos(t.yaw)*i,a=Math.hypot(s,o)||1;return Math.hypot(n.x+s/a*5,n.z+o/a*5)>D.arena.radius-1&&([s,o]=[-o-n.x*.1,s-n.z*.1]),[s,o]}approach(t){let{mage:e}=this.ctx,n=e.distanceTo(t)-t.radius-e.radius;n>1.5&&this.push(t.x-e.x,t.z-e.z,n>5)}strike(t,e){let{mage:n}=this.ctx,{skill:i}=this;this.strikeT-=e;let s=n.distanceTo(t)-t.radius-n.radius;if(i.spells&&this.cast(t,s)||s>2.6||this.strikeT>0)return;if(this.strikeT=i.strikeEvery*(.8+.4*this.rng()),!i.defends)return this.tap(this.rng()<i.heavyChance?"heavy":"light");let o=pp[this.combo%pp.length];n.canCancel(o)&&(this.tap(o),this.combo++)}cast(t,e){let{mage:n}=this.ctx;if(!n.canCancel("spell")||n.openings.riposte>0||n.openings.counter>0)return!1;let i=o=>n.storm>=D.spells[o].cost&&!(n.cooldowns[o]>0),s=[["call",9,"spell4"],["eye",8,"spell3"],["step",7,"spell2"],["chain",9,"spell1"]].find(([o,a])=>e<a&&i(o));return!s||t.state==="stunned"?!1:(this.tap(s[2]),!0)}};var mp=1,bc=class{constructor(t){this.ctx=t,this.playing=null,this.passing=!1,this.tape=null,this.ended=()=>{};let{input:e,camera:n}=t;for(let s of["press","release","clear"]){let o=e[s].bind(e);e[s]=a=>{this.playing&&!this.passing&&this.n>0||(this.playing||this.note(s,a,e.now),o(a))}}let i=n.pickTarget.bind(n);n.pickTarget=s=>{if(this.playing)return t.elites[this.picks.shift()]||null;let o=i(s);return this.tape?.picks.push(t.elites.indexOf(o)),o},bs((s,o)=>!this.playing&&this.note("set",s,o))}note(t,...e){this.tape?.events.push([this.n,t,...e])}noteOption(t,e){this.playing||this.note("option",t,e)}start(){if(this.n=0,this.last={x:0,y:0,run:!1,yaw:null},this.playing)return;let{soldiers:t,elite:e,god:n}=this.ctx.options;this.tape={version:mp,options:{soldiers:t,elite:e,god:n},numbers:wr(),steps:0,events:[],picks:[]}}step(){this.playing?this.replayStep():this.tape&&this.recordStep(),this.n++}recordStep(){let{input:t,camera:e}=this.ctx,{last:n}=this,{x:i,y:s,run:o}=t.move;(i!==n.x||s!==n.y||!!o!==n.run)&&(Object.assign(n,{x:i,y:s,run:!!o}),this.note("move",i,s,n.run)),e.yaw!==n.yaw&&(n.yaw=e.yaw,this.note("yaw",e.yaw)),t.tapAt&&this.note("tap"),this.tape.steps=this.n+1}play(t){if(t?.version!==mp||!Array.isArray(t.events)||!Array.isArray(t.picks))throw new Error("This is not a recording of the arena.");this.stop(),this.n=0,this.before=wr(),this.playing=t,this.at=0,this.picks=[...t.picks],this.driven={x:0,y:0,run:!1},br(t.numbers),Object.defineProperty(this.ctx.input,"move",{configurable:!0,get:()=>this.driven})}stop(){this.playing&&(this.playing=null,this.tape=null,delete this.ctx.input.move,br(this.before))}replayStep(){let{input:t,camera:e}=this.ctx,{events:n,steps:i}=this.playing;if(this.n>=i)return this.ended();let s=t.now;for(this.passing=!0;this.at<n.length&&n[this.at][0]<=this.n;this.at++){let[,o,a,c,l]=n[this.at];o==="move"?this.driven={x:a,y:c,run:l}:o==="yaw"?e.yaw=this.last.yaw=a:o==="tap"?t.tapAt={x:0,y:0}:o==="set"?Ki(a,c):o==="option"?this.ctx.applyOption(a,c):(t.now=c,t[o](a))}this.last.yaw!==null&&(e.yaw=this.last.yaw),t.now=s,this.passing=!1}};var $h=24e3,jh=14,gp={mage:[.3,1,2.4],elite:[2.4,.9,.3],soldier:[.55,.5,.45]},m_={white:[1.6,1.6,1.6],red:[3,.2,.1],mark:[3,.9,.1],none:[.4,1.4,3]},g_=Object.fromEntries(Object.entries(Ms).map(([r,t])=>[t,r.toLowerCase()])),Sc=class{constructor(t,e){this.ctx=t,this.root=e,this.on=!1;let n=new oe;this.place=new zt(new Float32Array($h*3),3).setUsage(gn),this.colour=new zt(new Float32Array($h*3),3).setUsage(gn),n.setAttribute("position",this.place),n.setAttribute("color",this.colour),this.lines=new cr(n,new ds({vertexColors:!0,depthTest:!1,transparent:!0,toneMapped:!1})),this.lines.frustumCulled=!1,this.lines.renderOrder=30,this.lines.visible=!1,t.engine.scene.add(this.lines),this.point=new I,this.labels=Array.from({length:jh},()=>e.appendChild(document.createElement("span")))}show(t){this.on=t,this.lines.visible=t,this.root.hidden=!t}update(){if(!this.on)return;let{mage:t,elites:e,crowd:n}=this.ctx;this.n=0,this.used=0;for(let i of[t,...e]){if(!i.alive)continue;this.ring(i,i.radius,gp[i.kind]),i.move?.shape&&this.shape(i,i.move,i.phase);let s=i.move?`${i.moveName} ${i.phase}`:i.state;this.label(i,i.height,i.guardMax?`${s}  guard ${Math.round(i.guard)}`:s)}for(let i=0;i<n.target;i++){if(!n.standing(i))continue;let s={x:n.x[i],y:n.y[i],z:n.z[i],yaw:n.yaw[i]};if(Math.hypot(s.x-t.x,s.z-t.z)>14)continue;let o=n.mode[i],a=o===Ms.WINDUP||o===Ms.SWING;this.ring(s,D.crowd.radius,gp.soldier,10),a&&this.shape(s,D.moves.soldierSlash,o===Ms.SWING?"active":"windup"),o!==Ms.WALK&&this.label(s,1.9,g_[o])}for(let i=this.used;i<jh;i++)this.labels[i].hidden=!0;this.lines.geometry.setDrawRange(0,this.n),this.place.needsUpdate=this.colour.needsUpdate=!0}label(t,e,n){if(this.used>=jh||(this.point.set(t.x,t.y+e+.25,t.z).project(this.ctx.engine.camera),this.point.z>1||Math.abs(this.point.x)>1))return;let i=this.labels[this.used++];i.hidden=!1,i.textContent=n,i.style.transform=`translate(${(this.point.x*.5+.5)*innerWidth}px, ${(.5-this.point.y*.5)*innerHeight}px) translate(-50%, -100%)`}shape(t,e,n){if(n==="recovery")return;let i=n==="active"?2.5:.6,s=m_[e.tell||"none"].map(f=>f*i),{shape:o}=e;if(o.type==="circle"){let f=o.ahead||0;this.ring({x:t.x+Math.sin(t.yaw)*f,y:t.y,z:t.z+Math.cos(t.yaw)*f},o.radius,s,40);return}let a=[];if(o.type==="line"){let f=o.width/2;a.push([-f,0],[-f,o.length],[f,o.length],[f,0],[-f,0])}else{a.push([0,0]);for(let f=0;f<=18;f++){let d=(f/18-.5)*o.angle;a.push([Math.sin(d)*o.reach,Math.cos(d)*o.reach])}a.push([0,0])}let c=Math.sin(t.yaw),l=Math.cos(t.yaw),u=a.map(([f,d])=>[t.x+f*l+d*c,t.z-f*c+d*l]);for(let f=1;f<u.length;f++)this.line(u[f-1],u[f],t.y,s)}ring(t,e,n,i=20){for(let s=0;s<i;s++){let o=s/i*Math.PI*2,a=(s+1)/i*Math.PI*2;this.line([t.x+Math.sin(o)*e,t.z+Math.cos(o)*e],[t.x+Math.sin(a)*e,t.z+Math.cos(a)*e],t.y,n)}}line(t,e,n,i){if(!(this.n+2>$h))for(let[s,o]of[t,e])this.place.setXYZ(this.n,s,n+.07,o),this.colour.setXYZ(this.n,...i),this.n++}};var v_=new I(-.55,.62,-.62).normalize(),x_=Math.PI,y_=`uniform sampler2D tMirror;
uniform mat4 mirrorM;
uniform float mirrorK;
float puddle, slab;
vec2 tiltOf;
float hash21(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
// Rings from raindrops. Returns the slope of the water.
vec2 drops(vec2 p, float t) {
  vec2 sum = vec2(0.);
  for (int i = 0; i < 2; i++) {
    vec2 q = p * (1.7 + float(i) * .9) + float(i) * 7.3;
    vec2 cell = floor(q);
    float seed = hash21(cell + float(i) * 31.);
    float life = fract(t * (.7 + .5 * seed) + seed * 9.);
    vec2 at = q - cell - .5 - (vec2(hash21(cell + 3.1), hash21(cell + 8.7)) - .5) * .5;
    float r = length(at);
    float wave = sin((r - life * .5) * 60.) * smoothstep(.07, 0., abs(r - life * .5)) * (1. - life);
    sum += at / max(r, .01) * wave;
  }
  return sum;
}
`;function __(r){let t=D.arena.radius.toFixed(2);return Mi(new sn({roughness:.9}),{key:"arena-night-floor",uniforms:r,fPars:y_,fMap:`{
      vec2 q = wPos.xz;
      float r = length(q);
      float n = texture2D(tNoise2, q * .045).r, m = texture2D(tNoise2, q * .31).g, f = texture2D(tNoise2, q * 1.3).r;
      vec3 stone = mix(vec3(.085, .09, .10), vec3(.17, .165, .16), n) * (.55 + .7 * m);
      float ring = floor(r / 2.5);
      float parts = max(6., floor(ring * 6.));
      float turn = (atan(q.x, q.y) / 6.2832 + ring * .037) * parts;
      float gapR = (.5 - abs(fract(r / 2.5) - .5)) * 2.5, gapT = (.5 - abs(fract(turn) - .5)) * 6.2832 * r / parts;
      float gap = smoothstep(.015, .055, min(gapR, gapT) - .02 * (f - .5));
      slab = fract(sin(ring * 17. + floor(turn) * 5.3) * 43.7);
      stone *= mix(.3, 1., gap) * (.72 + .5 * slab);
      float inside = 1. - smoothstep(${t}, ${t} + .5, r + (m - .5) * .8);
      vec3 mud = mix(vec3(.035, .03, .026), vec3(.075, .062, .05), n) * (.6 + .6 * m);
      vec3 c = mix(mud, stone, inside);
      // an old circle of bronze in the stone
      float inlay = smoothstep(.09, .05, abs(r - 5.)) + smoothstep(.04, .02, abs(r - 5.35)) + smoothstep(.12, .07, abs(r - ${t} + .6));
      float star = abs(fract(atan(q.x, q.y) / 6.2832 * 8.) - .5);
      inlay += smoothstep(.05, .02, abs(star - .5) * r * .78) * step(1.2, r) * step(r, 5.);
      inlay = clamp(inlay, 0., 1.) * smoothstep(.25, .5, m + .15);
      c = mix(c, vec3(.34, .235, .11), inlay * .8);
      float low = texture2D(tNoise2, q * .028 + .37).g * .65 + n * .35 + (1. - gap) * .12 - slab * .05;
      puddle = smoothstep(.47, .60, low) * .93 + .07;
      puddle = mix(puddle, max(puddle, .3), 1. - inside);
      tiltOf = (vec2(m, texture2D(tNoise2, q * .31 + .5).g) - .5) * (.05 + .16 * (1. - puddle)) + drops(q, uTime) * .06 * puddle;
      tiltOf += (vec2(slab, fract(slab * 7.)) - .5) * .035 * (1. - puddle);
      diffuseColor.rgb = mix(c, c * .42, puddle);
    }`,fRough:"roughnessFactor = mix(.62, .17, puddle);",trans:"reflectedLight.directSpecular *= .35;",fNormal:"normal = normalize(normal + (viewMatrix * vec4(tiltOf.x, 0., tiltOf.y, 0.)).xyz);",fEmis:`{
      vec4 at = mirrorM * vec4(wPos.x, 0., wPos.z, 1.);
      vec2 u = at.xy / at.w + tiltOf * vec2(.55, .9);
      vec3 see = normalize(cameraPosition - wPos);
      float grazing = pow(1. - clamp(see.y, 0., 1.), 4.);
      float blur = mix(.012, .0012, puddle);
      vec3 seen = vec3(0.);
      for (int i = 0; i < 5; i++) seen += texture2D(tMirror, u + vec2(float(i - 2) * .35, float(i - 2)) * blur).rgb;
      totalEmissiveRadiance += min(seen * .2, vec3(2.6)) * mirrorK * mix(.05 + .22 * grazing, .16 + .84 * grazing, puddle);
    }`})}function M_(){let r=Yn(5),t=[],e=[],n=[],i=(g,v,m=1)=>{let p=g.index?g.toNonIndexed():g;p.applyMatrix4(v),p.computeVertexNormals(),t.push(...p.attributes.position.array),e.push(...p.attributes.normal.array);for(let x=0;x<p.attributes.position.count;x++)n.push(m)},s=new At,o=new be,a=(g,v,m,p,x,_=0,y=0,A=1)=>i(g,s.compose(new I(v,m,p),o.setFromEuler(new nn(_,x,y,"YXZ")),new I(1,1,1)),A),c=(g,v)=>[Math.sin(g)*v,Math.cos(g)*v],l=(g,v,m,p)=>{let x=0;for(a(new fn(p*3,.5,p*3),g,.25,v,r()*.2),x=.5;x<m;){let _=1.3+r()*.5;a(new ps(p*.96,p,_,12),g+(r()-.5)*.06,x+_/2,v+(r()-.5)*.06,r()*6),x+=_}return x},u=D.arena.radius+5,f=18,d=[];for(let g=0;g<f;g++){let v=(g+.5)/f*Math.PI*2,[m,p]=c(v,u),x=r()>.42,_=l(m,p,x?9.5:2+r()*4.5,.85);if(d.push(x?_:0),!x)for(let y=0;y<3;y++){let[A,S]=c(v+(r()-.5)*.2,u+1.5+r()*5);a(new ps(.8,.82,1.2+r(),12),A,.65,S,r()*6,Math.PI/2,r())}}for(let g=0;g<f;g++){let v=(g+1)%f;if(!d[g]||!d[v])continue;let m=(g+1)/f*Math.PI*2,[p,x]=c(m,u*Math.cos(Math.PI/f)),_=Math.max(d[g],d[v]);a(new fn(2*u*Math.sin(Math.PI/f)+2.2,1.1,2),p,_+.5,x,m),a(new fn(2*u*Math.sin(Math.PI/f)+2.8,.4,2.5),p,_+1.25,x,m)}for(let g=0;g<4;g++){let v=u+6+g*2.4,m=48;for(let p=0;p<m;p++){if(r()<.1+g*.05)continue;let x=p/m*Math.PI*2,[_,y]=c(x,v);a(new fn(2*Math.PI*v/m-.06,1.1+g*1.1,2.5),_,(1.1+g*1.1)/2-.05-r()*.12,y,x,(r()-.5)*.02,(r()-.5)*.02)}}for(let g=0;g<90;g++){let[v,m]=c(r()*7,D.arena.radius+1.5+r()*9),p=.2+r()*.75;a(new pa(p,0),v,p*.4,m,r()*6,r()*6,r()*6)}let h=new oe;return h.setAttribute("position",new se(t,3)),h.setAttribute("normal",new se(e,3)),h}var w_=()=>Mi(new sn({roughness:.85}),{key:"arena-night-stone",fMap:`{
      vec2 q = wPos.xz * .5 + wPos.y * vec2(.31, .43);
      float n = texture2D(tNoise2, q * .22).r, m = texture2D(tNoise2, vec2(atan(wPos.x, wPos.z) * 6., wPos.y * .35)).g;
      float run = texture2D(tNoise2, vec2(atan(wPos.x, wPos.z) * 14., wPos.y * .06)).r;
      vec3 c = mix(vec3(.10, .10, .105), vec3(.21, .195, .175), n) * (.55 + .7 * m);
      c *= mix(.55, 1., smoothstep(.35, .6, run));
      c = mix(c, vec3(.05, .065, .04), smoothstep(.55, .75, m) * smoothstep(3., .0, wPos.y) * .7);
      diffuseColor.rgb = c;
    }`,fRough:"roughnessFactor = mix(.85, .4, uWet * smoothstep(.4, .7, texture2D(tNoise2, wPos.xz * .2 + wPos.y * .3).g));"});function b_(){let r=Yn(9),t=[],e=[],n=(f,d,h,g,v=g,m=g)=>{t.push(...f,...d,...h),e.push(...g,...v,...m)};[[900,210,.03],[620,120,.02],[380,52,.012]].forEach(([f,d,h],g)=>{let m=Array.from({length:161},(p,x)=>{let _=x/160*Math.PI*2,y=0;for(let A=1;A<6;A++)y+=Math.abs(Math.sin(_*(3+g)*A*1.7+A*2.3+g*5))/A;return d*(.15+.36*y)*(.85+.3*r())});m[160]=m[0];for(let p=0;p<160;p++){let x=p/160*Math.PI*2,_=(p+1)/160*Math.PI*2,y=R=>Math.max(0,Math.cos(R-x_))**6,A=R=>[h*(.8+2.6*y(R)),h*(1+.75*y(R)),h*1.7],S=(R,w)=>[Math.sin(R)*f,w,Math.cos(R)*f],T=R=>A(R).map(w=>w*2.2);n(S(x,-20),S(_,-20),S(_,m[p+1]),T(x),T(_),A(_)),n(S(x,-20),S(_,m[p+1]),S(x,m[p]),T(x),A(_),A(x))}});let i=(f,d,h,g,v,m)=>{let p=[.01*m,.009*m,.013*m],x=[.1*m,.032*m,.012*m];n([f-h/2,d,v],[f+h/2,d,v],[f+h/2,d+g,v],x,x,p),n([f-h/2,d,v],[f+h/2,d+g,v],[f-h/2,d+g,v],x,p,p)},s=[],o=(f,d,h,g)=>{i(f,0,h,d,g,1),i(f,d,h*1.35,h*.35,g,1),n([f-h*.75,d+h*.35,g],[f+h*.75,d+h*.35,g],[f,d+h*2.1,g],[.008,.007,.011]);for(let v=0;v<5;v++)r()<.7&&s.push([f+(r()-.5)*h*.6,d*(.35+.6*r()),g+.6])},a=-250;for(let f=0;f<14;f++)i(-118+f*18,0,19,24+r()*9+(6-Math.abs(f-6.5))*2.4,a,1);[[-104,46,11],[-70,58,12],[-34,74,13],[0,118,17],[24,88,12],[52,66,13],[88,52,12],[116,40,10]].forEach(([f,d,h])=>o(f,d,h,a+1));for(let[f,d,h]of s){let g=[5,1.9,.5],v=.55;n([f-v,d,h],[f+v,d,h],[f+v,d+v*2.6,h],g),n([f-v,d,h],[f+v,d+v*2.6,h],[f-v,d+v*2.6,h],g)}let c=new oe;c.setAttribute("position",new se(t,3)),c.setAttribute("color",new se(e,3));let l=new Ot({uniforms:{uFlash:Tt.uFlash},vertexShader:"attribute vec3 color;varying vec3 vC;void main(){vC=color;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 vC;uniform float uFlash;void main(){gl_FragColor=vec4(vC*(1.+uFlash*1.5),1.);}",side:ie}),u=new It(c,l);return u.frustumCulled=!1,u}function vp(r){let{engine:t}=r,e=new Xn(new Uint16Array([Ih.toHalfFloat(-900)]),1,1,ur,mn);e.needsUpdate=!0,Tt.tHorizon.value=e,Tt.uSunDir.value.copy(v_),Tt.uSunCol.value.setRGB(.52,.68,1),Tt.uSunI.value=.62,Tt.uAmb.value.setRGB(.075,.1,.165),Tt.uStorm.value=.55,Tt.uWet.value=1;let n=new Je(4,4,{type:mn,minFilter:xe,magFilter:xe}),i={tMirror:{value:n.texture},mirrorM:{value:new At},mirrorK:{value:0}},s=new It(new da(420,96).rotateX(-Math.PI/2),__(i));s.receiveShadow=!0;let o=new It(M_(),w_());o.castShadow=o.receiveShadow=!0,o.frustumCulled=!1,t.scene.add(s,o,b_()),r.torchAt=[];let a=Mi(new sn({color:2761504,roughness:.45,metalness:.8}),{key:"arena-bowl"}),c=12,l=new fs(new ps(.62,.24,.5,10),a,c),u=new fs(new ps(.09,.26,1.7,7),a,c),f=new At;for(let T=0;T<c;T++){let R=(T+.5)/c*Math.PI*2,w=Math.sin(R)*(D.arena.radius+1.4),M=Math.cos(R)*(D.arena.radius+1.4);u.setMatrixAt(T,f.makeTranslation(w,.85,M)),l.setMatrixAt(T,f.makeTranslation(w,1.85,M)),r.torchAt.push([w,2.02,M])}for(let T of[l,u])T.castShadow=!0,T.frustumCulled=!1;t.scene.add(l,u);let d=new Da(t),h=new Re,g=new I,v=new I,m=new I,p=new I,x=new At().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_=[s,d.m];function y(T){let R=Math.max(4,t.w>>1),w=Math.max(4,t.h>>1);(n.width!==R||n.height!==w)&&n.setSize(R,w),T.updateMatrixWorld(),T.getWorldDirection(m),p.set(0,1,0).applyQuaternion(T.quaternion),h.up.set(p.x,-p.y,p.z),h.position.set(T.position.x,-T.position.y,T.position.z),h.lookAt(h.position.x+m.x,h.position.y-m.y,h.position.z+m.z),h.projectionMatrix.copy(T.projectionMatrix),h.projectionMatrixInverse.copy(T.projectionMatrixInverse),h.updateMatrixWorld(),i.mirrorM.value.copy(x).multiply(h.projectionMatrix).multiply(h.matrixWorldInverse);let{r:M}=t,P=M.shadowMap.autoUpdate;M.shadowMap.autoUpdate=!1;for(let L of _)L.visible=!1;M.setRenderTarget(n),M.setClearColor(0,1),M.clear(),M.render(t.scene,h);for(let L of _)L.visible=!0;M.setRenderTarget(null),M.shadowMap.autoUpdate=P,i.mirrorK.value=1}let A=0,S=4;return{hidden:_,strike(T=.7,R=null,w=null){A=Math.max(A,T);let M=Math.random()*6.28,P=R===null?260:30;Tt.uFlashPos.value.set(R===null?Math.sin(M)*P:R,R===null?130:46,w===null?Math.cos(M)*P:w)},draw(T,R){S-=T,S<0&&(S=5+Math.random()*9,this.strike(.35+Math.random()*.4),r.audio?.thunder?.({x:Tt.uFlashPos.value.x,y:60,z:Tt.uFlashPos.value.z},.25,.8)),A*=Math.exp(-T*7),A<.004&&(A=0);let w=Tt.uTime.value;Tt.uFlash.value=A*(A>.05?.75+.45*Math.sin(w*88)*Math.sin(w*47):1),T>0&&v.copy(R.position).sub(g).divideScalar(T).clampLength(0,14),g.copy(R.position),d.set(.62,v),t.q>=1&&y(R)}}}function Jh(r,t){if(t===wd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(t===Jr||t===Sa){let e=r.getIndex();if(e===null){let o=[],a=r.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);r.setIndex(o),e=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=e.count-2,i=[];if(t===Jr)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),r}var Tc=class extends _i{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new ru(e)}),this.register(function(e){return new ou(e)}),this.register(function(e){return new mu(e)}),this.register(function(e){return new gu(e)}),this.register(function(e){return new vu(e)}),this.register(function(e){return new cu(e)}),this.register(function(e){return new lu(e)}),this.register(function(e){return new hu(e)}),this.register(function(e){return new uu(e)}),this.register(function(e){return new su(e)}),this.register(function(e){return new fu(e)}),this.register(function(e){return new au(e)}),this.register(function(e){return new pu(e)}),this.register(function(e){return new du(e)}),this.register(function(e){return new nu(e)}),this.register(function(e){return new xu(e)}),this.register(function(e){return new yu(e)})}load(t,e,n,i){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Wi.extractUrlBase(t);o=Wi.resolveURL(l,this.path)}else o=Wi.extractUrlBase(t);this.manager.itemStart(t);let a=function(l){i?i(l):console.error(l),s.manager.itemError(t),s.manager.itemEnd(t)},c=new $r(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(l){try{s.parse(l,o,function(u){e(u),s.manager.itemEnd(t)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let s,o={},a={},c=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===wp){try{o[Kt.KHR_BINARY_GLTF]=new _u(t)}catch(f){i&&i(f);return}s=JSON.parse(o[Kt.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Au(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let f=this.pluginCallbacks[u](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let f=s.extensionsUsed[u],d=s.extensionsRequired||[];switch(f){case Kt.KHR_MATERIALS_UNLIT:o[f]=new iu;break;case Kt.KHR_DRACO_MESH_COMPRESSION:o[f]=new Mu(s,this.dracoLoader);break;case Kt.KHR_TEXTURE_TRANSFORM:o[f]=new wu;break;case Kt.KHR_MESH_QUANTIZATION:o[f]=new bu;break;default:d.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(t,e){let n=this;return new Promise(function(i,s){n.parse(t,e,i,s)})}};function S_(){let r={};return{get:function(t){return r[t]},add:function(t,e){r[t]=e},remove:function(t){delete r[t]},removeAll:function(){r={}}}}var Kt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},nu=class{constructor(t){this.parser=t,this.name=Kt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){let s=e[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,i=e.cache.get(n);if(i)return i;let s=e.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t],l,u=new Ct(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Ve);let f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new hr(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new _a(u),l.distance=f;break;case"spot":l=new ya(u),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Ri(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=e.createUniqueName(c.name||"light_"+t),i=Promise.resolve(l),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,s=n.json.nodes[t],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(e.cache,a,c)})}},iu=class{constructor(){this.name=Kt.KHR_MATERIALS_UNLIT}getMaterialType(){return Wn}extendParams(t,e,n){let i=[];t.color=new Ct(1,1,1),t.opacity=1;let s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],Ve),t.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",s.baseColorTexture,Ne))}return Promise.all(i)}},su=class{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(e.emissiveIntensity=s),Promise.resolve()}},ru=class{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Rt(a,a)}return Promise.all(s)}},ou=class{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_DISPERSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return e.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},au=class{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},cu=class{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_SHEEN}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];e.sheenColor=new Ct(0,0,0),e.sheenRoughness=0,e.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],Ve)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,Ne)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},lu=class{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},hu=class{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_VOLUME}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return e.attenuationColor=new Ct().setRGB(a[0],a[1],a[2],Ve),Promise.all(s)}},uu=class{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_IOR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return e.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},fu=class{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_SPECULAR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return e.specularColor=new Ct().setRGB(a[0],a[1],a[2],Ve),o.specularColorTexture!==void 0&&s.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,Ne)),Promise.all(s)}},du=class{constructor(t){this.parser=t,this.name=Kt.EXT_MATERIALS_BUMP}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(s)}},pu=class{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},mu=class{constructor(t){this.parser=t,this.name=Kt.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,o)}},gu=class{constructor(t){this.parser=t,this.name=Kt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;let o=s.extensions[e],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},vu=class{constructor(t){this.parser=t,this.name=Kt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;let o=s.extensions[e],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},xu=class{constructor(t){this.name=Kt.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,u=i.count,f=i.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,f,d,i.mode,i.filter).then(function(h){return h.buffer}):o.ready.then(function(){let h=new ArrayBuffer(u*f);return o.decodeGltfBuffer(new Uint8Array(h),u,f,d,i.mode,i.filter),h})})}else return null}},yu=class{constructor(t){this.name=Kt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=e.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==Tn.TRIANGLES&&l.mode!==Tn.TRIANGLE_STRIP&&l.mode!==Tn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(l=>{let u=l.pop(),f=u.isGroup?u.children:[u],d=l[0].count,h=[];for(let g of f){let v=new At,m=new I,p=new be,x=new I(1,1,1),_=new fs(g.geometry,g.material,d);for(let y=0;y<d;y++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,y),c.SCALE&&x.fromBufferAttribute(c.SCALE,y),_.setMatrixAt(y,v.compose(m,p,x));for(let y in c)if(y==="_COLOR_0"){let A=c[y];_.instanceColor=new dn(A.array,A.itemSize,A.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,c[y]);ye.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),h.push(_)}return u.isGroup?(u.clear(),u.add(...h),u):h[0]}))}},wp="glTF",go=12,xp={JSON:1313821514,BIN:5130562},_u=class{constructor(t){this.name=Kt.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,go),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==wp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-go,s=new DataView(t,go),o=0;for(;o<i;){let a=s.getUint32(o,!0);o+=4;let c=s.getUint32(o,!0);if(o+=4,c===xp.JSON){let l=new Uint8Array(t,go+o,a);this.content=n.decode(l)}else if(c===xp.BIN){let l=go+o;this.body=t.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Mu=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Kt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,i=this.dracoLoader,s=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let f=Tu[u]||u.toLowerCase();a[f]=o[u]}for(let u in t.attributes){let f=Tu[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[t.attributes[u]],h=Tr[d.componentType];l[f]=h.name,c[f]=d.normalized===!0}}return e.getDependency("bufferView",s).then(function(u){return new Promise(function(f,d){i.decodeDracoFile(u,function(h){for(let g in h.attributes){let v=h.attributes[g],m=c[g];m!==void 0&&(v.normalized=m)}f(h)},a,l,Ve,d)})})}},wu=class{constructor(){this.name=Kt.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}},bu=class{constructor(){this.name=Kt.KHR_MESH_QUANTIZATION}},Ec=class extends Hi{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[s+o];return e}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=i-e,f=(n-e)/u,d=f*f,h=d*f,g=t*l,v=g-l,m=-2*h+3*d,p=h-d,x=1-m,_=p-d+f;for(let y=0;y!==a;y++){let A=o[v+y+a],S=o[v+y+c]*u,T=o[g+y+a],R=o[g+y]*u;s[y]=x*A+_*S+m*T+p*R}return s}},T_=new be,Su=class extends Ec{interpolate_(t,e,n,i){let s=super.interpolate_(t,e,n,i);return T_.fromArray(s).normalize().toArray(s),s}},Tn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Tr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},yp={9728:Oe,9729:xe,9984:Mh,9985:zr,9986:Gs,9987:cn},_p={33071:ui,33648:Vr,10497:ln},Qh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Tu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Zi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},E_={CUBICSPLINE:void 0,LINEAR:er,STEP:tr},tu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function A_(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new sn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Gn})),r.DefaultMaterial}function Ts(r,t,e){for(let n in e.extensions)r[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Ri(r,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(r.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function R_(r,t,e){let n=!1,i=!1,s=!1;for(let l=0,u=t.length;l<u;l++){let f=t[l];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(i=!0),f.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let o=[],a=[],c=[];for(let l=0,u=t.length;l<u;l++){let f=t[l];if(n){let d=f.POSITION!==void 0?e.getDependency("accessor",f.POSITION):r.attributes.position;o.push(d)}if(i){let d=f.NORMAL!==void 0?e.getDependency("accessor",f.NORMAL):r.attributes.normal;a.push(d)}if(s){let d=f.COLOR_0!==void 0?e.getDependency("accessor",f.COLOR_0):r.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],f=l[1],d=l[2];return n&&(r.morphAttributes.position=u),i&&(r.morphAttributes.normal=f),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function C_(r,t){if(r.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)r.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(r.morphTargetInfluences.length===e.length){r.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)r.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function I_(r){let t,e=r.extensions&&r.extensions[Kt.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+eu(e.attributes):t=r.indices+":"+eu(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)t+=":"+eu(r.targets[n]);return t}function eu(r){let t="",e=Object.keys(r).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+r[e[n]]+";";return t}function Eu(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function P_(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var L_=new At,Au=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new S_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new va(this.options.manager):this.textureLoader=new Ma(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new $r(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Ts(s,a,i),Ri(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=e.length;i<s;i++){let o=e[i].joints;for(let a=0,c=o.length;a<c;a++)t[o[a]].isBone=!0}for(let i=0,s=t.length;i<s;i++){let o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let i=n.clone(),s=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())s(u,a.children[l])};return s(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let i=t(e[n]);if(i)return i}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let i=0;i<e.length;i++){let s=t(e[i]);s&&n.push(s)}return n}getDependency(t,e){let n=t+":"+e,i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(s,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[Kt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,o){n.load(Wi.resolveURL(e.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let i=e.byteLength||0,s=e.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(t){let e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){let o=Qh[i.type],a=Tr[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new zt(l,o,c))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],c=Qh[i.type],l=Tr[i.componentType],u=l.BYTES_PER_ELEMENT,f=u*c,d=i.byteOffset||0,h=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,v,m;if(h&&h!==f){let p=Math.floor(d/h),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,_=e.cache.get(x);_||(v=new l(a,p*h,i.count*h/u),_=new Yr(v,h/u),e.cache.add(x,_)),m=new Kr(_,c,d%h/u,g)}else a===null?v=new l(i.count*c):v=new l(a,d,i.count*c),m=new zt(v,c,g);if(i.sparse!==void 0){let p=Qh.SCALAR,x=Tr[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,A=new x(o[1],_,i.sparse.count*p),S=new l(o[2],y,i.sparse.count*c);a!==null&&(m=new zt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,R=A.length;T<R;T++){let w=A[T];if(m.setX(w,S[T*c]),c>=2&&m.setY(w,S[T*c+1]),c>=3&&m.setZ(w,S[T*c+2]),c>=4&&m.setW(w,S[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(t){let e=this.json,n=this.options,s=e.textures[t].source,o=e.images[s],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(t,s,a)}loadTextureImage(t,e,n){let i=this,s=this.json,o=s.textures[t],a=s.images[e],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(e,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(s.samplers||{})[o.sampler]||{};return u.magFilter=yp[d.magFilter]||xe,u.minFilter=yp[d.minFilter]||cn,u.wrapS=_p[d.wrapS]||ln,u.wrapT=_p[d.wrapT]||ln,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Oe&&u.minFilter!==xe,i.associations.set(u,{textures:t}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(t,e){let n=this,i=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(f=>f.clone());let o=i.images[t],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(f){l=!0;let d=new Blob([f],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(f){return new Promise(function(d,h){let g=d;e.isImageBitmapLoader===!0&&(g=function(v){let m=new Be(v);m.needsUpdate=!0,d(m)}),e.load(Wi.resolveURL(f,s.path),g,void 0,h)})}).then(function(f){return l===!0&&a.revokeObjectURL(c),Ri(f,o),f.userData.mimeType=o.mimeType||P_(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[t]=u,u}assignTexture(t,e,n,i){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[Kt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Kt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=s.associations.get(o);o=s.extensions[Kt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){let e=t.geometry,n=t.material,i=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Zr,un.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(t.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new ds,un.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),s&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}t.material=n}getMaterialType(){return sn}loadMaterial(t){let e=this,n=this.json,i=this.extensions,s=n.materials[t],o,a={},c=s.extensions||{},l=[];if(c[Kt.KHR_MATERIALS_UNLIT]){let f=i[Kt.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),l.push(f.extendParams(a,s,e))}else{let f=s.pbrMetallicRoughness||{};if(a.color=new Ct(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){let d=f.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Ve),a.opacity=d[3]}f.baseColorTexture!==void 0&&l.push(e.assignTexture(a,"map",f.baseColorTexture,Ne)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(e.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),l.push(e.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,a)})))}s.doubleSided===!0&&(a.side=ie);let u=s.alphaMode||tu.OPAQUE;if(u===tu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===tu.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Wn&&(l.push(e.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new Rt(1,1),s.normalTexture.scale!==void 0)){let f=s.normalTexture.scale;a.normalScale.set(f,f)}if(s.occlusionTexture!==void 0&&o!==Wn&&(l.push(e.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Wn){let f=s.emissiveFactor;a.emissive=new Ct().setRGB(f[0],f[1],f[2],Ve)}return s.emissiveTexture!==void 0&&o!==Wn&&l.push(e.assignTexture(a,"emissiveMap",s.emissiveTexture,Ne)),Promise.all(l).then(function(){let f=new o(a);return s.name&&(f.name=s.name),Ri(f,s),e.associations.set(f,{materials:t}),s.extensions&&Ts(i,f,s),f})}createUniqueName(t){let e=ve.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[Kt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(c){return Mp(c,a,e)})}let o=[];for(let a=0,c=t.length;a<c;a++){let l=t[a],u=I_(l),f=i[u];if(f)o.push(f.promise);else{let d;l.extensions&&l.extensions[Kt.KHR_DRACO_MESH_COMPRESSION]?d=s(l):d=Mp(new oe,l,e),i[u]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(t){let e=this,n=this.json,i=this.extensions,s=n.meshes[t],o=s.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?A_(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],f=[];for(let h=0,g=u.length;h<g;h++){let v=u[h],m=o[h],p,x=l[h];if(m.mode===Tn.TRIANGLES||m.mode===Tn.TRIANGLE_STRIP||m.mode===Tn.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new ls(v,x):new It(v,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Tn.TRIANGLE_STRIP?p.geometry=Jh(p.geometry,Sa):m.mode===Tn.TRIANGLE_FAN&&(p.geometry=Jh(p.geometry,Jr));else if(m.mode===Tn.LINES)p=new cr(v,x);else if(m.mode===Tn.LINE_STRIP)p=new ar(v,x);else if(m.mode===Tn.LINE_LOOP)p=new ua(v,x);else if(m.mode===Tn.POINTS)p=new fa(v,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&C_(p,s),p.name=e.createUniqueName(s.name||"mesh_"+t),Ri(p,s),m.extensions&&Ts(i,p,m),e.assignFinalMaterial(p),f.push(p)}for(let h=0,g=f.length;h<g;h++)e.associations.set(f[h],{meshes:t,primitives:h});if(f.length===1)return s.extensions&&Ts(i,f[0],s),f[0];let d=new Ke;s.extensions&&Ts(i,d,s),e.associations.set(d,{meshes:t});for(let h=0,g=f.length;h<g;h++)d.add(f[h]);return d})}loadCamera(t){let e,n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Re(Td.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new qn(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Ri(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let i=0,s=e.joints.length;i<s;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),o=i,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let f=o[l];if(f){a.push(f);let d=new At;s!==null&&d.fromArray(s.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[l])}return new us(a,c)})}loadAnimation(t){let e=this.json,n=this,i=e.animations[t],s=i.name?i.name:"animation_"+t,o=[],a=[],c=[],l=[],u=[];for(let f=0,d=i.channels.length;f<d;f++){let h=i.channels[f],g=i.samplers[h.sampler],v=h.target,m=v.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,x=i.parameters!==void 0?i.parameters[g.output]:g.output;v.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",x)),l.push(g),u.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(f){let d=f[0],h=f[1],g=f[2],v=f[3],m=f[4],p=[];for(let x=0,_=d.length;x<_;x++){let y=d[x],A=h[x],S=g[x],T=v[x],R=m[x];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let w=n._createAnimationTracks(y,A,S,T,R);if(w)for(let M=0;M<w.length;M++)p.push(w[M])}return new ga(s,void 0,p)})}createNodeMesh(t){let e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(t){let e=this.json,n=this,i=e.nodes[t],s=n._loadNodeShallow(t),o=[],a=i.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),c]).then(function(l){let u=l[0],f=l[1],d=l[2];d!==null&&u.traverse(function(h){h.isSkinnedMesh&&h.bind(d,L_)});for(let h=0,g=f.length;h<g;h++)u.add(f[h]);return u})}_loadNodeShallow(t){let e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let s=e.nodes[t],o=s.name?i.createUniqueName(s.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(t)});return c&&a.push(c),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(t)}).forEach(function(l){a.push(l)}),this.nodeCache[t]=Promise.all(a).then(function(l){let u;if(s.isBone===!0?u=new hs:l.length>1?u=new Ke:l.length===1?u=l[0]:u=new ye,u!==l[0])for(let f=0,d=l.length;f<d;f++)u.add(l[f]);if(s.name&&(u.userData.name=s.name,u.name=o),Ri(u,s),s.extensions&&Ts(n,u,s),s.matrix!==void 0){let f=new At;f.fromArray(s.matrix),u.applyMatrix4(f)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);return i.associations.has(u)||i.associations.set(u,{}),i.associations.get(u).nodes=t,u}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],i=this,s=new Ke;n.name&&(s.name=i.createUniqueName(n.name)),Ri(s,n),n.extensions&&Ts(e,s,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,f=c.length;u<f;u++)s.add(c[u]);let l=u=>{let f=new Map;for(let[d,h]of i.associations)(d instanceof un||d instanceof Be)&&f.set(d,h);return u.traverse(d=>{let h=i.associations.get(d);h!=null&&f.set(d,h)}),f};return i.associations=l(s),s})}_createAnimationTracks(t,e,n,i,s){let o=[],a=t.name?t.name:t.uuid,c=[];Zi[s.path]===Zi.weights?t.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(Zi[s.path]){case Zi.weights:l=vi;break;case Zi.rotation:l=xi;break;case Zi.position:case Zi.scale:l=yi;break;default:n.itemSize===1?l=vi:l=yi;break}let u=i.interpolation!==void 0?E_[i.interpolation]:er,f=this._getArrayFromAccessor(n);for(let d=0,h=c.length;d<h;d++){let g=new l(c[d]+"."+Zi[s.path],e.array,f,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=Eu(e.constructor),i=new Float32Array(e.length);for(let s=0,o=e.length;s<o;s++)i[s]=e[s]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let i=this instanceof xi?Su:Ec;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function D_(r,t,e){let n=t.attributes,i=new wn;if(n.POSITION!==void 0){let a=e.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),a.normalized){let u=Eu(Tr[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=t.targets;if(s!==void 0){let a=new I,c=new I;for(let l=0,u=s.length;l<u;l++){let f=s[l];if(f.POSITION!==void 0){let d=e.json.accessors[f.POSITION],h=d.min,g=d.max;if(h!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(h[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(h[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(h[2]),Math.abs(g[2]))),d.normalized){let v=Eu(Tr[d.componentType]);c.multiplyScalar(v)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;let o=new hn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function Mp(r,t,e){let n=t.attributes,i=[];function s(o,a){return e.getDependency("accessor",o).then(function(c){r.setAttribute(a,c)})}for(let o in n){let a=Tu[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(t.indices!==void 0&&!r.index){let o=e.getDependency("accessor",t.indices).then(function(a){r.setIndex(a)});i.push(o)}return Zt.workingColorSpace!==Ve&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Zt.workingColorSpace}" not supported.`),Ri(r,t),D_(r,t,e),Promise.all(i).then(function(){return t.targets!==void 0?R_(r,t.targets,e):r})}function bp(r){let t=new Map,e=new Map,n=r.clone();return Sp(r,n,function(i,s){t.set(s,i),e.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let s=i,o=t.get(i),a=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=a.map(function(c){return e.get(c)}),s.bind(s.skeleton,s.bindMatrix)}),n}function Sp(r,t,e){e(r,t);for(let n=0;n<r.children.length;n++)Sp(r.children[n],t.children[n],e)}var Ac={mage:{sweepRight:["2H_Melee_Attack_Spin",.8,.8,.6,0],sweepLeft:["2H_Melee_Attack_Slice",.2,.34,.46,1.1],whirl:["2H_Melee_Attack_Spinning",0,.02,.6,.66],thrust:["2H_Melee_Attack_Stab",.07,.34,.45,1.45],raise:["2H_Melee_Attack_Chop",.93,.9,.66,.1],slam:["2H_Melee_Attack_Chop",.4,.68,.87,1.5],spin:["2H_Melee_Attack_Spin",.45,.62,1.3,2.3],burst:["Spellcast_Summon",2,2.4,3.1,4.2],finish:["1H_Melee_Attack_Jump_Chop",.1,.68,.79,1.33],cast:["Spellcast_Shoot",.1,.22,.4,.9],parry:["Block_Attack",.2,.33,.5,.9]},captain:{sweepRight:["1H_Melee_Attack_Slice_Horizontal",.4,.38,.17,0],sweepLeft:["1H_Melee_Attack_Slice_Diagonal",.1,.34,.47,1],slam:["1H_Melee_Attack_Chop",.1,.54,.62,1.05],chop:["1H_Melee_Attack_Chop",.1,.54,.62,1.05],thrust:["1H_Melee_Attack_Stab",.07,.34,.45,1.5],stab:["1H_Melee_Attack_Stab",.07,.34,.45,1.5],spin:["2H_Melee_Attack_Spin",.2,.62,1.3,2.3],charge:["Block_Attack",0,.3,.5,1.05],leap:["1H_Melee_Attack_Jump_Chop",0,.68,.79,1.33],shout:["Taunt_Longer",1.05,1.45,2,2.8]}},Ru=.19,Cu={mage:{idle:["2H_Melee_Idle"],walk:["Walking_A",.9],run:["Running_A",2.8],back:["Walking_Backwards",.9],left:["Running_Strafe_Left",2.6],right:["Running_Strafe_Right",2.6],ward:["Blocking"],step:["2H_Melee_Attack_Slice",.3,.9],call:["Spellcast_Raise",.6,1.6],stagger:["Hit_A"],stunned:["Hit_B"],dead:["Death_A"]},captain:{idle:["Idle_Combat"],walk:["Walking_D_Skeletons",.8],run:["Running_A",2.8],back:["Walking_Backwards",.9],left:["Running_Strafe_Left",2.6],right:["Running_Strafe_Right",2.6],ward:["Blocking"],stagger:["Hit_B"],stunned:["Hit_B"],dead:["Death_B"]}};var N_="assets/combat/",U_=/^(upperleg|lowerleg|foot|toes)/,k_=1.7,vo={};async function Tp(r){let t=sp(r),e=new Tc,n=["mage","captain","clips"],i=await Promise.all(n.map(s=>e.loadAsync(`${N_}${s}.glb`)));n.forEach((s,o)=>vo[s]=i[o]),await t,vo.byName=new Map(vo.clips.animations.map(s=>[s.name,s]))}var Iu=class{constructor(t){this.bones=new Map,t.traverse(e=>{e.isBone&&this.bones.set(e.name,{bone:e,legs:U_.test(e.name),turn:e.quaternion.clone(),place:e.position.clone(),oldTurn:e.quaternion.clone(),oldPlace:e.position.clone()})}),this.readers=new Map,this.q=new be}reader(t){if(!this.readers.has(t)){let e=vo.byName.get(t),n=e.tracks.map(i=>{let s=i.name.lastIndexOf(".");return{to:this.bones.get(i.name.slice(0,s)),turns:i.name.endsWith("quaternion"),at:i.createInterpolant()}});this.readers.set(t,{length:e.duration,tracks:n.filter(i=>i.to)})}return this.readers.get(t)}read(t,e,n="all",i=!1){let{length:s,tracks:o}=this.reader(t),a=i?(e%s+s)%s:dt(e,0,s);for(let{to:c,turns:l,at:u}of o){if(n!=="all"&&c.legs!==(n==="legs"))continue;let f=u.evaluate(a);l?c.turn.set(f[0],f[1],f[2],f[3]):c.place.set(f[0],f[1],f[2])}}hold(){for(let t of this.bones.values())t.oldTurn.copy(t.bone.quaternion),t.oldPlace.copy(t.bone.position)}show(t){for(let e of this.bones.values())e.bone.quaternion.copy(e.oldTurn).slerp(e.turn,t),e.bone.position.copy(e.oldPlace).lerp(e.place,t)}},Pu=class{constructor(t,e){this.look=e,this.group=new Ke,this.lean=new Ke,this.group.add(this.lean),this.model=bp(vo[e.file].scene),this.model.scale.setScalar(e.scale),this.lean.add(this.model),this.model.visible=!1,this.rig=new Iu(this.model),this.figure=new hc(e.file,this.model,this.lean,e.scale),this.materials=this.figure.materials,this.key="",this.fade=0,this.fadeFor=.001,this.stride=0,this.time=0,this.flashT=0,this.flashFor=1,this.flashColour=new Ct,t.scene.add(this.group)}flash(t,e=.12){this.flashColour.set(...t),this.flashT=this.flashFor=e}knows(t){return!!Ac[this.look.file][t]}weaponTip(t){return this.figure.tip.getWorldPosition(t)}remove(){this.group.removeFromParent(),this.fallen?.mesh.removeFromParent(),this.model.traverse(t=>t.isSkinnedMesh&&t.skeleton.dispose()),this.figure.remove()}update(t,e,n){this.time+=n;let{old:i}=t,{group:s}=this;s.position.set(Xt(i.x,t.x,e),Xt(i.y,t.y,e),Xt(i.z,t.z,e)),s.rotation.y=i.yaw+de(i.yaw,t.yaw)*e,s.visible=t.state!=="blink"&&!t.spell?.hidden;let o=(e-1)*Nn;this.choose(t,o,n),this.fade=Math.min(1,this.fade+n/this.fadeFor),this.rig.show(this.fade*this.fade*(3-2*this.fade)),this.tilt(t,n),this.group.updateWorldMatrix(!0,!1),this.figure.follow(this.model),this.figure.swing(t,n,this.time),t.shield===!1&&!this.fallen&&this.dropShield(),this.fallen&&this.fallShield(n),this.more?.(t,n),this.flashT=Math.max(0,this.flashT-n);let a=this.flashT>0?this.flashT/this.flashFor:0;for(let c of this.materials)c.emissive.copy(this.flashColour).multiplyScalar(a)}turnInto(t,e){if(this.key===t)return;let n=this.key==="";this.key=t,this.rig.hold(),this.fade=n?1:0,this.fadeFor=Math.max(.02,e)}choose(t,e,n){let{rig:i,look:s}=this,{state:o}=t,a=Cu[s.file],c=this.gait(t,n),l=o==="move"&&Ac[s.file][t.move.clip];if(l){let{move:u,phase:f}=t;(this.move!==u||t.moveT<this.moveT)&&(this.key=this.key&&"again"),this.move=u,this.moveT=t.moveT,this.turnInto("move",Math.min(.14,u.windup*.75)),i.read(l[0],this.cutTime(l,u,f,Math.max(0,t.phaseT+e))),c&&f!=="windup"&&i.read(c,this.stride,"legs",!0);return}if(this.move=null,o==="dead")this.turnInto("dead",.1),i.read(a.dead[0],t.stateT+e);else if(o==="stunned")this.turnInto("stunned",.2),i.read(a.stunned[0],.2+.06*Math.sin(this.time*2.6));else if(o==="stagger")this.turnInto("stagger",.06),i.read(a.stagger[0],t.stateT+e);else if(t.gesture){let{clip:u,t:f,time:d}=t.gesture,[h,,g,,v]=Ac[s.file][u];this.turnInto(u,.05),i.read(h,Xt(g,v,dt((f+e)/d))),c&&i.read(c,this.stride,"legs",!0)}else if(o==="spell"){let[u,f,d]=a[t.spell.id]||a.step;this.turnInto(`spell-${t.spell.id}`,.08),i.read(u,Xt(f,d,dt(t.spell.k??t.spell.pose??1)))}else o==="ward"?(this.turnInto(c?"ward-walk":"ward",.07),i.read(a.ward[0],this.time,"all",!0),c&&i.read(c,this.stride,"legs",!0)):(this.turnInto(c||"idle",.16),c?i.read(c,this.stride,"all",!0):i.read(a.idle[0],this.time,"all",!0))}cutTime(t,e,n,i){let[,s,o,a,c]=t;if(n==="windup"){if(e.crouch){let f=dt((i-e.crouch)/Math.max(.01,e.windup-e.crouch));return i<e.crouch?Xt(s,Ru,i/e.crouch):Xt(Ru,o,f)}let u=dt(i/e.windup);return Xt(s,o,1-(1-u)**2)}if(n==="active")return Xt(o,a,dt(i/e.active));let l=dt(i/e.recovery);return Xt(a,c,l*l*(1.6-.6*l))}gait(t,e){let n=Math.hypot(t.vx,t.vz);if(n<.35)return"";let i=Cu[this.look.file],s=de(t.yaw,Math.atan2(t.vx,t.vz)),o=Math.abs(s),a="walk";o>2.3?a="back":o>.95?a=s>0?"left":"right":n>(this.running?2.4:3)&&(a="run"),this.running=a==="run";let[c,l]=i[a];return this.stride+=e*Math.min(k_,n/(l*this.look.scale)),c}tilt(t,e){let{lean:n}=this,i=Math.hypot(t.vx,t.vz),s=t.state==="free"?Math.min(.2,i*.024):0,o=0;t.state==="stunned"&&(s=.18+.05*Math.sin(this.time*3),o=.1*Math.sin(this.time*2.1)),n.rotation.x=le(n.rotation.x,s,12,e),n.rotation.z=le(n.rotation.z,o,12,e)}dropShield(){let t=this.figure.shield;t&&(this.group.parent.attach(t),this.fallen={mesh:t,vy:2.4,t:0})}fallShield(t){let{mesh:e}=this.fallen,n=this.group.position.y+.1;e.position.y<=n&&this.fallen.vy<=0||(this.fallen.vy-=14*t,e.position.y=Math.max(n,e.position.y+this.fallen.vy*t),e.position.x+=Math.cos(this.group.rotation.y)*t*1.6,e.position.z-=Math.sin(this.group.rotation.y)*t*1.6,this.fallen.t+=t,e.quaternion.slerp(F_,1-Math.exp(-6*t)))}},F_=new be().setFromEuler(new nn(-Math.PI/2,0,.4)),z_={mage:{file:"mage",scale:1.02},captain:{file:"captain",scale:1.45}};function Lu(r,t){let e=new Pu(t,z_[r]);return r==="mage"?H_(e):e.more=(n,i)=>e.figure.glow(n.stage===2?1:.25,n.state==="move"&&n.phase!=="recovery"?.8:0,i),e}var O_=`varying vec3 vL, vN, vW;
void main() {
  vL = position;
  vN = normalize(mat3(modelMatrix) * normal);
  vec4 w = modelMatrix * vec4(position, 1.);
  vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,B_=`varying vec3 vL, vN, vW;
uniform float k, fresh, hit, time;
float hex(vec2 p) {
  vec2 s = vec2(1., 1.732);
  vec2 a = mod(p, s) - s * .5, b = mod(p + s * .5, s) - s * .5;
  vec2 g = abs(dot(a, a) < dot(b, b) ? a : b);
  return .5 - max(g.x, dot(g, normalize(s)));
}
void main() {
  vec3 d = normalize(vL);
  float rim = 1. - abs(dot(normalize(cameraPosition - vW), vN));
  vec2 q = vec2(atan(d.x, d.z), asin(d.y)) * 5.;
  float net = smoothstep(.07, .0, hex(q));
  float front = smoothstep(-.1, .55, d.z);
  float edge = smoothstep(.06, .0, abs(d.z - .02));
  float a = (net * (.16 + .5 * fresh + 1.5 * hit) + pow(rim, 3.) * .5 + .02 + edge * .35) * front;
  vec3 colour = mix(vec3(.25, .75, 2.4), vec3(2.6, 2.9, 3.6), clamp(fresh * .7 + hit, 0., 1.));
  gl_FragColor = vec4(colour * a * k, 1.);
}`;function H_(r){let t={k:{value:0},fresh:{value:0},hit:{value:0},time:{value:0}},e=new It(new Bi(1.2,48,32),new Ot({uniforms:t,vertexShader:O_,fragmentShader:B_,transparent:!0,blending:Ee,side:ie,depthWrite:!1}));e.position.set(0,1.05,.12),e.renderOrder=22,r.group.add(e),r.wardHit=()=>t.hit.value=1,r.more=(n,i)=>{let s=n.state==="ward";t.k.value=le(t.k.value,s?1:0,s?40:14,i),t.fresh.value=s?dt(1-n.stateT/Math.max(.05,n.parryFor)):le(t.fresh.value,0,10,i),t.hit.value=le(t.hit.value,0,9,i),t.time.value=r.time,e.visible=t.k.value>.01||t.hit.value>.02,s||(t.k.value=Math.max(t.k.value,t.hit.value)),e.scale.setScalar(s?.9+.1*dt(n.stateT/.07):1+.12*(1-t.k.value));let o=n.state==="spell"||n.state==="move"&&n.phase!=="recovery"||!!n.gesture;r.figure.glow(n.storm/100,o?1:0,i)}}var Yt=r=>document.querySelector(r),Es=(r,t)=>Qe.has(r)&&Number.isFinite(+Qe.get(r))?+Qe.get(r):t,O=window.ARENA={state:"load",options:{soldiers:Es("soldiers",D.arena.soldiers),elite:Es("elite",1),god:Es("god",0),speed:Es("speed",1),bot:Es("bot",0),areas:Es("areas",0)},elites:[],bodies:new Map,rng:Yn(1),ground:()=>0,keepInside(r){let t=Math.hypot(r.x,r.z),e=D.arena.radius-r.radius;t<=e||(r.x*=e/t,r.z*=e/t)}};async function V_(){let r=O.engine=new Ca(Yt("#c"));r.setQ(Es("q",Ce?-1:1)),r.adaptive=!Qe.has("noadapt"),r.dof.on=!1,r.mFog.uniforms.uFogD.value=.012,r.mFog.uniforms.uFogH.value=3.5,r.mFog.uniforms.uHaze.value=6e-4,await new Promise(n=>setTimeout(n,30)),kd(),Fd();let t=await ka("assets/mesh/soldier.bin");await Tp(t);let e=new Ia(r);O.place=vp(O),O.particles=new Pa(r),O.torches=new La(r),O.audio=new Na({e:r}),O.audio.int=1,O.events=new za,O.loop=new Fa(q_,Ip),O.input=new Va({active:()=>O.state==="play"||O.state==="over",onTouchMode:n=>document.body.classList.toggle("touch",n)}),(Ce||Qe.has("touch"))&&O.input.setTouch(!0),O.hits=new Ga(O),O.crowd=new tc(O,{engine:r,soldier:t,particles:O.particles,torches:O.torches}),O.camera=new nc(O),O.feel=new pc(O),O.hud=new mc(O),O.recorder=new bc(O),O.recorder.ended=Q_,O.bot=new wc(O),O.areas=new Sc(O,Yt("#states"));for(let n of O.crowd.army.c.l)Vh(n.mesh);O.tuner=new Mc(Yt("#choices"),O.options,G_),O.tuner.build(Yt("#panel"),{link:j_,close:Y_,run:()=>O.state==="menu"?K_():Z_(),step:kp,say:Ic}),J_(),O.events.on("kill",({actor:n})=>n.kind!=="soldier"&&W_(n)),e.update(!0),e.env(),e.dm.uniforms.uGain.value=.42,r.scene.environmentIntensity=.75,r.hemi.intensity=.42,r.hemi.color.setRGB(.42,.56,.95),r.hemi.groundColor.setRGB(.3,.17,.1),r.expo=1.25,r.grade.ca=.25,r.shadowSize=34,r.resize(!0),xo(),O.feel.warmUp(),Rc(1/60),Rc(1/60),O.state="ready",Yt("#go").disabled=!1,Yt("#go").textContent="Fight",window.READY=!0}function xo(){let{loop:r,input:t}=O;O.rng=Yn(7),r.reset(),r.speed=O.options.speed,t.clear(),t.now=0;for(let e of O.bodies.values())e.remove();if(O.bodies.clear(),O.elites=[],O.zones=[],O.mage=new Xa(O),O.mage.god=!!O.options.god,O.mage.place(...D.arena.mageStart,Math.PI),O.bodies.set(O.mage,Lu("mage",O.engine)),O.options.elite){let e=new Ya(O,Fh);e.place(...D.arena.eliteStart,0),O.elites.push(e);let n=Lu(Fh.look,O.engine);Vh(n.group),O.bodies.set(e,n)}O.camera.reset(Math.PI),O.director=new ec(O),O.crowd.reset(O.options.soldiers),Ip(),r.alpha=1,O.events.emit("restart"),O.recorder.start(),Yt("#over").hidden=!0}function G_(r,t){O.recorder.noteOption(r,t),Cp(r,t),zp()}function Cp(r,t){r==="bot"?Cc():r==="areas"?(O.areas.show(!!t),yo(0)):r==="speed"?O.loop.speed=t:r==="god"?O.mage.god=!!t:r==="soldiers"?O.crowd.setCount(t):xo()}function Cc(){O.bot.use(["","weak","strong"][O.recorder.playing?0:O.options.bot])}function W_(r){let t=r.kind==="elite";O.state="over",O.loop.later(1.2,()=>{let{crowd:e,loop:n}=O;Yt("#over h2").textContent=t?`${r.name} has fallen`:"You fell",Yt("#over p").textContent=`${Math.round(n.time)} seconds. ${e.killed} soldiers defeated. Longest combo: ${O.hud.best} hits.`,Yt("#over").hidden=!1,document.exitPointerLock?.()})}function Ip(){O.mage.remember();for(let r of O.elites)r.remember();O.crowd.remember()}function q_(r){O.input.now=O.loop.time,O.bot.step(r),O.recorder.step(),O.camera.step(),O.mage.update(r),O.zones=O.zones.filter(e=>!e.step(r));let t=r*O.loop.worldK;for(let e of O.elites)e.update(t),X_(O.mage,e);O.director.update(t),O.crowd.update(t),O.input.endStep()}function X_(r,t){if(!r.alive||!t.alive||r.state==="blink"||r.state==="spell"||r.flight)return;let e=r.x-t.x,n=r.z-t.z,i=Math.hypot(e,n)||.01,s=r.radius+t.radius;i>=s||(r.x=t.x+e/i*s,r.z=t.z+n/i*s,O.keepInside(r))}var Du=0;function yo(r){let{engine:t,loop:e,camera:n,bodies:i,crowd:s,torches:o,particles:a,feel:c,hud:l,mage:u,audio:f}=O,h=e.pauseT>0?0:r*e.speed*(e.slowT>0?e.slowK:1);Du+=h,Tt.uTime.value=Du,n.update(e.alpha,r);for(let[g,v]of i)v.update(g,e.alpha,g===u?h:h*e.worldK);s.draw(e.alpha,h*e.worldK),o.begin(),O.torchAt.forEach(([g,v,m],p)=>o.add(g,v,m,1.7,p*.137%1)),o.end(),c.update(h,r),vn.update(h),a.flush(),l.update(r),O.areas.update(),t.shadowFocus.set(u.x,0,u.z),O.place.draw(h,t.camera),f.update(r,{time:Du,rain:.35,high:0,speed:0,crowd:Math.min(1,s.alive/80)*.6,fire:.1}),t.render()}function Rc(r){O.camera.shot&&O.input.busy()&&(O.camera.shot=null),O.state!=="menu"&&O.state!=="load"&&O.state!=="ready"&&!O.camera.shot&&O.loop.advance(r),yo(r)}var Nu=0;function Pp(r){if(requestAnimationFrame(Pp),Ce&&r-Nu<10)return;let t=Math.min(.05,(r-Nu)/1e3||.016);Nu=r,Uu&&O.state==="menu"&&yo(0),Uu=!1,!(O.manual||O.state==="load"||O.state==="menu")&&(Rc(t),O.engine.frame(t))}function Lp(){if(!O.input.touch)try{Yt("#c").requestPointerLock?.()?.catch?.(()=>{})}catch{}}function Dp(){O.state=O.mage.alive&&(!O.elites.length||O.elites[0].alive)?"play":"over",O.audio.start()}var Ep=Qe.has("test")&&!Qe.has("intro");function $i(){Yt("#start").hidden=!0,Yt("#panel").hidden=!0,document.body.classList.remove("tuning"),Yt("#menu").hidden=!0,document.activeElement?.blur(),Dp(),!Ep&&O.elites[0]&&O.camera.opening(O.elites[0],D.camera.opening),Ep=!0,O.input.touch?Qe.has("test")||zd():Lp()}function Np(){O.recorder.playing&&Hp(),xo(),$i()}function ji(){if(O.state!=="play"&&O.state!=="over")return;O.state="menu",O.input.clear();let r=!Yt("#panel").hidden;Yt("#menu").hidden=r,Yt("#run").textContent="Run",document.exitPointerLock?.(),O.audio.on&&O.audio.c.suspend()}function Up(){O.state!=="play"&&O.state!=="over"&&O.state!=="menu"||(Yt("#panel").hidden=!1,document.body.classList.add("tuning"),Yt("#menu").hidden=!0,Ic(""),O.state!=="menu"&&ji())}function Y_(){$i()}function K_(){Dp(),Yt("#run").textContent="Hold"}function Z_(){ji()}function kp(){O.state!=="menu"&&ji(),O.loop.pauseT=0,O.loop.stepOnce(),O.loop.alpha=1,yo(1/60)}function Ic(r){Yt("#note").textContent=r}var $_={soldiers:D.arena.soldiers,elite:1,god:0,speed:1,bot:0,areas:0};function Fp(r){let t=new URLSearchParams(r);t.delete("set");for(let[i,s]of Object.entries($_))O.options[i]===s?t.delete(i):t.set(i,O.options[i]);let e=wr(),n=[t.toString(),e&&`set=${e}`].filter(Boolean).join("&");return location.pathname+(n?`?${n}`:"")}var j_=()=>location.origin+Fp(""),Ap=0;function zp(){clearTimeout(Ap),Ap=setTimeout(()=>{O.recorder.playing||history.replaceState(null,"",Fp(location.search))},300)}var Uu=!1;function J_(){let r=br(Qe.get("set"));bs(()=>{zp(),Uu=!0});let t=Ss().length;Yt("#linked").hidden=!t&&!r.length,Yt("#linked").textContent=`This link changes ${t} ${t===1?"number":"numbers"}.${r.length?` It also has ${r.length} that this version does not know.`:""}`,O.areas.show(!!O.options.areas),Cc()}var ku=null,Op=null;function Bp(r){O.bot.use("");try{O.recorder.play(r)}catch(t){Ic(t.message),Cc();return}Op=r,ku||={...O.options},Object.assign(O.options,r.options),xo(),O.tuner.show(),$i(),O.hud.say("Recording",1.5)}function Hp(){O.recorder.stop(),Object.assign(O.options,ku),ku=null,Cc(),O.tuner.show()}function Q_(){Hp(),O.hud.say("End of the recording",2),ji()}var Vp=()=>O.recorder.playing||O.recorder.tape||Op;function tM(){let r=document.createElement("a");r.href=URL.createObjectURL(new Blob([JSON.stringify(Vp())],{type:"application/json"})),r.download="arena-fight.json",r.click(),setTimeout(()=>URL.revokeObjectURL(r.href),1e3)}Yt("#numbers").onclick=Up;Yt("#repeat").onclick=()=>Bp(Vp());Yt("#save").onclick=tM;Yt("#open-fight").onclick=()=>Yt("#file").click();Yt("#file").onchange=async r=>{let[t]=r.target.files;if(r.target.value="",!!t)try{Bp(JSON.parse(await t.text()))}catch{Ic("This file is not a recording of the arena.")}};Yt("#go").onclick=$i;Yt("#resume").onclick=$i;Yt("#open").onclick=ji;for(let r of document.querySelectorAll(".again"))r.onclick=Np;Yt("#c").addEventListener("mousedown",()=>O.state==="play"&&!document.pointerLockElement&&Lp());Yt("#c").addEventListener("webglcontextlost",r=>{r.preventDefault(),O.manual=!0,Yt("#over h2").textContent="The picture was lost",Yt("#over p").textContent="Your device ran short of graphics memory. Close other tabs, then load this page again.",Yt("#over").hidden=!1});var Rp=!1;document.addEventListener("pointerlockchange",()=>{let r=!!document.pointerLockElement;Rp&&!r&&O.state==="play"&&ji(),Rp=r});document.addEventListener("visibilitychange",()=>document.hidden&&!Qe.has("test")&&ji());addEventListener("keydown",r=>{r.repeat||!window.READY||(r.code==="Escape"&&(O.state==="menu"?$i():ji()),r.code==="KeyT"&&Up(),r.code==="Period"&&O.state==="menu"&&kp(),r.code==="Enter"&&r.target.tagName!=="BUTTON"&&(O.state==="ready"?$i():Np()))});addEventListener("resize",()=>O.engine?.resize());addEventListener("orientationchange",()=>setTimeout(()=>O.engine?.resize(),350));Object.assign(O,{T:D,restart:xo,frame:Rc,draw:yo,play:$i,applyOption:Cp,settings:mo});V_().then(()=>requestAnimationFrame(Pp)).catch(r=>{console.error(r.stack||r),Yt("#go").textContent="The arena could not be built. Load the page again."});})();
