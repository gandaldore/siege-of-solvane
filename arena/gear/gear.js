var dg=/assets\/(combat|titans|castle|people)\/.*\.(glb|bin)(\?|$)/,fg="a packed body could not be read";async function pg(s){let e=await s.arrayBuffer(),[t,n]=new Uint8Array(e,0,Math.min(2,e.byteLength)),{status:i,statusText:r}=s;if(t!==31||n!==139)return new Response(e,{status:i,statusText:r});try{let a=await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();return new Response(a,{status:i,statusText:r})}catch(a){throw new Error(`${fg}: ${s.url}`,{cause:a})}}if(!globalThis.fetch.unpacks){let s=globalThis.fetch.bind(globalThis);globalThis.fetch=async(e,t)=>{let n=await s(e,t);return n.ok&&dg.test(e?.url??String(e))?pg(n):n},globalThis.fetch.unpacks=!0}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var ds={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},fs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},mg=0,Pd=1,gg=2;var $f=1,bg=2,ni=3,vn=0,an=1,_t=2,Di=0,Ks=1,Hn=2,kd=3,Id=4,xg=5,cs=100,yg=101,vg=102,_g=103,wg=104,Mg=200,Sg=201,Eg=202,Tg=203,wl=204,Ml=205,Ag=206,Rg=207,Cg=208,Pg=209,kg=210,Ig=211,Lg=212,Dg=213,Ng=214,Sl=0,El=1,Tl=2,Qs=3,Al=4,Rl=5,Cl=6,Pl=7,Jf=0,Fg=1,Ug=2,Ni=0,Og=1,Bg=2,zg=3,Ih=4,Hg=5,Vg=6,Gg=7,Ld="attached",Wg="detached",Qf=300,er=301,tr=302,Qr=303,kl=304,Ko=306,Fi=1e3,ii=1001,ea=1002,jt=1003,Lh=1004;var js=1005;var zt=1006,Kr=1007;var Dn=1008;var ai=1009,ep=1010,tp=1011,ta=1012,Dh=1013,hs=1014,tn=1015,xr=1016,Nh=1017,Fh=1018,nr=1020,np=35902,ip=1021,sp=1022,Ht=1023,rp=1024,ap=1025,Zs=1026,ir=1027,Zo=1028,Uh=1029,Oh=1030,Bh=1031;var zh=1033,xo=33776,yo=33777,vo=33778,_o=33779,Il=35840,Ll=35841,Dl=35842,Nl=35843,Fl=36196,Ul=37492,Ol=37496,Bl=37808,zl=37809,Hl=37810,Vl=37811,Gl=37812,Wl=37813,ql=37814,Xl=37815,jl=37816,Yl=37817,Kl=37818,Zl=37819,$l=37820,Jl=37821,wo=36492,Ql=36494,eh=36495,op=36283,th=36284,nh=36285,ih=36286;var sr=2300,rr=2301,Gc=2302,Dd=2400,Nd=2401,Fd=2402,qg=2500;var cp=0,$o=1,da=2,Xg=3200,jg=3201;var lp=0,Yg=1,zn="",Dt="srgb",Ft="srgb-linear",Jo="linear",it="srgb";var Rs=7680;var Ud=519,Kg=512,Zg=513,$g=514,hp=515,Jg=516,Qg=517,eb=518,tb=519,sh=35044,mi=35048;var Od="300 es",si=2e3,Mo=2001,oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bd=1234567,Zr=Math.PI/180,ar=180/Math.PI;function Nn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qt[s&255]+qt[s>>8&255]+qt[s>>16&255]+qt[s>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]).toLowerCase()}function Bt(s,e,t){return Math.max(e,Math.min(t,s))}function Hh(s,e){return(s%e+e)%e}function nb(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function ib(s,e,t){return s!==e?(t-s)/(e-s):0}function $r(s,e,t){return(1-t)*s+t*e}function sb(s,e,t,n){return $r(s,e,1-Math.exp(-t*n))}function rb(s,e=1){return e-Math.abs(Hh(s,e*2)-e)}function ab(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function ob(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function cb(s,e){return s+Math.floor(Math.random()*(e-s+1))}function lb(s,e){return s+Math.random()*(e-s)}function hb(s){return s*(.5-Math.random())}function ub(s){s!==void 0&&(Bd=s);let e=Bd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function db(s){return s*Zr}function fb(s){return s*ar}function pb(s){return(s&s-1)===0&&s!==0}function mb(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function gb(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function bb(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),m=a((n-e)/2);switch(i){case"XYX":s.set(o*h,c*u,c*d,o*l);break;case"YZY":s.set(c*d,o*h,c*u,o*l);break;case"ZXZ":s.set(c*u,c*d,o*h,o*l);break;case"XZX":s.set(o*h,c*m,c*f,o*l);break;case"YXY":s.set(c*f,o*h,c*m,o*l);break;case"ZYZ":s.set(c*m,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ln(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function nt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Gi={DEG2RAD:Zr,RAD2DEG:ar,generateUUID:Nn,clamp:Bt,euclideanModulo:Hh,mapLinear:nb,inverseLerp:ib,lerp:$r,damp:sb,pingpong:rb,smoothstep:ab,smootherstep:ob,randInt:cb,randFloat:lb,randFloatSpread:hb,seededRandom:ub,degToRad:db,radToDeg:fb,isPowerOfTwo:pb,ceilPowerOfTwo:mb,floorPowerOfTwo:gb,setQuaternionFromProperEuler:bb,normalize:nt,denormalize:Ln},pe=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ne=class s{constructor(e,t,n,i,r,a,o,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l)}set(e,t,n,i,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],b=i[0],g=i[3],p=i[6],v=i[1],_=i[4],y=i[7],P=i[2],E=i[5],R=i[8];return r[0]=a*b+o*v+c*P,r[3]=a*g+o*_+c*E,r[6]=a*p+o*y+c*R,r[1]=l*b+h*v+u*P,r[4]=l*g+h*_+u*E,r[7]=l*p+h*y+u*R,r[2]=d*b+f*v+m*P,r[5]=d*g+f*_+m*E,r[8]=d*p+f*y+m*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,m=t*u+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/m;return e[0]=u*b,e[1]=(i*l-h*n)*b,e[2]=(o*n-i*a)*b,e[3]=d*b,e[4]=(h*t-i*c)*b,e[5]=(i*r-o*t)*b,e[6]=f*b,e[7]=(n*c-l*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Wc.makeScale(e,t)),this}rotate(e){return this.premultiply(Wc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Wc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wc=new Ne;function up(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function na(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function xb(){let s=na("canvas");return s.style.display="block",s}var zd={};function jr(s){s in zd||(zd[s]=!0,console.warn(s))}function yb(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function vb(s){let e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function _b(s){let e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Ve={enabled:!0,workingColorSpace:Ft,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===it&&(s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===it&&(s.r=$s(s.r),s.g=$s(s.g),s.b=$s(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zn?Jo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function ri(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function $s(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Hd=[.64,.33,.3,.6,.15,.06],Vd=[.2126,.7152,.0722],Gd=[.3127,.329],Wd=new Ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qd=new Ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ve.define({[Ft]:{primaries:Hd,whitePoint:Gd,transfer:Jo,toXYZ:Wd,fromXYZ:qd,luminanceCoefficients:Vd,workingColorSpaceConfig:{unpackColorSpace:Dt},outputColorSpaceConfig:{drawingBufferColorSpace:Dt}},[Dt]:{primaries:Hd,whitePoint:Gd,transfer:it,toXYZ:Wd,fromXYZ:qd,luminanceCoefficients:Vd,outputColorSpaceConfig:{drawingBufferColorSpace:Dt}}});var Cs,rh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Cs===void 0&&(Cs=na("canvas")),Cs.width=e.width,Cs.height=e.height;let n=Cs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Cs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=na("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=ri(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ri(t[n]/255)*255):t[n]=ri(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wb=0,So=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wb++}),this.uuid=Nn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(qc(i[a].image)):r.push(qc(i[a]))}else r=qc(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function qc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?rh.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Mb=0,Nt=class s extends oi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=ii,i=ii,r=zt,a=Dn,o=Ht,c=ai,l=s.DEFAULT_ANISOTROPY,h=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mb++}),this.uuid=Nn(),this.name="",this.source=new So(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fi:e.x=e.x-Math.floor(e.x);break;case ii:e.x=e.x<0?0:1;break;case ea:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fi:e.y=e.y-Math.floor(e.y);break;case ii:e.y=e.y<0?0:1;break;case ea:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Nt.DEFAULT_IMAGE=null;Nt.DEFAULT_MAPPING=Qf;Nt.DEFAULT_ANISOTROPY=1;var Xe=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],b=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-b)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+b)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,y=(f+1)/2,P=(p+1)/2,E=(h+d)/4,R=(u+b)/4,k=(m+g)/4;return _>y&&_>P?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=E/n,r=R/n):y>P?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=E/i,r=k/i):P<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(P),n=R/r,i=k/r),this.set(n,i,r,t),this}let v=Math.sqrt((g-m)*(g-m)+(u-b)*(u-b)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(u-b)/v,this.z=(d-h)/v,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ah=class extends oi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Xe(0,0,e,t),this.scissorTest=!1,this.viewport=new Xe(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Nt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new So(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ci=class extends ah{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Eo=class extends Nt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=jt,this.minFilter=jt,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var To=class extends Nt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=jt,this.minFilter=jt,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ke=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],f=r[a+1],m=r[a+2],b=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=b;return}if(u!==b||c!==d||l!==f||h!==m){let g=1-o,p=c*d+l*f+h*m+u*b,v=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let P=Math.sqrt(_),E=Math.atan2(P,p*v);g=Math.sin(g*E)/P,o=Math.sin(o*E)/P}let y=o*v;if(c=c*g+d*y,l=l*g+f*y,h=h*g+m*y,u=u*g+b*y,g===1-o){let P=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=P,l*=P,h*=P,u*=P}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+h*u+c*f-l*d,e[t+1]=c*m+h*d+l*u-o*f,e[t+2]=l*m+h*f+o*d-c*u,e[t+3]=h*m-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(r/2),d=c(n/2),f=c(i/2),m=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Bt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},T=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=i+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xc.copy(this).projectOnVector(e),this.sub(Xc)}reflect(e){return this.sub(Xc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xc=new T,Xd=new Ke,Rt=class{constructor(e=new T(1/0,1/0,1/0),t=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Cn):Cn.fromBufferAttribute(r,a),Cn.applyMatrix4(e.matrixWorld),this.expandByPoint(Cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ha.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ha.copy(n.boundingBox)),Ha.applyMatrix4(e.matrixWorld),this.union(Ha)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Cn),Cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fr),Va.subVectors(this.max,Fr),Ps.subVectors(e.a,Fr),ks.subVectors(e.b,Fr),Is.subVectors(e.c,Fr),Ti.subVectors(ks,Ps),Ai.subVectors(Is,ks),ts.subVectors(Ps,Is);let t=[0,-Ti.z,Ti.y,0,-Ai.z,Ai.y,0,-ts.z,ts.y,Ti.z,0,-Ti.x,Ai.z,0,-Ai.x,ts.z,0,-ts.x,-Ti.y,Ti.x,0,-Ai.y,Ai.x,0,-ts.y,ts.x,0];return!jc(t,Ps,ks,Is,Va)||(t=[1,0,0,0,1,0,0,0,1],!jc(t,Ps,ks,Is,Va))?!1:(Ga.crossVectors(Ti,Ai),t=[Ga.x,Ga.y,Ga.z],jc(t,Ps,ks,Is,Va))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Zn=[new T,new T,new T,new T,new T,new T,new T,new T],Cn=new T,Ha=new Rt,Ps=new T,ks=new T,Is=new T,Ti=new T,Ai=new T,ts=new T,Fr=new T,Va=new T,Ga=new T,ns=new T;function jc(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ns.fromArray(s,r);let o=i.x*Math.abs(ns.x)+i.y*Math.abs(ns.y)+i.z*Math.abs(ns.z),c=e.dot(ns),l=t.dot(ns),h=n.dot(ns);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Sb=new Rt,Ur=new T,Yc=new T,sn=class{constructor(e=new T,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Sb.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ur.subVectors(e,this.center);let t=Ur.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ur,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ur.copy(e.center).add(Yc)),this.expandByPoint(Ur.copy(e.center).sub(Yc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},$n=new T,Kc=new T,Wa=new T,Ri=new T,Zc=new T,qa=new T,$c=new T,Ui=class{constructor(e=new T,t=new T(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$n)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$n.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($n.copy(this.origin).addScaledVector(this.direction,t),$n.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Kc.copy(e).add(t).multiplyScalar(.5),Wa.copy(t).sub(e).normalize(),Ri.copy(this.origin).sub(Kc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Wa),o=Ri.dot(this.direction),c=-Ri.dot(Wa),l=Ri.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*c-o,d=a*o-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let b=1/h;u*=b,d*=b,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Kc).addScaledVector(Wa,d),f}intersectSphere(e,t){$n.subVectors(e.center,this.origin);let n=$n.dot(this.direction),i=$n.dot($n)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,$n)!==null}intersectTriangle(e,t,n,i,r){Zc.subVectors(t,e),qa.subVectors(n,e),$c.crossVectors(Zc,qa);let a=this.direction.dot($c),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ri.subVectors(this.origin,e);let c=o*this.direction.dot(qa.crossVectors(Ri,qa));if(c<0)return null;let l=o*this.direction.dot(Zc.cross(Ri));if(l<0||c+l>a)return null;let h=-o*Ri.dot($c);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Se=class s{constructor(e,t,n,i,r,a,o,c,l,h,u,d,f,m,b,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l,h,u,d,f,m,b,g)}set(e,t,n,i,r,a,o,c,l,h,u,d,f,m,b,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=b,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Ls.setFromMatrixColumn(e,0).length(),r=1/Ls.setFromMatrixColumn(e,1).length(),a=1/Ls.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,m=o*h,b=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+m*l,t[5]=d-b*l,t[9]=-o*c,t[2]=b-d*l,t[6]=m+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,m=l*h,b=l*u;t[0]=d+b*o,t[4]=m*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=b+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,m=l*h,b=l*u;t[0]=d-b*o,t[4]=-a*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=b-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,m=o*h,b=o*u;t[0]=c*h,t[4]=m*l-f,t[8]=d*l+b,t[1]=c*u,t[5]=b*l+d,t[9]=f*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,m=o*c,b=o*l;t[0]=c*h,t[4]=b-d*u,t[8]=m*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+m,t[10]=d-b*u}else if(e.order==="XZY"){let d=a*c,f=a*l,m=o*c,b=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+b,t[5]=a*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*h,t[10]=b*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Eb,e,Tb)}lookAt(e,t,n){let i=this.elements;return pn.subVectors(e,t),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),Ci.crossVectors(n,pn),Ci.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),Ci.crossVectors(n,pn)),Ci.normalize(),Xa.crossVectors(pn,Ci),i[0]=Ci.x,i[4]=Xa.x,i[8]=pn.x,i[1]=Ci.y,i[5]=Xa.y,i[9]=pn.y,i[2]=Ci.z,i[6]=Xa.z,i[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],b=n[6],g=n[10],p=n[14],v=n[3],_=n[7],y=n[11],P=n[15],E=i[0],R=i[4],k=i[8],M=i[12],x=i[1],C=i[5],F=i[9],U=i[13],W=i[2],K=i[6],V=i[10],J=i[14],H=i[3],te=i[7],he=i[11],we=i[15];return r[0]=a*E+o*x+c*W+l*H,r[4]=a*R+o*C+c*K+l*te,r[8]=a*k+o*F+c*V+l*he,r[12]=a*M+o*U+c*J+l*we,r[1]=h*E+u*x+d*W+f*H,r[5]=h*R+u*C+d*K+f*te,r[9]=h*k+u*F+d*V+f*he,r[13]=h*M+u*U+d*J+f*we,r[2]=m*E+b*x+g*W+p*H,r[6]=m*R+b*C+g*K+p*te,r[10]=m*k+b*F+g*V+p*he,r[14]=m*M+b*U+g*J+p*we,r[3]=v*E+_*x+y*W+P*H,r[7]=v*R+_*C+y*K+P*te,r[11]=v*k+_*F+y*V+P*he,r[15]=v*M+_*U+y*J+P*we,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],b=e[7],g=e[11],p=e[15];return m*(+r*c*u-i*l*u-r*o*d+n*l*d+i*o*f-n*c*f)+b*(+t*c*f-t*l*d+r*a*d-i*a*f+i*l*h-r*c*h)+g*(+t*l*u-t*o*f-r*a*u+n*a*f+r*o*h-n*l*h)+p*(-i*o*h-t*c*u+t*o*d+i*a*u-n*a*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],b=e[13],g=e[14],p=e[15],v=u*g*l-b*d*l+b*c*f-o*g*f-u*c*p+o*d*p,_=m*d*l-h*g*l-m*c*f+a*g*f+h*c*p-a*d*p,y=h*b*l-m*u*l+m*o*f-a*b*f-h*o*p+a*u*p,P=m*u*c-h*b*c-m*o*d+a*b*d+h*o*g-a*u*g,E=t*v+n*_+i*y+r*P;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/E;return e[0]=v*R,e[1]=(b*d*r-u*g*r-b*i*f+n*g*f+u*i*p-n*d*p)*R,e[2]=(o*g*r-b*c*r+b*i*l-n*g*l-o*i*p+n*c*p)*R,e[3]=(u*c*r-o*d*r-u*i*l+n*d*l+o*i*f-n*c*f)*R,e[4]=_*R,e[5]=(h*g*r-m*d*r+m*i*f-t*g*f-h*i*p+t*d*p)*R,e[6]=(m*c*r-a*g*r-m*i*l+t*g*l+a*i*p-t*c*p)*R,e[7]=(a*d*r-h*c*r+h*i*l-t*d*l-a*i*f+t*c*f)*R,e[8]=y*R,e[9]=(m*u*r-h*b*r-m*n*f+t*b*f+h*n*p-t*u*p)*R,e[10]=(a*b*r-m*o*r+m*n*l-t*b*l-a*n*p+t*o*p)*R,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*f-t*o*f)*R,e[12]=P*R,e[13]=(h*b*i-m*u*i+m*n*d-t*b*d-h*n*g+t*u*g)*R,e[14]=(m*o*i-a*b*i-m*n*c+t*b*c+a*n*g-t*o*g)*R,e[15]=(a*u*i-h*o*i+h*n*c-t*u*c-a*n*d+t*o*d)*R,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,m=r*u,b=a*h,g=a*u,p=o*u,v=c*l,_=c*h,y=c*u,P=n.x,E=n.y,R=n.z;return i[0]=(1-(b+p))*P,i[1]=(f+y)*P,i[2]=(m-_)*P,i[3]=0,i[4]=(f-y)*E,i[5]=(1-(d+p))*E,i[6]=(g+v)*E,i[7]=0,i[8]=(m+_)*R,i[9]=(g-v)*R,i[10]=(1-(d+b))*R,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Ls.set(i[0],i[1],i[2]).length(),a=Ls.set(i[4],i[5],i[6]).length(),o=Ls.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Pn.copy(this);let l=1/r,h=1/a,u=1/o;return Pn.elements[0]*=l,Pn.elements[1]*=l,Pn.elements[2]*=l,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=u,Pn.elements[9]*=u,Pn.elements[10]*=u,t.setFromRotationMatrix(Pn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=si){let c=this.elements,l=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),f,m;if(o===si)f=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Mo)f=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=si){let c=this.elements,l=1/(t-e),h=1/(n-i),u=1/(a-r),d=(t+e)*l,f=(n+i)*h,m,b;if(o===si)m=(a+r)*u,b=-2*u;else if(o===Mo)m=r*u,b=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=b,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ls=new T,Pn=new Se,Eb=new T(0,0,0),Tb=new T(1,1,1),Ci=new T,Xa=new T,pn=new T,jd=new Se,Yd=new Ke,_n=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Bt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Bt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Bt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Bt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return jd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(jd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yd.setFromEuler(this),this.setFromQuaternion(Yd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER="XYZ";var Ao=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ab=0,Kd=new T,Ds=new Ke,Jn=new Se,ja=new T,Or=new T,Rb=new T,Cb=new Ke,Zd=new T(1,0,0),$d=new T(0,1,0),Jd=new T(0,0,1),Qd={type:"added"},Pb={type:"removed"},Ns={type:"childadded",child:null},Jc={type:"childremoved",child:null},ht=class s extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ab++}),this.uuid=Nn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new T,t=new _n,n=new Ke,i=new T(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Se},normalMatrix:{value:new Ne}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ao,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.premultiply(Ds),this}rotateX(e){return this.rotateOnAxis(Zd,e)}rotateY(e){return this.rotateOnAxis($d,e)}rotateZ(e){return this.rotateOnAxis(Jd,e)}translateOnAxis(e,t){return Kd.copy(e).applyQuaternion(this.quaternion),this.position.add(Kd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zd,e)}translateY(e){return this.translateOnAxis($d,e)}translateZ(e){return this.translateOnAxis(Jd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ja.copy(e):ja.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(Or,ja,this.up):Jn.lookAt(ja,Or,this.up),this.quaternion.setFromRotationMatrix(Jn),i&&(Jn.extractRotation(i.matrixWorld),Ds.setFromRotationMatrix(Jn),this.quaternion.premultiply(Ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qd),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pb),Jc.child=e,this.dispatchEvent(Jc),Jc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qd),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,e,Rb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,Cb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};ht.DEFAULT_UP=new T(0,1,0);ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var kn=new T,Qn=new T,Qc=new T,ei=new T,Fs=new T,Us=new T,ef=new T,el=new T,tl=new T,nl=new T,il=new Xe,sl=new Xe,rl=new Xe,Ii=class s{constructor(e=new T,t=new T,n=new T){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),kn.subVectors(e,t),i.cross(kn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){kn.subVectors(i,t),Qn.subVectors(n,t),Qc.subVectors(e,t);let a=kn.dot(kn),o=kn.dot(Qn),c=kn.dot(Qc),l=Qn.dot(Qn),h=Qn.dot(Qc),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,m=(a*h-o*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ei)===null?!1:ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(e,t,n,i,r,a,o,c){return this.getBarycoord(e,t,n,i,ei)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ei.x),c.addScaledVector(a,ei.y),c.addScaledVector(o,ei.z),c)}static getInterpolatedAttribute(e,t,n,i,r,a){return il.setScalar(0),sl.setScalar(0),rl.setScalar(0),il.fromBufferAttribute(e,t),sl.fromBufferAttribute(e,n),rl.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(il,r.x),a.addScaledVector(sl,r.y),a.addScaledVector(rl,r.z),a}static isFrontFacing(e,t,n,i){return kn.subVectors(n,t),Qn.subVectors(e,t),kn.cross(Qn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return kn.subVectors(this.c,this.b),Qn.subVectors(this.a,this.b),kn.cross(Qn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;Fs.subVectors(i,n),Us.subVectors(r,n),el.subVectors(e,n);let c=Fs.dot(el),l=Us.dot(el);if(c<=0&&l<=0)return t.copy(n);tl.subVectors(e,i);let h=Fs.dot(tl),u=Us.dot(tl);if(h>=0&&u<=h)return t.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Fs,a);nl.subVectors(e,r);let f=Fs.dot(nl),m=Us.dot(nl);if(m>=0&&f<=m)return t.copy(r);let b=f*l-c*m;if(b<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(Us,o);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return ef.subVectors(r,i),o=(u-h)/(u-h+(f-m)),t.copy(i).addScaledVector(ef,o);let p=1/(g+b+d);return a=b*p,o=d*p,t.copy(n).addScaledVector(Fs,a).addScaledVector(Us,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},dp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},Ya={h:0,s:0,l:0};function al(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var ie=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ve.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Ve.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ve.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Ve.workingColorSpace){if(e=Hh(e,1),t=Bt(t,0,1),n=Bt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=al(a,r,e+1/3),this.g=al(a,r,e),this.b=al(a,r,e-1/3)}return Ve.toWorkingColorSpace(this,i),this}setStyle(e,t=Dt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dt){let n=dp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ri(e.r),this.g=ri(e.g),this.b=ri(e.b),this}copyLinearToSRGB(e){return this.r=$s(e.r),this.g=$s(e.g),this.b=$s(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dt){return Ve.fromWorkingColorSpace(Xt.copy(this),e),Math.round(Bt(Xt.r*255,0,255))*65536+Math.round(Bt(Xt.g*255,0,255))*256+Math.round(Bt(Xt.b*255,0,255))}getHexString(e=Dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ve.workingColorSpace){Ve.fromWorkingColorSpace(Xt.copy(this),t);let n=Xt.r,i=Xt.g,r=Xt.b,a=Math.max(n,i,r),o=Math.min(n,i,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ve.workingColorSpace){return Ve.fromWorkingColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=Dt){Ve.fromWorkingColorSpace(Xt.copy(this),e);let t=Xt.r,n=Xt.g,i=Xt.b;return e!==Dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Pi),this.setHSL(Pi.h+e,Pi.s+t,Pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Pi),e.getHSL(Ya);let n=$r(Pi.h,Ya.h,t),i=$r(Pi.s,Ya.s,t),r=$r(Pi.l,Ya.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xt=new ie;ie.NAMES=dp;var kb=0,on=class extends oi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kb++}),this.uuid=Nn(),this.name="",this.blending=Ks,this.side=vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wl,this.blendDst=Ml,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ud,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rs,this.stencilZFail=Rs,this.stencilZPass=Rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ks&&(n.blending=this.blending),this.side!==vn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==wl&&(n.blendSrc=this.blendSrc),this.blendDst!==Ml&&(n.blendDst=this.blendDst),this.blendEquation!==cs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Qs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ud&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Rs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Rs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Rs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Tt=class extends on{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Jf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Et=new T,Ka=new pe,Fe=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=sh,this.updateRanges=[],this.gpuType=tn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ka.fromBufferAttribute(this,t),Ka.applyMatrix3(e),this.setXY(t,Ka.x,Ka.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=nt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ln(t,this.array)),t}setX(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ln(t,this.array)),t}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ln(t,this.array)),t}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ln(t,this.array)),t}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array),r=nt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==sh&&(e.usage=this.usage),e}};var Ro=class extends Fe{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Co=class extends Fe{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var nn=class extends Fe{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ib=0,yn=new Se,ol=new ht,Os=new T,mn=new Rt,Br=new Rt,Lt=new T,at=class s extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ib++}),this.uuid=Nn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(up(e)?Co:Ro)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ne().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return yn.makeRotationFromQuaternion(e),this.applyMatrix4(yn),this}rotateX(e){return yn.makeRotationX(e),this.applyMatrix4(yn),this}rotateY(e){return yn.makeRotationY(e),this.applyMatrix4(yn),this}rotateZ(e){return yn.makeRotationZ(e),this.applyMatrix4(yn),this}translate(e,t,n){return yn.makeTranslation(e,t,n),this.applyMatrix4(yn),this}scale(e,t,n){return yn.makeScale(e,t,n),this.applyMatrix4(yn),this}lookAt(e){return ol.lookAt(e),ol.updateMatrix(),this.applyMatrix4(ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new nn(n,3))}else{for(let n=0,i=t.count;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Lt.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Lt),Lt.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Lt)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(e){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Br.setFromBufferAttribute(o),this.morphTargetsRelative?(Lt.addVectors(mn.min,Br.min),mn.expandByPoint(Lt),Lt.addVectors(mn.max,Br.max),mn.expandByPoint(Lt)):(mn.expandByPoint(Br.min),mn.expandByPoint(Br.max))}mn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Lt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Lt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Lt.fromBufferAttribute(o,l),c&&(Os.fromBufferAttribute(e,l),Lt.add(Os)),i=Math.max(i,n.distanceToSquared(Lt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Fe(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let k=0;k<n.count;k++)o[k]=new T,c[k]=new T;let l=new T,h=new T,u=new T,d=new pe,f=new pe,m=new pe,b=new T,g=new T;function p(k,M,x){l.fromBufferAttribute(n,k),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,x),d.fromBufferAttribute(r,k),f.fromBufferAttribute(r,M),m.fromBufferAttribute(r,x),h.sub(l),u.sub(l),f.sub(d),m.sub(d);let C=1/(f.x*m.y-m.x*f.y);isFinite(C)&&(b.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(C),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(C),o[k].add(b),o[M].add(b),o[x].add(b),c[k].add(g),c[M].add(g),c[x].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let k=0,M=v.length;k<M;++k){let x=v[k],C=x.start,F=x.count;for(let U=C,W=C+F;U<W;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let _=new T,y=new T,P=new T,E=new T;function R(k){P.fromBufferAttribute(i,k),E.copy(P);let M=o[k];_.copy(M),_.sub(P.multiplyScalar(P.dot(M))).normalize(),y.crossVectors(E,M);let C=y.dot(c[k])<0?-1:1;a.setXYZW(k,_.x,_.y,_.z,C)}for(let k=0,M=v.length;k<M;++k){let x=v[k],C=x.start,F=x.count;for(let U=C,W=C+F;U<W;U+=3)R(e.getX(U+0)),R(e.getX(U+1)),R(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Fe(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new T,r=new T,a=new T,o=new T,c=new T,l=new T,h=new T,u=new T;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),b=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Lt.fromBufferAttribute(e,t),Lt.normalize(),e.setXYZ(t,Lt.x,Lt.y,Lt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let b=0,g=c.length;b<g;b++){o.isInterleavedBufferAttribute?f=c[b]*o.data.stride+o.offset:f=c[b]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new Fe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},tf=new Se,is=new Ui,Za=new sn,nf=new T,$a=new T,Ja=new T,Qa=new T,cl=new T,eo=new T,sf=new T,to=new T,ze=class extends ht{constructor(e=new at,t=new Tt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){eo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(cl.fromBufferAttribute(u,e),a?eo.addScaledVector(cl,h):eo.addScaledVector(cl.sub(t),h))}t.add(eo)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(r),is.copy(e.ray).recast(e.near),!(Za.containsPoint(is.origin)===!1&&(is.intersectSphere(Za,nf)===null||is.origin.distanceToSquared(nf)>(e.far-e.near)**2))&&(tf.copy(r).invert(),is.copy(e.ray).applyMatrix4(tf),!(n.boundingBox!==null&&is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,is)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,b=d.length;m<b;m++){let g=d[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),_=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=v,P=_;y<P;y+=3){let E=o.getX(y),R=o.getX(y+1),k=o.getX(y+2);i=no(this,p,e,n,l,h,u,E,R,k),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let g=m,p=b;g<p;g+=3){let v=o.getX(g),_=o.getX(g+1),y=o.getX(g+2);i=no(this,a,e,n,l,h,u,v,_,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,b=d.length;m<b;m++){let g=d[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),_=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let y=v,P=_;y<P;y+=3){let E=y,R=y+1,k=y+2;i=no(this,p,e,n,l,h,u,E,R,k),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),b=Math.min(c.count,f.start+f.count);for(let g=m,p=b;g<p;g+=3){let v=g,_=g+1,y=g+2;i=no(this,a,e,n,l,h,u,v,_,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function Lb(s,e,t,n,i,r,a,o){let c;if(e.side===an?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,e.side===vn,o),c===null)return null;to.copy(o),to.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(to);return l<t.near||l>t.far?null:{distance:l,point:to.clone(),object:s}}function no(s,e,t,n,i,r,a,o,c,l){s.getVertexPosition(o,$a),s.getVertexPosition(c,Ja),s.getVertexPosition(l,Qa);let h=Lb(s,e,t,n,$a,Ja,Qa,sf);if(h){let u=new T;Ii.getBarycoord(sf,$a,Ja,Qa,u),i&&(h.uv=Ii.getInterpolatedAttribute(i,o,c,l,u,new pe)),r&&(h.uv1=Ii.getInterpolatedAttribute(r,o,c,l,u,new pe)),a&&(h.normal=Ii.getInterpolatedAttribute(a,o,c,l,u,new T),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new T,materialIndex:0};Ii.getNormal($a,Ja,Qa,d.normal),h.face=d,h.barycoord=u}return h}var ia=class s extends at{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,i,a,2),m("x","z","y",1,-1,e,n,-t,i,a,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new nn(l,3)),this.setAttribute("normal",new nn(h,3)),this.setAttribute("uv",new nn(u,2));function m(b,g,p,v,_,y,P,E,R,k,M){let x=y/R,C=P/k,F=y/2,U=P/2,W=E/2,K=R+1,V=k+1,J=0,H=0,te=new T;for(let he=0;he<V;he++){let we=he*C-U;for(let Oe=0;Oe<K;Oe++){let rt=Oe*x-F;te[b]=rt*v,te[g]=we*_,te[p]=W,l.push(te.x,te.y,te.z),te[b]=0,te[g]=0,te[p]=E>0?1:-1,h.push(te.x,te.y,te.z),u.push(Oe/R),u.push(1-he/k),J+=1}}for(let he=0;he<k;he++)for(let we=0;we<R;we++){let Oe=d+we+K*he,rt=d+we+K*(he+1),X=d+(we+1)+K*(he+1),ee=d+(we+1)+K*he;c.push(Oe,rt,ee),c.push(rt,X,ee),H+=6}o.addGroup(f,H,M),f+=H,d+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function or(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function en(s){let e={};for(let t=0;t<s.length;t++){let n=or(s[t]);for(let i in n)e[i]=n[i]}return e}function Db(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function fp(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ve.workingColorSpace}var Nb={clone:or,merge:en},Fb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ub=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vn=class extends on{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fb,this.fragmentShader=Ub,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=or(e.uniforms),this.uniformsGroups=Db(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Po=class extends ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=si}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ki=new T,rf=new pe,af=new pe,St=class extends Po{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ar*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Zr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ar*2*Math.atan(Math.tan(Zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ki.x,ki.y).multiplyScalar(-e/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ki.x,ki.y).multiplyScalar(-e/ki.z)}getViewSize(e,t){return this.getViewBounds(e,rf,af),t.subVectors(af,rf)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Zr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Bs=-90,zs=1,oh=class extends ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new St(Bs,zs,e,t);i.layers=this.layers,this.add(i);let r=new St(Bs,zs,e,t);r.layers=this.layers,this.add(r);let a=new St(Bs,zs,e,t);a.layers=this.layers,this.add(a);let o=new St(Bs,zs,e,t);o.layers=this.layers,this.add(o);let c=new St(Bs,zs,e,t);c.layers=this.layers,this.add(c);let l=new St(Bs,zs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===si)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Mo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ko=class extends Nt{constructor(e,t,n,i,r,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:er,super(e,t,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ch=class extends ci{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ko(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:zt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ia(5,5,5),r=new Vn({name:"CubemapFromEquirect",uniforms:or(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:Di});r.uniforms.tEquirect.value=t;let a=new ze(i,r),o=t.minFilter;return t.minFilter===Dn&&(t.minFilter=zt),new oh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},ll=new T,Ob=new T,Bb=new Ne,In=class{constructor(e=new T(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=ll.subVectors(n,t).cross(Ob.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ll),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Bb.getNormalMatrix(e),i=this.coplanarPoint(ll).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ss=new sn,io=new T,sa=class{constructor(e=new In,t=new In,n=new In,i=new In,r=new In,a=new In){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=si){let n=this.planes,i=e.elements,r=i[0],a=i[1],o=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],f=i[8],m=i[9],b=i[10],g=i[11],p=i[12],v=i[13],_=i[14],y=i[15];if(n[0].setComponents(c-r,d-l,g-f,y-p).normalize(),n[1].setComponents(c+r,d+l,g+f,y+p).normalize(),n[2].setComponents(c+a,d+h,g+m,y+v).normalize(),n[3].setComponents(c-a,d-h,g-m,y-v).normalize(),n[4].setComponents(c-o,d-u,g-b,y-_).normalize(),t===si)n[5].setComponents(c+o,d+u,g+b,y+_).normalize();else if(t===Mo)n[5].setComponents(o,u,b,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(e){return ss.center.set(0,0,0),ss.radius=.7071067811865476,ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(io.x=i.normal.x>0?e.max.x:e.min.x,io.y=i.normal.y>0?e.max.y:e.min.y,io.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(io)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function pp(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function zb(s){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,o),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],b=u[f];b.start<=m.start+m.count+1?m.count=Math.max(m.count,b.start+b.count-m.start):(++d,u[d]=b)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let b=u[f];s.bufferSubData(l,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(s.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var cr=class s extends at{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=e/o,d=t/c,f=[],m=[],b=[],g=[];for(let p=0;p<h;p++){let v=p*d-a;for(let _=0;_<l;_++){let y=_*u-r;m.push(y,-v,0),b.push(0,0,1),g.push(_/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<o;v++){let _=v+l*p,y=v+l*(p+1),P=v+1+l*(p+1),E=v+1+l*p;f.push(_,y,E),f.push(y,P,E)}this.setIndex(f),this.setAttribute("position",new nn(m,3)),this.setAttribute("normal",new nn(b,3)),this.setAttribute("uv",new nn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Hb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vb=`#ifdef USE_ALPHAHASH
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
#endif`,Gb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jb=`#ifdef USE_AOMAP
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
#endif`,Yb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kb=`#ifdef USE_BATCHING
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
#endif`,Zb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$b=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ex=`#ifdef USE_IRIDESCENCE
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
#endif`,tx=`#ifdef USE_BUMPMAP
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
#endif`,nx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ix=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ax=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ox=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,hx=`#define PI 3.141592653589793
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
} // validated`,ux=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,dx=`vec3 transformedNormal = objectNormal;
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
#endif`,fx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,px=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bx="gl_FragColor = linearToOutputTexel( gl_FragColor );",xx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yx=`#ifdef USE_ENVMAP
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
#endif`,vx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_x=`#ifdef USE_ENVMAP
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
#endif`,wx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mx=`#ifdef USE_ENVMAP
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
#endif`,Sx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ex=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ax=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rx=`#ifdef USE_GRADIENTMAP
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
}`,Cx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Px=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ix=`uniform bool receiveShadow;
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
#endif`,Lx=`#ifdef USE_ENVMAP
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
#endif`,Dx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ox=`PhysicalMaterial material;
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
#endif`,Bx=`struct PhysicalMaterial {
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
}`,zx=`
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
#endif`,Hx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zx=`#if defined( USE_POINTS_UV )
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
#endif`,$x=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ey=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ty=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ny=`#ifdef USE_MORPHTARGETS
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
#endif`,iy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ry=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ay=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,oy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ly=`#ifdef USE_NORMALMAP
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
#endif`,hy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,uy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,py=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,my=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,by=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_y=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,My=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ey=`float getShadowMask() {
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
}`,Ty=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ay=`#ifdef USE_SKINNING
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
#endif`,Ry=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cy=`#ifdef USE_SKINNING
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
#endif`,Py=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ky=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Iy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ly=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dy=`#ifdef USE_TRANSMISSION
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
#endif`,Ny=`#ifdef USE_TRANSMISSION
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
#endif`,Fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Oy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,By=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hy=`uniform sampler2D t2D;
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
}`,Vy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xy=`#include <common>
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
}`,jy=`#if DEPTH_PACKING == 3200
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
}`,Yy=`#define DISTANCE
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
}`,Ky=`#define DISTANCE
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
}`,Zy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$y=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jy=`uniform float scale;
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
}`,Qy=`uniform vec3 diffuse;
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
}`,ev=`#include <common>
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
}`,tv=`uniform vec3 diffuse;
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
}`,nv=`#define LAMBERT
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
}`,iv=`#define LAMBERT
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
}`,sv=`#define MATCAP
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
}`,rv=`#define MATCAP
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
}`,av=`#define NORMAL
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
}`,ov=`#define NORMAL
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
}`,cv=`#define PHONG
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
}`,lv=`#define PHONG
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
}`,hv=`#define STANDARD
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
}`,uv=`#define STANDARD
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
}`,dv=`#define TOON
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
}`,fv=`#define TOON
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
}`,pv=`uniform float size;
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
}`,mv=`uniform vec3 diffuse;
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
}`,gv=`#include <common>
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
}`,bv=`uniform vec3 color;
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
}`,xv=`uniform float rotation;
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
}`,yv=`uniform vec3 diffuse;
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
}`,Ae={alphahash_fragment:Hb,alphahash_pars_fragment:Vb,alphamap_fragment:Gb,alphamap_pars_fragment:Wb,alphatest_fragment:qb,alphatest_pars_fragment:Xb,aomap_fragment:jb,aomap_pars_fragment:Yb,batching_pars_vertex:Kb,batching_vertex:Zb,begin_vertex:$b,beginnormal_vertex:Jb,bsdfs:Qb,iridescence_fragment:ex,bumpmap_pars_fragment:tx,clipping_planes_fragment:nx,clipping_planes_pars_fragment:ix,clipping_planes_pars_vertex:sx,clipping_planes_vertex:rx,color_fragment:ax,color_pars_fragment:ox,color_pars_vertex:cx,color_vertex:lx,common:hx,cube_uv_reflection_fragment:ux,defaultnormal_vertex:dx,displacementmap_pars_vertex:fx,displacementmap_vertex:px,emissivemap_fragment:mx,emissivemap_pars_fragment:gx,colorspace_fragment:bx,colorspace_pars_fragment:xx,envmap_fragment:yx,envmap_common_pars_fragment:vx,envmap_pars_fragment:_x,envmap_pars_vertex:wx,envmap_physical_pars_fragment:Lx,envmap_vertex:Mx,fog_vertex:Sx,fog_pars_vertex:Ex,fog_fragment:Tx,fog_pars_fragment:Ax,gradientmap_pars_fragment:Rx,lightmap_pars_fragment:Cx,lights_lambert_fragment:Px,lights_lambert_pars_fragment:kx,lights_pars_begin:Ix,lights_toon_fragment:Dx,lights_toon_pars_fragment:Nx,lights_phong_fragment:Fx,lights_phong_pars_fragment:Ux,lights_physical_fragment:Ox,lights_physical_pars_fragment:Bx,lights_fragment_begin:zx,lights_fragment_maps:Hx,lights_fragment_end:Vx,logdepthbuf_fragment:Gx,logdepthbuf_pars_fragment:Wx,logdepthbuf_pars_vertex:qx,logdepthbuf_vertex:Xx,map_fragment:jx,map_pars_fragment:Yx,map_particle_fragment:Kx,map_particle_pars_fragment:Zx,metalnessmap_fragment:$x,metalnessmap_pars_fragment:Jx,morphinstance_vertex:Qx,morphcolor_vertex:ey,morphnormal_vertex:ty,morphtarget_pars_vertex:ny,morphtarget_vertex:iy,normal_fragment_begin:sy,normal_fragment_maps:ry,normal_pars_fragment:ay,normal_pars_vertex:oy,normal_vertex:cy,normalmap_pars_fragment:ly,clearcoat_normal_fragment_begin:hy,clearcoat_normal_fragment_maps:uy,clearcoat_pars_fragment:dy,iridescence_pars_fragment:fy,opaque_fragment:py,packing:my,premultiplied_alpha_fragment:gy,project_vertex:by,dithering_fragment:xy,dithering_pars_fragment:yy,roughnessmap_fragment:vy,roughnessmap_pars_fragment:_y,shadowmap_pars_fragment:wy,shadowmap_pars_vertex:My,shadowmap_vertex:Sy,shadowmask_pars_fragment:Ey,skinbase_vertex:Ty,skinning_pars_vertex:Ay,skinning_vertex:Ry,skinnormal_vertex:Cy,specularmap_fragment:Py,specularmap_pars_fragment:ky,tonemapping_fragment:Iy,tonemapping_pars_fragment:Ly,transmission_fragment:Dy,transmission_pars_fragment:Ny,uv_pars_fragment:Fy,uv_pars_vertex:Uy,uv_vertex:Oy,worldpos_vertex:By,background_vert:zy,background_frag:Hy,backgroundCube_vert:Vy,backgroundCube_frag:Gy,cube_vert:Wy,cube_frag:qy,depth_vert:Xy,depth_frag:jy,distanceRGBA_vert:Yy,distanceRGBA_frag:Ky,equirect_vert:Zy,equirect_frag:$y,linedashed_vert:Jy,linedashed_frag:Qy,meshbasic_vert:ev,meshbasic_frag:tv,meshlambert_vert:nv,meshlambert_frag:iv,meshmatcap_vert:sv,meshmatcap_frag:rv,meshnormal_vert:av,meshnormal_frag:ov,meshphong_vert:cv,meshphong_frag:lv,meshphysical_vert:hv,meshphysical_frag:uv,meshtoon_vert:dv,meshtoon_frag:fv,points_vert:pv,points_frag:mv,shadow_vert:gv,shadow_frag:bv,sprite_vert:xv,sprite_frag:yv},ne={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ne}},envmap:{envMap:{value:null},envMapRotation:{value:new Ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ne},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0},uvTransform:{value:new Ne}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}}},Bn={basic:{uniforms:en([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.fog]),vertexShader:Ae.meshbasic_vert,fragmentShader:Ae.meshbasic_frag},lambert:{uniforms:en([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,ne.lights,{emissive:{value:new ie(0)}}]),vertexShader:Ae.meshlambert_vert,fragmentShader:Ae.meshlambert_frag},phong:{uniforms:en([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,ne.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30}}]),vertexShader:Ae.meshphong_vert,fragmentShader:Ae.meshphong_frag},standard:{uniforms:en([ne.common,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.roughnessmap,ne.metalnessmap,ne.fog,ne.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag},toon:{uniforms:en([ne.common,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.gradientmap,ne.fog,ne.lights,{emissive:{value:new ie(0)}}]),vertexShader:Ae.meshtoon_vert,fragmentShader:Ae.meshtoon_frag},matcap:{uniforms:en([ne.common,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,{matcap:{value:null}}]),vertexShader:Ae.meshmatcap_vert,fragmentShader:Ae.meshmatcap_frag},points:{uniforms:en([ne.points,ne.fog]),vertexShader:Ae.points_vert,fragmentShader:Ae.points_frag},dashed:{uniforms:en([ne.common,ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ae.linedashed_vert,fragmentShader:Ae.linedashed_frag},depth:{uniforms:en([ne.common,ne.displacementmap]),vertexShader:Ae.depth_vert,fragmentShader:Ae.depth_frag},normal:{uniforms:en([ne.common,ne.bumpmap,ne.normalmap,ne.displacementmap,{opacity:{value:1}}]),vertexShader:Ae.meshnormal_vert,fragmentShader:Ae.meshnormal_frag},sprite:{uniforms:en([ne.sprite,ne.fog]),vertexShader:Ae.sprite_vert,fragmentShader:Ae.sprite_frag},background:{uniforms:{uvTransform:{value:new Ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ae.background_vert,fragmentShader:Ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ne}},vertexShader:Ae.backgroundCube_vert,fragmentShader:Ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ae.cube_vert,fragmentShader:Ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ae.equirect_vert,fragmentShader:Ae.equirect_frag},distanceRGBA:{uniforms:en([ne.common,ne.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ae.distanceRGBA_vert,fragmentShader:Ae.distanceRGBA_frag},shadow:{uniforms:en([ne.lights,ne.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:Ae.shadow_vert,fragmentShader:Ae.shadow_frag}};Bn.physical={uniforms:en([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ne},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ne},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ne},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ne},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ne},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ne}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag};var so={r:0,b:0,g:0},rs=new _n,vv=new Se;function _v(s,e,t,n,i,r,a){let o=new ie(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function m(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?t:e).get(_)),_}function b(v){let _=!1,y=m(v);y===null?p(o,c):y&&y.isColor&&(p(y,1),_=!0);let P=s.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(v,_){let y=m(_);y&&(y.isCubeTexture||y.mapping===Ko)?(h===void 0&&(h=new ze(new ia(1,1,1),new Vn({name:"BackgroundCubeMaterial",uniforms:or(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),rs.copy(_.backgroundRotation),rs.x*=-1,rs.y*=-1,rs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(vv.makeRotationFromEuler(rs)),h.material.toneMapped=Ve.getTransfer(y.colorSpace)!==it,(u!==y||d!==y.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=s.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ze(new cr(2,2),new Vn({name:"BackgroundMaterial",uniforms:or(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Ve.getTransfer(y.colorSpace)!==it,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,f=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,_){v.getRGB(so,fp(s)),n.buffers.color.setClear(so.r,so.g,so.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(v,_=1){o.set(v),c=_,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(o,c)},render:b,addToRenderList:g}}function wv(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(x,C,F,U,W){let K=!1,V=u(U,F,C);r!==V&&(r=V,l(r.object)),K=f(x,U,F,W),K&&m(x,U,F,W),W!==null&&e.update(W,s.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,y(x,C,F,U),W!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return s.createVertexArray()}function l(x){return s.bindVertexArray(x)}function h(x){return s.deleteVertexArray(x)}function u(x,C,F){let U=F.wireframe===!0,W=n[x.id];W===void 0&&(W={},n[x.id]=W);let K=W[C.id];K===void 0&&(K={},W[C.id]=K);let V=K[U];return V===void 0&&(V=d(c()),K[U]=V),V}function d(x){let C=[],F=[],U=[];for(let W=0;W<t;W++)C[W]=0,F[W]=0,U[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:F,attributeDivisors:U,object:x,attributes:{},index:null}}function f(x,C,F,U){let W=r.attributes,K=C.attributes,V=0,J=F.getAttributes();for(let H in J)if(J[H].location>=0){let he=W[H],we=K[H];if(we===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(we=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(we=x.instanceColor)),he===void 0||he.attribute!==we||we&&he.data!==we.data)return!0;V++}return r.attributesNum!==V||r.index!==U}function m(x,C,F,U){let W={},K=C.attributes,V=0,J=F.getAttributes();for(let H in J)if(J[H].location>=0){let he=K[H];he===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(he=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(he=x.instanceColor));let we={};we.attribute=he,he&&he.data&&(we.data=he.data),W[H]=we,V++}r.attributes=W,r.attributesNum=V,r.index=U}function b(){let x=r.newAttributes;for(let C=0,F=x.length;C<F;C++)x[C]=0}function g(x){p(x,0)}function p(x,C){let F=r.newAttributes,U=r.enabledAttributes,W=r.attributeDivisors;F[x]=1,U[x]===0&&(s.enableVertexAttribArray(x),U[x]=1),W[x]!==C&&(s.vertexAttribDivisor(x,C),W[x]=C)}function v(){let x=r.newAttributes,C=r.enabledAttributes;for(let F=0,U=C.length;F<U;F++)C[F]!==x[F]&&(s.disableVertexAttribArray(F),C[F]=0)}function _(x,C,F,U,W,K,V){V===!0?s.vertexAttribIPointer(x,C,F,W,K):s.vertexAttribPointer(x,C,F,U,W,K)}function y(x,C,F,U){b();let W=U.attributes,K=F.getAttributes(),V=C.defaultAttributeValues;for(let J in K){let H=K[J];if(H.location>=0){let te=W[J];if(te===void 0&&(J==="instanceMatrix"&&x.instanceMatrix&&(te=x.instanceMatrix),J==="instanceColor"&&x.instanceColor&&(te=x.instanceColor)),te!==void 0){let he=te.normalized,we=te.itemSize,Oe=e.get(te);if(Oe===void 0)continue;let rt=Oe.buffer,X=Oe.type,ee=Oe.bytesPerElement,xe=X===s.INT||X===s.UNSIGNED_INT||te.gpuType===Dh;if(te.isInterleavedBufferAttribute){let re=te.data,Re=re.stride,Ie=te.offset;if(re.isInstancedInterleavedBuffer){for(let Be=0;Be<H.locationSize;Be++)p(H.location+Be,re.meshPerAttribute);x.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Be=0;Be<H.locationSize;Be++)g(H.location+Be);s.bindBuffer(s.ARRAY_BUFFER,rt);for(let Be=0;Be<H.locationSize;Be++)_(H.location+Be,we/H.locationSize,X,he,Re*ee,(Ie+we/H.locationSize*Be)*ee,xe)}else{if(te.isInstancedBufferAttribute){for(let re=0;re<H.locationSize;re++)p(H.location+re,te.meshPerAttribute);x.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let re=0;re<H.locationSize;re++)g(H.location+re);s.bindBuffer(s.ARRAY_BUFFER,rt);for(let re=0;re<H.locationSize;re++)_(H.location+re,we/H.locationSize,X,he,we*ee,we/H.locationSize*re*ee,xe)}}else if(V!==void 0){let he=V[J];if(he!==void 0)switch(he.length){case 2:s.vertexAttrib2fv(H.location,he);break;case 3:s.vertexAttrib3fv(H.location,he);break;case 4:s.vertexAttrib4fv(H.location,he);break;default:s.vertexAttrib1fv(H.location,he)}}}}v()}function P(){k();for(let x in n){let C=n[x];for(let F in C){let U=C[F];for(let W in U)h(U[W].object),delete U[W];delete C[F]}delete n[x]}}function E(x){if(n[x.id]===void 0)return;let C=n[x.id];for(let F in C){let U=C[F];for(let W in U)h(U[W].object),delete U[W];delete C[F]}delete n[x.id]}function R(x){for(let C in n){let F=n[C];if(F[x.id]===void 0)continue;let U=F[x.id];for(let W in U)h(U[W].object),delete U[W];delete F[x.id]}}function k(){M(),a=!0,r!==i&&(r=i,l(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:k,resetDefaultState:M,dispose:P,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:b,enableAttribute:g,disableUnusedAttributes:v}}function Mv(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)a(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let m=0;for(let b=0;b<u;b++)m+=h[b]*d[b];t.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Sv(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(R){return!(R!==Ht&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let k=R===xr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==ai&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==tn&&!k)}function c(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),P=m>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:b,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:P,maxSamples:E}}function Ev(s){let e=this,t=null,n=0,i=!1,r=!1,a=new In,o=new Ne,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,b=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):l();else{let v=r?0:n,_=v*4,y=p.clippingState||null;c.value=y,y=h(m,d,_,f);for(let P=0;P!==_;++P)y[P]=t[P];p.clippingState=y,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let b=u!==null?u.length:0,g=null;if(b!==0){if(g=c.value,m!==!0||g===null){let p=f+b*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,y=f;_!==b;++_,y+=4)a.copy(u[_]).applyMatrix4(v,o),a.normal.toArray(g,y),g[y+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}function Tv(s){let e=new WeakMap;function t(a,o){return o===Qr?a.mapping=er:o===kl&&(a.mapping=tr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Qr||o===kl)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new ch(c.height);return l.fromEquirectangularTexture(s,a),e.set(a,l),a.addEventListener("dispose",i),t(l.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var lr=class extends Po{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ys=4,of=[.125,.215,.35,.446,.526,.582],ls=20,hl=new lr,cf=new ie,ul=null,dl=0,fl=0,pl=!1,os=(1+Math.sqrt(5))/2,Hs=1/os,lf=[new T(-os,Hs,0),new T(os,Hs,0),new T(-Hs,0,os),new T(Hs,0,os),new T(0,os,-Hs),new T(0,os,Hs),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)],Io=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){ul=this._renderer.getRenderTarget(),dl=this._renderer.getActiveCubeFace(),fl=this._renderer.getActiveMipmapLevel(),pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=df(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ul,dl,fl),this._renderer.xr.enabled=pl,e.scissorTest=!1,ro(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===er||e.mapping===tr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ul=this._renderer.getRenderTarget(),dl=this._renderer.getActiveCubeFace(),fl=this._renderer.getActiveMipmapLevel(),pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:zt,minFilter:zt,generateMipmaps:!1,type:xr,format:Ht,colorSpace:Ft,depthBuffer:!1},i=hf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Av(r)),this._blurMaterial=Rv(r,e,t)}return i}_compileMaterial(e){let t=new ze(this._lodPlanes[0],e);this._renderer.compile(t,hl)}_sceneToCubeUV(e,t,n,i){let o=new St(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(cf),h.toneMapping=Ni,h.autoClear=!1;let f=new Tt({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),m=new ze(new ia,f),b=!1,g=e.background;g?g.isColor&&(f.color.copy(g),e.background=null,b=!0):(f.color.copy(cf),b=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):v===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));let _=this._cubeSize;ro(i,v*_,p>2?_:0,_,_),h.setRenderTarget(i),b&&h.render(m,o),h.render(e,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===er||e.mapping===tr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=df()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=uf());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new ze(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;ro(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,hl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=lf[(i-r-1)%lf.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ze(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ls-1),b=r/m,g=isFinite(r)?1+Math.floor(h*b):ls;g>ls&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ls}`);let p=[],v=0;for(let R=0;R<ls;++R){let k=R/b,M=Math.exp(-k*k/2);p.push(M),R===0?v+=M:R<g&&(v+=2*M)}for(let R=0;R<p.length;R++)p[R]=p[R]/v;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:_}=this;d.dTheta.value=m,d.mipInt.value=_-n;let y=this._sizeLods[i],P=3*y*(i>_-Ys?i-_+Ys:0),E=4*(this._cubeSize-y);ro(t,P,E,3*y,2*y),c.setRenderTarget(t),c.render(u,hl)}};function Av(s){let e=[],t=[],n=[],i=s,r=s-Ys+1+of.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);t.push(o);let c=1/o;a>s-Ys?c=of[a-s+Ys-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,b=3,g=2,p=1,v=new Float32Array(b*m*f),_=new Float32Array(g*m*f),y=new Float32Array(p*m*f);for(let E=0;E<f;E++){let R=E%3*2/3-1,k=E>2?0:-1,M=[R,k,0,R+2/3,k,0,R+2/3,k+1,0,R,k,0,R+2/3,k+1,0,R,k+1,0];v.set(M,b*m*E),_.set(d,g*m*E);let x=[E,E,E,E,E,E];y.set(x,p*m*E)}let P=new at;P.setAttribute("position",new Fe(v,b)),P.setAttribute("uv",new Fe(_,g)),P.setAttribute("faceIndex",new Fe(y,p)),e.push(P),i>Ys&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function hf(s,e,t){let n=new ci(s,e,t);return n.texture.mapping=Ko,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ro(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Rv(s,e,t){let n=new Float32Array(ls),i=new T(0,1,0);return new Vn({name:"SphericalGaussianBlur",defines:{n:ls,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Vh(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function uf(){return new Vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vh(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function df(){return new Vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Vh(){return`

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
	`}function Cv(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Qr||c===kl,h=c===er||c===tr;if(l||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Io(s)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return l&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new Io(s)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Pv(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&jr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function kv(s,e,t,n){let i={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);for(let m in d.morphAttributes){let b=d.morphAttributes[m];for(let g=0,p=b.length;g<p;g++)e.remove(b[g])}d.removeEventListener("dispose",a),delete i[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let m in d)e.update(d[m],s.ARRAY_BUFFER);let f=u.morphAttributes;for(let m in f){let b=f[m];for(let g=0,p=b.length;g<p;g++)e.update(b[g],s.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,m=u.attributes.position,b=0;if(f!==null){let v=f.array;b=f.version;for(let _=0,y=v.length;_<y;_+=3){let P=v[_+0],E=v[_+1],R=v[_+2];d.push(P,E,E,R,R,P)}}else if(m!==void 0){let v=m.array;b=m.version;for(let _=0,y=v.length/3-1;_<y;_+=3){let P=_+0,E=_+1,R=_+2;d.push(P,E,E,R,R,P)}}else return;let g=new(up(d)?Co:Ro)(d,1);g.version=b;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Iv(s,e,t){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*a),t.update(f,n,1)}function l(d,f,m){m!==0&&(s.drawElementsInstanced(n,f,r,d*a,m),t.update(f,n,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function u(d,f,m,b){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],b[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,b,0,m);let p=0;for(let v=0;v<m;v++)p+=f[v]*b[v];t.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Lv(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Dv(s,e,t){let n=new WeakMap,i=new Xe;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let M=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],_=0;f===!0&&(_=1),m===!0&&(_=2),b===!0&&(_=3);let y=o.attributes.position.count*_,P=1;y>e.maxTextureSize&&(P=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*P*4*u),R=new Eo(E,y,P,u);R.type=tn,R.needsUpdate=!0;let k=_*4;for(let x=0;x<u;x++){let C=g[x],F=p[x],U=v[x],W=y*P*4*x;for(let K=0;K<C.count;K++){let V=K*k;f===!0&&(i.fromBufferAttribute(C,K),E[W+V+0]=i.x,E[W+V+1]=i.y,E[W+V+2]=i.z,E[W+V+3]=0),m===!0&&(i.fromBufferAttribute(F,K),E[W+V+4]=i.x,E[W+V+5]=i.y,E[W+V+6]=i.z,E[W+V+7]=0),b===!0&&(i.fromBufferAttribute(U,K),E[W+V+8]=i.x,E[W+V+9]=i.y,E[W+V+10]=i.z,E[W+V+11]=U.itemSize===4?i.w:1)}}d={count:u,texture:R,size:new pe(y,P)},n.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<l.length;b++)f+=l[b];let m=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Nv(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function a(){i=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var Lo=class extends Nt{constructor(e,t,n,i,r,a,o,c,l,h=Zs){if(h!==Zs&&h!==ir)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Zs&&(n=hs),n===void 0&&h===ir&&(n=nr),super(null,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:jt,this.minFilter=c!==void 0?c:jt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},mp=new Nt,ff=new Lo(1,1),gp=new Eo,bp=new To,xp=new ko,pf=[],mf=[],gf=new Float32Array(16),bf=new Float32Array(9),xf=new Float32Array(4);function yr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=pf[i];if(r===void 0&&(r=new Float32Array(i),pf[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Ct(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Pt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Qo(s,e){let t=mf[e];t===void 0&&(t=new Int32Array(e),mf[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Fv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Uv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;s.uniform2fv(this.addr,e),Pt(t,e)}}function Ov(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;s.uniform3fv(this.addr,e),Pt(t,e)}}function Bv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;s.uniform4fv(this.addr,e),Pt(t,e)}}function zv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,n))return;xf.set(n),s.uniformMatrix2fv(this.addr,!1,xf),Pt(t,n)}}function Hv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,n))return;bf.set(n),s.uniformMatrix3fv(this.addr,!1,bf),Pt(t,n)}}function Vv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,n))return;gf.set(n),s.uniformMatrix4fv(this.addr,!1,gf),Pt(t,n)}}function Gv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Wv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;s.uniform2iv(this.addr,e),Pt(t,e)}}function qv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;s.uniform3iv(this.addr,e),Pt(t,e)}}function Xv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;s.uniform4iv(this.addr,e),Pt(t,e)}}function jv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Yv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;s.uniform2uiv(this.addr,e),Pt(t,e)}}function Kv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;s.uniform3uiv(this.addr,e),Pt(t,e)}}function Zv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;s.uniform4uiv(this.addr,e),Pt(t,e)}}function $v(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(ff.compareFunction=hp,r=ff):r=mp,t.setTexture2D(e||r,i)}function Jv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||bp,i)}function Qv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||xp,i)}function e_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||gp,i)}function t_(s){switch(s){case 5126:return Fv;case 35664:return Uv;case 35665:return Ov;case 35666:return Bv;case 35674:return zv;case 35675:return Hv;case 35676:return Vv;case 5124:case 35670:return Gv;case 35667:case 35671:return Wv;case 35668:case 35672:return qv;case 35669:case 35673:return Xv;case 5125:return jv;case 36294:return Yv;case 36295:return Kv;case 36296:return Zv;case 35678:case 36198:case 36298:case 36306:case 35682:return $v;case 35679:case 36299:case 36307:return Jv;case 35680:case 36300:case 36308:case 36293:return Qv;case 36289:case 36303:case 36311:case 36292:return e_}}function n_(s,e){s.uniform1fv(this.addr,e)}function i_(s,e){let t=yr(e,this.size,2);s.uniform2fv(this.addr,t)}function s_(s,e){let t=yr(e,this.size,3);s.uniform3fv(this.addr,t)}function r_(s,e){let t=yr(e,this.size,4);s.uniform4fv(this.addr,t)}function a_(s,e){let t=yr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function o_(s,e){let t=yr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function c_(s,e){let t=yr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function l_(s,e){s.uniform1iv(this.addr,e)}function h_(s,e){s.uniform2iv(this.addr,e)}function u_(s,e){s.uniform3iv(this.addr,e)}function d_(s,e){s.uniform4iv(this.addr,e)}function f_(s,e){s.uniform1uiv(this.addr,e)}function p_(s,e){s.uniform2uiv(this.addr,e)}function m_(s,e){s.uniform3uiv(this.addr,e)}function g_(s,e){s.uniform4uiv(this.addr,e)}function b_(s,e,t){let n=this.cache,i=e.length,r=Qo(t,i);Ct(n,r)||(s.uniform1iv(this.addr,r),Pt(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||mp,r[a])}function x_(s,e,t){let n=this.cache,i=e.length,r=Qo(t,i);Ct(n,r)||(s.uniform1iv(this.addr,r),Pt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||bp,r[a])}function y_(s,e,t){let n=this.cache,i=e.length,r=Qo(t,i);Ct(n,r)||(s.uniform1iv(this.addr,r),Pt(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||xp,r[a])}function v_(s,e,t){let n=this.cache,i=e.length,r=Qo(t,i);Ct(n,r)||(s.uniform1iv(this.addr,r),Pt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||gp,r[a])}function __(s){switch(s){case 5126:return n_;case 35664:return i_;case 35665:return s_;case 35666:return r_;case 35674:return a_;case 35675:return o_;case 35676:return c_;case 5124:case 35670:return l_;case 35667:case 35671:return h_;case 35668:case 35672:return u_;case 35669:case 35673:return d_;case 5125:return f_;case 36294:return p_;case 36295:return m_;case 36296:return g_;case 35678:case 36198:case 36298:case 36306:case 35682:return b_;case 35679:case 36299:case 36307:return x_;case 35680:case 36300:case 36308:case 36293:return y_;case 36289:case 36303:case 36311:case 36292:return v_}}var lh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=t_(t.type)}},hh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=__(t.type)}},uh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},ml=/(\w+)(\])?(\[|\.)?/g;function yf(s,e){s.seq.push(e),s.map[e.id]=e}function w_(s,e,t){let n=s.name,i=n.length;for(ml.lastIndex=0;;){let r=ml.exec(n),a=ml.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){yf(t,l===void 0?new lh(o,s,e):new hh(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new uh(o),yf(t,u)),t=u}}}var Js=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);w_(r,a,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function vf(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var M_=37297,S_=0;function E_(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var _f=new Ne;function T_(s){Ve._getMatrix(_f,Ve.workingColorSpace,s);let e=`mat3( ${_f.elements.map(t=>t.toFixed(4))} )`;switch(Ve.getTransfer(s)){case Jo:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function wf(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+E_(s.getShaderSource(e),a)}else return i}function A_(s,e){let t=T_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function R_(s,e){let t;switch(e){case Og:t="Linear";break;case Bg:t="Reinhard";break;case zg:t="Cineon";break;case Ih:t="ACESFilmic";break;case Vg:t="AgX";break;case Gg:t="Neutral";break;case Hg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ao=new T;function C_(){Ve.getLuminanceCoefficients(ao);let s=ao.x.toFixed(4),e=ao.y.toFixed(4),t=ao.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function P_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yr).join(`
`)}function k_(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function I_(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Yr(s){return s!==""}function Mf(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Sf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var L_=/^[ \t]*#include +<([\w\d./]+)>/gm;function dh(s){return s.replace(L_,N_)}var D_=new Map;function N_(s,e){let t=Ae[e];if(t===void 0){let n=D_.get(e);if(n!==void 0)t=Ae[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return dh(t)}var F_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ef(s){return s.replace(F_,U_)}function U_(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Tf(s){let e=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function O_(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===$f?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===bg?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ni&&(e="SHADOWMAP_TYPE_VSM"),e}function B_(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case er:case tr:e="ENVMAP_TYPE_CUBE";break;case Ko:e="ENVMAP_TYPE_CUBE_UV";break}return e}function z_(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===tr&&(e="ENVMAP_MODE_REFRACTION"),e}function H_(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Jf:e="ENVMAP_BLENDING_MULTIPLY";break;case Fg:e="ENVMAP_BLENDING_MIX";break;case Ug:e="ENVMAP_BLENDING_ADD";break}return e}function V_(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function G_(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=O_(t),l=B_(t),h=z_(t),u=H_(t),d=V_(t),f=P_(t),m=k_(r),b=i.createProgram(),g,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Yr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Yr).join(`
`),p.length>0&&(p+=`
`)):(g=[Tf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yr).join(`
`),p=[Tf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ni?"#define TONE_MAPPING":"",t.toneMapping!==Ni?Ae.tonemapping_pars_fragment:"",t.toneMapping!==Ni?R_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ae.colorspace_pars_fragment,A_("linearToOutputTexel",t.outputColorSpace),C_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Yr).join(`
`)),a=dh(a),a=Mf(a,t),a=Sf(a,t),o=dh(o),o=Mf(o,t),o=Sf(o,t),a=Ef(a),o=Ef(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Od?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Od?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=v+g+a,y=v+p+o,P=vf(i,i.VERTEX_SHADER,_),E=vf(i,i.FRAGMENT_SHADER,y);i.attachShader(b,P),i.attachShader(b,E),t.index0AttributeName!==void 0?i.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(b,0,"position"),i.linkProgram(b);function R(C){if(s.debug.checkShaderErrors){let F=i.getProgramInfoLog(b).trim(),U=i.getShaderInfoLog(P).trim(),W=i.getShaderInfoLog(E).trim(),K=!0,V=!0;if(i.getProgramParameter(b,i.LINK_STATUS)===!1)if(K=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,b,P,E);else{let J=wf(i,P,"vertex"),H=wf(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(b,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+F+`
`+J+`
`+H)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(U===""||W==="")&&(V=!1);V&&(C.diagnostics={runnable:K,programLog:F,vertexShader:{log:U,prefix:g},fragmentShader:{log:W,prefix:p}})}i.deleteShader(P),i.deleteShader(E),k=new Js(i,b),M=I_(i,b)}let k;this.getUniforms=function(){return k===void 0&&R(this),k};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=i.getProgramParameter(b,M_)),x},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=S_++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=P,this.fragmentShader=E,this}var W_=0,fh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ph(e),t.set(e,n)),n}},ph=class{constructor(e){this.id=W_++,this.code=e,this.usedTimes=0}};function q_(s,e,t,n,i,r,a){let o=new Ao,c=new fh,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,x,C,F,U){let W=F.fog,K=U.geometry,V=M.isMeshStandardMaterial?F.environment:null,J=(M.isMeshStandardMaterial?t:e).get(M.envMap||V),H=J&&J.mapping===Ko?J.image.height:null,te=m[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let he=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,we=he!==void 0?he.length:0,Oe=0;K.morphAttributes.position!==void 0&&(Oe=1),K.morphAttributes.normal!==void 0&&(Oe=2),K.morphAttributes.color!==void 0&&(Oe=3);let rt,X,ee,xe;if(te){let tt=Bn[te];rt=tt.vertexShader,X=tt.fragmentShader}else rt=M.vertexShader,X=M.fragmentShader,c.update(M),ee=c.getVertexShaderID(M),xe=c.getFragmentShaderID(M);let re=s.getRenderTarget(),Re=s.state.buffers.depth.getReversed(),Ie=U.isInstancedMesh===!0,Be=U.isBatchedMesh===!0,xt=!!M.map,je=!!M.matcap,Mt=!!J,N=!!M.aoMap,bn=!!M.lightMap,Ge=!!M.bumpMap,We=!!M.normalMap,Ee=!!M.displacementMap,ft=!!M.emissiveMap,Me=!!M.metalnessMap,A=!!M.roughnessMap,w=M.anisotropy>0,O=M.clearcoat>0,j=M.dispersion>0,Z=M.iridescence>0,q=M.sheen>0,ye=M.transmission>0,ae=w&&!!M.anisotropyMap,ue=O&&!!M.clearcoatMap,Ye=O&&!!M.clearcoatNormalMap,$=O&&!!M.clearcoatRoughnessMap,de=Z&&!!M.iridescenceMap,Te=Z&&!!M.iridescenceThicknessMap,Ce=q&&!!M.sheenColorMap,fe=q&&!!M.sheenRoughnessMap,qe=!!M.specularMap,Ue=!!M.specularColorMap,ot=!!M.specularIntensityMap,I=ye&&!!M.transmissionMap,se=ye&&!!M.thicknessMap,G=!!M.gradientMap,Y=!!M.alphaMap,le=M.alphaTest>0,oe=!!M.alphaHash,Le=!!M.extensions,vt=Ni;M.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(vt=s.toneMapping);let Wt={shaderID:te,shaderType:M.type,shaderName:M.name,vertexShader:rt,fragmentShader:X,defines:M.defines,customVertexShaderID:ee,customFragmentShaderID:xe,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Be,batchingColor:Be&&U._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&U.instanceColor!==null,instancingMorph:Ie&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:re===null?s.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Ft,alphaToCoverage:!!M.alphaToCoverage,map:xt,matcap:je,envMap:Mt,envMapMode:Mt&&J.mapping,envMapCubeUVHeight:H,aoMap:N,lightMap:bn,bumpMap:Ge,normalMap:We,displacementMap:d&&Ee,emissiveMap:ft,normalMapObjectSpace:We&&M.normalMapType===Yg,normalMapTangentSpace:We&&M.normalMapType===lp,metalnessMap:Me,roughnessMap:A,anisotropy:w,anisotropyMap:ae,clearcoat:O,clearcoatMap:ue,clearcoatNormalMap:Ye,clearcoatRoughnessMap:$,dispersion:j,iridescence:Z,iridescenceMap:de,iridescenceThicknessMap:Te,sheen:q,sheenColorMap:Ce,sheenRoughnessMap:fe,specularMap:qe,specularColorMap:Ue,specularIntensityMap:ot,transmission:ye,transmissionMap:I,thicknessMap:se,gradientMap:G,opaque:M.transparent===!1&&M.blending===Ks&&M.alphaToCoverage===!1,alphaMap:Y,alphaTest:le,alphaHash:oe,combine:M.combine,mapUv:xt&&b(M.map.channel),aoMapUv:N&&b(M.aoMap.channel),lightMapUv:bn&&b(M.lightMap.channel),bumpMapUv:Ge&&b(M.bumpMap.channel),normalMapUv:We&&b(M.normalMap.channel),displacementMapUv:Ee&&b(M.displacementMap.channel),emissiveMapUv:ft&&b(M.emissiveMap.channel),metalnessMapUv:Me&&b(M.metalnessMap.channel),roughnessMapUv:A&&b(M.roughnessMap.channel),anisotropyMapUv:ae&&b(M.anisotropyMap.channel),clearcoatMapUv:ue&&b(M.clearcoatMap.channel),clearcoatNormalMapUv:Ye&&b(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&b(M.clearcoatRoughnessMap.channel),iridescenceMapUv:de&&b(M.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&b(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&b(M.sheenColorMap.channel),sheenRoughnessMapUv:fe&&b(M.sheenRoughnessMap.channel),specularMapUv:qe&&b(M.specularMap.channel),specularColorMapUv:Ue&&b(M.specularColorMap.channel),specularIntensityMapUv:ot&&b(M.specularIntensityMap.channel),transmissionMapUv:I&&b(M.transmissionMap.channel),thicknessMapUv:se&&b(M.thicknessMap.channel),alphaMapUv:Y&&b(M.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(We||w),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!K.attributes.uv&&(xt||Y),fog:!!W,useFog:M.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Re,skinning:U.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:Oe,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:vt,decodeVideoTexture:xt&&M.map.isVideoTexture===!0&&Ve.getTransfer(M.map.colorSpace)===it,decodeVideoTextureEmissive:ft&&M.emissiveMap.isVideoTexture===!0&&Ve.getTransfer(M.emissiveMap.colorSpace)===it,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===_t,flipSided:M.side===an,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Le&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&M.extensions.multiDraw===!0||Be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Wt.vertexUv1s=l.has(1),Wt.vertexUv2s=l.has(2),Wt.vertexUv3s=l.has(3),l.clear(),Wt}function p(M){let x=[];if(M.shaderID?x.push(M.shaderID):(x.push(M.customVertexShaderID),x.push(M.customFragmentShaderID)),M.defines!==void 0)for(let C in M.defines)x.push(C),x.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(v(x,M),_(x,M),x.push(s.outputColorSpace)),x.push(M.customProgramCacheKey),x.join()}function v(M,x){M.push(x.precision),M.push(x.outputColorSpace),M.push(x.envMapMode),M.push(x.envMapCubeUVHeight),M.push(x.mapUv),M.push(x.alphaMapUv),M.push(x.lightMapUv),M.push(x.aoMapUv),M.push(x.bumpMapUv),M.push(x.normalMapUv),M.push(x.displacementMapUv),M.push(x.emissiveMapUv),M.push(x.metalnessMapUv),M.push(x.roughnessMapUv),M.push(x.anisotropyMapUv),M.push(x.clearcoatMapUv),M.push(x.clearcoatNormalMapUv),M.push(x.clearcoatRoughnessMapUv),M.push(x.iridescenceMapUv),M.push(x.iridescenceThicknessMapUv),M.push(x.sheenColorMapUv),M.push(x.sheenRoughnessMapUv),M.push(x.specularMapUv),M.push(x.specularColorMapUv),M.push(x.specularIntensityMapUv),M.push(x.transmissionMapUv),M.push(x.thicknessMapUv),M.push(x.combine),M.push(x.fogExp2),M.push(x.sizeAttenuation),M.push(x.morphTargetsCount),M.push(x.morphAttributeCount),M.push(x.numDirLights),M.push(x.numPointLights),M.push(x.numSpotLights),M.push(x.numSpotLightMaps),M.push(x.numHemiLights),M.push(x.numRectAreaLights),M.push(x.numDirLightShadows),M.push(x.numPointLightShadows),M.push(x.numSpotLightShadows),M.push(x.numSpotLightShadowsWithMaps),M.push(x.numLightProbes),M.push(x.shadowMapType),M.push(x.toneMapping),M.push(x.numClippingPlanes),M.push(x.numClipIntersection),M.push(x.depthPacking)}function _(M,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),M.push(o.mask)}function y(M){let x=m[M.type],C;if(x){let F=Bn[x];C=Nb.clone(F.uniforms)}else C=M.uniforms;return C}function P(M,x){let C;for(let F=0,U=h.length;F<U;F++){let W=h[F];if(W.cacheKey===x){C=W,++C.usedTimes;break}}return C===void 0&&(C=new G_(s,x,M,r),h.push(C)),C}function E(M){if(--M.usedTimes===0){let x=h.indexOf(M);h[x]=h[h.length-1],h.pop(),M.destroy()}}function R(M){c.remove(M)}function k(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:P,releaseProgram:E,releaseShaderCache:R,programs:h,dispose:k}}function X_(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function j_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Af(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Rf(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u,d,f,m,b,g){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:b,group:g},s[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=b,p.group=g),e++,p}function o(u,d,f,m,b,g){let p=a(u,d,f,m,b,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function c(u,d,f,m,b,g){let p=a(u,d,f,m,b,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||j_),n.length>1&&n.sort(d||Af),i.length>1&&i.sort(d||Af)}function h(){for(let u=e,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:h,sort:l}}function Y_(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new Rf,s.set(n,[a])):i>=r.length?(a=new Rf,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function K_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new T,color:new ie};break;case"SpotLight":t={position:new T,direction:new T,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new T,color:new ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new T,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":t={color:new ie,position:new T,halfWidth:new T,halfHeight:new T};break}return s[e.id]=t,t}}}function Z_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var $_=0;function J_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Q_(s){let e=new K_,t=Z_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new T);let i=new T,r=new Se,a=new Se;function o(l){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,m=0,b=0,g=0,p=0,v=0,_=0,y=0,P=0,E=0,R=0;l.sort(J_);for(let M=0,x=l.length;M<x;M++){let C=l[M],F=C.color,U=C.intensity,W=C.distance,K=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=F.r*U,u+=F.g*U,d+=F.b*U;else if(C.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(C.sh.coefficients[V],U);R++}else if(C.isDirectionalLight){let V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let J=C.shadow,H=t.get(C);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=K,n.directionalShadowMatrix[f]=C.shadow.matrix,v++}n.directional[f]=V,f++}else if(C.isSpotLight){let V=e.get(C);V.position.setFromMatrixPosition(C.matrixWorld),V.color.copy(F).multiplyScalar(U),V.distance=W,V.coneCos=Math.cos(C.angle),V.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),V.decay=C.decay,n.spot[b]=V;let J=C.shadow;if(C.map&&(n.spotLightMap[P]=C.map,P++,J.updateMatrices(C),C.castShadow&&E++),n.spotLightMatrix[b]=J.matrix,C.castShadow){let H=t.get(C);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,n.spotShadow[b]=H,n.spotShadowMap[b]=K,y++}b++}else if(C.isRectAreaLight){let V=e.get(C);V.color.copy(F).multiplyScalar(U),V.halfWidth.set(C.width*.5,0,0),V.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=V,g++}else if(C.isPointLight){let V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),V.distance=C.distance,V.decay=C.decay,C.castShadow){let J=C.shadow,H=t.get(C);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,H.shadowCameraNear=J.camera.near,H.shadowCameraFar=J.camera.far,n.pointShadow[m]=H,n.pointShadowMap[m]=K,n.pointShadowMatrix[m]=C.shadow.matrix,_++}n.point[m]=V,m++}else if(C.isHemisphereLight){let V=e.get(C);V.skyColor.copy(C.color).multiplyScalar(U),V.groundColor.copy(C.groundColor).multiplyScalar(U),n.hemi[p]=V,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ne.LTC_FLOAT_1,n.rectAreaLTC2=ne.LTC_FLOAT_2):(n.rectAreaLTC1=ne.LTC_HALF_1,n.rectAreaLTC2=ne.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let k=n.hash;(k.directionalLength!==f||k.pointLength!==m||k.spotLength!==b||k.rectAreaLength!==g||k.hemiLength!==p||k.numDirectionalShadows!==v||k.numPointShadows!==_||k.numSpotShadows!==y||k.numSpotMaps!==P||k.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=b,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+P-E,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,k.directionalLength=f,k.pointLength=m,k.spotLength=b,k.rectAreaLength=g,k.hemiLength=p,k.numDirectionalShadows=v,k.numPointShadows=_,k.numSpotShadows=y,k.numSpotMaps=P,k.numLightProbes=R,n.version=$_++)}function c(l,h){let u=0,d=0,f=0,m=0,b=0,g=h.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){let _=l[p];if(_.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),u++}else if(_.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),f++}else if(_.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),m++}else if(_.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let y=n.hemi[b];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(g),b++}}}return{setup:o,setupView:c,state:n}}function Cf(s){let e=new Q_(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function e1(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new Cf(s),e.set(i,[o])):r>=a.length?(o=new Cf(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var mh=class extends on{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Xg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gh=class extends on{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},t1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n1=`uniform sampler2D shadow_pass;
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
}`;function i1(s,e,t){let n=new sa,i=new pe,r=new pe,a=new Xe,o=new mh({depthPacking:jg}),c=new gh,l={},h=t.maxTextureSize,u={[vn]:an,[an]:vn,[_t]:_t},d=new Vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:t1,fragmentShader:n1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new at;m.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ze(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$f;let p=this.type;this.render=function(E,R,k){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let M=s.getRenderTarget(),x=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),F=s.state;F.setBlending(Di),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let U=p!==ni&&this.type===ni,W=p===ni&&this.type!==ni;for(let K=0,V=E.length;K<V;K++){let J=E[K],H=J.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let te=H.getFrameExtents();if(i.multiply(te),r.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/te.x),i.x=r.x*te.x,H.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/te.y),i.y=r.y*te.y,H.mapSize.y=r.y)),H.map===null||U===!0||W===!0){let we=this.type!==ni?{minFilter:jt,magFilter:jt}:{};H.map!==null&&H.map.dispose(),H.map=new ci(i.x,i.y,we),H.map.texture.name=J.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();let he=H.getViewportCount();for(let we=0;we<he;we++){let Oe=H.getViewport(we);a.set(r.x*Oe.x,r.y*Oe.y,r.x*Oe.z,r.y*Oe.w),F.viewport(a),H.updateMatrices(J,we),n=H.getFrustum(),y(R,k,H.camera,J,this.type)}H.isPointLightShadow!==!0&&this.type===ni&&v(H,k),H.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(M,x,C)};function v(E,R){let k=e.update(b);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ci(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(R,null,k,d,b,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(R,null,k,f,b,null)}function _(E,R,k,M){let x=null,C=k.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)x=C;else if(x=k.isPointLight===!0?c:o,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let F=x.uuid,U=R.uuid,W=l[F];W===void 0&&(W={},l[F]=W);let K=W[U];K===void 0&&(K=x.clone(),W[U]=K,R.addEventListener("dispose",P)),x=K}if(x.visible=R.visible,x.wireframe=R.wireframe,M===ni?x.side=R.shadowSide!==null?R.shadowSide:R.side:x.side=R.shadowSide!==null?R.shadowSide:u[R.side],x.alphaMap=R.alphaMap,x.alphaTest=R.alphaTest,x.map=R.map,x.clipShadows=R.clipShadows,x.clippingPlanes=R.clippingPlanes,x.clipIntersection=R.clipIntersection,x.displacementMap=R.displacementMap,x.displacementScale=R.displacementScale,x.displacementBias=R.displacementBias,x.wireframeLinewidth=R.wireframeLinewidth,x.linewidth=R.linewidth,k.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let F=s.properties.get(x);F.light=k}return x}function y(E,R,k,M,x){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&x===ni)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,E.matrixWorld);let U=e.update(E),W=E.material;if(Array.isArray(W)){let K=U.groups;for(let V=0,J=K.length;V<J;V++){let H=K[V],te=W[H.materialIndex];if(te&&te.visible){let he=_(E,te,M,x);E.onBeforeShadow(s,E,R,k,U,he,H),s.renderBufferDirect(k,null,U,he,E,H),E.onAfterShadow(s,E,R,k,U,he,H)}}}else if(W.visible){let K=_(E,W,M,x);E.onBeforeShadow(s,E,R,k,U,K,null),s.renderBufferDirect(k,null,U,K,E,null),E.onAfterShadow(s,E,R,k,U,K,null)}}let F=E.children;for(let U=0,W=F.length;U<W;U++)y(F[U],R,k,M,x)}function P(E){E.target.removeEventListener("dispose",P);for(let k in l){let M=l[k],x=E.target.uuid;x in M&&(M[x].dispose(),delete M[x])}}}var s1={[Sl]:El,[Tl]:Cl,[Al]:Pl,[Qs]:Rl,[El]:Sl,[Cl]:Tl,[Pl]:Al,[Rl]:Qs};function r1(s,e){function t(){let I=!1,se=new Xe,G=null,Y=new Xe(0,0,0,0);return{setMask:function(le){G!==le&&!I&&(s.colorMask(le,le,le,le),G=le)},setLocked:function(le){I=le},setClear:function(le,oe,Le,vt,Wt){Wt===!0&&(le*=vt,oe*=vt,Le*=vt),se.set(le,oe,Le,vt),Y.equals(se)===!1&&(s.clearColor(le,oe,Le,vt),Y.copy(se))},reset:function(){I=!1,G=null,Y.set(-1,0,0,0)}}}function n(){let I=!1,se=!1,G=null,Y=null,le=null;return{setReversed:function(oe){if(se!==oe){let Le=e.get("EXT_clip_control");se?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT);let vt=le;le=null,this.setClear(vt)}se=oe},getReversed:function(){return se},setTest:function(oe){oe?re(s.DEPTH_TEST):Re(s.DEPTH_TEST)},setMask:function(oe){G!==oe&&!I&&(s.depthMask(oe),G=oe)},setFunc:function(oe){if(se&&(oe=s1[oe]),Y!==oe){switch(oe){case Sl:s.depthFunc(s.NEVER);break;case El:s.depthFunc(s.ALWAYS);break;case Tl:s.depthFunc(s.LESS);break;case Qs:s.depthFunc(s.LEQUAL);break;case Al:s.depthFunc(s.EQUAL);break;case Rl:s.depthFunc(s.GEQUAL);break;case Cl:s.depthFunc(s.GREATER);break;case Pl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Y=oe}},setLocked:function(oe){I=oe},setClear:function(oe){le!==oe&&(se&&(oe=1-oe),s.clearDepth(oe),le=oe)},reset:function(){I=!1,G=null,Y=null,le=null,se=!1}}}function i(){let I=!1,se=null,G=null,Y=null,le=null,oe=null,Le=null,vt=null,Wt=null;return{setTest:function(tt){I||(tt?re(s.STENCIL_TEST):Re(s.STENCIL_TEST))},setMask:function(tt){se!==tt&&!I&&(s.stencilMask(tt),se=tt)},setFunc:function(tt,An,Yn){(G!==tt||Y!==An||le!==Yn)&&(s.stencilFunc(tt,An,Yn),G=tt,Y=An,le=Yn)},setOp:function(tt,An,Yn){(oe!==tt||Le!==An||vt!==Yn)&&(s.stencilOp(tt,An,Yn),oe=tt,Le=An,vt=Yn)},setLocked:function(tt){I=tt},setClear:function(tt){Wt!==tt&&(s.clearStencil(tt),Wt=tt)},reset:function(){I=!1,se=null,G=null,Y=null,le=null,oe=null,Le=null,vt=null,Wt=null}}}let r=new t,a=new n,o=new i,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,b=!1,g=null,p=null,v=null,_=null,y=null,P=null,E=null,R=new ie(0,0,0),k=0,M=!1,x=null,C=null,F=null,U=null,W=null,K=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,J=0,H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(H)[1]),V=J>=1):H.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),V=J>=2);let te=null,he={},we=s.getParameter(s.SCISSOR_BOX),Oe=s.getParameter(s.VIEWPORT),rt=new Xe().fromArray(we),X=new Xe().fromArray(Oe);function ee(I,se,G,Y){let le=new Uint8Array(4),oe=s.createTexture();s.bindTexture(I,oe),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Le=0;Le<G;Le++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(se,0,s.RGBA,1,1,Y,0,s.RGBA,s.UNSIGNED_BYTE,le):s.texImage2D(se+Le,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,le);return oe}let xe={};xe[s.TEXTURE_2D]=ee(s.TEXTURE_2D,s.TEXTURE_2D,1),xe[s.TEXTURE_CUBE_MAP]=ee(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[s.TEXTURE_2D_ARRAY]=ee(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),xe[s.TEXTURE_3D]=ee(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),re(s.DEPTH_TEST),a.setFunc(Qs),Ge(!1),We(Pd),re(s.CULL_FACE),N(Di);function re(I){h[I]!==!0&&(s.enable(I),h[I]=!0)}function Re(I){h[I]!==!1&&(s.disable(I),h[I]=!1)}function Ie(I,se){return u[I]!==se?(s.bindFramebuffer(I,se),u[I]=se,I===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=se),I===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=se),!0):!1}function Be(I,se){let G=f,Y=!1;if(I){G=d.get(se),G===void 0&&(G=[],d.set(se,G));let le=I.textures;if(G.length!==le.length||G[0]!==s.COLOR_ATTACHMENT0){for(let oe=0,Le=le.length;oe<Le;oe++)G[oe]=s.COLOR_ATTACHMENT0+oe;G.length=le.length,Y=!0}}else G[0]!==s.BACK&&(G[0]=s.BACK,Y=!0);Y&&s.drawBuffers(G)}function xt(I){return m!==I?(s.useProgram(I),m=I,!0):!1}let je={[cs]:s.FUNC_ADD,[yg]:s.FUNC_SUBTRACT,[vg]:s.FUNC_REVERSE_SUBTRACT};je[_g]=s.MIN,je[wg]=s.MAX;let Mt={[Mg]:s.ZERO,[Sg]:s.ONE,[Eg]:s.SRC_COLOR,[wl]:s.SRC_ALPHA,[kg]:s.SRC_ALPHA_SATURATE,[Cg]:s.DST_COLOR,[Ag]:s.DST_ALPHA,[Tg]:s.ONE_MINUS_SRC_COLOR,[Ml]:s.ONE_MINUS_SRC_ALPHA,[Pg]:s.ONE_MINUS_DST_COLOR,[Rg]:s.ONE_MINUS_DST_ALPHA,[Ig]:s.CONSTANT_COLOR,[Lg]:s.ONE_MINUS_CONSTANT_COLOR,[Dg]:s.CONSTANT_ALPHA,[Ng]:s.ONE_MINUS_CONSTANT_ALPHA};function N(I,se,G,Y,le,oe,Le,vt,Wt,tt){if(I===Di){b===!0&&(Re(s.BLEND),b=!1);return}if(b===!1&&(re(s.BLEND),b=!0),I!==xg){if(I!==g||tt!==M){if((p!==cs||y!==cs)&&(s.blendEquation(s.FUNC_ADD),p=cs,y=cs),tt)switch(I){case Ks:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Hn:s.blendFunc(s.ONE,s.ONE);break;case kd:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Id:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Ks:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Hn:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case kd:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Id:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}v=null,_=null,P=null,E=null,R.set(0,0,0),k=0,g=I,M=tt}return}le=le||se,oe=oe||G,Le=Le||Y,(se!==p||le!==y)&&(s.blendEquationSeparate(je[se],je[le]),p=se,y=le),(G!==v||Y!==_||oe!==P||Le!==E)&&(s.blendFuncSeparate(Mt[G],Mt[Y],Mt[oe],Mt[Le]),v=G,_=Y,P=oe,E=Le),(vt.equals(R)===!1||Wt!==k)&&(s.blendColor(vt.r,vt.g,vt.b,Wt),R.copy(vt),k=Wt),g=I,M=!1}function bn(I,se){I.side===_t?Re(s.CULL_FACE):re(s.CULL_FACE);let G=I.side===an;se&&(G=!G),Ge(G),I.blending===Ks&&I.transparent===!1?N(Di):N(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let Y=I.stencilWrite;o.setTest(Y),Y&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ft(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?re(s.SAMPLE_ALPHA_TO_COVERAGE):Re(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(I){x!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),x=I)}function We(I){I!==mg?(re(s.CULL_FACE),I!==C&&(I===Pd?s.cullFace(s.BACK):I===gg?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Re(s.CULL_FACE),C=I}function Ee(I){I!==F&&(V&&s.lineWidth(I),F=I)}function ft(I,se,G){I?(re(s.POLYGON_OFFSET_FILL),(U!==se||W!==G)&&(s.polygonOffset(se,G),U=se,W=G)):Re(s.POLYGON_OFFSET_FILL)}function Me(I){I?re(s.SCISSOR_TEST):Re(s.SCISSOR_TEST)}function A(I){I===void 0&&(I=s.TEXTURE0+K-1),te!==I&&(s.activeTexture(I),te=I)}function w(I,se,G){G===void 0&&(te===null?G=s.TEXTURE0+K-1:G=te);let Y=he[G];Y===void 0&&(Y={type:void 0,texture:void 0},he[G]=Y),(Y.type!==I||Y.texture!==se)&&(te!==G&&(s.activeTexture(G),te=G),s.bindTexture(I,se||xe[I]),Y.type=I,Y.texture=se)}function O(){let I=he[te];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function j(){try{s.compressedTexImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Z(){try{s.compressedTexImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function q(){try{s.texSubImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ye(){try{s.texSubImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ae(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ue(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ye(){try{s.texStorage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function $(){try{s.texStorage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function de(){try{s.texImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Te(){try{s.texImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ce(I){rt.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),rt.copy(I))}function fe(I){X.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),X.copy(I))}function qe(I,se){let G=l.get(se);G===void 0&&(G=new WeakMap,l.set(se,G));let Y=G.get(I);Y===void 0&&(Y=s.getUniformBlockIndex(se,I.name),G.set(I,Y))}function Ue(I,se){let Y=l.get(se).get(I);c.get(se)!==Y&&(s.uniformBlockBinding(se,Y,I.__bindingPointIndex),c.set(se,Y))}function ot(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},te=null,he={},u={},d=new WeakMap,f=[],m=null,b=!1,g=null,p=null,v=null,_=null,y=null,P=null,E=null,R=new ie(0,0,0),k=0,M=!1,x=null,C=null,F=null,U=null,W=null,rt.set(0,0,s.canvas.width,s.canvas.height),X.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:re,disable:Re,bindFramebuffer:Ie,drawBuffers:Be,useProgram:xt,setBlending:N,setMaterial:bn,setFlipSided:Ge,setCullFace:We,setLineWidth:Ee,setPolygonOffset:ft,setScissorTest:Me,activeTexture:A,bindTexture:w,unbindTexture:O,compressedTexImage2D:j,compressedTexImage3D:Z,texImage2D:de,texImage3D:Te,updateUBOMapping:qe,uniformBlockBinding:Ue,texStorage2D:Ye,texStorage3D:$,texSubImage2D:q,texSubImage3D:ye,compressedTexSubImage2D:ae,compressedTexSubImage3D:ue,scissor:Ce,viewport:fe,reset:ot}}function Pf(s,e,t,n){let i=a1(n);switch(t){case ip:return s*e;case rp:return s*e;case ap:return s*e*2;case Zo:return s*e/i.components*i.byteLength;case Uh:return s*e/i.components*i.byteLength;case Oh:return s*e*2/i.components*i.byteLength;case Bh:return s*e*2/i.components*i.byteLength;case sp:return s*e*3/i.components*i.byteLength;case Ht:return s*e*4/i.components*i.byteLength;case zh:return s*e*4/i.components*i.byteLength;case xo:case yo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case vo:case _o:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ll:case Nl:return Math.max(s,16)*Math.max(e,8)/4;case Il:case Dl:return Math.max(s,8)*Math.max(e,8)/2;case Fl:case Ul:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ol:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case zl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Hl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case ql:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Xl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case jl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Kl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Zl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case $l:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Jl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case wo:case Ql:case eh:return Math.ceil(s/4)*Math.ceil(e/4)*16;case op:case th:return Math.ceil(s/4)*Math.ceil(e/4)*8;case nh:case ih:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function a1(s){switch(s){case ai:case ep:return{byteLength:1,components:1};case ta:case tp:case xr:return{byteLength:2,components:1};case Nh:case Fh:return{byteLength:2,components:4};case hs:case Dh:case tn:return{byteLength:4,components:1};case np:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function o1(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new pe,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,w){return f?new OffscreenCanvas(A,w):na("canvas")}function b(A,w,O){let j=1,Z=Me(A);if((Z.width>O||Z.height>O)&&(j=O/Math.max(Z.width,Z.height)),j<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let q=Math.floor(j*Z.width),ye=Math.floor(j*Z.height);u===void 0&&(u=m(q,ye));let ae=w?m(q,ye):u;return ae.width=q,ae.height=ye,ae.getContext("2d").drawImage(A,0,0,q,ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+q+"x"+ye+")."),ae}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),A;return A}function g(A){return A.generateMipmaps}function p(A){s.generateMipmap(A)}function v(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(A,w,O,j,Z=!1){if(A!==null){if(s[A]!==void 0)return s[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let q=w;if(w===s.RED&&(O===s.FLOAT&&(q=s.R32F),O===s.HALF_FLOAT&&(q=s.R16F),O===s.UNSIGNED_BYTE&&(q=s.R8)),w===s.RED_INTEGER&&(O===s.UNSIGNED_BYTE&&(q=s.R8UI),O===s.UNSIGNED_SHORT&&(q=s.R16UI),O===s.UNSIGNED_INT&&(q=s.R32UI),O===s.BYTE&&(q=s.R8I),O===s.SHORT&&(q=s.R16I),O===s.INT&&(q=s.R32I)),w===s.RG&&(O===s.FLOAT&&(q=s.RG32F),O===s.HALF_FLOAT&&(q=s.RG16F),O===s.UNSIGNED_BYTE&&(q=s.RG8)),w===s.RG_INTEGER&&(O===s.UNSIGNED_BYTE&&(q=s.RG8UI),O===s.UNSIGNED_SHORT&&(q=s.RG16UI),O===s.UNSIGNED_INT&&(q=s.RG32UI),O===s.BYTE&&(q=s.RG8I),O===s.SHORT&&(q=s.RG16I),O===s.INT&&(q=s.RG32I)),w===s.RGB_INTEGER&&(O===s.UNSIGNED_BYTE&&(q=s.RGB8UI),O===s.UNSIGNED_SHORT&&(q=s.RGB16UI),O===s.UNSIGNED_INT&&(q=s.RGB32UI),O===s.BYTE&&(q=s.RGB8I),O===s.SHORT&&(q=s.RGB16I),O===s.INT&&(q=s.RGB32I)),w===s.RGBA_INTEGER&&(O===s.UNSIGNED_BYTE&&(q=s.RGBA8UI),O===s.UNSIGNED_SHORT&&(q=s.RGBA16UI),O===s.UNSIGNED_INT&&(q=s.RGBA32UI),O===s.BYTE&&(q=s.RGBA8I),O===s.SHORT&&(q=s.RGBA16I),O===s.INT&&(q=s.RGBA32I)),w===s.RGB&&O===s.UNSIGNED_INT_5_9_9_9_REV&&(q=s.RGB9_E5),w===s.RGBA){let ye=Z?Jo:Ve.getTransfer(j);O===s.FLOAT&&(q=s.RGBA32F),O===s.HALF_FLOAT&&(q=s.RGBA16F),O===s.UNSIGNED_BYTE&&(q=ye===it?s.SRGB8_ALPHA8:s.RGBA8),O===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),O===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function y(A,w){let O;return A?w===null||w===hs||w===nr?O=s.DEPTH24_STENCIL8:w===tn?O=s.DEPTH32F_STENCIL8:w===ta&&(O=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===hs||w===nr?O=s.DEPTH_COMPONENT24:w===tn?O=s.DEPTH_COMPONENT32F:w===ta&&(O=s.DEPTH_COMPONENT16),O}function P(A,w){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==jt&&A.minFilter!==zt?Math.log2(Math.max(w.width,w.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?w.mipmaps.length:1}function E(A){let w=A.target;w.removeEventListener("dispose",E),k(w),w.isVideoTexture&&h.delete(w)}function R(A){let w=A.target;w.removeEventListener("dispose",R),x(w)}function k(A){let w=n.get(A);if(w.__webglInit===void 0)return;let O=A.source,j=d.get(O);if(j){let Z=j[w.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&M(A),Object.keys(j).length===0&&d.delete(O)}n.remove(A)}function M(A){let w=n.get(A);s.deleteTexture(w.__webglTexture);let O=A.source,j=d.get(O);delete j[w.__cacheKey],a.memory.textures--}function x(A){let w=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(w.__webglFramebuffer[j]))for(let Z=0;Z<w.__webglFramebuffer[j].length;Z++)s.deleteFramebuffer(w.__webglFramebuffer[j][Z]);else s.deleteFramebuffer(w.__webglFramebuffer[j]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[j])}else{if(Array.isArray(w.__webglFramebuffer))for(let j=0;j<w.__webglFramebuffer.length;j++)s.deleteFramebuffer(w.__webglFramebuffer[j]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let j=0;j<w.__webglColorRenderbuffer.length;j++)w.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[j]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let O=A.textures;for(let j=0,Z=O.length;j<Z;j++){let q=n.get(O[j]);q.__webglTexture&&(s.deleteTexture(q.__webglTexture),a.memory.textures--),n.remove(O[j])}n.remove(A)}let C=0;function F(){C=0}function U(){let A=C;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),C+=1,A}function W(A){let w=[];return w.push(A.wrapS),w.push(A.wrapT),w.push(A.wrapR||0),w.push(A.magFilter),w.push(A.minFilter),w.push(A.anisotropy),w.push(A.internalFormat),w.push(A.format),w.push(A.type),w.push(A.generateMipmaps),w.push(A.premultiplyAlpha),w.push(A.flipY),w.push(A.unpackAlignment),w.push(A.colorSpace),w.join()}function K(A,w){let O=n.get(A);if(A.isVideoTexture&&Ee(A),A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){let j=A.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(O,A,w);return}}t.bindTexture(s.TEXTURE_2D,O.__webglTexture,s.TEXTURE0+w)}function V(A,w){let O=n.get(A);if(A.version>0&&O.__version!==A.version){X(O,A,w);return}t.bindTexture(s.TEXTURE_2D_ARRAY,O.__webglTexture,s.TEXTURE0+w)}function J(A,w){let O=n.get(A);if(A.version>0&&O.__version!==A.version){X(O,A,w);return}t.bindTexture(s.TEXTURE_3D,O.__webglTexture,s.TEXTURE0+w)}function H(A,w){let O=n.get(A);if(A.version>0&&O.__version!==A.version){ee(O,A,w);return}t.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+w)}let te={[Fi]:s.REPEAT,[ii]:s.CLAMP_TO_EDGE,[ea]:s.MIRRORED_REPEAT},he={[jt]:s.NEAREST,[Lh]:s.NEAREST_MIPMAP_NEAREST,[js]:s.NEAREST_MIPMAP_LINEAR,[zt]:s.LINEAR,[Kr]:s.LINEAR_MIPMAP_NEAREST,[Dn]:s.LINEAR_MIPMAP_LINEAR},we={[Kg]:s.NEVER,[tb]:s.ALWAYS,[Zg]:s.LESS,[hp]:s.LEQUAL,[$g]:s.EQUAL,[eb]:s.GEQUAL,[Jg]:s.GREATER,[Qg]:s.NOTEQUAL};function Oe(A,w){if(w.type===tn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===zt||w.magFilter===Kr||w.magFilter===js||w.magFilter===Dn||w.minFilter===zt||w.minFilter===Kr||w.minFilter===js||w.minFilter===Dn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,te[w.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,te[w.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,te[w.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,he[w.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,he[w.minFilter]),w.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,we[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===jt||w.minFilter!==js&&w.minFilter!==Dn||w.type===tn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");s.texParameterf(A,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function rt(A,w){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,w.addEventListener("dispose",E));let j=w.source,Z=d.get(j);Z===void 0&&(Z={},d.set(j,Z));let q=W(w);if(q!==A.__cacheKey){Z[q]===void 0&&(Z[q]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Z[q].usedTimes++;let ye=Z[A.__cacheKey];ye!==void 0&&(Z[A.__cacheKey].usedTimes--,ye.usedTimes===0&&M(w)),A.__cacheKey=q,A.__webglTexture=Z[q].texture}return O}function X(A,w,O){let j=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(j=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(j=s.TEXTURE_3D);let Z=rt(A,w),q=w.source;t.bindTexture(j,A.__webglTexture,s.TEXTURE0+O);let ye=n.get(q);if(q.version!==ye.__version||Z===!0){t.activeTexture(s.TEXTURE0+O);let ae=Ve.getPrimaries(Ve.workingColorSpace),ue=w.colorSpace===zn?null:Ve.getPrimaries(w.colorSpace),Ye=w.colorSpace===zn||ae===ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye);let $=b(w.image,!1,i.maxTextureSize);$=ft(w,$);let de=r.convert(w.format,w.colorSpace),Te=r.convert(w.type),Ce=_(w.internalFormat,de,Te,w.colorSpace,w.isVideoTexture);Oe(j,w);let fe,qe=w.mipmaps,Ue=w.isVideoTexture!==!0,ot=ye.__version===void 0||Z===!0,I=q.dataReady,se=P(w,$);if(w.isDepthTexture)Ce=y(w.format===ir,w.type),ot&&(Ue?t.texStorage2D(s.TEXTURE_2D,1,Ce,$.width,$.height):t.texImage2D(s.TEXTURE_2D,0,Ce,$.width,$.height,0,de,Te,null));else if(w.isDataTexture)if(qe.length>0){Ue&&ot&&t.texStorage2D(s.TEXTURE_2D,se,Ce,qe[0].width,qe[0].height);for(let G=0,Y=qe.length;G<Y;G++)fe=qe[G],Ue?I&&t.texSubImage2D(s.TEXTURE_2D,G,0,0,fe.width,fe.height,de,Te,fe.data):t.texImage2D(s.TEXTURE_2D,G,Ce,fe.width,fe.height,0,de,Te,fe.data);w.generateMipmaps=!1}else Ue?(ot&&t.texStorage2D(s.TEXTURE_2D,se,Ce,$.width,$.height),I&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,$.width,$.height,de,Te,$.data)):t.texImage2D(s.TEXTURE_2D,0,Ce,$.width,$.height,0,de,Te,$.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ue&&ot&&t.texStorage3D(s.TEXTURE_2D_ARRAY,se,Ce,qe[0].width,qe[0].height,$.depth);for(let G=0,Y=qe.length;G<Y;G++)if(fe=qe[G],w.format!==Ht)if(de!==null)if(Ue){if(I)if(w.layerUpdates.size>0){let le=Pf(fe.width,fe.height,w.format,w.type);for(let oe of w.layerUpdates){let Le=fe.data.subarray(oe*le/fe.data.BYTES_PER_ELEMENT,(oe+1)*le/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,G,0,0,oe,fe.width,fe.height,1,de,Le)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,G,0,0,0,fe.width,fe.height,$.depth,de,fe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,G,Ce,fe.width,fe.height,$.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ue?I&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,G,0,0,0,fe.width,fe.height,$.depth,de,Te,fe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,G,Ce,fe.width,fe.height,$.depth,0,de,Te,fe.data)}else{Ue&&ot&&t.texStorage2D(s.TEXTURE_2D,se,Ce,qe[0].width,qe[0].height);for(let G=0,Y=qe.length;G<Y;G++)fe=qe[G],w.format!==Ht?de!==null?Ue?I&&t.compressedTexSubImage2D(s.TEXTURE_2D,G,0,0,fe.width,fe.height,de,fe.data):t.compressedTexImage2D(s.TEXTURE_2D,G,Ce,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ue?I&&t.texSubImage2D(s.TEXTURE_2D,G,0,0,fe.width,fe.height,de,Te,fe.data):t.texImage2D(s.TEXTURE_2D,G,Ce,fe.width,fe.height,0,de,Te,fe.data)}else if(w.isDataArrayTexture)if(Ue){if(ot&&t.texStorage3D(s.TEXTURE_2D_ARRAY,se,Ce,$.width,$.height,$.depth),I)if(w.layerUpdates.size>0){let G=Pf($.width,$.height,w.format,w.type);for(let Y of w.layerUpdates){let le=$.data.subarray(Y*G/$.data.BYTES_PER_ELEMENT,(Y+1)*G/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Y,$.width,$.height,1,de,Te,le)}w.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,de,Te,$.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ce,$.width,$.height,$.depth,0,de,Te,$.data);else if(w.isData3DTexture)Ue?(ot&&t.texStorage3D(s.TEXTURE_3D,se,Ce,$.width,$.height,$.depth),I&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,de,Te,$.data)):t.texImage3D(s.TEXTURE_3D,0,Ce,$.width,$.height,$.depth,0,de,Te,$.data);else if(w.isFramebufferTexture){if(ot)if(Ue)t.texStorage2D(s.TEXTURE_2D,se,Ce,$.width,$.height);else{let G=$.width,Y=$.height;for(let le=0;le<se;le++)t.texImage2D(s.TEXTURE_2D,le,Ce,G,Y,0,de,Te,null),G>>=1,Y>>=1}}else if(qe.length>0){if(Ue&&ot){let G=Me(qe[0]);t.texStorage2D(s.TEXTURE_2D,se,Ce,G.width,G.height)}for(let G=0,Y=qe.length;G<Y;G++)fe=qe[G],Ue?I&&t.texSubImage2D(s.TEXTURE_2D,G,0,0,de,Te,fe):t.texImage2D(s.TEXTURE_2D,G,Ce,de,Te,fe);w.generateMipmaps=!1}else if(Ue){if(ot){let G=Me($);t.texStorage2D(s.TEXTURE_2D,se,Ce,G.width,G.height)}I&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,de,Te,$)}else t.texImage2D(s.TEXTURE_2D,0,Ce,de,Te,$);g(w)&&p(j),ye.__version=q.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function ee(A,w,O){if(w.image.length!==6)return;let j=rt(A,w),Z=w.source;t.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+O);let q=n.get(Z);if(Z.version!==q.__version||j===!0){t.activeTexture(s.TEXTURE0+O);let ye=Ve.getPrimaries(Ve.workingColorSpace),ae=w.colorSpace===zn?null:Ve.getPrimaries(w.colorSpace),ue=w.colorSpace===zn||ye===ae?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let Ye=w.isCompressedTexture||w.image[0].isCompressedTexture,$=w.image[0]&&w.image[0].isDataTexture,de=[];for(let Y=0;Y<6;Y++)!Ye&&!$?de[Y]=b(w.image[Y],!0,i.maxCubemapSize):de[Y]=$?w.image[Y].image:w.image[Y],de[Y]=ft(w,de[Y]);let Te=de[0],Ce=r.convert(w.format,w.colorSpace),fe=r.convert(w.type),qe=_(w.internalFormat,Ce,fe,w.colorSpace),Ue=w.isVideoTexture!==!0,ot=q.__version===void 0||j===!0,I=Z.dataReady,se=P(w,Te);Oe(s.TEXTURE_CUBE_MAP,w);let G;if(Ye){Ue&&ot&&t.texStorage2D(s.TEXTURE_CUBE_MAP,se,qe,Te.width,Te.height);for(let Y=0;Y<6;Y++){G=de[Y].mipmaps;for(let le=0;le<G.length;le++){let oe=G[le];w.format!==Ht?Ce!==null?Ue?I&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,le,0,0,oe.width,oe.height,Ce,oe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,le,qe,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?I&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,le,0,0,oe.width,oe.height,Ce,fe,oe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,le,qe,oe.width,oe.height,0,Ce,fe,oe.data)}}}else{if(G=w.mipmaps,Ue&&ot){G.length>0&&se++;let Y=Me(de[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,se,qe,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if($){Ue?I&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,de[Y].width,de[Y].height,Ce,fe,de[Y].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,qe,de[Y].width,de[Y].height,0,Ce,fe,de[Y].data);for(let le=0;le<G.length;le++){let Le=G[le].image[Y].image;Ue?I&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,le+1,0,0,Le.width,Le.height,Ce,fe,Le.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,le+1,qe,Le.width,Le.height,0,Ce,fe,Le.data)}}else{Ue?I&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,Ce,fe,de[Y]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,qe,Ce,fe,de[Y]);for(let le=0;le<G.length;le++){let oe=G[le];Ue?I&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,le+1,0,0,Ce,fe,oe.image[Y]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,le+1,qe,Ce,fe,oe.image[Y])}}}g(w)&&p(s.TEXTURE_CUBE_MAP),q.__version=Z.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function xe(A,w,O,j,Z,q){let ye=r.convert(O.format,O.colorSpace),ae=r.convert(O.type),ue=_(O.internalFormat,ye,ae,O.colorSpace),Ye=n.get(w),$=n.get(O);if($.__renderTarget=w,!Ye.__hasExternalTextures){let de=Math.max(1,w.width>>q),Te=Math.max(1,w.height>>q);Z===s.TEXTURE_3D||Z===s.TEXTURE_2D_ARRAY?t.texImage3D(Z,q,ue,de,Te,w.depth,0,ye,ae,null):t.texImage2D(Z,q,ue,de,Te,0,ye,ae,null)}t.bindFramebuffer(s.FRAMEBUFFER,A),We(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,j,Z,$.__webglTexture,0,Ge(w)):(Z===s.TEXTURE_2D||Z>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,j,Z,$.__webglTexture,q),t.bindFramebuffer(s.FRAMEBUFFER,null)}function re(A,w,O){if(s.bindRenderbuffer(s.RENDERBUFFER,A),w.depthBuffer){let j=w.depthTexture,Z=j&&j.isDepthTexture?j.type:null,q=y(w.stencilBuffer,Z),ye=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ae=Ge(w);We(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ae,q,w.width,w.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,ae,q,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,q,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ye,s.RENDERBUFFER,A)}else{let j=w.textures;for(let Z=0;Z<j.length;Z++){let q=j[Z],ye=r.convert(q.format,q.colorSpace),ae=r.convert(q.type),ue=_(q.internalFormat,ye,ae,q.colorSpace),Ye=Ge(w);O&&We(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ye,ue,w.width,w.height):We(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ye,ue,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,ue,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Re(A,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,A),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(w.depthTexture);j.__renderTarget=w,(!j.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),K(w.depthTexture,0);let Z=j.__webglTexture,q=Ge(w);if(w.depthTexture.format===Zs)We(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Z,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Z,0);else if(w.depthTexture.format===ir)We(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Z,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Ie(A){let w=n.get(A),O=A.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==A.depthTexture){let j=A.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),j){let Z=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,j.removeEventListener("dispose",Z)};j.addEventListener("dispose",Z),w.__depthDisposeCallback=Z}w.__boundDepthTexture=j}if(A.depthTexture&&!w.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Re(w.__webglFramebuffer,A)}else if(O){w.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[j]),w.__webglDepthbuffer[j]===void 0)w.__webglDepthbuffer[j]=s.createRenderbuffer(),re(w.__webglDepthbuffer[j],A,!1);else{let Z=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=w.__webglDepthbuffer[j];s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,q)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),re(w.__webglDepthbuffer,A,!1);else{let j=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,Z)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Be(A,w,O){let j=n.get(A);w!==void 0&&xe(j.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),O!==void 0&&Ie(A)}function xt(A){let w=A.texture,O=n.get(A),j=n.get(w);A.addEventListener("dispose",R);let Z=A.textures,q=A.isWebGLCubeRenderTarget===!0,ye=Z.length>1;if(ye||(j.__webglTexture===void 0&&(j.__webglTexture=s.createTexture()),j.__version=w.version,a.memory.textures++),q){O.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(w.mipmaps&&w.mipmaps.length>0){O.__webglFramebuffer[ae]=[];for(let ue=0;ue<w.mipmaps.length;ue++)O.__webglFramebuffer[ae][ue]=s.createFramebuffer()}else O.__webglFramebuffer[ae]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){O.__webglFramebuffer=[];for(let ae=0;ae<w.mipmaps.length;ae++)O.__webglFramebuffer[ae]=s.createFramebuffer()}else O.__webglFramebuffer=s.createFramebuffer();if(ye)for(let ae=0,ue=Z.length;ae<ue;ae++){let Ye=n.get(Z[ae]);Ye.__webglTexture===void 0&&(Ye.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&We(A)===!1){O.__webglMultisampledFramebuffer=s.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ae=0;ae<Z.length;ae++){let ue=Z[ae];O.__webglColorRenderbuffer[ae]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,O.__webglColorRenderbuffer[ae]);let Ye=r.convert(ue.format,ue.colorSpace),$=r.convert(ue.type),de=_(ue.internalFormat,Ye,$,ue.colorSpace,A.isXRRenderTarget===!0),Te=Ge(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,Te,de,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ae,s.RENDERBUFFER,O.__webglColorRenderbuffer[ae])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=s.createRenderbuffer(),re(O.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(q){t.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture),Oe(s.TEXTURE_CUBE_MAP,w);for(let ae=0;ae<6;ae++)if(w.mipmaps&&w.mipmaps.length>0)for(let ue=0;ue<w.mipmaps.length;ue++)xe(O.__webglFramebuffer[ae][ue],A,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ue);else xe(O.__webglFramebuffer[ae],A,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);g(w)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ye){for(let ae=0,ue=Z.length;ae<ue;ae++){let Ye=Z[ae],$=n.get(Ye);t.bindTexture(s.TEXTURE_2D,$.__webglTexture),Oe(s.TEXTURE_2D,Ye),xe(O.__webglFramebuffer,A,Ye,s.COLOR_ATTACHMENT0+ae,s.TEXTURE_2D,0),g(Ye)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let ae=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ae=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ae,j.__webglTexture),Oe(ae,w),w.mipmaps&&w.mipmaps.length>0)for(let ue=0;ue<w.mipmaps.length;ue++)xe(O.__webglFramebuffer[ue],A,w,s.COLOR_ATTACHMENT0,ae,ue);else xe(O.__webglFramebuffer,A,w,s.COLOR_ATTACHMENT0,ae,0);g(w)&&p(ae),t.unbindTexture()}A.depthBuffer&&Ie(A)}function je(A){let w=A.textures;for(let O=0,j=w.length;O<j;O++){let Z=w[O];if(g(Z)){let q=v(A),ye=n.get(Z).__webglTexture;t.bindTexture(q,ye),p(q),t.unbindTexture()}}}let Mt=[],N=[];function bn(A){if(A.samples>0){if(We(A)===!1){let w=A.textures,O=A.width,j=A.height,Z=s.COLOR_BUFFER_BIT,q=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ye=n.get(A),ae=w.length>1;if(ae)for(let ue=0;ue<w.length;ue++)t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let ue=0;ue<w.length;ue++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Z|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Z|=s.STENCIL_BUFFER_BIT)),ae){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ye.__webglColorRenderbuffer[ue]);let Ye=n.get(w[ue]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ye,0)}s.blitFramebuffer(0,0,O,j,0,0,O,j,Z,s.NEAREST),c===!0&&(Mt.length=0,N.length=0,Mt.push(s.COLOR_ATTACHMENT0+ue),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Mt.push(q),N.push(q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,N)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Mt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ae)for(let ue=0;ue<w.length;ue++){t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.RENDERBUFFER,ye.__webglColorRenderbuffer[ue]);let Ye=n.get(w[ue]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.TEXTURE_2D,Ye,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let w=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function Ge(A){return Math.min(i.maxSamples,A.samples)}function We(A){let w=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ee(A){let w=a.render.frame;h.get(A)!==w&&(h.set(A,w),A.update())}function ft(A,w){let O=A.colorSpace,j=A.format,Z=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==Ft&&O!==zn&&(Ve.getTransfer(O)===it?(j!==Ht||Z!==ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),w}function Me(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=F,this.setTexture2D=K,this.setTexture2DArray=V,this.setTexture3D=J,this.setTextureCube=H,this.rebindTextures=Be,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=bn,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=We}function c1(s,e){function t(n,i=zn){let r,a=Ve.getTransfer(i);if(n===ai)return s.UNSIGNED_BYTE;if(n===Nh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Fh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===np)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===ep)return s.BYTE;if(n===tp)return s.SHORT;if(n===ta)return s.UNSIGNED_SHORT;if(n===Dh)return s.INT;if(n===hs)return s.UNSIGNED_INT;if(n===tn)return s.FLOAT;if(n===xr)return s.HALF_FLOAT;if(n===ip)return s.ALPHA;if(n===sp)return s.RGB;if(n===Ht)return s.RGBA;if(n===rp)return s.LUMINANCE;if(n===ap)return s.LUMINANCE_ALPHA;if(n===Zs)return s.DEPTH_COMPONENT;if(n===ir)return s.DEPTH_STENCIL;if(n===Zo)return s.RED;if(n===Uh)return s.RED_INTEGER;if(n===Oh)return s.RG;if(n===Bh)return s.RG_INTEGER;if(n===zh)return s.RGBA_INTEGER;if(n===xo||n===yo||n===vo||n===_o)if(a===it)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Il||n===Ll||n===Dl||n===Nl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Il)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ll)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Nl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fl||n===Ul||n===Ol)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fl||n===Ul)return a===it?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ol)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Bl||n===zl||n===Hl||n===Vl||n===Gl||n===Wl||n===ql||n===Xl||n===jl||n===Yl||n===Kl||n===Zl||n===$l||n===Jl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Bl)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zl)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Hl)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vl)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Gl)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wl)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ql)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xl)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jl)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yl)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Kl)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zl)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$l)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jl)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wo||n===Ql||n===eh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===wo)return a===it?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ql)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===eh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===op||n===th||n===nh||n===ih)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===wo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===th)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===nh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ih)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===nr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var bh=class extends St{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Vt=class extends ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},l1={type:"move"},Jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,n),p=this._getHandJoint(l,b);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(l1)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Vt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},h1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u1=`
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

}`,xh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new Nt,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Vn({vertexShader:h1,fragmentShader:u1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ze(new cr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yh=class extends oi{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,b=new xh,g=t.getContextAttributes(),p=null,v=null,_=[],y=[],P=new pe,E=null,R=new St;R.viewport=new Xe;let k=new St;k.viewport=new Xe;let M=[R,k],x=new bh,C=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ee=_[X];return ee===void 0&&(ee=new Jr,_[X]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(X){let ee=_[X];return ee===void 0&&(ee=new Jr,_[X]=ee),ee.getGripSpace()},this.getHand=function(X){let ee=_[X];return ee===void 0&&(ee=new Jr,_[X]=ee),ee.getHandSpace()};function U(X){let ee=y.indexOf(X.inputSource);if(ee===-1)return;let xe=_[ee];xe!==void 0&&(xe.update(X.inputSource,X.frame,l||a),xe.dispatchEvent({type:X.type,data:X.inputSource}))}function W(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",K);for(let X=0;X<_.length;X++){let ee=y[X];ee!==null&&(y[X]=null,_[X].disconnect(ee))}C=null,F=null,b.reset(),e.setRenderTarget(p),f=null,d=null,u=null,i=null,v=null,rt.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",W),i.addEventListener("inputsourceschange",K),g.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(P),i.renderState.layers===void 0){let ee={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,ee),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new ci(f.framebufferWidth,f.framebufferHeight,{format:Ht,type:ai,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let ee=null,xe=null,re=null;g.depth&&(re=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=g.stencil?ir:Zs,xe=g.stencil?nr:hs);let Re={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(Re),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new ci(d.textureWidth,d.textureHeight,{format:Ht,type:ai,depthTexture:new Lo(d.textureWidth,d.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),rt.setContext(i),rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function K(X){for(let ee=0;ee<X.removed.length;ee++){let xe=X.removed[ee],re=y.indexOf(xe);re>=0&&(y[re]=null,_[re].disconnect(xe))}for(let ee=0;ee<X.added.length;ee++){let xe=X.added[ee],re=y.indexOf(xe);if(re===-1){for(let Ie=0;Ie<_.length;Ie++)if(Ie>=y.length){y.push(xe),re=Ie;break}else if(y[Ie]===null){y[Ie]=xe,re=Ie;break}if(re===-1)break}let Re=_[re];Re&&Re.connect(xe)}}let V=new T,J=new T;function H(X,ee,xe){V.setFromMatrixPosition(ee.matrixWorld),J.setFromMatrixPosition(xe.matrixWorld);let re=V.distanceTo(J),Re=ee.projectionMatrix.elements,Ie=xe.projectionMatrix.elements,Be=Re[14]/(Re[10]-1),xt=Re[14]/(Re[10]+1),je=(Re[9]+1)/Re[5],Mt=(Re[9]-1)/Re[5],N=(Re[8]-1)/Re[0],bn=(Ie[8]+1)/Ie[0],Ge=Be*N,We=Be*bn,Ee=re/(-N+bn),ft=Ee*-N;if(ee.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(ft),X.translateZ(Ee),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Re[10]===-1)X.projectionMatrix.copy(ee.projectionMatrix),X.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let Me=Be+Ee,A=xt+Ee,w=Ge-ft,O=We+(re-ft),j=je*xt/A*Me,Z=Mt*xt/A*Me;X.projectionMatrix.makePerspective(w,O,j,Z,Me,A),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function te(X,ee){ee===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ee.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let ee=X.near,xe=X.far;b.texture!==null&&(b.depthNear>0&&(ee=b.depthNear),b.depthFar>0&&(xe=b.depthFar)),x.near=k.near=R.near=ee,x.far=k.far=R.far=xe,(C!==x.near||F!==x.far)&&(i.updateRenderState({depthNear:x.near,depthFar:x.far}),C=x.near,F=x.far),R.layers.mask=X.layers.mask|2,k.layers.mask=X.layers.mask|4,x.layers.mask=R.layers.mask|k.layers.mask;let re=X.parent,Re=x.cameras;te(x,re);for(let Ie=0;Ie<Re.length;Ie++)te(Re[Ie],re);Re.length===2?H(x,R,k):x.projectionMatrix.copy(R.projectionMatrix),he(X,x,re)};function he(X,ee,xe){xe===null?X.matrix.copy(ee.matrixWorld):(X.matrix.copy(xe.matrixWorld),X.matrix.invert(),X.matrix.multiply(ee.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ee.projectionMatrix),X.projectionMatrixInverse.copy(ee.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=ar*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(X){c=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(x)};let we=null;function Oe(X,ee){if(h=ee.getViewerPose(l||a),m=ee,h!==null){let xe=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let re=!1;xe.length!==x.cameras.length&&(x.cameras.length=0,re=!0);for(let Ie=0;Ie<xe.length;Ie++){let Be=xe[Ie],xt=null;if(f!==null)xt=f.getViewport(Be);else{let Mt=u.getViewSubImage(d,Be);xt=Mt.viewport,Ie===0&&(e.setRenderTargetTextures(v,Mt.colorTexture,d.ignoreDepthValues?void 0:Mt.depthStencilTexture),e.setRenderTarget(v))}let je=M[Ie];je===void 0&&(je=new St,je.layers.enable(Ie),je.viewport=new Xe,M[Ie]=je),je.matrix.fromArray(Be.transform.matrix),je.matrix.decompose(je.position,je.quaternion,je.scale),je.projectionMatrix.fromArray(Be.projectionMatrix),je.projectionMatrixInverse.copy(je.projectionMatrix).invert(),je.viewport.set(xt.x,xt.y,xt.width,xt.height),Ie===0&&(x.matrix.copy(je.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),re===!0&&x.cameras.push(je)}let Re=i.enabledFeatures;if(Re&&Re.includes("depth-sensing")){let Ie=u.getDepthInformation(xe[0]);Ie&&Ie.isValid&&Ie.texture&&b.init(e,Ie,i.renderState)}}for(let xe=0;xe<_.length;xe++){let re=y[xe],Re=_[xe];re!==null&&Re!==void 0&&Re.update(re,ee,l||a)}we&&we(X,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),m=null}let rt=new pp;rt.setAnimationLoop(Oe),this.setAnimationLoop=function(X){we=X},this.dispose=function(){}}},as=new _n,d1=new Se;function f1(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,fp(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,v,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),b(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,v,_):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===an&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===an&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=e.get(p),_=v.envMap,y=v.envMapRotation;_&&(g.envMap.value=_,as.copy(y),as.x*=-1,as.y*=-1,as.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),g.envMapRotation.value.setFromMatrix4(d1.makeRotationFromEuler(as)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,v,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=_*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===an&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function b(g,p){let v=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function p1(s,e,t,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,_){let y=_.program;n.uniformBlockBinding(v,y)}function l(v,_){let y=i[v.id];y===void 0&&(m(v),y=h(v),i[v.id]=y,v.addEventListener("dispose",g));let P=_.program;n.updateUBOMapping(v,P);let E=e.render.frame;r[v.id]!==E&&(d(v),r[v.id]=E)}function h(v){let _=u();v.__bindingPointIndex=_;let y=s.createBuffer(),P=v.__size,E=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,P,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,y),y}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let _=i[v.id],y=v.uniforms,P=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let E=0,R=y.length;E<R;E++){let k=Array.isArray(y[E])?y[E]:[y[E]];for(let M=0,x=k.length;M<x;M++){let C=k[M];if(f(C,E,M,P)===!0){let F=C.__offset,U=Array.isArray(C.value)?C.value:[C.value],W=0;for(let K=0;K<U.length;K++){let V=U[K],J=b(V);typeof V=="number"||typeof V=="boolean"?(C.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,F+W,C.__data)):V.isMatrix3?(C.__data[0]=V.elements[0],C.__data[1]=V.elements[1],C.__data[2]=V.elements[2],C.__data[3]=0,C.__data[4]=V.elements[3],C.__data[5]=V.elements[4],C.__data[6]=V.elements[5],C.__data[7]=0,C.__data[8]=V.elements[6],C.__data[9]=V.elements[7],C.__data[10]=V.elements[8],C.__data[11]=0):(V.toArray(C.__data,W),W+=J.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,F,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(v,_,y,P){let E=v.value,R=_+"_"+y;if(P[R]===void 0)return typeof E=="number"||typeof E=="boolean"?P[R]=E:P[R]=E.clone(),!0;{let k=P[R];if(typeof E=="number"||typeof E=="boolean"){if(k!==E)return P[R]=E,!0}else if(k.equals(E)===!1)return k.copy(E),!0}return!1}function m(v){let _=v.uniforms,y=0,P=16;for(let R=0,k=_.length;R<k;R++){let M=Array.isArray(_[R])?_[R]:[_[R]];for(let x=0,C=M.length;x<C;x++){let F=M[x],U=Array.isArray(F.value)?F.value:[F.value];for(let W=0,K=U.length;W<K;W++){let V=U[W],J=b(V),H=y%P,te=H%J.boundary,he=H+te;y+=te,he!==0&&P-he<J.storage&&(y+=P-he),F.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=y,y+=J.storage}}}let E=y%P;return E>0&&(y+=P-E),v.__size=y,v.__cache={},this}function b(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function g(v){let _=v.target;_.removeEventListener("dispose",g);let y=a.indexOf(_.__bindingPointIndex);a.splice(y,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function p(){for(let v in i)s.deleteBuffer(i[v]);a=[],i={},r={}}return{bind:c,update:l,dispose:p}}var Do=class{constructor(e={}){let{canvas:t=xb(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let m=new Uint32Array(4),b=new Int32Array(4),g=null,p=null,v=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Dt,this.toneMapping=Ni,this.toneMappingExposure=1;let y=this,P=!1,E=0,R=0,k=null,M=-1,x=null,C=new Xe,F=new Xe,U=null,W=new ie(0),K=0,V=t.width,J=t.height,H=1,te=null,he=null,we=new Xe(0,0,V,J),Oe=new Xe(0,0,V,J),rt=!1,X=new sa,ee=!1,xe=!1,re=new Se,Re=new Se,Ie=new T,Be=new Xe,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function Mt(){return k===null?H:1}let N=n;function bn(S,L){return t.getContext(S,L)}try{let S={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",Y,!1),t.addEventListener("webglcontextrestored",le,!1),t.addEventListener("webglcontextcreationerror",oe,!1),N===null){let L="webgl2";if(N=bn(L,S),N===null)throw bn(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Ge,We,Ee,ft,Me,A,w,O,j,Z,q,ye,ae,ue,Ye,$,de,Te,Ce,fe,qe,Ue,ot,I;function se(){Ge=new Pv(N),Ge.init(),Ue=new c1(N,Ge),We=new Sv(N,Ge,e,Ue),Ee=new r1(N,Ge),We.reverseDepthBuffer&&d&&Ee.buffers.depth.setReversed(!0),ft=new Lv(N),Me=new X_,A=new o1(N,Ge,Ee,Me,We,Ue,ft),w=new Tv(y),O=new Cv(y),j=new zb(N),ot=new wv(N,j),Z=new kv(N,j,ft,ot),q=new Nv(N,Z,j,ft),Ce=new Dv(N,We,A),$=new Ev(Me),ye=new q_(y,w,O,Ge,We,ot,$),ae=new f1(y,Me),ue=new Y_,Ye=new e1(Ge),Te=new _v(y,w,O,Ee,q,f,c),de=new i1(y,q,We),I=new p1(N,ft,We,Ee),fe=new Mv(N,Ge,ft),qe=new Iv(N,Ge,ft),ft.programs=ye.programs,y.capabilities=We,y.extensions=Ge,y.properties=Me,y.renderLists=ue,y.shadowMap=de,y.state=Ee,y.info=ft}se();let G=new yh(y,N);this.xr=G,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let S=Ge.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Ge.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(S){S!==void 0&&(H=S,this.setSize(V,J,!1))},this.getSize=function(S){return S.set(V,J)},this.setSize=function(S,L,B=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=S,J=L,t.width=Math.floor(S*H),t.height=Math.floor(L*H),B===!0&&(t.style.width=S+"px",t.style.height=L+"px"),this.setViewport(0,0,S,L)},this.getDrawingBufferSize=function(S){return S.set(V*H,J*H).floor()},this.setDrawingBufferSize=function(S,L,B){V=S,J=L,H=B,t.width=Math.floor(S*B),t.height=Math.floor(L*B),this.setViewport(0,0,S,L)},this.getCurrentViewport=function(S){return S.copy(C)},this.getViewport=function(S){return S.copy(we)},this.setViewport=function(S,L,B,z){S.isVector4?we.set(S.x,S.y,S.z,S.w):we.set(S,L,B,z),Ee.viewport(C.copy(we).multiplyScalar(H).round())},this.getScissor=function(S){return S.copy(Oe)},this.setScissor=function(S,L,B,z){S.isVector4?Oe.set(S.x,S.y,S.z,S.w):Oe.set(S,L,B,z),Ee.scissor(F.copy(Oe).multiplyScalar(H).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(S){Ee.setScissorTest(rt=S)},this.setOpaqueSort=function(S){te=S},this.setTransparentSort=function(S){he=S},this.getClearColor=function(S){return S.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor.apply(Te,arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha.apply(Te,arguments)},this.clear=function(S=!0,L=!0,B=!0){let z=0;if(S){let D=!1;if(k!==null){let Q=k.texture.format;D=Q===zh||Q===Bh||Q===Uh}if(D){let Q=k.texture.type,ce=Q===ai||Q===hs||Q===ta||Q===nr||Q===Nh||Q===Fh,me=Te.getClearColor(),ge=Te.getClearAlpha(),ke=me.r,De=me.g,be=me.b;ce?(m[0]=ke,m[1]=De,m[2]=be,m[3]=ge,N.clearBufferuiv(N.COLOR,0,m)):(b[0]=ke,b[1]=De,b[2]=be,b[3]=ge,N.clearBufferiv(N.COLOR,0,b))}else z|=N.COLOR_BUFFER_BIT}L&&(z|=N.DEPTH_BUFFER_BIT),B&&(z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Y,!1),t.removeEventListener("webglcontextrestored",le,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),ue.dispose(),Ye.dispose(),Me.dispose(),w.dispose(),O.dispose(),q.dispose(),ot.dispose(),I.dispose(),ye.dispose(),G.dispose(),G.removeEventListener("sessionstart",wd),G.removeEventListener("sessionend",Md),es.stop()};function Y(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function le(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let S=ft.autoReset,L=de.enabled,B=de.autoUpdate,z=de.needsUpdate,D=de.type;se(),ft.autoReset=S,de.enabled=L,de.autoUpdate=B,de.needsUpdate=z,de.type=D}function oe(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Le(S){let L=S.target;L.removeEventListener("dispose",Le),vt(L)}function vt(S){Wt(S),Me.remove(S)}function Wt(S){let L=Me.get(S).programs;L!==void 0&&(L.forEach(function(B){ye.releaseProgram(B)}),S.isShaderMaterial&&ye.releaseShaderCache(S))}this.renderBufferDirect=function(S,L,B,z,D,Q){L===null&&(L=xt);let ce=D.isMesh&&D.matrixWorld.determinant()<0,me=lg(S,L,B,z,D);Ee.setMaterial(z,ce);let ge=B.index,ke=1;if(z.wireframe===!0){if(ge=Z.getWireframeAttribute(B),ge===void 0)return;ke=2}let De=B.drawRange,be=B.attributes.position,Ze=De.start*ke,ct=(De.start+De.count)*ke;Q!==null&&(Ze=Math.max(Ze,Q.start*ke),ct=Math.min(ct,(Q.start+Q.count)*ke)),ge!==null?(Ze=Math.max(Ze,0),ct=Math.min(ct,ge.count)):be!=null&&(Ze=Math.max(Ze,0),ct=Math.min(ct,be.count));let pt=ct-Ze;if(pt<0||pt===1/0)return;ot.setup(D,z,me,B,ge);let rn,Je=fe;if(ge!==null&&(rn=j.get(ge),Je=qe,Je.setIndex(rn)),D.isMesh)z.wireframe===!0?(Ee.setLineWidth(z.wireframeLinewidth*Mt()),Je.setMode(N.LINES)):Je.setMode(N.TRIANGLES);else if(D.isLine){let ve=z.linewidth;ve===void 0&&(ve=1),Ee.setLineWidth(ve*Mt()),D.isLineSegments?Je.setMode(N.LINES):D.isLineLoop?Je.setMode(N.LINE_LOOP):Je.setMode(N.LINE_STRIP)}else D.isPoints?Je.setMode(N.POINTS):D.isSprite&&Je.setMode(N.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)Je.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(Ge.get("WEBGL_multi_draw"))Je.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{let ve=D._multiDrawStarts,Kn=D._multiDrawCounts,Qe=D._multiDrawCount,Rn=ge?j.get(ge).bytesPerElement:1,As=Me.get(z).currentProgram.getUniforms();for(let fn=0;fn<Qe;fn++)As.setValue(N,"_gl_DrawID",fn),Je.render(ve[fn]/Rn,Kn[fn])}else if(D.isInstancedMesh)Je.renderInstances(Ze,pt,D.count);else if(B.isInstancedBufferGeometry){let ve=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,Kn=Math.min(B.instanceCount,ve);Je.renderInstances(Ze,pt,Kn)}else Je.render(Ze,pt)};function tt(S,L,B){S.transparent===!0&&S.side===_t&&S.forceSinglePass===!1?(S.side=an,S.needsUpdate=!0,za(S,L,B),S.side=vn,S.needsUpdate=!0,za(S,L,B),S.side=_t):za(S,L,B)}this.compile=function(S,L,B=null){B===null&&(B=S),p=Ye.get(B),p.init(L),_.push(p),B.traverseVisible(function(D){D.isLight&&D.layers.test(L.layers)&&(p.pushLight(D),D.castShadow&&p.pushShadow(D))}),S!==B&&S.traverseVisible(function(D){D.isLight&&D.layers.test(L.layers)&&(p.pushLight(D),D.castShadow&&p.pushShadow(D))}),p.setupLights();let z=new Set;return S.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;let Q=D.material;if(Q)if(Array.isArray(Q))for(let ce=0;ce<Q.length;ce++){let me=Q[ce];tt(me,B,D),z.add(me)}else tt(Q,B,D),z.add(Q)}),_.pop(),p=null,z},this.compileAsync=function(S,L,B=null){let z=this.compile(S,L,B);return new Promise(D=>{function Q(){if(z.forEach(function(ce){Me.get(ce).currentProgram.isReady()&&z.delete(ce)}),z.size===0){D(S);return}setTimeout(Q,10)}Ge.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let An=null;function Yn(S){An&&An(S)}function wd(){es.stop()}function Md(){es.start()}let es=new pp;es.setAnimationLoop(Yn),typeof self<"u"&&es.setContext(self),this.setAnimationLoop=function(S){An=S,G.setAnimationLoop(S),S===null?es.stop():es.start()},G.addEventListener("sessionstart",wd),G.addEventListener("sessionend",Md),this.render=function(S,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(L),L=G.getCamera()),S.isScene===!0&&S.onBeforeRender(y,S,L,k),p=Ye.get(S,_.length),p.init(L),_.push(p),Re.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),X.setFromProjectionMatrix(Re),xe=this.localClippingEnabled,ee=$.init(this.clippingPlanes,xe),g=ue.get(S,v.length),g.init(),v.push(g),G.enabled===!0&&G.isPresenting===!0){let Q=y.xr.getDepthSensingMesh();Q!==null&&Vc(Q,L,-1/0,y.sortObjects)}Vc(S,L,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(te,he),je=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,je&&Te.addToRenderList(g,S),this.info.render.frame++,ee===!0&&$.beginShadows();let B=p.state.shadowsArray;de.render(B,S,L),ee===!0&&$.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=g.opaque,D=g.transmissive;if(p.setupLights(),L.isArrayCamera){let Q=L.cameras;if(D.length>0)for(let ce=0,me=Q.length;ce<me;ce++){let ge=Q[ce];Ed(z,D,S,ge)}je&&Te.render(S);for(let ce=0,me=Q.length;ce<me;ce++){let ge=Q[ce];Sd(g,S,ge,ge.viewport)}}else D.length>0&&Ed(z,D,S,L),je&&Te.render(S),Sd(g,S,L);k!==null&&(A.updateMultisampleRenderTarget(k),A.updateRenderTargetMipmap(k)),S.isScene===!0&&S.onAfterRender(y,S,L),ot.resetDefaultState(),M=-1,x=null,_.pop(),_.length>0?(p=_[_.length-1],ee===!0&&$.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function Vc(S,L,B,z){if(S.visible===!1)return;if(S.layers.test(L.layers)){if(S.isGroup)B=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(L);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||X.intersectsSprite(S)){z&&Be.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Re);let ce=q.update(S),me=S.material;me.visible&&g.push(S,ce,me,B,Be.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||X.intersectsObject(S))){let ce=q.update(S),me=S.material;if(z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Be.copy(S.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),Be.copy(ce.boundingSphere.center)),Be.applyMatrix4(S.matrixWorld).applyMatrix4(Re)),Array.isArray(me)){let ge=ce.groups;for(let ke=0,De=ge.length;ke<De;ke++){let be=ge[ke],Ze=me[be.materialIndex];Ze&&Ze.visible&&g.push(S,ce,Ze,B,Be.z,be)}}else me.visible&&g.push(S,ce,me,B,Be.z,null)}}let Q=S.children;for(let ce=0,me=Q.length;ce<me;ce++)Vc(Q[ce],L,B,z)}function Sd(S,L,B,z){let D=S.opaque,Q=S.transmissive,ce=S.transparent;p.setupLightsView(B),ee===!0&&$.setGlobalState(y.clippingPlanes,B),z&&Ee.viewport(C.copy(z)),D.length>0&&Ba(D,L,B),Q.length>0&&Ba(Q,L,B),ce.length>0&&Ba(ce,L,B),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function Ed(S,L,B,z){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[z.id]===void 0&&(p.state.transmissionRenderTarget[z.id]=new ci(1,1,{generateMipmaps:!0,type:Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float")?xr:ai,minFilter:Dn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ve.workingColorSpace}));let Q=p.state.transmissionRenderTarget[z.id],ce=z.viewport||C;Q.setSize(ce.z,ce.w);let me=y.getRenderTarget();y.setRenderTarget(Q),y.getClearColor(W),K=y.getClearAlpha(),K<1&&y.setClearColor(16777215,.5),y.clear(),je&&Te.render(B);let ge=y.toneMapping;y.toneMapping=Ni;let ke=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),p.setupLightsView(z),ee===!0&&$.setGlobalState(y.clippingPlanes,z),Ba(S,B,z),A.updateMultisampleRenderTarget(Q),A.updateRenderTargetMipmap(Q),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let be=0,Ze=L.length;be<Ze;be++){let ct=L[be],pt=ct.object,rn=ct.geometry,Je=ct.material,ve=ct.group;if(Je.side===_t&&pt.layers.test(z.layers)){let Kn=Je.side;Je.side=an,Je.needsUpdate=!0,Td(pt,B,z,rn,Je,ve),Je.side=Kn,Je.needsUpdate=!0,De=!0}}De===!0&&(A.updateMultisampleRenderTarget(Q),A.updateRenderTargetMipmap(Q))}y.setRenderTarget(me),y.setClearColor(W,K),ke!==void 0&&(z.viewport=ke),y.toneMapping=ge}function Ba(S,L,B){let z=L.isScene===!0?L.overrideMaterial:null;for(let D=0,Q=S.length;D<Q;D++){let ce=S[D],me=ce.object,ge=ce.geometry,ke=z===null?ce.material:z,De=ce.group;me.layers.test(B.layers)&&Td(me,L,B,ge,ke,De)}}function Td(S,L,B,z,D,Q){S.onBeforeRender(y,L,B,z,D,Q),S.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),D.onBeforeRender(y,L,B,z,S,Q),D.transparent===!0&&D.side===_t&&D.forceSinglePass===!1?(D.side=an,D.needsUpdate=!0,y.renderBufferDirect(B,L,z,D,S,Q),D.side=vn,D.needsUpdate=!0,y.renderBufferDirect(B,L,z,D,S,Q),D.side=_t):y.renderBufferDirect(B,L,z,D,S,Q),S.onAfterRender(y,L,B,z,D,Q)}function za(S,L,B){L.isScene!==!0&&(L=xt);let z=Me.get(S),D=p.state.lights,Q=p.state.shadowsArray,ce=D.state.version,me=ye.getParameters(S,D.state,Q,L,B),ge=ye.getProgramCacheKey(me),ke=z.programs;z.environment=S.isMeshStandardMaterial?L.environment:null,z.fog=L.fog,z.envMap=(S.isMeshStandardMaterial?O:w).get(S.envMap||z.environment),z.envMapRotation=z.environment!==null&&S.envMap===null?L.environmentRotation:S.envMapRotation,ke===void 0&&(S.addEventListener("dispose",Le),ke=new Map,z.programs=ke);let De=ke.get(ge);if(De!==void 0){if(z.currentProgram===De&&z.lightsStateVersion===ce)return Rd(S,me),De}else me.uniforms=ye.getUniforms(S),S.onBeforeCompile(me,y),De=ye.acquireProgram(me,ge),ke.set(ge,De),z.uniforms=me.uniforms;let be=z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(be.clippingPlanes=$.uniform),Rd(S,me),z.needsLights=ug(S),z.lightsStateVersion=ce,z.needsLights&&(be.ambientLightColor.value=D.state.ambient,be.lightProbe.value=D.state.probe,be.directionalLights.value=D.state.directional,be.directionalLightShadows.value=D.state.directionalShadow,be.spotLights.value=D.state.spot,be.spotLightShadows.value=D.state.spotShadow,be.rectAreaLights.value=D.state.rectArea,be.ltc_1.value=D.state.rectAreaLTC1,be.ltc_2.value=D.state.rectAreaLTC2,be.pointLights.value=D.state.point,be.pointLightShadows.value=D.state.pointShadow,be.hemisphereLights.value=D.state.hemi,be.directionalShadowMap.value=D.state.directionalShadowMap,be.directionalShadowMatrix.value=D.state.directionalShadowMatrix,be.spotShadowMap.value=D.state.spotShadowMap,be.spotLightMatrix.value=D.state.spotLightMatrix,be.spotLightMap.value=D.state.spotLightMap,be.pointShadowMap.value=D.state.pointShadowMap,be.pointShadowMatrix.value=D.state.pointShadowMatrix),z.currentProgram=De,z.uniformsList=null,De}function Ad(S){if(S.uniformsList===null){let L=S.currentProgram.getUniforms();S.uniformsList=Js.seqWithValue(L.seq,S.uniforms)}return S.uniformsList}function Rd(S,L){let B=Me.get(S);B.outputColorSpace=L.outputColorSpace,B.batching=L.batching,B.batchingColor=L.batchingColor,B.instancing=L.instancing,B.instancingColor=L.instancingColor,B.instancingMorph=L.instancingMorph,B.skinning=L.skinning,B.morphTargets=L.morphTargets,B.morphNormals=L.morphNormals,B.morphColors=L.morphColors,B.morphTargetsCount=L.morphTargetsCount,B.numClippingPlanes=L.numClippingPlanes,B.numIntersection=L.numClipIntersection,B.vertexAlphas=L.vertexAlphas,B.vertexTangents=L.vertexTangents,B.toneMapping=L.toneMapping}function lg(S,L,B,z,D){L.isScene!==!0&&(L=xt),A.resetTextureUnits();let Q=L.fog,ce=z.isMeshStandardMaterial?L.environment:null,me=k===null?y.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Ft,ge=(z.isMeshStandardMaterial?O:w).get(z.envMap||ce),ke=z.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,De=!!B.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),be=!!B.morphAttributes.position,Ze=!!B.morphAttributes.normal,ct=!!B.morphAttributes.color,pt=Ni;z.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(pt=y.toneMapping);let rn=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Je=rn!==void 0?rn.length:0,ve=Me.get(z),Kn=p.state.lights;if(ee===!0&&(xe===!0||S!==x)){let xn=S===x&&z.id===M;$.setState(z,S,xn)}let Qe=!1;z.version===ve.__version?(ve.needsLights&&ve.lightsStateVersion!==Kn.state.version||ve.outputColorSpace!==me||D.isBatchedMesh&&ve.batching===!1||!D.isBatchedMesh&&ve.batching===!0||D.isBatchedMesh&&ve.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&ve.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&ve.instancing===!1||!D.isInstancedMesh&&ve.instancing===!0||D.isSkinnedMesh&&ve.skinning===!1||!D.isSkinnedMesh&&ve.skinning===!0||D.isInstancedMesh&&ve.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&ve.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&ve.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&ve.instancingMorph===!1&&D.morphTexture!==null||ve.envMap!==ge||z.fog===!0&&ve.fog!==Q||ve.numClippingPlanes!==void 0&&(ve.numClippingPlanes!==$.numPlanes||ve.numIntersection!==$.numIntersection)||ve.vertexAlphas!==ke||ve.vertexTangents!==De||ve.morphTargets!==be||ve.morphNormals!==Ze||ve.morphColors!==ct||ve.toneMapping!==pt||ve.morphTargetsCount!==Je)&&(Qe=!0):(Qe=!0,ve.__version=z.version);let Rn=ve.currentProgram;Qe===!0&&(Rn=za(z,L,D));let As=!1,fn=!1,Dr=!1,mt=Rn.getUniforms(),On=ve.uniforms;if(Ee.useProgram(Rn.program)&&(As=!0,fn=!0,Dr=!0),z.id!==M&&(M=z.id,fn=!0),As||x!==S){Ee.buffers.depth.getReversed()?(re.copy(S.projectionMatrix),vb(re),_b(re),mt.setValue(N,"projectionMatrix",re)):mt.setValue(N,"projectionMatrix",S.projectionMatrix),mt.setValue(N,"viewMatrix",S.matrixWorldInverse);let Si=mt.map.cameraPosition;Si!==void 0&&Si.setValue(N,Ie.setFromMatrixPosition(S.matrixWorld)),We.logarithmicDepthBuffer&&mt.setValue(N,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&mt.setValue(N,"isOrthographic",S.isOrthographicCamera===!0),x!==S&&(x=S,fn=!0,Dr=!0)}if(D.isSkinnedMesh){mt.setOptional(N,D,"bindMatrix"),mt.setOptional(N,D,"bindMatrixInverse");let xn=D.skeleton;xn&&(xn.boneTexture===null&&xn.computeBoneTexture(),mt.setValue(N,"boneTexture",xn.boneTexture,A))}D.isBatchedMesh&&(mt.setOptional(N,D,"batchingTexture"),mt.setValue(N,"batchingTexture",D._matricesTexture,A),mt.setOptional(N,D,"batchingIdTexture"),mt.setValue(N,"batchingIdTexture",D._indirectTexture,A),mt.setOptional(N,D,"batchingColorTexture"),D._colorsTexture!==null&&mt.setValue(N,"batchingColorTexture",D._colorsTexture,A));let Nr=B.morphAttributes;if((Nr.position!==void 0||Nr.normal!==void 0||Nr.color!==void 0)&&Ce.update(D,B,Rn),(fn||ve.receiveShadow!==D.receiveShadow)&&(ve.receiveShadow=D.receiveShadow,mt.setValue(N,"receiveShadow",D.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(On.envMap.value=ge,On.flipEnvMap.value=ge.isCubeTexture&&ge.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&L.environment!==null&&(On.envMapIntensity.value=L.environmentIntensity),fn&&(mt.setValue(N,"toneMappingExposure",y.toneMappingExposure),ve.needsLights&&hg(On,Dr),Q&&z.fog===!0&&ae.refreshFogUniforms(On,Q),ae.refreshMaterialUniforms(On,z,H,J,p.state.transmissionRenderTarget[S.id]),Js.upload(N,Ad(ve),On,A)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Js.upload(N,Ad(ve),On,A),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&mt.setValue(N,"center",D.center),mt.setValue(N,"modelViewMatrix",D.modelViewMatrix),mt.setValue(N,"normalMatrix",D.normalMatrix),mt.setValue(N,"modelMatrix",D.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let xn=z.uniformsGroups;for(let Si=0,Ei=xn.length;Si<Ei;Si++){let Cd=xn[Si];I.update(Cd,Rn),I.bind(Cd,Rn)}}return Rn}function hg(S,L){S.ambientLightColor.needsUpdate=L,S.lightProbe.needsUpdate=L,S.directionalLights.needsUpdate=L,S.directionalLightShadows.needsUpdate=L,S.pointLights.needsUpdate=L,S.pointLightShadows.needsUpdate=L,S.spotLights.needsUpdate=L,S.spotLightShadows.needsUpdate=L,S.rectAreaLights.needsUpdate=L,S.hemisphereLights.needsUpdate=L}function ug(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(S,L,B){Me.get(S.texture).__webglTexture=L,Me.get(S.depthTexture).__webglTexture=B;let z=Me.get(S);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=B===void 0,z.__autoAllocateDepthBuffer||Ge.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,L){let B=Me.get(S);B.__webglFramebuffer=L,B.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(S,L=0,B=0){k=S,E=L,R=B;let z=!0,D=null,Q=!1,ce=!1;if(S){let ge=Me.get(S);if(ge.__useDefaultFramebuffer!==void 0)Ee.bindFramebuffer(N.FRAMEBUFFER,null),z=!1;else if(ge.__webglFramebuffer===void 0)A.setupRenderTarget(S);else if(ge.__hasExternalTextures)A.rebindTextures(S,Me.get(S.texture).__webglTexture,Me.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let be=S.depthTexture;if(ge.__boundDepthTexture!==be){if(be!==null&&Me.has(be)&&(S.width!==be.image.width||S.height!==be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(S)}}let ke=S.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(ce=!0);let De=Me.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(De[L])?D=De[L][B]:D=De[L],Q=!0):S.samples>0&&A.useMultisampledRTT(S)===!1?D=Me.get(S).__webglMultisampledFramebuffer:Array.isArray(De)?D=De[B]:D=De,C.copy(S.viewport),F.copy(S.scissor),U=S.scissorTest}else C.copy(we).multiplyScalar(H).floor(),F.copy(Oe).multiplyScalar(H).floor(),U=rt;if(Ee.bindFramebuffer(N.FRAMEBUFFER,D)&&z&&Ee.drawBuffers(S,D),Ee.viewport(C),Ee.scissor(F),Ee.setScissorTest(U),Q){let ge=Me.get(S.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+L,ge.__webglTexture,B)}else if(ce){let ge=Me.get(S.texture),ke=L||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,ge.__webglTexture,B||0,ke)}M=-1},this.readRenderTargetPixels=function(S,L,B,z,D,Q,ce){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=Me.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ce!==void 0&&(me=me[ce]),me){Ee.bindFramebuffer(N.FRAMEBUFFER,me);try{let ge=S.texture,ke=ge.format,De=ge.type;if(!We.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!We.textureTypeReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=S.width-z&&B>=0&&B<=S.height-D&&N.readPixels(L,B,z,D,Ue.convert(ke),Ue.convert(De),Q)}finally{let ge=k!==null?Me.get(k).__webglFramebuffer:null;Ee.bindFramebuffer(N.FRAMEBUFFER,ge)}}},this.readRenderTargetPixelsAsync=async function(S,L,B,z,D,Q,ce){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=Me.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ce!==void 0&&(me=me[ce]),me){let ge=S.texture,ke=ge.format,De=ge.type;if(!We.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!We.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(L>=0&&L<=S.width-z&&B>=0&&B<=S.height-D){Ee.bindFramebuffer(N.FRAMEBUFFER,me);let be=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,be),N.bufferData(N.PIXEL_PACK_BUFFER,Q.byteLength,N.STREAM_READ),N.readPixels(L,B,z,D,Ue.convert(ke),Ue.convert(De),0);let Ze=k!==null?Me.get(k).__webglFramebuffer:null;Ee.bindFramebuffer(N.FRAMEBUFFER,Ze);let ct=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await yb(N,ct,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,be),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Q),N.deleteBuffer(be),N.deleteSync(ct),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,L=null,B=0){S.isTexture!==!0&&(jr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),L=arguments[0]||null,S=arguments[1]);let z=Math.pow(2,-B),D=Math.floor(S.image.width*z),Q=Math.floor(S.image.height*z),ce=L!==null?L.x:0,me=L!==null?L.y:0;A.setTexture2D(S,0),N.copyTexSubImage2D(N.TEXTURE_2D,B,0,0,ce,me,D,Q),Ee.unbindTexture()},this.copyTextureToTexture=function(S,L,B=null,z=null,D=0){S.isTexture!==!0&&(jr("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,S=arguments[1],L=arguments[2],D=arguments[3]||0,B=null);let Q,ce,me,ge,ke,De,be,Ze,ct,pt=S.isCompressedTexture?S.mipmaps[D]:S.image;B!==null?(Q=B.max.x-B.min.x,ce=B.max.y-B.min.y,me=B.isBox3?B.max.z-B.min.z:1,ge=B.min.x,ke=B.min.y,De=B.isBox3?B.min.z:0):(Q=pt.width,ce=pt.height,me=pt.depth||1,ge=0,ke=0,De=0),z!==null?(be=z.x,Ze=z.y,ct=z.z):(be=0,Ze=0,ct=0);let rn=Ue.convert(L.format),Je=Ue.convert(L.type),ve;L.isData3DTexture?(A.setTexture3D(L,0),ve=N.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(A.setTexture2DArray(L,0),ve=N.TEXTURE_2D_ARRAY):(A.setTexture2D(L,0),ve=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,L.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,L.unpackAlignment);let Kn=N.getParameter(N.UNPACK_ROW_LENGTH),Qe=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Rn=N.getParameter(N.UNPACK_SKIP_PIXELS),As=N.getParameter(N.UNPACK_SKIP_ROWS),fn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,pt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,pt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,ge),N.pixelStorei(N.UNPACK_SKIP_ROWS,ke),N.pixelStorei(N.UNPACK_SKIP_IMAGES,De);let Dr=S.isDataArrayTexture||S.isData3DTexture,mt=L.isDataArrayTexture||L.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let On=Me.get(S),Nr=Me.get(L),xn=Me.get(On.__renderTarget),Si=Me.get(Nr.__renderTarget);Ee.bindFramebuffer(N.READ_FRAMEBUFFER,xn.__webglFramebuffer),Ee.bindFramebuffer(N.DRAW_FRAMEBUFFER,Si.__webglFramebuffer);for(let Ei=0;Ei<me;Ei++)Dr&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Me.get(S).__webglTexture,D,De+Ei),S.isDepthTexture?(mt&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Me.get(L).__webglTexture,D,ct+Ei),N.blitFramebuffer(ge,ke,Q,ce,be,Ze,Q,ce,N.DEPTH_BUFFER_BIT,N.NEAREST)):mt?N.copyTexSubImage3D(ve,D,be,Ze,ct+Ei,ge,ke,Q,ce):N.copyTexSubImage2D(ve,D,be,Ze,ct+Ei,ge,ke,Q,ce);Ee.bindFramebuffer(N.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else mt?S.isDataTexture||S.isData3DTexture?N.texSubImage3D(ve,D,be,Ze,ct,Q,ce,me,rn,Je,pt.data):L.isCompressedArrayTexture?N.compressedTexSubImage3D(ve,D,be,Ze,ct,Q,ce,me,rn,pt.data):N.texSubImage3D(ve,D,be,Ze,ct,Q,ce,me,rn,Je,pt):S.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,D,be,Ze,Q,ce,rn,Je,pt.data):S.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,D,be,Ze,pt.width,pt.height,rn,pt.data):N.texSubImage2D(N.TEXTURE_2D,D,be,Ze,Q,ce,rn,Je,pt);N.pixelStorei(N.UNPACK_ROW_LENGTH,Kn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Qe),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Rn),N.pixelStorei(N.UNPACK_SKIP_ROWS,As),N.pixelStorei(N.UNPACK_SKIP_IMAGES,fn),D===0&&L.generateMipmaps&&N.generateMipmap(ve),Ee.unbindTexture()},this.copyTextureToTexture3D=function(S,L,B=null,z=null,D=0){return S.isTexture!==!0&&(jr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,z=arguments[1]||null,S=arguments[2],L=arguments[3],D=arguments[4]||0),jr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,L,B,z,D)},this.initRenderTarget=function(S){Me.get(S).__webglFramebuffer===void 0&&A.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?A.setTextureCube(S,0):S.isData3DTexture?A.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?A.setTexture2DArray(S,0):A.setTexture2D(S,0),Ee.unbindTexture()},this.resetState=function(){E=0,R=0,k=null,Ee.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ve._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ve._getUnpackColorSpace()}};var hr=class extends ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Oi=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=sh,this.updateRanges=[],this.version=0,this.uuid=Nn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Qt=new T,li=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=nt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ln(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ln(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ln(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ln(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array),r=nt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Fe(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ra=class extends on{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vs,zr=new T,Gs=new T,Ws=new T,qs=new pe,Hr=new pe,yp=new Se,oo=new T,Vr=new T,co=new T,kf=new pe,gl=new pe,If=new pe,No=class extends ht{constructor(e=new ra){if(super(),this.isSprite=!0,this.type="Sprite",Vs===void 0){Vs=new at;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Oi(t,5);Vs.setIndex([0,1,2,0,2,3]),Vs.setAttribute("position",new li(n,3,0,!1)),Vs.setAttribute("uv",new li(n,2,3,!1))}this.geometry=Vs,this.material=e,this.center=new pe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gs.setFromMatrixScale(this.matrixWorld),yp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ws.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gs.multiplyScalar(-Ws.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;lo(oo.set(-.5,-.5,0),Ws,a,Gs,i,r),lo(Vr.set(.5,-.5,0),Ws,a,Gs,i,r),lo(co.set(.5,.5,0),Ws,a,Gs,i,r),kf.set(0,0),gl.set(1,0),If.set(1,1);let o=e.ray.intersectTriangle(oo,Vr,co,!1,zr);if(o===null&&(lo(Vr.set(-.5,.5,0),Ws,a,Gs,i,r),gl.set(0,1),o=e.ray.intersectTriangle(oo,co,Vr,!1,zr),o===null))return;let c=e.ray.origin.distanceTo(zr);c<e.near||c>e.far||t.push({distance:c,point:zr.clone(),uv:Ii.getInterpolation(zr,oo,Vr,co,kf,gl,If,new pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function lo(s,e,t,n,i,r){qs.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Hr.x=r*qs.x-i*qs.y,Hr.y=i*qs.x+r*qs.y):Hr.copy(qs),s.copy(e),s.x+=Hr.x,s.y+=Hr.y,s.applyMatrix4(yp)}var Lf=new T,Df=new Xe,Nf=new Xe,m1=new T,Ff=new Se,ho=new T,bl=new sn,Uf=new Se,xl=new Ui,ur=class extends ze{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ld,this.bindMatrix=new Se,this.bindMatrixInverse=new Se,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Rt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ho),this.boundingBox.expandByPoint(ho)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new sn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ho),this.boundingSphere.expandByPoint(ho)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bl.copy(this.boundingSphere),bl.applyMatrix4(i),e.ray.intersectsSphere(bl)!==!1&&(Uf.copy(i).invert(),xl.copy(e.ray).applyMatrix4(Uf),!(this.boundingBox!==null&&xl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,xl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Xe,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ld?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Wg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Df.fromBufferAttribute(i.attributes.skinIndex,e),Nf.fromBufferAttribute(i.attributes.skinWeight,e),Lf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=Nf.getComponent(r);if(a!==0){let o=Df.getComponent(r);Ff.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(m1.copy(Lf).applyMatrix4(Ff),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},aa=class extends ht{constructor(){super(),this.isBone=!0,this.type="Bone"}},hi=class extends Nt{constructor(e=null,t=1,n=1,i,r,a,o,c,l=jt,h=jt,u,d){super(null,a,o,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Of=new Se,g1=new Se,dr=class s{constructor(e=[],t=[]){this.uuid=Nn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Se)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Se;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:g1;Of.multiplyMatrices(o,t[r]),Of.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new hi(t,e,e,Ht,tn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new aa),this.bones.push(a),this.boneInverses.push(new Se().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},us=class extends Fe{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Xs=new Se,Bf=new Se,uo=[],zf=new Rt,b1=new Se,Gr=new ze,Wr=new sn,Fo=class extends ze{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new us(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,b1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Rt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xs),zf.copy(e.boundingBox).applyMatrix4(Xs),this.boundingBox.union(zf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new sn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xs),Wr.copy(e.boundingSphere).applyMatrix4(Xs),this.boundingSphere.union(Wr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Gr.geometry=this.geometry,Gr.material=this.material,Gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wr.copy(this.boundingSphere),Wr.applyMatrix4(n),e.ray.intersectsSphere(Wr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Xs),Bf.multiplyMatrices(n,Xs),Gr.matrixWorld=Bf,Gr.raycast(e,uo);for(let a=0,o=uo.length;a<o;a++){let c=uo[a];c.instanceId=r,c.object=this,t.push(c)}uo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new us(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new hi(new Float32Array(i*this.count),i,this.count,Zo,tn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var oa=class extends on{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Uo=new T,Oo=new T,Hf=new Se,qr=new Ui,fo=new sn,yl=new T,Vf=new T,fr=class extends ht{constructor(e=new at,t=new oa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Uo.fromBufferAttribute(t,i-1),Oo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Uo.distanceTo(Oo);e.setAttribute("lineDistance",new nn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fo.copy(n.boundingSphere),fo.applyMatrix4(i),fo.radius+=r,e.ray.intersectsSphere(fo)===!1)return;Hf.copy(i).invert(),qr.copy(e.ray).applyMatrix4(Hf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let b=f,g=m-1;b<g;b+=l){let p=h.getX(b),v=h.getX(b+1),_=po(this,e,qr,c,p,v);_&&t.push(_)}if(this.isLineLoop){let b=h.getX(m-1),g=h.getX(f),p=po(this,e,qr,c,b,g);p&&t.push(p)}}else{let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let b=f,g=m-1;b<g;b+=l){let p=po(this,e,qr,c,b,b+1);p&&t.push(p)}if(this.isLineLoop){let b=po(this,e,qr,c,m-1,f);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function po(s,e,t,n,i,r){let a=s.geometry.attributes.position;if(Uo.fromBufferAttribute(a,i),Oo.fromBufferAttribute(a,r),t.distanceSqToSegment(Uo,Oo,yl,Vf)>n)return;yl.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(yl);if(!(c<e.near||c>e.far))return{distance:c,point:Vf.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var Gf=new T,Wf=new T,Bo=class extends fr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Gf.fromBufferAttribute(t,i),Wf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Gf.distanceTo(Wf);e.setAttribute("lineDistance",new nn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},zo=class extends fr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ca=class extends on{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qf=new Se,vh=new Ui,mo=new sn,go=new T,Ho=class extends ht{constructor(e=new at,t=new ca){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(i),mo.radius+=r,e.ray.intersectsSphere(mo)===!1)return;qf.copy(i).invert(),vh.copy(e.ray).applyMatrix4(qf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let m=d,b=f;m<b;m++){let g=l.getX(m);go.fromBufferAttribute(u,g),Xf(go,g,c,i,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,b=f;m<b;m++)go.fromBufferAttribute(u,m),Xf(go,m,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Xf(s,e,t,n,i,r,a){let o=vh.distanceSqToPoint(s);if(o<t){let c=new T;vh.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var pr=class extends Nt{constructor(e,t,n,i,r,a,o,c,l){super(e,t,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var mr=class s extends at{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new T,d=new T,f=[],m=[],b=[],g=[];for(let p=0;p<=n;p++){let v=[],_=p/n,y=0;p===0&&a===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let P=0;P<=t;P++){let E=P/t;u.x=-e*Math.cos(i+E*r)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(i+E*r)*Math.sin(a+_*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),b.push(d.x,d.y,d.z),g.push(E+y,1-_),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let _=h[p][v+1],y=h[p][v],P=h[p+1][v],E=h[p+1][v+1];(p!==0||a>0)&&f.push(_,y,E),(p!==n-1||c<Math.PI)&&f.push(y,P,E)}this.setIndex(f),this.setAttribute("position",new nn(m,3)),this.setAttribute("normal",new nn(b,3)),this.setAttribute("uv",new nn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Yt=class extends on{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lp,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},gn=class extends Yt{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Bt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function bo(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function x1(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function y1(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function jf(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)i[a++]=s[o+c]}return i}function vp(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var Bi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_h=class extends Bi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dd,endingEnd:Dd}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Nd:r=e,o=2*t-n;break;case Fd:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Nd:a=e,c=2*n-t;break;case Fd:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),b=m*m,g=b*m,p=-d*g+2*d*b-d*m,v=(1+d)*g+(-1.5-2*d)*b+(-.5+d)*m+1,_=(-1-f)*g+(1.5+f)*b+.5*m,y=f*g-f*b;for(let P=0;P!==o;++P)r[P]=p*a[h+P]+v*a[l+P]+_*a[c+P]+y*a[u+P];return r}},wh=class extends Bi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},Mh=class extends Bi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},wn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=bo(t,this.TimeBufferType),this.values=bo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:bo(e.times,Array),values:bo(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Mh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _h(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case sr:t=this.InterpolantFactoryMethodDiscrete;break;case rr:t=this.InterpolantFactoryMethodLinear;break;case Gc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sr;case this.InterpolantFactoryMethodLinear:return rr;case this.InterpolantFactoryMethodSmooth:return Gc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&x1(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Gc,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(i)c=!0;else{let u=o*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let b=t[u+m];if(b!==t[d+m]||b!==t[f+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=rr;var zi=class extends wn{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=sr;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Vo=class extends wn{};Vo.prototype.ValueTypeName="color";var ui=class extends wn{};ui.prototype.ValueTypeName="number";var Sh=class extends Bi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let h=l+o;l!==h;l+=4)Ke.slerpFlat(r,0,a,l-o,a,l,c);return r}},di=class extends wn{InterpolantFactoryMethodLinear(e){return new Sh(this.times,this.values,this.getValueSize(),e)}};di.prototype.ValueTypeName="quaternion";di.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends wn{constructor(e,t,n){super(e,t,n)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=sr;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var fi=class extends wn{};fi.prototype.ValueTypeName="vector";var Go=class{constructor(e="",t=-1,n=[],i=qg){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Nn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(_1(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(wn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=y1(c);c=jf(c,1,h),l=jf(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new ui(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(l)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,m,b){if(f.length!==0){let g=[],p=[];vp(f,g,p,m),g.length!==0&&b.push(new u(d,g,p))}},i=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let b=0;b<d[m].morphTargets.length;b++)f[d[m].morphTargets[b]]=-1;for(let b in f){let g=[],p=[];for(let v=0;v!==d[m].morphTargets.length;++v){let _=d[m];g.push(_.time),p.push(_.morphTarget===b?1:0)}i.push(new ui(".morphTargetInfluence["+b+"]",g,p))}c=f.length*a}else{let f=".bones["+t[u].name+"]";n(fi,f+".position",d,"pos",i),n(di,f+".quaternion",d,"rot",i),n(fi,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function v1(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ui;case"vector":case"vector2":case"vector3":case"vector4":return fi;case"color":return Vo;case"quaternion":return di;case"bool":case"boolean":return zi;case"string":return Hi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function _1(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=v1(s.type);if(s.times===void 0){let t=[],n=[];vp(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Li={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Eh=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},w1=new Eh,pi=class{constructor(e){this.manager=e!==void 0?e:w1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};pi.DEFAULT_MATERIAL_NAME="__DEFAULT";var ti={},Th=class extends Error{constructor(e,t){super(e),this.response=t}},la=class extends pi{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Li.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ti[e]!==void 0){ti[e].push({onLoad:t,onProgress:n,onError:i});return}ti[e]=[],ti[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=ti[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,b=0,g=new ReadableStream({start(p){v();function v(){u.read().then(({done:_,value:y})=>{if(_)p.close();else{b+=y.byteLength;let P=new ProgressEvent("progress",{lengthComputable:m,loaded:b,total:f});for(let E=0,R=h.length;E<R;E++){let k=h[E];k.onProgress&&k.onProgress(P)}p.enqueue(y),v()}},_=>{p.error(_)})}}});return new Response(g)}else throw new Th(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{Li.add(e,l);let h=ti[e];delete ti[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=ti[e];if(h===void 0)throw this.manager.itemError(e),l;delete ti[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Ah=class extends pi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Li.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=na("img");function c(){h(),Li.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Wo=class extends pi{constructor(e){super(e)}load(e,t,n,i){let r=new Nt,a=new Ah(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},gr=class extends ht{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ie(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},br=class extends gr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},vl=new Se,Yf=new T,Kf=new T,ha=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sa,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new Xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Yf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yf),Kf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Kf),t.updateMatrixWorld(),vl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(vl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Rh=class extends ha{constructor(){super(new St(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=ar*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},qo=class extends gr{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.target=new ht,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Rh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Zf=new Se,Xr=new T,_l=new T,Ch=class extends ha{constructor(){super(new St(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pe(4,2),this._viewportCount=6,this._viewports=[new Xe(2,1,1,1),new Xe(0,1,1,1),new Xe(3,1,1,1),new Xe(1,1,1,1),new Xe(3,0,1,1),new Xe(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Xr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Xr),_l.copy(n.position),_l.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(_l),n.updateMatrixWorld(),i.makeTranslation(-Xr.x,-Xr.y,-Xr.z),Zf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zf)}},Xo=class extends gr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ch}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ph=class extends ha{constructor(){super(new lr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gn=class extends gr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.target=new ht,this.shadow=new Ph}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Vi=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var jo=class extends pi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Li.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Li.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Li.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Li.add(e,c),r.manager.itemStart(e)}};var Gh="\\[\\]\\.:\\/",M1=new RegExp("["+Gh+"]","g"),Wh="[^"+Gh+"]",S1="[^"+Gh.replace("\\.","")+"]",E1=/((?:WC+[\/:])*)/.source.replace("WC",Wh),T1=/(WCOD+)?/.source.replace("WCOD",S1),A1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wh),R1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wh),C1=new RegExp("^"+E1+T1+A1+R1+"$"),P1=["material","materials","bones","map"],kh=class{constructor(e,t,n){let i=n||lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},lt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(M1,"")}static parseTrackName(e){let t=C1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);P1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};lt.Composite=kh;lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};lt.prototype.GetterByBindingType=[lt.prototype._getValue_direct,lt.prototype._getValue_array,lt.prototype._getValue_arrayElement,lt.prototype._getValue_toArray];lt.prototype.SetterByBindingTypeAndVersioning=[[lt.prototype._setValue_direct,lt.prototype._setValue_direct_setNeedsUpdate,lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_array,lt.prototype._setValue_array_setNeedsUpdate,lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_arrayElement,lt.prototype._setValue_arrayElement_setNeedsUpdate,lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_fromArray,lt.prototype._setValue_fromArray_setNeedsUpdate,lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var GM=new Float32Array(1);var ua=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Bt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Yo=class extends oi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var _p={type:"change"},Xh={type:"start"},Mp={type:"end"},ec=new Ui,wp=new In,k1=Math.cos(70*Gi.DEG2RAD),kt=new T,cn=2*Math.PI,st={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},qh=1e-6,tc=class extends Yo{constructor(e,t=null){super(e,t),this.state=st.NONE,this.enabled=!0,this.target=new T,this.cursor=new T,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ds.ROTATE,MIDDLE:ds.DOLLY,RIGHT:ds.PAN},this.touches={ONE:fs.ROTATE,TWO:fs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new T,this._lastQuaternion=new Ke,this._lastTargetPosition=new T,this._quat=new Ke().setFromUnitVectors(e.up,new T(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ua,this._sphericalDelta=new ua,this._scale=1,this._panOffset=new T,this._rotateStart=new pe,this._rotateEnd=new pe,this._rotateDelta=new pe,this._panStart=new pe,this._panEnd=new pe,this._panDelta=new pe,this._dollyStart=new pe,this._dollyEnd=new pe,this._dollyDelta=new pe,this._dollyDirection=new T,this._mouse=new pe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=L1.bind(this),this._onPointerDown=I1.bind(this),this._onPointerUp=D1.bind(this),this._onContextMenu=H1.bind(this),this._onMouseWheel=U1.bind(this),this._onKeyDown=O1.bind(this),this._onTouchStart=B1.bind(this),this._onTouchMove=z1.bind(this),this._onMouseDown=N1.bind(this),this._onMouseMove=F1.bind(this),this._interceptControlDown=V1.bind(this),this._interceptControlUp=G1.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(_p),this.update(),this.state=st.NONE}update(e=null){let t=this.object.position;kt.copy(t).sub(this.target),kt.applyQuaternion(this._quat),this._spherical.setFromVector3(kt),this.autoRotate&&this.state===st.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=cn:n>Math.PI&&(n-=cn),i<-Math.PI?i+=cn:i>Math.PI&&(i-=cn),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(kt.setFromSpherical(this._spherical),kt.applyQuaternion(this._quatInverse),t.copy(this.target).add(kt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=kt.length();a=this._clampDistance(o*this._scale);let c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let o=new T(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new T(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=kt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(ec.origin.copy(this.object.position),ec.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ec.direction))<k1?this.object.lookAt(this.target):(wp.setFromNormalAndCoplanarPoint(this.object.up,this.target),ec.intersectPlane(wp,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>qh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>qh||this._lastTargetPosition.distanceToSquared(this.target)>qh?(this.dispatchEvent(_p),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?cn/60*this.autoRotateSpeed*e:cn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){kt.setFromMatrixColumn(t,0),kt.multiplyScalar(-e),this._panOffset.add(kt)}_panUp(e,t){this.screenSpacePanning===!0?kt.setFromMatrixColumn(t,1):(kt.setFromMatrixColumn(t,0),kt.crossVectors(this.object.up,kt)),kt.multiplyScalar(e),this._panOffset.add(kt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;kt.copy(i).sub(this.target);let r=kt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=i/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(cn*this._rotateDelta.x/t.clientHeight),this._rotateUp(cn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(cn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-cn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(cn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-cn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(cn*this._rotateDelta.x/t.clientHeight),this._rotateUp(cn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new pe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function I1(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function L1(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function D1(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Mp),this.state=st.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function N1(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ds.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=st.DOLLY;break;case ds.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=st.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=st.ROTATE}break;case ds.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=st.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=st.PAN}break;default:this.state=st.NONE}this.state!==st.NONE&&this.dispatchEvent(Xh)}function F1(s){switch(this.state){case st.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case st.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case st.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function U1(s){this.enabled===!1||this.enableZoom===!1||this.state!==st.NONE||(s.preventDefault(),this.dispatchEvent(Xh),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Mp))}function O1(s){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(s)}function B1(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case fs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=st.TOUCH_ROTATE;break;case fs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=st.TOUCH_PAN;break;default:this.state=st.NONE}break;case 2:switch(this.touches.TWO){case fs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=st.TOUCH_DOLLY_PAN;break;case fs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=st.TOUCH_DOLLY_ROTATE;break;default:this.state=st.NONE}break;default:this.state=st.NONE}this.state!==st.NONE&&this.dispatchEvent(Xh)}function z1(s){switch(this._trackPointer(s),this.state){case st.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case st.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case st.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case st.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=st.NONE}}function H1(s){this.enabled!==!1&&s.preventDefault()}function V1(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function G1(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ut(s,e={},...t){let[n,...i]=s.split("."),r=document.createElement(n||"div");i.length&&(r.className=i.join(" "));for(let[a,o]of Object.entries(e))if(!(o==null||o===!1))if(a==="html")r.innerHTML=o;else if(a==="dataset")Object.assign(r.dataset,o);else if(a==="style")for(let[c,l]of Object.entries(o))r.style.setProperty(c,l);else a.startsWith("on")?r.addEventListener(a.slice(2),o):r.setAttribute(a,o===!0?"":o);return r.append(...t.flat(1/0).filter(a=>a!=null&&a!==!1)),r}var _e=(s,e=0,t=1)=>s<e?e:s>t?t:s,It=(s,e,t)=>s+(e-s)*t;var wt=(s,e,t,n)=>s+(e-s)*(1-Math.exp(-t*n)),jh=Math.PI*2;function W1(s){let e=s>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var ZM=W1(1234);var ln=(s,e)=>{let t=(e-s)%jh;return t>Math.PI&&(t-=jh),t<-Math.PI&&(t+=jh),t};var Sp={stop:{from:4,part:.8,time:.5,in:.07,out:.26,brace:.9},pivot:{from:1.9,time:.16,brace:.8},hit:{time:.28,peak:.07,trunk:.5,head:.45,arm:.7,twist:.45,step:.75,behind:3.2},air:{in:14,out:18},rest:{after:3,near:18,in:2.2,out:9,chest:.09,head:.08}};var Yh={blink:"any",jump:0,ward:"any",light:.1,heavy:.06,spell:.05},nc={blink:"any",jump:0,ward:"any",light:.18,heavy:.18,spell:.1},Kh={...Yh,jump:"any"},Fn={windup:.1,active:.08,recovery:.22,damage:10,guard:3,tall:2.6,strength:"light",cancels:Yh},Wi={windup:.22,active:.12,recovery:.4,tall:3.2,strength:"heavy",cancels:nc},fa={windup:.09,active:.08,recovery:.2,damage:9,guard:2,tall:2.4,low:1.1,push:.5,lift:1.6,hold:.5,hang:.42,strength:"light",cancels:Yh},gi={active:.12,guard:0,lunge:1.4,tall:2.5,strength:"heavy",tell:"white",throwsOwn:!0,cancels:{}},yt={active:.05,does:"spell",cancels:{blink:"any",ward:"any",light:.05,heavy:.05,spell:.05,jump:.05}};var Ep={chilled:.45,parriedFor:.7,repeat:.35,againstWard:2.5,launchFrom:9,launch:10.8,juggles:16,juggleLift:3,airDamage:.6,downFor:.6,holdMax:2.5},Tp={name:"Guard of the Paid",health:420,guard:60,guardedDamage:.45,magic:{guarded:.5,open:.8,guard:.4},parried:35,bumped:6,stunFor:3,afterStun:.4,radius:.7,height:2.3,walk:2.6,run:5,runFrom:6.5,chaseFor:2,keep:4.4,turn:5,aimLock:.15,firstRest:.8,rest:[1,2.2],strafe:1.2,changeAt:0,pattern:[{use:"captainSlash1",near:0,far:4.4,weight:3,then:["captainSlash2"],thenChance:.6},{use:"captainCharge",near:2,far:11,weight:1}]},Ap={name:"Captain Ivo Karr",health:2e3,guard:100,guardedDamage:.25,magic:{guarded:.3,open:.5,guard:.25},parried:40,bumped:5,stunFor:3,afterStun:.35,radius:.7,height:2.3,walk:2.6,run:5,runFrom:7.5,chaseFor:2,keep:4.6,turn:5,aimLock:.15,firstRest:1.2,rest:[.7,1.5],strafe:1.2,rallyCount:5,changeAt:.5,changeMove:"captainChange",pattern:[{use:"captainSlash1",near:0,far:4.4,weight:3,then:["captainSlash2"],thenChance:.75},{use:"captainCharge",near:2,far:11,weight:1.5},{use:"captainSlam",near:0,far:10,weight:1.2},{use:"captainRally",near:0,far:16,weight:1.2,every:20,soldiers:5}],second:{guard:80,guardedDamage:.35,walk:3.6,run:6.4,turn:6.5,rest:[.45,1.05],strafe:1.8,pattern:[{use:"captainString1",near:0,far:4.6,weight:3,then:["captainString2","captainString3"],thenChance:1},{use:"captainRush",near:1.5,far:8.5,weight:1.5},{use:"captainSlam",near:0,far:10,weight:1.1},{use:"captainRally",near:0,far:16,weight:1,every:24,soldiers:5}]}},Rp={captainSlash1:{...gi,windup:.62,recovery:.3,clip:"sweepRight",shape:{type:"arc",reach:3.5,angle:2.2},damage:22,push:7,lift:2},captainSlash2:{...gi,windup:.5,recovery:.85,clip:"sweepLeft",shape:{type:"arc",reach:3.7,angle:2.4},damage:26,push:9,lift:3},captainCharge:{...gi,windup:.75,active:.6,recovery:1.05,clip:"charge",shape:{type:"circle",radius:1.1,ahead:.7},tall:1.6,damage:26,push:14,lift:5,lunge:0,dash:9,tell:"red"},captainSlam:{...gi,windup:1.1,recovery:1.1,clip:"leap",shape:{type:"circle",radius:3.8,ahead:1.4},tall:1.1,damage:32,push:12,lift:7,lunge:0,leap:9,crouch:.5,lead:.35,strength:"big",tell:"mark"},captainRally:{windup:.7,active:.1,recovery:.6,clip:"shout",does:"rally",cancels:{}},captainChange:{windup:.8,active:.1,recovery:.5,clip:"shout",does:"change",cancels:{}},captainString1:{...gi,windup:.52,recovery:.16,clip:"sweepRight",shape:{type:"arc",reach:3.5,angle:2.2},damage:18,push:5,lift:2},captainString2:{...gi,windup:.46,recovery:.16,clip:"sweepLeft",shape:{type:"arc",reach:3.5,angle:2.4},damage:18,push:5,lift:2},captainString3:{...gi,windup:.95,recovery:1.05,clip:"chop",shape:{type:"arc",reach:3.9,angle:1.5},damage:30,push:11,lift:4,lunge:1.8},captainRush:{...gi,windup:.62,active:.36,recovery:.85,clip:"stab",shape:{type:"line",length:2.6,width:1.2},tall:1.6,damage:26,push:12,lift:4,lunge:0,dash:6.5,tell:"red"}};var Cp={spellKick:{chain:.3,pass:.12,fall:.7,shatter:.12,burst:.9,land:1,rise:.8,bolt:.09,end:1.4,small:.12,middle:.4,large:.8},glintLead:.4,slowSat:.5,againPause:.012,pause:{light:.045,heavy:.085,big:.12,parry:.11,perfect:.06,guardBreak:.16,hurt:.06},kick:{light:.08,heavy:.22,big:.4,parry:.3,guardBreak:.6,hurt:.35},vibrate:{parry:30,guardBreak:[40,40,90],hurt:60},flash:.12,soldierPause:{light:.025,heavy:.05,big:.075},pauseEase:{over:2.5,full:.04,none:.16,least:.2},pauseEach:.004,pauseMore:.03,soldierKick:.45,push:.55,zoom:.07,seen:{light:.03,behind:.4,reach:14,tall:4,after:1.2},pitch:.12},Pp={distance:7.2,height:2.2,side:.95,fov:58,pitch:-.27,minPitch:-1.1,maxPitch:.35,follow:12,mouse:.0021,touch:.0056,phone:{closer:.9,aim:.3,aimUpright:1.5,turn:1.15,strikes:1.8,wait:1.2},crowd:{within:9,from:8,full:20,back:.25,high:.05},lockTurn:5,lockSide:.26,lockNear:.36,lockLift:.2,lockLoose:.1,lockRange:26,lockBack:.32,lockFar:12.5,lockLean:.22,large:{from:1.1,room:1,tall:3,lift:.5},fade:.9,finishZoom:.3,punch:1,sceneIn:5,sceneOut:3.2,shake:1},kp={dead:.17,rim:.92,trigger:.35,turn:3.5,tilt:2.1,steady:{speed:.7,reach:14,angle:.12},curve:1.7,follow:.6,rumble:{light:[45,0,.35],heavy:[90,.5,.4],block:[70,.25,.5],parry:[130,.7,1],hurt:[160,.8,.4],guardBreak:[280,1,.8]}},Ip={bars:1,numbers:1,barsWithin:16,size:25,stay:.85,addFor:.5,most:9};var Lp={name:"The Reaching One",hand:420,head:160,health:1e3,guard:420,magic:.6,parried:130,parriedStay:3.6,bumped:8,scorched:4,firstRest:2.6,rest:[1.1,1.9],restHurt:[.7,1.3],brokenFor:1.8,collapse:1.5,stunFor:10,mended:.45,sweepChance:.5,lead:.3,aimLock:.35,round:.5,reach:25,handRadius:1.9,headRadius:2.3,radius:1.9,height:2.4,dead:8,battle:{soldiers:25,soldiersFor:35,guardsLeast:6,breath:2.5,helpRest:[6,9],handLeast:.4},tell:{white:[.3,.34,.42],red:[.62,.06,.02],mark:[.62,.13,.02],eyes:2.2},end:{burst:.55,flare:1.2,crack:.85,castle:[.8,2.3],eyes:2.3,sink:2.5,sky:3.7,piece:{out:6,up:6,fall:10,spin:1.6,size:4}},climb:{catchWithin:1.7,ownView:1.2,side:.75,hand:{side:8,y:4.5,far:-1},headFrom:2.4,headRadius:2,head:150,finish:80,first:.7,gap:1.5,gapHeld:2.4,aimLock:.3,jumpOver:.8,ownArm:40,fall:{time:1.1,high:3},rest:2},leap:{time:1.25,deep:10,high:5},page:{figures:{fill:.3,edge:[.75,1.15,2.7]},arena:{radius:15,soldiers:30,spawnRadius:14.4,mageStart:[0,6],eliteStart:[0,-1]},camera:{pitch:-.05,distance:8.4,maxPitch:.6,lockRange:44,lockFar:11,lockSide:.12},director:{duelDistance:5},mage:{assistAngle:2.1,assistReach:3}},look:{lowest:.45,slam:{back:1.2,lift:.1,fov:0},sweep:{back:2.2,lift:.04,fov:3},fall:{back:.5,lift:.24,fov:-8},climb:{back:2,lift:-.12,fov:6},atHead:{back:.5,lift:-.08,fov:4,turn:.85}}},Dp={name:"The Stone Bull",health:900,guard:120,guardedDamage:.4,magic:{guarded:.4,open:.6,guard:.4},parried:45,bumped:7,slipped:45,slipFor:1.7,crushed:{damage:90,guard:70},crushedFor:1.4,stunFor:4.5,afterStun:.5,radius:1.7,height:4.8,walk:2.6,run:4.6,runFrom:9,chaseFor:2.5,keep:6,turn:3,aimLock:.3,firstRest:.6,rest:[.9,1.8],strafe:.9,changeAt:0,pattern:[{use:"bullRush",near:4.5,far:18,weight:3},{use:"bullHorns",near:0,far:5.2,weight:3},{use:"bullStamp",near:0,far:6,weight:1.6}]},Np={giantSlam:{windup:1.55,active:.1,recovery:.8,stay:3.2,clip:"giantSlam",shape:{type:"circle",radius:3.4,ahead:0},tall:1.6,damage:30,guard:0,push:14,lift:10,strength:"big",tell:"mark",throwsOwn:!0,cancels:{}},giantSweep:{windup:2.1,active:.7,recovery:.9,swing:.42,clip:"giantSweep",shape:{type:"line",length:7,width:2.6},tall:1.3,damage:26,guard:0,push:16,lift:9,strength:"big",tell:"white",through:!0,throwsOwn:!0,cancels:{}},giantShake:{windup:.95,active:.1,recovery:0,clip:"giantShake",shape:{type:"circle",radius:2,ahead:0},damage:14,guard:0,push:0,lift:0,strength:"heavy",tell:"white",cancels:{}},giantSwat:{windup:1.05,active:.1,recovery:0,clip:"giantSwat",shape:{type:"circle",radius:2.6,ahead:0},damage:20,guard:0,push:0,lift:0,strength:"heavy",tell:"red",cancels:{}},guardLand:{shape:{type:"circle",radius:1.8,ahead:0},tall:1.2,damage:8,guard:0,push:9,lift:6,strength:"heavy",throwsOwn:!0,cancels:{}},bullLand:{shape:{type:"circle",radius:3.6,ahead:0},tall:1.4,damage:18,guard:0,push:13,lift:10,strength:"big",throwsOwn:!0,cancels:{}},bullRush:{windup:1.15,active:1.4,recovery:1.1,clip:"bullRush",shape:{type:"circle",radius:1.7,ahead:1.7},tall:2,damage:28,guard:0,push:17,lift:10,dash:25,strength:"big",tell:"red",throwsOwn:!0,cancels:{}},bullHorns:{windup:.85,active:.14,recovery:.95,clip:"bullHorns",shape:{type:"arc",reach:4.6,angle:2},tall:2.6,damage:22,guard:0,push:13,lift:9,lunge:1.4,strength:"big",tell:"white",throwsOwn:!0,cancels:{}},bullStamp:{windup:1.25,active:.1,recovery:1.2,clip:"bullStamp",shape:{type:"circle",radius:5.2,ahead:1},tall:.9,damage:26,guard:0,push:13,lift:10,strength:"big",tell:"mark",throwsOwn:!0,cancels:{}},giantEnd:{shape:{type:"circle",radius:40,ahead:0},damage:999,guard:0,push:17,lift:12,strength:"light",through:!0,pause:0}};var Fp={health:100,radius:.45,height:1.85,walk:4.4,run:7.2,accel:16,turn:16,strafe:4.6,strafeWithin:7,holdFor:.22,launchFor:.14,remember:.28,rememberMost:1,comboReset:.7,lights:["light1","light2","light3","light4","light5","light6"],endings:["stinger","uplift","wideArc","nova","drill","quake"],pause:{after:2,from:.16,to:3},chains:{spell:{time:.45,light:"surge",heavy:"tempest",heavyUpTo:1},blink:{time:.12,light:"dashCut"}},launcher:"uplift",airLights:["air1","air2","air3","air4"],airHeavy:"dive",airStrikes:8,airChase:2.2,jump:{speed:11.5,count:2,again:10.5,control:5,kick:1.9,follow:10.8},mend:{cost:40,amount:35,wait:3},assistAngle:1.25,edge:.13,assistTurn:2.5,spellReach:16,assistReach:1.6,assistHigh:{ground:3.2,air:5},assistGap:.6,blink:{distance:5,time:.24,count:3,recharge:.8,perfect:.17,air:1,front:.45,keep:1,slowTo:.2,slowFor:1.1},ward:{parry:.18,least:.24,again:.4,angle:2.4,parryAngle:6.3,walk:2.2},riposte:{time:.85,move:"riposte"},counter:{time:1,move:"counter"},storm:{max:100,start:50,perHit:2,perHeavy:4,parry:18,perfect:12,guardBreak:30},finish:{reach:3.6,angle:1.3,move:"finisher",slowTo:.3,slowFor:.35,heal:20},staggerFor:.28,safeAfterHit:.45},Up={light1:{...Fn,clip:"slash1",shape:{type:"arc",reach:3.1,angle:2.3},push:7,lift:3.4,lunge:.7},light2:{...Fn,clip:"slash2",shape:{type:"arc",reach:3.1,angle:2.3},push:7,lift:3.4,lunge:.7},light3:{...Fn,clip:"slash3",shape:{type:"arc",reach:3.4,angle:2.7},push:8,lift:3.4,lunge:.9},light4:{...Fn,active:.5,again:.1,clip:"flurry",shape:{type:"arc",reach:3.6,angle:1.9},damage:5,guard:1.5,push:1.2,lift:2.6,hold:.12,lunge:.8,cancels:Kh},light5:{...Fn,clip:"slash4",shape:{type:"arc",reach:3.7,angle:3.6},damage:14,guard:5,push:7,lift:4.5,lunge:.9},light6:{...Fn,windup:.16,recovery:.36,clip:"cleave",shape:{type:"arc",reach:4.4,angle:2.6},damage:26,guard:12,push:17,lift:7,lunge:1.3,strength:"big"},stinger:{...Wi,windup:.14,active:.2,dash:6.5,clip:"stinger",shape:{type:"line",length:2.8,width:1.7},damage:26,guard:16,push:15,lift:4,cancels:{...nc,jump:"any"}},uplift:{...Wi,windup:.16,recovery:.3,clip:"launcher",shape:{type:"arc",reach:3.8,angle:2.6},damage:18,guard:12,push:.6,lift:11.5,launch:!0,lunge:.8},wideArc:{...Wi,clip:"wideArc",shape:{type:"arc",reach:4.8,angle:4.4},damage:28,guard:14,push:16,lift:6,lunge:.6},nova:{...Wi,clip:"nova",shape:{type:"circle",radius:5.2,ahead:0},damage:34,guard:16,push:13,lift:8,strength:"big"},drill:{...Wi,active:.42,dash:7.5,again:.084,clip:"stinger",shape:{type:"line",length:2.8,width:1.9},damage:9,guard:4,push:7,lift:4,cancels:{...nc,jump:"any"}},quake:{...Wi,windup:.3,clip:"cleave",shape:{type:"circle",radius:6.8,ahead:1.2},damage:44,guard:24,push:15,lift:10,strength:"big"},surge:{...Fn,windup:.13,active:.1,recovery:.24,clip:"stinger",shape:{type:"line",length:3.6,width:1.8},damage:16,guard:7,push:9,lift:4,lunge:1.2,flies:4.2,strength:"heavy"},tempest:{...Wi,windup:.2,clip:"slash4",shape:{type:"circle",radius:4.8,ahead:.4},damage:26,guard:14,push:2.5,lift:10.5,strength:"big"},dashCut:{...Fn,windup:.11,clip:"slash3",shape:{type:"arc",reach:3.5,angle:3.8},damage:12,guard:4,push:8,lift:3.8,lunge:1.2,flies:2.6},riposte:{...Fn,windup:.15,recovery:.28,clip:"stinger",shape:{type:"line",length:4.2,width:1.8},damage:30,guard:18,push:14,lift:5,lunge:1.4,flies:3.4,strength:"big"},counter:{...Fn,windup:.17,recovery:.28,clip:"wideArc",shape:{type:"arc",reach:4,angle:3.6},damage:28,guard:15,push:12,lift:7.5,lunge:1.6,flies:5.5,strength:"big"},air1:{...fa,clip:"airSlash1",shape:{type:"arc",reach:3.1,angle:2.6}},air2:{...fa,clip:"airSlash2",shape:{type:"arc",reach:3.1,angle:2.6}},air3:{...fa,clip:"airSlash1",shape:{type:"arc",reach:3.3,angle:2.8},damage:11},air4:{...fa,active:.3,again:.1,recovery:.26,clip:"airSpin",shape:{type:"circle",radius:3.2,ahead:0},damage:7,hang:.55,cancels:Kh},dive:{windup:.14,active:1.2,recovery:.32,dive:25,hang:.14,clip:"airSlam",shape:{type:"circle",radius:1.3,ahead:.7},damage:16,guard:6,tall:2.2,low:1.4,push:1,lift:-20,strength:"heavy",blast:{type:"circle",radius:4.4,ahead:.5},blastDamage:26,blastGuard:14,blastPush:11,blastLift:8,cancels:{blink:"any",jump:.06,ward:0,light:.16,heavy:.16,spell:.1}},mend:{windup:.7,active:.05,recovery:.2,clip:"mend",does:"heal",stroll:1.6,cancels:{blink:"any",jump:"early",ward:"any",light:.05,heavy:.05,spell:.05}},finisher:{windup:.52,crouch:.1,active:.1,recovery:.34,clip:"finish",damage:130,guard:0,push:9,lift:7,lunge:.6,strength:"big",blast:{type:"circle",radius:4.6,ahead:0},cancels:{blink:"any",ward:0,light:.18,heavy:.18,spell:.1}}},Op={ranks:[0,60,140,240,360,500,660],max:780,light:7,heavy:16,big:24,most:45,soldier:.4,air:1.5,stale:.35,memory:6,parry:45,dodge:40,launch:25,finish:90,hurt:.45,keep:1.6,fall:32,leak:[0,4,10,18,30,46,72],storm:.12};var Bp={light:{need:100,win:100,again:40,lose:60,rank:[0,0,5,10,20,30,40]},skills:{skin:{health:40,stays:1.5},fault:{times:1.4,damage:1.75},quakes:{delay:.45},wildfire:{chance:1,jump:2.8,jumps:7},heat:{times:2},comets:{delay:.45},breaker:{guard:1.6,radius:6,damage:45,push:13,lift:10},reach:{times:1.3},edge:{damage:22,guard:3,width:2.4,reach:12,speed:30},swift:{times:.65},thunder:{damage:26,guard:8,width:2.6,push:5,lift:8},shadow:{time:5},harvest:{seconds:.35},sky:{max:.65,start:.5},storms:{delay:.45,wait:.6},flood:{times:1.4,stays:1.5},spring:{each:1,elite:4},winter:{delay:.45},eye:{times:1.6},force:{radius:6,damage:30,push:15,lift:8,guard:2},second:{health:40,safe:1.5,radius:9,damage:60,push:18,lift:12,guard:30},volcano:{times:1.5,stays:1.8},rhythm:{each:1},charged:{every:4,targets:4,reach:6,damage:22,guard:4,push:4,lift:4,delay:.05},conductor:{jump:1.6,damage:2,elite:1.25},frozen:{radius:5,time:3}},fights:[{foes:["guard"],health:800,guard:80,soldiers:45,harm:.8,shields:0,archers:0,veterans:.1},{foes:["captain"],health:1300,guard:90,soldiers:60,harm:.9,shields:.34,archers:0,veterans:.1},{foes:["captain"],health:1700,guard:100,soldiers:60,harm:1,shields:.08,archers:.2,veterans:.2},{foes:["guard","guard"],health:1600,guard:90,soldiers:60,harm:1,shields:.12,archers:.08,veterans:.2},{foes:["captain"],health:2700,guard:110,soldiers:100,harm:1.1,shields:.12,archers:.08,veterans:.65},{foes:["captain"],health:3e3,guard:120,soldiers:60,harm:1.2,shields:.12,archers:.1,veterans:.3,rest:.6,changeAt:.85},{foes:["captain","guard"],health:3300,guard:120,soldiers:80,harm:1.2,shields:.25,archers:.12,veterans:.3},{foes:["captain","captain"],health:3500,guard:130,soldiers:120,harm:1.3,shields:.18,archers:.12,veterans:.4}],further:{round:4,health:1.18,harm:1.08},turn:.25};var zp={health:20,veterans:.2,veteranHealth:60,downFor:.85,flyFrom:4,radius:.36,walk:1.7,run:4.3,turn:7,ring:[2.9,7.5],duelRing:[6,9],strays:.12,strayRing:[3.4,5.6],spread:2.2,court:{ring:[10,13.5],room:6.5,attackers:1,calm:9},eliteRoom:2.6,calledRing:[2.6,3.6],calledFor:7,unseen:4,tauntEvery:[1.2,3],attackFrom:1.75,aimLock:.15,giveUp:4,gravity:17,bumpSpeed:3,lieFor:5,reinforceEvery:.5},Hp={share:.11,health:40,cover:12,angle:2.5,breakLift:6,slide:.32,braceFor:.3,openFor:1.3,ring:3.3,duelRing:6.2,walk:1.5,turn:4,wall:3,gap:.95},Vp={share:.08,health:15,ring:[9,12.5],fleeFrom:5.5,run:3.7,from:4.5,to:17,aimLock:.32,lead:.12,width:.12,dodgeFrom:2.4,attackers:1,gap:[1.5,3],duelGap:[3.2,5.5],firstWait:4},Gp={attackers:3,duelAttackers:2,rallyAttackers:3,gap:[.35,.95],rallyGap:[.2,.5],firstWait:1.5,duelDistance:11,behind:{back:7,half:.74,warn:.5,stays:1.2}},Wp={soldierSlash:{windup:.6,active:.12,recovery:.7,clip:"soldier",tall:1.5,shape:{type:"line",length:2.1,width:.7},damage:12,guard:0,push:3,lift:0,strength:"light",tell:"white",cancels:{}},shieldBash:{windup:.8,active:.16,recovery:1.05,clip:"soldier",tall:1.5,shape:{type:"line",length:1.9,width:1.1},dash:3.5,damage:14,guard:0,push:11,lift:0,strength:"heavy",tell:"white",cancels:{}},arrow:{windup:1.15,active:.12,recovery:.9,clip:"soldier",speed:23,range:34,damage:12,guard:0,push:4,lift:0,strength:"light",tell:"white",cancels:{}},arrowBack:{speed:34,range:60,damage:60,guard:0,push:9,lift:5,strength:"heavy"}},qp={pace:1.1,turn:.35,often:.3,near:18,apart:6};var Xp={chain:{...yt,windup:.08,recovery:.26,clip:"castBolt",look:"storm",cost:0,cooldown:3.5,reach:14,jump:6,targets:10,damage:34,guard:8,push:6,lift:7,strength:"heavy",hang:.3},step:{...yt,windup:.09,recovery:.1,clip:"castBolt",look:"step",cost:0,cooldown:7,damage:30,guard:9,push:1.5,lift:8.5,strength:"heavy",pause:.012,reach:10,aim:1.5,marks:7,onElite:3,hop:.06,splash:1.7,above:3.1,worldK:.12,fallAfter:.14,hangAfter:.55,bolt:{look:"step",shape:{type:"circle",radius:4.2,ahead:0},damage:40,guard:14,push:1,lift:11.5,strength:"big"}},frost:{...yt,windup:.16,recovery:.3,clip:"castWave",look:"ice",cost:0,cooldown:5,damage:24,guard:26,push:3,lift:0,strength:"heavy",hang:.35,area:{type:"arc",reach:11,angle:2},airArea:{type:"circle",radius:6,ahead:0},spread:.28,freezeFor:4,breaks:{reach:8,each:.035},chillFor:5,shards:{look:"ice",shape:{type:"circle",radius:2.5,ahead:0},delay:.06,damage:20,guard:1.5,push:6,lift:4,strength:"light",pause:0}},well:{...yt,windup:.2,recovery:.3,clip:"castPull",look:"void",cost:0,cooldown:11,damage:62,guard:22,push:13,lift:11,strength:"big",hang:.5,area:{type:"circle",radius:6.4,ahead:0},reach:12,radius:7.5,time:1.5,shares:4,pull:9,swirl:3.5,eliteForce:26,height:2.6,raise:{look:"void",damage:10,guard:2,push:0,lift:8,strength:"light",pause:0}},meteor:{...yt,windup:.28,active:.12,recovery:.36,clip:"castSky",look:"fire",cost:0,cooldown:12,damage:130,guard:36,push:15,lift:13,strength:"big",hang:.45,area:{type:"circle",radius:5.6,ahead:0},reach:14,fall:.7,holds:1.15,draws:1.5,airFall:.45,lead:.5,wellRadius:1.35,wellDamage:1.5},twin:{...yt,windup:.1,recovery:.16,clip:"castWave",look:"twin",cost:0,cooldown:15,hang:.3,time:9,delay:.13,copies:["chain","fireball","frost","meteor","tide","teeth"],castDelay:.3,castShare:.5,share:.35,behind:1.5,reach:6.5},blades:{...yt,windup:.1,recovery:.12,clip:"castPull",look:"steel",cost:0,cooldown:12,damage:9,guard:2.5,push:2.5,lift:2.5,strength:"light",hang:.3,pause:0,count:6,time:9,orbit:3.6,width:1.2,turn:5.2,every:.45,throwEvery:.05,throwReach:15,throwAim:1.4,thrown:{look:"steel",damage:32,guard:12,push:9,lift:6,strength:"heavy",pause:0,width:1.1}},brand:{...yt,windup:.12,recovery:.2,clip:"castBolt",look:"brand",cost:0,cooldown:14,hang:.3,reach:13,radius:4.4,time:8,share:.4,broken:1.4,guard:20,burst:{look:"brand",shape:{type:"circle",radius:2.7,ahead:0},delay:.12,damage:30,guard:5,push:9,lift:7,strength:"heavy",pause:.01}},mirror:{...yt,windup:.03,active:.05,recovery:.95,clip:"castPull",look:"mirror",cost:0,cooldown:9,hang:.95,cancels:{blink:"any",jump:.05,ward:.3,light:.3,heavy:.3,spell:.3},time:.95,more:1,back:.3,safeFor:.6,blast:{look:"mirror",shape:{type:"circle",radius:5.4,ahead:0},damage:90,guard:10,push:14,lift:9,strength:"big"}},siphon:{...yt,windup:.14,recovery:.2,clip:"castPull",look:"life",cost:0,cooldown:14,damage:24,guard:4,push:.5,lift:0,strength:"light",hang:.5,pause:0,reach:7.5,targets:8,time:.9,perSoldier:3,perElite:9},spire:{...yt,windup:.16,recovery:.2,clip:"castSky",look:"storm",cost:0,cooldown:14,damage:18,guard:4,push:4,lift:3,strength:"light",hang:.3,pause:0,ahead:2.6,time:13,every:.42,reach:9,area:{type:"circle",radius:1.2,ahead:0},near:10,rest:.6,answer:{look:"storm",shape:{type:"circle",radius:5.6,ahead:0},damage:26,guard:8,push:8,lift:8,strength:"heavy",pause:.01}},tide:{...yt,windup:.16,recovery:.24,clip:"castWave",look:"water",cost:0,cooldown:6,damage:10,guard:8,push:13,lift:0,strength:"light",hang:.35,pause:0,reach:10.5,width:7.5,thick:1.6,speed:17,holds:3.5,crash:{look:"water",shape:{type:"circle",radius:4.2,ahead:0},damage:4,guard:4,push:1,lift:0,strength:"heavy",pause:0}},rain:{...yt,windup:.18,recovery:.2,clip:"castSky",look:"water",cost:0,cooldown:15,hang:.3,time:10,every:.5,radius:8},teeth:{...yt,windup:.2,recovery:.3,clip:"castPull",look:"earth",cost:0,cooldown:7,damage:14,guard:20,push:1.5,lift:9,strength:"heavy",hang:.35,pause:.01,through:!0,reach:12,width:4.2,speed:30,stays:4,point:{look:"earth",through:!0,damage:30,guard:6,push:1,lift:3,strength:"heavy",pause:0,high:.9,speed:5,rest:.8}},bulwark:{...yt,windup:.08,recovery:.1,clip:"castPull",look:"earth",cost:0,cooldown:13,hang:.3,time:8,takes:40,blast:{look:"earth",shape:{type:"circle",radius:5,ahead:0},damage:16,guard:18,push:6,lift:7,strength:"heavy",through:!0}},fireball:{...yt,windup:.1,recovery:.2,clip:"castBolt",look:"fire",cost:0,cooldown:4.5,damage:16,guard:10,push:7,lift:5,strength:"heavy",hang:.3,area:{type:"circle",radius:3.4,ahead:0},reach:15,speed:30},fireblade:{...yt,windup:.1,recovery:.12,clip:"castWave",look:"fire",cost:0,cooldown:14,hang:.3,time:9},price:{...yt,windup:.08,recovery:.1,clip:"castPull",look:"price",cost:0,cooldown:13,hang:.3,health:14,wave:{look:"price",shape:{type:"circle",radius:3.6,ahead:0},damage:20,guard:6,push:9,lift:5,strength:"heavy"}},stormcall:{...yt,windup:.2,active:.1,recovery:.4,clip:"castStorm",look:"storm",cost:0,cooldown:1,damage:60,guard:24,push:13,lift:11,strength:"big",hang:.9,cancels:{...yt.cancels,blink:0,ward:.05},area:{type:"circle",radius:7.5,ahead:0},rise:.42,height:3.4,crash:.1,worldK:.1,time:6,first:.35,every:.11,eliteEvery:.5,reach:13,haste:4,bolt:{look:"storm",shape:{type:"circle",radius:2.3,ahead:0},damage:28,guard:3.5,push:6,lift:9,strength:"heavy",pause:0},finale:{look:"storm",shape:{type:"circle",radius:14,ahead:0},damage:190,guard:60,push:19,lift:15,strength:"big",safeFor:.6,slowTo:.3,slowFor:.5}},stormblade:{...yt,windup:.2,active:.1,recovery:.25,clip:"castStorm",look:"brand",cost:0,cooldown:1,damage:40,guard:20,push:12,lift:10,strength:"big",hang:.6,area:{type:"circle",radius:6,ahead:0},time:8,wave:{look:"brand",damage:20,guard:3,push:9,lift:6,strength:"heavy",pause:0,tall:2.6,low:1.6,width:2.4,reach:12,speed:30},strong:1.7,finale:{look:"brand",shape:{type:"arc",reach:13,angle:3.7},damage:150,guard:45,push:18,lift:12,strength:"big",slowTo:.3,slowFor:.4}},stillness:{...yt,windup:.2,active:.1,recovery:.15,clip:"castStorm",look:"mirror",cost:0,cooldown:1,hang:.5,time:5.5,worldK:.035,haste:2.5,repeat:.5,guard:30}},jp={storey:3,rest:3,wet:{time:[9,8],pace:.85},burning:{time:[4,5],every:.5,damage:4,guard:1.5,elite:{damage:3,guard:1},jump:1.8,chance:.5,jumps:3,last:{tint:"fire",through:!0,guard:0,push:1,lift:3,strength:"light",pause:0}},stone:{time:[8,6],pace:.4},blind:{time:[3,.6]},overload:{soldier:2.5,elite:1.2,jump:6.5,delay:.07,arc:{look:"storm",damage:18,guard:6,push:4,lift:6,strength:"heavy",pause:0}},deep:{time:7,shards:{look:"ice",shape:{type:"circle",radius:3.6,ahead:0},delay:.06,damage:45,guard:6,push:9,lift:6,strength:"heavy",pause:0},freeze:2,rest:12,crack:2.5,guard:15,openFor:.35},steam:{delay:.05,gap:.35,apart:2.6,blast:{look:"steam",shape:{type:"circle",radius:3.8,ahead:0},damage:24,guard:16,push:14,lift:6,strength:"heavy",pause:.01,through:!0}},magma:{delay:.12,gap:.35,apart:2,blast:{look:"magma",shape:{type:"circle",radius:3.4,ahead:0},damage:70,guard:18,push:8,lift:10,strength:"big",pause:.02,through:!0},pool:{radius:2.6,time:5,every:.5,damage:7,guard:1.5,elite:{damage:5,guard:1},most:8,apart:2.2}}},Yp={max:200,kill:1,light:.8,heavy:1.8,parry:8,perfect:6,guardBreak:14,finish:12},Kp={missWait:.4,comboWait:.7,safeAfter:.3};var Zp={name:"Drowse",stone:240,health:720,foot:170,speed:5.21,pace:.62,footRadius:2.8,footTall:4,footAhead:1.5,standsBelow:.45,firstRest:1.5,magic:.6,flash:.55,bumped:8,scorched:3,kneelFor:11,kneelMost:18,goDown:1.3,getUp:1.8,calmFor:.8,shelves:[{bone:"foot_r",at:[-3.6,2.3,-5.2],r:1.6},{bone:"foot_r",at:[.8,4.8,-4.9],r:1.5},{bone:"pelvis",at:[-2.9,7.4,-3.5],r:1.6},{bone:"spine_01",at:[.8,10.2,-2.6],r:1.6},{bone:"spine_02",at:[-4.3,13.2,-2.5],r:1.6},{bone:"spine_03",at:[1.6,16.5,-3.9],r:4.2,top:!0}],stones:{out:3,radius:.55,height:2.6},lean:{sign:.6,push:20},brush:{first:5,gap:7,gapParried:9,aimLock:.35,returns:1.3,high:7,palm:2.2,parried:70},onShelf:{back:2,lift:-.05,fov:6},onBack:{back:5,lift:-.3,fov:8},ownView:1.5,wakes:3.2,sits:2,shake:26,firstView:{back:15,lift:.3,fov:6,time:5},world:{run:7.2,from:42,leave:95,seen:230,ahead:24,camera:{pitch:-.05,distance:9,maxPitch:.75,lockRange:60,lockFar:14}},page:{arena:{radius:40,soldiers:24,spawnRadius:24,mageStart:[0,20],eliteStart:[0,0]},camera:{pitch:-.05,distance:9,maxPitch:.75,lockRange:60,lockFar:14},fill:.17,way:[[-24,0],[-17,-17],[0,-24],[17,-17],[24,0],[17,17],[0,24],[-17,17]]}},$p={titanStep:{windup:2,active:.1,recovery:0,clip:"titanStep",shape:{type:"circle",radius:3.1,ahead:0},tall:1.8,damage:26,guard:0,push:15,lift:9,strength:"big",tell:"mark",throwsOwn:!0,cancels:{}},titanBrush:{windup:1.5,active:.1,recovery:0,clip:"titanBrush",shape:{type:"circle",radius:2.6,ahead:0},tall:3,damage:16,guard:0,push:24,lift:0,strength:"heavy",tell:"white",cancels:{}}};var Jp={gravity:27,fastest:24,brake:9,float:.45,floatBelow:3},Qp={radius:22.5,soldiers:60,spawnRadius:27,mageStart:[0,12],eliteStart:[0,-2]},em={arena:[.6,.3],gate:[1,.4],giant:[2,.8],helper:.125,worlds:{fight:[.3,.1],saved:[1,.3]}};var bt={explore:qp,air:Jp,arena:Qp,mage:Fp,acts:Sp,moves:{...Up,...Wp,...Rp,...Np,...$p},elite:Ep,guard:Tp,bull:Dp,giant:Lp,drowse:Zp,captain:Ap,crowd:zp,shields:Hp,archers:Vp,director:Gp,style:Op,show:Ip,spells:Xp,elements:jp,charge:Yp,casting:Kp,camera:Pp,pad:kp,feel:Cp,journey:em,rise:Bp};function tm({mage:s,camera:e,elites:t,crowd:n}){let{reach:i,angle:r}=bt.pad.steady,a=!1,o=c=>{a||=Math.abs(ln(e.yaw,s.yawTo(c)))<r};for(let c of t)c.alive&&s.distanceTo(c)<i&&o(c);return n.eachNear(s.x,s.z,i,o),a}var ps={pad:!1};var nm=s=>`<kbd class="pad-key" data-key-name="${s}">${s}</kbd>`;var im=".sheet, .skills, #panel, [role=dialog], [data-pad-layer]",q1="button, a[href], select, summary, input[type=range], input[type=checkbox]",X1="[data-pad-back], .leave, #how-back, #close, #resume, .rift-back",sm=.38,j1=.11,Y1=260,K1=0,Z1=1,[$1,rm,J1,Q1,ew,tw,nw,iw]=[4,5,8,9,12,13,14,15],ic=s=>[s.x+s.width/2,s.y+s.height/2],am=s=>s.getClientRects().length>0&&getComputedStyle(s).visibility!=="hidden",om=s=>`${s.tagName}#${s.id}${JSON.stringify(s.dataset)}${s.dataset.slot?"":s.textContent}`,sc=class{constructor(e){this.ctx=e,this.layer=null,this.at=null,this.places=new Map,this.way="",this.wait=0,this.hints=document.body.appendChild(document.createElement("div")),this.hints.id="pad-hints",this.hints.hidden=!0}find(){let e=[...document.querySelectorAll(im)].filter(n=>!n.hidden&&am(n)&&!(n.id==="panel"&&this.ctx.state==="play"));for(let n of this.places.keys())e.includes(n)||this.places.delete(n);let t=e.at(-1)||null;if(e.length>1){let n=document.elementFromPoint(innerWidth/2,innerHeight/2)?.closest(im);e.includes(n)&&(t=n)}t!==this.layer&&(this.layer=t,this.openedAt=performance.now(),this.moved=!1,this.mark(null))}leave(){this.mark(null),this.hints.hidden=!0,this.hinted=""}wake({down:e,left:t}){this.way=this.wayOf(e,t),this.wait=sm,this.show()}items(){return[...this.layer.querySelectorAll(q1)].filter(e=>!e.disabled&&am(e))}show(){let e=this.items();if(!e.includes(this.at)||!this.moved&&!this.places.has(this.layer)){let t=this.places.get(this.layer);this.mark(t&&this.again(e,t)||this.first(e))}this.hint()}first(e){return e.find(t=>t.matches("[data-skill][aria-pressed=true]"))||e.find(t=>t.matches(".main"))||e[0]||null}again(e,{name:t,x:n,y:i}){let r=e.find(o=>om(o)===t);if(r)return r;let a=o=>{let[c,l]=ic(o.getBoundingClientRect());return Math.hypot(c-n,l-i)};return e.reduce((o,c)=>!o||a(c)<a(o)?c:o,null)}mark(e){this.at!==e&&(this.at?.classList.remove("pad-at"),this.at&&document.activeElement===this.at&&this.at.blur(),this.at=e,e?.classList.add("pad-at"),e?.focus({preventScroll:!0}),e?.scrollIntoView({block:"nearest",inline:"nearest"}),e?.matches("[data-skill]:not([aria-pressed=true])")&&e.click()),e&&this.keep()}keep(){if(!this.moved)return;let[e,t]=ic(this.at.getBoundingClientRect());this.places.set(this.layer,{name:om(this.at),x:e,y:t})}step({down:e,pressed:t,left:n,right:i,dt:r}){this.show(),this.scroll(i,r);let a=this.wayOf(e,n);a!==this.way?(this.way=a,this.wait=sm,a&&this.go(a)):a&&(this.wait-=r,this.wait<=0&&(this.wait=j1,this.go(a))),!(performance.now()-this.openedAt<Y1)&&(t[K1]?this.press():t[Z1]?this.back():t[Q1]?(this.layer.querySelector(".leave, #close")||this.main())?.click():t[J1]?this.help()?.click():(t[$1]||t[rm])&&this.turn(t[rm]?1:-1))}wayOf(e,{x:t,y:n,amount:i}){return e[ew]?"up":e[tw]?"down":e[nw]?"left":e[iw]?"right":i<.5?"":Math.abs(t)>Math.abs(n)?t>0?"right":"left":n>0?"up":"down"}go(e){let{at:t}=this;if(!t)return;let n=e==="left"||e==="right",i=e==="right"||e==="down"?1:-1;if(n&&this.change(t,i))return;let r=t.getBoundingClientRect(),a=null,o=1/0;for(let c of this.items()){if(c===t)continue;let l=c.getBoundingClientRect(),[h,u]=[ic(r),ic(l)];if((n?u[0]-h[0]:u[1]-h[1])*i<5)continue;let f=n?i>0?l.left-r.right:r.left-l.right:i>0?l.top-r.bottom:r.top-l.bottom;if(f<-Math.min(n?r.width:r.height,n?l.width:l.height)/2)continue;let m=n?Math.max(l.top-r.bottom,r.top-l.bottom,0):Math.max(l.left-r.right,r.left-l.right,0),b=Math.abs(n?u[1]-h[1]:u[0]-h[0]),g=Math.max(0,f)+m*2.5+b*.25;g>=o||(a=c,o=g)}this.moved=!0,a?this.goTo(a):n||this.roller().scrollBy({top:i*90})}goTo(e){this.moved=!0,this.mark(e)}change(e,t){if(e.matches("input[type=range]"))return t>0?e.stepUp():e.stepDown(),e.dispatchEvent(new Event("input",{bubbles:!0})),!0;if(!e.matches("select"))return!1;let n=e.selectedIndex+t;return n>=0&&n<e.options.length&&(e.selectedIndex=n,e.dispatchEvent(new Event("change",{bubbles:!0}))),!0}press(){let{at:e,layer:t}=this;e&&(this.moved=!0,this.keep(),e.matches("[data-skill]")?t.querySelector(".learn:not(:disabled)")?.click():e.click())}main(){return this.items().find(e=>e.matches(".main"))}help(){return this.items().find(e=>e.id==="help")}wayOut(){return this.items().find(e=>e.matches(X1))}back(){let e=this.wayOut()||this.layer.id==="speed"&&this.layer.querySelector(".back");e?e.click():this.layer.id!=="over"&&document.body.dispatchEvent(new KeyboardEvent("keydown",{code:"Escape",key:"Escape",bubbles:!0,cancelable:!0}))}turn(e){let t=this.items().filter(i=>i.dataset.slot);if(!t.length)return;let n=t.findIndex(i=>i.getAttribute("aria-pressed")==="true");t[(n+e+t.length)%t.length].click()}scroll({y:e,amount:t},n){t>.1&&Math.abs(e)>.4&&this.roller().scrollBy({top:-e*t*900*n})}roller(){for(let e=this.at;e&&e!==this.layer;e=e.parentElement)if(e.scrollHeight>e.clientHeight+4&&/auto|scroll/.test(getComputedStyle(e).overflowY))return e;return this.layer}hint(){let{layer:e}=this,t=[];this.at?.matches("[data-skill]")?t.push(["A","Learn"]):t.push(["A","Choose"]),(this.wayOut()||e.id==="start"&&document.querySelector("#rift"))&&t.push(["B","Back"]),e.querySelector("[data-slot]")&&t.push(["LB",""],["RB","Slot"]);let n=!e.querySelector(".leave, #close")&&this.main();n&&n!==this.wayOut()&&t.push(["\u2630",n.textContent]),this.help()&&t.push(["View","How to play"]);let i=navigator.userActivation&&!navigator.userActivation.hasBeenActive,r=JSON.stringify([t,i]);if(this.hints.hidden=!1,r===this.hinted||(this.hinted=r,this.hints.replaceChildren(...t.map(([o,c])=>{let l=document.createElement("span");return l.innerHTML=nm(o),l.append(c),l})),!i))return;let a=document.createElement("em");a.textContent="For sound: click or touch the page one time",this.hints.append(a)}};var $e={A:0,B:1,X:2,Y:3,LB:4,RB:5,LT:6,RT:7,VIEW:8,MENU:9,L3:10,R3:11,UP:12,DOWN:13,LEFT:14,RIGHT:15},sw={[$e.X]:"light",[$e.Y]:"heavy",[$e.A]:"jump",[$e.B]:"blink",[$e.LB]:"ward",[$e.LT]:"ward",[$e.RB]:"ultimate",[$e.UP]:"mend",[$e.RIGHT]:"renew",[$e.R3]:"lock"},rw={[$e.X]:"spell1",[$e.Y]:"spell2",[$e.B]:"spell3",[$e.A]:"spell4"},aw="#spot:not([hidden]), [data-pad-card]:not([hidden])",hm="solvane-pad",cm=16,lm=s=>document.querySelector(s);function ow(){try{return sessionStorage.getItem(hm)==="1"}catch{return!1}}var rc=class{constructor(e,{openMenu:t,changed:n}){this.ctx=e,this.openMenu=t,this.changed=n,this.on=!1,this.gamepad=null,this.was=new Array(cm).fill(!1),this.doing=new Map,this.steers=!1,this.pick=0,this.usedAt=-1/0,this.shakes={until:0,force:0},this.menu=new sc(e),ow()&&this.use(!0),this.listen();let i=performance.now(),r=a=>{requestAnimationFrame(r),this.poll(_e((a-i)/1e3,0,.05)),i=a};requestAnimationFrame(r)}listen(){let e=()=>{this.on&&performance.now()-this.usedAt>300&&this.use(!1)};addEventListener("keydown",t=>t.isTrusted&&t.code&&t.code!=="Unidentified"&&e(),!0),addEventListener("pointerdown",e,!0),addEventListener("pointermove",t=>t.pointerType==="mouse"&&this.menu.layer&&Math.hypot(t.movementX,t.movementY)>6&&e(),!0)}use(e){if(this.on!==e){this.on=ps.pad=e;try{sessionStorage.setItem(hm,e?"1":"0")}catch{}document.body.classList.toggle("pad",e),e?this.ctx.input?.setTouch(!1):(this.letGo(),this.menu.leave()),this.changed(e)}}find(){let e=[...navigator.getGamepads?.()||[]].filter(n=>n?.connected&&(n.mapping==="standard"||/xbox|xinput|045e/i.test(n.id))),t=n=>n.buttons.some(i=>i.pressed)||n.axes.slice(0,4).some(i=>Math.abs(i)>.5);return e.find(t)||e.find(n=>n.index===this.gamepad?.index)||e[0]||null}poll(e){let t=this.gamepad;if(this.gamepad=this.find(),!this.gamepad)return void(t&&this.lost());let{was:n,gamepad:i}=this,r=n.map((c,l)=>{let h=i.buttons[l];return!!h&&(l===$e.LT||l===$e.RT?h.value>(c?bt.pad.trigger*.6:bt.pad.trigger):h.pressed)});this.was=r;let a={down:r,pressed:r.map((c,l)=>c&&!n[l]),left:this.stick(0),right:this.stick(2),dt:e},o=r.some(Boolean)||a.left.amount>.3||a.right.amount>.3;if(o&&(this.usedAt=performance.now()),this.menu.find(),!this.on){if(!o)return;if(this.use(!0),this.menu.layer)return void this.menu.wake(a)}this.menu.layer?(this.letGo(),this.menu.step(a)):(this.menu.leave(),this.fight(a))}stick(e){let t=this.gamepad.axes[e]||0,n=-(this.gamepad.axes[e+1]||0),i=Math.hypot(t,n),{dead:r,rim:a}=bt.pad,o=_e((i-r)/(a-r),0,1);return{x:i?t/i:0,y:i?n/i:0,amount:o}}lost(){if(this.was.fill(!1),!this.on)return;let{state:e}=this.ctx;this.use(!1),e==="play"&&this.openMenu()}letGo(){let{input:e}=this.ctx;for(let t of this.doing.values())e?.release(t);this.doing.clear(),this.steers&&e?.setStick(0,0),this.steers=!1,document.body.classList.remove("pad-spells")}fight({down:e,pressed:t,left:n,right:i,dt:r}){let{ctx:a}=this,{input:o}=a;if(a.meter?.test&&(t[$e.MENU]||t[$e.B]))return this.openMenu();if(!o?.active())return this.letGo();if(n.amount||this.steers){let l=h=>Math.round(h*n.amount*100)/100;o.setStick(l(n.x),l(n.y),!0),this.steers=n.amount>0}if(i.amount){let{speed:l,up:h}=a.comfort.stick,u=tm(a)?bt.pad.steady.speed:1,d=i.amount**bt.pad.curve*l*u*r;o.look(i.x*d*bt.pad.turn,-i.y*d*bt.pad.tilt*h,1)}let c=this.card(t);document.body.classList.toggle("pad-spells",e[$e.RT]);for(let l=0;l<cm;l++){if(!e[l]&&this.doing.has(l)){let u=this.doing.get(l);this.doing.delete(l),[...this.doing.values()].includes(u)||o.release(u)}if(!t[l]||c.includes(l))continue;if(l===$e.MENU)return this.openMenu();if(l===$e.LEFT)return this.ctx.map?.open();if(l===$e.VIEW)return this.openMenu(),lm("#help")?.click();let h=e[$e.RT]&&rw[l]||sw[l];h&&(this.doing.set(l,h),o.press(h))}}card(e){let t=[...lm(aw)?.querySelectorAll("button:not(:disabled)")||[]];if(!t.length)return this.pick=0,[];let{crowd:n,elites:i}=this.ctx,r=!n.alive&&!i.some(o=>o.alive),a=t.length>1;return a&&e[$e.LEFT]&&this.pick--,a&&e[$e.RIGHT]&&this.pick++,this.pick=_e(this.pick,0,t.length-1),t.forEach((o,c)=>{let l=c===this.pick?r?"Y":"\u2193":"";o.dataset.pad!==l&&(o.dataset.pad=l)}),(e[$e.DOWN]||r&&e[$e.Y])&&t[this.pick].click(),[$e.DOWN,...r?[$e.Y]:[],...a?[$e.LEFT,$e.RIGHT]:[]]}listenTo(e){let t=-1;e.on("hit",({source:n,target:i,strength:r})=>{n?.kind!=="mage"||i.kind==="mage"||t===this.ctx.loop.steps||(t=this.ctx.loop.steps,this.rumble(r==="light"?"light":"heavy"))}),e.on("block",()=>this.rumble("block")),e.on("dodge",n=>n.perfect&&this.rumble("parry")),e.on("land",n=>n.actor?.kind==="mage"&&n.hard&&this.rumble("heavy")),e.on("finish",()=>this.rumble("guardBreak"))}rumble(e){let{ctx:t,shakes:n}=this,i=this.gamepad?.vibrationActuator;if(!this.on||!i?.playEffect||!t.comfort.rumbles||t.bot?.skill)return;let[r,a,o]=bt.pad.rumble[e],c=a+o,l=performance.now();l<n.until&&c<n.force||(Object.assign(n,{until:l+r,force:c}),i.playEffect("dual-rumble",{startDelay:0,duration:r,strongMagnitude:a,weakMagnitude:o}).catch(()=>{}))}};var ac=(s,e=3)=>`<path d="${s}" fill="none" stroke-width="${e}"/>`,ms=s=>`<path d="${s}" fill="#14151d" stroke="none"/>`,cw={castle:'<path d="M4 37V17l3-4 3 4v5h5V12l5-9 5 9v10h5v-5l3-4 3 4v20H24v-7a4 4 0 0 0-8 0v7z"/>',door:'<path d="M8 37V15Q9 5 20 3q11 2 12 12v22h-4V16q-1-7-8-9-7 2-8 9v21z"/><path d="M14 37V17q1-5 6-6v26z"/>',map:'<path d="M3 8l11-4v28L3 36zM16 4l9 4v28l-9-4zM27 8l10-4v28l-10 4z"/>',stairs:'<path d="M4 36V28h8v-8h8v-8h8V4h8v32z"/>',tent:'<path d="M20 4 37 35H26l-6-13-6 13H3z"/>',talk:'<path d="M4 6h32v21H20l-9 9v-9H4z"/>',trade:'<path d="M12 12a8 8 0 0 1 16 0h7l2 25H3l2-25zm4 0h8a4 4 0 0 0-8 0z" fill-rule="evenodd"/>',fight:'<path d="M4 3l9 3 11 12-6 6L6 12zM36 3l-9 3-4 4 7 7 3-5zM16 21l-4-2-3 3 3 3-8 8 4 4 8-8 3 3 3-3zM24 25l6 6 6 6 2-2-9-13z"/>',book:'<path d="M4 6q9-2 14 3v27q-5-5-14-3zM36 6q-9-2-14 3v27q5-5 14-3z"/>',scroll:'<path d="M8 4h24q-4 3-4 7v20q0 5-5 5H9q-5 0-5-5h16V11q0-3-2-4H12v20H8z"/>',skills:'<path d="M20 2l5 8-5 8-5-8zM8 20l5 8-5 8-5-8zM32 20l5 8-5 8-5-8zM18.500 18h3v6h-3zM12 22l5-4 1.500 2-5 4zM28 22l-5-4-1.500 2 5 4z"/>',hourglass:'<path d="M8 3h24v5L22 20l10 12v5H8v-5l10-12L8 8z"/>',again:`${ac("M33 20a13 13 0 1 1-4-9.500",4)}<path d="M36 3v13H23z"/>`,leave:'<path d="M4 4h18v5H9v22h13v5H4zM25 10l12 10-12 10v-7H14v-6h11z"/>',help:`${ac("M12 14q0-9 8-9t8 8q0 5-5 8-3 2-3 6",5)}<path d="M20 31l4 4-4 4-4-4z"/>`,explore:'<path d="M20 2l4 14 14 4-14 4-4 14-4-14-14-4 14-4z"/>',sound:`<path d="M3 14h8L21 5v30l-10-9H3z"/>${ac("M26 13q5 7 0 14M31 8q9 12 0 24")}`,picture:'<path d="M3 6h34v28H3zm4 4v16l8-8 6 6 5-5 7 7V10z" fill-rule="evenodd"/>',words:'<path d="M15 4h6l10 32h-6l-2-7H13l-2 7H5zm-.500 20h7L18 12z" fill-rule="evenodd"/>',hand:'<path d="M8 18l4-2 3 5V5l4-2 2 2v11l2-11 4 1v12l3-8 4 2-2 17q-2 9-11 9-7 0-10-8z"/>',gear:'<path d="M17 2h6l1 5 4 2 5-3 4 5-4 4 1 5 5 2-2 6-5 1-3 4 1 5-6 2-3-4h-3l-4 4-5-3 1-6-3-3-6-1v-6l5-2 1-5-3-4 4-5 5 2 4-2zm3 11a7 7 0 1 0 0 14 7 7 0 0 0 0-14z" fill-rule="evenodd"/>',eye:'<path d="M2 20Q20 0 38 20 20 40 2 20zm18-8a8 8 0 1 0 0 16 8 8 0 0 0 0-16z" fill-rule="evenodd"/><path d="M20 15l3 5-3 5-3-5z"/>',coin:`<path d="M20 3l12 5 5 12-5 12-12 5-12-5-5-12 5-12z"/>${ms("M20 10l5 10-5 10-5-10z")}`,light:'<path d="M20 1l3 13 10-7-7 10 13 3-13 3 7 10-10-7-3 13-3-13-10 7 7-10-13-3 13-3-7-10 10 7z"/>',heart:'<path d="M20 37 4 20V11l7-6 9 6 9-6 7 6v9z"/>',storm:'<path d="M25 2 8 22h9l-4 16 19-22h-9z"/>',sword:'<path d="M36 3l-2 11-16 16-6-6L28 7zM9 21l10 10-3 3-4-3-6 6-3-3 6-6-3-4z"/>',shield:`<path d="M20 2l15 5v13q-2 12-15 18Q7 32 5 20V7z"/>${ms("M20 9l3 9-3 11-3-11z")}`,potion:`<path d="M15 2h10v4h-2v8l10 16-4 8H11l-4-8 10-16V6h-2z"/>${ms("M14 27h12l2 4-2 3H14l-2-3z")}`,bread:`<path d="M3 24Q6 8 20 8t17 16l-4 7H7z"/>${ac("M13 14l4 7M21 13l4 7M29 16l3 6",2.4).replace("<path",'<path stroke="#14151d"')}`,meat:'<path d="M24 4q12-2 13 9 0 14-15 14l-6-1-5 5 1 4-4 2-2-4-4-1 1-4 4 0 6-5q-1-16 11-19z"/>',key:'<path d="M11 3a9 9 0 0 1 8 13l17 17v4h-7v-4h-4v-5h-4l-6-6A9 9 0 1 1 11 3zm-1 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" fill-rule="evenodd"/>',gem:`<path d="M10 5h20l8 10-18 22L2 15z"/>${ms("M13 15h14l-7 14z")}`,relic:`<path d="M20 2l6 6h8v8l4 6-6 5v8h-8l-4 4-4-4H8v-8l-6-5 4-6V8h8z"/>${ms("M20 12l7 9-7 9-7-9z")}`,feather:'<path d="M36 3Q14 5 11 24L4 36l3 1 5-8q18 0 20-14l-7 1 8-5z"/>',chest:`<path d="M4 17V11l5-6h22l5 6v6zM4 20h32v16H4z"/>${ms("M17 18h6v9l-3 3-3-3z")}`,crown:'<path d="M4 32V11l8 7 8-14 8 14 8-7v21zM4 34h32v4H4z"/>',enemy:'<path d="M20 1q2 15 16 19-14 4-16 19Q18 24 4 20 18 16 20 1z"/>',skull:'<path d="M20 2q15 0 15 15 0 7-5 10v5l-4 6h-3v-5h-2v5h-2v-5h-2v5h-3l-4-6v-5q-5-3-5-10Q5 2 20 2zM10 16v6l7 1 1-6zM30 16l-8 1 1 6 7-1z" fill-rule="evenodd"/>',lock:`<path d="M9 17v-4a11 11 0 0 1 22 0v4h4v20H5V17zm5 0h12v-4a6 6 0 0 0-12 0z" fill-rule="evenodd"/>${ms("M20 22l3 4-2 6h-2l-2-6z")}`,done:'<path d="M3 21l6-6 7 7L32 5l6 6-22 25z"/>',mark:'<path d="M20 2l9 18-9 18-9-18z"/>',news:'<path d="M16 3h8l-1.500 22h-5zM20 28l4 4.500-4 4.500-4-4.500z"/>'};var oc=s=>`<svg viewBox="0 0 32 40" aria-hidden="true"><path d="M16 2Q29 2 29 17V24Q29 38 16 38T3 24V17Q3 2 16 2Z" fill="#14151d" stroke="#f2ebdc" stroke-width="2.6"/><path d="M4 17H28M16 3V17" stroke="#f2ebdc" stroke-width="2"/><path d="${{left:"M15 4Q5 5 5 16H15Z",right:"M17 4Q27 5 27 16H17Z",wheel:""}[s]}" fill="#7cc0ff"/>${s==="wheel"?'<path d="M14 7h4v8h-4z" fill="#7cc0ff"/>':""}</svg>`,lw=s=>`<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M14 3H26V14H37V26H26V37H14V26H3V14H14Z" fill="#14151d" stroke="#f2ebdc" stroke-width="2.4" stroke-linejoin="round"/><path d="M15.500 5H24.500V14L20 19 15.500 14Z" fill="#7cc0ff" transform="rotate(${{up:0,right:90,down:180,left:270}[s]} 20 20)"/></svg>`,hw=s=>`<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="#14151d" stroke="#f2ebdc" stroke-width="2.4"/><path d="M20 .5l4 5h-8zM20 39.500l4-5h-8zM.5 20l5-4v8zM39.500 20l-5-4v8z" fill="#7cc0ff"/><text x="20" y="26" text-anchor="middle" font-size="17" font-weight="700" fill="#f2ebdc" font-family="AlegreyaSans, sans-serif">${s}</text></svg>`,uw=s=>`<kbd class="u-key">${s}</kbd>`,vr=(s,e)=>`<kbd class="u-key pic" role="img" aria-label="${e}">${s}</kbd>`,dw=(s,e)=>`<kbd class="u-key face" style="--c:${e}">${s}</kbd>`,um=s=>`<kbd class="u-key pad">${s}</kbd>`,dm={xbox:{A:["A","#8fdc78"],B:["B","#ff8d7c"],X:["X","#86bdff"],Y:["Y","#ffd760"]},playstation:{A:["\u2715","#9db8ff"],B:["\u25CB","#ff9a94"],X:["\u25A1","#f0a6d8"],Y:["\u25B3","#7fe0bd"]}},fm={xbox:{LB:"LB",RB:"RB",LT:"LT",RT:"RT",View:"View",Menu:"\u2630"},playstation:{LB:"L1",RB:"R1",LT:"L2",RT:"R2",View:"Create",Menu:"\u2630"}},pa="xbox",mm=(s="")=>pa=/054c|playstation|dualsense|dualshock/i.test(s)?"playstation":"xbox";function fw(s){return dm[pa][s]?dw(...dm[pa][s]):fm[pa][s]?um(fm[pa][s]):/^(up|down|left|right)$/.test(s)?vr(lw(s),`D-pad ${s}`):s==="LS"||s==="RS"?vr(hw(s[0]),s==="LS"?"Left stick":"Right stick"):um(s)}var Zh={move:{keys:["W","A","S","D"],pad:["LS"],says:"Move"},look:{keys:[vr(oc("wheel"),"Mouse")],pad:["RS"],says:"Look"},light:{keys:[vr(oc("left"),"Left click")],pad:["X"],says:"Strike"},heavy:{keys:["Hold",vr(oc("left"),"left click")],pad:["Y"],says:"Strong strike"},ward:{keys:[vr(oc("right"),"Right click")],pad:["LB"],says:"Block"},jump:{keys:["Space"],pad:["A"],says:"Jump"},blink:{keys:["Shift"],pad:["B"],says:"Dodge"},mend:{keys:["G"],pad:["up"],says:"Heal"},spell1:{keys:["Q"],pad:["RT","X"],says:"Spell 1"},spell2:{keys:["E"],pad:["RT","Y"],says:"Spell 2"},spell3:{keys:["R"],pad:["RT","B"],says:"Spell 3"},spell4:{keys:["F"],pad:["RT","A"],says:"Spell 4"},ultimate:{keys:["V"],pad:["RB"],says:"Ultimate"},lock:{keys:["Tab"],pad:["RS"],says:"Lock on"},renew:{keys:["Z"],pad:["right"],says:"All spells ready"},map:{keys:["M"],pad:["left"],says:"Map"},use:{keys:["B"],pad:["Y"],says:"Use"},menu:{keys:["Esc"],pad:["Menu"],says:"Menu"},choose:{keys:["Enter"],pad:["A"],says:"Choose"},back:{keys:["Esc"],pad:["B"],says:"Back"},go:{keys:["\u2191","\u2193"],pad:["LS"],says:"Go"},side:{keys:["\u2190","\u2192"],pad:["LS"],says:"Go"},change:{keys:["\u2190","\u2192"],pad:["left","right"],says:"Change"},tabs:{keys:["Q","E"],pad:["LB","RB"],says:"Next page"}},$h=()=>ps.pad?"pad":document.body.classList.contains("touch")||document.documentElement.dataset.hands==="touch"?"touch":"keys";function gm(s){let e=Zh[s];if(!e)throw new Error(`no action "${s}"`);let t=$h();return t==="touch"?`<b>${e.says}</b>`:t==="pad"?e.pad.map(fw).join(""):e.keys.map(n=>n.startsWith("<")?n:n.length>3&&n==="Hold"?"Hold ":uw(n)).join("")}var bm=new Set,pm="";function xm(s,e=!1){bm.add(s),e&&s($h())}function _r(){let s=$h();if(s!==pm){pm=s,document.documentElement.dataset.hands=s;for(let e of bm)e(s)}}var ym="solvane-sound";var Qh={all:{name:"All sound",says:"Everything that you hear."},music:{name:"Music",says:"The songs of the places and the fights."},effects:{name:"Steel and spells",says:"The sounds of the fight. Warnings of enemies are here too."},ambience:{name:"Surroundings",says:"Wind, rain, fire and the people around you."},voices:{name:"Voices",says:"What people say in talks."}},ma={};try{ma=JSON.parse(localStorage.getItem(ym))||{}}catch{}var cc=Object.fromEntries(Object.keys(Qh).map(s=>[s,Number.isInteger(ma[s])&&ma[s]>=0&&ma[s]<=10?ma[s]:8])),Jh=new Set,pw=new Set(["all"]),ga={get:s=>cc[s],gain(s){return pw.add(s),(cc[s]/8)**1.6},set(s,e){cc[s]=e;try{localStorage.setItem(ym,JSON.stringify(cc))}catch{}for(let t of Jh)t(s,e)},on(s){return Jh.add(s),()=>Jh.delete(s)}};var et={groups:{master:.8,music:.64,effects:1,ambience:.64,voice:1.2},voices:56,near:6,far:90,air:60,vary:{pitch:.05,gain:.12},music:{swap:1.6,rise:.12,fall:.9,end:1.4,rest:.35,ahead:.12},ducks:{voice:{sting:-8,music:-8,ambience:-7,effects:-5,rise:.12,fall:.7},boss:{sting:-9,music:-11,ambience:-9,effects:-8,rise:.12,fall:.8},bark:{sting:-2,music:-4,ambience:-3,effects:-1.5,rise:.06,fall:.35},sting:{music:-14,ambience:-3,effects:0,rise:.08,fall:1.2},menu:{music:-7,ambience:-8,effects:-6,rise:.15,fall:.3},blow:{music:-4,ambience:-4,effects:0,rise:.02,fall:.45}},speech:{hold:{voice:.6,boss:.4,bark:.2}},hurt:{from:.35,muffle:900,beat:[1.05,.62]},ambience:{swap:2.5,weather:1.2}};var tu={open:{long:1.3,bright:.25,early:2,level:.22},mountains:{long:3.4,bright:.2,early:1,level:.3},forest:{long:1.1,bright:.15,early:6,level:.25},street:{long:1.4,bright:.5,early:9,level:.35},room:{long:.7,bright:.45,early:12,level:.4},hall:{long:2.6,bright:.5,early:8,level:.5},cathedral:{long:5.2,bright:.45,early:5,level:.6},cave:{long:3.2,bright:.3,early:14,level:.6},dungeon:{long:2.1,bright:.35,early:12,level:.55}},eu=new Map,mE=Object.keys(tu);function vm(s,e){let t=tu[e]||tu.open,n=`${e}/${s.sampleRate}`;if(!eu.has(n)){let i=s.sampleRate,r=Math.floor(t.long*i),a=s.createBuffer(2,r,i),o=0;for(let l=0;l<2;l++){let h=a.getChannelData(l),u=0,d=0;for(let f=0;f<r;f++){let m=f/r,b=Math.random()*2-1;u+=(b-u)*.05,d+=(b-d)*.35;let g=b-d,p=Math.min(1,f/(i*.012));h[f]=p*(u*2.4*Math.exp(-6.9*m)+(d-u)*Math.exp(-6.9*m*1.15)+g*.5*Math.exp(-6.9*m/Math.max(.08,t.bright)))}for(let f=0;f<t.early;f++){let m=Math.floor(i*(.006+Math.random()*.06));h[m]+=(Math.random()<.5?-1:1)*1.1*Math.exp(-m/i*22)}for(let f=0;f<r;f++)o+=h[f]*h[f]}let c=1/Math.sqrt(o/2);for(let l=0;l<2;l++){let h=a.getChannelData(l);for(let u=0;u<r;u++)h[u]*=c}eu.set(n,a)}return{sound:eu.get(n),level:t.level}}var mw=s=>10**(s/20),_m=s=>1+(Math.random()*2-1)*s;function hc(s,e,t){if(!s||s.closed)return s;let n=Math.round(e*s.sampleRate),i=Math.round((e+t)*s.sampleRate),r=Math.min(Math.round(.03*s.sampleRate),n);for(let a=0;a<s.numberOfChannels;a++){let o=s.getChannelData(a);for(let c=0;c<r;c++)o[i-r+c]+=(o[n-r+c]-o[i-r+c])*(c/r)}return s.closed=!0,s}var lc=class{constructor({base:e="assets/sound/"}={}){this.base=e,this.c=null,this.muted=!1,this.obey(ga),this.files=new Map,this.effects={},this.playing=new Set,this.last={},this.count={},this.missing=new Set,this.ducks=new Map,this.ears=null,this.small=/Android|iPhone|iPad/i.test(globalThis.navigator?.userAgent||"")}start(){if(this.c){this.c.state==="suspended"&&this.c.resume();return}let e=globalThis.AudioContext||globalThis.webkitAudioContext;if(!e)return;let t=this.c=new e({latencyHint:"interactive"});this.build(t),globalThis.document?.addEventListener("visibilitychange",()=>document.hidden?t.suspend():t.resume()),this.onstart?.()}build(e){this.c=e;let t=e.createDynamicsCompressor();t.threshold.value=-5,t.knee.value=3,t.ratio.value=16,t.attack.value=.002,t.release.value=.14;let n=e.createGain();n.gain.value=.72,t.connect(n).connect(e.destination),this.out=n,this.group={};let i=this.group.master=e.createGain();i.connect(t),this.duck={sting:e.createGain()},this.dull=e.createBiquadFilter(),this.dull.type="lowpass",this.dull.frequency.value=21e3,this.dull.connect(i),this.duck.sting.connect(this.dull);for(let r of["music","effects","ambience","voice"]){let a=this.group[r]=e.createGain(),o=this.duck[r]=e.createGain();a.connect(o).connect(r==="music"||r==="ambience"?this.dull:i)}this.rooms=[0,1].map(()=>{let r=e.createGain(),a=e.createConvolver();a.normalize=!1;let o=e.createGain();return o.gain.value=0,r.connect(a).connect(o).connect(this.duck.effects),{send:r,conv:a,back:o,name:null}}),this.send=e.createGain();for(let r of this.rooms)this.send.connect(r.send);this.apply(0),this.space(this.roomName||"open",.01)}get on(){return!!this.c&&this.c.state==="running"}obey(e){this.unobey?.(),this.levels=e,this.unobey=e.on(()=>this.apply());for(let t of Object.keys(et.groups))this.volume(t);this.apply()}release(e,t){if(this.levels===e&&e!==ga){for(let n of Object.keys(Qh))ga.set(n,e.get(n));this.obey(ga)}this.ears===t&&(this.ears=null);for(let n of this.playing)n.end===1/0&&n.stop()}volume(e){return e==="master"?this.muted?0:et.groups.master*this.levels.gain("all"):et.groups[e]*this.levels.gain(e==="voice"?"voices":e)}apply(e=.05){if(this.c)for(let[t,n]of Object.entries(this.group)){let i=this.volume(t);e?n.gain.setTargetAtTime(i,this.c.currentTime,e):n.gain.value=i}}quiet(e,t=0){this.ducks.set(e,t?this.now+t:1/0),this.balance(et.ducks[e].rise)}loud(e){this.ducks.delete(e)&&this.balance(et.ducks[e].fall)}balance(e){if(this.c)for(let t of["music","ambience","effects","sting"]){let n=0;for(let i of this.ducks.keys())n=Math.min(n,et.ducks[i][t]||0);this.duck[t].gain.setTargetAtTime(mw(n),this.c.currentTime,e/3)}}get now(){return this.c?this.c.currentTime:0}space(e,t=1.5){if(this.roomName=e,!this.c||this.rooms[0].name===e)return;this.rooms.reverse();let[n,i]=this.rooms,{sound:r,level:a}=vm(this.c,e);n.conv.buffer=r,n.name=e,n.back.gain.setTargetAtTime(a,this.now,t/3),i.back.gain.setTargetAtTime(0,this.now,t/3),i.name=null}fetch(e){let t=this.files.get(e);return t||(t=(async()=>{let n=await fetch(/^(\w+:)?\//.test(e)?e:this.base+e);if(!n.ok)throw new Error(`${e}: ${n.status}`);let i=await n.arrayBuffer();return(this.small?new OfflineAudioContext(2,1,24e3):this.c||new OfflineAudioContext(2,1,48e3)).decodeAudioData(i)})(),t.then(n=>{t.sound=n},n=>{this.files.delete(e),this.missing.has(e)||console.error(`Sound: ${n.message}`),this.missing.add(e)}),this.files.set(e,t)),t}json(e){return this.notes??=new Map,this.notes.has(e)||this.notes.set(e,fetch(this.base+e).then(t=>t.ok?t.json():Promise.reject(new Error(`${e}: ${t.status}`)))),this.notes.get(e)}forget(e){this.files.delete(e)}async ready(...e){await this.book();let t=Object.keys(this.effects),n=e.flatMap(i=>i.endsWith("*")?t.filter(r=>r.startsWith(i.slice(0,-1))):[i]);await Promise.all(n.map(i=>this.effects[i]&&this.fetch(`effects/${this.effects[i].file}.ogg`).catch(()=>{})))}async book(){return this.booked??=this.json("effects.json").then(e=>Object.assign(this.effects,e)),this.booked}play(e,{at:t=null,gain:n=1,pitch:i=1,delay:r=0,group:a="effects",loop:o=!1,pick:c=-1,room:l=1}={}){if(this.count[e]=(this.count[e]||0)+1,!this.on)return null;let h=this.effects[e];if(!h)return this.booked&&Object.keys(this.effects).length&&!this.missing.has(e)&&(this.missing.add(e),console.error(`Sound: no effect "${e}"`)),null;let u=this.fetch(`effects/${h.file}.ogg`);if(!u.sound)return null;let{now:d}=this;if(d-(this.last[e]??-9)<(h.gap||0))return null;let f=t?this.distance(t):0;if(f>(h.far||et.far)||!this.room(e,h,f))return null;this.last[e]=d;let m=this.c,b=h.takes,g=c;g<0&&(g=Math.floor(Math.random()*b.length),g===h.was&&(g=(g+1)%b.length),h.was=g);let[p,v]=b[g%b.length],_=m.createBufferSource();_.buffer=u.sound;let y=i*(h.pitch||1)*_m(h.vary??et.vary.pitch);_.playbackRate.value=y;let P=m.createGain();P.gain.value=n*(h.gain??1)*_m(et.vary.gain);let E={name:e,g:P,src:_,far:f,start:d+r,gain:P.gain.value,group:a};_.connect(P);let R=P;t&&(R=this.locate(E,t,h)),R.connect(this.group[a]);let k=m.createGain();return k.gain.value=(h.room??.35)*l,R.connect(k).connect(this.send),o?(_.loop=!0,_.loopStart=p,_.loopEnd=p+v,_.start(d+r,p),E.end=1/0):(_.start(d+r,p,v),E.end=d+r+v/y),E.stop=(M=.08)=>{P.gain.setTargetAtTime(0,this.now,M/3);try{_.stop(this.now+M*1.6)}catch{}this.playing.delete(E)},E.set=(M,x=.1)=>P.gain.setTargetAtTime(M*(h.gain??1),this.now,x),_.onended=()=>{this.playing.delete(E),R.disconnect(),k.disconnect()},this.playing.add(E),h.blow&&this.quiet("blow",.12),E}room(e,t,n){let i=[];for(let r of this.playing)r.name===e&&r.end!==1/0&&i.push(r);if(i.length>=(t.max||6)){let r=i.reduce((a,o)=>o.far>a.far||o.far===a.far&&o.start<a.start?o:a);if(r.far<n)return!1;r.stop(.03)}if(this.playing.size>=et.voices){let r=[...this.playing].filter(a=>a.end!==1/0).sort((a,o)=>o.far-a.far||a.start-o.start)[0];if(!r||r.far<n&&n>et.near)return!1;r.stop(.03)}return!0}locate(e,t,n){let{c:i}=this,r=i.createPanner();r.panningModel=n.exact&&!this.small?"HRTF":"equalpower",r.distanceModel="inverse",r.refDistance=n.near||et.near,r.rolloffFactor=1,r.positionX.value=t.x,r.positionY.value=t.y??1,r.positionZ.value=t.z;let a=i.createBiquadFilter();return a.type="lowpass",a.frequency.value=Math.max(700,2e4/(1+e.far/et.air)**2),e.g.connect(a).connect(r),e.move=o=>{r.positionX.setTargetAtTime(o.x,this.now,.03),r.positionY.setTargetAtTime(o.y??1,this.now,.03),r.positionZ.setTargetAtTime(o.z,this.now,.03)},r}distance(e){let t=this.ears?.matrixWorld?.elements;return t?Math.hypot(e.x-t[12],(e.y??1)-t[13],e.z-t[14]):0}update(){if(!this.c)return;let e=this.ears?.matrixWorld?.elements,t=this.c.listener;e&&t.positionX?(t.positionX.value=e[12],t.positionY.value=e[13],t.positionZ.value=e[14],t.forwardX.value=-e[8],t.forwardY.value=-e[9],t.forwardZ.value=-e[10],t.upX.value=e[4],t.upY.value=e[5],t.upZ.value=e[6]):e&&t.setPosition&&(t.setPosition(e[12],e[13],e[14]),t.setOrientation(-e[8],-e[9],-e[10],e[4],e[5],e[6]));for(let[n,i]of this.ducks)this.now>i&&this.loud(n)}health(e){if(!this.c)return;let t=Math.max(0,1-e/et.hurt.from);if(this.dull.frequency.setTargetAtTime(t>0&&e>0?21e3*(et.hurt.muffle/21e3)**t:21e3,this.now,.25),t>0&&e>0&&this.now>(this.beatAt||0)){let[n,i]=et.hurt.beat;this.beatAt=this.now+n+(i-n)*t,this.play("heart",{gain:.4+.6*t})}}};var Wn=["bird",5,16,.5,{near:10,far:30,up:6}],uc=["drip",2,7,.6,{near:5,far:22,up:4}],bi=["creak",8,24,.35,{near:6,far:18,up:3}],qn=["crow",12,40,.4,{near:18,far:45,up:9}],gs=["stone-fall",14,45,.3,{near:14,far:40,up:2}],nu=["shutter",4,12,.4,{near:6,far:20,up:3}],dc=["laugh",7,20,.3,{near:7,far:20,up:1}],iu=["bell-white",14,34,.35,{near:25,far:50,up:14}],fc={walk:"thalara"},su={title:{music:"title",beds:{"wind-high":.35},room:"mountains"},castle:{music:"castle",mood:"calm",beds:{"wind-high":.3,"fire-small":.16},singles:[Wn,["flag",6,20,.35,{near:8,far:20,up:6}],["bell-far",50,120,.25,{near:40,far:70,up:10}]],room:"hall",ground:"stone",when:[["kalythe.down",{mood:"guest"}]]},gate:{music:"gate",mood:"arrive",beds:{"wind-howl":.35,"fire-big":.3,battle:.12},singles:[["horn-far",25,70,.4,{near:50,far:80}],qn],room:"mountains",ground:"stone"},thalara:{music:"thalara-afraid",beds:{"wind-soft":.35,stream:.12},singles:[["shutter",12,35,.35,{near:8,far:22}],bi],room:"street",ground:"stone",when:[["thalara.free",{music:"thalara-free",beds:{market:.28,stream:.2},singles:[Wn,["bell-white",25,60,.4,{near:25,far:50,up:14}],["laugh",15,45,.3,{near:10,far:25}]]}]]},fantasy:{music:"run-fantasy",mood:"calm",beds:{"wind-high":.4,"magic-hum":.1},singles:[Wn,["chime-air",10,28,.3,{near:10,far:30,up:7}]],room:"open",ground:"grass"},fire:{music:"run-fire",mood:"calm",beds:{lava:.4,"fire-big":.25,rumbling:.25},singles:[["steam",6,20,.35],["hammer-far",9,26,.35,{near:35,far:60}],gs],room:"mountains",ground:"stone"},frost:{music:"run-frost",mood:"calm",beds:{"wind-howl":.5},singles:[["ice-crack",9,30,.4,{near:12,far:40,up:1}],["wolf-far",30,80,.35,{near:45,far:80}]],room:"mountains",ground:"snow"},forest:{music:"run-forest",mood:"calm",beds:{"forest-day":.4,"wind-soft":.25},singles:[bi,["owl",20,60,.35,{near:15,far:35,up:8}],["twig",9,30,.35]],room:"forest",ground:"leaves"},desert:{music:"run-desert",mood:"calm",beds:{"wind-desert":.45},singles:[["insect",12,40,.2],["sand-fall",10,30,.3]],room:"open",ground:"sand"},caves:{music:"run-caves",mood:"calm",beds:{cave:.5,rumbling:.12},singles:[uc,gs,["bats",18,50,.3,{near:8,far:25,up:6}]],room:"cave",ground:"stone"},dark:{music:"run-dark",mood:"calm",beds:{"room-holy":.35,"ghost-air":.25},singles:[qn,["whisper",14,45,.3,{near:4,far:12}],bi],room:"cathedral",ground:"stone"},dungeon:{music:"run-dungeon",mood:"calm",beds:{"room-dark":.35,cave:.2},singles:[uc,["chain-far",14,40,.35,{near:12,far:30}],["door-far",30,80,.4,{near:25,far:45}]],room:"dungeon",ground:"stone"},random:{music:{calm:"rift",fight:"rift-fight"},beds:{"magic-hum":.3,"ghost-air":.2},singles:[["whisper",14,40,.25,{near:4,far:12}]],room:"mountains",ground:"stone"},arena:{music:"arena",beds:{"wind-high":.25,"fire-big":.15},singles:[qn],room:"mountains",ground:"stone"},rise:{music:"rise",beds:{"wind-high":.35},singles:[qn],room:"mountains",ground:"stone"},giant:{music:"titan",beds:{rumbling:.35,"wind-howl":.3},singles:[gs],room:"mountains",ground:"stone"},last:{music:"stand",mood:"low",beds:{"wind-high":.35,"fire-small":.12,battle:.1},singles:[qn,gs,["flag",6,20,.35,{near:8,far:20,up:6}]],room:"mountains",ground:"stone",states:{morning:{music:"last",mood:"table",beds:{"wind-soft":.3,"forest-day":.2},singles:[Wn]}}},cinderfoot:{music:"cinderfoot",beds:{"fire-big":.2,market:.2},singles:[["hammer",4,14,.4,{near:12,far:30}],["steam",9,30,.3]],room:"street",ground:"stone"},rootholm:{music:"rootholm",beds:{"forest-night":.3,stream:.2},singles:[["owl",20,60,.35,{near:15,far:35,up:8}],bi],room:"forest",ground:"wood"},longfire:{music:"longfire",beds:{"fire-small":.45,"wind-howl":.14},singles:[bi,["cup",9,30,.3]],room:"hall",ground:"wood"},senu:{music:"senu",beds:{market:.3,stream:.25},singles:[["cup",12,40,.25],["gull",25,70,.2,{near:20,far:45,up:12}]],room:"street",ground:"sand"},lampdeep:{music:"lampdeep",beds:{cave:.3,market:.12},singles:[uc,["chain-far",14,40,.3,{near:12,far:30}]],room:"cave",ground:"wood"},chapel:{music:"chapel",beds:{"room-holy":.4,"fire-small":.12},singles:[bi],room:"cathedral",ground:"stone"},tavern:{music:"tavern",beds:{tavern:.4,"fire-small":.3},singles:[["cup",3,12,.35,{near:4,far:12,up:1}],["laugh",10,30,.35,{near:5,far:14,up:1}]],room:"room",ground:"wood"},shop:{music:"shop",beds:{"fire-small":.12,clocks:.08},singles:[bi],room:"room",ground:"wood"},town:{music:"town",beds:{market:.35,"wind-soft":.15},singles:[Wn,["hammer",9,30,.25,{near:20,far:40}],["horse",25,70,.3,{near:15,far:40}]],room:"street",ground:"stone"},farm:{music:"farm",beds:{farm:.4,"wind-soft":.25},singles:[Wn],room:"open",ground:"grass"},camp:{music:"camp",beds:{"fire-small":.4,"forest-night":.25},singles:[["owl",20,60,.35,{near:15,far:35,up:8}]],room:"forest",ground:"grass"},grave:{music:"grave",beds:{"wind-soft":.25,"ghost-air":.2},singles:[qn,["bell-far",40,100,.25,{near:40,far:70,up:10}]],room:"open",ground:"grass"},forge:{music:"forge",beds:{"fire-big":.35},singles:[["hammer",2,7,.5,{near:5,far:12,up:1}],["steam",9,30,.35]],room:"hall",ground:"stone"},library:{music:"library",beds:{"fire-small":.2,clocks:.1},singles:[["paper",12,40,.3,{near:4,far:12,up:1}],bi],room:"hall",ground:"wood"},coast:{music:{calm:"coast",fight:"coast-fight"},beds:{waves:.45,"wind-high":.2},singles:[["gull",8,25,.35,{near:20,far:45,up:12}],["bell-far",35,90,.35,{near:40,far:80,up:0}]],room:"open",ground:"sand"},moon:{music:{calm:"moon",fight:"moon-fight"},beds:{"magic-hum":.32,"wind-soft":.1},singles:[["chime-air",8,24,.35,{near:10,far:30,up:7}],gs],room:"mountains",ground:"stone"},harvest:{music:{calm:"harvest",fight:"harvest-fight"},beds:{"fire-big":.35,"wind-high":.35,"fire-small":.25},singles:[qn,["twig",5,18,.35],["wood-break",25,70,.2,{near:18,far:40}]],room:"open",ground:"leaves"},fen:{music:{calm:"fen",fight:"fen-fight"},beds:{swamp:.45},singles:[["frog",5,20,.35,{near:8,far:25,up:0}],["bubble",6,22,.35,{near:5,far:16,up:0}]],room:"forest",ground:"water"},jungle:{music:{calm:"jungle",fight:"jungle-fight"},beds:{jungle:.45},singles:[Wn,["insect",10,35,.25]],room:"forest",ground:"leaves",states:{dark:{beds:{"forest-night":.4,swamp:.2,"ghost-air":.2},singles:[["frog",5,18,.35,{near:8,far:25,up:0}],["owl",18,55,.35,{near:15,far:35,up:8}],["twig",14,45,.3]]}}},deep:{music:"deep",mood:"calm",soon:{effects:["crystal-wakes","hall-wakes"],music:"sunrise"},beds:{cave:.3,"room-dark":.16},singles:[uc,["chime-air",12,36,.25,{near:8,far:26,up:6}],gs],room:"cave",ground:"stone",states:{morning:{music:"daybreak",mood:null,beds:{"wind-soft":.35,"forest-day":.2},singles:[Wn,["chime-air",10,30,.3,{near:8,far:26,up:6}]]}}},fleet:{music:{calm:"fleet",fight:"fleet-fight"},beds:{ship:.4,"wind-high":.35},singles:[bi,["gull",12,40,.3,{near:20,far:45,up:12}]],room:"open",ground:"wood"},works:{music:{calm:"works",fight:"works-fight"},beds:{machine:.35,clocks:.3},singles:[["steam",5,16,.35],["lever",9,26,.3]],room:"hall",ground:"metal"},rot:{music:{calm:"rot",fight:"rot-fight"},beds:{"ghost-air":.3,"room-dark":.25,"wind-soft":.15},singles:[["heart",3,8,.3,{near:14,far:36,up:3}],["bubble",6,22,.35,{near:5,far:16,up:0}],["whisper",10,30,.3,{near:4,far:12}]],room:"forest",ground:"water",states:{clean:{beds:{"forest-day":.35,"wind-soft":.25},singles:[Wn,["chime-air",16,48,.25,{near:8,far:24,up:5}]],room:"open",ground:"grass"}}},peaks:{music:{calm:"peaks",fight:"peaks-fight"},beds:{"wind-high":.4,waterfall:.15},singles:[Wn,["bell-far",30,90,.3,{near:40,far:70,up:10}]],room:"mountains",ground:"stone"},rock:{music:{calm:"rock",fight:"rock-fight"},beds:{"wind-desert":.4},singles:[gs,qn],room:"mountains",ground:"sand"},war:{music:{calm:"war",fight:"war-fight"},beds:{battle:.2,"fire-big":.25,"wind-howl":.2},singles:[["horn-far",25,70,.4,{near:50,far:80}],qn],room:"mountains",ground:"mud"},wilds:{music:{calm:"wilds",fight:"wilds-fight"},beds:{"wind-high":.3,"wind-soft":.2},singles:[qn,["wolf-far",40,110,.3,{near:45,far:80}]],room:"open",ground:"grass"},harbour:{music:"harbour",beds:{harbour:.45,ship:.15},singles:[["gull",6,20,.35,{near:20,far:45,up:12}]],room:"open",ground:"wood"}},ru={kalythe:["kalythe-1","kalythe-2","kalythe-3"],karr:[["gate","duel"]],bull:["titan"],king:["titan"],any:["boss"]},pc={title:{open:["title"]},gate:{arrive:["gate","arrive"],wave:["gate","fight"],alone:["gate","arrive"],crowd:["gate","fight"],memory:{sting:"found"},bell:[null],karr:["gate","karr"],duel:["gate","duel"],end:[null]},waking:{light:["castle","waking"],free:["castle","calm"]},home:{door:["castle","calm"],light:["castle","waking"],guest:["castle","guest"]},walk:{dark:{music:["thalara-walk","dark"],air:{beds:{"wind-soft":.25},singles:[]}},first:{music:["thalara-walk","first"],air:{beds:{"wind-soft":.18,stream:.08},singles:[nu]}},bell:{music:["thalara-walk","bell"],air:{beds:{"wind-soft":.16,stream:.1,market:.05},singles:[nu]}},court:{music:["thalara-walk","court"],effect:"crowd-wakes",air:{beds:{"wind-soft":.12,stream:.12,market:.14},singles:[nu,dc]}},market:{music:["thalara-walk","market"],effect:["lamps-all","crowd-cheers"],air:{beds:{market:.34,stream:.2},singles:[dc,iu]}},apricot:{music:["thalara-walk","apricot"],air:{beds:{market:.12,stream:.2},singles:[dc]}},stairs:{music:["thalara-walk","stairs"],effect:["lamps-all","crowd-cheers"],air:{beds:{market:.3,"wind-soft":.2},singles:[dc,iu]}},gate:{music:["thalara-walk","gate"],air:{beds:{market:.16,"wind-soft":.3},singles:[iu]}},end:{music:[null],air:{beds:{"wind-soft":.2},singles:[]}}},last:{table:["last","table"],page:["last","page"],portal:["last","portal"]}},wm={rain:[["rain-soft",0,.55],["rain-hard",.45,.6]],wind:[["wind-high",0,.55],["wind-howl",.5,.5]],snow:[["wind-howl",.3,.45]],sand:[["wind-desert",0,.7]],storm:[["rain-hard",.1,.6],["wind-howl",.3,.45]]},Mm={castle:["castle-tune","castle-guest"],"thalara-afraid":["thalara-afraid-tune"],"run-fantasy":["run-fantasy-air"],"run-fire":["run-fire-air"],"run-frost":["run-frost-air"],"run-forest":["run-forest-air"],"run-desert":["run-desert-air"],"run-caves":["run-caves-air"],"run-dark":["run-dark-air"],"run-dungeon":["run-dungeon-air"]},Sm={fierce:["fierce","fight","duel","free","full"],fight:["fight","duel","free","full"],tense:["tense","arrive","calm","afraid","free","full"],calm:["calm","guest","free","afraid","arrive","full"]};var wr=(s,e)=>s+Math.random()*(e-s),mc=class{constructor(e){this.engine=e,this.beds=new Map,this.singles=[],this.weather={rain:0,wind:0,snow:0,sand:0,storm:0},this.level=1}set({beds:e={},singles:t=[]}={}){this.wanted={...e},this.singles=t.map(([n,i,r,a=1,o={}])=>({name:n,from:i,to:r,gain:a,where:o,next:wr(.5,r)})),this.engine.ready(...t.map(([n])=>n)),this.spread()}sky(e,{indoors:t=this.indoors||!1}={}){Object.assign(this.weather,e),this.indoors=t,this.spread()}spread(){let e={...this.wanted};for(let[t,n]of Object.entries(this.weather))if(n>.02)for(let[i,r,a]of wm[t]||[]){let o=Math.max(0,(n-r)/(1-r))*a,c=this.indoors&&t==="rain"?"rain-roof":i;o>0&&(e[c]=Math.max(e[c]||0,o*(this.indoors&&t!=="rain"?.35:1)))}this.target=e;for(let t of Object.keys(e))this.bed(t);for(let[t,n]of this.beds)this.fade(n,e[t]||0)}fade(e,t){e.level=t,e.g?.gain.setTargetAtTime(t,this.engine.now,et.ambience.swap/3),t||(e.gone=this.engine.now+et.ambience.swap*2)}async bed(e){if(this.beds.has(e))return;let{engine:t}=this,n={level:this.target[e],g:null};this.beds.set(e,n);try{let[i,r]=await Promise.all([t.json("beds.json"),t.fetch(`beds/${e}.ogg`)]);if(!t.c){this.beds.delete(e);return}let{c:a}=t;n.g=a.createGain(),n.g.gain.value=0,n.src=a.createBufferSource(),n.src.buffer=hc(r,i[e].edge,i[e].length),n.src.loop=!0,n.src.loopStart=i[e].edge,n.src.loopEnd=i[e].edge+i[e].length,n.src.connect(n.g).connect(t.group.ambience),n.src.start(t.now,i[e].edge+Math.random()*i[e].length*.9),this.fade(n,n.level)}catch(i){console.error(`Ambience: ${i.message}`)}}update(){let{engine:e}=this;if(!e.on)return;let{now:t}=e;for(let[i,r]of this.beds)r.g&&!r.level&&t>r.gone&&(r.src.stop(),r.g.disconnect(),this.beds.delete(i),e.forget(`beds/${i}.ogg`));for(let i of this.singles)i.at??=t+i.next,!(t<i.at)&&(i.at=t+wr(i.from,i.to),e.play(i.name,{at:this.around(i.where),gain:i.gain,group:"ambience"}));let{storm:n}=this.weather;n>.05&&(this.flash??=t+wr(2,9),t>this.flash&&(this.flash=t+wr(6,26)/n,e.play("thunder-far",{gain:.5+.5*n,group:"ambience"})))}around({near:e=8,far:t=25,up:n=3}={}){let i=this.engine.ears?.matrixWorld?.elements,r=Math.random()*Math.PI*2,a=wr(e,t);return{x:(i?i[12]:0)+Math.cos(r)*a,y:(i?i[13]:0)+wr(-.5,1)*n,z:(i?i[14]:0)+Math.sin(r)*a}}};function Em(s,e){let t=r=>!!e.flag(r),n={now:null},i={"place:enter":({place:r})=>{n.now=null,s.heat.hold=null,s.place(r,{flag:t})},"fight:start":({kind:r})=>{n.now||(s.heat.hold=r==="fight"||!r?"fight":"fierce",s.mood(s.heat.hold),r==="boss"&&s.sting("boss-enters",{gain:.9}))},"fight:end":({won:r})=>{s.heat.hold=null,!n.now&&(s.mood("calm"),r&&s.sting("fight-won"))},"boss:phase":({boss:r,phase:a})=>{let o=ru[r]||ru.any,c=o[Math.min(o.length,a)-1],[l,h]=Array.isArray(c)?c:[c];a===1&&s.sting("boss-enters",{gain:.9}),n.now=r,s.music.play(l,h,{on:a===1?"now":"bar",swap:.5});let u=o[a];typeof u=="string"&&s.music.ready(u).catch(()=>{})},"boss:down":({boss:r})=>{n.now=null,s.heat.hold=null,s.music.play(null),s.sting(r==="kalythe"?"knee":"victory",{duck:null})},"warden:fall":()=>{n.now=null,s.heat.hold=null,s.music.play(null),s.sting("fallen",{duck:null})},"gift:taken":()=>s.sting("gift"),"talk:start":()=>{s.talking=!0,s.mood("talk")},"talk:end":()=>{s.talking=!1,s.mood("calm")},"run:end":({won:r})=>r&&!n.now&&s.sting("victory"),"skill:learned":()=>s.sting("found"),"spell:learned":()=>s.sting("found"),flag:()=>s.again({flag:t}),"scene:start":({id:r})=>au(s,r,"start")||au(s,r,Object.keys(pc[r]||{})[0]),"scene:mark":({id:r,mark:a})=>au(s,r,a),"scene:end":({id:r})=>{fc[r]&&s.free(),(r==="title"||r==="last")&&s.back()}};return e.on("*",(r,a)=>i[a]?.(r))}function au(s,e,t){let n=pc[e]?.[t];if(!n)return!1;fc[e]&&s.hold(fc[e],pc[e]);let i=Array.isArray(n)?n:n.music;n.sting&&s.sting(n.sting),i&&s.music.play(i[0],i[1]),n.air&&s.dress(n.air);for(let r of[n.effect||[]].flat())s.play(r,{exact:!1});return!0}var gc=class{constructor(e){this.engine=e,this.now=null,this.want=null,this.log=[]}async ready(e){let{engine:t}=this,n=await t.json(`music/${e}.json`),i=n.once?[e]:n.layers,r=await Promise.all(i.map(a=>t.fetch(`music/${a}.ogg`)));return{note:n,files:i,sounds:r}}async play(e,t=null,{on:n="now",swap:i=et.music.swap}={}){if(this.want?.name===e){this.mood(t);return}let r=this.want={name:e,mood:t};if(!e){this.leave(this.now,et.music.end),this.now=null;return}let{engine:a}=this,o;try{o=await this.ready(e)}catch(p){console.error(`Music: ${p.message}`),this.want===r&&(this.want=null);return}if(await this.open(),this.want!==r)return;let c=a.c,l=this.now,h=n==="bar"&&l?this.nextBar(l):a.now+.06,{note:u,files:d,sounds:f}=o,m=c.createGain();m.connect(a.group.music);let b=l&&n!=="bar"?i:.03;m.gain.setValueAtTime(0,h),m.gain.linearRampToValueAtTime(1,h+b);let g={name:e,note:u,at:h,out:m,mood:null,layers:{},turn:0};d.forEach((p,v)=>{let _=c.createBufferSource();_.buffer=f[v];let y=c.createGain();y.gain.value=u.once?1:0,_.connect(y).connect(m),u.once?_.start(h):(hc(f[v],u.edge,u.length),_.loop=!0,_.loopStart=u.edge,_.loopEnd=u.edge+u.length,_.start(h,u.edge)),g.layers[p]={src:_,g:y,level:u.once?1:0,silent:!1}}),l&&this.leave(l,n==="bar"?.35:i,h),this.now=g,this.log.push({t:h,name:e}),u.once||this.mood(r.mood||Object.keys(u.moods)[0],.02,h),this.tidy()}open(){let{engine:e}=this;return e.c?null:new Promise(t=>{let n=e.onstart;e.onstart=()=>{n?.(),t()}})}nextBar(e){let{now:t}=this.engine,n=60/e.note.bpm*(e.note.bar||4);return e.at+Math.ceil((t+et.music.ahead-e.at)/n)*n}mood(e,t=et.music.rise,n=null){this.want&&(this.want.mood=e||this.want.mood);let i=this.now;if(!i||i.note.once||!e||i.mood===e||i.name!==this.want?.name)return;let r=i.note.moods[e];if(!r){console.error(`Music: ${i.name} has no mood "${e}"`);return}i.mood=e;let a=n??this.nextBar(i);i.changed=a,this.log.push({t:a,name:i.name,mood:e});for(let[o,c]of Object.entries(i.layers))this.level(c,r[o]||0,a,t)}level(e,t,n,i=et.music.rise){if(t===e.level)return;let r=e.g.gain;r.cancelScheduledValues(n),r.setTargetAtTime(t,n,(t>e.level?i:et.music.fall)/3),e.level=t}leave(e,t,n=this.engine.now){if(!e)return;let i=e.out.gain;i.cancelScheduledValues(n),i.setValueAtTime(1,n),i.linearRampToValueAtTime(0,n+t);for(let{src:r}of Object.values(e.layers))try{r.stop(n+t+.05)}catch{}setTimeout(()=>e.out.disconnect(),(n-this.engine.now+t+.3)*1e3)}async sting(e,{duck:t="sting",gain:n=1}={}){let{engine:i}=this;if(!i.c)return null;let r;try{r=await this.ready(e)}catch(c){return console.error(`Music: ${c.message}`),null}let a=i.c.createBufferSource(),o=i.c.createGain();return o.gain.value=n,[a.buffer]=r.sounds,a.connect(o).connect(this.stings||this.stingGroup()),a.start(),this.log.push({t:i.now,sting:e}),t&&i.quiet(t,r.sounds[0].duration*.75),{stop:()=>o.gain.setTargetAtTime(0,i.now,.2)}}stingGroup(){let{engine:e}=this,t=e.c.createGain();return t.connect(e.duck.sting),this.stings=t,this.stingVolume(),t}stingVolume(){this.stings&&(this.stings.gain.value=this.engine.volume("music"))}tidy(){let{engine:e,now:t}=this;this.recent=[t.name,...(this.recent||[]).filter(n=>n!==t.name)];for(let n of this.recent.splice(3))e.json(`music/${n}.json`).then(i=>{if(this.now?.name!==n&&this.want?.name!==n)for(let r of i.layers||[n])e.forget(`music/${r}.ogg`)},()=>{})}update(){let e=this.now;if(!e)return;let{now:t}=this.engine;if(this.stings&&this.stingVolume(),e.note.once){t>e.at+e.layers[e.name].src.buffer.duration&&(this.now=null,this.want=null,this.onend?.(e.name));return}let n=Math.floor((t-e.at)/e.note.length);if(n>e.turn){e.turn=n;let i=e.note.moods[e.mood];for(let r of Mm[e.name]||[]){let a=e.layers[r];!a||!i[r]||(a.silent=!a.silent&&Math.random()<et.music.rest,this.level(a,a.silent?0:i[r],t,1))}}}};var bc=class{constructor(e,t="assets/voice/"){this.engine=e,this.base=t,this.line=null,this.speaking={voice:0,boss:0,bark:0}}quieter(e){this.speaking[e]++,this.engine.quiet(e)}louder(e){this.speaking[e]--,this.speaking[e]||this.engine.quiet(e,et.speech.hold[e])}ready(...e){return Promise.all(e.map(t=>this.engine.fetch(this.address(t)).catch(()=>{})))}address(e){return/^(\w+:)?\//.test(e)?e:`../voice/${e.replace(/^(assets\/)?voice\//,"")}`}say(e,{at:t=null,effect:n=null,bark:i=!1,over:r=!1,gain:a=1,interrupt:o=!0}={}){let{engine:c}=this;if(!i&&this.line){if(!o)return{done:Promise.resolve("stopped"),stop(){}};this.line.stop()}let l=!1,h=()=>{},u={stop:()=>{l=!0,h(!1)}};i||(this.line=u);let d=i?"bark":r?"boss":"voice";return u.done=(async()=>{if(!c.c)return"silent";let f;try{f=await c.fetch(this.address(e))}catch{return"silent"}if(l)return"stopped";let{c:m}=c,b=m.createBufferSource();b.buffer=f;let g=m.createGain();g.gain.value=a,this.shape(b,n).connect(g);let p=g;t&&(p=m.createPanner(),p.panningModel="equalpower",p.refDistance=8,p.rolloffFactor=.7,p.positionX.value=t.x,p.positionY.value=t.y??1.6,p.positionZ.value=t.z,g.connect(p)),p.connect(c.group.voice);let v=m.createGain();v.gain.value={cave:.8,giant:.6,spirit:.9,far:.7}[n]??.12,p.connect(v).connect(c.send),this.quieter(d);let _=await new Promise(y=>{h=y,b.onended=()=>y(!0),b.start()});return _||(g.gain.setTargetAtTime(0,c.now,.03),b.stop(c.now+.15)),this.louder(d),c.forget(this.address(e)),_?"end":"stopped"})(),u.done.then(()=>{this.line===u&&(this.line=null)}),u}shape(e,t){let{c:n}=this.engine;if(t==="giant"){e.playbackRate.value=.84;let i=n.createBiquadFilter();return i.type="lowshelf",i.frequency.value=220,i.gain.value=7,e.connect(i)}if(t==="far"){let i=n.createBiquadFilter();return i.type="bandpass",i.frequency.value=1100,i.Q.value=.5,e.connect(i)}if(t==="spirit"){let i=n.createGain(),r=n.createDelay(.2);r.delayTime.value=.045;let a=n.createOscillator(),o=n.createGain();a.frequency.value=.7,o.gain.value=.006,a.connect(o).connect(r.delayTime),a.start(),a.stop(n.currentTime+e.buffer.duration+1);let c=n.createGain();return c.gain.value=.6,e.connect(i),e.connect(r).connect(c).connect(i),i}return e}};var Mn={blow:.22,sign:.1,kill:.16,cool:.055,tense:.08,fight:.3,fierce:.85,least:2.5},xc=class{constructor(e){this.engine=new lc(e),this.music=new gc(this.engine),this.air=new mc(this.engine),this.voice=new bc(this.engine),this.here=null,this.at=null,this.ground="stone",this.heat={now:0,hold:null,mood:"calm",since:0},this.time=0,this.last=0,this.talking=!1}start(){this.engine.start(),this.clock||=setInterval(()=>performance.now()-this.last>400&&this.update(.25),250)}get on(){return this.engine.on}play(e,t){return this.engine.play(e,t)}ready(...e){return this.engine.ready(...e)}say(e,t){return this.voice.say(e,t)}sting(e,t){return this.closing?null:this.music.sting(e,t)}async finale(e){let t=this.closing={};this.heat.hold="finale",this.music.play(null);let{length:n}=await this.engine.json(`music/${e}.json`);this.closing===t&&(t.until=this.engine.now+n,this.music.sting(e,{duck:null}))}close(){this.closing=null,this.heat.hold==="finale"&&(this.heat.hold=null)}mute(e){this.engine.muted=e,this.engine.apply()}set ears(e){this.engine.ears=e}weather(e,t){this.air.sky(e,t)}menu(e){e?this.engine.quiet("menu"):this.engine.loud("menu")}place(e,{flag:t=this.flag,music:n=!0}={}){let i=su[e];if(!i){console.warn(`Sound: no place "${e}" in src/sound/places.js`);return}this.close(),this.flag=t,this.here=e,this.held!==e&&(this.held=this.over=null);let r=i;for(let[a,o]of i.when||[])t?.(a)&&(r={...i,...o});this.whole=r,this.part=null,this.partName=null,this.state="",this.at=r,this.ground=r.ground||"stone",this.heat.now=0,this.heat.mood="calm",this.engine.space(r.room||"open"),this.air.set({...r,...this.over}),r.soon&&(this.ready(...r.soon.effects),this.music.ready(r.soon.music).catch(()=>{})),n&&!this.held&&this.back()}hold(e,t={}){this.held!==e&&(this.held=e,this.ready("lamp-lit",...Object.values(t).flatMap(({effect:n=[]})=>n)))}dress(e){this.over=e,this.at&&this.air.set({...this.at,...e})}free(){this.held=null,this.dress(null),this.closing={until:this.engine.now+4}}area(e,t=""){let n=e?JSON.stringify(e):null;if(!this.whole||n===this.partName&&t===this.state)return;this.partName=n,e&&=structuredClone(e),this.part=e,this.state=t;let i=this.at;this.at={...this.whole,...this.whole.states?.[t],...e?.music&&{mood:null},...e,...e?.states?.[t]},this.ground=this.at.ground||"stone",this.at.room!==i.room&&this.engine.space(this.at.room||"open"),this.air.set({...this.at,...this.over});let r=a=>typeof a.music=="string"?a.music:a.music?.calm;r(i)!==r(this.at)&&this.music.want?.name===r(i)&&!this.heat.hold&&this.back()}again({flag:e=this.flag}={}){let t=su[this.here];if(!t?.when)return;let n=t;for(let[i,r]of t.when)e?.(i)&&(n={...t,...r});JSON.stringify(n)!==JSON.stringify(this.whole)&&this.place(this.here,{flag:e})}back(){if(!this.at)return;let{music:e}=this.at;typeof e=="string"?this.music.play(e,this.at.mood):this.music.play(e.calm),e.fight&&this.music.ready(e.fight).catch(()=>{})}async mood(e){let{at:t,music:n}=this;if(!t)return;let i=e==="fight"||e==="fierce";if(typeof t.music=="object"){if(e==="talk")return;let a=i?t.music.fight:t.music.calm;n.want?.name!==a&&(n.want?.name===t.music.calm||n.want?.name===t.music.fight)&&n.play(a,null,{on:"bar"});return}if(n.want?.name!==t.music)return;let{moods:r}=await this.engine.json(`music/${t.music}.json`);!r||n.want?.name!==t.music||(e==="calm"&&t.mood&&r[t.mood]?n.mood(t.mood):n.mood([e,...Sm[e]||[]].find(a=>r[a])||null))}warm(e){this.heat.now=Math.min(1.4,this.heat.now+e)}cool(e){let t=this.heat;if(t.now=Math.max(0,t.now-Mn.cool*e*(1+t.now)),t.hold||this.talking||this.time-t.since<Mn.least)return;let n=t.now>Mn.fierce?"fierce":t.now>Mn.fight?"fight":t.now>Mn.tense?"tense":"calm",i=t.now>Mn.fierce*.6?"fierce":t.now>Mn.fight*.4?"fight":t.now>Mn.tense*.3?"tense":"calm",r=["calm","tense","fight","fierce"],a=r.indexOf(n)>r.indexOf(t.mood)?n:r.indexOf(i)<r.indexOf(t.mood)?i:t.mood;a!==t.mood&&(t.mood=a,t.since=this.time,this.mood(a))}hear(e){let t=(n,i)=>e.on(n,()=>this.warm(i));t("hit",Mn.blow*.4),t("telegraph",Mn.sign),t("parry",Mn.blow),t("kill",Mn.kill*.5)}update(e){this.time+=e,this.last=performance.now(),this.closing&&this.engine.now>this.closing.until&&(this.close(),this.back()),this.engine.update(),this.music.update(),this.air.update(),this.cool(e)}leave({levels:e,camera:t,flag:n}){this.engine.release(e,t),this.flag===n&&(this.flag=this.known),this.voice.line?.stop(),this.menu(!1)}follow(e){this.unfollow?.(),this.known=t=>!!e.flag(t),this.unfollow=Em(this,e)}};function gw(){try{return window.parent!==window?window.parent.SOUND:null}catch{return null}}var Mr=globalThis.window?window.SOUND||=gw()||new xc:new xc;var Am="solvane-ui",Rm={text:{name:"Size of words",steps:["Normal","Large","Very large"],usual:0,says:"Makes all words, signs and buttons of the menus larger."},letters:{name:"Letters",steps:["Drawn","Plain"],usual:0,says:"Plain letters are easier to read for some people."},contrast:{name:"Contrast",steps:["Normal","High"],usual:0,says:"Black panels with white edges."},motion:{name:"Movement in menus",steps:["Full","Less"],usual:0,says:"Less: menus appear at once and nothing slides."},talk:{name:"Speed of words in talks",steps:["Slow","Normal","Fast","At once"],usual:1,says:"How quickly the words of a talk appear. A press shows the whole line at each speed."},menuSound:{name:"Sound of menus",usual:7,says:"The small sounds when you move, choose and go back."}},bw=[1,1.2,1.45];function xw(){try{return JSON.parse(localStorage.getItem(Am))||{}}catch{return{}}}var xi={},yw=xw();for(let[s,{usual:e,steps:t}]of Object.entries(Rm)){let n=yw[s];xi[s]=Number.isInteger(n)&&n>=0&&n<=(t?t.length-1:10)?n:e}var Tm=new Set;function Cm(){let s=document.documentElement;s.style.setProperty("--u-size",bw[xi.text]),s.dataset.letters=xi.letters?"plain":"drawn",s.dataset.contrast=xi.contrast?"high":"normal",xi.motion?s.dataset.motion="less":delete s.dataset.motion}var Pm={get:s=>xi[s],set(s,e){xi[s]=e,Cm();try{localStorage.setItem(Am,JSON.stringify(xi))}catch{}for(let t of Tm)t(s,e)},reset(){for(let[s,{usual:e}]of Object.entries(Rm))this.set(s,e)},on:s=>Tm.add(s),calm:()=>xi.motion===1||matchMedia("(prefers-reduced-motion: reduce)").matches};Cm();var lu={move:"ui-move",press:"ui-press",back:"ui-back",open:"ui-open",close:"ui-close",side:"ui-slide",refuse:"ui-no",turn:"ui-turn",gain:"gift-shown",buy:"coins",map:"map-open",unmap:"map-close",pin:"map-pin"},vw=7,ba="none";function Im(){ba="coming",Mr.ready(...Object.values(lu)).then(()=>ba="here",()=>{})}var Lm=()=>setTimeout(()=>{if(!(ba!=="none"||!Mr.on)){Im();for(let s of["pointerdown","keydown"])removeEventListener(s,Lm,!0)}},300);for(let s of["pointerdown","keydown"])addEventListener(s,Lm,!0);var Kt=null,xa=null,hu=null,ou={},km={},_w={press:.08,back:.08,move:.035,side:.05,word:.045};function ww(){if(Kt)return!0;let s=window.AudioContext||window.webkitAudioContext;if(!s||navigator.userActivation&&!navigator.userActivation.hasBeenActive)return!1;Kt=new s,xa=Kt.createGain(),xa.connect(Kt.destination),hu=Kt.createBuffer(1,Kt.sampleRate,Kt.sampleRate);let e=hu.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1;return!0}function bs(s,e,t,n,{wave:i="sine",at:r=0,rise:a=.004}={}){let o=Kt.currentTime+r,c=Kt.createOscillator(),l=Kt.createGain();c.type=i,c.frequency.setValueAtTime(s,o),c.frequency.exponentialRampToValueAtTime(e,o+t),l.gain.setValueAtTime(0,o),l.gain.linearRampToValueAtTime(n,o+a),l.gain.exponentialRampToValueAtTime(5e-4,o+t),c.connect(l).connect(xa),c.start(o),c.stop(o+t+.02)}function qi(s,e,t,n,{at:i=0,rise:r=.004,q:a=1.2,type:o="bandpass"}={}){let c=Kt.currentTime+i,l=Kt.createBufferSource(),h=Kt.createBiquadFilter(),u=Kt.createGain();l.buffer=hu,l.loop=!0,h.type=o,h.Q.value=a,h.frequency.setValueAtTime(s,c),h.frequency.exponentialRampToValueAtTime(e,c+t),u.gain.setValueAtTime(0,c),u.gain.linearRampToValueAtTime(n,c+r),u.gain.exponentialRampToValueAtTime(5e-4,c+t),l.connect(h).connect(u).connect(xa),l.start(c,Math.random()*.5),l.stop(c+t+.02)}var cu=(s,e,t=1)=>[1870,2790,4210].forEach((n,i)=>bs(n*t,n*t*.985,.2-i*.04,e/(i+1),{wave:"triangle",at:s})),Sr={move:()=>qi(3400,2300,.045,.34,{q:3}),side:()=>(qi(2600,3600,.05,.3,{q:3}),bs(620,700,.05,.05)),press:()=>(bs(190,80,.13,.5),qi(1700,500,.08,.4),cu(.012,.06)),back:()=>(bs(150,95,.1,.3),qi(900,380,.1,.4)),open:()=>(qi(380,1900,.24,.5,{rise:.09,q:.8}),cu(.16,.035,.75)),close:()=>qi(1500,330,.18,.4,{rise:.03,q:.8}),refuse:()=>(bs(155,140,.1,.34,{wave:"triangle"}),bs(118,104,.16,.36,{wave:"triangle",at:.09})),buy:()=>[0,.06,.13].forEach((s,e)=>cu(s,.09,1.05+e*.14)),gain:()=>[293.7,440,587.3,880].forEach((s,e)=>bs(s,s,.75-e*.08,.13,{at:e*.075,rise:.012,wave:"triangle"})),turn:()=>qi(700,1500,.16,.34,{rise:.05,q:.9}),map:()=>Sr.open(),unmap:()=>Sr.close(),pin:()=>Sr.press(),word:()=>qi(1250+Math.random()*500,900,.028,.09,{q:4})},Er={names:Object.keys(Sr),played:[],play(s){let e=Pm.get("menuSound")/10,t=performance.now()/1e3;if(!(t-(km[s]??-9)<(_w[s]||0))&&(km[s]=t,this.played.push(s),this.played.length>40&&this.played.shift(),!!e)){if(ou[s])return void ou[s](e);if(Mr.on&&ba==="none"&&Im(),Mr.on&&ba==="here"&&lu[s])return void Mr.play(lu[s],{gain:e*10/vw});!Sr[s]||!ww()||(Kt.state==="suspended"&&Kt.resume(),xa.gain.value=e*e*1.1,Sr[s]())}},replace:s=>Object.assign(ou,s)};var Dm=s=>`url("data:image/svg+xml,${encodeURIComponent(s)}")`;function uu({fill:s,trim:e,line:t=e,shard:n=e,width:i=2}){return Dm(`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96">
<path d="M20 3H86L93 10V76L76 93H10L3 86V20Z" fill="${s}" stroke="${e}" stroke-width="${i}"/>
<path d="M22.500 9H83.500L87 12.500V73.500L73.500 87H12.500L9 83.500V22.500Z" fill="none" stroke="${t}" stroke-opacity=".38"/>
<path d="M2 13V2H13ZM94 83V94H83Z" fill="${n}"/></svg>`)}function ya({fill:s,trim:e,width:t=2}){return Dm(`<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
<path d="M11 1.500H46.500V37L37 46.500H1.500V11Z" fill="${s}" stroke="${e}" stroke-width="${t}"/></svg>`)}var Tr={ink:"#0c0d13",plate:"#191a24",raised:"#262836",trim:"#8d7458",bone:"#f2ebdc",soft:"#bdb5a7",lining:"#2a3fd0",deep:"#1a2787",spark:"#7cc0ff",gold:"#ffcf6b",danger:"#ff7a3d",blood:"#e4513f",heal:"#93eaa5"},yc=(s,e,t)=>`@font-face { font-family: ${s}; src: url(assets/ui/${e}.woff2) format("woff2"); font-weight: ${t}; font-display: swap; }`,Mw=`
${yc("Grenze","grenze",600)}
${yc("GrenzeGotisch","grenze-gotisch","100 900")}
${yc("AlegreyaSans","alegreya-sans-500",500)}
${yc("AlegreyaSans","alegreya-sans-700",700)}

:root {
${Object.entries(Tr).map(([s,e])=>`  --u-${s}: ${e};`).join(`
`)}
  --u-text: AlegreyaSans, "Segoe UI", system-ui, sans-serif;
  --u-head: Grenze, Palatino, serif;
  --u-title: GrenzeGotisch, Grenze, Palatino, serif;
  --u-size: 1;
  --k: calc(max(.7px, min(100vw / 1920, 100vh / 1080)) * var(--u-size));
  --gap: max(.45px, min(100vw / 1920, 100vh / 1080)); /* for free space only: it may become smaller than words may */
  --u-fast: 130ms;
  --u-slow: 420ms;
  --u-out: cubic-bezier(.16, .9, .3, 1);
  --u-plate: ${uu({fill:Tr.plate,trim:Tr.trim})};
  --u-chip: ${ya({fill:Tr.raised,trim:"#4a4b5e"})};
  --u-chip-here: ${ya({fill:Tr.deep,trim:Tr.spark,width:3})};
  --safe-l: env(safe-area-inset-left, 0px); --safe-r: env(safe-area-inset-right, 0px); --safe-t: env(safe-area-inset-top, 0px); --safe-b: env(safe-area-inset-bottom, 0px);
}
:root[data-letters=plain] { --u-head: AlegreyaSans, "Segoe UI", sans-serif; --u-title: AlegreyaSans, "Segoe UI", sans-serif; }
:root[data-contrast=high] {
  --u-ink: #000; --u-plate: ${uu({fill:"#000",trim:"#fff",width:3})}; --u-raised: #14151c; --u-soft: #e6e0d4; --u-bone: #fff; --u-trim: #cdb898;
  --u-chip: ${ya({fill:"#0b0c12",trim:"#a9a9bd"})}; --u-chip-here: ${ya({fill:"#0e1a78",trim:"#fff",width:4})};
}

/* ---------- the screen ---------- */
.u-screen, .u-hud { font: 500 calc(26 * var(--k)) / 1.32 var(--u-text); color: var(--u-bone); font-variant-numeric: lining-nums; -webkit-font-smoothing: antialiased; }
.u-screen { position: fixed; inset: 0; z-index: 40; box-sizing: border-box; overflow: hidden auto; overscroll-behavior: contain; touch-action: pan-y; user-select: none; -webkit-user-select: none; -webkit-tap-highlight-color: transparent; scrollbar-width: thin; scrollbar-color: var(--u-trim) transparent;
  padding: calc(56 * var(--gap) + var(--safe-t)) calc(96 * var(--gap) + var(--safe-r)) calc(74 * var(--k) + var(--safe-b)) calc(96 * var(--gap) + var(--safe-l)); }
.u-screen[hidden], .u-screen [hidden] { display: none !important; }
.u-screen *, .u-hud * { box-sizing: border-box; font-variant-numeric: lining-nums !important; }
.u-under { visibility: hidden; }
.u-screen :is(h1, h2, h3, p, ul, dl, dd) { margin: 0; padding: 0; }
.u-screen button { font: inherit; color: inherit; background: none; border: 0; padding: 0; margin: 0; text-align: inherit; cursor: pointer; touch-action: manipulation; min-width: 0; }
.u-screen :focus, .u-screen .pad-at { outline: none !important; box-shadow: none; }
.u-dim { background: linear-gradient(100deg, rgba(10, 11, 17, .96) 0 38%, rgba(10, 11, 17, .8) 38.1%); }
.u-solid { background: #101118; }
.u-in { animation: u-in var(--u-slow) var(--u-out) backwards; animation-delay: calc(var(--n, 0) * 38ms); }
@keyframes u-in { from { opacity: 0; transform: translateX(calc(-26 * var(--k))); } }
.u-rise { animation: u-rise var(--u-slow) var(--u-out) backwards; animation-delay: calc(var(--n, 0) * 70ms); }
@keyframes u-rise { from { opacity: 0; transform: translateY(calc(34 * var(--k))); } }

.u-h1 { font: 600 calc(76 * var(--k)) / .95 var(--u-head); letter-spacing: -.005em; }
.u-h2 { font: 600 calc(44 * var(--k)) / 1.05 var(--u-head); }
.u-h3 { font: 600 calc(29 * var(--k)) / 1.12 var(--u-head); }
.u-soft { color: var(--u-soft); }
.u-small { font-size: calc(23 * var(--k)); line-height: 1.3; }
.u-gold { color: var(--u-gold); }
.u-spark { color: var(--u-spark); }
.u-danger { color: var(--u-danger); }
.u-screen b { font-weight: 700; }
.u-sign { display: inline-block; width: 1.15em; height: 1.15em; vertical-align: -.22em; fill: currentColor; stroke: currentColor; stroke-width: 0; stroke-linejoin: round; stroke-linecap: round; flex: none; }

/* A line that ends like a blade. It parts a heading from the rest. */
.u-line { height: calc(9 * var(--k)); max-width: calc(560 * var(--k)); background: var(--u-trim); clip-path: polygon(0 40%, 6% 40%, 7.500% 0, 9% 40%, 100% 50%, 9% 60%, 7.500% 100%, 6% 60%, 0 60%); }

/* ---------- a plate ---------- */
.u-plate { position: relative; border-image: var(--u-plate) 32 fill / calc(32 * var(--k)); padding: calc(34 * var(--k)) calc(38 * var(--k)); }

/* ---------- a line of a menu: the blue lining opens behind the one where the player is ---------- */
.u-list { display: grid; justify-items: start; gap: calc(3 * var(--k)); }
.u-item { position: relative; isolation: isolate; display: flex; align-items: center; gap: .5em; width: 100%; max-width: calc(540 * var(--k)); min-height: max(44px, calc(58 * var(--k))); font: 600 calc(34 * var(--k)) / 1.05 var(--u-head) !important; transition: transform var(--u-fast) var(--u-out); }
.u-item > small { margin-left: auto; padding-right: calc(46 * var(--k)); font: 500 calc(24 * var(--k)) / 1.1 var(--u-text); color: var(--u-soft); text-align: right; }
.u-item::before, .u-item::after { content: ""; position: absolute; z-index: -1; inset: 0 0 0 calc(-26 * var(--k)); clip-path: polygon(calc(14 * var(--k)) 0, calc(100% - 34 * var(--k)) 0, 100% 50%, calc(100% - 34 * var(--k)) 100%, 0 100%); transform: scaleX(0); transform-origin: 0 50%; transition: transform var(--u-fast) var(--u-out); }
.u-item::before { background: var(--u-spark); }
.u-item::after { inset: 2px 4px 2px calc(-23 * var(--k)); background: linear-gradient(178deg, var(--u-lining) 0 46%, var(--u-deep) 46.500%); }
.u-item:is(:focus, .pad-at)::before, .u-item:is(:focus, .pad-at)::after { transform: none; }
.u-item:is(:focus, .pad-at) { transform: translateX(calc(16 * var(--k))); }
.u-item:is(:focus, .pad-at) > small { color: var(--u-bone); }
.u-item[aria-disabled=true] { color: #8f897f; }

/* ---------- a button with a point at both ends ---------- */
.u-button { --edge: var(--u-trim); position: relative; isolation: isolate; display: inline-flex; align-items: center; justify-content: center; gap: .45em; min-height: max(44px, calc(56 * var(--k))); padding: 0 calc(38 * var(--k)) !important; font: 600 calc(28 * var(--k)) / 1 var(--u-head) !important; white-space: nowrap; transition: transform var(--u-fast) var(--u-out); }
.u-button::before, .u-button::after { --p: calc(20 * var(--k)); content: ""; position: absolute; z-index: -1; inset: 0; clip-path: polygon(var(--p) 0, calc(100% - var(--p)) 0, 100% 50%, calc(100% - var(--p)) 100%, var(--p) 100%, 0 50%); background: var(--edge); }
.u-button::after { inset: 2px 4px; background: var(--u-raised); }
.u-button.main { background: none !important; }
.u-button.main::after { background: linear-gradient(177deg, var(--u-lining) 0 48%, var(--u-deep) 48.500%); }
.u-button:is(:focus, .pad-at) { --edge: #fff; transform: scale(1.045); }
.u-button:is(:focus, .pad-at)::before { inset: -3px -5px; }
.u-button:is(:focus, .pad-at)::after { background: linear-gradient(177deg, #3d55f0 0 48%, var(--u-lining) 48.500%); }
.u-button:active, .u-item:active { transform: scale(.98); }
.u-button[aria-disabled=true] { color: #a29b90; }
.u-button[aria-disabled=true]::after { background: #1d1e28 !important; }
.u-row { display: flex; flex-wrap: wrap; align-items: center; gap: calc(16 * var(--k)); }

/* ---------- a row of the settings: the name, and what is set ---------- */
.u-set { position: relative; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, calc(430 * var(--k))); align-items: center; gap: calc(20 * var(--k)); min-height: max(46px, calc(64 * var(--k))); padding: calc(6 * var(--k)) calc(24 * var(--k)); border-bottom: 1px solid rgba(141, 116, 88, .4); }
.u-set > span { font-size: calc(28 * var(--k)); line-height: 1.15; }
.u-set input { position: absolute; z-index: 1; right: calc(24 * var(--k)); width: calc(min(50%, 430 * var(--k)) - 24 * var(--k)); height: 100%; margin: 0; opacity: 0; cursor: pointer; touch-action: pan-y; }
.u-set .now { display: grid; grid-template-columns: auto 1fr auto; align-items: center; text-align: center; font: 600 calc(26 * var(--k)) / 1.1 var(--u-head); color: var(--u-spark); }
.u-set .now::before, .u-set .now::after { content: ""; width: calc(15 * var(--k)); height: calc(22 * var(--k)); background: currentColor; clip-path: polygon(100% 0, 100% 100%, 0 50%); }
.u-set .now::after { transform: scaleX(-1); }
.u-set.first .now::before, .u-set.last .now::after { opacity: .22; }
.u-set .pips { display: flex; justify-content: center; gap: calc(5 * var(--k)); margin-top: calc(6 * var(--k)); }
.u-set .pips i { width: calc(26 * var(--k)); height: calc(4 * var(--k)); background: #4d4f63; }
.u-set .pips i.on { background: currentColor; }
.u-set .fill { height: calc(12 * var(--k)); margin: 0 calc(16 * var(--k)); background: linear-gradient(90deg, currentColor calc(var(--v) * 100%), #42445a 0); clip-path: polygon(0 0, 100% 0, calc(100% - 6 * var(--k)) 100%, 0 100%); }
.u-set:has(:focus) { background: linear-gradient(178deg, var(--u-lining) 0 46%, var(--u-deep) 46.500%); clip-path: polygon(0 0, calc(100% - 22 * var(--k)) 0, 100% 50%, calc(100% - 22 * var(--k)) 100%, 0 100%); border-color: transparent; }
.u-set:has(:focus) .now { color: #fff; }

/* ---------- tabs ---------- */
.u-tabs { display: flex; align-items: center; gap: calc(8 * var(--k)); }
.u-tabs button { position: relative; min-height: max(44px, calc(54 * var(--k))); padding: 0 calc(22 * var(--k)); font: 600 calc(28 * var(--k)) / 1 var(--u-head); color: var(--u-soft); }
.u-tabs button::after { content: ""; position: absolute; left: calc(12 * var(--k)); right: calc(12 * var(--k)); bottom: 0; height: calc(7 * var(--k)); background: var(--u-spark); clip-path: polygon(0 50%, 50% 0, 100% 50%, 50% 100%); transform: scaleX(0); transition: transform var(--u-fast) var(--u-out); }
.u-tabs [aria-selected=true] { color: var(--u-bone); }
.u-tabs [aria-selected=true]::after { transform: none; }
.u-tabs button:is(:focus, .pad-at) { color: #fff; border-image: var(--u-chip-here) 12 fill / calc(12 * var(--k)); }

/* ---------- a tile: an item, a spell, a picture ---------- */
.u-tile { position: relative; border-image: var(--u-chip) 12 fill / calc(12 * var(--k)) !important; padding: calc(12 * var(--k)) calc(16 * var(--k)) !important; transition: transform var(--u-fast) var(--u-out); }
.u-tile:is(:focus, .pad-at) { border-image-source: var(--u-chip-here) !important; transform: translateX(calc(8 * var(--k))); }
.u-tile[aria-disabled=true] :is(.price, .name) { color: #a29b90; }

/* ---------- what the buttons do, at the lower edge ---------- */
.u-foot { position: fixed; z-index: 3; left: 0; right: 0; bottom: 0; display: flex; justify-content: flex-end; gap: calc(26 * var(--k)); padding: calc(9 * var(--k)) calc(96 * var(--gap) + var(--safe-r)) calc(11 * var(--k) + var(--safe-b)) calc(96 * var(--gap) + var(--safe-l)); background: rgba(9, 10, 15, .94); font-size: calc(24 * var(--k)); line-height: 1.4; }
.u-foot::before { content: ""; position: absolute; inset: calc(-2 * var(--k)) 0 auto; height: calc(2 * var(--k)); background: var(--u-trim); opacity: .7; }
.u-foot > * { display: inline-flex !important; align-items: center; gap: calc(9 * var(--k)); white-space: nowrap; min-height: calc(34 * var(--k)); }
.u-foot button:is(:hover, :focus, .pad-at) { color: var(--u-spark); }
[data-hands=touch] .u-foot > :not(button) { display: none !important; }
[data-hands=touch] .u-foot button { min-height: 44px; padding-inline: 14px; }
[data-hands=touch] .u-foot { padding-block: 0; }
body:has(.u-screen:not([hidden])) #pad-hints { display: none; }

/* ---------- the signs of keys and buttons ---------- */
.u-key { display: inline-grid; place-items: center; vertical-align: .02em; min-width: 1.55em; height: 1.5em; padding: 0 .42em .06em; border-radius: .26em; font: 700 .84em/1 var(--u-text); color: #14151d; background: #f2ebdc; box-shadow: inset 0 -.16em 0 #b7ad9b; white-space: nowrap; }
.u-key.pad { border-radius: .8em; color: #fff; background: #2e3041; box-shadow: inset 0 0 0 .1em #c9c5d8; padding-bottom: 0; }
.u-key.face { width: 1.6em; min-width: 0; height: 1.6em; padding: 0; border-radius: 50%; background: #14151d; box-shadow: inset 0 0 0 .13em var(--c); color: var(--c); }
.u-key.pic { vertical-align: -.45em; padding: 0; background: none; box-shadow: none; }
.u-key svg { display: block; height: 1.75em; width: auto; }

/* ---------- a word that comes and goes ---------- */
#u-notes { position: fixed; z-index: 70; left: 50%; bottom: calc(104 * var(--k) + var(--safe-b)); translate: -50% 0; display: grid; justify-items: center; gap: calc(8 * var(--k)); pointer-events: none; font: 500 calc(24 * var(--k)) / 1.25 var(--u-text); color: var(--u-bone); }
#u-notes div { padding: calc(10 * var(--k)) calc(26 * var(--k)); border-image: var(--u-chip) 12 fill / calc(12 * var(--k)); animation: u-rise .28s var(--u-out); }

:root[data-motion=less] :is(.u-screen, .u-hud, #u-notes) :is(*, *::before, *::after) { animation: none !important; transition: none !important; }
@media (prefers-reduced-motion: reduce) { :root:not([data-motion=full]) :is(.u-screen, .u-hud, #u-notes) :is(*, *::before, *::after) { animation: none !important; transition: none !important; } }
`,Ar=null;function vc(s=""){Ar||(Ar=document.createElement("style"),Ar.textContent=Mw,document.head.append(Ar)),s&&!Ar.textContent.includes(s)&&Ar.append(s)}var Sw="button, a[href], select, summary, input",Ew={ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right",KeyW:"up",KeyS:"down",KeyA:"left",KeyD:"right"},Xi=null,va=[],Fm=new Set,ji=()=>va.at(-1)||null;function Tw(){Xi||(vc(),Xi=window.ARENA?.pad||new rc({state:"menu",elites:[],crowd:{},comfort:{stick:{speed:1,up:1}}},{openMenu(){},changed:_r}),!window.ARENA?.pad&&matchMedia("(pointer: coarse)").matches&&(document.documentElement.dataset.hands="touch"),addEventListener("gamepadconnected",s=>mm(s.gamepad.id)),addEventListener("keydown",Aw,!0),document.addEventListener("pointerover",Rw),document.addEventListener("focusin",Cw),document.addEventListener("click",Pw,!0),document.addEventListener("input",s=>ji()?.node.contains(s.target)&&Er.play("side")),addEventListener("pointerdown",s=>{if(window.ARENA?.pad)return _r();document.documentElement.dataset.hands=s.pointerType==="touch"?"touch":"keys",_r()}),setInterval(_r,250),xm(()=>Fm.forEach(s=>s())),_r())}function _a(s){let{menu:e}=Xi;e.find(),e.layer?.contains(s)&&(e.moved=!0,e.mark(s))}function Aw(s){let e=ji();if(!e||s.altKey||s.ctrlKey||s.metaKey)return;let t=s.target.matches?.("input:not([type=range]), textarea");if(s.code==="Escape")return s.preventDefault(),s.stopPropagation(),e.back?.();if(t)return;if(!window.ARENA?.pad&&!ps.pad&&(document.documentElement.dataset.hands="keys"),(s.code==="KeyQ"||s.code==="KeyE")&&e.turn)return s.stopPropagation(),e.turn(s.code==="KeyE"?1:-1);let n=Ew[s.code];if(!n)return void(e.key?.(s)&&(s.preventDefault(),s.stopPropagation()));s.preventDefault(),s.stopPropagation();let{menu:i}=Xi;if(i.find(),!i.layer)return;let r=i.items(),a=document.activeElement;if(r.includes(a)&&i.at!==a&&i.mark(a),!r.includes(i.at))return void _a(i.first(r));i.go(n)}var Nm="";function Rw(s){if(s.pointerType!=="mouse"||ps.pad)return;let e=`${s.clientX} ${s.clientY}`;if(e===Nm)return;Nm=e;let t=s.target.closest?.(Sw);t&&ji()?.node.contains(t)&&document.activeElement!==t&&_a(t)}var du=0;function Cw(s){ji()?.node.contains(s.target)&&(performance.now()>du&&Er.play("move"),ji().lit?.(s.target))}function Pw(s){let e=s.target.closest?.("button, a[href]");if(!(!e||!ji()?.node.contains(e))){if(e.getAttribute("aria-disabled")==="true"){s.preventDefault(),s.stopImmediatePropagation(),Er.play("refuse"),e.dataset.why&&kw(e.dataset.why);return}e.dataset.sound!=="none"&&Er.play(e.dataset.sound||(e.matches("[data-pad-back]")?"back":"press"))}}function kw(s,e=1900){let t=document.querySelector("#u-notes")||document.body.appendChild(ut("div",{id:"u-notes",role:"status"})),n=ut("div",{},s);t.replaceChildren(n),setTimeout(()=>n.remove(),e)}function Iw(s,e){let t=ut("div.u-foot"),n=()=>{t.replaceChildren(...s.map(i=>{let[r,a]=Array.isArray(i)?i:[i,Zh[i].says],o={html:`${gm(r)}<span></span>`},c=r==="back"?ut("button",{...o,type:"button",tabindex:"-1","data-pad-back":!0,onclick:()=>e.back()}):ut("span",o);return document.documentElement.dataset.hands==="touch"&&c.firstChild.remove(),c.lastChild.textContent=a,c}))};return n(),Fm.add(n),t}function Um(s,{look:e="u-dim",foot:t=["go","choose","back"],back:n,first:i,turn:r,key:a,lit:o,sound:c="open"}={},...l){let h=ut(`section.u-screen.${e.split(" ").join(".")}`,{role:"dialog","aria-label":s,hidden:!0},...l),u={node:h,back:n&&(()=>n()),turn:r,key:a,lit:o,light:_a,open(){if(Tw(),va.includes(u))return u;let d=ji();return d&&(d.kept=document.activeElement),d?.node.classList.add("u-under"),va.push(u),document.body.append(h),h.hidden=!1,h.scrollTop=0,c&&Er.play(c),du=performance.now()+60,Xi.menu.find(),i!==null&&_a((typeof i=="function"?i():i)||Xi.menu.first(Xi.menu.items())),u},close(){let d=va.indexOf(u);if(d<0)return;va.splice(d,1),h.hidden=!0,h.remove(),du=performance.now()+60,Xi.menu.find();let f=ji();f?.node.classList.remove("u-under"),f?.kept?.isConnected&&_a(f.kept)}};return t.length&&h.append(Iw(t,u)),u}var Rr=[{name:"Common",colour:"#dcd7cd"},{name:"Rare",colour:"#7fb4ff"},{name:"Epic",colour:"#cf9bff"},{name:"Legendary",colour:"#ffbf4a"}],At=["Militia #","Knight's #","# of the realm","Starlit #"],wa=["Plain #","Silver #","Golden #","Starlit #"],dt=(s,e)=>e.map(t=>t.replace("#",t.startsWith("#")?s:s.toLowerCase())),Om="Black steel",zm={Swords:{longsword:[dt("Longsword",At),"0123",[.16,.17,.18,.19]],greatsword:[["Militia greatsword","Knight's greatsword","Flame greatsword","Broken heart"],"0123",[.24,.25,.27,.28]],shortsword:[["Militia short sword","Leaf blade","Hooked blade","Glass blade"],"0123",[.13,.13,.14,.14]],sabre:[dt("Sabre",At),"0123",[.13,.15,.16,.16]],rapier:[dt("Rapier",At),"0123",[.14,.14,.14,.14]],dagger:[dt("Dagger",At),"0123",[.1,.1,.11,.11]],knife:[["Hunting knife","Claw knife","Sickle knife"],"011",[.07,.07,.11]]},"Axes, maces, spears":{handaxe:[dt("Hand axe",At),"0123",[.15,.15,.15,.15]],battleaxe:[dt("Battle axe",At),"0123",[.18,.17,.17,.17],[.67,.65,.65,.65]],mace:[["Militia mace","Morning star","Mace of the realm","Starlit mace"],"0123",[.14,.14,.14,.14]],warhammer:[dt("War hammer",At),"0123",[.17,.17,.17,.17],[.61,.61,.61,.61]],flail:[["Militia flail","Knight's flail","Flail of the realm"],"012",[.15,.15,.15]],spear:[["Militia spear","Knight's spear","Golden trident","Crystal spear"],"0123",[.82,.82,.82,.82]],halberd:[dt("Halberd",At),"0123",[.79,.79,.79,.79]]},"Staffs and wands":{staff:[["Staff of the green witch","Staff with a fire cage","Moon staff","Staff of the desert sun","Bone staff","Ice staff"],"012222",[.95,.95,.95,.95,.95,.95]],wand:[["Twig wand","Bone wand","Golden wand","Starlit wand"],"0123",[.08,.09,.09,.09]]},"Sets of the worlds":{worldsword:[["Sword of the fire legion","Sword of the long winter","Sword of the old forest","Sickle of the sun kings","Tooth of the deep","Sword of the white city","Sword of the last night"],"2222222",[.15,.17,.16,.15,.17,.15,.19]],worldshield:[["Shield of the fire legion","Shield of the long winter","Shield of the old forest","Shield of the sun kings","Star of the deep","Shield of the white city","Shield of the last night"],"2222222"],worldhelmet:[["Helmet of the fire legion","Helmet of the long winter","Helmet of the old forest","Crown cloth of the sun kings","Horned crown of the deep","Helmet of the white city","Helmet of the last night"],"2222222"]},"Bows and shields":{bow:[dt("Bow",At),"0123"],crossbow:[dt("Crossbow",At),"0123"],quiver:[dt("Quiver",At).slice(0,3),"012"],arrows:[["Arrows","Fire arrows","Golden arrows","Starlit arrows"],"0123"],buckler:[dt("Buckler",At).slice(0,3),"012"],roundshield:[dt("Round shield",At),"0123"],kiteshield:[["Militia kite shield","Tower on blue","Griffin shield","Starlit kite shield"],"0123"],towershield:[dt("Tower shield",At).slice(0,3),"012"]},Armour:{helmet:[dt("Helmet",At),"0123"],shoulders:[dt("Shoulder plates",At),"0123"],chest:[dt("Chest armour",At),"0123"],gauntlets:[dt("Gauntlets",At),"0123"],belt:[dt("Belt",At),"0123"],boots:[dt("Boots",At),"0123"],cloak:[["Traveller's cloak","Knight's cloak","Cloak of the realm","Starlit cloak"],"0123"],robe:[["Robe of a student","Robe of a mage","Robe of a high mage","Starlit robe"],"0123"],armourstand:[dt("Armour on a stand",["Militia #","Knight's #","#, of the realm","Starlit #"]),"0123"]},Jewels:{ring:[dt("Ring",wa),"0123"],amulet:[dt("Amulet",wa),"0123"],bracelet:[dt("Bracelet",wa).slice(0,3),"012"],brooch:[dt("Brooch",wa).slice(0,3),"012"],circlet:[dt("Circlet",wa),"0123"],focus:[["Focus stone","Rare focus stone","Great focus stone","Starlit focus stone"],"0123"]},Treasure:{coin:[["Copper coin","Silver coin","Gold coin"],"012"],coinstack:[["Stacks of copper","Stacks of silver","Stacks of gold"],"012"],coinpile:[["A few coins","Pile of coins","Heap of coins","Hoard"],"0123"],dropbag:[["Linen bundle","Leather bag","Violet sack","Black steel case"],"0123"],purse:[["Linen purse","Leather purse","Full velvet purse"],"012"],gemstone:[["Ruby","Emerald","Sapphire","Amethyst","Amber","Diamond"],"111112"],gempile:[["Three gems","Handful of gems","Heap of gems"],"012"],chestbase:[["Wooden chest","Steel chest","Golden chest","Starlit chest"],"0123"],chestlid:[["Lid of the wooden chest","Lid of the steel chest","Lid of the golden chest","Lid of the starlit chest"],"0123"],chestfill:[["Coins in a chest","Coins and gems in a chest"],"01"],key:[["Iron key","Silver key","Golden key","Starlit key"],"0123"],keyring:[["Keys of the guard"],"0"]},"Potions and books":{potion:[["Healing potion","Mana potion","Bottle of poison","Potion of strength","Potion of magic","Great healing potion"],"001123"],vial:[["Antidote","Vial of ice","Fire oil"],"011"],scroll:[["Scroll","Sealed scroll","Golden scroll","Starlit scroll"],"0123"],book:[["Worn book","Blue book","Red book with a ruby","Book with the crystal eye","Herb book","Star book"],"012302"],openbook:[["Open notes","Open herb book","Open spell book"],"012"],map:[["Folded sketch","Treasure map","Map of the realm"],"012"]},Relics:{relic:[["Lodestone","Golden tooth","Warm ember","Light boots","Whetstone","Raven feather","Wolf fang","War drum","Iron thorn","Comet heel","Glass crown","Broken clock","Powder heart","Phoenix ash","Crown of the sun"],"000001111122223"]},"Quest objects":{letter:[["Letter with a seal","Burnt letter","Order of the king"],"012"],brokensword:[["Rusty broken sword","Sword of the old hero"],"03"],warhorn:[["Ox horn","Silver war horn","Dragon horn"],"012"],compass:[["Compass","Spirit compass"],"02"],dragonegg:[["Green dragon egg","Ice dragon egg","Fire dragon egg","Black dragon egg"],"1223"],runestone:[["Rune stone of the way","Rune stone of water","Rune stone of the tree","Rune stone of the moon","Rune stone of blood","Rune stone of the sun"],"111111"],keystone:[["First keystone","Second keystone","Third keystone"],"222"],hourglass:[["Hourglass","Golden hourglass"],"02"],bell:[["Bronze bell","Ghost bell"],"02"],idol:[["Stone frog","Sun cat","Night owl"],"012"],chalice:[["Wooden cup","Silver chalice","Golden chalice","Starlit chalice"],"0123"],mask:[["Mask of the forest","Bone mask","Face of the king","Steel mask"],"0123"],orb:[["Glass ball","Dragon orb","Violet orb"],"012"],lantern:[["Lantern","Firefly lantern","Ghost lantern"],"012"],skull:[["Old skull","Skull with a candle","Crowned skull"],"002"],instrument:[["Lute","Flute","Elven harp","Small drum"],"0020"],spyglass:[["Spyglass"],"1"],flag:[["Blue flag","Red flag","Torn enemy flag"],"000"]},Materials:{ore:[["Iron ore","Copper ore","Silver ore","Gold ore","Sky crystal ore","Blood stone ore"],"001223"],ingot:[["Iron ingot","Copper ingot","Silver ingot","Gold ingot",`${Om} ingot`],"00123"],ingots:[["Iron ingots","Copper ingots","Silver ingots","Gold ingots",`${Om} ingots`],"00123"],coal:[["Coal","Spirit coal"],"02"],herb:[["Healing leaf","Star flower","Blood flower","Sun herb","Moon bell","Night shade","Frost leaf","Spirit grass"],"01112223"],mushroom:[["Brown mushroom","Red mushroom","Glowing mushroom","Poison mushroom"],"0021"],root:[["Mandrake","Fire root","Seeds"],"210"],hide:[["Deer hide","Wolf hide","Bear hide","Dragon hide"],"0123"],leather:[["Leather","Black leather","Dragon leather"],"013"],cloth:[["Linen","Blue wool","Red wool","Violet silk","Green cloth","Moon silk"],"000203"],thread:[["Wool","Golden thread","Spider silk","Rope"],"0210"],timber:[["Logs","Boards","Ironwood","Moonwood"],"0013"],claw:[["Wolf claws","Snake fang","Demon claw"],"012"],scales:[["Lizard scales","Deep scales","Dragon scales","Black dragon scales"],"0123"],bones:[["Bones","Bundle of bones","Rib with runes"],"002"],plume:[["Eagle feather","Raven plume","Phoenix feather","Spirit feather"],"0123"],essence:[["Essence of fire","Essence of frost","Essence of the forest","Essence of light","Essence of dark","Essence of the storm"],"222222"],dust:[["Bone meal","Gem dust","Star dust"],"013"],nails:[["Nails","Rings and rivets"],"00"],clothscrap:[["Bandage","Torn cloak"],"00"]},Signs:{goodsign:[["Shield","Strong","Quick","Healing","More magic","Spells return faster","Safe from fire","Safe from ice","Hidden","Lucky","Thorns","Life from hits","Rage","Blessed","Iron skin","Second life"],"0"],badsign:[["Poison","Burning","Frozen","Shocked","Bleeding","Stunned","Cursed","Slow","Weak","Broken armour","Blind","No spells","Held by roots","Marked","Fear","Doom"],"0"],placesign:[["Town","Shop","Inn","Smith","New quest","Finished quest","Chest here","Boss","Fight","Dungeon","Waystone","Portal","Danger","Locked","Harbour","Camp","Buried treasure","You fell here"],"0"],countsign:[["Health","Magic","Breath","Experience","Fallen enemies","Streak","Light to learn skills","Goal"],"0"]}},xs=Object.keys(zm),Bm=new Set(["worldsword_a","worldsword_b","worldsword_c","worldsword_d","worldsword_e","worldsword_f","worldsword_g","worldshield_b","worldhelmet_g","staff_c"]),Lw=new Set([..."abcdefghijklmno"].map(s=>`relic_${s}`).concat("ring_d","focus_d",[..."abcd"].flatMap(s=>[`chestbase_${s}`,`chestlid_${s}`]),"chestfill_a","chestfill_b",...Object.entries({dropbag:"abcd",purse:"abc",coin:"abc",coinpile:"abcd",coinstack:"abc",gemstone:"abcdef",gempile:"abc",amulet:"abcd",brooch:"abc"}).flatMap(([s,e])=>[...e].map(t=>`${s}_${t}`)))),Yi=Object.entries(zm).flatMap(([s,e])=>Object.entries(e).flatMap(([t,[n,i,r,a]])=>n.map((o,c)=>{let l="abcdefghijklmnopqr"[c],h=`${t}_${l}`;return{id:h,name:o,kind:t,variant:l,sort:s,rank:+(i[c]??i[0]),fine:Bm.has(h)||Lw.has(h),part:Bm.has(h)?null:`gear_${t}fine_${l}`,icon:`assets/gear/${h}.webp`,hold:r?.[c],hold2:a?.[c]}}))),fu={hinge:[0,.5,-.3],open:-1.9,fill:[0,.3,0]};function Hm(s,e=0){let t=(i,r)=>{let{fine:a,part:o}=Yi.find(c=>c.id===i);return{...a?{fine:i}:{part:o},...r}};if(s.kind!=="chestbase")return[t(s.id)];let n=[t(s.id),t(`chestlid_${s.variant}`,{lid:!0,at:fu.hinge,turn:fu.open*e})];return e>0&&n.push(t(`chestfill_${s.rank>1?"b":"a"}`,{at:fu.fill})),n}function pu(s,e){if(e===cp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===da||e===$o){let t=s.getIndex();if(t===null){let a=[],o=s.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===da)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Xn=class extends pi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new _u(t)}),this.register(function(t){return new wu(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new Iu(t)}),this.register(function(t){return new Lu(t)}),this.register(function(t){return new Su(t)}),this.register(function(t){return new Eu(t)}),this.register(function(t){return new Tu(t)}),this.register(function(t){return new Au(t)}),this.register(function(t){return new vu(t)}),this.register(function(t){return new Ru(t)}),this.register(function(t){return new Mu(t)}),this.register(function(t){return new Pu(t)}),this.register(function(t){return new Cu(t)}),this.register(function(t){return new xu(t)}),this.register(function(t){return new Du(t)}),this.register(function(t){return new Nu(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Vi.extractUrlBase(e);a=Vi.resolveURL(l,this.path)}else a=Vi.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new la(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Xm){try{a[He.KHR_BINARY_GLTF]=new Fu(e)}catch(u){i&&i(u);return}r=JSON.parse(a[He.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Gu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case He.KHR_MATERIALS_UNLIT:a[u]=new yu;break;case He.KHR_DRACO_MESH_COMPRESSION:a[u]=new Uu(r,this.dracoLoader);break;case He.KHR_TEXTURE_TRANSFORM:a[u]=new Ou;break;case He.KHR_MESH_QUANTIZATION:a[u]=new Bu;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function Dw(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var He={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},xu=class{constructor(e){this.parser=e,this.name=He.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new ie(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Ft);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Gn(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Xo(h),l.distance=u;break;case"spot":l=new qo(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,yi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},yu=class{constructor(){this.name=He.KHR_MATERIALS_UNLIT}getMaterialType(){return Tt}extendParams(e,t,n){let i=[];e.color=new ie(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Ft),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Dt))}return Promise.all(i)}},vu=class{constructor(e){this.parser=e,this.name=He.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},_u=class{constructor(e){this.parser=e,this.name=He.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new pe(o,o)}return Promise.all(r)}},wu=class{constructor(e){this.parser=e,this.name=He.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Mu=class{constructor(e){this.parser=e,this.name=He.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},Su=class{constructor(e){this.parser=e,this.name=He.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new ie(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Ft)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Dt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},Eu=class{constructor(e){this.parser=e,this.name=He.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},Tu=class{constructor(e){this.parser=e,this.name=He.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new ie().setRGB(o[0],o[1],o[2],Ft),Promise.all(r)}},Au=class{constructor(e){this.parser=e,this.name=He.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Ru=class{constructor(e){this.parser=e,this.name=He.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new ie().setRGB(o[0],o[1],o[2],Ft),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Dt)),Promise.all(r)}},Cu=class{constructor(e){this.parser=e,this.name=He.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},Pu=class{constructor(e){this.parser=e,this.name=He.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},ku=class{constructor(e){this.parser=e,this.name=He.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Iu=class{constructor(e){this.parser=e,this.name=He.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Lu=class{constructor(e){this.parser=e,this.name=He.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Du=class{constructor(e){this.name=He.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},Nu=class{constructor(e){this.name=He.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==Sn.TRIANGLES&&l.mode!==Sn.TRIANGLE_STRIP&&l.mode!==Sn.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let m of u){let b=new Se,g=new T,p=new Ke,v=new T(1,1,1),_=new Fo(m.geometry,m.material,d);for(let y=0;y<d;y++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,y),c.SCALE&&v.fromBufferAttribute(c.SCALE,y),_.setMatrixAt(y,b.compose(g,p,v));for(let y in c)if(y==="_COLOR_0"){let P=c[y];_.instanceColor=new us(P.array,P.itemSize,P.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&m.geometry.setAttribute(y,c[y]);ht.prototype.copy.call(_,m),this.parser.assignFinalMaterial(_),f.push(_)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Xm="glTF",Ma=12,Vm={JSON:1313821514,BIN:5130562},Fu=class{constructor(e){this.name=He.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ma),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Xm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Ma,r=new DataView(e,Ma),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===Vm.JSON){let l=new Uint8Array(e,Ma+a,o);this.content=n.decode(l)}else if(c===Vm.BIN){let l=Ma+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Uu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=He.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=Hu[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Hu[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Cr[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let m in f.attributes){let b=f.attributes[m],g=c[m];g!==void 0&&(b.normalized=g)}u(f)},o,l,Ft,d)})})}},Ou=class{constructor(){this.name=He.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Bu=class{constructor(){this.name=He.KHR_MESH_QUANTIZATION}},_c=class extends Bi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,m=e*l,b=m-l,g=-2*f+3*d,p=f-d,v=1-g,_=p-d+u;for(let y=0;y!==o;y++){let P=a[b+y+o],E=a[b+y+c]*h,R=a[m+y+o],k=a[m+y]*h;r[y]=v*P+_*E+g*R+p*k}return r}},Nw=new Ke,zu=class extends _c{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return Nw.fromArray(r).normalize().toArray(r),r}},Sn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Cr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Gm={9728:jt,9729:zt,9984:Lh,9985:Kr,9986:js,9987:Dn},Wm={33071:ii,33648:ea,10497:Fi},mu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Hu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ki={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Fw={CUBICSPLINE:void 0,LINEAR:rr,STEP:sr},gu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Uw(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Yt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:vn})),s.DefaultMaterial}function ys(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function yi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Ow(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function Bw(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function zw(s){let e,t=s.extensions&&s.extensions[He.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+bu(t.attributes):e=s.indices+":"+bu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+bu(s.targets[n]);return e}function bu(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Vu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Hw(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Vw=new Se,Gu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Dw,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?this.textureLoader=new Wo(this.options.manager):this.textureLoader=new jo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new la(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return ys(r,o,i),yi(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[He.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(Vi.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=mu[i.type],o=Cr[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new Fe(l,a,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=mu[i.type],l=Cr[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,b,g;if(f&&f!==u){let p=Math.floor(d/f),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,_=t.cache.get(v);_||(b=new l(o,p*f,i.count*f/h),_=new Oi(b,f/h),t.cache.add(v,_)),g=new li(_,c,d%f/h,m)}else o===null?b=new l(i.count*c):b=new l(o,d,i.count*c),g=new Fe(b,c,m);if(i.sparse!==void 0){let p=mu.SCALAR,v=Cr[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,P=new v(a[1],_,i.sparse.count*p),E=new l(a[2],y,i.sparse.count*c);o!==null&&(g=new Fe(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let R=0,k=P.length;R<k;R++){let M=P[R];if(g.setX(M,E[R*c]),c>=2&&g.setY(M,E[R*c+1]),c>=3&&g.setZ(M,E[R*c+2]),c>=4&&g.setW(M,E[R*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=Gm[d.magFilter]||zt,h.minFilter=Gm[d.minFilter]||Dn,h.wrapS=Wm[d.wrapS]||Fi,h.wrapT=Wm[d.wrapT]||Fi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==jt&&h.minFilter!==zt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=i.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let m=d;t.isImageBitmapLoader===!0&&(m=function(b){let g=new Nt(b);g.needsUpdate=!0,d(g)}),t.load(Vi.resolveURL(u,r.path),m,void 0,f)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),yi(u,a),u.userData.mimeType=a.mimeType||Hw(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[He.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[He.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[He.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new ca,on.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new oa,on.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Yt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[He.KHR_MATERIALS_UNLIT]){let u=i[He.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new ie(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Ft),o.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,Dt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=_t);let h=r.alphaMode||gu.OPAQUE;if(h===gu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===gu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Tt&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new pe(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Tt&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Tt){let u=r.emissiveFactor;o.emissive=new ie().setRGB(u[0],u[1],u[2],Ft)}return r.emissiveTexture!==void 0&&a!==Tt&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Dt)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),yi(u,r),t.associations.set(u,{materials:e}),r.extensions&&ys(i,u,r),u})}createUniqueName(e){let t=lt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[He.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return qm(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=zw(l),u=i[h];if(u)a.push(u.promise);else{let d;l.extensions&&l.extensions[He.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=qm(new at,l,t),i[h]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?Uw(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,m=h.length;f<m;f++){let b=h[f],g=a[f],p,v=l[f];if(g.mode===Sn.TRIANGLES||g.mode===Sn.TRIANGLE_STRIP||g.mode===Sn.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new ur(b,v):new ze(b,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Sn.TRIANGLE_STRIP?p.geometry=pu(p.geometry,$o):g.mode===Sn.TRIANGLE_FAN&&(p.geometry=pu(p.geometry,da));else if(g.mode===Sn.LINES)p=new Bo(b,v);else if(g.mode===Sn.LINE_STRIP)p=new fr(b,v);else if(g.mode===Sn.LINE_LOOP)p=new zo(b,v);else if(g.mode===Sn.POINTS)p=new Ho(b,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&Bw(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),yi(p,r),g.extensions&&ys(i,p,g),t.assignFinalMaterial(p),u.push(p)}for(let f=0,m=u.length;f<m;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&ys(i,u[0],r),u[0];let d=new Vt;r.extensions&&ys(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new St(Gi.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new lr(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),yi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let d=new Se;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new dr(o,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],m=i.samplers[f.sampler],b=f.target,g=b.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,v=i.parameters!==void 0?i.parameters[m.output]:m.output;b.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",v)),l.push(m),h.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],m=u[2],b=u[3],g=u[4],p=[];for(let v=0,_=d.length;v<_;v++){let y=d[v],P=f[v],E=m[v],R=b[v],k=g[v];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let M=n._createAnimationTracks(y,P,E,R,k);if(M)for(let x=0;x<M.length;x++)p.push(M[x])}return new Go(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Vw)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new aa:l.length>1?h=new Vt:l.length===1?h=l[0]:h=new ht,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),yi(h,r),r.extensions&&ys(n,h,r),r.matrix!==void 0){let u=new Se;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Vt;n.name&&(r.name=i.createUniqueName(n.name)),yi(r,n),n.extensions&&ys(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof on||d instanceof Nt)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,c=[];Ki[r.path]===Ki.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(o);let l;switch(Ki[r.path]){case Ki.weights:l=ui;break;case Ki.rotation:l=di;break;case Ki.position:case Ki.scale:l=fi;break;default:n.itemSize===1?l=ui:l=fi;break}let h=i.interpolation!==void 0?Fw[i.interpolation]:rr,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let m=new l(c[d]+"."+Ki[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),a.push(m)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Vu(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof di?zu:_c;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Gw(s,e,t){let n=e.attributes,i=new Rt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new T(c[0],c[1],c[2]),new T(l[0],l[1],l[2])),o.normalized){let h=Vu(Cr[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new T,c=new T;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let b=Vu(Cr[d.componentType]);c.multiplyScalar(b)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new sn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function qm(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){s.setAttribute(o,c)})}for(let a in n){let o=Hu[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return Ve.workingColorSpace!==Ft&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ve.workingColorSpace}" not supported.`),yi(s,e),Gw(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Ow(s,e.targets,t):s})}var Sa=(function(){"use strict";var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?e:s,r,a=WebAssembly.instantiate(o(i),{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var v=new Uint8Array(p.length),_=0;_<p.length;++_){var y=p.charCodeAt(_);v[_]=y>96?y-97:y>64?y-39:y+4}for(var P=0,_=0;_<p.length;++_)v[P++]=v[_]<60?n[v[_]]:(v[_]-60)*64+v[++_];return v.buffer.slice(0,P)}function c(p,v,_,y,P,E){var R=r.exports.sbrk,k=_+3&-4,M=R(k*y),x=R(P.length),C=new Uint8Array(r.exports.memory.buffer);C.set(P,x);var F=p(M,_,y,x,P.length);if(F==0&&E&&E(M,k,y),v.set(C.subarray(M,M+_*y)),R(M-R(0)),F!=0)throw new Error("Malformed buffer data: "+F)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(p){var v={object:new Worker(p),pending:0,requests:{}};return v.object.onmessage=function(_){var y=_.data;v.pending-=y.count,v.requests[y.id][y.action](y.value),delete v.requests[y.id]},v}function m(p){for(var v="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(o(i))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+c.toString()+g.toString(),_=new Blob([v],{type:"text/javascript"}),y=URL.createObjectURL(_),P=0;P<p;++P)u[P]=f(y);URL.revokeObjectURL(y)}function b(p,v,_,y,P){for(var E=u[0],R=1;R<u.length;++R)u[R].pending<E.pending&&(E=u[R]);return new Promise(function(k,M){var x=new Uint8Array(_),C=d++;E.pending+=p,E.requests[C]={resolve:k,reject:M},E.object.postMessage({id:C,count:p,size:v,source:x,mode:y,filter:P},[x.buffer])})}function g(p){a.then(function(){var v=p.data;try{var _=new Uint8Array(v.count*v.size);c(r.exports[v.mode],_,v.count,v.size,v.source,r.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:_},[_.buffer])}catch(y){self.postMessage({id:v.id,count:v.count,action:"reject",value:y})}})}return{ready:a,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,v,_,y,P){c(r.exports.meshopt_decodeVertexBuffer,p,v,_,y,r.exports[l[P]])},decodeIndexBuffer:function(p,v,_,y){c(r.exports.meshopt_decodeIndexBuffer,p,v,_,y)},decodeIndexSequence:function(p,v,_,y){c(r.exports.meshopt_decodeIndexSequence,p,v,_,y)},decodeGltfBuffer:function(p,v,_,y,P,E){c(r.exports[h[P]],p,v,_,y,r.exports[l[E]])},decodeGltfBufferAsync:function(p,v,_,y,P){return u.length>0?b(p,v,_,h[y],l[P]):a.then(function(){var E=new Uint8Array(p*v);return c(r.exports[h[y]],E,p,v,_,r.exports[l[P]]),E})}}})();var jm={Int8Array,Uint8Array,Int16Array,Uint16Array,Uint32Array,Float32Array},Ym=s=>s[0]===31&&s[1]===139;function Ww(s,e,{type:t,size:n,stride:i,count:r,code:a,scale:o,planes:c}){let l=jm[t],h=new l(r*i);for(let u=0;u<n;u++){if(a==="plain"){for(let b=0,g=u;b<r;b++,g+=i)h[g]=s[e+b];e+=r;continue}let d=0,f=1/o,m=e+r;if(c===1)for(let b=0,g=u;b<r;b++,g+=i){let p=s[e+b];d+=p>>>1^-(p&1),h[g]=d*f}else if(c===2)for(let b=0,g=u;b<r;b++,g+=i){let p=s[e+b]|s[m+b]<<8;d+=p>>>1^-(p&1),h[g]=d*f}else for(let b=0,g=u;b<r;b++,g+=i){let p=0;for(let v=0;v<c;v++)p|=s[e+v*r+b]<<8*v;d+=p>>>1^-(p&1),h[g]=d*f}e+=r*c}return{out:h,at:e}}async function qw(s){let e=new Blob([s]).stream().pipeThrough(new DecompressionStream("gzip"));return new Uint8Array(await new Response(e).arrayBuffer())}async function Km(s,e){let[t]=await Promise.all([qw(s),e.ready]),n=new DataView(t.buffer).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(t.subarray(4,4+n)));if(i.form!==1)throw new Error(`a dense model file of the unknown form ${i.form}`);let r=new Map,a=4+n;for(let o of i.meshes){let c=new at;for(let m of o.attributes){let b=Ww(t,a,m);a=b.at,c.setAttribute(m.name,m.stride===m.size?new Fe(b.out,m.size,m.normalized):new li(new Oi(b.out,m.stride),m.size,0,m.normalized))}let{count:l,bytes:h,type:u,mode:d}=o.index,f=new jm[u](l);e.decodeGltfBuffer(new Uint8Array(f.buffer),l,f.BYTES_PER_ELEMENT,t.subarray(a,a+h),d),a+=h,c.setIndex(new Fe(f,1)),c.boundingBox=new Rt(new T(...o.low),new T(...o.high)),c.boundingSphere=new sn(c.boundingBox.getCenter(new T),o.radius),r.set(o.name,c)}return r}var Zm={break:{from:"common",colours:{crystal:11130590,magic:12033279},glow:{crystal:.2,magic:.7}},use:{from:"common",colours:{crystal:11986608,magic:13168778},glow:{crystal:.4,magic:1.3}}};var $m={cave:{from:"caves",wind:0,colours:{stone:10521990,trim:9075324,pale:13482406,bark:7032124,wood:9069648,leaf:6266748,leaf2:9684634}},icecave:{from:"frost",wind:0,coverAmount:.35,colours:{stone:8229812,trim:6255510,pale:14543092,crystal:10801902,water:9422052}},lavacave:{from:"fire",wind:0,coverAmount:0,colours:{stone:5195083,trim:4011583,pale:8745076,water:16742948,ember:16756810},glow:{water:.9}},seacave:{from:"common",wind:0,colours:{stone:9411220,trim:7307138,pale:14866104,earth:14469018,leaf:5082986,leaf2:8829034,water:5222580,flower:15239800,crystal:12576988},glow:{crystal:.3}}};var Jm={clock:{from:"castle",colours:{stone:12037282,trim:8748422,pale:15919574,wood:7292472,bark:5387824,iron:4015201,gold:11959608,cloth:8201280,cloth2:3100498,leaf:6261346,leaf2:10138988,earth:7825759,crystal:13903944,magic:16773324,roof:8007496,paper:15392708,bone:15129800,gap:2500664,ember:16770736,fire:16769162,plaster:14865858,flower:12606066,water:13598492,leather:9065012},shade:5919366,glow:{crystal:.35,water:.5,ember:.62,magic:1.1}}};var Qm={coast:{from:"fantasy",colours:{stone:14274493,trim:12168346,pale:15788246,roof:12870463,cloth:13129018,cloth2:3112858,leaf:6265432,leaf2:10796898,earth:13217148,water:6273224,crystal:9429208,magic:10481888},shade:8357556}};var e0={deep:{from:"caves",colours:{stone:9274518,trim:7169664,pale:13616328,wood:8018508,bark:7032124,gold:14726762,crystal:16046532,magic:16771264,leaf:6986376,leaf2:10273956,flower:15119560,earth:8221312,water:7317684},glow:{crystal:.3,magic:1},shade:4998776},deeplava:{from:"fire",wind:0,coverAmount:0,colours:{stone:7759468,trim:6049880,pale:10652296,water:16742948,ember:16756810},glow:{water:.9}}};var t0={dungeon:{from:"common",colours:{stone:9408671,trim:7632266,pale:12828603,plaster:11905694,roof:5592686,gap:3618378,earth:7299680,wood:8213568,bark:6244932,leather:9067582,iron:4475488,gold:13803596,bone:14668732,cloth:9383732,cloth2:4866936,leaf:6260064,leaf2:8823912,water:5017484,crystal:11111664,magic:16765066},glow:{crystal:.5},shade:5920912}};var n0={fen:{from:"common",colours:{stone:8227462,trim:6187888,pale:12173476,wood:8546650,bark:6247759,iron:4081746,gold:11573838,cloth:8208472,cloth2:8684874,leaf:5535834,leaf2:9610322,earth:5722436,crystal:9097432,fire:16758874,magic:9100524,roof:6050920,bone:13815218,gap:3422774,ember:16763008,plaster:12367e3,flower:12089500,water:4151888,leather:9205840},glow:{magic:1.2,crystal:.5},shade:4874360,cover:7637326,coverAmount:.35}};var i0={fleet:{from:"common",colours:{stone:12166798,trim:9402984,pale:15918278,wood:11040848,bark:8017216,iron:4868696,gold:15250256,cloth:11022918,cloth2:15785920,leaf:6265448,leaf2:10798184,earth:14203016,crystal:8839376,fire:16756800,magic:8843480,roof:3112838,bone:16050384,gap:4208714,ember:16762992,plaster:15785144,flower:15235720,water:6078660,leather:13146718},glow:{magic:1.1,crystal:.35},shade:8022676}};var s0={harvest:{from:"common",colours:{leaf:13127722,leaf2:15771708,earth:10122312,stone:11050124,trim:8747632,pale:14997176,roof:10111538,cloth:12071466,cloth2:14721082,wood:9067582,bark:6965818,flower:15251516,gold:15118410},shade:8021128}};var r0={peak:{from:"castle",colours:{stone:10725022,trim:8225919,pale:14473416,wood:8017216,bark:7165510,iron:5798508,gold:14857045,cloth:13121327,cloth2:15852742,leaf:4161368,leaf2:8828262,earth:9402976,crystal:12050639,magic:14283484,water:9424843,ember:16769958,fire:16769184,flower:16099768,roof:3108715,paper:16116948,bone:15327178,gap:3883847,plaster:15853782,leather:12071979},shade:6254486,glow:{crystal:.2,ember:.75,magic:.8}},redrock:{from:"desert",colours:{stone:12872010,trim:10505274,pale:14916204,wood:8738874,bark:8414030,iron:5523276,gold:14724428,cloth:3107468,cloth2:15786692,leaf:8360264,leaf2:14268506,earth:13601368,water:6271912,ember:16769700,fire:16768924,flower:14832959,roof:12160334,paper:15852479,bone:15787212,gap:5909552,plaster:15718064,leather:11563070},cover:13995868,coverAmount:.35,shade:8803452,glow:{ember:.75}}};var a0={keep:{from:"tavern",colours:{wood:9066040,bark:6044206,cloth:2899054,cloth2:10235708,leather:12159576,crystal:10473688,gold:15117900,pale:15130576},glow:{crystal:.12}}};var o0={magic:{from:"castle",colours:{stone:8749224,trim:6446730,pale:14472938,wood:7622746,bark:6244952,iron:4211551,gold:14462558,cloth:6238854,cloth2:3113598,leaf:6265478,leaf2:10473640,earth:7432840,crystal:11831538,magic:8253644,water:5230510,ember:16768154,fire:16769184,flower:14267122,roof:5325962,paper:15787208,bone:14735052,gap:3288654,plaster:13157084,leather:9064266},shade:6182552,glow:{crystal:.4,magic:1.3,water:.55,ember:.9}},jungle:{from:"castle",colours:{stone:10003080,trim:7635052,pale:13882030,wood:9397568,bark:8150854,iron:4871e3,gold:14988876,cloth:12861487,cloth2:2199432,leaf:3837772,leaf2:9685058,earth:8281922,crystal:5230756,magic:13037690,water:4176040,ember:16766088,fire:16765040,flower:15884430,roof:12096334,paper:15129774,bone:14867132,gap:2901056,plaster:14272144,leather:10512956},cover:7907396,coverAmount:.6,shade:4354156,glow:{crystal:.3,magic:1.1,ember:.9}},skyland:{from:"castle",colours:{stone:13026502,trim:9937848,pale:15986662,wood:11106898,bark:8807502,iron:5002864,gold:15514962,cloth:14967898,cloth2:15782016,leaf:7057512,leaf2:11983730,earth:10255716,crystal:10676444,magic:16773296,water:9624812,ember:16768922,fire:16768138,flower:16751796,roof:4164764,paper:15919308,bone:15524562,gap:5923972,plaster:16050900,leather:11564106},shade:8029884,glow:{crystal:.3,magic:1.1}},prism:{from:"castle",colours:{stone:7301776,trim:5657208,pale:15130610,wood:9071240,bark:7166592,iron:4606056,gold:15253626,cloth:11026558,cloth2:4165526,leaf:8288460,leaf2:15377622,earth:12168902,crystal:15763392,magic:16773316,water:7659474,ember:16769712,fire:16769200,flower:12031231,roof:6113938,paper:15788252,bone:15261418,gap:3814752,plaster:14208742,leather:9724028},shade:6970532,glow:{crystal:.42,water:.4,flower:.4,magic:1.1}}};var Wu=(s,e,t)=>({from:s,colours:{pale:e},shade:t,coverAmount:0}),c0={mark:{from:"common",colours:{cloth2:11888442,leather:13146700}},marksnow:Wu("frost",15660026,9410500),marksand:Wu("desert",15320972,9396102),markash:Wu("fire",9273216,5916248)};var l0={mine:{from:"common",colours:{bark:7032124,trim:8157828}}};var h0={moon:{from:"castle",colours:{stone:9406644,trim:6972308,pale:15394036,wood:9069684,bark:8155288,iron:4868720,gold:15777888,cloth:12605066,cloth2:4165532,leaf:10135256,leaf2:14672118,earth:10327229,crystal:15768264,magic:16771496,water:9233626,ember:16768154,fire:16768160,flower:16037084,roof:5069478,paper:15919316,bone:15261930,gap:3880548,plaster:14472426,leather:9724028},shade:6051492,glow:{crystal:.45,magic:1.1,water:.4,flower:.25}}};var u0={elf:{from:"castle",colours:{stone:13883080,trim:10728356,pale:15986400,wood:13809551,bark:11045746,iron:6053744,gold:14467188,cloth:7166374,cloth2:4891538,leaf:5937768,leaf2:11784328,earth:9405544,crystal:11856082,magic:12120780,roof:4033657,paper:15853775,bone:15525072,gap:4871524,ember:16769952,fire:16768912,plaster:15854039,flower:15976930,water:8176836,leather:9728090},shade:6583462},dwarf:{from:"castle",colours:{stone:9275282,trim:6446704,pale:13024174,wood:7621174,bark:5716529,iron:4935003,gold:13996865,cloth:10366773,cloth2:3101296,leaf:6063190,leaf2:9414745,earth:7825244,crystal:15970380,magic:16765562,roof:5020292,paper:14930606,bone:14471096,gap:3617599,ember:16759130,plaster:12098948,flower:14196810,water:5936036,leather:8737338},shade:6050952},orc:{from:"castle",colours:{stone:9207408,trim:6576723,pale:13153943,wood:6703418,bark:5126706,iron:5523532,gold:11564607,cloth:11088680,cloth2:13802560,leaf:8358474,leaf2:11118167,earth:9069640,crystal:14176314,magic:16756820,roof:11565904,paper:14468247,bone:15391933,gap:3352877,ember:16751938,plaster:11767144,flower:12864048,water:7311226,leather:9198139},shade:6572664},gnome:{from:"castle",colours:{stone:13352102,trim:10456192,pale:16050126,wood:11235653,bark:8279099,iron:5726842,gold:14260802,cloth:13981501,cloth2:3837606,leaf:6463570,leaf2:10930518,earth:10125150,crystal:8181952,magic:16766556,roof:7362980,paper:15918013,bone:15260870,gap:4866648,ember:16765554,plaster:16114102,flower:16038206,water:3904933,leather:13202996},shade:7364768}};var d0={rot:{from:"fantasy",colours:{stone:15129814,trim:13352128,pale:16314602,leaf:6265430,leaf2:10931052,flower:16168140,cloth:16169164,cloth2:11901656,earth:10257524,water:10149056,roof:14860142,crystal:14217416,magic:16773304,bark:8019024,leather:8366172},shade:10125492},rotflesh:{from:"common",colours:{stone:7299200,trim:4996960,pale:11047088,wood:5521486,bark:4599884,iron:2893368,gold:10123364,cloth:9184336,cloth2:4597852,leaf:7089240,leaf2:11028600,earth:6574174,crystal:14700684,fire:16738972,magic:16734872,roof:4469340,bone:14469840,gap:2629172,ember:16746160,plaster:9855102,flower:13130378,water:9182280,leather:9063020},glow:{magic:1.5,crystal:.55,water:.4},shade:5519484}};var f0={swamp:{from:"common",colours:{stone:8884623,trim:6845050,pale:12830888,wood:9729626,bark:7298902,iron:4673628,gold:11573838,cloth:9061976,cloth2:9210442,leaf:5668954,leaf2:10333262,earth:7234640,crystal:12114026,fire:15134842,magic:13168752,roof:6642290,bone:14209716,gap:3949118,ember:15261834,plaster:13616032,flower:12745370,water:5599310,leather:10521178},glow:{magic:1.2,crystal:.5},shade:5203072,cover:8361040,coverAmount:.3},reef:{from:"common",colours:{stone:9412772,trim:7176848,pale:15129796,wood:10122840,bark:7296840,iron:4477023,gold:14856268,cloth:11546680,cloth2:2895936,leaf:4168312,leaf2:9422944,earth:14862484,crystal:8380624,fire:16756800,magic:8384728,roof:4161414,bone:15787212,gap:3950176,ember:16761962,plaster:15259832,flower:15761272,water:5028032,leather:12622434},glow:{magic:1.1,crystal:.35},shade:5927065},blight:{from:"common",colours:{stone:9076626,trim:6839412,pale:12167864,wood:6967384,bark:6176594,iron:4208972,gold:11042908,cloth:9184324,cloth2:4860508,leaf:8139856,leaf2:11553896,earth:7627374,crystal:14700668,fire:16738964,magic:16734860,roof:4996188,bone:14470340,gap:3352124,ember:16746148,plaster:11040900,flower:13130362,water:9182268,leather:10115686},glow:{magic:1.5,crystal:.55,water:.35},shade:6045568}};var p0={shop:{from:"common",colours:{wood:9069128,leather:11564874,roof:10310722,bark:7163970,water:11126473,flower:9590712}}};var m0={town:{from:"common",colours:{pale:14735042}},home:{from:"tavern",colours:{crystal:11848668}}};var g0={travel:{from:"common",colours:{stone:10723748,trim:8552588,pale:15129800,wood:9855551,bark:6308924,iron:4608105,gold:14262858,cloth:3105904,cloth2:10238784,roof:5069426,earth:9073760,leather:11565386,gap:4143692,plaster:14470580},shade:6446226}};var b0={war:{from:"common",colours:{stone:10132130,trim:7829642,pale:13616824,wood:8017476,bark:5915968,iron:4409952,gold:13081164,cloth:9318202,cloth2:3820152,roof:5919080,earth:8416346,leaf:6719578,leaf2:9676898,leather:10121036,gap:3881032,plaster:13483950},shade:6314640}};var x0={warfield:{from:"common",colours:{stone:11050900,trim:8747898,pale:14076082,wood:8215108,bark:6244414,iron:4672096,gold:13081164,cloth:10629674,cloth2:3429786,roof:8014400,earth:8546130,leaf:7632197,leaf2:10128981,leather:9402958,bone:14865076,gap:4142656,plaster:14206630},shade:6968456}};var y0=[Zm,$m,Jm,Qm,e0,t0,n0,i0,s0,r0,a0,o0,c0,l0,h0,u0,d0,f0,p0,m0,g0,b0,x0];var Ea=["stone","trim","pale","wood","bark","iron","gold","cloth","cloth2","leaf","leaf2","earth","crystal","fire","magic","roof","paper","bone","gap","ember","plaster","flower","water","leather","plankx","planky","plankz"],Xw={stone:12170152,trim:10130574,pale:14472646,wood:8213824,bark:6966338,iron:4541538,gold:14723406,cloth:2569308,cloth2:12076078,leaf:6066004,leaf2:9680215,earth:8219224,crystal:6990079,fire:16752682,magic:5217791,roof:4871792,paper:15260347,bone:14537664,gap:4867670,ember:16757842,plaster:14207928,flower:14711452,water:4886736,leather:8803386},jw={ember:1.1,fire:1.7,magic:1.6,crystal:.3},Un=(s,{glow:e={},...t}={})=>({colours:{...Xw,...s},glow:{...jw,...e},shade:6972566,...t}),gt={castle:Un({}),fortress:Un({stone:5596559,trim:4411513,pale:8688824,wood:7227960,bark:4930108,iron:3817558,gold:12618302,cloth:15227151,cloth2:2902216,roof:3951238,gap:2303546,ember:16741144,plaster:10722219,earth:5917262},{shade:5591183,glow:{ember:1.5}}),forest:Un({stone:9279371,trim:7503222,pale:12370859,wood:10122064,bark:9071183,roof:8018496,cloth:12728876,cloth2:14725194,leaf:6265420,leaf2:11126357,earth:8810574,magic:16766826,gap:3951178,flower:15920352},{cover:8365648,coverAmount:.8,shade:5012096}),frost:Un({stone:6845324,trim:5068395,pale:14082286,wood:7033936,bark:6114384,roof:6050144,gold:14198880,cloth:4026266,cloth2:11027260,earth:14673905,leaf:5078912,leaf2:8366244,crystal:11131352,magic:8382182,water:10473426,ember:16761466,gap:7308968},{cover:15660026,coverAmount:1,shade:9410500,glow:{crystal:.22}}),fire:Un({stone:8349278,trim:6639689,pale:12101532,wood:6243904,bark:4995898,iron:5523276,gold:12090434,cloth:12069410,cloth2:14195258,roof:10110002,earth:12101532,leaf:9398853,leaf2:12094024,crystal:15224890,magic:16761418,water:14164762,ember:16761418,gap:4861747},{cover:13220528,coverAmount:.45,shade:8014438,glow:{water:.8,crystal:.6}}),desert:Un({leather:10254434,stone:14266755,trim:11887946,pale:15326403,wood:9856062,bark:9069124,roof:4168356,gold:16240462,cloth:12071482,cloth2:2792100,earth:15122298,leaf:5937752,leaf2:9418832,crystal:5034180,magic:16769162,water:4175040,bone:16050382,gap:8014408,plaster:15521452,ember:16765040},{cover:15781258,coverAmount:.55,shade:9396102}),caves:Un({stone:12099724,trim:9797494,pale:14337710,wood:9069648,bark:7099480,roof:4033144,gold:15251536,cloth:9390730,cloth2:4033144,earth:10127504,leaf:5941392,leaf2:9425072,crystal:15764400,magic:13150463,flower:10522584,water:7321509,gap:5917286,ember:16769192},{shade:6970522,glow:{crystal:.45,flower:.55}}),fantasy:Un({iron:6775674,stone:15722204,trim:14207942,pale:16511976,wood:10844250,bark:8150096,roof:15252821,gold:15252821,cloth:16095892,cloth2:8366296,earth:11573894,leaf:16095892,leaf2:16762548,crystal:16767144,magic:16770720,flower:16774892,water:9425120,gap:12099764,plaster:16511204,leather:9676130},{cover:11063200,coverAmount:0,shade:12097732}),dark:Un({stone:9868195,trim:8091788,pale:13225176,wood:6049628,bark:4998744,roof:4867682,iron:3947344,gold:11575408,cloth:5913208,cloth2:9056328,earth:7828618,leaf:6715503,leaf2:9083524,crystal:10870964,magic:10875060,ember:11858112,fire:13172688,flower:13225176,water:5925520,gap:3815248},{shade:6050960,glow:{crystal:.5}}),common:Un({stone:10986396,trim:8749706,pale:14274750,wood:9396804,bark:7623231,iron:4870246,roof:11031871,cloth:11680308,cloth2:3959452,leaf:6199888,leaf2:10141530,earth:9730394,plaster:15128504,flower:15782e3,water:5939404,leather:13081173,gap:4998482},{shade:6709140})};gt.gear=Un({stone:8356502,trim:5988212,pale:12178402,wood:8739388,bark:5915192,iron:5265258,gold:14459206,cloth:10691642,cloth2:5913748,earth:3096704,roof:13641023,water:2076264,plaster:10114540,crystal:5217791,ember:16754744,leather:7226672,gap:2368303,bone:14735042,flower:11886650},{hand:!0,shade:5920912,glow:{roof:.12,water:.12,plaster:.18,crystal:.25,ember:.3}});gt.shared=gt.castle;gt.tavern={...gt.common,colours:{...gt.common.colours,wood:9855548,bark:6767407,leather:13604168,crystal:5214050,cloth2:3498122},glow:{...gt.common.glow,crystal:.1},wind:0};gt.room=gt.tavern;gt.olive={...gt.fantasy,colours:{...gt.fantasy.colours,leaf:7315050,leaf2:12046218,cloth:6262626}};gt.pine={...gt.forest,colours:{...gt.forest.colours,pale:8826958,leaf:4160842}};gt.cypress={...gt.fantasy,colours:{...gt.fantasy.colours,leaf:5210208,leaf2:8367734,pale:8826232,cloth:6262626}};gt.meadow={...gt.fantasy,coverAmount:.95};for(let s of y0)for(let[e,{from:t="common",colours:n={},glow:i={},...r}]of Object.entries(s)){if(gt[e])throw new Error(`two looks have the name ${e}`);let a=gt[t];gt[e]={...a,...r,colours:{...a.colours,...n},glow:{...a.glow,...i}}}var v0;async function _0(s="assets/world/"){return v0??=fetch(s+"parts.json").then(e=>e.json()),v0}async function Yw(s){let e=await fetch(s);if(!e.ok)throw new Error(`${s}: ${e.status}`);let t=await e.arrayBuffer();if(Ym(new Uint8Array(t,0,2)))return Km(t,Sa);let{scene:n}=await new Xn().setMeshoptDecoder(Sa).parseAsync(t,""),i=new Map;return n.traverse(r=>{r.isMesh&&i.set(r.name,r.geometry)}),i}async function Kw(s,e="assets/world/"){let[t,n]=await Promise.all([_0(e),Yw(`${e}${s}.glb`)]);return new Map([...n].map(([i,r])=>[i,{geometry:r,info:t.find(a=>a.name===i)}]))}async function wc(s,e="assets/world/"){let t=[...new Set((await _0(e)).filter(i=>i.place===s).map(i=>i.file))],n=await Promise.all(t.map(i=>Kw(i,e)));return new Map(n.flatMap(i=>[...i]))}var Xu={value:0},qu=new Map;function Mc(s="castle"){if(qu.has(s))return qu.get(s);let e=gt[s];if(!e)throw new Error(`no look "${s}"`);let t=new Yt({roughness:1,metalness:0});t.name=`style6-${s}`,e.hand&&(t.defines={...t.defines,HAND:1});let n={uSlots:{value:Ea.map(i=>new ie(e.colours[i]??(i.startsWith("plank")?e.colours.wood:16711935)))},uGlow:{value:Ea.map(i=>e.glow[i]??0)},uCover:{value:new ie(e.cover??0)},uCoverAmount:{value:e.coverAmount??0},uShade:{value:new ie(e.shade??1841720)},uTime:Xu,uWind:{value:e.wind??1}};return t.onBeforeCompile=i=>{Object.assign(i.uniforms,n),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
        attribute vec4 _data;
        uniform vec3 uSlots[${Ea.length}];
        uniform float uGlow[${Ea.length}];
        uniform float uTime, uWind;
        varying vec3 vTone, vSpot, vLocal, vUp;
        varying vec4 vKind;
        varying float vFine;
        varying vec3 vAx, vAz;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        int slot = int(_data.x + .5);
        vTone = uSlots[slot] * (_data.w / 128.);
        #ifdef HAND
        if (slot == 5) vTone = mix(vTone, vec3(.31, .335, .395), smoothstep(1.76, 1.94, _data.w / 128.)); // the brightest iron is silver
        #endif
        // fine parts (tools/parts/fine.py) keep their edge between 96 and 160
        vFine = step(90., _data.y) * step(_data.y, 170.);
        vKind = vec4(mix(_data.y / 255., (_data.y - 96.) / 64., vFine), _data.z / 255., uGlow[slot], _data.x);
        mat4 toWorld = modelMatrix;
        #ifdef USE_INSTANCING
          toWorld = modelMatrix * instanceMatrix;
        #endif
        vAx = (viewMatrix * vec4(toWorld[0].xyz, 0.)).xyz;
        vAz = (viewMatrix * vec4(toWorld[2].xyz, 0.)).xyz;
        vLocal = position;
        vUp = normalize(mat3(toWorld) * normal);
        vec3 home = toWorld[3].xyz;
        #ifndef HAND
        if (slot == 9 || slot == 10 || slot == 21) transformed += uWind * .035 * min(position.y, 6.) * .25 * vec3(sin(uTime * 1.3 + home.x + position.y), 0., cos(uTime * 1.1 + home.z + position.x));
        if (slot == 7 || slot == 8) transformed.z += uWind * .05 * sin(uTime * 2.1 + home.x * .7 + position.x * 3. - position.y * 1.7) * smoothstep(0., 1., 1. - _data.z / 400.);
        #endif
        vSpot = (toWorld * vec4(transformed, 1.)).xyz;`);let r=Ae.lights_physical_pars_fragment.replace("vec3 irradiance = dotNL * directLight.color;",`float steps = dot( geometryNormal, directLight.direction );
      vec3 irradiance = ( smoothstep( -.04, .14, steps ) * .62 + smoothstep( .36, .66, steps ) * .38 ) * directLight.color;`);i.fragmentShader=i.fragmentShader.replace("#include <lights_physical_pars_fragment>",()=>r).replace("#include <common>",`#include <common>
        #define GATE_PLACE
        varying vec3 vTone, vSpot, vLocal, vUp;
        varying vec4 vKind;
        varying float vFine;
        varying vec3 vAx, vAz;
        uniform vec3 uCover, uShade;
        uniform float uCoverAmount, uTime;
        float h3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
        float n3(vec3 p) {
          vec3 i = floor(p), f = fract(p);
          f = f * f * (3. - 2. * f);
          return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
                     mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z);
        }
        float barkHeight(vec3 p) { // long ridges that split and join
          float bend = n3(p * vec3(1.3, .5, 1.3)) * 1.6;
          float a = abs(n3(vec3(p.xz * 5. + bend, p.y * .55)) * 2. - 1.);
          float b = abs(n3(vec3(p.xz * 12. - bend, p.y * 1.3)) * 2. - 1.);
          return smoothstep(.0, .42, a) * .7 + smoothstep(.0, .5, b) * .3;
        }
        vec3 alongUp(vec3 p, float slot) { return slot < 24.5 ? p.yxz : slot < 25.5 ? p : p.xzy; } // the grain of a plank runs along its own length
        float plankHeight(vec3 p) { // long thin lines that bend a little, and a few wider ones
          float bend = n3(p * vec3(2.6, .5, 2.6)) * 1.5;
          float a = abs(n3(vec3(p.xz * 8. + bend, p.y * .5)) * 2. - 1.);
          float b = n3(vec3(p.xz * 34. + bend * 3., p.y * 1.3));
          return smoothstep(.0, .30, a) * .6 + b * .4;
        }
        float stoneHeight(vec3 p) { return n3(p * 2.3) * .6 + n3(p * 6.1) * .4; }`).replace("#include <color_fragment>",`#include <color_fragment>
        float edge = vKind.x, open = vKind.y, slotF = floor(vKind.w + .5);
        vec3 tone = vTone;
        // brush: large soft patches with a clear border, as in the painted stones
        float brush = n3(vSpot * .55) * .6 + n3(vSpot * 1.7 + 7.) * .4;
        bool isWood = slotF == 3. || slotF == 4.;
        bool isPlank = slotF > 23.5;
        bool isLeaf = slotF == 9. || slotF == 10.;
        if (vFine > .5) {
          if (isLeaf) { // the vein, and a soft fall from the light tip to the dark foot
            tone *= .92 + .12 * brush;
            tone = mix(tone, tone * 1.28 + .02, smoothstep(.86, .97, edge) * .7);
          } else if (isPlank) {
            float g = plankHeight(alongUp(vLocal, slotF));
            tone *= .76 + .36 * smoothstep(.22, .62, g);
            tone = mix(tone, tone * vec3(1.14, 1.08, 1.), smoothstep(.45, .6, brush) * .6);
          } else if (isWood) {
            float g = barkHeight(vLocal);
            tone *= .80 + .42 * smoothstep(.25, .75, g);
            tone = mix(tone, tone * vec3(1.18, 1.10, .98), smoothstep(.45, .6, brush) * .6);
          } else tone *= .95 + .10 * smoothstep(.35, .65, brush);
        } else if (isWood) {
          float grain = n3(vec3(vLocal.xz * 9., vLocal.y * .7));
          tone *= .9 + .22 * smoothstep(.42, .58, grain);
        } else tone *= .93 + .15 * smoothstep(.40, .62, brush);
        // the cover lies on what looks up: snow, moss, ash or sand
        float cover = uCoverAmount * smoothstep(.52, .74, vUp.y + (brush - .5) * .5) * (step(slotF, 4.5) + step(23.5, slotF));
        if (slotF == 11. || slotF == 15.) cover = uCoverAmount * smoothstep(.30, .62, vUp.y + (brush - .5) * .4);
        tone = mix(tone, uCover * (.92 + .16 * brush), cover);
        if (vFine < .5) tone = mix(tone, tone * 1.75 + .03, edge * (1. - cover) * smoothstep(.2, .6, open));
        else if (!isLeaf) tone = mix(tone, tone * 1.4 + .02, edge * .5 * (1. - cover));
        // hollows turn cool and dark, in two soft steps
        float shut = 1. - smoothstep(.18, .52, open) * .62 - smoothstep(.55, .86, open) * .38;
        tone = mix(tone, tone * uShade, shut * .85);
        diffuseColor.rgb = tone;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        float near6 = vFine > .5 && (vKind.w < 4.5 || vKind.w > 23.5) ? 1. - smoothstep(.02, .07, length(vViewPosition) * .0016) : 0.;
        if (near6 > 0.) { // grooves of the bark and the grain of stone, without a picture
          vec3 ax = normalize(vAx), az = normalize(vAz), ay = cross(az, ax);
          const float e = .012;
          vec3 slope;
          if (vKind.w > 23.5) {
            vec3 p = alongUp(vLocal, vKind.w);
            float h = plankHeight(p);
            vec3 one = vKind.w < 24.5 ? ay : ax, two = vKind.w > 25.5 ? ay : az; // the two directions across the grain
            slope = (one * (plankHeight(p + vec3(e, 0., 0.)) - h) + two * (plankHeight(p + vec3(0., 0., e)) - h)) * (.010 / e);
          } else if (vKind.w > 2.5) {
            float h = barkHeight(vLocal);
            slope = (ax * (barkHeight(vLocal + vec3(e, 0., 0.)) - h) + az * (barkHeight(vLocal + vec3(0., 0., e)) - h)) * (.028 / e);
          } else {
            // in the space of the world, so the grain goes on from part to part
            float h = stoneHeight(vSpot);
            ax = viewMatrix[0].xyz; ay = viewMatrix[1].xyz; az = viewMatrix[2].xyz;
            slope = (ax * (stoneHeight(vSpot + vec3(e, 0., 0.)) - h) + ay * (stoneHeight(vSpot + vec3(0., e, 0.)) - h) + az * (stoneHeight(vSpot + vec3(0., 0., e)) - h)) * (.036 / e);
          }
          normal = normalize(normal - near6 * (slope - normal * dot(slope, normal)));
        }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        if (vKind.z > 0.) {
          float beat = .9 + .1 * sin(uTime * 2.3 + vSpot.x * 1.7 + vSpot.y);
          totalEmissiveRadiance += vTone * vKind.z * beat * (.7 + .5 * n3(vSpot * 1.4 + vec3(0., -uTime * .35, 0.)));
        }`).replace("#include <opaque_fragment>",`
        vec3 toEye = normalize(vViewPosition);
        bool clear = false;
        float rim = smoothstep(.55, .95, 1. - clamp(dot(normal, toEye), 0., 1.));
        #ifdef HAND
        vec3 back = reflect(-toEye, normalize(normal + .16 * (vec3(n3(vLocal * 11.), n3(vLocal * 11. + 9.), n3(vLocal * 11. + 21.)) - .5)));
        vec3 sky = (vec4(back, 0.) * viewMatrix).xyz;
        float lit = clamp(dot(outgoingLight, vec3(.33)) / max(.02, dot(tone, vec3(.33))), .25, 1.6); // light and shadow that fall on it
        if (slotF == 5. || slotF == 6. || slotF == 21.) { // painted metal: a bright sky, a dark horizon, a warm floor
          float slant = n3(vec3(vLocal.x * 5. + vLocal.y * 3.1, vLocal.y * 2.2 - vLocal.x * 4., vLocal.z * 5.) + sky * .9); // slanted strokes of the brush
          float up = sky.y + .42 * (n3(sky * 2.6 + 3.) - .5) + .75 * (slant - .5);
          vec3 seen = mix(vec3(.66, .60, .62), vec3(.40, .42, .54), smoothstep(-.55, -.12, up));
          seen = mix(seen, vec3(1.45, 1.50, 1.62), smoothstep(-.06, .14, up));
          seen = mix(seen, vec3(.92, .98, 1.16), smoothstep(.34, .85, up));
          float star = smoothstep(.80, .97, dot(sky, normalize(vec3(-.45, .62, .64))));
          outgoingLight = tone * (seen * (.45 + .75 * lit) + .22 * lit) + (tone * .5 + .5) * star * lit * .75 + tone * rim * .5;
        }
        if (slotF == 2. || slotF == 12. || slotF == 15. || slotF == 20. || slotF == 22. || slotF == 19.) { // a clear stone: deep in the middle, light at its far side, a hard spark
          clear = true;
          float deep = n3(normal * 2.3 + sky * 1.7 + 5.);
          float far = smoothstep(.1, -.7, dot(normal, normalize((viewMatrix * vec4(-.45, .62, .64, 0.)).xyz)));
          outgoingLight = tone * (.42 + .75 * smoothstep(.35, .7, deep) + .85 * far) * (.5 + .5 * lit) + totalEmissiveRadiance;
          outgoingLight += (tone * .4 + .6) * (smoothstep(.62, .66, n3(sky * 3.1)) * .55 + rim * .35);
        }
        #else
        if (slotF == 5. || slotF == 6.) { // metal: the bright sky from above and one clear shine, both smooth, so round pieces have no spots
          vec3 sky = inverseTransformDirection(reflect(-toEye, normal), viewMatrix);
          float shine = smoothstep(-.1, .9, sky.y) * .22 + smoothstep(.7, .84, dot(sky, vec3(.42, .76, .5))) * .42;
          outgoingLight += (tone + .04) * (shine + rim * .5);
        }
        if (slotF == 12.) outgoingLight += vTone * (rim * .9 + .35 * smoothstep(.45, .5, n3(vLocal * 1.3 + normal * 2.)));
        #endif
        // gloss on a leaf or cloth seen from its edge must not turn it white; the light of a lamp stays as it is
        if (slotF != 5. && slotF != 6. && slotF != 12. && !clear) outgoingLight -= max(totalSpecular - totalDiffuse * .5 - .05, vec3(0.));
        // a leaf seen exactly from its edge can give a broken number, and the glow would make a white star of it
        float bright = dot(outgoingLight, vec3(1.));
        if (!(bright < 1e4)) outgoingLight = tone;
        else if (bright > 9.) outgoingLight *= 9. / bright;
        #include <opaque_fragment>`)},t.customProgramCacheKey=()=>"style6-part-10",qu.set(s,t),t}var ju={mirror:1,rim:.35,glow:1.6,far:[2.6,9]},Yu={value:0},vi=null;function Ku(){if(vi)return vi;let[s,e]=[256,128],t=new Float32Array(s*e*4),n=(i,r,a,o,c,l)=>{let h=Math.hypot(...o),u=(i*o[0]+r*o[1]+a*o[2])/h;return l*Gi.smoothstep(u,Math.cos(c),Math.cos(c*.45))};for(let i=0;i<e;i++)for(let r=0;r<s;r++){let a=((i+.5)/e-.5)*Math.PI,o=((r+.5)/s-.5)*2*Math.PI,[c,l,h]=[Math.cos(a)*Math.cos(o),Math.sin(a),Math.cos(a)*Math.sin(o)],u=Gi.smoothstep(l,-.12,.75),d=[.1+.34*u,.11+.42*u,.17+.62*u],f=Gi.smoothstep(-l,0,.5);d[0]+=.16*f,d[1]+=.1*f,d[2]+=.07*f;let m=n(c,l,h,[-.55,.62,.62],.5,7)+n(c,l,h,[.15,.42,1],.7,.95)+n(c,l,h,[.5,-.12,1],.3,.6),b=n(c,l,h,[.9,.25,-.35],.42,3.6)+n(c,l,h,[-.8,.05,-.7],.3,2.4);d[0]+=m*1+b*.45,d[1]+=m*.86+b*.66,d[2]+=m*.66+b*1,t.set([...d,1],(i*s+r)*4)}return vi=new hi(t,s,e,Ht,tn),vi.mapping=Qr,vi.minFilter=vi.magFilter=zt,vi.colorSpace=Ft,vi.needsUpdate=!0,vi}var Zw={uTreasureRim:{value:ju.rim},uTreasureGlow:{value:ju.glow},uTreasureTime:Yu};function $w(s){let e=new Yt({map:s.map,normalMap:s.normalMap,roughnessMap:s.roughnessMap,metalnessMap:s.metalnessMap,aoMap:s.aoMap,roughness:1,metalness:1,aoMapIntensity:1,envMap:Ku(),envMapIntensity:ju.mirror}),t=s.emissiveMap;e.name="treasure",t&&(t.colorSpace=zn);for(let n of[e.map,e.normalMap,e.roughnessMap])n.anisotropy=8;return e.onBeforeCompile=n=>{Object.assign(n.uniforms,Zw,{tMask:{value:t}}),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
        uniform float uTreasureRim, uTreasureGlow, uTreasureTime;
        ${t?"uniform sampler2D tMask;":""}`).replace("#include <opaque_fragment>",`{
        vec3 V = normalize(vViewPosition);
        float nv = clamp(dot(normal, V), 0., 1.);
        // the light on the outline, as on the figures
        outgoingLight += uTreasureRim * vec3(.42, .56, 1.) * pow(1. - nv, 3.) * smoothstep(-.4, .6, normal.y + abs(normal.x)) * ambientOcclusion;
        ${t?`
        vec2 mask = texture2D(tMask, vMapUv).rg;
        if (mask.g > .02) {
          // a clear stone: light that goes in, meets the back walls and comes out again
          vec3 inside = refract(-V, normal, .62);
          vec3 q = inside * 3.1 + normal * .6;
          vec3 k = abs(fract(q) - .5);
          float wall = smoothstep(.30, .52, max(k.x, max(k.y, k.z)));
          float star = pow(clamp(dot(inside, normalize(vec3(.35, -.75, -.55))), 0., 1.), 6.);
          vec3 clear = diffuseColor.rgb * (.25 + .9 * star + .75 * wall * (1. - nv * .4) + .35 * pow(1. - nv, 2.));
          outgoingLight = mix(outgoingLight, clear * 1.25 + reflectedLight.directSpecular + reflectedLight.indirectSpecular * 1.4, mask.g * .85);
        }
        outgoingLight += diffuseColor.rgb * mask.r * uTreasureGlow * (.9 + .1 * sin(uTreasureTime * 1.7));`:""}
      }
      #include <opaque_fragment>`).replace("#include <aomap_fragment>",`float ambientOcclusion = 1.;
`+Ae.aomap_fragment.replace("float ambientOcclusion =","ambientOcclusion ="))},e.customProgramCacheKey=()=>`treasure-${!!t}`,e}function Jw({geometry:s,matrix:e}){let t=new at;for(let[n,i]of[["position",3],["normal",3],["uv",2]]){let r=s.attributes[n],a=new Float32Array(r.count*i);for(let o=0;o<r.count;o++)for(let c=0;c<i;c++)a[o*i+c]=r.getComponent(o,c);t.setAttribute(n,new Fe(a,i))}return t.setIndex(s.index),t.applyMatrix4(e),t.computeBoundingBox(),t.computeBoundingSphere(),t}var Sc=new Map;function Ec(s,e="assets/gear3d/"){if(!Sc.has(s)){let t=new Xn().setMeshoptDecoder(Sa).loadAsync(`${e}${s}.glb`).then(n=>{let i={id:s,info:n.asset.extras??{}};return n.scene.traverse(r=>{r.updateMatrix(),r.isMesh&&(i[r.name]={geometry:Jw(r),material:$w(r.material)})}),i.mid??=i.fine,i.light??=i.mid,i});t.catch(()=>Sc.delete(s)),Sc.set(s,t)}return Sc.get(s)}var w0=null;async function Tc(s,e=0){let t=new Vt;for(let{part:n,fine:i,lid:r=!1,at:a=[0,0,0],turn:o=0}of Hm(s,e)){n&&(w0??=wc("gear"));let{geometry:c,material:l}=i?(await Ec(i)).fine:{...(await w0).get(n),material:Mc("gear")},h=new ze(c,l);h.position.set(...a),h.rotation.x=o,h.name=r?"lid":"thing",h.castShadow=h.receiveShadow=!0,t.add(h)}return t}function M0(s,e){e.toneMapping=Ih,e.toneMappingExposure=1.15,e.shadowMap.enabled=!0;let t=new Gn(16771532,3.4);t.position.set(-3,5,4),t.castShadow=!0,t.shadow.mapSize.set(2048,2048),Object.assign(t.shadow.camera,{near:.1,far:20});let n=new Gn(10336511,2.2);n.position.set(4,2,-5);let i=new Gn(16757370,.5);return i.position.set(2,-3,3),s.add(t,t.target,n,i,new br(13161727,5917792,1.1)),s.environment=Ku(),s.environmentIntensity=.45,function(a){let o=a.getSize(new T).length()/2;a.getCenter(t.target.position),t.position.copy(t.target.position).addScaledVector(new T(-3,5,4).normalize(),o*3),Object.assign(t.shadow.camera,{left:-o,right:o,top:o,bottom:-o,near:o*1.5,far:o*4.5}),t.shadow.camera.updateProjectionMatrix(),t.shadow.normalBias=o*.004}}var S0=new URLSearchParams(location.search),Qw=matchMedia("(pointer:coarse)").matches&&navigator.maxTouchPoints>0,E0=S0.has("phone")?S0.get("phone")!=="0":Qw;var eM=new T(-.4,.185,-1).normalize(),Zu={x0:-512,z0:-768,size:1024,n:256},Ac={x0:-160,z0:-330,sx:320,sz:400};var Rc={uTime:{value:0},uSunDir:{value:eM.clone()},uSunCol:{value:new ie(1,.56,.26)},uSunI:{value:1},uAmb:{value:new ie(.16,.2,.3)},uStorm:{value:0},uWet:{value:0},uFlash:{value:0},uFlashPos:{value:new T(0,300,-300)},tHorizon:{value:null},uHz:{value:new T(Zu.x0,Zu.z0,Zu.size)},tNoise3:{value:null},tNoise2:{value:null},tBurn:{value:null},uBurn:{value:new Xe(Ac.x0,Ac.z0,Ac.sx,Ac.sz)},uLPos:{value:[0,1,2,3,4,5].map(()=>new Xe(0,-999,0,1))},uLCol:{value:[0,1,2,3,4,5].map(()=>new T)}},tM=`
uniform float uTime,uSunI,uStorm,uWet,uFlash;uniform vec3 uSunDir,uSunCol,uAmb,uFlashPos,uHz;uniform vec4 uBurn;
uniform sampler2D tHorizon,tNoise2,tBurn;uniform vec4 uLPos[6];uniform vec3 uLCol[6];
float sunHorizon(vec3 p){vec2 q=(p.xz-uHz.xy)/uHz.z;float h=texture2D(tHorizon,clamp(q,.002,.998)).r;return smoothstep(-5.,9.,p.y-h);}
float cloudGobo(vec3 p){vec2 q=p.xz-uSunDir.xz/uSunDir.y*p.y*.35;q=q*.0022+vec2(uTime*.0024,uTime*.0011);
  float n=texture2D(tNoise2,q).r*.65+texture2D(tNoise2,q*2.7+.3).r*.35;return mix(1.,smoothstep(.40,.62,n),.72+.2*uStorm);}
`;function Pr(s,e={}){return s.onBeforeCompile=t=>{Object.assign(t.uniforms,Rc,e.uniforms||{}),E0&&(t.fragmentShader=`#define LITE
`+t.fragmentShader),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;
`+(e.vPars||"")).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+(e.vNormal||"")).replace("#include <begin_vertex>",`#include <begin_vertex>
`+(e.vBegin||"")).replace("#include <project_vertex>",`#include <project_vertex>
`+(e.vEnd||"")),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
`+tM+(e.fPars||"")).replace("#include <map_fragment>",`vec3 wPos=cameraPosition+transpose(mat3(viewMatrix))*(-vViewPosition);
#include <map_fragment>
`+(e.fMap||"")).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+(e.fRough||"")).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+(e.fNormal||"")).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+(e.fEmis||"")).replace("#include <lights_fragment_begin>",Ae.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );",`getDirectionalLightInfo( directionalLight, directLight );
 directLight.color*=sunHorizon(wPos)*cloudGobo(wPos);`)).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
       {vec3 dfc=diffuseColor.rgb*(1.-metalnessFactor*.6);vec3 wn=inverseTransformDirection(normal,viewMatrix);
        if(uFlash>.001){vec3 fl=normalize(uFlashPos-wPos);reflectedLight.directDiffuse+=dfc*vec3(.62,.75,1.)*uFlash*(max(dot(wn,fl),0.)*.9+.12);
          vec3 h=normalize(fl+normalize(cameraPosition-wPos));reflectedLight.directSpecular+=vec3(.6,.75,1.)*uFlash*pow(max(dot(wn,h),0.),mix(90.,8.,material.roughness))*(1.-material.roughness)*.9;}
        for(int i=0;i<6;i++){vec3 L=uLPos[i].xyz-wPos;float d2=dot(L,L);float r=uLPos[i].w;float at=clamp(1.-d2/(r*r),0.,1.);at*=at/(1.+d2*.018);
          if(at>0.){L*=inversesqrt(d2+.01);reflectedLight.directDiffuse+=dfc*uLCol[i]*at*(max(dot(wn,L),0.)*.85+.15);}}
        ${e.trans||""}}`).replace("#include <opaque_fragment>",(e.fEnd||"")+`
#include <opaque_fragment>`),e.after&&e.after(t)},s.customProgramCacheKey=()=>e.key||s.uuid,s}var nM=[];for(let s=0;s<6;s++)nM.push({t:0,life:0});var vs=1/60,iM=14,$u=5,sM=1.2,T0=.17,En=new T,Ta=new T,Zi=new T,Ju=new Se,kr=class{constructor(e,t){this.body=e,this.spec=t;let{cols:n,rows:i}=t,r=n*i;this.p=new Float32Array(r*3),this.q=new Float32Array(r*3),this.pins=[],this.start=new Float32Array(r*3);let a=new T(...t.centre);for(let c=0;c<n;c++){let{bone:l,at:h}=t.top(t.closed?c/n:c/(n-1));En.set(...h),this.pins.push({bone:e.bone(l),at:En.clone().applyMatrix4(Ju.copy(e.rest(l)).invert())});let u=En.clone().sub(a).setY(0);for(let d=0;d<i;d++){let f=d/(i-1),m=(d*n+c)*3;this.start[m]=a.x+u.x*(1+f*t.flare),this.start[m+1]=En.y-f*t.drop,this.start[m+2]=a.z+u.z*(1+f*t.flare)-f*(t.back||0)}}let o=n*(i-1)*3;this.long=Math.hypot(...[0,1,2].map(c=>this.start[o+c]-this.start[c]))*e.scale,this.links=this.weave(),this.limbs=t.limbs.map(([c,l,h])=>({from:e.bone(c),to:e.bone(l),radius:h*e.scale})),t.around&&(this.ways=Array.from({length:n},(c,l)=>{let h=this.start[l*3+2]-a.z;return new T(this.start[l*3]-a.x,0,h>0?h*.1:h).normalize()}),this.far=new Float32Array(n*2),this.marks=new Float32Array(this.limbs.length*$u*4)),this.mesh=this.build(),this.fresh=!0,this.left=0,this.time=0,this.lastAt=new T,this.lastYaw=0}weave(){let{cols:e,rows:t,closed:n}=this.spec,i=[],r=(a,o,c)=>{let l=Math.hypot(...[0,1,2].map(h=>this.start[a*3+h]-this.start[o*3+h]))*this.body.scale;i.push([a*3,o*3,l,c])};for(let a=0;a<t;a++)for(let o=0;o<e;o++){let c=a*e+o,l=o+1<e?c+1:n?a*e:-1;a+1<t&&r(c,c+e,1),a&&l>=0&&r(c,l,.8),a+1<t&&l>=0&&r(c,l+e,.25),a+2<t&&r(c,c+e*2,.35),a&&!n&&o+3<e&&r(c,c+3,.6)}return i}build(){let{spec:e}=this,{cols:t,rows:n,closed:i,colour:r,trim:a}=e,o=new at;o.setAttribute("position",new Fe(new Float32Array(this.p.length),3).setUsage(mi)),o.setAttribute("normal",new Fe(new Float32Array(this.p.length),3).setUsage(mi));let c=new Float32Array(this.p.length),l=new ie(r),h=new ie(a),u=new ie;for(let m=0;m<t*n;m++){let b=m>=t*(n-1)||!i&&(m%t===0||m%t===t-1),g=e.around&&m%2===0?.72:1;(b?h:u.copy(l).multiplyScalar(g)).toArray(c,m*3)}o.setAttribute("color",new Fe(c,3));let d=[];for(let m=0;m+1<n;m++)for(let b=0;b<(i?t:t-1);b++){let g=m*t+b,p=m*t+(b+1)%t;d.push(g,g+t,p,p,g+t,p+t)}o.setIndex(d),this.material=Pr(new Yt({vertexColors:!0,roughness:.9,side:_t}),{key:"arena-cloth"});let f=new ze(o,this.material);return f.frustumCulled=!1,f.castShadow=f.receiveShadow=!0,this.body.group.add(f),e.runes&&this.light(o,f),f}light(e,t){let{cols:n,rows:i,runes:r}=this.spec,a=new Float32Array(n*i*2);for(let c=0;c<n*i;c++)a.set([c%n/(n-1),1-Math.floor(c/n)/(i-1)],c*2);e.setAttribute("uv",new Fe(a,2)),this.runes=new Tt({map:rM(),color:new ie(...r),transparent:!0,blending:Hn,depthWrite:!1,side:_t,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});let o=new ze(e,this.runes);o.frustumCulled=!1,t.add(o)}update(e){let{group:t}=this.body;this.time+=e;let n=this.lastAt.distanceTo(t.position);for(this.fresh||n>3?this.reset():e>0&&this.follow(),this.lastAt.copy(t.position),this.lastYaw=t.rotation.y,this.pin(),this.left=Math.min(this.left+e,vs*2.5);this.left>=vs;)this.left-=vs,this.step();this.write()}reset(){this.fresh=!1;let{group:e,scale:t}=this.body;for(let n=0;n<this.p.length;n+=3)En.fromArray(this.start,n).multiplyScalar(t).applyMatrix4(e.matrixWorld).toArray(this.p,n);this.q.set(this.p)}follow(){let{group:e}=this.body,t=1-this.spec.loose;En.copy(e.position).sub(this.lastAt).multiplyScalar(t);let n=e.rotation.y-this.lastYaw;n=Math.atan2(Math.sin(n),Math.cos(n))*t;let i=Math.sin(n),r=Math.cos(n);for(let a of[this.p,this.q])for(let o=0;o<a.length;o+=3){let c=a[o]-this.lastAt.x,l=a[o+2]-this.lastAt.z;a[o]=this.lastAt.x+c*r+l*i+En.x,a[o+1]+=En.y,a[o+2]=this.lastAt.z-c*i+l*r+En.z}}pin(){this.pins.forEach(({bone:e,at:t},n)=>{En.copy(t).applyMatrix4(e.matrixWorld).toArray(this.p,n*3),En.toArray(this.q,n*3)}),this.ceiling=0;for(let e=0;e<this.pins.length;e++)this.ceiling=Math.max(this.ceiling,this.p[e*3+1]-.04);for(let e of this.limbs)e.a=(e.a||new T).setFromMatrixPosition(e.from.matrixWorld),e.b=(e.b||new T).setFromMatrixPosition(e.to.matrixWorld)}step(){let{p:e,q:t,spec:n,links:i}=this,{cols:r}=n,a=1-(n.drag||.035),o=this.body.group.position.y+.03,c=Math.sin(this.time*1.7)*.4+Math.sin(this.time*3.1)*.25;for(let l=r*3;l<e.length;l+=3){for(let h=0;h<3;h++){let u=_e((e[l+h]-t[l+h])*a,-.22,.22);t[l+h]=e[l+h],e[l+h]+=u}e[l+1]-=iM*vs*vs,e[l]+=c*vs*vs}for(let l=0;l<5;l++){for(let[h,u,d,f]of i){let m=e[u]-e[h],b=e[u+1]-e[h+1],g=e[u+2]-e[h+2],p=Math.sqrt(m*m+b*b+g*g)||1e-6,v=h<r*3,_=u<r*3;if(v&&_)continue;let y=(p-d)/p*f,P=v?0:_?1:.5;e[h]+=m*y*P,e[h+1]+=b*y*P,e[h+2]+=g*y*P;let E=1-P;e[u]-=m*y*E,e[u+1]-=b*y*E,e[u+2]-=g*y*E}(l===2||l===4)&&(this.collide(o),this.ways&&this.enclose())}this.tether()}tether(){let{p:e,spec:t}=this,{cols:n,rows:i}=t;for(let r=n*3;r<e.length;r+=3){let a=r/3,o=a/n|0,c=a%n*3,l=this.long*o*sM/(i-1),h=e[r]-e[c],u=e[r+1]-e[c+1],d=e[r+2]-e[c+2],f=l/(Math.hypot(h,u,d)||1);f>=1||(e[r]=e[c]+h*f,e[r+1]=e[c+1]+u*f,e[r+2]=e[c+2]+d*f)}}collide(e){let{p:t,limbs:n}=this;for(let i=this.spec.cols*3;i<t.length;i+=3){for(let{a:r,b:a,radius:o}of n){Ta.copy(a).sub(r),Zi.fromArray(t,i).sub(r);let c=_e(Ta.dot(Zi)/Ta.lengthSq());Zi.addScaledVector(Ta,-c);let l=Zi.length();l>=o||l<1e-5||(Zi.multiplyScalar(o/l-1),t[i]+=Zi.x,t[i+1]+=Zi.y,t[i+2]+=Zi.z)}t[i+1]=_e(t[i+1],e,this.ceiling)}}enclose(){let{p:e,ways:t,marks:n,far:i,limbs:r,spec:a}=this,{cols:o}=a,c=0;for(let{a:d,b:f,radius:m}of r)for(let b=0;b<$u;b++)Ta.copy(d).lerp(f,b/($u-1)).toArray(n,c),n[c+3]=m,c+=4;let l=this.body.group.rotation.y,h=Math.sin(l),u=Math.cos(l);for(let d=0;d<o;d++)i[d*2]=t[d].x*u+t[d].z*h,i[d*2+1]=t[d].z*u-t[d].x*h;for(let d=o*3;d<e.length;d+=3){let f=d/3%o*2,m=i[f],b=i[f+1],g=e[d]*m+e[d+2]*b,p=0;for(let v=0;v<n.length;v+=4){let _=Math.abs(n[v+1]-e[d+1]);if(_>T0)continue;let y=n[v]*m+n[v+2]*b+n[v+3]*(1-.5*_/T0)-g;y>p&&(p=y)}e[d]+=m*p,e[d+2]+=b*p}}write(){let{geometry:e}=this.mesh,t=e.attributes.position,{group:n}=this.body;n.updateMatrixWorld(),Ju.copy(n.matrixWorld).invert();for(let i=0;i<this.p.length;i+=3)En.fromArray(this.p,i).applyMatrix4(Ju).toArray(t.array,i);this.ways&&this.fold(t.array),t.needsUpdate=!0,e.computeVertexNormals()}fold(e){let{cols:t,rows:n}=this.spec;for(let i=t*3;i<e.length;i+=3){let r=i/3,a=(r%2?.022:-.004)*(r/t|0)/(n-1),o=this.ways[r%t];e[i]+=o.x*a,e[i+2]+=o.z*a}}remove(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.material.dispose(),this.runes?.map.dispose(),this.runes?.dispose()}};function rM(){let s=document.createElement("canvas");s.width=2048,s.height=1024;let e=s.getContext("2d");e.fillStyle="#000",e.fillRect(0,0,2048,1024),e.strokeStyle="#fff",e.lineCap="round";let t=(l,...h)=>{e.lineWidth=l,e.beginPath(),h.forEach(([u,d],f)=>f?e.lineTo(u,d):e.moveTo(u,d)),e.stroke()},[n,i,r]=[46,2002,962];t(9,[n,0],[n,r],[i,r],[i,0]),t(4,[n+90,300],[n+90,r-130],[i-90,r-130],[i-90,300]);let a=7,o=l=>(a=a*48271%2147483647)%l,c=(l,h,u,d)=>{let f=[[0,0],[u,0],[u,d/2],[0,d/2],[0,d],[u,d],[u/2,0],[u/2,d]].map(([m,b])=>[l+m,h+b]);t(7,[l+u/2,h],[l+u/2,h+d]);for(let m=0;m<2+o(2);m++)t(7,f[o(8)],f[o(8)])};for(let l=n+130;l<i-130;l+=190)c(l,r-103,80,76);return new pr(s)}var $i={fill:.1,shine:1,edge:[.1,.24,.75],glow:2.6,coat:{stiff:[.16,.012],drag:.05,loose:.3,thick:.007,lining:2239320,hem:9073248}},_s;async function A0(){if(_s)return _s;try{let s=await new Xn().loadAsync("assets/combat/mage6.glb");await lM(s),_s=s}catch(s){console.warn("The style 6 mage did not load, the usual one stays:",s.message)}return _s}var aM={uFill:{value:$i.fill},uShine:{value:$i.shine},uEdge6:{value:new ie(...$i.edge)},uGlow6:{value:$i.glow}};function Qu({map:s=null,normalMap:e=null,mask:t=null,color:n=16777215,side:i=vn,vertexColors:r=!1,edge:a=null,shine:o=1,alphaTest:c=0}={}){let l=new Yt({map:s,normalMap:e,color:n,side:i,vertexColors:r,alphaTest:c,roughness:1,metalness:0}),h={...aM,tMask:{value:t}};return h.uMetal={value:o},a&&(h.uEdge6={value:new ie(...a)}),Pr(l,{key:`style6-${!!t}`,uniforms:h,fPars:`uniform float uFill, uShine, uGlow6, uMetal; uniform vec3 uEdge6; ${t?"uniform sampler2D tMask;":""}`,fEnd:`{
      vec3 part = ${t?"texture2D(tMask, vMapUv).rgb":"vec3(0.)"};
      float glow = min(part.r, min(part.g, part.b));
      part -= glow;
      vec3 base = diffuseColor.rgb;
      vec3 V = normalize(vViewPosition);
      float nv = clamp(dot(normal, V), 0., 1.);
      vec3 key = vec3(.3, .6, .74);
      vec3 keyColour = vec3(1.);
      #if NUM_DIR_LIGHTS > 0
        key = directionalLights[0].direction;
        keyColour = directionalLights[0].color;
      #endif
      // the light of the sky from above and behind the eye gives a highlight too, so that metal shines in the shade
      float nh = max(dot(normal, normalize(key + V)), 0.);
      float nt = max(dot(normal, normalize(vec3(-.35, .8, .5) + V)), 0.);
      float lit = smoothstep(0., .2, dot(normal, key));
      vec3 sky = totalDiffuse / max(base, vec3(.02));
      sky = min(sky, vec3(4.));
      float cloth = 1. - clamp(part.r + part.g + part.b, 0., 1.);
      vec3 shine = keyColour * lit * (
          part.r * uMetal * (smoothstep(.80, .96, nh) * .10 + smoothstep(.962, .99, nh) * .5)
        + part.g * smoothstep(.86, .95, nh) * (.03 + .16 * base)
        + part.b * smoothstep(.93, .985, nh) * vec3(.05, .035, .025)
        + cloth * smoothstep(.88, .97, nh) * (.016 + .12 * base));
      shine += sky * (part.r * uMetal * (smoothstep(.84, .95, nt) * .05 + smoothstep(.955, .985, nt) * .22) + part.g * smoothstep(.9, .96, nt) * .02);
      // Where a joint bends the cloth, its soft normal looks away though the cloth itself faces the eye: there is no outline there.
      vec3 flat6 = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition)));
      float turned = smoothstep(.12, .5, 1. - abs(dot(flat6, V)));
      float edge = smoothstep(.55, .98, 1. - nv) * smoothstep(-.25, .45, abs(normal.x) + normal.y * .25) * turned;
      vec3 rim = uEdge6 * edge * (part.r * .5 + part.g * .22 + part.b * .12 + cloth * .22);
      outgoingLight = totalDiffuse + base * uFill + shine * uShine + rim + totalEmissiveRadiance;
      outgoingLight = mix(outgoingLight, base * uGlow6 + totalEmissiveRadiance, glow);
    }`,after(u){let d=Ae.lights_physical_pars_fragment.replace("float dotNL = saturate( dot( geometryNormal, directLight.direction ) );","float d6 = dot( geometryNormal, directLight.direction ); float dotNL = smoothstep( -.06, .26, d6 ) * .62 + smoothstep( .32, .82, d6 ) * .38;");u.fragmentShader=u.fragmentShader.replace("#include <lights_physical_pars_fragment>",d)}})}var ed=class extends kr{constructor(e,t){let[n,i]=t.simSize,{coat:r}=$i,a=c=>c<i?[t.sim[0],c]:[t.sim[1],2*i-1-c],o=["l","r"].flatMap(c=>[[`thigh_${c}`,`calf_${c}`,.1],[`calf_${c}`,`foot_${c}`,.088],[`foot_${c}`,`ball_${c}`,.075]]);super(e,{cols:i*2,rows:n,closed:!1,around:!0,centre:[0,1,-.02],drop:.8,flare:.4,colour:16777215,trim:16777215,top:c=>{let[l,h]=a(Math.round(c*(i*2-1)));return{bone:"pelvis",at:[l[h*3],l[h*3+1],l[h*3+2]]}},limbs:o,loose:r.loose,drag:r.drag,data:t,half:i,from:a})}weave(){let{cols:e,rows:t,data:n,half:i,from:r}=this.spec;for(let l=0;l<e;l++){let[h,u]=r(l);for(let d=0;d<t;d++)for(let f=0;f<3;f++)this.start[(d*e+l)*3+f]=h[(d*i+u)*3+f]}this.long=0;for(let l=0;l<e;l++){let h=(e*(t-1)+l)*3;this.long=Math.max(this.long,Math.hypot(...[0,1,2].map(u=>this.start[h+u]-this.start[l*3+u]))*this.body.scale)}this.seam=Math.ceil(n.split*(t-1));let a=l=>l/3%e<i?0:1,o=l=>Math.floor(l/3/e),c=super.weave().filter(([l,h])=>a(l)===a(h)||Math.max(o(l),o(h))<this.seam);for(let l of c)l[2]<.001&&(l[3]=1);return c}build(){let{data:e,half:t,rows:n}=this.spec,[i,r]=e.fineSize,{coat:a}=$i,o=i*r*2;this.fine={count:o,fr:i,fc:r};let c=x=>[((-x+2)*x-1)*x/2,((3*x-5)*x*x+2)/2,((-3*x+4)*x+1)*x/2,(x-1)*x*x/2],l=(x,C,F)=>{let U=x/(C-1)*(F-1),W=Math.min(F-2,Math.floor(U)),K=c(U-W),V=new Map;return[-1,0,1,2].forEach((J,H)=>{let te=W+J;te<0?(V.set(0,(V.get(0)||0)+2*K[H]),V.set(1,(V.get(1)||0)-K[H])):te>=F?(V.set(F-1,(V.get(F-1)||0)+2*K[H]),V.set(F-2,(V.get(F-2)||0)-K[H])):V.set(te,(V.get(te)||0)+K[H])}),[...V]},h=[],u=[],d=[];for(let x=0;x<2;x++)for(let C=0;C<i;C++)for(let F=0;F<r;F++){h.push(u.length);for(let[U,W]of l(C,i,n))for(let[K,V]of l(F,r,t))u.push((U*t*2+(x?2*t-1-K:K))*3),d.push(W*V)}h.push(u.length),Object.assign(this.fine,{starts:new Uint32Array(h),ids:new Uint32Array(u),ws:new Float32Array(d),at:new Float32Array(o*3),nor:new Float32Array(o*3),off:new Float32Array(o)}),this.shape(this.start,1);let{at:f,nor:m,off:b}=this.fine,g=[e.fine[0],e.fine[1]];for(let x=0;x<o;x++){let C=x<o/2?0:1,F=(x-C*o/2)*3;for(let U=0;U<3;U++)b[x]+=(g[C][F+U]-f[x*3+U])*m[x*3+U];b[x]=Math.max(-.02,Math.min(.02,b[x]))}let p=new at,v=new at;for(let x of[p,v])x.setAttribute("position",new Fe(new Float32Array(o*3),3).setUsage(mi)),x.setAttribute("normal",new Fe(new Float32Array(o*3),3).setUsage(mi));let _=new Float32Array(o*2),y=new Float32Array(o*3),P=new ie(a.lining),E=new ie(a.hem),R=[],k=[];for(let x=0;x<o;x++){let C=x<o/2?0:1,F=Math.floor(x%(o/2)/r),U=x%r;if(_[x*2]=(.001+.998*(U/(r-1))+C)/2,_[x*2+1]=F/(i-1),(F===i-1||U===0||U===r-1&&F/(i-1)>e.split?E:P).toArray(y,x*3),F+1<i&&U+1<r){let W=[x,x+r,x+1,x+1,x+r,x+r+1];C&&W.reverse(),R.push(...W),k.push(...W.reverse())}}p.setAttribute("uv",new Fe(_,2)),v.setAttribute("color",new Fe(y,3)),p.setIndex(R),v.setIndex(k),this.material=Qu({map:e.map}),this.lining=Qu({vertexColors:!0});let M=new ze(p,this.material);M.add(this.inside=new ze(v,this.lining));for(let x of[M,this.inside])x.frustumCulled=!1,x.castShadow=x.receiveShadow=!0;return this.inside.castShadow=!1,this.body.group.add(M),M}shape(e){let{count:t,fr:n,fc:i,starts:r,ids:a,ws:o,at:c,nor:l}=this.fine;for(let h=0;h<t;h++){let u=0,d=0,f=0;for(let m=r[h];m<r[h+1];m++){let b=a[m],g=o[m];u+=e[b]*g,d+=e[b+1]*g,f+=e[b+2]*g}c[h*3]=u,c[h*3+1]=d,c[h*3+2]=f}for(let h=0;h<t;h++){let u=h%i,d=Math.floor(h%(t/2)/i),f=(u?h-1:h)*3,m=(u<i-1?h+1:h)*3,b=(d?h-i:h)*3,g=(d<n-1?h+i:h)*3,p=c[m]-c[f],v=c[m+1]-c[f+1],_=c[m+2]-c[f+2],y=c[g]-c[b],P=c[g+1]-c[b+1],E=c[g+2]-c[b+2],R=h<t/2?-1:1,k=v*E-_*P,M=_*y-p*E,x=p*P-v*y,C=R/(Math.hypot(k,M,x)||1);l[h*3]=k*C,l[h*3+1]=M*C,l[h*3+2]=x*C}}step(){super.step();let{p:e,q:t,start:n,spec:i}=this,{cols:r,rows:a}=i,[o,c]=$i.coat.stiff,l=this.memory.elements;for(let h=1;h<a;h++){let u=o*(c/o)**((h-1)/(a-2));for(let d=h*r*3;d<(h+1)*r*3;d+=3){let f=n[d],m=n[d+1],b=n[d+2],g=(l[0]*f+l[4]*m+l[8]*b+l[12]-e[d])*u,p=(l[1]*f+l[5]*m+l[9]*b+l[13]-e[d+1])*u,v=(l[2]*f+l[6]*m+l[10]*b+l[14]-e[d+2])*u;e[d]+=g,e[d+1]+=p,e[d+2]+=v,t[d]+=g*.5,t[d+1]+=p*.5,t[d+2]+=v*.5}}for(let h=0;h<this.seam;h++){let u=(h*r+i.half-1)*3;for(let d=0;d<3;d++)e[u+d]=e[u+3+d]=(e[u+d]+e[u+3+d])/2}}pin(){super.pin();let e=this.body.bone("pelvis");this.memory=(this.memory||new Se).copy(this.body.rest("pelvis")).invert().premultiply(e.matrixWorld)}write(){let{group:e}=this.body;e.updateMatrixWorld();let t=new Se().copy(e.matrixWorld).invert().elements,{p:n}=this,i=this.near=this.near||new Float32Array(n.length);for(let m=0;m<n.length;m+=3)i[m]=t[0]*n[m]+t[4]*n[m+1]+t[8]*n[m+2]+t[12],i[m+1]=t[1]*n[m]+t[5]*n[m+1]+t[9]*n[m+2]+t[13],i[m+2]=t[2]*n[m]+t[6]*n[m+1]+t[10]*n[m+2]+t[14];this.shape(i);let{count:r,fr:a,fc:o,at:c,nor:l,off:h}=this.fine,u=this.mesh.geometry.attributes,d=this.inside.geometry.attributes,{thick:f}=$i.coat;for(let m=0;m<r;m++){let b=Math.floor(m%(r/2)/o),g=m%o,p=b===a-1||g===0||g===o-1?0:f;for(let v=0;v<3;v++){let _=m*3+v;u.position.array[_]=c[_]+l[_]*h[m],d.position.array[_]=u.position.array[_]-l[_]*p,u.normal.array[_]=l[_],d.normal.array[_]=-l[_]}}for(let m of[u,d])m.position.needsUpdate=m.normal.needsUpdate=!0}remove(){super.remove(),this.inside.geometry.dispose(),this.lining.dispose()}};function R0(s){if(!_s)return s;oM(s,_s.scene,{holds:{weapon:"hand_r"}});let e=new ed(s,_s.coat);return s.materials.push(e.material,e.lining),s.cloths=[e],s}function oM(s,e,{holds:t,edge:n=null,shine:i=1}){let{model:r}=s,a=[];r.traverse(h=>h.isMesh&&a.push(h)),a.filter(h=>h.isSkinnedMesh||cM(h,["weapon","staff","shield"])).forEach(h=>h.removeFromParent());for(let h of Object.keys(t))r.getObjectByName(h)?.removeFromParent();for(let h of s.cloths)h.remove();s.cloths=[],s.materials.length=0,e.traverse(h=>{let u=h.isBone&&s.rig.bones.get(h.name);if(!(!u||h.name==="pelvis"||h.name==="root"))for(let d of[u.bone.position,u.place,u.shownPlace])d.copy(h.position)});let o=new Map,c=h=>{if(!o.has(h)){let u=Qu({map:h.map,normalMap:h.normalMap,mask:h.emissiveMap,side:_t,edge:n,shine:i});o.set(h,u),s.materials.push(u)}return o.get(h)},l=[];e.traverse(h=>h.isMesh&&l.push(h));for(let h of l){let u;if(h.isSkinnedMesh){let{bones:d,boneInverses:f}=h.skeleton;u=new ur(h.geometry,c(h.material)),r.add(u),r.updateMatrixWorld(!0),u.bind(new dr(d.map(m=>s.bone(m.name)),f),new Se)}else{u=new ze(h.geometry,c(h.material));let d=h;for(;!t[d.name];)d=d.parent;u.position.copy(d.position),u.quaternion.copy(d.quaternion),u.name=d.name,s.bone(t[d.name]).add(u)}u.castShadow=u.receiveShadow=!0,u.frustumCulled=!1}}function cM(s,e){for(let t=s;t;t=t.parent)if(e.includes(t.name))return!0;return!1}async function lM(s){let{parser:e}=s,{coat:t}=e.json.extras,n=async r=>(await e.getDependency("accessor",r)).array,i=e.json.materials.findIndex(r=>r.name==="coat");s.coat={split:t.split,simSize:t.simSize,fineSize:t.fineSize,sim:[await n(t.sim[1]),await n(t.sim[-1])],fine:[await n(t.fine[1]),await n(t.fine[-1])],map:(await e.getDependency("material",i)).map}}function C0(s){let e=new Map,t=new Map,n=s.clone();return P0(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,a=e.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function P0(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)P0(s.children[n],e.children[n],t)}var k0=["Sword_Regular_A",.03,.19,.31,.43],I0=["Sword_Regular_B",0,.17,.3,.53],L0=["Sword_Regular_C",.05,.3,.7,1.05],D0=["Sword_Attack",.14,.33,.5,.9],td=["Sword_Heavy_Combo",1.85,2.35,2.78,3.45],N0=["Sword_Heavy_Combo",.05,.2,.64,.95],F0=["sword_cut",0,.25,.4,.95],U0=["sword_back",0,.25,.4,.95],Cc={mage:{slash1:F0,slash2:U0,slash3:["sword_spin",0,.34,.55,1.2],slash4:["sword_low",0,.34,.55,1.2],cleave:["sword_leap",.1,.6,.86,1.6],flurry:["sword_flurry",0,.1,.68,1.08],stinger:["sword_stab",0,.26,.5,1],launcher:["sword_rise",0,.22,.4,1.1],wideArc:["sword_turn",0,.34,.6,1.25],airSlash1:F0,airSlash2:U0,airSpin:["sword_air",0,.16,.62,.9],airSlam:["mage_airslam",0,.24,.32,1.05],finish:["sword_leap",0,.6,.86,1.6],parry:["sword_beat",0,.05,.25,.65],castBolt:["hand_bolt",0,.2,.3,.9],castWave:["hand_wave",0,.17,.36,.76],castPull:["hand_pull",0,.2,.4,1],castSky:["hand_sky",0,.28,.4,1.1],castStorm:["hand_storm",0,.5,.6,1.2],stormRise:["hand_ascend",0,.75,.9,1.2],nova:["hand_nova",0,.24,.32,1.15],mend:["hand_mend",0,.7,1,1.4],sweepRight:k0,sweepLeft:I0,whirl:L0,thrust:["mage_stinger",0,.26,.4,1],raise:["mage_launcher",0,.2,.36,1],slam:D0,spin:N0,burst:["hand_nova",0,.24,.32,1.15],cast:["hand_bolt",0,.2,.3,.9]},captain:{sweepRight:D0,sweepLeft:I0,rising:k0,turning:L0,slam:td,chop:td,leap:td,spin:N0,thrust:["mage_stinger",0,.24,.5,1],stab:["mage_stinger",0,.24,.5,1],charge:["captain_charge",0,.3,.9,1.4],bash:["captain_bash",0,.06,.2,.8],shout:["captain_roar",0,.5,1,1.5]}},nd=2.05,hM={walk:["Walk_Loop",1.05],run:["Jog_Fwd_Loop",6.3],sprint:["Sprint_Loop",9.3],back:["jog_back",6.3],left:["jog_left",6.3],right:["jog_right",6.3]},O0={...hM,dodge:["dodge_front","dodge_left","dodge_back","dodge_right"],rise:["NinjaJump_Start"],fall:["NinjaJump_Idle_Loop"],land:["NinjaJump_Land"],thrown:["Hit_Knockback"],stand:["LayToIdle"],dead:["Death01"]},Aa={mage:{...O0,idle:["hand_idle"],poised:["hand_poised"],ward:["hand_guard"],stagger:["Hit_Chest"],stunned:["captain_kneel"]},captain:{...O0,idle:["captain_idle"],idle2:["captain_idle2"],ward:["captain_idle"],stagger:["Idle_Shield_Break"],stunned:["captain_kneel"]}};var ws={rest:.1,play:.2,loose:.3,weak:.32,dead:.6,hook:.6,thrown:1.15,calm:.62,bend:[48,66,58],rate:13},uM=["index","middle","ring","pinky"],dM=Math.PI/180,fM=new T(1,0,0),pM=new Ke,Pc=class{constructor(e,t,n){this.free=n,this.time=t*5,this.list=[];for(let i of["l","r"])uM.forEach((r,a)=>{let o=["01","02","03"].map(c=>e.bone(`${r}_${c}_${i}`));this.list.push({side:i,i:a,joints:o,open:ws.rest})}),this.list.push({side:i,i:.5,thumb:!0,joints:[null,e.bone("thumb_02_"+i),e.bone("thumb_03_"+i)],open:ws.rest})}want(e,{side:t,i:n,thumb:i}){let r=ws,{state:a}=e;if(a==="dead")return r.dead;if(t==="l"&&this.free.length)return this.magic(e,i?0:n);if(a==="stunned"||a==="stagger")return r.weak;if(a==="move")return t==="l"?.02:e.phase==="windup"?r.loose*(.45+.25*n):e.phase==="active"?0:r.rest;if(a==="ward"||a==="blink")return 0;let o=this.time*.9+(t==="l"?0:2.6)-n*.22,c=Math.max(0,Math.sin(o))**6;return r.rest+r.play*c*(i?.5:1)+.03*Math.sin(o*2.3+n)}magic(e,t){let n=ws,i=.07*Math.sin(this.time*1.7-t*.7);if(e.state==="ward"||e.gesture)return n.thrown;if(e.state!=="move")return n.calm-.09*t+i;let{phase:r,move:a}=e;return this.free.includes(a.clip)?a.clip==="castPull"?r==="windup"?.9:.05:r==="windup"?n.hook-.08*t:r==="active"?n.thrown:.9-.06*t+i:n.calm-.12*t}update(e,t,n){this.time+=t;for(let i of this.list){let r=this.want(e,i),a=r<i.open?ws.rate*2:ws.rate-i.i*1.5;i.open+=(r-i.open)*(1-Math.exp(-a*t));let o=_e(i.open)*n;i.joints.forEach((c,l)=>c?.quaternion.multiply(pM.setFromAxisAngle(fM,-o*ws.bend[l]*(i.thumb?.5:1)*dM)))}}};var hn={palm:[.1,.1,0],rest:.3,ward:.8,windup:1,hit:1.7,rate:16,arcs:5,every:.06,width:.007,colour:[.9,2.4,6]},id=7,Ra=(s,e)=>s+Math.random()*(e-s),kc=class{constructor(e){this.power=0,this.wait=0;let t=new ie(...hn.colour),n={color:t,transparent:!0,blending:Hn,depthWrite:!1};this.group=new Vt,this.group.position.set(...hn.palm),this.core=new ze(new mr(.03,12,8),new Tt({color:t.clone().multiplyScalar(1.4)})),this.halo=new No(new ra({...n,map:mM(),color:t.clone().multiplyScalar(.3)})),this.group.add(this.core,this.halo),e.bone("hand_l").add(this.group);let i=new at;this.points=new Fe(new Float32Array(hn.arcs*(id-1)*18),3),i.setAttribute("position",this.points),this.arcs=new ze(i,new Tt({...n,side:_t})),this.arcs.frustumCulled=!1,this.long=e.bone("hand_l").position.length(),e.bone("lowerarm_l").add(this.arcs)}want(e){let{state:t}=e;return t==="dead"||t==="stunned"||t==="stagger"?0:t==="ward"?hn.ward:e.gesture?hn.hit*(1-e.gesture.t/e.gesture.time):this.casts(e)?e.phase==="windup"?hn.windup:e.phase==="active"?hn.hit:hn.rest:hn.rest}update(e,t,n){this.casts=n,this.power=wt(this.power,this.want(e),hn.rate,t);let i=.9+Math.random()*.2;this.core.scale.setScalar(.5+this.power),this.halo.scale.setScalar((.2+.26*this.power)*i),this.halo.material.opacity=Math.min(1,.3+.4*this.power),this.arcs.material.opacity=Math.min(1,this.power*.9),!((this.wait-=t)>0)&&(this.wait=hn.every,this.draw())}draw(){let e=this.points.array,t=0,n=Math.ceil(hn.arcs*Math.min(1,this.power));for(let i=0;i<hn.arcs;i++){let r=Ra(0,6.283),a=Ra(0,.5),o=Ra(.75,1.45),c=null;for(let l=0;l<id;l++){let h=l/(id-1),u=this.long*(a+(o-a)*h),d=.052+Ra(0,.028);r+=Ra(-.75,.95);let f=i<n?hn.width*(1.2-Math.abs(h-.5))*(.6+.5*this.power):0,[m,b]=[Math.sin(r),Math.cos(r)],g=[[m*d-b*f,u-f,b*d+m*f],[m*d+b*f,u+f,b*d-m*f]];if(c)for(let p of[c[0],c[1],g[0],c[1],g[1],g[0]])for(let v of p)e[t++]=v;c=g}}this.points.needsUpdate=!0}};function mM(){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),n=t.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);n.addColorStop(0,"rgba(255,255,255,1)");for(let i=.1;i<1;i+=.1)n.addColorStop(i,`rgba(255,255,255,${(1-i)**3})`);return n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,64,64),new pr(e)}var dd={captain:{at:[.1,-.12,.42],dir:[-.1,1,.05],out:[1,-.5,0],swing:.1,steady:.5}},fd={mage:{at:[-.3,-.36,-.02],dir:[-.42,-.42,-.8],out:[-.7,-.3,-.8],swing:.3,steady:1},captain:{at:[-.32,-.34,.02],dir:[-.42,-.4,-.8],out:[-.8,-.3,-.7],swing:.3,steady:1}},sd={elbow:[28,176],wrist:62},gM={l:[.03,.1,0],r:[-.03,.1,0]},rd=Math.PI/180,bM=()=>new T,G0=()=>new Ke,[Ji,Tn,un,Zt,Ut,Qi,Ms,Ca,Pa,ad,B0,_i,od,z0,cd,ld,hd]=Array.from({length:17},bM),[wi,Ia,Ic,ud,Lc]=Array.from({length:5},G0),H0=new T(0,1,0),V0=new Se;function ka(s,e){s.parent.getWorldQuaternion(Ia),Lc.copy(Ia).invert().multiply(e).multiply(Ia),s.quaternion.premultiply(Lc).normalize(),s.updateMatrixWorld(!0)}function xM(s,e){s.parent.getWorldQuaternion(Ia).invert(),s.quaternion.copy(Ia.multiply(e)).normalize(),s.updateMatrixWorld(!0)}var dn=(s,e)=>e.setFromMatrixPosition(s.matrixWorld),La=class{constructor(e,t,n="l",i=14){this.body=e,this.spec=t,this.hand=n,this.rate=i,this.arms=Object.fromEntries(["l","r"].map(r=>[r,["upperarm_","lowerarm_","hand_"].map(a=>e.bone(a+r))])),this.chest=e.bone("spine_03"),this.restTurn=G0().setFromRotationMatrix(e.rest("spine_03")).invert(),this.weight=0,this.fresh=!0}update(e,t){if(this.weight=this.fresh?e:this.weight+_e(e-this.weight,-t*this.rate,t*this.rate),this.fresh=!1,this.weight<.001)return;let{spec:n,body:i}=this,[r,a,o]=this.arms[this.hand],c=gM[this.hand];i.group.updateMatrixWorld(!0),this.chest.getWorldQuaternion(wi).multiply(this.restTurn),od.set(1,0,0).applyQuaternion(wi).setY(0).normalize(),z0.crossVectors(od,H0),Ic.setFromRotationMatrix(V0.makeBasis(od,H0,z0)),ld.copy(dn(this.chest,ld));let l=[r,a,o].map(h=>h.quaternion.clone());hd.set(...c).applyMatrix4(o.matrixWorld),Pa.set(...n.at).multiplyScalar(i.scale),B0.copy(Pa).applyQuaternion(Ic),Pa.applyQuaternion(wi).lerp(B0,.4).add(ld).lerp(hd,n.swing),_i.set(...n.dir).normalize(),Ca.copy(_i).applyQuaternion(Ic),_i.applyQuaternion(wi).lerp(Ca,n.steady).normalize(),cd.set(...n.out).applyQuaternion(Ic),ad.copy(Pa);for(let h=0;h<3;h++)this.reach(r,a,o,ad,cd),Ut.copy(dn(o,un)).sub(dn(a,Tn)).normalize(),Ut.addScaledVector(_i,-Ut.dot(_i)),Ut.length()<.2&&Ut.addScaledVector(cd,-.4).addScaledVector(_i,-Ut.dot(_i)),Ut.normalize(),ud.setFromRotationMatrix(V0.makeBasis(Zt.crossVectors(Ut,_i),Ut,_i)),h===0&&this.twist(a,o,.6),xM(o,ud),ad.add(Pa).sub(hd.set(...c).applyMatrix4(o.matrixWorld));[r,a,o].forEach((h,u)=>{let d=h.quaternion.clone();h.quaternion.copy(l[u]).slerp(d,this.weight)}),r.updateMatrixWorld(!0)}twist(e,t,n){un.copy(dn(t,un)).sub(dn(e,Tn)).normalize(),Zt.set(0,0,1).applyQuaternion(t.getWorldQuaternion(Lc)),Qi.set(0,0,1).applyQuaternion(ud),Zt.addScaledVector(un,-Zt.dot(un)).normalize(),Qi.addScaledVector(un,-Qi.dot(un)).normalize();let i=Math.atan2(Ji.crossVectors(Zt,Qi).dot(un),Zt.dot(Qi));ka(e,wi.setFromAxisAngle(un,i*n))}reach(e,t,n,i,r){dn(e,Ji);let a=Ji.distanceTo(dn(t,Tn)),o=Tn.distanceTo(dn(n,un));Ms.copy(i).sub(Ji);let c=_e(Ms.length(),Math.abs(a-o)+.04,(a+o)*.985);Ms.normalize();let l=_e((a*a+c*c-o*o)/(2*a*c),-1,1);Ca.copy(r).addScaledVector(Ms,-r.dot(Ms)).normalize(),Ca.multiplyScalar(a*Math.sqrt(1-l*l)).addScaledVector(Ms,a*l).normalize(),Zt.copy(Tn).sub(Ji).normalize(),ka(e,wi.setFromUnitVectors(Zt,Ca)),Ut.copy(Ji).addScaledVector(Ms,c),dn(t,Tn),Zt.copy(dn(n,un)).sub(Tn).normalize(),Ut.sub(Tn).normalize(),ka(t,wi.setFromUnitVectors(Zt,Ut))}limit(){for(let e of["l","r"]){let[t,n,i]=this.arms[e];t.updateWorldMatrix(!0,!0),dn(t,Ji),dn(n,Tn),dn(i,un),Zt.copy(Ji).sub(Tn).normalize(),Ut.copy(un).sub(Tn).normalize();let r=Math.acos(_e(Zt.dot(Ut),-1,1)),a=_e(r,sd.elbow[0]*rd,sd.elbow[1]*rd);Math.abs(a-r)>.001&&Qi.crossVectors(Zt,Ut).lengthSq()>1e-6&&(ka(n,wi.setFromAxisAngle(Qi.normalize(),a-r)),Ut.copy(dn(i,un)).sub(Tn).normalize()),Zt.set(0,1,0).applyQuaternion(i.getWorldQuaternion(Lc));let o=Math.acos(_e(Zt.dot(Ut),-1,1)),c=sd.wrist*rd;o>c&&ka(i,wi.setFromAxisAngle(Qi.crossVectors(Zt,Ut).normalize(),o-c))}}};var Mi={tip:{rate:1.45,calm:.4,most:.42},full:6.5,start:{tip:2.1,sink:.5},stop:{tip:4.4,sink:2.3,brace:1},corner:{from:.75,tip:2.8,sink:1},brace:{front:.36,rear:.12,hips:.09,hold:.3,gone:8},strike:{light:.16,heavy:.75,big:1,tip:2.7,sink:.75,arm:5,rise:1.5},lag:{rate:8.5,most:.85},change:{twist:.085,roll:.07,lean:.05,arm:.12,elbow:.09,head:.08,sink:.028,snap:[1.65,2.5],in:11,out:5}},W0={pelvis:.62,spine_01:-.12,spine_02:-.16,spine_03:-.14,neck_01:-.1,Head:-.1},yM=new Set(["move","dead","stunned","stagger"]),pd=new pe,Nc=class{constructor(e){this.seed=1+Math.round(e*7919),this.tip=new pe,this.tipping=new pe,this.change={twist:0,roll:0,lean:0,arm:0,elbow:0,head:0,sink:0},this.snap=2,this.sign=1,this.reset()}reset(){this.tip.set(0,0),this.tipping.set(0,0),this.way=new pe,this.fast=0,this.brace=0,this.braceT=0,this.braceWay=0,this.lag=0,this.changed=0,this.phase="",this.told=[]}chance(){return this.seed=this.seed*48271%2147483647,this.seed/2147483647}push(e,t,n){this.tipping.x+=e*n,this.tipping.y+=t*n}update(e,t,n){if(t<=0)return;this.strike(e,n),this.travel(e,t,n),this.swing(t),this.braceT-=t,this.braceT<=0&&(this.brace=wt(this.brace,0,Mi.brace.gone,t));let{lag:i,change:r}=Mi;this.lag=_e(this.lag-n.turning*t,-i.most,i.most),this.lag=wt(this.lag,0,e.state==="move"?26:i.rate,t);let a=e.state==="move"&&n.body.look.blades.includes(e.move.clip)&&e.move.clip!=="finish";this.changed=wt(this.changed,a?1:0,a?r.in:r.out,t)}swing(e){let{rate:t,calm:n,most:i}=Mi.tip,r=t*Math.PI*2,a=Math.ceil(e/.009),o=e/a;for(let c=0;c<a;c++)this.tipping.addScaledVector(this.tip,-r*r*o).multiplyScalar(Math.exp(-2*n*r*o)),this.tip.addScaledVector(this.tipping,o);this.tip.clampLength(0,i)}travel(e,t,n){let{start:i,stop:r,corner:a,full:o}=Mi,c=n.speed.x,l=n.speed.z,h=Math.hypot(c,l);if(yM.has(e.state)||e.airborne){this.fast=0,this.way.set(c,l);return}let u=d=>_e(d/o,.3,1.25);if(!this.fast&&h>1.6&&e.state!=="blink")this.fast=h,this.way.set(c,l),this.push(c/h,l/h,i.tip*u(Math.hypot(e.vx,e.vz))),n.sinking-=i.sink,this.brace=0,this.told.push("start");else if(this.fast>1.6&&h<this.fast*.5){let d=this.way.length()||1,f=u(this.fast);this.push(-this.way.x/d,-this.way.y/d,r.tip*f),n.sinking-=r.sink*f,this.catchHimself(Math.atan2(this.way.x,this.way.y),r.brace*f),this.fast=0,this.told.push("stop")}else if(this.fast||e.state==="blink"){this.fast=Math.max(h,wt(this.fast,h,2.5,t));let d=this.way.length()>1&&h>2.2?ln(Math.atan2(this.way.x,this.way.y),Math.atan2(c,l)):0;Math.abs(d)>a.from&&e.state!=="blink"&&(pd.set(c,l).sub(this.way).normalize(),this.push(pd.x,pd.y,a.tip*u(h)),n.sinking-=a.sink*u(h),this.way.set(c,l),this.told.push("turn")),this.way.x=wt(this.way.x,c,4.5,t),this.way.y=wt(this.way.y,l,4.5,t)}}catchHimself(e,t){this.brace=t,this.braceT=Mi.brace.hold,this.braceWay=e}strike(e,t){let{strike:n}=Mi,i=e.state==="move"?e.phase:"",r=e.state==="move"?e.move:null;if(r&&(r!==this.move||e.moveT<this.moveT)&&(this.vary(),this.brace=0),i==="recovery"&&this.phase!=="recovery"&&r.damage){let a=n[r.strength]||0,o=Math.sin(e.yaw),c=Math.cos(e.yaw);this.push(o,c,n.tip*a),t.sinking-=n.sink*a,t.kick("lowerarm_r",t.sideways(),n.arm*a);let l=r.dash>4;a>.5&&!e.airborne&&!l&&this.catchHimself(e.yaw,.8*a),this.force=a}else!i&&this.phase==="recovery"&&this.force>.5&&(this.push(-Math.sin(e.yaw),-Math.cos(e.yaw),n.rise*this.force),this.force=0);this.phase=i,this.move=r,this.moveT=r?e.moveT:0}vary(){let{change:e}=Mi;this.sign=-this.sign;for(let t in this.change)this.change[t]=e[t]*(this.chance()*2-1);this.change.twist=e.twist*this.sign*It(.35,1,this.chance()),this.change.arm=e.arm*(this.chance()<.5?-1:1)*It(.3,1,this.chance()),this.snap=It(...e.snap,this.chance())}aim(e,t){if(this.brace<.02)return;let{front:n,rear:i}=Mi.brace,r=Math.sin(this.braceWay),a=Math.cos(this.braceWay),o=e.map(l=>l.want.x*r+l.want.z*a),c=o[0]>o[1]?0:1;e.forEach((l,h)=>{let u=(h===c?n:-i)*this.brace*t;l.want.x+=r*u,l.want.z+=a*u})}bend(e,t){let{body:n,ahead:i,side:r}=e,{x:a,y:o}=this.tip,c=a*i.x+o*i.z,l=a*r.x+o*r.z,h=n.bone("pelvis");e.turn(h,r,c*.5*t),e.turn(h,i,-l*.5*t);for(let[f,m]of[["spine_01",.18],["spine_02",.24],["spine_03",.2],["neck_01",-.3],["Head",-.35]])e.turn(n.bone(f),r,c*m*t),e.turn(n.bone(f),i,-l*m*t);if(Math.abs(this.lag)>.002)for(let f in W0)e.turn(n.bone(f),Dc,this.lag*W0[f]*t);let u=this.change,d=this.changed*t;d<.01||(e.turn(h,r,u.lean*d),e.turn(n.bone("spine_02"),Dc,u.twist*.5*d),e.turn(n.bone("spine_03"),Dc,u.twist*.5*d),e.turn(n.bone("spine_03"),i,u.roll*d),e.turn(n.bone("upperarm_r"),r,u.arm*d),e.turn(n.bone("lowerarm_r"),Dc,u.elbow*d),e.turn(n.bone("Head"),i,u.head*d))}hold(e){let t=Mi.brace.hips*this.brace;return e.x-=Math.sin(this.braceWay)*t,e.z-=Math.cos(this.braceWay)*t,e}get low(){return(Math.abs(this.change.sink)-.01)*-this.changed}},Dc=new T(0,1,0);var Ot={springs:{spine_01:[7,.62,.8],spine_02:[6.5,.58,.8],spine_03:[6,.55,.8],neck_01:[5,.55,.6],Head:[4.2,.55,.55],clavicle_l:[6,.5,.7],clavicle_r:[6,.5,.75],upperarm_l:[7,.65,.92],upperarm_r:[7,.55,.92],lowerarm_l:[7,.65,.92],lowerarm_r:[6.5,.5,.94],hand_l:[7,.7,.94],hand_r:[6,.45,.94]},ahead:{hips:.062,spine:.04,arm:.02,hand:.006},sway:{rate:1.9,calm:.42,most:.6},sink:{rate:2.6,calm:.5,most:.34},hit:{trunk:10,twist:4.5,head:10,sink:1.1},strike:{trunk:.9,hand:5},landing:{sink:.3,trunk:.2},lean:{speed:.016,push:.011,bank:.022,most:.3},step:{far:.2,turn:.6,time:.17,high:.09},breath:{calm:.27,tired:.75,deep:.022,deeper:.05,rest:7},look:{most:1.15,up:.5,far:16,rate:7},effort:1},Da=new T(0,1,0),Pe=new T,$t=new T,jn=new T,Jt=new Ke,Ss=new Ke,Es=new Ke,q0={spine_01:.2,spine_02:.3,spine_03:.3,neck_01:.12,Head:.08};function X0(s,e){let t=s.w<0?-1:1,n=Math.hypot(s.x,s.y,s.z),i=n<1e-6?2*t:2*Math.atan2(n,s.w*t)*t/n;return e.set(s.x*i,s.y*i,s.z*i)}function vM(s,e){let t=s.length();return t<1e-7?e.identity():e.setFromAxisAngle(jn.copy(s).divideScalar(t),t)}var Ir=(s,e)=>Math.sin(s*1.13+e)*.5+Math.sin(s*2.37+e*2.1)*.3+Math.sin(s*.61+e*.7)*.4,Fc=class{constructor(e,t=0){this.body=e,this.seed=t,this.numbers=Ot;let n=i=>e.bone(i);this.springs=Object.entries(Ot.springs).map(([i,r])=>({name:i,numbers:r,bone:n(i),at:n(i).quaternion.clone(),was:n(i).quaternion.clone(),speed:new T})),this.byName=new Map(this.springs.map(i=>[i.name,i])),this.sway=new T,this.swaying=new T,this.sunk=0,this.sinking=0,this.lean=new pe,this.speed=new T,this.push=new T,this.lastAt=new T,this.lastYaw=0,this.time=t*7,this.breath=t*3,this.tired=0,this.look=new pe,this.stand=0,this.feet=["l","r"].map(i=>({side:i,upper:n("thigh_"+i),lower:n("calf_"+i),foot:n("foot_"+i),low:Pe.setFromMatrixPosition(e.rest("foot_"+i)).y*e.scale,want:new T,wantTurn:new Ke,at:new T,turn:new Ke,from:new T,fromTurn:new Ke,yaw:0,stepT:-1,stepFor:Ot.step.time,held:!1,raised:0})),this.weight=new Nc(t),this.fresh=!0,this.stops=[]}listen({events:e}){this.heard=e;let t=(n,i)=>this.stops.push(e.on(n,i));t("hit",n=>{n.target===this.actor?this.struck(n,n.guarded?.45:1):n.source===this.actor&&!n.soldier?this.landed(n,1):n.source===this.actor&&this.landed(n,.35)}),t("block",n=>n.target===this.actor&&this.struck(n,.5)),t("parry",n=>{n.target===this.actor?this.landed(n,1.4):n.source===this.actor&&this.struck({...n,dirX:-n.dirX,dirZ:-n.dirZ,damage:45},1)}),t("bump",n=>n.actor===this.actor&&this.struck({...n,damage:16},.6)),t("land",n=>n.actor===this.actor&&this.fell(n.speed??(n.hard?13:8))),t("move",n=>{n.actor===this.actor&&(this.tired=Math.min(1,this.tired+.09))})}struck({dirX:e,dirZ:t,damage:n=20},i){let{hit:r}=Ot,a=_e(n/25,.35,1.7)*i;Pe.set(t,0,-e),this.swaying.addScaledVector(Pe,r.trunk*a);let o=this.lastYaw,c=e*Math.cos(o)-t*Math.sin(o);this.swaying.y+=r.twist*a*(Math.abs(c)>.2?Math.sign(c):Math.sin(this.time*9)>0?1:-1),this.kick("Head",Pe,-r.head*a*.6),this.kick("neck_01",Pe,-r.head*a*.4);for(let l of["l","r"])this.kick("upperarm_"+l,Pe,-r.head*a*.5);this.sinking-=r.sink*a,this.tired=Math.min(1,this.tired+.15)}landed({dirX:e=0,dirZ:t=0},n){let{strike:i}=Ot;Pe.set(t,0,-e),this.swaying.addScaledVector(Pe,-i.trunk*n),this.kick("hand_r",Pe,-i.hand*n),this.kick("lowerarm_r",Pe,-i.hand*.5*n)}recoil(e){let t=$t.set(Math.cos(this.lastYaw),0,-Math.sin(this.lastYaw)).clone();for(let n of["l","r"])this.kick("upperarm_"+n,t,7*e),this.kick("lowerarm_"+n,t,-11*e);this.kick("spine_03",t,-4*e)}fell(e){let{landing:t}=Ot;this.sinking-=t.sink*e,Pe.set(Math.cos(this.lastYaw),0,-Math.sin(this.lastYaw)),this.swaying.addScaledVector(Pe,t.trunk*e)}kick(e,t,n){let i=this.byName.get(e);i.bone.parent.getWorldQuaternion(Jt).invert(),i.speed.addScaledVector($t.copy(t).applyQuaternion(Jt),n)}update(e,t,n){this.actor=e,e.ctx&&this.heard!==e.ctx.events&&this.listen(e.ctx);let{group:i}=this.body,r=this.lastAt.distanceTo(i.position);(this.fresh||r>3)&&this.reset(),this.measure(t),this.weight.update(e,t,this),t>0&&this.balance(t,n),i.updateMatrixWorld(!0),this.aimFeet();let a=Ot.effort;a>0&&(this.bend(e,t,n,a),this.follow(t,n),this.body.hold.limit(),this.plant(e,t,n),n.limp||this.clearFloor(),!n.limp&&!e.airborne&&this.clearToes()),this.fresh=!1}reset(){this.fresh=!0;let{group:e}=this.body;this.lastAt.copy(e.position),this.lastYaw=e.rotation.y,this.speed.set(0,0,0),this.sway.set(0,0,0),this.swaying.set(0,0,0),this.sunk=this.sinking=0;for(let t of this.springs)t.at.copy(t.bone.quaternion),t.was.copy(t.bone.quaternion),t.speed.set(0,0,0);for(let t of this.feet)t.held=!1;this.weight.reset()}sideways(){return new T(Math.cos(this.lastYaw),0,-Math.sin(this.lastYaw))}measure(e){let{group:t}=this.body;if(this.turning=0,e<=0)return;Pe.copy(t.position).sub(this.lastAt).divideScalar(e),Pe.y=0;let n=1-Math.exp(-14*e);$t.copy(this.speed),this.speed.lerp(Pe,n),this.push.copy(this.speed).sub($t).divideScalar(e),this.turning=_e(ln(this.lastYaw,t.rotation.y)/e,-9,9),this.lastAt.copy(t.position),this.lastYaw=t.rotation.y}balance(e,{limp:t}){let{sway:n,sink:i,lean:r,breath:a}=Ot,o=Math.ceil(e/.009),c=e/o,l=n.rate*Math.PI*2,h=i.rate*Math.PI*2;for(let v=0;v<o;v++)this.swaying.addScaledVector(this.sway,-l*l*c).multiplyScalar(Math.exp(-2*n.calm*l*c)),this.sway.addScaledVector(this.swaying,c),this.sinking=(this.sinking-this.sunk*h*h*c)*Math.exp(-2*i.calm*h*c),this.sunk=_e(this.sunk+this.sinking*c,-i.most,.05);this.sway.clampLength(0,n.most);let u=Math.sin(this.lastYaw),d=Math.cos(this.lastYaw),f=v=>v.x*u+v.z*d,m=v=>v.x*d-v.z*u,b=this.speed.length(),g=_e(f(this.speed)*r.speed+f(this.push)*r.push*.5,-r.most,r.most),p=_e(m(this.speed)*r.speed+m(this.push)*r.push*.5+this.turning*b*r.bank*.25,-r.most,r.most);this.lean.x=wt(this.lean.x,t?0:g,9,e),this.lean.y=wt(this.lean.y,t?0:p,9,e),this.tired=Math.max(0,this.tired-e/a.rest),this.time+=e,this.breath+=e*It(a.calm,a.tired,this.tired)*Math.PI*2}aimFeet(){for(let e of this.feet)e.want.setFromMatrixPosition(e.foot.matrixWorld),e.foot.getWorldQuaternion(e.wantTurn),e.raised=e.want.y-this.body.group.position.y-e.low;Ot.effort>0&&this.weight.aim(this.feet,this.body.scale)}turn(e,t,n){e.parent.getWorldQuaternion(Es),Jt.copy(Es).invert(),e.quaternion.premultiply(Ss.setFromAxisAngle($t.copy(t).applyQuaternion(Jt),n))}bend(e,t,{free:n,limp:i,tense:r},a){let{body:o,time:c,tired:l}=this,{breath:h}=Ot,u=this.side||(this.side=new T),d=this.ahead||(this.ahead=new T);d.set(Math.sin(this.lastYaw),0,Math.cos(this.lastYaw)),u.set(d.z,0,-d.x);let f=i?0:1,m=o.bone("pelvis"),b=Ir(c*.55,this.seed)*n*f;Pe.copy(u).multiplyScalar(.03*b*a),Pe.y+=(this.sunk+this.weight.low)*a+(Math.cos(this.breath)*.004-.004)*f,Pe.addScaledVector(d,this.lean.x*.12).addScaledVector(u,this.lean.y*.12),i||this.weight.hold(Pe),m.parent.getWorldQuaternion(Jt).invert(),m.position.add(Pe.applyQuaternion(Jt).divideScalar(o.scale)),this.turn(m,d,.035*b*a),this.turn(m,Da,.05*Ir(c*.4,this.seed+4)*n*f*a),this.turn(m,u,this.lean.x*.45),this.turn(m,d,-this.lean.y*.45),m.updateMatrixWorld(!0);let g=Math.sin(this.breath),p=It(h.deep,h.deeper,l)*f,v=this.sway.length(),_=this.axis||(this.axis=new T);v>1e-5&&_.copy(this.sway).divideScalar(v);for(let y in q0){let P=o.bone(y),E=q0[y];v>1e-5&&this.turn(P,_,v*E*a),this.turn(P,u,this.lean.x*.55*E),this.turn(P,d,-(this.lean.y*.55+.05*b*a)*E),P.updateWorldMatrix(!1,!1)}this.turn(o.bone("spine_02"),u,-g*p*a),this.turn(o.bone("spine_03"),u,-g*p*.8*a),this.turn(o.bone("neck_01"),u,g*p*1.3*a);for(let[y,P]of[["l",1],["r",-1]]){this.turn(o.bone("clavicle_"+y),d,P*g*p*1.4*a);let E=(.35+.65*n)*f*a;this.turn(o.bone("upperarm_"+y),u,.045*Ir(c*.9,this.seed+P)*E),this.turn(o.bone("lowerarm_"+y),Da,.06*Ir(c*1.1,this.seed+2+P)*E),this.turn(o.bone("hand_"+y),u,.08*Ir(c*1.3,this.seed+5+P)*E)}if(r>0){let y=Math.sin(c*61)*.5+Math.sin(c*47+1)*.5;this.turn(o.bone("upperarm_r"),u,.014*r*y),this.turn(o.bone("spine_03"),Da,.007*r*y)}this.weight.bend(this,a),this.watch(e,t,n,a,u)}watch(e,t,n,i,r){let{look:a}=Ot,o=this.enemy(e),c=0,l=0;if(o){let h=o.x-this.lastAt.x,u=o.z-this.lastAt.z,d=ln(this.lastYaw,Math.atan2(h,u));c=Math.abs(d)<2.1?_e(d,-a.most,a.most):0,l=_e(Math.atan2(o.y-e.y,Math.max(1,Math.hypot(h,u))),-a.up,a.up)}else c=.5*_e(Ir(this.time*.35,this.seed+9)*1.6,-1,1);this.look.x=wt(this.look.x,c*n,a.rate,t),this.look.y=wt(this.look.y,l*n,a.rate,t);for(let[h,u]of[["spine_03",.16],["neck_01",.34],["Head",.5]]){let d=this.body.bone(h);this.turn(d,Da,this.look.x*u*i),this.turn(d,r,-this.look.y*u*i)}}enemy(e){if(e.kind!=="mage")return e.ctx?.mage;if(e.locked)return e.locked;let t=null,n=Ot.look.far;for(let i of e.ctx?.elites||[]){let r=i.alive?e.distanceTo(i):99;r<n&&([t,n]=[i,r])}return t}follow(e,{limp:t}){for(let n of this.springs){let i=n.bone.quaternion;if(e>0){let[r,a,o]=n.numbers,c=r*Math.PI*2*(t?.7:1);X0(Jt.copy(i).multiply(Ss.copy(n.was).invert()),Pe).divideScalar(e),Pe.length()>45&&Pe.setLength(45);let l=Pe.multiplyScalar(o).clone(),h=Math.ceil(e/.009),u=e/h;for(let d=0;d<h;d++){Ss.copy(n.was).slerp(i,(d+1)/h),X0(Jt.copy(Ss).multiply(Ss.copy(n.at).invert()),Pe);let f=2*a*c;n.speed.addScaledVector(Pe,c*c*u).addScaledVector(l,f*u).multiplyScalar(1/(1+f*u)),n.at.premultiply(vM(Pe.copy(n.speed).multiplyScalar(u),Jt)).normalize()}}n.was.copy(i),n.bone.quaternion.copy(n.at)}}clearFloor(){let e=this.body.bone("hand_r");e.updateWorldMatrix(!0,!1);let t=this.body.weaponTip(this.p1||(this.p1=new T)),n=this.body.group.position.y+.04-t.y;if(n<=0)return;Pe.setFromMatrixPosition(e.matrixWorld),t.sub(Pe);let i=t.length(),r=Math.asin(_e(t.y/i,-1,1)),a=Math.asin(_e((t.y+n)/i,-1,1));if(jn.set(-t.z,0,t.x),jn.lengthSq()<1e-6)return;let o=(this.p2||(this.p2=new T)).copy(jn).normalize();this.turn(e,o,a-r),e.updateMatrixWorld(!0)}clearToes(){let e=this.body.group.position.y,t=this.sideways();for(let n of this.feet){n.toes=n.toes||this.body.bone("ball_"+n.side),n.toesLow=n.toesLow??Pe.setFromMatrixPosition(this.body.rest("ball_"+n.side)).y*this.body.scale*.8,n.foot.updateWorldMatrix(!0,!0),Pe.setFromMatrixPosition(n.foot.matrixWorld),$t.setFromMatrixPosition(n.toes.matrixWorld).sub(Pe);let i=e+n.toesLow-Pe.y-$t.y;if(i<=0)continue;let r=$t.length(),a=Math.asin(_e(($t.y+i)/r,-1,1))-Math.asin(_e($t.y/r,-1,1));jn.crossVectors($t,Da),jn.lengthSq()<1e-5&&jn.copy(t).negate(),this.turn(n.foot,t.copy(jn).normalize(),Math.min(a,.7)),n.foot.updateMatrixWorld(!0)}}plant(e,t,{stands:n,walks:i}){let{step:r}=Ot,{body:a}=this,o=a.group.position.y;this.stand=n?Math.min(1,this.stand+t*14):Math.max(0,this.stand-t*14),this.fresh&&(this.stand=n?1:0);let c=n&&!i,[l,h]=this.feet;for(let u of this.feet){let d=u===l?h:l;if(!c||u.raised>.09*a.scale||!u.held&&u.stepT<0&&u.at.y-u.want.y>.05){(u.held||u.stepT>=0)&&(u.held=!1,u.stepT=-1);let m=this.fresh?1:1-Math.exp(-32*t);u.gap=u.gap||new T,u.gap.copy(u.at).sub(u.last||u.want),(this.fresh||u.gap.length()>1.2)&&u.gap.set(0,0,0),u.at.copy(u.want).addScaledVector(u.gap,1-m),u.turn.slerp(u.wantTurn,Math.max(m,.35))}else if(u.stepT>=0){u.stepT+=t;let m=_e(u.stepT/u.stepFor),b=m*m*(3-2*m);u.at.copy(u.from).lerp(u.want,b),u.at.y+=Math.sin(m*Math.PI)*u.lift,u.turn.copy(u.fromTurn).slerp(u.wantTurn,b),m>=1&&(u.stepT=-1,u.held=!0,u.yaw=this.lastYaw)}else if(!u.held)u.held=!0,u.yaw=this.lastYaw;else{let m=Math.hypot(u.want.x-u.at.x,u.want.z-u.at.z),b=Math.abs(ln(u.yaw,this.lastYaw)),g=m>r.far*a.scale||b>r.turn||Math.abs(u.want.y-u.at.y)>.08,p=d.stepT>=0&&m<.4,v=!p&&m<.4&&Math.hypot(d.want.x-d.at.x,d.want.z-d.at.z)>m+.01&&d.held;g&&!p&&!v&&(u.stepT=0,u.stepFor=r.time/(1+Math.max(0,m-.25)*2),u.lift=(r.high+Math.min(.1,m*.08))*a.scale*.8,u.from.copy(u.at),u.fromTurn.copy(u.turn),u.held=!1)}u.at.y<o+u.low*.5&&c&&(u.at.y=Math.max(u.at.y,o+u.low*.6)),(u.last||(u.last=new T)).copy(u.want)}if(!(this.stand<=0)){this.lowerHips();for(let u of this.feet)this.reach(u)}}lowerHips(){let e=0;for(let n of this.feet){Pe.setFromMatrixPosition(n.upper.matrixWorld),$t.setFromMatrixPosition(n.lower.matrixWorld),jn.setFromMatrixPosition(n.foot.matrixWorld),n.long=(Pe.distanceTo($t)+$t.distanceTo(jn))*.995;let i=Math.hypot(n.at.x-Pe.x,n.at.z-Pe.z),r=Math.sqrt(Math.max(.09,n.long*n.long-i*i));e=Math.max(e,Pe.y-n.at.y-r)}if(e=Math.min(e,.2)*this.stand,e<1e-4)return;let t=this.body.bone("pelvis");t.parent.getWorldQuaternion(Jt).invert(),t.position.add(Pe.set(0,-e,0).applyQuaternion(Jt).divideScalar(this.body.scale)),t.updateMatrixWorld(!0)}reach(e){let{upper:t,lower:n,foot:i}=e,r=this.p1||(this.p1=new T),a=this.p2||(this.p2=new T),o=this.p3||(this.p3=new T),c=this.p4||(this.p4=new T);r.setFromMatrixPosition(t.matrixWorld),a.setFromMatrixPosition(n.matrixWorld),o.setFromMatrixPosition(i.matrixWorld),c.copy(o).lerp(e.at,this.stand);let l=r.distanceTo(a),h=a.distanceTo(o),u=this.p5||(this.p5=new T);u.copy(c).sub(r);let d=_e(u.length(),Math.abs(l-h)+.02,(l+h)*.998);u.normalize(),c.copy(r).addScaledVector(u,d);let f=this.p6||(this.p6=new T);Pe.copy(o).sub(r).normalize(),f.copy(a).sub(r),f.addScaledVector(Pe,-f.dot(Pe)).applyQuaternion(Jt.setFromUnitVectors(Pe,u)),f.addScaledVector(this.ahead,.06),f.addScaledVector(u,-f.dot(u)).normalize();let m=_e((l*l+d*d-h*h)/(2*l*d),-1,1),b=this.p7||(this.p7=new T);b.copy(r).addScaledVector(u,l*m).addScaledVector(f,l*Math.sqrt(1-m*m)),this.swing(t,r,a,b),a.setFromMatrixPosition(n.matrixWorld),o.setFromMatrixPosition(i.matrixWorld),this.swing(n,a,o,c),i.getWorldQuaternion(Jt).slerp(e.turn,this.stand),i.parent.getWorldQuaternion(Es).invert(),i.quaternion.copy(Es.multiply(Jt)),i.updateMatrixWorld(!0)}swing(e,t,n,i){Pe.copy(n).sub(t).normalize(),$t.copy(i).sub(t).normalize(),Ss.setFromUnitVectors(Pe,$t),e.parent.getWorldQuaternion(Es),Jt.copy(Es).invert().multiply(Ss).multiply(Es),e.quaternion.premultiply(Jt),e.updateMatrixWorld(!0)}remove(){for(let e of this.stops)e()}};var j0=[["upperarm_r","lowerarm_r",[-.3,-.93,-.2]],["lowerarm_r","hand_r",[-.22,-.93,.28]],["hand_r","tip",[-.3,-.62,.72]]],md=[[0,-.4,-.5,-.77],[.45,-.86,-.48,.15],[.85,-.42,-.42,.8],[1,-.3,-.35,.88]],_M=[["upperarm_l","lowerarm_l",[.26,-.96,-.08]],["lowerarm_l","hand_l",[.08,-.95,.3]]],Lr=(s,e,t,n,i)=>[...e?[["upperarm_"+s,"lowerarm_"+s,e],["lowerarm_"+s,"hand_"+s,t]]:[],["thigh_"+s,"calf_"+s,n],["calf_"+s,"foot_"+s,i]],wM={glide:[...Lr("l",[.86,-.1,-.45],[.8,-.42,-.4],[.07,-1,-.12],[.03,-.95,-.3]),...Lr("r",[-.86,-.1,-.45],[-.8,-.42,-.4],[-.1,-.98,.06],[-.05,-.85,-.5]),["hand_r","tip",[-.5,-.78,-.36]]],hook:[...Lr("l",[.12,.93,.35],[-.02,.97,.22],[.08,-.97,-.2],[.03,-.8,-.6]),...Lr("r",[-.5,-.75,-.4],[-.4,-.85,-.3],[-.08,-.75,.62],[-.04,-.9,-.42]),["hand_r","tip",[-.3,-.75,-.58]]],star:[...Lr("l",[.45,.35,.82],[.1,.55,.83],[.1,-.35,.93],[.05,-.92,-.38]),...Lr("r",[-.4,.88,.05],[.15,.85,-.5],[-.08,-.98,-.2],[-.03,-.72,-.69]),["hand_r","tip",[.12,.35,-.93]]]},Y0=new T,K0=new T,Z0=new T,$0=new Ke,gd=new Ke,MM=new Ke,Uc=s=>s*s*(3-2*s),SM=new T(0,1,0),Oc=class{constructor(e){this.body=e;let t=([n,i,r])=>({bone:e.bone(n),end:i==="tip"?e.tip:e.bone(i),points:r,goal:new Ke,was:new Ke});this.sword=j0.map(t),this.brake=j0.map(n=>t([n[0],n[1],[...n[2]]])),this.other=_M.map(t),this.air=Object.fromEntries(Object.entries(wM).map(([n,i])=>[n,{joints:i.map(t),k:0}])),this.kept=[],this.fast=0,this.way=0,this.stopT=this.pivotT=this.hitT=9,this.blow={ahead:0,side:0,hard:0},this.quiet=0,this.rest=0,this.told=""}get plants(){return this.stopT<bt.acts.stop.time||this.pivotT<bt.acts.pivot.time}think(e,t){e.ctx&&this.heard!==e.ctx.events&&this.listen(e),this.stopT+=t,this.pivotT+=t,this.hitT+=t;let n=Math.hypot(e.vx,e.vz);e.state!=="free"||e.airborne?(this.plants&&(this.body.life.weight.brace=0),this.stopT=this.pivotT=9,this.fast=0,this.quiet=0):(this.travel(e,n,t),this.watch(e,t));let{rest:i,air:r}=bt.acts,a=e.airborne?e.flight?.mode:"";for(let c in this.air){let l=this.air[c];l.k=wt(l.k,c===a?1:0,c===a?r.in:r.out,t)}let o=this.quiet>i.after;this.rest=wt(this.rest,o?1:0,o?i.in:i.out,t)}travel(e,t,n){let{stop:i,pivot:r}=bt.acts,a=t>.8?Math.atan2(e.vx,e.vz):this.way,o=ln(this.way,a);if(this.fast>i.from&&t<this.fast*i.part&&!this.wants(e)){this.start("stop",i.brace),this.stopT=0;for(let c of this.brake)c.start=c.bone.quaternion.clone();this.fast=0;return}this.fast>i.from&&Math.abs(o)>r.from&&(this.start("pivot",r.brace),this.pivotT=0,this.way=a),this.stopT<i.time&&t>2&&this.wants(e)&&(this.stopT=9),this.fast=Math.max(t,wt(this.fast,t,6,n)),this.way+=ln(this.way,a)*(1-Math.exp(-7*n))}wants(e){return!!e.ctx?.input&&e.wish().amount>.15}start(e,t){this.told=e,this.body.life.weight.catchHimself(this.way,t)}watch(e,t){let n=this.body.life.enemy(e),i=n&&Math.hypot(n.x-e.x,n.z-e.z)<bt.acts.rest.near,r=e.ctx?.crowd?.alive>0;this.quiet=i||r?0:this.quiet+t}listen(e){for(let t of this.kept)t();this.heard=e.ctx.events,this.kept=[this.heard.on("hit",t=>{this.quiet=0,t.target===e&&!t.guarded&&this.struck(e,t)})]}struck(e,{dirX:t=0,dirZ:n=0,damage:i=20}){let r=Math.sin(e.yaw),a=Math.cos(e.yaw),{hit:o}=bt.acts;this.hitT=0,this.blow={ahead:t*r+n*a,side:t*a-n*r,hard:_e(i/25,.45,1.3)},this.told="hit",e.airborne||this.body.life.weight.catchHimself(Math.atan2(t,n),o.step*this.blow.hard)}pose(e){let{stop:t,hit:n}=bt.acts,i=e.state==="free"&&!e.airborne&&!e.gesture,r=i?this.rest:0,a=i&&this.stopT<t.time,o=a?Math.max(r,Uc(_e(this.stopT/t.in))*Uc(_e((t.time-this.stopT)/t.out))):r;o>.002&&(a?this.sweep(this.stopT/t.time):this.aim(this.sword),this.follow(a?this.brake:this.sword,o)),r>.002&&(this.aim(this.other),this.follow(this.other,r),this.straighten(r));for(let c in this.air){let{joints:l,k:h}=this.air[c];h<.01||(this.aim(l),this.follow(l,h))}this.hitT<n.time&&this.showHit()}axes(){let{y:e}=this.body.group.rotation;this.ahead=(this.ahead||new T).set(Math.sin(e),0,Math.cos(e)),this.side=(this.side||new T).set(this.ahead.z,0,-this.ahead.x)}sweep(e){let t=Math.max(1,md.findIndex(([o])=>o>=e)),[n,i]=[md[t-1],md[t]],r=_e((e-n[0])/(i[0]-n[0])),a=this.brake[2].points;for(let o=0;o<3;o++)a[o]=n[o+1]+(i[o+1]-n[o+1])*r;this.aim(this.brake)}aim(e){this.axes();for(let t of e)t.was.copy(t.bone.quaternion);for(let t of e)t.start&&t.bone.quaternion.copy(t.start);for(let t of e){t.bone.updateWorldMatrix(!0,!0),Y0.setFromMatrixPosition(t.bone.matrixWorld),K0.setFromMatrixPosition(t.end.matrixWorld).sub(Y0).normalize();let[n,i,r]=t.points;Z0.set(0,i,0).addScaledVector(this.side,n).addScaledVector(this.ahead,r).normalize(),$0.setFromUnitVectors(K0,Z0),t.bone.parent.getWorldQuaternion(gd),t.bone.quaternion.premultiply($0.premultiply(MM.copy(gd).invert()).multiply(gd)),t.goal.copy(t.bone.quaternion)}for(let t of e)t.bone.quaternion.copy(t.was)}follow(e,t){for(let n of e)n.bone.quaternion.slerp(n.goal,t)}straighten(e){let{life:t}=this.body,{chest:n,head:i}=bt.acts.rest;t.turn(this.body.bone("spine_02"),this.side,-n*e),t.turn(this.body.bone("spine_03"),this.side,-n*e),t.turn(this.body.bone("neck_01"),this.side,-i*e)}showHit(){let{hit:e}=bt.acts,{body:t,blow:n}=this,i=this.hitT,r=n.hard*(i<e.peak?Uc(i/e.peak):Uc(1-(i-e.peak)/(e.time-e.peak)));this.axes();let a=t.life,o=n.ahead*r*(n.ahead>0?e.behind:1),c=n.side*r;for(let[l,h]of[["spine_01",.3],["spine_02",.35],["spine_03",.35]])a.turn(t.bone(l),this.side,o*e.trunk*h),a.turn(t.bone(l),this.ahead,-c*e.trunk*h),a.turn(t.bone(l),SM,c*e.twist*h);a.turn(t.bone("neck_01"),this.side,-o*e.head*.5),a.turn(t.bone("Head"),this.side,-o*e.head*.5),a.turn(t.bone("Head"),this.ahead,c*e.head*.5),a.turn(t.bone("upperarm_l"),this.ahead,e.arm*r*(.5+.5*Math.abs(n.side))),a.turn(t.bone("upperarm_r"),this.ahead,-e.arm*r*.6),a.turn(t.bone("upperarm_l"),this.side,o*e.arm*.5)}remove(){for(let e of this.kept)e()}};var Na=64,J0=.12,EM=.55,Q0=.4,eg=9,Bc=class{constructor(e,t){this.places=[],this.colour=new ie(...t);let n=new at;this.at=new Fe(new Float32Array(Na*6),3).setUsage(mi),this.col=new Fe(new Float32Array(Na*6),3).setUsage(mi),n.setAttribute("position",this.at),n.setAttribute("color",this.col);let i=[];for(let r=0;r<Na-1;r++)i.push(r*2,r*2+1,r*2+2,r*2+2,r*2+1,r*2+3);n.setIndex(i),this.mesh=new ze(n,new Tt({vertexColors:!0,transparent:!0,blending:Hn,side:_t,depthWrite:!1})),this.mesh.frustumCulled=!1,this.mesh.visible=!1,e.add(this.mesh)}update(e,t,n,i){let{places:r}=this;for(let a of r)a.age+=i;if(e&&i>0){let a={base:t.clone().lerp(n,EM),tip:n.clone()},{last:o,before:c}=this;if(o&&r.length){let l=a.tip.distanceTo(a.base);for(let h=1;h<eg;h++){let u=h/eg,d=tg(c?.base,o.base,a.base,u),f=tg(c?.tip,o.tip,a.tip,u);f.sub(d).setLength(l).add(d),r.unshift({base:d,tip:f,age:i*(1-u)})}}r.unshift({...a,age:0}),this.before=o,this.last=a}else e||(this.last=this.before=null);for(;r.length>Na||r.length&&r[r.length-1].age>J0;)r.pop();if(this.mesh.visible=r.length>1,!!this.mesh.visible){for(let a=0;a<Na;a++){let o=r[Math.min(a,r.length-1)];o.base.toArray(this.at.array,a*6),o.tip.toArray(this.at.array,a*6+3);let c=Math.max(0,1-o.age/J0)**1.5;for(let l=0;l<3;l++)this.col.array[a*6+l]=this.colour.toArray()[l]*c*Q0*.05,this.col.array[a*6+3+l]=this.colour.toArray()[l]*c*Q0}this.at.needsUpdate=this.col.needsUpdate=!0}}remove(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}};function tg(s,e,t,n){let i=e.clone().lerp(t,n);if(!s)return i;let r=e.clone().multiplyScalar(2).sub(s).sub(t);return i.addScaledVector(r,.5*n*(1-n))}var bd=1/60;var TM="assets/combat/",AM=/^(thigh|calf|foot|ball)/,RM=/^(root|pelvis|thigh|calf|foot|ball)/,CM=/^(spine|neck|Head)/,PM=1.5,kM=1.3,IM=.16,LM=.35,DM=.3,xd=.5,ng=1.1,zc=new T,Ua={};async function rg(s){s&&Object.assign(ag.mage,s.look);let e=new Xn,t=["mage","captain","clips"],n=await Promise.all(t.map(i=>e.loadAsync(`${TM}${i==="mage"&&s?.file||i}.glb`)));t.forEach((i,r)=>Ua[i]=n[r]),Ua.byName=new Map(Ua.clips.animations.map(i=>[i.name,i]))}var vd=class{constructor(e){this.bones=new Map,e.traverse(t=>{t.isBone&&this.bones.set(t.name,{bone:t,legs:AM.test(t.name),first:RM.test(t.name)?"hips":CM.test(t.name)?"spine":/^(clavicle|upperarm)/.test(t.name)?"arm":"hand",turn:t.quaternion.clone(),place:t.position.clone(),shownTurn:t.quaternion.clone(),shownPlace:t.position.clone()})}),this.readers=new Map,this.gone=0}reader(e){if(!this.readers.has(e)){let t=Ua.byName.get(e),n=t.tracks.map(i=>{let r=i.name.lastIndexOf(".");return{to:this.bones.get(i.name.slice(0,r)),turns:i.name.endsWith("quaternion"),at:i.createInterpolant()}});this.readers.set(e,{length:t.duration,tracks:n.filter(i=>i.to)})}return this.readers.get(e)}read(e,t,n="all",i=!1){let{length:r,tracks:a}=this.reader(e),o=i?(t%r+r)%r:_e(t,0,r);for(let{to:c,turns:l,at:h}of a){if(n!=="all"&&c.legs!==(n==="legs"))continue;let u=h.evaluate(o);l?c.turn.set(u[0],u[1],u[2],u[3]):c.place.set(u[0],u[1],u[2])}}readRun(e,t){let{length:n,tracks:i}=this.reader(e);this.read(e,t,"legs",!0);let r=this.bones.get("pelvis"),a=i.find(o=>o.to===r&&!o.turns)?.at.evaluate(t%n);a&&r.place.set(a[0],a[1],a[2])}readChain(e,t){let{length:n,tracks:i}=this.reader(e),r={};for(let a of["hips","spine","arm","hand"])r[a]=_e(t(a),0,n);for(let{to:a,turns:o,at:c}of i){let l=c.evaluate(r[a.first]);o?a.turn.set(l[0],l[1],l[2],l[3]):a.place.set(l[0],l[1],l[2])}}hold(){this.gone=0}show(e){let t=e>=1?1:_e((e-this.gone)/(1-this.gone));this.gone=Math.min(e,.999);for(let n of this.bones.values())n.bone.quaternion.copy(n.shownTurn.slerp(n.turn,t)),n.bone.position.copy(n.shownPlace.lerp(n.place,t))}},_d=class{constructor(e,t){this.look=t,this.group=new Vt,this.lean=new Vt,this.group.add(this.lean),this.model=C0(Ua[t.file].scene),this.scale=t.scale,this.restPose=new Map,this.model.updateMatrixWorld(!0),this.model.traverse(i=>i.isBone&&this.restPose.set(i.name,i.matrixWorld.clone())),this.model.scale.setScalar(t.scale),this.lean.add(this.model),this.materials=[];let n=new Map;this.model.traverse(i=>{i.isMesh&&(n.has(i.material)||n.set(i.material,this.dress(i.material)),i.material=n.get(i.material),i.castShadow=i.receiveShadow=!i.material.isMeshBasicMaterial,i.frustumCulled=!1)}),this.rig=new vd(this.model),this.hold=new La(this,dd[t.file]||fd[t.file]),this.carry=new La(this,fd[t.file],"r",7),this.life=new Fc(this,t.file==="mage"?1:2),this.fingers=new Pc(this,t.file==="mage"?1:2,t.file==="mage"?t.free:[]),this.tip=this.holdPoint("hand_r",t.tip),this.heel=this.holdPoint("hand_r",.25),this.cloths=t.cloths.map(i=>new kr(this,i));for(let i of this.cloths)this.materials.push(i.material);this.trail=new Bc(e.scene,t.trail),this.at=new T,this.from=new T,this.lying=0,this.key="",this.fade=0,this.fadeFor=.001,this.stride=0,this.time=0,this.flashT=0,this.flashFor=1,this.flashColour=new ie,e.scene.add(this.group)}bone(e){return this.rig.bones.get(e).bone}rest(e){return this.restPose.get(e)}holdPoint(e,t){let n=new ht;return n.position.set(e==="hand_r"?-.03:.03,.1,t),this.model.getObjectByName(e).add(n),n}dress(e){if(e.name==="Glow")return new Tt({color:new ie(...this.look.glow)});let t=Pr(e.clone(),{key:"arena-body"});return this.materials.push(t),t}flash(e,t=.12){this.flashColour.set(...e),this.flashT=this.flashFor=t}knows(e){return!!Cc[this.look.file][e]}wardHit(e=1){this.life.recoil(e)}weaponTip(e){return this.tip.getWorldPosition(e)}staffTip(e){return(this.light?.core||this.tip).getWorldPosition(e)}remove(){this.group.removeFromParent(),this.fallen?.mesh.removeFromParent(),this.trail.remove(),this.life.remove(),this.acts?.remove();for(let e of this.cloths)e.remove();this.model.traverse(e=>e.isSkinnedMesh&&e.skeleton.dispose());for(let e of this.materials)e.dispose()}update(e,t,n){this.time+=n;let{old:i,state:r}=e,{group:a,look:o}=this;a.position.set(It(i.x,e.x,t),It(i.y,e.y,t),It(i.z,e.z,t)),a.position.y+=this.hop(e,(t-1)*bd),a.rotation.set(0,i.yaw+ln(i.yaw,e.yaw)*t,0,"YXZ");let c=(t-1)*bd;this.tense=0,this.walks=!1,this.lift=0,this.acts?.think(e,n),this.choose(e,c,n),a.position.y+=this.lift,this.fade=Math.min(1,this.fade+n/this.fadeFor),this.rig.show(this.fade*this.fade*(3-2*this.fade)),this.acts?.pose(e),this.fingers.update(e,n,Ot.effort),this.hold.update(this.holds(e),n),this.carry.update(this.key===Aa[this.look.file].run[0]?1:0,n),this.life.update(e,n,this.manner(e)),e.lean&&this.leanBy(e.lean,n),e.shield===!1&&!this.fallen&&this.dropShield(),this.fallen&&this.fallShield(n),this.more?.(e,n),a.updateMatrixWorld(!0);for(let u of this.cloths)u.update(n);let l=r==="move"&&e.phase==="active"&&o.blades.includes(e.move.clip);this.trail.update(l,this.heel.getWorldPosition(this.from),this.tip.getWorldPosition(this.at),n),this.flashT=Math.max(0,this.flashT-n);let h=this.flashT>0?this.flashT/this.flashFor:0;for(let u of this.materials)u.emissive.copy(this.flashColour).multiplyScalar(h)}leanBy({ahead:e,side:t},n){let{rotation:i,position:r}=this.group;this.leansAhead=wt(this.leansAhead||0,e,14,n),this.leansAside=wt(this.leansAside||0,t,14,n),i.x=this.leansAhead,i.z=this.leansAside;let a=.95*this.look.scale;zc.set(0,a,0).applyEuler(i),r.x-=zc.x,r.y+=a-zc.y,r.z-=zc.z}hop(e,t){let{move:n,phase:i}=e;if(e.state!=="move"||!n.leap||i!=="windup")return 0;let r=_e((e.phaseT+t-n.crouch)/(n.windup-n.crouch));return 4*kM*r*(1-r)}turnInto(e,t){if(this.key===e)return;let n=this.key==="";this.key=e,this.rig.hold(),this.fade=n?1:0,this.fadeFor=Math.max(.02,t)}choose(e,t,n){let{rig:i,look:r}=this,{state:a}=e,o=Aa[this.look.file],c=this.acts?.plants?"":this.gait(e,n),l=a==="move"&&Cc[this.look.file][e.move.clip];if(l){let{move:h,phase:u}=e;(this.move!==h||e.moveT<this.moveT)&&(this.key=this.key&&"again"),this.move=h,this.moveT=e.moveT;let d=Math.max(0,e.phaseT+t);i.readChain(l[0],m=>this.cutAhead(l,h,u,d,(Ot.ahead[m]||0)*Ot.effort)),u==="windup"&&(this.tense=_e((d-.25)/.4)*_e(d/h.windup));let f=u==="active"&&h.dash>4;if(f){let[,m]=o.sprint;this.dashing!==h&&(this.stride=0),this.stride+=n*h.dash/h.active/(m*r.scale),this.lift=r.strides?0:IM*Math.sin(Math.PI*_e(d/h.active))}this.dashing=f?h:null,this.walks=f||!!c&&u!=="windup"&&d>.04,this.turnInto(this.walks?"move-walk":"move",Math.min(.12,h.windup*.6)),e.airborne||h.air?i.read(o.fall[0],this.time,"legs",!0):f?r.strides&&i.readRun(o.sprint[0],this.stride):this.walks&&i.read(c,this.stride,"legs",!0);return}if(this.move=this.dashing=null,a==="dead")this.turnInto("dead",.1),i.read(o.dead[0],e.stateT+t);else if(!this.thrown(e,t))if(a==="blink"){let h=Math.round((e.dodge||0)/(Math.PI/2)),u=o.dodge[(h+4)%4];this.turnInto("dodge"+h,.04),i.read(u,DM*Math.max(0,e.stateT+t)/bt.mage.blink.time)}else if(a==="stunned")this.turnInto("stunned",.2),i.read(o.stunned[0],this.time,"all",!0);else if(a==="stagger")this.turnInto("stagger",.06),i.read(o.stagger[0],e.stateT+t);else if(e.gesture){let{clip:h,t:u,time:d,whole:f}=e.gesture,[m,b,g,,p]=Cc[this.look.file][h],v=f?b:g;this.turnInto(h,.05),i.read(m,It(v,p,_e((u+t)/d))),c&&i.read(c,this.stride,"legs",!0)}else if(e.poised)this.turnInto("poised",.07),i.read(o.poised[0],this.time,"all",!0),c&&i.read(c,this.stride,"legs",!0);else if(a==="ward")this.turnInto(c?"ward-walk":"ward",.07),i.read(o.ward[0],this.time,"all",!0),c&&i.read(c,this.stride,"legs",!0);else if(e.airborne){let h=(e.vy||0)>0;this.turnInto(h?"rise":"fall",h?.06:.2),h?i.read(o.rise[0],.25+e.stateT):i.read(o.fall[0],this.time,"all",!0)}else e.landT<LM&&!c?(this.turnInto("land",.05),i.read(o.land[0],e.landT+t)):(this.turnInto(c||"idle",.16),c?i.read(c,this.stride,"all",!0):i.read((e.shield===!1&&o.idle2?o.idle2:o.idle)[0],this.time,"all",!0))}thrown(e,t){let{rig:n}=this,i=Aa[this.look.file],r=e.state==="stunned"||e.state==="stagger";if(e.airborne&&r)return this.lying=1,this.turnInto("thrown",.08),n.read(i.thrown[0],.3+.05*Math.sin(this.time*5)),!0;if(!this.lying)return!1;let a=e.landT+t;if(!r||!(a<xd+ng))return this.lying=0,!1;if(a<xd)this.turnInto("lying",.05),n.read(i.thrown[0],Math.min(.83,.4+a));else{this.turnInto("standing",.1);let{length:o}=n.reader(i.stand[0]);n.read(i.stand[0],(a-xd)/ng*o)}return!0}cutAhead(e,t,n,i,r){let a=i+Math.min(r,t.windup*.6);if(n==="windup"){if(a<=t.windup)return this.cutTime(e,t,n,a);a-=t.windup,n="active"}if(n==="active"){if(a<=t.active)return this.cutTime(e,t,n,a);a-=t.active}return this.cutTime(e,t,"recovery",a)}cutTime(e,t,n,i){let[,r,a,o,c]=e;if(n==="windup"){if(t.crouch){let u=_e((i-t.crouch)/Math.max(.01,t.windup-t.crouch));return i<t.crouch?It(r,nd,i/t.crouch):It(nd,a,u)}let h=_e(i/t.windup);return It(r,a,1-(1-h)**(Ot.effort?this.life.weight.snap:2))}if(n==="active")return It(a,o,_e(i/t.active));let l=_e(i/t.recovery);return It(o,c,l*l*(1.6-.6*l))}gait(e,t){let n=Math.hypot(e.vx,e.vz);if(n<.35)return"";let i=Aa[this.look.file],r=ln(e.yaw,Math.atan2(e.vx,e.vz)),a=Math.abs(r),o="walk";a>2.3?o="back":a>.95?o=r>0?"left":"right":n>(this.running?2.4:3)&&(o="run"),this.running=o==="run",this.walks=!0;let[c,l]=i[o];return this.stride+=t*Math.min(PM,n/(l*this.look.scale)),c}holds(e){if(!dd[this.look.file])return 0;let{state:t}=e;return t==="dead"||t==="stunned"||this.lying?0:t==="move"?this.look.free.includes(e.move.clip)?0:1:e.gesture||t==="ward"||e.poised?0:1}casts=e=>e.state==="move"&&this.look.free.includes(e.move.clip);manner(e){let{state:t}=e,n=t==="dead"||!!this.lying,i=n||t==="blink"||t==="stunned"||t==="stagger"?0:t==="move"?.3:1;return{stands:!e.airborne&&!n&&!(t==="move"&&e.move.leap),walks:this.walks||t==="blink",free:e.airborne?.4:i,limp:n?1:0,tense:this.tense}}dropShield(){let e=this.model.getObjectByName("shield");e&&(this.group.parent.attach(e),this.fallen={mesh:e,vy:2.4,t:0})}fallShield(e){let{mesh:t}=this.fallen,n=this.group.position.y+.1;t.position.y<=n&&this.fallen.vy<=0||(this.fallen.vy-=14*e,t.position.y=Math.max(n,t.position.y+this.fallen.vy*e),t.position.x+=Math.cos(this.group.rotation.y)*e*1.6,t.position.z-=Math.sin(this.group.rotation.y)*e*1.6,this.fallen.t+=e,t.quaternion.slerp(NM,1-Math.exp(-6*e)))}},NM=new Ke().setFromEuler(new _n(-Math.PI/2,0,.4)),FM=(s,e,t,n,i,r)=>a=>{let o=r*It(n,i,r>0?a:1-a);return{bone:"pelvis",at:[Math.sin(o)*s,t,Math.cos(o)*e-.02]}},UM=(s,e,t)=>n=>{let i=n*2-1;return{bone:"spine_03",at:[-i*s,e+.03*(1-i*i),-.075-t*(1-i*i)]}},Fa=(s,e)=>["l","r"].flatMap(t=>[[`thigh_${t}`,`calf_${t}`,s],[`calf_${t}`,`foot_${t}`,e]]),OM=s=>["l","r"].map(e=>[`foot_${e}`,`ball_${e}`,s]),yd=s=>[["pelvis","spine_03",s],["spine_03","neck_01",s]],BM=2836360,ig=6558994,sg=3810327,ag={mage:{file:"mage",free:["castBolt","castWave","castPull","castSky","castStorm","stormRise","nova","mend","burst","cast"],scale:1.03,tip:1.27,glow:[1.1,2.8,6.5],trail:[.5,1.1,2.6],blades:["slash1","slash2","slash3","slash4","flurry","cleave","stinger","launcher","wideArc","airSlash1","airSlash2","airSpin","airSlam","finish","parry","sweepRight","sweepLeft","whirl","thrust","raise","slam","spin"],cloths:[...[1,-1].map(s=>({cols:11,rows:9,top:FM(.168,.148,1.06,.62,3.06,s),centre:[0,1,-.02],drop:.8,flare:.4,colour:BM,trim:1317678,runes:[.35,1.1,2.6],limbs:[...Fa(.12,.1),...OM(.08)],loose:.3})),{cols:4,rows:12,top:s=>({bone:"spine_03",at:[.1-s*.17,1.5,-.115]}),centre:[0,1.4,.3],drop:1.05,flare:.25,colour:9183010,trim:5902358,limbs:[...yd(.17),...Fa(.2,.2)],loose:.45},{cols:6,rows:8,closed:!0,top:s=>({bone:"Head",at:[Math.sin(s*6.283)*.03,1.69,-.125+Math.cos(s*6.283)*.03]}),centre:[0,1.69,-.125],drop:.34,flare:-.65,back:.06,colour:sg,trim:sg,limbs:[["Head","neck_01",.1],...yd(.15)],loose:.6},{cols:3,rows:6,top:s=>({bone:"pelvis",at:[.13-s*.09,1.04,.15+s*.02]}),centre:[0,1,-.3],drop:.5,flare:.1,colour:9183010,trim:5902358,limbs:Fa(.12,.1),loose:.35}]},captain:{file:"captain",free:["bash","shout"],strides:!0,scale:1.28,tip:1.28,glow:[6,1.1,.25],trail:[1.6,.5,.25],blades:["sweepRight","sweepLeft","rising","turning","slam","chop","leap","spin","thrust","stab"],cloths:[{cols:9,rows:9,top:UM(.21,1.47,.07),centre:[0,1.4,.2],drop:1.2,flare:.6,colour:ig,trim:2755851,limbs:[...yd(.2),...Fa(.16,.13)],loose:.35},{cols:4,rows:6,top:s=>({bone:"pelvis",at:[.09-s*.18,1.03,.16]}),centre:[0,1,-.3],drop:.62,flare:.15,colour:ig,trim:2755851,limbs:Fa(.12,.1),loose:.25}]}};function og(s,e){let t=new _d(e,ag[s]);return s==="mage"&&zM(t),t}function zM(s){s.light=new kc(s),s.acts=new Oc(s);let e=new mr(1.35,40,12,0,Math.PI*2,0,.86),t=new Float32Array(e.attributes.position.count*3);for(let i=0;i<t.length/3;i++)t.fill(.1+.9*(1-e.attributes.uv.getY(i))**5,i*3,i*3+3);e.setAttribute("color",new Fe(t,3)),e.rotateX(Math.PI/2);let n=new ze(e,new Tt({color:new ie(.6,1.6,4.2),vertexColors:!0,transparent:!0,opacity:0,blending:Hn,side:_t,depthWrite:!1}));n.position.set(0,1.1,-.3),s.group.add(n),s.more=(i,r)=>{let a=i.state==="ward";s.light.update(i,r,s.casts);let o=n.material;o.opacity=wt(o.opacity,a?i.stateT<.18?.75:.26:0,24,r),n.visible=o.opacity>.01}}async function cg(s,e){let t=await wc("gear"),n=new hr,i=s.has("dark");n.background=new ie(i?2303290:9277358),n.add(new br(13951743,9075328,1.8));let r=new Gn(16770756,2.7);r.position.set(-4,7,6),r.castShadow=!0,r.shadow.mapSize.set(2048,2048),Object.assign(r.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:.1,far:20}),r.shadow.normalBias=.01,n.add(r);let a=new ze(new cr(60,60),new Yt({color:i?2303290:7829658,roughness:1}));a.rotation.x=-Math.PI/2,a.receiveShadow=!0,n.add(a),e.shadowMap.enabled=!0;let o=+(s.get("big")??1),c=+(s.get("turn")??0)*Math.PI/180,l=+(s.get("gap")??.12)*o,h=s.get("stage").split("|"),u=0,d=0,f=0;for(let v of h){let _=await Promise.all(v.split(",").map(async E=>{if(E.startsWith("thing:")){let M=await Tc(Yi.find(({id:F})=>F===E.slice(6)),+(s.get("open")??0));M.scale.setScalar(o);let{min:x,max:C}=new Rt().setFromObject(M);return M.rotation.y=c,{mesh:M,low:x.toArray(),high:C.toArray()}}if(E.startsWith("fine:")){let{geometry:M,material:x}=(await Ec(E.slice(5)))[s.get("level")??"fine"],C=new ze(M,x);return C.scale.setScalar(o),C.rotation.y=c,C.castShadow=C.receiveShadow=!0,{mesh:C,low:M.boundingBox.min.toArray().map(F=>F*o),high:M.boundingBox.max.toArray().map(F=>F*o)}}let R=t.get(`gear_${E}`);if(!R)throw new Error(`no part gear_${E}`);let k=new ze(R.geometry,Mc(s.get("look")??"gear"));return k.scale.setScalar(o),k.rotation.y=c,k.castShadow=k.receiveShadow=!0,{mesh:k,low:R.info.low.map(M=>M*o),high:R.info.high.map(M=>M*o)}})),y=_.reduce((E,R)=>E+R.high[0]-R.low[0]+l,-l),P=-y/2;for(let E of _)E.mesh.position.set(P-E.low[0],-E.low[1]+.001,d),P+=E.high[0]-E.low[0]+l,f=Math.max(f,E.high[1]-E.low[1]),n.add(E.mesh);u=Math.max(u,y),d-=Math.max(.35*o,f*.8)}if(s.has("mage")){await Promise.all([A0(),rg()]);let v=E=>Object.assign(new hi(new Float32Array([E,E,E,1]),1,1,Ht,tn),{needsUpdate:!0});Rc.tHorizon.value=v(-99),Rc.tNoise2.value=v(1);let _=R0(og("mage",{scene:n})),y={x:-u/2-.75,y:0,z:0,yaw:.1},P={...y,old:y,state:"idle",stateT:1,vx:0,vz:0,vy:0,speed:0,hp:1,maxHp:1};for(let E=0;E<90;E++)_.update(P,1,1/60);u+=1.5,f=Math.max(f,2)}let m=new St(26,innerWidth/innerHeight,.01,60),b=s.get("eye")?.split(",").map(Number),g=s.has("mage")?-.75:0,p=Math.max(f/2,u/2/m.aspect)/Math.tan(13*Math.PI/180)*1.12;b?(m.position.set(...b.slice(0,3)),m.lookAt(...b.slice(3))):(m.position.set(g,f/2+p*.13,p),m.lookAt(g,f/2,0)),Xu.value=1,e.render(n,m)}var HM=`
.g-page { display: grid; grid-template: auto auto minmax(0, 1fr) / minmax(0, 1fr) minmax(0, 40%); gap: calc(14 * var(--k)) calc(40 * var(--k)); overflow: hidden; padding-top: calc(36 * var(--gap) + var(--safe-t)); }
.g-page > header { grid-column: 1 / -1; display: flex; flex-wrap: wrap; align-items: end; justify-content: space-between; gap: calc(8 * var(--k)) calc(40 * var(--k)); }
.g-page .u-tabs { overflow: auto hidden; scrollbar-width: none; touch-action: pan-x; }
.g-page .u-tabs button { flex: none; }
.g-sorts { grid-column: 1 / -1; }
.g-list { overflow: hidden auto; overscroll-behavior: contain; touch-action: pan-y; display: grid; grid-template-columns: repeat(auto-fill, minmax(max(76px, calc(142 * var(--k))), 1fr)); align-content: start; gap: calc(10 * var(--k)); padding: calc(6 * var(--k)); scrollbar-width: thin; scrollbar-color: var(--u-trim) transparent; }
.g-list button { position: relative; aspect-ratio: 1; padding: calc(8 * var(--k)); border-image: var(--u-chip) 12 fill / calc(12 * var(--k)); }
.g-list button::after { content: ""; position: absolute; left: 22%; right: 22%; bottom: calc(5 * var(--k)); height: calc(5 * var(--k)); background: var(--rank); clip-path: polygon(0 50%, 12% 0, 88% 0, 100% 50%, 88% 100%, 12% 100%); }
.g-list button:is(:focus, .pad-at, [aria-pressed=true]) { border-image-source: var(--u-chip-here); }
.g-list img { display: block; width: 100%; height: 100%; object-fit: contain; pointer-events: none; }
.g-show { position: relative; min-height: 0; display: grid; grid-template-rows: minmax(0, 1fr) auto; border-image: var(--u-plate) 32 fill / calc(32 * var(--k)); padding: calc(20 * var(--k)); }
.g-show .room { position: relative; min-height: 0; }
.g-show .room::before { content: ""; position: absolute; inset: 0; background: radial-gradient(closest-side, #59618c88, #2a2d4a55 55%, transparent); }
.g-show .room[data-waits] canvas { opacity: .45; }
.g-show canvas { transition: opacity .2s; position: absolute; inset: 0; width: 100% !important; height: 100% !important; touch-action: none; cursor: grab; }
.g-show .words { padding: 0 calc(16 * var(--k)) calc(12 * var(--k)); display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: calc(6 * var(--k)) calc(20 * var(--k)); }
.g-show .rank { color: var(--rank); }
@media (orientation: portrait) {
  .g-page { grid-template: auto auto 38% minmax(0, 1fr) / minmax(0, 1fr); padding-inline: 14px; padding-bottom: calc(60px + var(--safe-b)); }
  .g-show { grid-row: 3; grid-column: 1; }
  .g-ranks { gap: 0; } .g-ranks button { padding-inline: 10px; }
}
`,Hc=new URLSearchParams(location.search),Oa=document.createElement("canvas"),Ts=new Do({canvas:Oa,antialias:!0,alpha:!0,preserveDrawingBuffer:Hc.has("stage")});Ts.setPixelRatio(Math.min(2,devicePixelRatio));Hc.has("stage")?(Ts.setSize(innerWidth,innerHeight),document.body.replaceChildren(Oa),await cg(Hc,Ts),document.body.dataset.ready="yes"):await VM();async function VM(){vc(HM);let s={sort:xs[0],rank:-1,thing:Yi[0],open:0},e=new hr,t=M0(e,Ts),n=new St(26,1,.01,100),i=new tc(n,Oa);i.enablePan=!1,i.enableDamping=!0,i.autoRotate=document.documentElement.dataset.motion!=="less"&&!matchMedia("(prefers-reduced-motion: reduce)").matches,i.autoRotateSpeed=1.6,i.addEventListener("start",()=>i.autoRotate=!1);let r=null,a=null,o=0,c=!1;async function l(M=!0){let x=++o,{thing:C,open:F}=s;v.dataset.waits="yes";let U=await Tc(C,F);if(x!==o)return;delete v.dataset.waits;let W=a?.rotation.x;r&&e.remove(r),r=U,a=C.kind==="chestbase"?r.getObjectByName("lid"):null,t(new Rt().setFromObject(r)),e.add(r),Oa.dataset.shows=C.id,M?h():a&&(a.userData.to=a.rotation.x,a.rotation.x=W??0)}function h(){if(!r)return;let M=new Rt().setFromObject(r),x=M.getCenter(new T),C=M.getSize(new T).length()/2,F=Math.atan(Math.tan(n.fov*Math.PI/360)*Math.min(1,n.aspect)),U=C/Math.sin(F);n.near=U/30,n.far=U*5,n.updateProjectionMatrix(),i.target.copy(x),i.minDistance=C*(s.thing.fine?.45:1.1),i.maxDistance=U*1.5,n.position.copy(x).addScaledVector(new T(.4,.26,1).normalize(),U)}let u=ut("div.u-h2"),d=ut("div.rank"),f=ut("button.u-button",{type:"button",onclick:()=>_()},"Open"),m=ut("div.g-list",{role:"group","aria-label":"Things"}),b=ut("div.u-soft"),g=ut("div.u-tabs.g-sorts",{role:"tablist"},xs.map(M=>ut("button",{type:"button",role:"tab",dataset:{sort:M},onclick:()=>P({sort:M})},M))),p=ut("div.u-tabs.g-ranks",{role:"tablist"},["All",...Rr.map(M=>M.name)].map((M,x)=>ut("button",{type:"button",role:"tab",dataset:{rank:x-1},onclick:()=>P({rank:x-1})},M))),v=ut("div.room",{},Oa);function _(){s.open=s.open?0:1,l(!1),f.textContent=s.open?"Close":"Open"}function y(M,x){Object.assign(s,{thing:M,open:0}),u.textContent=M.name,d.textContent=M.sort==="Signs"?"Sign":Rr[M.rank].name,d.parentNode.style.setProperty("--rank",Rr[M.rank].colour),f.hidden=M.kind!=="chestbase",f.textContent="Open";for(let C of m.children)C.setAttribute("aria-pressed",C===x);c&&l()}function P(M){Object.assign(s,M);for(let F of g.children)F.setAttribute("aria-selected",F.dataset.sort===s.sort);for(let F of p.children)F.setAttribute("aria-selected",+F.dataset.rank===s.rank);let x=Yi.filter(F=>F.sort===s.sort&&(s.rank<0||F.rank===s.rank));m.replaceChildren(...x.map(F=>{let U=ut("button",{type:"button",title:F.name,"aria-label":`${F.name}, ${Rr[F.rank].name}`,dataset:{id:F.id},style:{"--rank":Rr[F.rank].colour},onclick:()=>y(F,U)},ut("img",{src:F.icon,alt:"",loading:"lazy",width:256,height:256}));return U})),m.scrollTop=0,b.textContent=x.length?`${x.length} of ${Yi.length}`:"Nothing of this rank here";let C=Math.max(0,x.indexOf(s.thing));x.length&&y(x[C],m.children[C])}let E=ut("div.words",{},ut("div",{},u,d),f),R=M=>{let x=(xs.indexOf(s.sort)+M+xs.length)%xs.length;P({sort:xs[x]}),g.children[x].scrollIntoView({block:"nearest",inline:"center"})},k=Yi.find(M=>M.id===Hc.get("thing"));k&&Object.assign(s,{sort:k.sort,thing:k}),Um("Weapons, armour and loot",{look:"u-solid g-page",foot:["go","choose"],turn:R,sound:null,first:()=>m.querySelector("[aria-pressed=true]")},ut("header",{},ut("div",{},ut("div.u-h1",{},"The armoury"),b),p),g,m,ut("div.g-show",{},v,E)).open(),P({}),new ResizeObserver(()=>{let{clientWidth:M,clientHeight:x}=v;!M||!x||(Ts.setSize(M,x,!1),n.aspect=M/x,h())}).observe(v),c=!0,await l(),Ts.setAnimationLoop(M=>{Yu.value=M/1e3,a?.userData.to!==void 0&&(a.rotation.x+=(a.userData.to-a.rotation.x)*.14),i.update(),Ts.render(e,n)}),document.body.dataset.ready="yes"}
