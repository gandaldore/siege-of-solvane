(()=>{/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Gh=0,Gc=1,Wh=2;var jl=1,uc=2,Jn=3,xi=0,Ge=1,_e=2,zn=0,ss=1,xn=2,Wc=3,qc=4,Gs=5,jn=100,qh=101,Xh=102,Yh=103,fc=104,Zh=200,vs=201,$h=202,Kh=203,ta=204,Bs=205,Jh=206,Qh=207,jh=208,tu=209,eu=210,nu=211,iu=212,su=213,ru=214,ea=0,na=1,ia=2,cs=3,sa=4,ra=5,oa=6,aa=7,th=0,ou=1,au=2,Bn=0,cu=1,lu=2,hu=3,uu=4,fu=5,du=6,pu=7,Xc="attached",mu="detached",eh=300,ls=301,hs=302,ca=303,la=304,Kr=306,yn=1e3,Ni=1001,Os=1002,Qe=1003,gu=1004;var tr=1005;var xe=1006,Mo=1007;var rn=1008;var _n=1009,nh=1010,ih=1011,ks=1012,dc=1013,ii=1014,Tn=1015,dn=1016,pc=1017,mc=1018,us=1020,sh=35902,rh=1021,oh=1022,He=1023,ah=1024,ch=1025,rs=1026,fs=1027,Ws=1028,gc=1029,xs=1030,vc=1031;var xc=1033,wr=33776,Er=33777,Tr=33778,Ar=33779,ha=35840,ua=35841,fa=35842,da=35843,pa=36196,ma=37492,ga=37496,va=37808,xa=37809,ya=37810,_a=37811,Ma=37812,ba=37813,Sa=37814,wa=37815,Ea=37816,Ta=37817,Aa=37818,Ra=37819,Ca=37820,Pa=37821,Rr=36492,Ia=36494,Da=36495,lh=36283,La=36284,Ua=36285,Na=36286;var Cr=2300,Fa=2301,bo=2302,Yc=2400,Zc=2401,$c=2402;var vu=3200,yc=3201;var hh=0,xu=1,vi="",sn="srgb",bi="srgb-linear",Jr="linear",fe="srgb";var Vi=7680;var Kc=519,yu=512,_u=513,Mu=514,uh=515,bu=516,Su=517,wu=518,Eu=519,Jc=35044,Si=35048;var Qc="300 es",ei=2e3,Pr=2001,yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var So=Math.PI/180,za=180/Math.PI;function ys(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[s&255]+Oe[s>>8&255]+Oe[s>>16&255]+Oe[s>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function Ke(s,t,e){return Math.max(t,Math.min(e,s))}function Tu(s,t){return(s%t+t)%t}function wo(s,t,e){return(1-e)*s+e*t}function Rs(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function nn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Ft=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wt=class s{constructor(t,e,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=i,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],d=n[2],h=n[5],g=n[8],v=i[0],m=i[3],p=i[6],x=i[1],M=i[4],b=i[7],C=i[2],w=i[5],R=i[8];return r[0]=o*v+a*x+c*C,r[3]=o*m+a*M+c*w,r[6]=o*p+a*b+c*R,r[1]=l*v+u*x+f*C,r[4]=l*m+u*M+f*w,r[7]=l*p+u*b+f*R,r[2]=d*v+h*x+g*C,r[5]=d*m+h*M+g*w,r[8]=d*p+h*b+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=u*o-a*l,d=a*c-u*r,h=l*r-o*c,g=e*f+n*d+i*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=f*v,t[1]=(i*l-u*n)*v,t[2]=(a*n-i*o)*v,t[3]=d*v,t[4]=(u*e-i*c)*v,t[5]=(i*r-a*e)*v,t[6]=h*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Eo.makeScale(t,e)),this}rotate(t){return this.premultiply(Eo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Eo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Eo=new Wt;function fh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Ir(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Au(){let s=Ir("canvas");return s.style.display="block",s}var jc={};function Ns(s){s in jc||(jc[s]=!0,console.warn(s))}function Ru(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Cu(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Pu(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ie={enabled:!0,workingColorSpace:bi,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===fe&&(s.r=ni(s.r),s.g=ni(s.g),s.b=ni(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===fe&&(s.r=os(s.r),s.g=os(s.g),s.b=os(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vi?Jr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function ni(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function os(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var tl=[.64,.33,.3,.6,.15,.06],el=[.2126,.7152,.0722],nl=[.3127,.329],il=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sl=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ie.define({[bi]:{primaries:tl,whitePoint:nl,transfer:Jr,toXYZ:il,fromXYZ:sl,luminanceCoefficients:el,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:tl,whitePoint:nl,transfer:fe,toXYZ:il,fromXYZ:sl,luminanceCoefficients:el,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}});var Gi,Ba=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Gi===void 0&&(Gi=Ir("canvas")),Gi.width=t.width,Gi.height=t.height;let n=Gi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Gi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ir("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ni(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ni(e[n]/255)*255):e[n]=ni(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Iu=0,Dr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=ys(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(To(i[o].image)):r.push(To(i[o]))}else r=To(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function To(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ba.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Du=0,We=class s extends yi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Ni,i=Ni,r=xe,o=rn,a=He,c=_n,l=s.DEFAULT_ANISOTROPY,u=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Du++}),this.uuid=ys(),this.name="",this.source=new Dr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==eh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case yn:t.x=t.x-Math.floor(t.x);break;case Ni:t.x=t.x<0?0:1;break;case Os:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case yn:t.y=t.y-Math.floor(t.y);break;case Ni:t.y=t.y<0?0:1;break;case Os:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=eh;We.DEFAULT_ANISOTROPY=1;var ce=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,l=c[0],u=c[4],f=c[8],d=c[1],h=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+h+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,b=(h+1)/2,C=(p+1)/2,w=(u+d)/4,R=(f+v)/4,T=(g+m)/4;return M>b&&M>C?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=w/n,r=R/n):b>C?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=w/i,r=T/i):C<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(C),n=R/r,i=T/r),this.set(n,i,r,e),this}let x=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(f-v)/x,this.z=(d-u)/x,this.w=Math.acos((l+h+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Oa=class extends yi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new We(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Dr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},je=class extends Oa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Lr=class extends We{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Hs=class extends We{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ie=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],f=n[i+3],d=r[o+0],h=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=h,t[e+2]=g,t[e+3]=v;return}if(f!==v||c!==d||l!==h||u!==g){let m=1-a,p=c*d+l*h+u*g+f*v,x=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let C=Math.sqrt(M),w=Math.atan2(C,p*x);m=Math.sin(m*w)/C,a=Math.sin(a*w)/C}let b=a*x;if(c=c*m+d*b,l=l*m+h*b,u=u*m+g*b,f=f*m+v*b,m===1-a){let C=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=C,l*=C,u*=C,f*=C}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],f=r[o],d=r[o+1],h=r[o+2],g=r[o+3];return t[e]=a*g+u*f+c*h-l*d,t[e+1]=c*g+u*d+l*f-a*h,t[e+2]=l*g+u*h+a*d-c*f,t[e+3]=u*g-a*f-c*d-l*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),f=a(r/2),d=c(n/2),h=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=d*u*f+l*h*g,this._y=l*h*f-d*u*g,this._z=l*u*g+d*h*f,this._w=l*u*f-d*h*g;break;case"YXZ":this._x=d*u*f+l*h*g,this._y=l*h*f-d*u*g,this._z=l*u*g-d*h*f,this._w=l*u*f+d*h*g;break;case"ZXY":this._x=d*u*f-l*h*g,this._y=l*h*f+d*u*g,this._z=l*u*g+d*h*f,this._w=l*u*f-d*h*g;break;case"ZYX":this._x=d*u*f-l*h*g,this._y=l*h*f+d*u*g,this._z=l*u*g-d*h*f,this._w=l*u*f+d*h*g;break;case"YZX":this._x=d*u*f+l*h*g,this._y=l*h*f+d*u*g,this._z=l*u*g-d*h*f,this._w=l*u*f-d*h*g;break;case"XZY":this._x=d*u*f-l*h*g,this._y=l*h*f-d*u*g,this._z=l*u*g+d*h*f,this._w=l*u*f+d*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],f=e[10],d=n+a+f;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-c)*h,this._y=(r-l)*h,this._z=(o-i)*h}else if(n>a&&n>f){let h=2*Math.sqrt(1+n-a-f);this._w=(u-c)/h,this._x=.25*h,this._y=(i+o)/h,this._z=(r+l)/h}else if(a>f){let h=2*Math.sqrt(1+a-n-f);this._w=(r-l)/h,this._x=(i+o)/h,this._y=.25*h,this._z=(c+u)/h}else{let h=2*Math.sqrt(1+f-n-a);this._w=(o-i)/h,this._x=(r+l)/h,this._y=(c+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ke(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let h=1-e;return this._w=h*o+e*this._w,this._x=h*n+e*this._x,this._y=h*i+e*this._y,this._z=h*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-e)*u)/l,d=Math.sin(e*u)/l;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=i*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(rl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),u=2*(a*e-r*i),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*u,this.y=n+c*u+a*l-r*f,this.z=i+c*f+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ao.copy(this).projectOnVector(t),this.sub(Ao)}reflect(t){return this.sub(Ao.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ao=new F,rl=new Ie,On=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Sn):Sn.fromBufferAttribute(r,o),Sn.applyMatrix4(t.matrixWorld),this.expandByPoint(Sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),er.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),er.copy(n.boundingBox)),er.applyMatrix4(t.matrixWorld),this.union(er)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Sn),Sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Cs),nr.subVectors(this.max,Cs),Wi.subVectors(t.a,Cs),qi.subVectors(t.b,Cs),Xi.subVectors(t.c,Cs),ui.subVectors(qi,Wi),fi.subVectors(Xi,qi),Ti.subVectors(Wi,Xi);let e=[0,-ui.z,ui.y,0,-fi.z,fi.y,0,-Ti.z,Ti.y,ui.z,0,-ui.x,fi.z,0,-fi.x,Ti.z,0,-Ti.x,-ui.y,ui.x,0,-fi.y,fi.x,0,-Ti.y,Ti.x,0];return!Ro(e,Wi,qi,Xi,nr)||(e=[1,0,0,0,1,0,0,0,1],!Ro(e,Wi,qi,Xi,nr))?!1:(ir.crossVectors(ui,fi),e=[ir.x,ir.y,ir.z],Ro(e,Wi,qi,Xi,nr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Xn=[new F,new F,new F,new F,new F,new F,new F,new F],Sn=new F,er=new On,Wi=new F,qi=new F,Xi=new F,ui=new F,fi=new F,Ti=new F,Cs=new F,nr=new F,ir=new F,Ai=new F;function Ro(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ai.fromArray(s,r);let a=i.x*Math.abs(Ai.x)+i.y*Math.abs(Ai.y)+i.z*Math.abs(Ai.z),c=t.dot(Ai),l=e.dot(Ai),u=n.dot(Ai);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Lu=new On,Ps=new F,Co=new F,si=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Lu.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ps.subVectors(t,this.center);let e=Ps.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ps,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Co.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ps.copy(t.center).add(Co)),this.expandByPoint(Ps.copy(t.center).sub(Co))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Yn=new F,Po=new F,sr=new F,di=new F,Io=new F,rr=new F,Do=new F,Ur=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yn.copy(this.origin).addScaledVector(this.direction,e),Yn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Po.copy(t).add(e).multiplyScalar(.5),sr.copy(e).sub(t).normalize(),di.copy(this.origin).sub(Po);let r=t.distanceTo(e)*.5,o=-this.direction.dot(sr),a=di.dot(this.direction),c=-di.dot(sr),l=di.lengthSq(),u=Math.abs(1-o*o),f,d,h,g;if(u>0)if(f=o*c-a,d=o*a-c,g=r*u,f>=0)if(d>=-g)if(d<=g){let v=1/u;f*=v,d*=v,h=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=r,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*c)+l;else d<=-g?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),h=-f*f+d*(d+2*c)+l):d<=g?(f=0,d=Math.min(Math.max(-r,-c),r),h=d*(d+2*c)+l):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),h=-f*f+d*(d+2*c)+l);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Po).addScaledVector(sr,d),h}intersectSphere(t,e){Yn.subVectors(t.center,this.origin);let n=Yn.dot(this.direction),i=Yn.dot(Yn)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),f>=0?(a=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Yn)!==null}intersectTriangle(t,e,n,i,r){Io.subVectors(e,t),rr.subVectors(n,t),Do.crossVectors(Io,rr);let o=this.direction.dot(Do),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;di.subVectors(this.origin,t);let c=a*this.direction.dot(rr.crossVectors(di,rr));if(c<0)return null;let l=a*this.direction.dot(Io.cross(di));if(l<0||c+l>o)return null;let u=-a*di.dot(Do);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zt=class s{constructor(t,e,n,i,r,o,a,c,l,u,f,d,h,g,v,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,u,f,d,h,g,v,m)}set(t,e,n,i,r,o,a,c,l,u,f,d,h,g,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=f,p[14]=d,p[3]=h,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Yi.setFromMatrixColumn(t,0).length(),r=1/Yi.setFromMatrixColumn(t,1).length(),o=1/Yi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*u,h=o*f,g=a*u,v=a*f;e[0]=c*u,e[4]=-c*f,e[8]=l,e[1]=h+g*l,e[5]=d-v*l,e[9]=-a*c,e[2]=v-d*l,e[6]=g+h*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*u,h=c*f,g=l*u,v=l*f;e[0]=d+v*a,e[4]=g*a-h,e[8]=o*l,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=h*a-g,e[6]=v+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*u,h=c*f,g=l*u,v=l*f;e[0]=d-v*a,e[4]=-o*f,e[8]=g+h*a,e[1]=h+g*a,e[5]=o*u,e[9]=v-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*u,h=o*f,g=a*u,v=a*f;e[0]=c*u,e[4]=g*l-h,e[8]=d*l+v,e[1]=c*f,e[5]=v*l+d,e[9]=h*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,h=o*l,g=a*c,v=a*l;e[0]=c*u,e[4]=v-d*f,e[8]=g*f+h,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=h*f+g,e[10]=d-v*f}else if(t.order==="XZY"){let d=o*c,h=o*l,g=a*c,v=a*l;e[0]=c*u,e[4]=-f,e[8]=l*u,e[1]=d*f+v,e[5]=o*u,e[9]=h*f-g,e[2]=g*f-h,e[6]=a*u,e[10]=v*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Uu,t,Nu)}lookAt(t,e,n){let i=this.elements;return un.subVectors(t,e),un.lengthSq()===0&&(un.z=1),un.normalize(),pi.crossVectors(n,un),pi.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),pi.crossVectors(n,un)),pi.normalize(),or.crossVectors(un,pi),i[0]=pi.x,i[4]=or.x,i[8]=un.x,i[1]=pi.y,i[5]=or.y,i[9]=un.y,i[2]=pi.z,i[6]=or.z,i[10]=un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],d=n[9],h=n[13],g=n[2],v=n[6],m=n[10],p=n[14],x=n[3],M=n[7],b=n[11],C=n[15],w=i[0],R=i[4],T=i[8],S=i[12],y=i[1],D=i[5],G=i[9],B=i[13],Z=i[2],I=i[6],U=i[10],z=i[14],N=i[3],$=i[7],Q=i[11],lt=i[15];return r[0]=o*w+a*y+c*Z+l*N,r[4]=o*R+a*D+c*I+l*$,r[8]=o*T+a*G+c*U+l*Q,r[12]=o*S+a*B+c*z+l*lt,r[1]=u*w+f*y+d*Z+h*N,r[5]=u*R+f*D+d*I+h*$,r[9]=u*T+f*G+d*U+h*Q,r[13]=u*S+f*B+d*z+h*lt,r[2]=g*w+v*y+m*Z+p*N,r[6]=g*R+v*D+m*I+p*$,r[10]=g*T+v*G+m*U+p*Q,r[14]=g*S+v*B+m*z+p*lt,r[3]=x*w+M*y+b*Z+C*N,r[7]=x*R+M*D+b*I+C*$,r[11]=x*T+M*G+b*U+C*Q,r[15]=x*S+M*B+b*z+C*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],f=t[6],d=t[10],h=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*c*f-i*l*f-r*a*d+n*l*d+i*a*h-n*c*h)+v*(+e*c*h-e*l*d+r*o*d-i*o*h+i*l*u-r*c*u)+m*(+e*l*f-e*a*h-r*o*f+n*o*h+r*a*u-n*l*u)+p*(-i*a*u-e*c*f+e*a*d+i*o*f-n*o*d+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=t[9],d=t[10],h=t[11],g=t[12],v=t[13],m=t[14],p=t[15],x=f*m*l-v*d*l+v*c*h-a*m*h-f*c*p+a*d*p,M=g*d*l-u*m*l-g*c*h+o*m*h+u*c*p-o*d*p,b=u*v*l-g*f*l+g*a*h-o*v*h-u*a*p+o*f*p,C=g*f*c-u*v*c-g*a*d+o*v*d+u*a*m-o*f*m,w=e*x+n*M+i*b+r*C;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/w;return t[0]=x*R,t[1]=(v*d*r-f*m*r-v*i*h+n*m*h+f*i*p-n*d*p)*R,t[2]=(a*m*r-v*c*r+v*i*l-n*m*l-a*i*p+n*c*p)*R,t[3]=(f*c*r-a*d*r-f*i*l+n*d*l+a*i*h-n*c*h)*R,t[4]=M*R,t[5]=(u*m*r-g*d*r+g*i*h-e*m*h-u*i*p+e*d*p)*R,t[6]=(g*c*r-o*m*r-g*i*l+e*m*l+o*i*p-e*c*p)*R,t[7]=(o*d*r-u*c*r+u*i*l-e*d*l-o*i*h+e*c*h)*R,t[8]=b*R,t[9]=(g*f*r-u*v*r-g*n*h+e*v*h+u*n*p-e*f*p)*R,t[10]=(o*v*r-g*a*r+g*n*l-e*v*l-o*n*p+e*a*p)*R,t[11]=(u*a*r-o*f*r-u*n*l+e*f*l+o*n*h-e*a*h)*R,t[12]=C*R,t[13]=(u*v*i-g*f*i+g*n*d-e*v*d-u*n*m+e*f*m)*R,t[14]=(g*a*i-o*v*i-g*n*c+e*v*c+o*n*m-e*a*m)*R,t[15]=(o*f*i-u*a*i+u*n*c-e*f*c-o*n*d+e*a*d)*R,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,f=a+a,d=r*l,h=r*u,g=r*f,v=o*u,m=o*f,p=a*f,x=c*l,M=c*u,b=c*f,C=n.x,w=n.y,R=n.z;return i[0]=(1-(v+p))*C,i[1]=(h+b)*C,i[2]=(g-M)*C,i[3]=0,i[4]=(h-b)*w,i[5]=(1-(d+p))*w,i[6]=(m+x)*w,i[7]=0,i[8]=(g+M)*R,i[9]=(m-x)*R,i[10]=(1-(d+v))*R,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=Yi.set(i[0],i[1],i[2]).length(),o=Yi.set(i[4],i[5],i[6]).length(),a=Yi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],wn.copy(this);let l=1/r,u=1/o,f=1/a;return wn.elements[0]*=l,wn.elements[1]*=l,wn.elements[2]*=l,wn.elements[4]*=u,wn.elements[5]*=u,wn.elements[6]*=u,wn.elements[8]*=f,wn.elements[9]*=f,wn.elements[10]*=f,e.setFromRotationMatrix(wn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=ei){let c=this.elements,l=2*r/(e-t),u=2*r/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i),h,g;if(a===ei)h=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Pr)h=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=ei){let c=this.elements,l=1/(e-t),u=1/(n-i),f=1/(o-r),d=(e+t)*l,h=(n+i)*u,g,v;if(a===ei)g=(o+r)*f,v=-2*f;else if(a===Pr)g=r*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-h,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Yi=new F,wn=new zt,Uu=new F(0,0,0),Nu=new F(1,1,1),pi=new F,or=new F,un=new F,ol=new zt,al=new Ie,Fe=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],f=i[2],d=i[6],h=i[10];switch(e){case"XYZ":this._y=Math.asin(Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ke(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ke(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ol.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ol,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return al.setFromEuler(this),this.setFromQuaternion(al,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fe.DEFAULT_ORDER="XYZ";var Nr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Fu=0,cl=new F,Zi=new Ie,Zn=new zt,ar=new F,Is=new F,zu=new F,Bu=new Ie,ll=new F(1,0,0),hl=new F(0,1,0),ul=new F(0,0,1),fl={type:"added"},Ou={type:"removed"},$i={type:"childadded",child:null},Lo={type:"childremoved",child:null},qe=class s extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new F,e=new Fe,n=new Ie,i=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new zt},normalMatrix:{value:new Wt}}),this.matrix=new zt,this.matrixWorld=new zt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.premultiply(Zi),this}rotateX(t){return this.rotateOnAxis(ll,t)}rotateY(t){return this.rotateOnAxis(hl,t)}rotateZ(t){return this.rotateOnAxis(ul,t)}translateOnAxis(t,e){return cl.copy(t).applyQuaternion(this.quaternion),this.position.add(cl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ll,t)}translateY(t){return this.translateOnAxis(hl,t)}translateZ(t){return this.translateOnAxis(ul,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ar.copy(t):ar.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(Is,ar,this.up):Zn.lookAt(ar,Is,this.up),this.quaternion.setFromRotationMatrix(Zn),i&&(Zn.extractRotation(i.matrixWorld),Zi.setFromRotationMatrix(Zn),this.quaternion.premultiply(Zi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fl),$i.child=t,this.dispatchEvent($i),$i.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ou),Lo.child=t,this.dispatchEvent(Lo),Lo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fl),$i.child=t,this.dispatchEvent($i),$i.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,t,zu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,Bu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),f=o(t.shapes),d=o(t.skeletons),h=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};qe.DEFAULT_UP=new F(0,1,0);qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var En=new F,$n=new F,Uo=new F,Kn=new F,Ki=new F,Ji=new F,dl=new F,No=new F,Fo=new F,zo=new F,Bo=new ce,Oo=new ce,ko=new ce,Li=class s{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),En.subVectors(t,e),i.cross(En);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){En.subVectors(i,e),$n.subVectors(n,e),Uo.subVectors(t,e);let o=En.dot(En),a=En.dot($n),c=En.dot(Uo),l=$n.dot($n),u=$n.dot(Uo),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,h=(l*c-a*u)*d,g=(o*u-a*c)*d;return r.set(1-h-g,g,h)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,Kn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Kn.x),c.addScaledVector(o,Kn.y),c.addScaledVector(a,Kn.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return Bo.setScalar(0),Oo.setScalar(0),ko.setScalar(0),Bo.fromBufferAttribute(t,e),Oo.fromBufferAttribute(t,n),ko.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Bo,r.x),o.addScaledVector(Oo,r.y),o.addScaledVector(ko,r.z),o}static isFrontFacing(t,e,n,i){return En.subVectors(n,e),$n.subVectors(t,e),En.cross($n).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return En.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),En.cross($n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Ki.subVectors(i,n),Ji.subVectors(r,n),No.subVectors(t,n);let c=Ki.dot(No),l=Ji.dot(No);if(c<=0&&l<=0)return e.copy(n);Fo.subVectors(t,i);let u=Ki.dot(Fo),f=Ji.dot(Fo);if(u>=0&&f<=u)return e.copy(i);let d=c*f-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(Ki,o);zo.subVectors(t,r);let h=Ki.dot(zo),g=Ji.dot(zo);if(g>=0&&h<=g)return e.copy(r);let v=h*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Ji,a);let m=u*g-h*f;if(m<=0&&f-u>=0&&h-g>=0)return dl.subVectors(r,i),a=(f-u)/(f-u+(h-g)),e.copy(i).addScaledVector(dl,a);let p=1/(m+v+d);return o=v*p,a=d*p,e.copy(n).addScaledVector(Ki,o).addScaledVector(Ji,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},dh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},cr={h:0,s:0,l:0};function Ho(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var $t=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ie.workingColorSpace){if(t=Tu(t,1),e=Ke(e,0,1),n=Ke(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ho(o,r,t+1/3),this.g=Ho(o,r,t),this.b=Ho(o,r,t-1/3)}return ie.toWorkingColorSpace(this,i),this}setStyle(t,e=sn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=sn){let n=dh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ni(t.r),this.g=ni(t.g),this.b=ni(t.b),this}copyLinearToSRGB(t){return this.r=os(t.r),this.g=os(t.g),this.b=os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return ie.fromWorkingColorSpace(ke.copy(this),t),Math.round(Ke(ke.r*255,0,255))*65536+Math.round(Ke(ke.g*255,0,255))*256+Math.round(Ke(ke.b*255,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(ke.copy(this),e);let n=ke.r,i=ke.g,r=ke.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(i-r)/f+(i<r?6:0);break;case i:c=(r-n)/f+2;break;case r:c=(n-i)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(ke.copy(this),e),t.r=ke.r,t.g=ke.g,t.b=ke.b,t}getStyle(t=sn){ie.fromWorkingColorSpace(ke.copy(this),t);let e=ke.r,n=ke.g,i=ke.b;return t!==sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(mi),this.setHSL(mi.h+t,mi.s+e,mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(mi),t.getHSL(cr);let n=wo(mi.h,cr.h,e),i=wo(mi.s,cr.s,e),r=wo(mi.l,cr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ke=new $t;$t.NAMES=dh;var ku=0,Fi=class extends yi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=ys(),this.name="",this.blending=ss,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ta,this.blendDst=Bs,this.blendEquation=jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vi,this.stencilZFail=Vi,this.stencilZPass=Vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ss&&(n.blending=this.blending),this.side!==xi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ta&&(n.blendSrc=this.blendSrc),this.blendDst!==Bs&&(n.blendDst=this.blendDst),this.blendEquation!==jn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==cs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Vi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Vi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Fr=class extends Fi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fe,this.combine=th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ti=Hu();function Hu(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[c]=l|u}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function Vu(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=Ke(s,-65504,65504),ti.floatView[0]=s;let t=ti.uint32View[0],e=t>>23&511;return ti.baseTable[e]+((t&8388607)>>ti.shiftTable[e])}function Gu(s){let t=s>>10;return ti.uint32View[0]=ti.mantissaTable[ti.offsetTable[t]+(s&1023)]+ti.exponentTable[t],ti.floatView[0]}var ph={toHalfFloat:Vu,fromHalfFloat:Gu},Re=new F,lr=new Ft,Zt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Jc,this.updateRanges=[],this.gpuType=Tn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)lr.fromBufferAttribute(this,e),lr.applyMatrix3(t),this.setXY(e,lr.x,lr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Rs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=nn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Rs(e,this.array)),e}setX(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Rs(e,this.array)),e}setY(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Rs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Rs(e,this.array)),e}setW(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=nn(e,this.array),n=nn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=nn(e,this.array),n=nn(n,this.array),i=nn(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=nn(e,this.array),n=nn(n,this.array),i=nn(i,this.array),r=nn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Jc&&(t.usage=this.usage),t}};var zr=class extends Zt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Br=class extends Zt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var be=class extends Zt{constructor(t,e,n){super(new Float32Array(t),e,n)}},Wu=0,vn=new zt,Vo=new qe,Qi=new F,fn=new On,Ds=new On,Ue=new F,Ce=class s extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fh(t)?Br:zr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,n){return vn.makeTranslation(t,e,n),this.applyMatrix4(vn),this}scale(t,e,n){return vn.makeScale(t,e,n),this.applyMatrix4(vn),this}lookAt(t){return Vo.lookAt(t),Vo.updateMatrix(),this.applyMatrix4(Vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qi).negate(),this.translate(Qi.x,Qi.y,Qi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new be(n,3))}else{for(let n=0,i=e.count;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new On);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ds.setFromBufferAttribute(a),this.morphTargetsRelative?(Ue.addVectors(fn.min,Ds.min),fn.expandByPoint(Ue),Ue.addVectors(fn.max,Ds.max),fn.expandByPoint(Ue)):(fn.expandByPoint(Ds.min),fn.expandByPoint(Ds.max))}fn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Ue.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ue));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ue.fromBufferAttribute(a,l),c&&(Qi.fromBufferAttribute(t,l),Ue.add(Qi)),i=Math.max(i,n.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Zt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<n.count;T++)a[T]=new F,c[T]=new F;let l=new F,u=new F,f=new F,d=new Ft,h=new Ft,g=new Ft,v=new F,m=new F;function p(T,S,y){l.fromBufferAttribute(n,T),u.fromBufferAttribute(n,S),f.fromBufferAttribute(n,y),d.fromBufferAttribute(r,T),h.fromBufferAttribute(r,S),g.fromBufferAttribute(r,y),u.sub(l),f.sub(l),h.sub(d),g.sub(d);let D=1/(h.x*g.y-g.x*h.y);isFinite(D)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(f,-h.y).multiplyScalar(D),m.copy(f).multiplyScalar(h.x).addScaledVector(u,-g.x).multiplyScalar(D),a[T].add(v),a[S].add(v),a[y].add(v),c[T].add(m),c[S].add(m),c[y].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let T=0,S=x.length;T<S;++T){let y=x[T],D=y.start,G=y.count;for(let B=D,Z=D+G;B<Z;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let M=new F,b=new F,C=new F,w=new F;function R(T){C.fromBufferAttribute(i,T),w.copy(C);let S=a[T];M.copy(S),M.sub(C.multiplyScalar(C.dot(S))).normalize(),b.crossVectors(w,S);let D=b.dot(c[T])<0?-1:1;o.setXYZW(T,M.x,M.y,M.z,D)}for(let T=0,S=x.length;T<S;++T){let y=x[T],D=y.start,G=y.count;for(let B=D,Z=D+G;B<Z;B+=3)R(t.getX(B+0)),R(t.getX(B+1)),R(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Zt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);let i=new F,r=new F,o=new F,a=new F,c=new F,l=new F,u=new F,f=new F;if(t)for(let d=0,h=t.count;d<h;d+=3){let g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,h=e.count;d<h;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,f=a.normalized,d=new l.constructor(c.length*u),h=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?h=c[v]*a.data.stride+a.offset:h=c[v]*u;for(let p=0;p<u;p++)d[g++]=l[h++]}return new Zt(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){let d=l[u],h=t(d,n);c.push(h)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,d=l.length;f<d;f++){let h=l[f];u.push(h.toJSON(t.data))}u.length>0&&(i[c]=u,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let l in i){let u=i[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],f=r[l];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},pl=new zt,Ri=new Ur,hr=new si,ml=new F,ur=new F,fr=new F,dr=new F,Go=new F,pr=new F,gl=new F,mr=new F,Yt=class extends qe{constructor(t=new Ce,e=new Fr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){pr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],f=r[c];u!==0&&(Go.fromBufferAttribute(f,t),o?pr.addScaledVector(Go,u):pr.addScaledVector(Go.sub(e),u))}e.add(pr)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hr.copy(n.boundingSphere),hr.applyMatrix4(r),Ri.copy(t.ray).recast(t.near),!(hr.containsPoint(Ri.origin)===!1&&(Ri.intersectSphere(hr,ml)===null||Ri.origin.distanceToSquared(ml)>(t.far-t.near)**2))&&(pl.copy(r).invert(),Ri.copy(t.ray).applyMatrix4(pl),!(n.boundingBox!==null&&Ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ri)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=o[m.materialIndex],x=Math.max(m.start,h.start),M=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let b=x,C=M;b<C;b+=3){let w=a.getX(b),R=a.getX(b+1),T=a.getX(b+2);i=gr(this,p,t,n,l,u,f,w,R,T),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,h.start),v=Math.min(a.count,h.start+h.count);for(let m=g,p=v;m<p;m+=3){let x=a.getX(m),M=a.getX(m+1),b=a.getX(m+2);i=gr(this,o,t,n,l,u,f,x,M,b),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=o[m.materialIndex],x=Math.max(m.start,h.start),M=Math.min(c.count,Math.min(m.start+m.count,h.start+h.count));for(let b=x,C=M;b<C;b+=3){let w=b,R=b+1,T=b+2;i=gr(this,p,t,n,l,u,f,w,R,T),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,h.start),v=Math.min(c.count,h.start+h.count);for(let m=g,p=v;m<p;m+=3){let x=m,M=m+1,b=m+2;i=gr(this,o,t,n,l,u,f,x,M,b),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function qu(s,t,e,n,i,r,o,a){let c;if(t.side===Ge?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===xi,a),c===null)return null;mr.copy(a),mr.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(mr);return l<e.near||l>e.far?null:{distance:l,point:mr.clone(),object:s}}function gr(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,ur),s.getVertexPosition(c,fr),s.getVertexPosition(l,dr);let u=qu(s,t,e,n,ur,fr,dr,gl);if(u){let f=new F;Li.getBarycoord(gl,ur,fr,dr,f),i&&(u.uv=Li.getInterpolatedAttribute(i,a,c,l,f,new Ft)),r&&(u.uv1=Li.getInterpolatedAttribute(r,a,c,l,f,new Ft)),o&&(u.normal=Li.getInterpolatedAttribute(o,a,c,l,f,new F),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new F,materialIndex:0};Li.getNormal(ur,fr,dr,d.normal),u.face=d,u.barycoord=f}return u}var ri=class s extends Ce{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],f=[],d=0,h=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new be(l,3)),this.setAttribute("normal",new be(u,3)),this.setAttribute("uv",new be(f,2));function g(v,m,p,x,M,b,C,w,R,T,S){let y=b/R,D=C/T,G=b/2,B=C/2,Z=w/2,I=R+1,U=T+1,z=0,N=0,$=new F;for(let Q=0;Q<U;Q++){let lt=Q*D-B;for(let bt=0;bt<I;bt++){let at=bt*y-G;$[v]=at*x,$[m]=lt*M,$[p]=Z,l.push($.x,$.y,$.z),$[v]=0,$[m]=0,$[p]=w>0?1:-1,u.push($.x,$.y,$.z),f.push(bt/R),f.push(1-Q/T),z+=1}}for(let Q=0;Q<T;Q++)for(let lt=0;lt<R;lt++){let bt=d+lt+I*Q,at=d+lt+I*(Q+1),W=d+(lt+1)+I*(Q+1),et=d+(lt+1)+I*Q;c.push(bt,at,et),c.push(at,W,et),N+=6}a.addGroup(h,N,S),h+=N,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ds(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function $e(s){let t={};for(let e=0;e<s.length;e++){let n=ds(s[e]);for(let i in n)t[i]=n[i]}return t}function Xu(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function mh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var Yu={clone:ds,merge:$e},Zu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$u=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ue=class extends Fi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zu,this.fragmentShader=$u,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ds(t.uniforms),this.uniformsGroups=Xu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Or=class extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new zt,this.projectionMatrix=new zt,this.projectionMatrixInverse=new zt,this.coordinateSystem=ei}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gi=new F,vl=new Ft,xl=new Ft,Je=class extends Or{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=za*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(So*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return za*2*Math.atan(Math.tan(So*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gi.x,gi.y).multiplyScalar(-t/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gi.x,gi.y).multiplyScalar(-t/gi.z)}getViewSize(t,e){return this.getViewBounds(t,vl,xl),e.subVectors(xl,vl)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(So*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ji=-90,ts=1,ka=class extends qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Je(ji,ts,t,e);i.layers=this.layers,this.add(i);let r=new Je(ji,ts,t,e);r.layers=this.layers,this.add(r);let o=new Je(ji,ts,t,e);o.layers=this.layers,this.add(o);let a=new Je(ji,ts,t,e);a.layers=this.layers,this.add(a);let c=new Je(ji,ts,t,e);c.layers=this.layers,this.add(c);let l=new Je(ji,ts,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ei)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,u),t.setRenderTarget(f,d,h),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},kr=class extends We{constructor(t,e,n,i,r,o,a,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:ls,super(t,e,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ha=class extends je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new kr(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:xe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ri(5,5,5),r=new ue({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:zn});r.uniforms.tEquirect.value=e;let o=new Yt(i,r),a=e.minFilter;return e.minFilter===rn&&(e.minFilter=xe),new ka(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},Wo=new F,Ku=new F,Ju=new Wt,Qn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Wo.subVectors(n,e).cross(Ku.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Wo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ju.getNormalMatrix(t),i=this.coplanarPoint(Wo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ci=new si,vr=new F,zi=class{constructor(t=new Qn,e=new Qn,n=new Qn,i=new Qn,r=new Qn,o=new Qn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ei){let n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],u=i[5],f=i[6],d=i[7],h=i[8],g=i[9],v=i[10],m=i[11],p=i[12],x=i[13],M=i[14],b=i[15];if(n[0].setComponents(c-r,d-l,m-h,b-p).normalize(),n[1].setComponents(c+r,d+l,m+h,b+p).normalize(),n[2].setComponents(c+o,d+u,m+g,b+x).normalize(),n[3].setComponents(c-o,d-u,m-g,b-x).normalize(),n[4].setComponents(c-a,d-f,m-v,b-M).normalize(),e===ei)n[5].setComponents(c+a,d+f,m+v,b+M).normalize();else if(e===Pr)n[5].setComponents(a,f,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(t){return Ci.center.set(0,0,0),Ci.radius=.7071067811865476,Ci.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(vr.x=i.normal.x>0?t.max.x:t.min.x,vr.y=i.normal.y>0?t.max.y:t.min.y,vr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(vr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function gh(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Qu(s){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,f=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,u),a.onUploadCallback();let h;if(l instanceof Float32Array)h=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?h=s.HALF_FLOAT:h=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=s.SHORT;else if(l instanceof Uint32Array)h=s.UNSIGNED_INT;else if(l instanceof Int32Array)h=s.INT;else if(l instanceof Int8Array)h=s.BYTE;else if(l instanceof Uint8Array)h=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let u=c.array,f=c.updateRanges;if(s.bindBuffer(l,a),f.length===0)s.bufferSubData(l,0,u);else{f.sort((h,g)=>h.start-g.start);let d=0;for(let h=1;h<f.length;h++){let g=f[d],v=f[h];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,f[d]=v)}f.length=d+1;for(let h=0,g=f.length;h<g;h++){let v=f[h];s.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var kn=class s extends Ce{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,f=t/a,d=e/c,h=[],g=[],v=[],m=[];for(let p=0;p<u;p++){let x=p*d-o;for(let M=0;M<l;M++){let b=M*f-r;g.push(b,-x,0),v.push(0,0,1),m.push(M/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<a;x++){let M=x+l*p,b=x+l*(p+1),C=x+1+l*(p+1),w=x+1+l*p;h.push(M,b,w),h.push(b,C,w)}this.setIndex(h),this.setAttribute("position",new be(g,3)),this.setAttribute("normal",new be(v,3)),this.setAttribute("uv",new be(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},ju=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tf=`#ifdef USE_ALPHAHASH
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
#endif`,ef=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,of=`#ifdef USE_AOMAP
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
#endif`,af=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cf=`#ifdef USE_BATCHING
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
#endif`,lf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ff=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,df=`#ifdef USE_IRIDESCENCE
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
#endif`,pf=`#ifdef USE_BUMPMAP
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
#endif`,mf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_f=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Sf=`#define PI 3.141592653589793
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
} // validated`,wf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ef=`vec3 transformedNormal = objectNormal;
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
#endif`,Tf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Af=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pf="gl_FragColor = linearToOutputTexel( gl_FragColor );",If=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Df=`#ifdef USE_ENVMAP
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
#endif`,Lf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Uf=`#ifdef USE_ENVMAP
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
#endif`,Nf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ff=`#ifdef USE_ENVMAP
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
#endif`,zf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Of=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hf=`#ifdef USE_GRADIENTMAP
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
}`,Vf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qf=`uniform bool receiveShadow;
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
#endif`,Xf=`#ifdef USE_ENVMAP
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
#endif`,Yf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$f=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jf=`PhysicalMaterial material;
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
#endif`,Qf=`struct PhysicalMaterial {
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
}`,jf=`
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
#endif`,td=`#if defined( RE_IndirectDiffuse )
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
#endif`,ed=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,id=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,od=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ad=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ld=`#if defined( USE_POINTS_UV )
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
#endif`,hd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ud=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,md=`#ifdef USE_MORPHTARGETS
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
#endif`,gd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_d=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Md=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bd=`#ifdef USE_NORMALMAP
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
#endif`,Sd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ed=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Td=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ad=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Id=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ld=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ud=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bd=`float getShadowMask() {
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
}`,Od=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kd=`#ifdef USE_SKINNING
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
#endif`,Hd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vd=`#ifdef USE_SKINNING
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
#endif`,Gd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yd=`#ifdef USE_TRANSMISSION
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
#endif`,Zd=`#ifdef USE_TRANSMISSION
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
#endif`,$d=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tp=`uniform sampler2D t2D;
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
}`,ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,np=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rp=`#include <common>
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
}`,op=`#if DEPTH_PACKING == 3200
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
}`,ap=`#define DISTANCE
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
}`,cp=`#define DISTANCE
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
}`,lp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,up=`uniform float scale;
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
}`,fp=`uniform vec3 diffuse;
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
}`,dp=`#include <common>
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
}`,pp=`uniform vec3 diffuse;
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
}`,mp=`#define LAMBERT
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
}`,gp=`#define LAMBERT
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
}`,vp=`#define MATCAP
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
}`,xp=`#define MATCAP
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
}`,yp=`#define NORMAL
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
}`,_p=`#define NORMAL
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
}`,Mp=`#define PHONG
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
}`,bp=`#define PHONG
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
}`,Sp=`#define STANDARD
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
}`,wp=`#define STANDARD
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
}`,Ep=`#define TOON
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
}`,Tp=`#define TOON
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
}`,Ap=`uniform float size;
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
}`,Rp=`uniform vec3 diffuse;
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
}`,Cp=`#include <common>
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
}`,Pp=`uniform vec3 color;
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
}`,Ip=`uniform float rotation;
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
}`,Dp=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:ju,alphahash_pars_fragment:tf,alphamap_fragment:ef,alphamap_pars_fragment:nf,alphatest_fragment:sf,alphatest_pars_fragment:rf,aomap_fragment:of,aomap_pars_fragment:af,batching_pars_vertex:cf,batching_vertex:lf,begin_vertex:hf,beginnormal_vertex:uf,bsdfs:ff,iridescence_fragment:df,bumpmap_pars_fragment:pf,clipping_planes_fragment:mf,clipping_planes_pars_fragment:gf,clipping_planes_pars_vertex:vf,clipping_planes_vertex:xf,color_fragment:yf,color_pars_fragment:_f,color_pars_vertex:Mf,color_vertex:bf,common:Sf,cube_uv_reflection_fragment:wf,defaultnormal_vertex:Ef,displacementmap_pars_vertex:Tf,displacementmap_vertex:Af,emissivemap_fragment:Rf,emissivemap_pars_fragment:Cf,colorspace_fragment:Pf,colorspace_pars_fragment:If,envmap_fragment:Df,envmap_common_pars_fragment:Lf,envmap_pars_fragment:Uf,envmap_pars_vertex:Nf,envmap_physical_pars_fragment:Xf,envmap_vertex:Ff,fog_vertex:zf,fog_pars_vertex:Bf,fog_fragment:Of,fog_pars_fragment:kf,gradientmap_pars_fragment:Hf,lightmap_pars_fragment:Vf,lights_lambert_fragment:Gf,lights_lambert_pars_fragment:Wf,lights_pars_begin:qf,lights_toon_fragment:Yf,lights_toon_pars_fragment:Zf,lights_phong_fragment:$f,lights_phong_pars_fragment:Kf,lights_physical_fragment:Jf,lights_physical_pars_fragment:Qf,lights_fragment_begin:jf,lights_fragment_maps:td,lights_fragment_end:ed,logdepthbuf_fragment:nd,logdepthbuf_pars_fragment:id,logdepthbuf_pars_vertex:sd,logdepthbuf_vertex:rd,map_fragment:od,map_pars_fragment:ad,map_particle_fragment:cd,map_particle_pars_fragment:ld,metalnessmap_fragment:hd,metalnessmap_pars_fragment:ud,morphinstance_vertex:fd,morphcolor_vertex:dd,morphnormal_vertex:pd,morphtarget_pars_vertex:md,morphtarget_vertex:gd,normal_fragment_begin:vd,normal_fragment_maps:xd,normal_pars_fragment:yd,normal_pars_vertex:_d,normal_vertex:Md,normalmap_pars_fragment:bd,clearcoat_normal_fragment_begin:Sd,clearcoat_normal_fragment_maps:wd,clearcoat_pars_fragment:Ed,iridescence_pars_fragment:Td,opaque_fragment:Ad,packing:Rd,premultiplied_alpha_fragment:Cd,project_vertex:Pd,dithering_fragment:Id,dithering_pars_fragment:Dd,roughnessmap_fragment:Ld,roughnessmap_pars_fragment:Ud,shadowmap_pars_fragment:Nd,shadowmap_pars_vertex:Fd,shadowmap_vertex:zd,shadowmask_pars_fragment:Bd,skinbase_vertex:Od,skinning_pars_vertex:kd,skinning_vertex:Hd,skinnormal_vertex:Vd,specularmap_fragment:Gd,specularmap_pars_fragment:Wd,tonemapping_fragment:qd,tonemapping_pars_fragment:Xd,transmission_fragment:Yd,transmission_pars_fragment:Zd,uv_pars_fragment:$d,uv_pars_vertex:Kd,uv_vertex:Jd,worldpos_vertex:Qd,background_vert:jd,background_frag:tp,backgroundCube_vert:ep,backgroundCube_frag:np,cube_vert:ip,cube_frag:sp,depth_vert:rp,depth_frag:op,distanceRGBA_vert:ap,distanceRGBA_frag:cp,equirect_vert:lp,equirect_frag:hp,linedashed_vert:up,linedashed_frag:fp,meshbasic_vert:dp,meshbasic_frag:pp,meshlambert_vert:mp,meshlambert_frag:gp,meshmatcap_vert:vp,meshmatcap_frag:xp,meshnormal_vert:yp,meshnormal_frag:_p,meshphong_vert:Mp,meshphong_frag:bp,meshphysical_vert:Sp,meshphysical_frag:wp,meshtoon_vert:Ep,meshtoon_frag:Tp,points_vert:Ap,points_frag:Rp,shadow_vert:Cp,shadow_frag:Pp,sprite_vert:Ip,sprite_frag:Dp},ht={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},Fn={basic:{uniforms:$e([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:$e([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new $t(0)}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:$e([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:$e([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:$e([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new $t(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:$e([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:$e([ht.points,ht.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:$e([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:$e([ht.common,ht.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:$e([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:$e([ht.sprite,ht.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distanceRGBA:{uniforms:$e([ht.common,ht.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distanceRGBA_vert,fragmentShader:Ht.distanceRGBA_frag},shadow:{uniforms:$e([ht.lights,ht.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};Fn.physical={uniforms:$e([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};var xr={r:0,b:0,g:0},Pi=new Fe,Lp=new zt;function Up(s,t,e,n,i,r,o){let a=new $t(0),c=r===!0?0:1,l,u,f=null,d=0,h=null;function g(x){let M=x.isScene===!0?x.background:null;return M&&M.isTexture&&(M=(x.backgroundBlurriness>0?e:t).get(M)),M}function v(x){let M=!1,b=g(x);b===null?p(a,c):b&&b.isColor&&(p(b,1),M=!0);let C=s.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(x,M){let b=g(M);b&&(b.isCubeTexture||b.mapping===Kr)?(u===void 0&&(u=new Yt(new ri(1,1,1),new ue({name:"BackgroundCubeMaterial",uniforms:ds(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Pi.copy(M.backgroundRotation),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Lp.makeRotationFromEuler(Pi)),u.material.toneMapped=ie.getTransfer(b.colorSpace)!==fe,(f!==b||d!==b.version||h!==s.toneMapping)&&(u.material.needsUpdate=!0,f=b,d=b.version,h=s.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Yt(new kn(2,2),new ue({name:"BackgroundMaterial",uniforms:ds(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ie.getTransfer(b.colorSpace)!==fe,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||d!==b.version||h!==s.toneMapping)&&(l.material.needsUpdate=!0,f=b,d=b.version,h=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,M){x.getRGB(xr,mh(s)),n.buffers.color.setClear(xr.r,xr.g,xr.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(x,M=1){a.set(x),c=M,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,p(a,c)},render:v,addToRenderList:m}}function Np(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(y,D,G,B,Z){let I=!1,U=f(B,G,D);r!==U&&(r=U,l(r.object)),I=h(y,B,G,Z),I&&g(y,B,G,Z),Z!==null&&t.update(Z,s.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,b(y,D,G,B),Z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function c(){return s.createVertexArray()}function l(y){return s.bindVertexArray(y)}function u(y){return s.deleteVertexArray(y)}function f(y,D,G){let B=G.wireframe===!0,Z=n[y.id];Z===void 0&&(Z={},n[y.id]=Z);let I=Z[D.id];I===void 0&&(I={},Z[D.id]=I);let U=I[B];return U===void 0&&(U=d(c()),I[B]=U),U}function d(y){let D=[],G=[],B=[];for(let Z=0;Z<e;Z++)D[Z]=0,G[Z]=0,B[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:G,attributeDivisors:B,object:y,attributes:{},index:null}}function h(y,D,G,B){let Z=r.attributes,I=D.attributes,U=0,z=G.getAttributes();for(let N in z)if(z[N].location>=0){let Q=Z[N],lt=I[N];if(lt===void 0&&(N==="instanceMatrix"&&y.instanceMatrix&&(lt=y.instanceMatrix),N==="instanceColor"&&y.instanceColor&&(lt=y.instanceColor)),Q===void 0||Q.attribute!==lt||lt&&Q.data!==lt.data)return!0;U++}return r.attributesNum!==U||r.index!==B}function g(y,D,G,B){let Z={},I=D.attributes,U=0,z=G.getAttributes();for(let N in z)if(z[N].location>=0){let Q=I[N];Q===void 0&&(N==="instanceMatrix"&&y.instanceMatrix&&(Q=y.instanceMatrix),N==="instanceColor"&&y.instanceColor&&(Q=y.instanceColor));let lt={};lt.attribute=Q,Q&&Q.data&&(lt.data=Q.data),Z[N]=lt,U++}r.attributes=Z,r.attributesNum=U,r.index=B}function v(){let y=r.newAttributes;for(let D=0,G=y.length;D<G;D++)y[D]=0}function m(y){p(y,0)}function p(y,D){let G=r.newAttributes,B=r.enabledAttributes,Z=r.attributeDivisors;G[y]=1,B[y]===0&&(s.enableVertexAttribArray(y),B[y]=1),Z[y]!==D&&(s.vertexAttribDivisor(y,D),Z[y]=D)}function x(){let y=r.newAttributes,D=r.enabledAttributes;for(let G=0,B=D.length;G<B;G++)D[G]!==y[G]&&(s.disableVertexAttribArray(G),D[G]=0)}function M(y,D,G,B,Z,I,U){U===!0?s.vertexAttribIPointer(y,D,G,Z,I):s.vertexAttribPointer(y,D,G,B,Z,I)}function b(y,D,G,B){v();let Z=B.attributes,I=G.getAttributes(),U=D.defaultAttributeValues;for(let z in I){let N=I[z];if(N.location>=0){let $=Z[z];if($===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&($=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&($=y.instanceColor)),$!==void 0){let Q=$.normalized,lt=$.itemSize,bt=t.get($);if(bt===void 0)continue;let at=bt.buffer,W=bt.type,et=bt.bytesPerElement,rt=W===s.INT||W===s.UNSIGNED_INT||$.gpuType===dc;if($.isInterleavedBufferAttribute){let it=$.data,Mt=it.stride,Lt=$.offset;if(it.isInstancedInterleavedBuffer){for(let qt=0;qt<N.locationSize;qt++)p(N.location+qt,it.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let qt=0;qt<N.locationSize;qt++)m(N.location+qt);s.bindBuffer(s.ARRAY_BUFFER,at);for(let qt=0;qt<N.locationSize;qt++)M(N.location+qt,lt/N.locationSize,W,Q,Mt*et,(Lt+lt/N.locationSize*qt)*et,rt)}else{if($.isInstancedBufferAttribute){for(let it=0;it<N.locationSize;it++)p(N.location+it,$.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let it=0;it<N.locationSize;it++)m(N.location+it);s.bindBuffer(s.ARRAY_BUFFER,at);for(let it=0;it<N.locationSize;it++)M(N.location+it,lt/N.locationSize,W,Q,lt*et,lt/N.locationSize*it*et,rt)}}else if(U!==void 0){let Q=U[z];if(Q!==void 0)switch(Q.length){case 2:s.vertexAttrib2fv(N.location,Q);break;case 3:s.vertexAttrib3fv(N.location,Q);break;case 4:s.vertexAttrib4fv(N.location,Q);break;default:s.vertexAttrib1fv(N.location,Q)}}}}x()}function C(){T();for(let y in n){let D=n[y];for(let G in D){let B=D[G];for(let Z in B)u(B[Z].object),delete B[Z];delete D[G]}delete n[y]}}function w(y){if(n[y.id]===void 0)return;let D=n[y.id];for(let G in D){let B=D[G];for(let Z in B)u(B[Z].object),delete B[Z];delete D[G]}delete n[y.id]}function R(y){for(let D in n){let G=n[D];if(G[y.id]===void 0)continue;let B=G[y.id];for(let Z in B)u(B[Z].object),delete B[Z];delete G[y.id]}}function T(){S(),o=!0,r!==i&&(r=i,l(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:T,resetDefaultState:S,dispose:C,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function Fp(s,t,e){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,f){f!==0&&(s.drawArraysInstanced(n,l,u,f),e.update(u,n,f))}function a(l,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let h=0;for(let g=0;g<f;g++)h+=u[g];e.update(h,n,1)}function c(l,u,f,d){if(f===0)return;let h=t.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<l.length;g++)o(l[g],u[g],d[g]);else{h.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,f);let g=0;for(let v=0;v<f;v++)g+=u[v]*d[v];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function zp(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(R){return!(R!==He&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let T=R===dn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==_n&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Tn&&!T)}function c(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),h=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:h,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:b,vertexTextures:C,maxSamples:w}}function Bp(s){let t=this,e=null,n=0,i=!1,r=!1,o=new Qn,a=new Wt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let h=f.length!==0||d||n!==0||i;return i=d,n=f.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,h){let g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,p=s.get(f);if(!i||g===null||g.length===0||r&&!m)r?u(null):l();else{let x=r?0:n,M=x*4,b=p.clippingState||null;c.value=b,b=u(g,d,M,h);for(let C=0;C!==M;++C)b[C]=e[C];p.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,d,h,g){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let p=h+v*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,b=h;M!==v;++M,b+=4)o.copy(f[M]).applyMatrix4(x,a),o.normal.toArray(m,b),m[b+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Op(s){let t=new WeakMap;function e(o,a){return a===ca?o.mapping=ls:a===la&&(o.mapping=hs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ca||a===la)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ha(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Hn=class extends Or{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},is=4,yl=[.125,.215,.35,.446,.526,.582],Ui=20,qo=new Hn,_l=new $t,Xo=null,Yo=0,Zo=0,$o=!1,Di=(1+Math.sqrt(5))/2,es=1/Di,Ml=[new F(-Di,es,0),new F(Di,es,0),new F(-es,0,Di),new F(es,0,Di),new F(0,Di,-es),new F(0,Di,es),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],ps=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Xo=this._renderer.getRenderTarget(),Yo=this._renderer.getActiveCubeFace(),Zo=this._renderer.getActiveMipmapLevel(),$o=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Xo,Yo,Zo),this._renderer.xr.enabled=$o,t.scissorTest=!1,yr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ls||t.mapping===hs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Xo=this._renderer.getRenderTarget(),Yo=this._renderer.getActiveCubeFace(),Zo=this._renderer.getActiveMipmapLevel(),$o=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:xe,minFilter:xe,generateMipmaps:!1,type:dn,format:He,colorSpace:bi,depthBuffer:!1},i=bl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bl(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=kp(r)),this._blurMaterial=Hp(r,t,e)}return i}_compileMaterial(t){let e=new Yt(this._lodPlanes[0],t);this._renderer.compile(e,qo)}_sceneToCubeUV(t,e,n,i){let a=new Je(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(_l),u.toneMapping=Bn,u.autoClear=!1;let h=new Fr({name:"PMREM.Background",side:Ge,depthWrite:!1,depthTest:!1}),g=new Yt(new ri,h),v=!1,m=t.background;m?m.isColor&&(h.color.copy(m),t.background=null,v=!0):(h.color.copy(_l),v=!0);for(let p=0;p<6;p++){let x=p%3;x===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):x===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let M=this._cubeSize;yr(i,x*M,p>2?M:0,M,M),u.setRenderTarget(i),v&&u.render(g,a),u.render(t,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===ls||t.mapping===hs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=wl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sl());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Yt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;yr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,qo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ml[(i-r-1)%Ml.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Yt(this._lodPlanes[i],l),d=l.uniforms,h=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*Ui-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):Ui;m>Ui&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ui}`);let p=[],x=0;for(let R=0;R<Ui;++R){let T=R/v,S=Math.exp(-T*T/2);p.push(S),R===0?x+=S:R<m&&(x+=2*S)}for(let R=0;R<p.length;R++)p[R]=p[R]/x;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;let b=this._sizeLods[i],C=3*b*(i>M-is?i-M+is:0),w=4*(this._cubeSize-b);yr(e,C,w,3*b,2*b),c.setRenderTarget(e),c.render(f,qo)}};function kp(s){let t=[],e=[],n=[],i=s,r=s-is+1+yl.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>s-is?c=yl[o-s+is-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,f=1+l,d=[u,u,f,u,f,f,u,u,f,f,u,f],h=6,g=6,v=3,m=2,p=1,x=new Float32Array(v*g*h),M=new Float32Array(m*g*h),b=new Float32Array(p*g*h);for(let w=0;w<h;w++){let R=w%3*2/3-1,T=w>2?0:-1,S=[R,T,0,R+2/3,T,0,R+2/3,T+1,0,R,T,0,R+2/3,T+1,0,R,T+1,0];x.set(S,v*g*w),M.set(d,m*g*w);let y=[w,w,w,w,w,w];b.set(y,p*g*w)}let C=new Ce;C.setAttribute("position",new Zt(x,v)),C.setAttribute("uv",new Zt(M,m)),C.setAttribute("faceIndex",new Zt(b,p)),t.push(C),i>is&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function bl(s,t,e){let n=new je(s,t,e);return n.texture.mapping=Kr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function yr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Hp(s,t,e){let n=new Float32Array(Ui),i=new F(0,1,0);return new ue({name:"SphericalGaussianBlur",defines:{n:Ui,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:_c(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function Sl(){return new ue({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_c(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function wl(){return new ue({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_c(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function _c(){return`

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
	`}function Vp(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===ca||c===la,u=c===ls||c===hs;if(l||u){let f=t.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new ps(s)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let h=a.image;return l&&h&&h.height>0||u&&h&&i(h)?(e===null&&(e=new ps(s)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function i(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Gp(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Ns("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Wp(s,t,e,n){let i={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let v=d.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}d.removeEventListener("dispose",o),delete i[d.id];let h=r.get(d);h&&(t.remove(h),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function c(f){let d=f.attributes;for(let g in d)t.update(d[g],s.ARRAY_BUFFER);let h=f.morphAttributes;for(let g in h){let v=h[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],s.ARRAY_BUFFER)}}function l(f){let d=[],h=f.index,g=f.attributes.position,v=0;if(h!==null){let x=h.array;v=h.version;for(let M=0,b=x.length;M<b;M+=3){let C=x[M+0],w=x[M+1],R=x[M+2];d.push(C,w,w,R,R,C)}}else if(g!==void 0){let x=g.array;v=g.version;for(let M=0,b=x.length/3-1;M<b;M+=3){let C=M+0,w=M+1,R=M+2;d.push(C,w,w,R,R,C)}}else return;let m=new(fh(d)?Br:zr)(d,1);m.version=v;let p=r.get(f);p&&t.remove(p),r.set(f,m)}function u(f){let d=r.get(f);if(d){let h=f.index;h!==null&&d.version<h.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function qp(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,h){s.drawElements(n,h,r,d*o),e.update(h,n,1)}function l(d,h,g){g!==0&&(s.drawElementsInstanced(n,h,r,d*o,g),e.update(h,n,g))}function u(d,h,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=h[p];e.update(m,n,1)}function f(d,h,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,h[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,h,0,r,d,0,v,0,g);let p=0;for(let x=0;x<g;x++)p+=h[x]*v[x];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Xp(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Yp(s,t,e){let n=new WeakMap,i=new ce;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==f){let S=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let h=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],M=0;h===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let b=a.attributes.position.count*M,C=1;b>t.maxTextureSize&&(C=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let w=new Float32Array(b*C*4*f),R=new Lr(w,b,C,f);R.type=Tn,R.needsUpdate=!0;let T=M*4;for(let y=0;y<f;y++){let D=m[y],G=p[y],B=x[y],Z=b*C*4*y;for(let I=0;I<D.count;I++){let U=I*T;h===!0&&(i.fromBufferAttribute(D,I),w[Z+U+0]=i.x,w[Z+U+1]=i.y,w[Z+U+2]=i.z,w[Z+U+3]=0),g===!0&&(i.fromBufferAttribute(G,I),w[Z+U+4]=i.x,w[Z+U+5]=i.y,w[Z+U+6]=i.z,w[Z+U+7]=0),v===!0&&(i.fromBufferAttribute(B,I),w[Z+U+8]=i.x,w[Z+U+9]=i.y,w[Z+U+10]=i.z,w[Z+U+11]=B.itemSize===4?i.w:1)}}d={count:f,texture:R,size:new Ft(b,C)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let h=0;for(let v=0;v<l.length;v++)h+=l[v];let g=a.morphTargetsRelative?1:1-h;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Zp(s,t,e,n){let i=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,f=t.get(c,u);if(i.get(f)!==l&&(t.update(f),i.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return f}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var ms=class extends We{constructor(t,e,n,i,r,o,a,c,l,u=rs){if(u!==rs&&u!==fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===rs&&(n=ii),n===void 0&&u===fs&&(n=us),super(null,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Qe,this.minFilter=c!==void 0?c:Qe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},vh=new We,El=new ms(1,1),xh=new Lr,yh=new Hs,_h=new kr,Tl=[],Al=[],Rl=new Float32Array(16),Cl=new Float32Array(9),Pl=new Float32Array(4);function _s(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Tl[i];if(r===void 0&&(r=new Float32Array(i),Tl[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function De(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Le(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Qr(s,t){let e=Al[t];e===void 0&&(e=new Int32Array(t),Al[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function $p(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Kp(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2fv(this.addr,t),Le(e,t)}}function Jp(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;s.uniform3fv(this.addr,t),Le(e,t)}}function Qp(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4fv(this.addr,t),Le(e,t)}}function jp(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(De(e,n))return;Pl.set(n),s.uniformMatrix2fv(this.addr,!1,Pl),Le(e,n)}}function tm(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(De(e,n))return;Cl.set(n),s.uniformMatrix3fv(this.addr,!1,Cl),Le(e,n)}}function em(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(De(e,n))return;Rl.set(n),s.uniformMatrix4fv(this.addr,!1,Rl),Le(e,n)}}function nm(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function im(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2iv(this.addr,t),Le(e,t)}}function sm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;s.uniform3iv(this.addr,t),Le(e,t)}}function rm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4iv(this.addr,t),Le(e,t)}}function om(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function am(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2uiv(this.addr,t),Le(e,t)}}function cm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;s.uniform3uiv(this.addr,t),Le(e,t)}}function lm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4uiv(this.addr,t),Le(e,t)}}function hm(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(El.compareFunction=uh,r=El):r=vh,e.setTexture2D(t||r,i)}function um(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||yh,i)}function fm(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||_h,i)}function dm(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||xh,i)}function pm(s){switch(s){case 5126:return $p;case 35664:return Kp;case 35665:return Jp;case 35666:return Qp;case 35674:return jp;case 35675:return tm;case 35676:return em;case 5124:case 35670:return nm;case 35667:case 35671:return im;case 35668:case 35672:return sm;case 35669:case 35673:return rm;case 5125:return om;case 36294:return am;case 36295:return cm;case 36296:return lm;case 35678:case 36198:case 36298:case 36306:case 35682:return hm;case 35679:case 36299:case 36307:return um;case 35680:case 36300:case 36308:case 36293:return fm;case 36289:case 36303:case 36311:case 36292:return dm}}function mm(s,t){s.uniform1fv(this.addr,t)}function gm(s,t){let e=_s(t,this.size,2);s.uniform2fv(this.addr,e)}function vm(s,t){let e=_s(t,this.size,3);s.uniform3fv(this.addr,e)}function xm(s,t){let e=_s(t,this.size,4);s.uniform4fv(this.addr,e)}function ym(s,t){let e=_s(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function _m(s,t){let e=_s(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Mm(s,t){let e=_s(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function bm(s,t){s.uniform1iv(this.addr,t)}function Sm(s,t){s.uniform2iv(this.addr,t)}function wm(s,t){s.uniform3iv(this.addr,t)}function Em(s,t){s.uniform4iv(this.addr,t)}function Tm(s,t){s.uniform1uiv(this.addr,t)}function Am(s,t){s.uniform2uiv(this.addr,t)}function Rm(s,t){s.uniform3uiv(this.addr,t)}function Cm(s,t){s.uniform4uiv(this.addr,t)}function Pm(s,t,e){let n=this.cache,i=t.length,r=Qr(e,i);De(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||vh,r[o])}function Im(s,t,e){let n=this.cache,i=t.length,r=Qr(e,i);De(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||yh,r[o])}function Dm(s,t,e){let n=this.cache,i=t.length,r=Qr(e,i);De(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||_h,r[o])}function Lm(s,t,e){let n=this.cache,i=t.length,r=Qr(e,i);De(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||xh,r[o])}function Um(s){switch(s){case 5126:return mm;case 35664:return gm;case 35665:return vm;case 35666:return xm;case 35674:return ym;case 35675:return _m;case 35676:return Mm;case 5124:case 35670:return bm;case 35667:case 35671:return Sm;case 35668:case 35672:return wm;case 35669:case 35673:return Em;case 5125:return Tm;case 36294:return Am;case 36295:return Rm;case 36296:return Cm;case 35678:case 36198:case 36298:case 36306:case 35682:return Pm;case 35679:case 36299:case 36307:return Im;case 35680:case 36300:case 36308:case 36293:return Dm;case 36289:case 36303:case 36311:case 36292:return Lm}}var Va=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=pm(e.type)}},Ga=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Um(e.type)}},Wa=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Ko=/(\w+)(\])?(\[|\.)?/g;function Il(s,t){s.seq.push(t),s.map[t.id]=t}function Nm(s,t,e){let n=s.name,i=n.length;for(Ko.lastIndex=0;;){let r=Ko.exec(n),o=Ko.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Il(e,l===void 0?new Va(a,s,t):new Ga(a,s,t));break}else{let f=e.map[a];f===void 0&&(f=new Wa(a),Il(e,f)),e=f}}}var as=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);Nm(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Dl(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Fm=37297,zm=0;function Bm(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Ll=new Wt;function Om(s){ie._getMatrix(Ll,ie.workingColorSpace,s);let t=`mat3( ${Ll.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(s)){case Jr:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Ul(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Bm(s.getShaderSource(t),o)}else return i}function km(s,t){let e=Om(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Hm(s,t){let e;switch(t){case cu:e="Linear";break;case lu:e="Reinhard";break;case hu:e="Cineon";break;case uu:e="ACESFilmic";break;case du:e="AgX";break;case pu:e="Neutral";break;case fu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _r=new F;function Vm(){ie.getLuminanceCoefficients(_r);let s=_r.x.toFixed(4),t=_r.y.toFixed(4),e=_r.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fs).join(`
`)}function Wm(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function qm(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Fs(s){return s!==""}function Nl(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Fl(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Xm=/^[ \t]*#include +<([\w\d./]+)>/gm;function qa(s){return s.replace(Xm,Zm)}var Ym=new Map;function Zm(s,t){let e=Ht[t];if(e===void 0){let n=Ym.get(t);if(n!==void 0)e=Ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return qa(e)}var $m=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zl(s){return s.replace($m,Km)}function Km(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Bl(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Jm(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===jl?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===uc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Jn&&(t="SHADOWMAP_TYPE_VSM"),t}function Qm(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ls:case hs:t="ENVMAP_TYPE_CUBE";break;case Kr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function jm(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===hs&&(t="ENVMAP_MODE_REFRACTION"),t}function t0(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case th:t="ENVMAP_BLENDING_MULTIPLY";break;case ou:t="ENVMAP_BLENDING_MIX";break;case au:t="ENVMAP_BLENDING_ADD";break}return t}function e0(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function n0(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Jm(e),l=Qm(e),u=jm(e),f=t0(e),d=e0(e),h=Gm(e),g=Wm(r),v=i.createProgram(),m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Fs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Fs).join(`
`),p.length>0&&(p+=`
`)):(m=[Bl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fs).join(`
`),p=[Bl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bn?"#define TONE_MAPPING":"",e.toneMapping!==Bn?Ht.tonemapping_pars_fragment:"",e.toneMapping!==Bn?Hm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,km("linearToOutputTexel",e.outputColorSpace),Vm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fs).join(`
`)),o=qa(o),o=Nl(o,e),o=Fl(o,e),a=qa(a),a=Nl(a,e),a=Fl(a,e),o=zl(o),a=zl(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=x+m+o,b=x+p+a,C=Dl(i,i.VERTEX_SHADER,M),w=Dl(i,i.FRAGMENT_SHADER,b);i.attachShader(v,C),i.attachShader(v,w),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function R(D){if(s.debug.checkShaderErrors){let G=i.getProgramInfoLog(v).trim(),B=i.getShaderInfoLog(C).trim(),Z=i.getShaderInfoLog(w).trim(),I=!0,U=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(I=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,C,w);else{let z=Ul(i,C,"vertex"),N=Ul(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+G+`
`+z+`
`+N)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(B===""||Z==="")&&(U=!1);U&&(D.diagnostics={runnable:I,programLog:G,vertexShader:{log:B,prefix:m},fragmentShader:{log:Z,prefix:p}})}i.deleteShader(C),i.deleteShader(w),T=new as(i,v),S=qm(i,v)}let T;this.getUniforms=function(){return T===void 0&&R(this),T};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(v,Fm)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=zm++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=w,this}var i0=0,Xa=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ya(t),e.set(t,n)),n}},Ya=class{constructor(t){this.id=i0++,this.code=t,this.usedTimes=0}};function s0(s,t,e,n,i,r,o){let a=new Nr,c=new Xa,l=new Set,u=[],f=i.logarithmicDepthBuffer,d=i.vertexTextures,h=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,y,D,G,B){let Z=G.fog,I=B.geometry,U=S.isMeshStandardMaterial?G.environment:null,z=(S.isMeshStandardMaterial?e:t).get(S.envMap||U),N=z&&z.mapping===Kr?z.image.height:null,$=g[S.type];S.precision!==null&&(h=i.getMaxPrecision(S.precision),h!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",h,"instead."));let Q=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,lt=Q!==void 0?Q.length:0,bt=0;I.morphAttributes.position!==void 0&&(bt=1),I.morphAttributes.normal!==void 0&&(bt=2),I.morphAttributes.color!==void 0&&(bt=3);let at,W,et,rt;if($){let he=Fn[$];at=he.vertexShader,W=he.fragmentShader}else at=S.vertexShader,W=S.fragmentShader,c.update(S),et=c.getVertexShaderID(S),rt=c.getFragmentShaderID(S);let it=s.getRenderTarget(),Mt=s.state.buffers.depth.getReversed(),Lt=B.isInstancedMesh===!0,qt=B.isBatchedMesh===!0,Me=!!S.map,ee=!!S.matcap,we=!!z,V=!!S.aoMap,mn=!!S.lightMap,Kt=!!S.bumpMap,Jt=!!S.normalMap,Ut=!!S.displacementMap,me=!!S.emissiveMap,Dt=!!S.metalnessMap,P=!!S.roughnessMap,E=S.anisotropy>0,q=S.clearcoat>0,j=S.dispersion>0,nt=S.iridescence>0,J=S.sheen>0,At=S.transmission>0,dt=E&&!!S.anisotropyMap,xt=q&&!!S.clearcoatMap,ne=q&&!!S.clearcoatNormalMap,st=q&&!!S.clearcoatRoughnessMap,yt=nt&&!!S.iridescenceMap,Nt=nt&&!!S.iridescenceThicknessMap,Ot=J&&!!S.sheenColorMap,_t=J&&!!S.sheenRoughnessMap,Qt=!!S.specularMap,Xt=!!S.specularColorMap,de=!!S.specularIntensityMap,O=At&&!!S.transmissionMap,ft=At&&!!S.thicknessMap,K=!!S.gradientMap,tt=!!S.alphaMap,vt=S.alphaTest>0,pt=!!S.alphaHash,Vt=!!S.extensions,Se=Bn;S.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Se=s.toneMapping);let Be={shaderID:$,shaderType:S.type,shaderName:S.name,vertexShader:at,fragmentShader:W,defines:S.defines,customVertexShaderID:et,customFragmentShaderID:rt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:h,batching:qt,batchingColor:qt&&B._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&B.instanceColor!==null,instancingMorph:Lt&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:it===null?s.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:bi,alphaToCoverage:!!S.alphaToCoverage,map:Me,matcap:ee,envMap:we,envMapMode:we&&z.mapping,envMapCubeUVHeight:N,aoMap:V,lightMap:mn,bumpMap:Kt,normalMap:Jt,displacementMap:d&&Ut,emissiveMap:me,normalMapObjectSpace:Jt&&S.normalMapType===xu,normalMapTangentSpace:Jt&&S.normalMapType===hh,metalnessMap:Dt,roughnessMap:P,anisotropy:E,anisotropyMap:dt,clearcoat:q,clearcoatMap:xt,clearcoatNormalMap:ne,clearcoatRoughnessMap:st,dispersion:j,iridescence:nt,iridescenceMap:yt,iridescenceThicknessMap:Nt,sheen:J,sheenColorMap:Ot,sheenRoughnessMap:_t,specularMap:Qt,specularColorMap:Xt,specularIntensityMap:de,transmission:At,transmissionMap:O,thicknessMap:ft,gradientMap:K,opaque:S.transparent===!1&&S.blending===ss&&S.alphaToCoverage===!1,alphaMap:tt,alphaTest:vt,alphaHash:pt,combine:S.combine,mapUv:Me&&v(S.map.channel),aoMapUv:V&&v(S.aoMap.channel),lightMapUv:mn&&v(S.lightMap.channel),bumpMapUv:Kt&&v(S.bumpMap.channel),normalMapUv:Jt&&v(S.normalMap.channel),displacementMapUv:Ut&&v(S.displacementMap.channel),emissiveMapUv:me&&v(S.emissiveMap.channel),metalnessMapUv:Dt&&v(S.metalnessMap.channel),roughnessMapUv:P&&v(S.roughnessMap.channel),anisotropyMapUv:dt&&v(S.anisotropyMap.channel),clearcoatMapUv:xt&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:ne&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:_t&&v(S.sheenRoughnessMap.channel),specularMapUv:Qt&&v(S.specularMap.channel),specularColorMapUv:Xt&&v(S.specularColorMap.channel),specularIntensityMapUv:de&&v(S.specularIntensityMap.channel),transmissionMapUv:O&&v(S.transmissionMap.channel),thicknessMapUv:ft&&v(S.thicknessMap.channel),alphaMapUv:tt&&v(S.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Jt||E),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!I.attributes.uv&&(Me||tt),fog:!!Z,useFog:S.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Mt,skinning:B.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:bt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:Se,decodeVideoTexture:Me&&S.map.isVideoTexture===!0&&ie.getTransfer(S.map.colorSpace)===fe,decodeVideoTextureEmissive:me&&S.emissiveMap.isVideoTexture===!0&&ie.getTransfer(S.emissiveMap.colorSpace)===fe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===_e,flipSided:S.side===Ge,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Vt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&S.extensions.multiDraw===!0||qt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Be.vertexUv1s=l.has(1),Be.vertexUv2s=l.has(2),Be.vertexUv3s=l.has(3),l.clear(),Be}function p(S){let y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(let D in S.defines)y.push(D),y.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(x(y,S),M(y,S),y.push(s.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function x(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function M(S,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),S.push(a.mask)}function b(S){let y=g[S.type],D;if(y){let G=Fn[y];D=Yu.clone(G.uniforms)}else D=S.uniforms;return D}function C(S,y){let D;for(let G=0,B=u.length;G<B;G++){let Z=u[G];if(Z.cacheKey===y){D=Z,++D.usedTimes;break}}return D===void 0&&(D=new n0(s,y,S,r),u.push(D)),D}function w(S){if(--S.usedTimes===0){let y=u.indexOf(S);u[y]=u[u.length-1],u.pop(),S.destroy()}}function R(S){c.remove(S)}function T(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:C,releaseProgram:w,releaseShaderCache:R,programs:u,dispose:T}}function r0(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function o0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Ol(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function kl(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(f,d,h,g,v,m){let p=s[t];return p===void 0?(p={id:f.id,object:f,geometry:d,material:h,groupOrder:g,renderOrder:f.renderOrder,z:v,group:m},s[t]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=h,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=v,p.group=m),t++,p}function a(f,d,h,g,v,m){let p=o(f,d,h,g,v,m);h.transmission>0?n.push(p):h.transparent===!0?i.push(p):e.push(p)}function c(f,d,h,g,v,m){let p=o(f,d,h,g,v,m);h.transmission>0?n.unshift(p):h.transparent===!0?i.unshift(p):e.unshift(p)}function l(f,d){e.length>1&&e.sort(f||o0),n.length>1&&n.sort(d||Ol),i.length>1&&i.sort(d||Ol)}function u(){for(let f=t,d=s.length;f<d;f++){let h=s[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:u,sort:l}}function a0(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new kl,s.set(n,[o])):i>=r.length?(o=new kl,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function c0(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new $t};break;case"SpotLight":e={position:new F,direction:new F,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new F,halfWidth:new F,halfHeight:new F};break}return s[t.id]=e,e}}}function l0(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var h0=0;function u0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function f0(s){let t=new c0,e=l0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);let i=new F,r=new zt,o=new zt;function a(l){let u=0,f=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let h=0,g=0,v=0,m=0,p=0,x=0,M=0,b=0,C=0,w=0,R=0;l.sort(u0);for(let S=0,y=l.length;S<y;S++){let D=l[S],G=D.color,B=D.intensity,Z=D.distance,I=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=G.r*B,f+=G.g*B,d+=G.b*B;else if(D.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(D.sh.coefficients[U],B);R++}else if(D.isDirectionalLight){let U=t.get(D);if(U.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let z=D.shadow,N=e.get(D);N.shadowIntensity=z.intensity,N.shadowBias=z.bias,N.shadowNormalBias=z.normalBias,N.shadowRadius=z.radius,N.shadowMapSize=z.mapSize,n.directionalShadow[h]=N,n.directionalShadowMap[h]=I,n.directionalShadowMatrix[h]=D.shadow.matrix,x++}n.directional[h]=U,h++}else if(D.isSpotLight){let U=t.get(D);U.position.setFromMatrixPosition(D.matrixWorld),U.color.copy(G).multiplyScalar(B),U.distance=Z,U.coneCos=Math.cos(D.angle),U.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),U.decay=D.decay,n.spot[v]=U;let z=D.shadow;if(D.map&&(n.spotLightMap[C]=D.map,C++,z.updateMatrices(D),D.castShadow&&w++),n.spotLightMatrix[v]=z.matrix,D.castShadow){let N=e.get(D);N.shadowIntensity=z.intensity,N.shadowBias=z.bias,N.shadowNormalBias=z.normalBias,N.shadowRadius=z.radius,N.shadowMapSize=z.mapSize,n.spotShadow[v]=N,n.spotShadowMap[v]=I,b++}v++}else if(D.isRectAreaLight){let U=t.get(D);U.color.copy(G).multiplyScalar(B),U.halfWidth.set(D.width*.5,0,0),U.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=U,m++}else if(D.isPointLight){let U=t.get(D);if(U.color.copy(D.color).multiplyScalar(D.intensity),U.distance=D.distance,U.decay=D.decay,D.castShadow){let z=D.shadow,N=e.get(D);N.shadowIntensity=z.intensity,N.shadowBias=z.bias,N.shadowNormalBias=z.normalBias,N.shadowRadius=z.radius,N.shadowMapSize=z.mapSize,N.shadowCameraNear=z.camera.near,N.shadowCameraFar=z.camera.far,n.pointShadow[g]=N,n.pointShadowMap[g]=I,n.pointShadowMatrix[g]=D.shadow.matrix,M++}n.point[g]=U,g++}else if(D.isHemisphereLight){let U=t.get(D);U.skyColor.copy(D.color).multiplyScalar(B),U.groundColor.copy(D.groundColor).multiplyScalar(B),n.hemi[p]=U,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ht.LTC_FLOAT_1,n.rectAreaLTC2=ht.LTC_FLOAT_2):(n.rectAreaLTC1=ht.LTC_HALF_1,n.rectAreaLTC2=ht.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let T=n.hash;(T.directionalLength!==h||T.pointLength!==g||T.spotLength!==v||T.rectAreaLength!==m||T.hemiLength!==p||T.numDirectionalShadows!==x||T.numPointShadows!==M||T.numSpotShadows!==b||T.numSpotMaps!==C||T.numLightProbes!==R)&&(n.directional.length=h,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=b+C-w,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=R,T.directionalLength=h,T.pointLength=g,T.spotLength=v,T.rectAreaLength=m,T.hemiLength=p,T.numDirectionalShadows=x,T.numPointShadows=M,T.numSpotShadows=b,T.numSpotMaps=C,T.numLightProbes=R,n.version=h0++)}function c(l,u){let f=0,d=0,h=0,g=0,v=0,m=u.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){let M=l[p];if(M.isDirectionalLight){let b=n.directional[f];b.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),f++}else if(M.isSpotLight){let b=n.spot[h];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),h++}else if(M.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let b=n.hemi[v];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function Hl(s){let t=new f0(s),e=[],n=[];function i(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function d0(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new Hl(s),t.set(i,[a])):r>=o.length?(a=new Hl(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Vs=class extends Fi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=vu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Za=class extends Fi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},p0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,m0=`uniform sampler2D shadow_pass;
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
}`;function g0(s,t,e){let n=new zi,i=new Ft,r=new Ft,o=new ce,a=new Vs({depthPacking:yc}),c=new Za,l={},u=e.maxTextureSize,f={[xi]:Ge,[Ge]:xi,[_e]:_e},d=new ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:p0,fragmentShader:m0}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let g=new Ce;g.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Yt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jl;let p=this.type;this.render=function(w,R,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let S=s.getRenderTarget(),y=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),G=s.state;G.setBlending(zn),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let B=p!==Jn&&this.type===Jn,Z=p===Jn&&this.type!==Jn;for(let I=0,U=w.length;I<U;I++){let z=w[I],N=z.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;i.copy(N.mapSize);let $=N.getFrameExtents();if(i.multiply($),r.copy(N.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/$.x),i.x=r.x*$.x,N.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/$.y),i.y=r.y*$.y,N.mapSize.y=r.y)),N.map===null||B===!0||Z===!0){let lt=this.type!==Jn?{minFilter:Qe,magFilter:Qe}:{};N.map!==null&&N.map.dispose(),N.map=new je(i.x,i.y,lt),N.map.texture.name=z.name+".shadowMap",N.camera.updateProjectionMatrix()}s.setRenderTarget(N.map),s.clear();let Q=N.getViewportCount();for(let lt=0;lt<Q;lt++){let bt=N.getViewport(lt);o.set(r.x*bt.x,r.y*bt.y,r.x*bt.z,r.y*bt.w),G.viewport(o),N.updateMatrices(z,lt),n=N.getFrustum(),b(R,T,N.camera,z,this.type)}N.isPointLightShadow!==!0&&this.type===Jn&&x(N,T),N.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(S,y,D)};function x(w,R){let T=t.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,h.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new je(i.x,i.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(R,null,T,d,v,null),h.uniforms.shadow_pass.value=w.mapPass.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(R,null,T,h,v,null)}function M(w,R,T,S){let y=null,D=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)y=D;else if(y=T.isPointLight===!0?c:a,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let G=y.uuid,B=R.uuid,Z=l[G];Z===void 0&&(Z={},l[G]=Z);let I=Z[B];I===void 0&&(I=y.clone(),Z[B]=I,R.addEventListener("dispose",C)),y=I}if(y.visible=R.visible,y.wireframe=R.wireframe,S===Jn?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:f[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,T.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let G=s.properties.get(y);G.light=T}return y}function b(w,R,T,S,y){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===Jn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);let B=t.update(w),Z=w.material;if(Array.isArray(Z)){let I=B.groups;for(let U=0,z=I.length;U<z;U++){let N=I[U],$=Z[N.materialIndex];if($&&$.visible){let Q=M(w,$,S,y);w.onBeforeShadow(s,w,R,T,B,Q,N),s.renderBufferDirect(T,null,B,Q,w,N),w.onAfterShadow(s,w,R,T,B,Q,N)}}}else if(Z.visible){let I=M(w,Z,S,y);w.onBeforeShadow(s,w,R,T,B,I,null),s.renderBufferDirect(T,null,B,I,w,null),w.onAfterShadow(s,w,R,T,B,I,null)}}let G=w.children;for(let B=0,Z=G.length;B<Z;B++)b(G[B],R,T,S,y)}function C(w){w.target.removeEventListener("dispose",C);for(let T in l){let S=l[T],y=w.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}var v0={[ea]:na,[ia]:oa,[sa]:aa,[cs]:ra,[na]:ea,[oa]:ia,[aa]:sa,[ra]:cs};function x0(s,t){function e(){let O=!1,ft=new ce,K=null,tt=new ce(0,0,0,0);return{setMask:function(vt){K!==vt&&!O&&(s.colorMask(vt,vt,vt,vt),K=vt)},setLocked:function(vt){O=vt},setClear:function(vt,pt,Vt,Se,Be){Be===!0&&(vt*=Se,pt*=Se,Vt*=Se),ft.set(vt,pt,Vt,Se),tt.equals(ft)===!1&&(s.clearColor(vt,pt,Vt,Se),tt.copy(ft))},reset:function(){O=!1,K=null,tt.set(-1,0,0,0)}}}function n(){let O=!1,ft=!1,K=null,tt=null,vt=null;return{setReversed:function(pt){if(ft!==pt){let Vt=t.get("EXT_clip_control");ft?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT);let Se=vt;vt=null,this.setClear(Se)}ft=pt},getReversed:function(){return ft},setTest:function(pt){pt?it(s.DEPTH_TEST):Mt(s.DEPTH_TEST)},setMask:function(pt){K!==pt&&!O&&(s.depthMask(pt),K=pt)},setFunc:function(pt){if(ft&&(pt=v0[pt]),tt!==pt){switch(pt){case ea:s.depthFunc(s.NEVER);break;case na:s.depthFunc(s.ALWAYS);break;case ia:s.depthFunc(s.LESS);break;case cs:s.depthFunc(s.LEQUAL);break;case sa:s.depthFunc(s.EQUAL);break;case ra:s.depthFunc(s.GEQUAL);break;case oa:s.depthFunc(s.GREATER);break;case aa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}tt=pt}},setLocked:function(pt){O=pt},setClear:function(pt){vt!==pt&&(ft&&(pt=1-pt),s.clearDepth(pt),vt=pt)},reset:function(){O=!1,K=null,tt=null,vt=null,ft=!1}}}function i(){let O=!1,ft=null,K=null,tt=null,vt=null,pt=null,Vt=null,Se=null,Be=null;return{setTest:function(he){O||(he?it(s.STENCIL_TEST):Mt(s.STENCIL_TEST))},setMask:function(he){ft!==he&&!O&&(s.stencilMask(he),ft=he)},setFunc:function(he,Mn,Wn){(K!==he||tt!==Mn||vt!==Wn)&&(s.stencilFunc(he,Mn,Wn),K=he,tt=Mn,vt=Wn)},setOp:function(he,Mn,Wn){(pt!==he||Vt!==Mn||Se!==Wn)&&(s.stencilOp(he,Mn,Wn),pt=he,Vt=Mn,Se=Wn)},setLocked:function(he){O=he},setClear:function(he){Be!==he&&(s.clearStencil(he),Be=he)},reset:function(){O=!1,ft=null,K=null,tt=null,vt=null,pt=null,Vt=null,Se=null,Be=null}}}let r=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap,u={},f={},d=new WeakMap,h=[],g=null,v=!1,m=null,p=null,x=null,M=null,b=null,C=null,w=null,R=new $t(0,0,0),T=0,S=!1,y=null,D=null,G=null,B=null,Z=null,I=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,z=0,N=s.getParameter(s.VERSION);N.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(N)[1]),U=z>=1):N.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),U=z>=2);let $=null,Q={},lt=s.getParameter(s.SCISSOR_BOX),bt=s.getParameter(s.VIEWPORT),at=new ce().fromArray(lt),W=new ce().fromArray(bt);function et(O,ft,K,tt){let vt=new Uint8Array(4),pt=s.createTexture();s.bindTexture(O,pt),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Vt=0;Vt<K;Vt++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(ft,0,s.RGBA,1,1,tt,0,s.RGBA,s.UNSIGNED_BYTE,vt):s.texImage2D(ft+Vt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,vt);return pt}let rt={};rt[s.TEXTURE_2D]=et(s.TEXTURE_2D,s.TEXTURE_2D,1),rt[s.TEXTURE_CUBE_MAP]=et(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),rt[s.TEXTURE_2D_ARRAY]=et(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),rt[s.TEXTURE_3D]=et(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),it(s.DEPTH_TEST),o.setFunc(cs),Kt(!1),Jt(Gc),it(s.CULL_FACE),V(zn);function it(O){u[O]!==!0&&(s.enable(O),u[O]=!0)}function Mt(O){u[O]!==!1&&(s.disable(O),u[O]=!1)}function Lt(O,ft){return f[O]!==ft?(s.bindFramebuffer(O,ft),f[O]=ft,O===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=ft),O===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=ft),!0):!1}function qt(O,ft){let K=h,tt=!1;if(O){K=d.get(ft),K===void 0&&(K=[],d.set(ft,K));let vt=O.textures;if(K.length!==vt.length||K[0]!==s.COLOR_ATTACHMENT0){for(let pt=0,Vt=vt.length;pt<Vt;pt++)K[pt]=s.COLOR_ATTACHMENT0+pt;K.length=vt.length,tt=!0}}else K[0]!==s.BACK&&(K[0]=s.BACK,tt=!0);tt&&s.drawBuffers(K)}function Me(O){return g!==O?(s.useProgram(O),g=O,!0):!1}let ee={[jn]:s.FUNC_ADD,[qh]:s.FUNC_SUBTRACT,[Xh]:s.FUNC_REVERSE_SUBTRACT};ee[Yh]=s.MIN,ee[fc]=s.MAX;let we={[Zh]:s.ZERO,[vs]:s.ONE,[$h]:s.SRC_COLOR,[ta]:s.SRC_ALPHA,[eu]:s.SRC_ALPHA_SATURATE,[jh]:s.DST_COLOR,[Jh]:s.DST_ALPHA,[Kh]:s.ONE_MINUS_SRC_COLOR,[Bs]:s.ONE_MINUS_SRC_ALPHA,[tu]:s.ONE_MINUS_DST_COLOR,[Qh]:s.ONE_MINUS_DST_ALPHA,[nu]:s.CONSTANT_COLOR,[iu]:s.ONE_MINUS_CONSTANT_COLOR,[su]:s.CONSTANT_ALPHA,[ru]:s.ONE_MINUS_CONSTANT_ALPHA};function V(O,ft,K,tt,vt,pt,Vt,Se,Be,he){if(O===zn){v===!0&&(Mt(s.BLEND),v=!1);return}if(v===!1&&(it(s.BLEND),v=!0),O!==Gs){if(O!==m||he!==S){if((p!==jn||b!==jn)&&(s.blendEquation(s.FUNC_ADD),p=jn,b=jn),he)switch(O){case ss:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case xn:s.blendFunc(s.ONE,s.ONE);break;case Wc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case qc:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case ss:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case xn:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Wc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case qc:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}x=null,M=null,C=null,w=null,R.set(0,0,0),T=0,m=O,S=he}return}vt=vt||ft,pt=pt||K,Vt=Vt||tt,(ft!==p||vt!==b)&&(s.blendEquationSeparate(ee[ft],ee[vt]),p=ft,b=vt),(K!==x||tt!==M||pt!==C||Vt!==w)&&(s.blendFuncSeparate(we[K],we[tt],we[pt],we[Vt]),x=K,M=tt,C=pt,w=Vt),(Se.equals(R)===!1||Be!==T)&&(s.blendColor(Se.r,Se.g,Se.b,Be),R.copy(Se),T=Be),m=O,S=!1}function mn(O,ft){O.side===_e?Mt(s.CULL_FACE):it(s.CULL_FACE);let K=O.side===Ge;ft&&(K=!K),Kt(K),O.blending===ss&&O.transparent===!1?V(zn):V(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let tt=O.stencilWrite;a.setTest(tt),tt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),me(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?it(s.SAMPLE_ALPHA_TO_COVERAGE):Mt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Kt(O){y!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),y=O)}function Jt(O){O!==Gh?(it(s.CULL_FACE),O!==D&&(O===Gc?s.cullFace(s.BACK):O===Wh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Mt(s.CULL_FACE),D=O}function Ut(O){O!==G&&(U&&s.lineWidth(O),G=O)}function me(O,ft,K){O?(it(s.POLYGON_OFFSET_FILL),(B!==ft||Z!==K)&&(s.polygonOffset(ft,K),B=ft,Z=K)):Mt(s.POLYGON_OFFSET_FILL)}function Dt(O){O?it(s.SCISSOR_TEST):Mt(s.SCISSOR_TEST)}function P(O){O===void 0&&(O=s.TEXTURE0+I-1),$!==O&&(s.activeTexture(O),$=O)}function E(O,ft,K){K===void 0&&($===null?K=s.TEXTURE0+I-1:K=$);let tt=Q[K];tt===void 0&&(tt={type:void 0,texture:void 0},Q[K]=tt),(tt.type!==O||tt.texture!==ft)&&($!==K&&(s.activeTexture(K),$=K),s.bindTexture(O,ft||rt[O]),tt.type=O,tt.texture=ft)}function q(){let O=Q[$];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function j(){try{s.compressedTexImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function nt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function J(){try{s.texSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function At(){try{s.texSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function dt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function xt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ne(){try{s.texStorage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function st(){try{s.texStorage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function yt(){try{s.texImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Nt(){try{s.texImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ot(O){at.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),at.copy(O))}function _t(O){W.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),W.copy(O))}function Qt(O,ft){let K=l.get(ft);K===void 0&&(K=new WeakMap,l.set(ft,K));let tt=K.get(O);tt===void 0&&(tt=s.getUniformBlockIndex(ft,O.name),K.set(O,tt))}function Xt(O,ft){let tt=l.get(ft).get(O);c.get(ft)!==tt&&(s.uniformBlockBinding(ft,tt,O.__bindingPointIndex),c.set(ft,tt))}function de(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},$=null,Q={},f={},d=new WeakMap,h=[],g=null,v=!1,m=null,p=null,x=null,M=null,b=null,C=null,w=null,R=new $t(0,0,0),T=0,S=!1,y=null,D=null,G=null,B=null,Z=null,at.set(0,0,s.canvas.width,s.canvas.height),W.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:it,disable:Mt,bindFramebuffer:Lt,drawBuffers:qt,useProgram:Me,setBlending:V,setMaterial:mn,setFlipSided:Kt,setCullFace:Jt,setLineWidth:Ut,setPolygonOffset:me,setScissorTest:Dt,activeTexture:P,bindTexture:E,unbindTexture:q,compressedTexImage2D:j,compressedTexImage3D:nt,texImage2D:yt,texImage3D:Nt,updateUBOMapping:Qt,uniformBlockBinding:Xt,texStorage2D:ne,texStorage3D:st,texSubImage2D:J,texSubImage3D:At,compressedTexSubImage2D:dt,compressedTexSubImage3D:xt,scissor:Ot,viewport:_t,reset:de}}function Vl(s,t,e,n){let i=y0(n);switch(e){case rh:return s*t;case ah:return s*t;case ch:return s*t*2;case Ws:return s*t/i.components*i.byteLength;case gc:return s*t/i.components*i.byteLength;case xs:return s*t*2/i.components*i.byteLength;case vc:return s*t*2/i.components*i.byteLength;case oh:return s*t*3/i.components*i.byteLength;case He:return s*t*4/i.components*i.byteLength;case xc:return s*t*4/i.components*i.byteLength;case wr:case Er:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Tr:case Ar:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ua:case da:return Math.max(s,16)*Math.max(t,8)/4;case ha:case fa:return Math.max(s,8)*Math.max(t,8)/2;case pa:case ma:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ga:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case va:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case xa:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case ya:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case _a:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ma:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ba:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Sa:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case wa:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ea:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ta:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Aa:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ra:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ca:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Pa:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Rr:case Ia:case Da:return Math.ceil(s/4)*Math.ceil(t/4)*16;case lh:case La:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ua:case Na:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function y0(s){switch(s){case _n:case nh:return{byteLength:1,components:1};case ks:case ih:case dn:return{byteLength:2,components:1};case pc:case mc:return{byteLength:2,components:4};case ii:case dc:case Tn:return{byteLength:4,components:1};case sh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function _0(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ft,u=new WeakMap,f,d=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,E){return h?new OffscreenCanvas(P,E):Ir("canvas")}function v(P,E,q){let j=1,nt=Dt(P);if((nt.width>q||nt.height>q)&&(j=q/Math.max(nt.width,nt.height)),j<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let J=Math.floor(j*nt.width),At=Math.floor(j*nt.height);f===void 0&&(f=g(J,At));let dt=E?g(J,At):f;return dt.width=J,dt.height=At,dt.getContext("2d").drawImage(P,0,0,J,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+J+"x"+At+")."),dt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){s.generateMipmap(P)}function x(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(P,E,q,j,nt=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let J=E;if(E===s.RED&&(q===s.FLOAT&&(J=s.R32F),q===s.HALF_FLOAT&&(J=s.R16F),q===s.UNSIGNED_BYTE&&(J=s.R8)),E===s.RED_INTEGER&&(q===s.UNSIGNED_BYTE&&(J=s.R8UI),q===s.UNSIGNED_SHORT&&(J=s.R16UI),q===s.UNSIGNED_INT&&(J=s.R32UI),q===s.BYTE&&(J=s.R8I),q===s.SHORT&&(J=s.R16I),q===s.INT&&(J=s.R32I)),E===s.RG&&(q===s.FLOAT&&(J=s.RG32F),q===s.HALF_FLOAT&&(J=s.RG16F),q===s.UNSIGNED_BYTE&&(J=s.RG8)),E===s.RG_INTEGER&&(q===s.UNSIGNED_BYTE&&(J=s.RG8UI),q===s.UNSIGNED_SHORT&&(J=s.RG16UI),q===s.UNSIGNED_INT&&(J=s.RG32UI),q===s.BYTE&&(J=s.RG8I),q===s.SHORT&&(J=s.RG16I),q===s.INT&&(J=s.RG32I)),E===s.RGB_INTEGER&&(q===s.UNSIGNED_BYTE&&(J=s.RGB8UI),q===s.UNSIGNED_SHORT&&(J=s.RGB16UI),q===s.UNSIGNED_INT&&(J=s.RGB32UI),q===s.BYTE&&(J=s.RGB8I),q===s.SHORT&&(J=s.RGB16I),q===s.INT&&(J=s.RGB32I)),E===s.RGBA_INTEGER&&(q===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),q===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),q===s.UNSIGNED_INT&&(J=s.RGBA32UI),q===s.BYTE&&(J=s.RGBA8I),q===s.SHORT&&(J=s.RGBA16I),q===s.INT&&(J=s.RGBA32I)),E===s.RGB&&q===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),E===s.RGBA){let At=nt?Jr:ie.getTransfer(j);q===s.FLOAT&&(J=s.RGBA32F),q===s.HALF_FLOAT&&(J=s.RGBA16F),q===s.UNSIGNED_BYTE&&(J=At===fe?s.SRGB8_ALPHA8:s.RGBA8),q===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),q===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function b(P,E){let q;return P?E===null||E===ii||E===us?q=s.DEPTH24_STENCIL8:E===Tn?q=s.DEPTH32F_STENCIL8:E===ks&&(q=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ii||E===us?q=s.DEPTH_COMPONENT24:E===Tn?q=s.DEPTH_COMPONENT32F:E===ks&&(q=s.DEPTH_COMPONENT16),q}function C(P,E){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Qe&&P.minFilter!==xe?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function w(P){let E=P.target;E.removeEventListener("dispose",w),T(E),E.isVideoTexture&&u.delete(E)}function R(P){let E=P.target;E.removeEventListener("dispose",R),y(E)}function T(P){let E=n.get(P);if(E.__webglInit===void 0)return;let q=P.source,j=d.get(q);if(j){let nt=j[E.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&S(P),Object.keys(j).length===0&&d.delete(q)}n.remove(P)}function S(P){let E=n.get(P);s.deleteTexture(E.__webglTexture);let q=P.source,j=d.get(q);delete j[E.__cacheKey],o.memory.textures--}function y(P){let E=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(E.__webglFramebuffer[j]))for(let nt=0;nt<E.__webglFramebuffer[j].length;nt++)s.deleteFramebuffer(E.__webglFramebuffer[j][nt]);else s.deleteFramebuffer(E.__webglFramebuffer[j]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[j])}else{if(Array.isArray(E.__webglFramebuffer))for(let j=0;j<E.__webglFramebuffer.length;j++)s.deleteFramebuffer(E.__webglFramebuffer[j]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let j=0;j<E.__webglColorRenderbuffer.length;j++)E.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[j]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let q=P.textures;for(let j=0,nt=q.length;j<nt;j++){let J=n.get(q[j]);J.__webglTexture&&(s.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(q[j])}n.remove(P)}let D=0;function G(){D=0}function B(){let P=D;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),D+=1,P}function Z(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function I(P,E){let q=n.get(P);if(P.isVideoTexture&&Ut(P),P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){let j=P.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(q,P,E);return}}e.bindTexture(s.TEXTURE_2D,q.__webglTexture,s.TEXTURE0+E)}function U(P,E){let q=n.get(P);if(P.version>0&&q.__version!==P.version){W(q,P,E);return}e.bindTexture(s.TEXTURE_2D_ARRAY,q.__webglTexture,s.TEXTURE0+E)}function z(P,E){let q=n.get(P);if(P.version>0&&q.__version!==P.version){W(q,P,E);return}e.bindTexture(s.TEXTURE_3D,q.__webglTexture,s.TEXTURE0+E)}function N(P,E){let q=n.get(P);if(P.version>0&&q.__version!==P.version){et(q,P,E);return}e.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture,s.TEXTURE0+E)}let $={[yn]:s.REPEAT,[Ni]:s.CLAMP_TO_EDGE,[Os]:s.MIRRORED_REPEAT},Q={[Qe]:s.NEAREST,[gu]:s.NEAREST_MIPMAP_NEAREST,[tr]:s.NEAREST_MIPMAP_LINEAR,[xe]:s.LINEAR,[Mo]:s.LINEAR_MIPMAP_NEAREST,[rn]:s.LINEAR_MIPMAP_LINEAR},lt={[yu]:s.NEVER,[Eu]:s.ALWAYS,[_u]:s.LESS,[uh]:s.LEQUAL,[Mu]:s.EQUAL,[wu]:s.GEQUAL,[bu]:s.GREATER,[Su]:s.NOTEQUAL};function bt(P,E){if(E.type===Tn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===xe||E.magFilter===Mo||E.magFilter===tr||E.magFilter===rn||E.minFilter===xe||E.minFilter===Mo||E.minFilter===tr||E.minFilter===rn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,$[E.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,$[E.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,$[E.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,Q[E.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,Q[E.minFilter]),E.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,lt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Qe||E.minFilter!==tr&&E.minFilter!==rn||E.type===Tn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function at(P,E){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",w));let j=E.source,nt=d.get(j);nt===void 0&&(nt={},d.set(j,nt));let J=Z(E);if(J!==P.__cacheKey){nt[J]===void 0&&(nt[J]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,q=!0),nt[J].usedTimes++;let At=nt[P.__cacheKey];At!==void 0&&(nt[P.__cacheKey].usedTimes--,At.usedTimes===0&&S(E)),P.__cacheKey=J,P.__webglTexture=nt[J].texture}return q}function W(P,E,q){let j=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(j=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(j=s.TEXTURE_3D);let nt=at(P,E),J=E.source;e.bindTexture(j,P.__webglTexture,s.TEXTURE0+q);let At=n.get(J);if(J.version!==At.__version||nt===!0){e.activeTexture(s.TEXTURE0+q);let dt=ie.getPrimaries(ie.workingColorSpace),xt=E.colorSpace===vi?null:ie.getPrimaries(E.colorSpace),ne=E.colorSpace===vi||dt===xt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let st=v(E.image,!1,i.maxTextureSize);st=me(E,st);let yt=r.convert(E.format,E.colorSpace),Nt=r.convert(E.type),Ot=M(E.internalFormat,yt,Nt,E.colorSpace,E.isVideoTexture);bt(j,E);let _t,Qt=E.mipmaps,Xt=E.isVideoTexture!==!0,de=At.__version===void 0||nt===!0,O=J.dataReady,ft=C(E,st);if(E.isDepthTexture)Ot=b(E.format===fs,E.type),de&&(Xt?e.texStorage2D(s.TEXTURE_2D,1,Ot,st.width,st.height):e.texImage2D(s.TEXTURE_2D,0,Ot,st.width,st.height,0,yt,Nt,null));else if(E.isDataTexture)if(Qt.length>0){Xt&&de&&e.texStorage2D(s.TEXTURE_2D,ft,Ot,Qt[0].width,Qt[0].height);for(let K=0,tt=Qt.length;K<tt;K++)_t=Qt[K],Xt?O&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,_t.width,_t.height,yt,Nt,_t.data):e.texImage2D(s.TEXTURE_2D,K,Ot,_t.width,_t.height,0,yt,Nt,_t.data);E.generateMipmaps=!1}else Xt?(de&&e.texStorage2D(s.TEXTURE_2D,ft,Ot,st.width,st.height),O&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,st.width,st.height,yt,Nt,st.data)):e.texImage2D(s.TEXTURE_2D,0,Ot,st.width,st.height,0,yt,Nt,st.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Xt&&de&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ft,Ot,Qt[0].width,Qt[0].height,st.depth);for(let K=0,tt=Qt.length;K<tt;K++)if(_t=Qt[K],E.format!==He)if(yt!==null)if(Xt){if(O)if(E.layerUpdates.size>0){let vt=Vl(_t.width,_t.height,E.format,E.type);for(let pt of E.layerUpdates){let Vt=_t.data.subarray(pt*vt/_t.data.BYTES_PER_ELEMENT,(pt+1)*vt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,pt,_t.width,_t.height,1,yt,Vt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,_t.width,_t.height,st.depth,yt,_t.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,K,Ot,_t.width,_t.height,st.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?O&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,_t.width,_t.height,st.depth,yt,Nt,_t.data):e.texImage3D(s.TEXTURE_2D_ARRAY,K,Ot,_t.width,_t.height,st.depth,0,yt,Nt,_t.data)}else{Xt&&de&&e.texStorage2D(s.TEXTURE_2D,ft,Ot,Qt[0].width,Qt[0].height);for(let K=0,tt=Qt.length;K<tt;K++)_t=Qt[K],E.format!==He?yt!==null?Xt?O&&e.compressedTexSubImage2D(s.TEXTURE_2D,K,0,0,_t.width,_t.height,yt,_t.data):e.compressedTexImage2D(s.TEXTURE_2D,K,Ot,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?O&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,_t.width,_t.height,yt,Nt,_t.data):e.texImage2D(s.TEXTURE_2D,K,Ot,_t.width,_t.height,0,yt,Nt,_t.data)}else if(E.isDataArrayTexture)if(Xt){if(de&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ft,Ot,st.width,st.height,st.depth),O)if(E.layerUpdates.size>0){let K=Vl(st.width,st.height,E.format,E.type);for(let tt of E.layerUpdates){let vt=st.data.subarray(tt*K/st.data.BYTES_PER_ELEMENT,(tt+1)*K/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,tt,st.width,st.height,1,yt,Nt,vt)}E.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,yt,Nt,st.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ot,st.width,st.height,st.depth,0,yt,Nt,st.data);else if(E.isData3DTexture)Xt?(de&&e.texStorage3D(s.TEXTURE_3D,ft,Ot,st.width,st.height,st.depth),O&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,yt,Nt,st.data)):e.texImage3D(s.TEXTURE_3D,0,Ot,st.width,st.height,st.depth,0,yt,Nt,st.data);else if(E.isFramebufferTexture){if(de)if(Xt)e.texStorage2D(s.TEXTURE_2D,ft,Ot,st.width,st.height);else{let K=st.width,tt=st.height;for(let vt=0;vt<ft;vt++)e.texImage2D(s.TEXTURE_2D,vt,Ot,K,tt,0,yt,Nt,null),K>>=1,tt>>=1}}else if(Qt.length>0){if(Xt&&de){let K=Dt(Qt[0]);e.texStorage2D(s.TEXTURE_2D,ft,Ot,K.width,K.height)}for(let K=0,tt=Qt.length;K<tt;K++)_t=Qt[K],Xt?O&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,yt,Nt,_t):e.texImage2D(s.TEXTURE_2D,K,Ot,yt,Nt,_t);E.generateMipmaps=!1}else if(Xt){if(de){let K=Dt(st);e.texStorage2D(s.TEXTURE_2D,ft,Ot,K.width,K.height)}O&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,yt,Nt,st)}else e.texImage2D(s.TEXTURE_2D,0,Ot,yt,Nt,st);m(E)&&p(j),At.__version=J.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function et(P,E,q){if(E.image.length!==6)return;let j=at(P,E),nt=E.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+q);let J=n.get(nt);if(nt.version!==J.__version||j===!0){e.activeTexture(s.TEXTURE0+q);let At=ie.getPrimaries(ie.workingColorSpace),dt=E.colorSpace===vi?null:ie.getPrimaries(E.colorSpace),xt=E.colorSpace===vi||At===dt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let ne=E.isCompressedTexture||E.image[0].isCompressedTexture,st=E.image[0]&&E.image[0].isDataTexture,yt=[];for(let tt=0;tt<6;tt++)!ne&&!st?yt[tt]=v(E.image[tt],!0,i.maxCubemapSize):yt[tt]=st?E.image[tt].image:E.image[tt],yt[tt]=me(E,yt[tt]);let Nt=yt[0],Ot=r.convert(E.format,E.colorSpace),_t=r.convert(E.type),Qt=M(E.internalFormat,Ot,_t,E.colorSpace),Xt=E.isVideoTexture!==!0,de=J.__version===void 0||j===!0,O=nt.dataReady,ft=C(E,Nt);bt(s.TEXTURE_CUBE_MAP,E);let K;if(ne){Xt&&de&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ft,Qt,Nt.width,Nt.height);for(let tt=0;tt<6;tt++){K=yt[tt].mipmaps;for(let vt=0;vt<K.length;vt++){let pt=K[vt];E.format!==He?Ot!==null?Xt?O&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt,0,0,pt.width,pt.height,Ot,pt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt,Qt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt,0,0,pt.width,pt.height,Ot,_t,pt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt,Qt,pt.width,pt.height,0,Ot,_t,pt.data)}}}else{if(K=E.mipmaps,Xt&&de){K.length>0&&ft++;let tt=Dt(yt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ft,Qt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(st){Xt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,yt[tt].width,yt[tt].height,Ot,_t,yt[tt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Qt,yt[tt].width,yt[tt].height,0,Ot,_t,yt[tt].data);for(let vt=0;vt<K.length;vt++){let Vt=K[vt].image[tt].image;Xt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt+1,0,0,Vt.width,Vt.height,Ot,_t,Vt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt+1,Qt,Vt.width,Vt.height,0,Ot,_t,Vt.data)}}else{Xt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Ot,_t,yt[tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Qt,Ot,_t,yt[tt]);for(let vt=0;vt<K.length;vt++){let pt=K[vt];Xt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt+1,0,0,Ot,_t,pt.image[tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt+1,Qt,Ot,_t,pt.image[tt])}}}m(E)&&p(s.TEXTURE_CUBE_MAP),J.__version=nt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function rt(P,E,q,j,nt,J){let At=r.convert(q.format,q.colorSpace),dt=r.convert(q.type),xt=M(q.internalFormat,At,dt,q.colorSpace),ne=n.get(E),st=n.get(q);if(st.__renderTarget=E,!ne.__hasExternalTextures){let yt=Math.max(1,E.width>>J),Nt=Math.max(1,E.height>>J);nt===s.TEXTURE_3D||nt===s.TEXTURE_2D_ARRAY?e.texImage3D(nt,J,xt,yt,Nt,E.depth,0,At,dt,null):e.texImage2D(nt,J,xt,yt,Nt,0,At,dt,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),Jt(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,j,nt,st.__webglTexture,0,Kt(E)):(nt===s.TEXTURE_2D||nt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,j,nt,st.__webglTexture,J),e.bindFramebuffer(s.FRAMEBUFFER,null)}function it(P,E,q){if(s.bindRenderbuffer(s.RENDERBUFFER,P),E.depthBuffer){let j=E.depthTexture,nt=j&&j.isDepthTexture?j.type:null,J=b(E.stencilBuffer,nt),At=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=Kt(E);Jt(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,dt,J,E.width,E.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,dt,J,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,J,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,At,s.RENDERBUFFER,P)}else{let j=E.textures;for(let nt=0;nt<j.length;nt++){let J=j[nt],At=r.convert(J.format,J.colorSpace),dt=r.convert(J.type),xt=M(J.internalFormat,At,dt,J.colorSpace),ne=Kt(E);q&&Jt(E)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ne,xt,E.width,E.height):Jt(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ne,xt,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,xt,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Mt(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(E.depthTexture);j.__renderTarget=E,(!j.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),I(E.depthTexture,0);let nt=j.__webglTexture,J=Kt(E);if(E.depthTexture.format===rs)Jt(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,nt,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,nt,0);else if(E.depthTexture.format===fs)Jt(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,nt,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Lt(P){let E=n.get(P),q=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let j=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),j){let nt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,j.removeEventListener("dispose",nt)};j.addEventListener("dispose",nt),E.__depthDisposeCallback=nt}E.__boundDepthTexture=j}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");Mt(E.__webglFramebuffer,P)}else if(q){E.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[j]),E.__webglDepthbuffer[j]===void 0)E.__webglDepthbuffer[j]=s.createRenderbuffer(),it(E.__webglDepthbuffer[j],P,!1);else{let nt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=E.__webglDepthbuffer[j];s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,J)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),it(E.__webglDepthbuffer,P,!1);else{let j=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,nt=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,nt),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,nt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function qt(P,E,q){let j=n.get(P);E!==void 0&&rt(j.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),q!==void 0&&Lt(P)}function Me(P){let E=P.texture,q=n.get(P),j=n.get(E);P.addEventListener("dispose",R);let nt=P.textures,J=P.isWebGLCubeRenderTarget===!0,At=nt.length>1;if(At||(j.__webglTexture===void 0&&(j.__webglTexture=s.createTexture()),j.__version=E.version,o.memory.textures++),J){q.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer[dt]=[];for(let xt=0;xt<E.mipmaps.length;xt++)q.__webglFramebuffer[dt][xt]=s.createFramebuffer()}else q.__webglFramebuffer[dt]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer=[];for(let dt=0;dt<E.mipmaps.length;dt++)q.__webglFramebuffer[dt]=s.createFramebuffer()}else q.__webglFramebuffer=s.createFramebuffer();if(At)for(let dt=0,xt=nt.length;dt<xt;dt++){let ne=n.get(nt[dt]);ne.__webglTexture===void 0&&(ne.__webglTexture=s.createTexture(),o.memory.textures++)}if(P.samples>0&&Jt(P)===!1){q.__webglMultisampledFramebuffer=s.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let dt=0;dt<nt.length;dt++){let xt=nt[dt];q.__webglColorRenderbuffer[dt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,q.__webglColorRenderbuffer[dt]);let ne=r.convert(xt.format,xt.colorSpace),st=r.convert(xt.type),yt=M(xt.internalFormat,ne,st,xt.colorSpace,P.isXRRenderTarget===!0),Nt=Kt(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Nt,yt,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,q.__webglColorRenderbuffer[dt])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=s.createRenderbuffer(),it(q.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(J){e.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture),bt(s.TEXTURE_CUBE_MAP,E);for(let dt=0;dt<6;dt++)if(E.mipmaps&&E.mipmaps.length>0)for(let xt=0;xt<E.mipmaps.length;xt++)rt(q.__webglFramebuffer[dt][xt],P,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,xt);else rt(q.__webglFramebuffer[dt],P,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);m(E)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let dt=0,xt=nt.length;dt<xt;dt++){let ne=nt[dt],st=n.get(ne);e.bindTexture(s.TEXTURE_2D,st.__webglTexture),bt(s.TEXTURE_2D,ne),rt(q.__webglFramebuffer,P,ne,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,0),m(ne)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let dt=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(dt=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(dt,j.__webglTexture),bt(dt,E),E.mipmaps&&E.mipmaps.length>0)for(let xt=0;xt<E.mipmaps.length;xt++)rt(q.__webglFramebuffer[xt],P,E,s.COLOR_ATTACHMENT0,dt,xt);else rt(q.__webglFramebuffer,P,E,s.COLOR_ATTACHMENT0,dt,0);m(E)&&p(dt),e.unbindTexture()}P.depthBuffer&&Lt(P)}function ee(P){let E=P.textures;for(let q=0,j=E.length;q<j;q++){let nt=E[q];if(m(nt)){let J=x(P),At=n.get(nt).__webglTexture;e.bindTexture(J,At),p(J),e.unbindTexture()}}}let we=[],V=[];function mn(P){if(P.samples>0){if(Jt(P)===!1){let E=P.textures,q=P.width,j=P.height,nt=s.COLOR_BUFFER_BIT,J=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,At=n.get(P),dt=E.length>1;if(dt)for(let xt=0;xt<E.length;xt++)e.bindFramebuffer(s.FRAMEBUFFER,At.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,At.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let xt=0;xt<E.length;xt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(nt|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(nt|=s.STENCIL_BUFFER_BIT)),dt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,At.__webglColorRenderbuffer[xt]);let ne=n.get(E[xt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ne,0)}s.blitFramebuffer(0,0,q,j,0,0,q,j,nt,s.NEAREST),c===!0&&(we.length=0,V.length=0,we.push(s.COLOR_ATTACHMENT0+xt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(we.push(J),V.push(J),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,V)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,we))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),dt)for(let xt=0;xt<E.length;xt++){e.bindFramebuffer(s.FRAMEBUFFER,At.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,At.__webglColorRenderbuffer[xt]);let ne=n.get(E[xt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,At.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,ne,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let E=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function Kt(P){return Math.min(i.maxSamples,P.samples)}function Jt(P){let E=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ut(P){let E=o.render.frame;u.get(P)!==E&&(u.set(P,E),P.update())}function me(P,E){let q=P.colorSpace,j=P.format,nt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==bi&&q!==vi&&(ie.getTransfer(q)===fe?(j!==He||nt!==_n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),E}function Dt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=G,this.setTexture2D=I,this.setTexture2DArray=U,this.setTexture3D=z,this.setTextureCube=N,this.rebindTextures=qt,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=mn,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=Jt}function M0(s,t){function e(n,i=vi){let r,o=ie.getTransfer(i);if(n===_n)return s.UNSIGNED_BYTE;if(n===pc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===mc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===sh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===nh)return s.BYTE;if(n===ih)return s.SHORT;if(n===ks)return s.UNSIGNED_SHORT;if(n===dc)return s.INT;if(n===ii)return s.UNSIGNED_INT;if(n===Tn)return s.FLOAT;if(n===dn)return s.HALF_FLOAT;if(n===rh)return s.ALPHA;if(n===oh)return s.RGB;if(n===He)return s.RGBA;if(n===ah)return s.LUMINANCE;if(n===ch)return s.LUMINANCE_ALPHA;if(n===rs)return s.DEPTH_COMPONENT;if(n===fs)return s.DEPTH_STENCIL;if(n===Ws)return s.RED;if(n===gc)return s.RED_INTEGER;if(n===xs)return s.RG;if(n===vc)return s.RG_INTEGER;if(n===xc)return s.RGBA_INTEGER;if(n===wr||n===Er||n===Tr||n===Ar)if(o===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ha||n===ua||n===fa||n===da)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ha)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ua)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===da)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pa||n===ma||n===ga)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===pa||n===ma)return o===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ga)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===va||n===xa||n===ya||n===_a||n===Ma||n===ba||n===Sa||n===wa||n===Ea||n===Ta||n===Aa||n===Ra||n===Ca||n===Pa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===va)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xa)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ya)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_a)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ma)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ba)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sa)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wa)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ea)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ta)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Aa)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ra)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ca)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pa)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rr||n===Ia||n===Da)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Rr)return o===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ia)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Da)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lh||n===La||n===Ua||n===Na)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===La)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ua)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Na)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===us?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var $a=class extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ve=class extends qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},b0={type:"move"},zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,g=.005;l.inputState.pinching&&d>h+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=h-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(b0)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},S0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,w0=`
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

}`,Ka=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new We,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ue({vertexShader:S0,fragmentShader:w0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Yt(new kn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ja=class extends yi{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,d=null,h=null,g=null,v=new Ka,m=e.getContextAttributes(),p=null,x=null,M=[],b=[],C=new Ft,w=null,R=new Je;R.viewport=new ce;let T=new Je;T.viewport=new ce;let S=[R,T],y=new $a,D=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let et=M[W];return et===void 0&&(et=new zs,M[W]=et),et.getTargetRaySpace()},this.getControllerGrip=function(W){let et=M[W];return et===void 0&&(et=new zs,M[W]=et),et.getGripSpace()},this.getHand=function(W){let et=M[W];return et===void 0&&(et=new zs,M[W]=et),et.getHandSpace()};function B(W){let et=b.indexOf(W.inputSource);if(et===-1)return;let rt=M[et];rt!==void 0&&(rt.update(W.inputSource,W.frame,l||o),rt.dispatchEvent({type:W.type,data:W.inputSource}))}function Z(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",Z),i.removeEventListener("inputsourceschange",I);for(let W=0;W<M.length;W++){let et=b[W];et!==null&&(b[W]=null,M[W].disconnect(et))}D=null,G=null,v.reset(),t.setRenderTarget(p),h=null,d=null,f=null,i=null,x=null,at.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",Z),i.addEventListener("inputsourceschange",I),m.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(C),i.renderState.layers===void 0){let et={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(i,e,et),i.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),x=new je(h.framebufferWidth,h.framebufferHeight,{format:He,type:_n,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let et=null,rt=null,it=null;m.depth&&(it=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=m.stencil?fs:rs,rt=m.stencil?us:ii);let Mt={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};f=new XRWebGLBinding(i,e),d=f.createProjectionLayer(Mt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new je(d.textureWidth,d.textureHeight,{format:He,type:_n,depthTexture:new ms(d.textureWidth,d.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),at.setContext(i),at.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function I(W){for(let et=0;et<W.removed.length;et++){let rt=W.removed[et],it=b.indexOf(rt);it>=0&&(b[it]=null,M[it].disconnect(rt))}for(let et=0;et<W.added.length;et++){let rt=W.added[et],it=b.indexOf(rt);if(it===-1){for(let Lt=0;Lt<M.length;Lt++)if(Lt>=b.length){b.push(rt),it=Lt;break}else if(b[Lt]===null){b[Lt]=rt,it=Lt;break}if(it===-1)break}let Mt=M[it];Mt&&Mt.connect(rt)}}let U=new F,z=new F;function N(W,et,rt){U.setFromMatrixPosition(et.matrixWorld),z.setFromMatrixPosition(rt.matrixWorld);let it=U.distanceTo(z),Mt=et.projectionMatrix.elements,Lt=rt.projectionMatrix.elements,qt=Mt[14]/(Mt[10]-1),Me=Mt[14]/(Mt[10]+1),ee=(Mt[9]+1)/Mt[5],we=(Mt[9]-1)/Mt[5],V=(Mt[8]-1)/Mt[0],mn=(Lt[8]+1)/Lt[0],Kt=qt*V,Jt=qt*mn,Ut=it/(-V+mn),me=Ut*-V;if(et.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(me),W.translateZ(Ut),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Mt[10]===-1)W.projectionMatrix.copy(et.projectionMatrix),W.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{let Dt=qt+Ut,P=Me+Ut,E=Kt-me,q=Jt+(it-me),j=ee*Me/P*Dt,nt=we*Me/P*Dt;W.projectionMatrix.makePerspective(E,q,j,nt,Dt,P),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function $(W,et){et===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(et.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;let et=W.near,rt=W.far;v.texture!==null&&(v.depthNear>0&&(et=v.depthNear),v.depthFar>0&&(rt=v.depthFar)),y.near=T.near=R.near=et,y.far=T.far=R.far=rt,(D!==y.near||G!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),D=y.near,G=y.far),R.layers.mask=W.layers.mask|2,T.layers.mask=W.layers.mask|4,y.layers.mask=R.layers.mask|T.layers.mask;let it=W.parent,Mt=y.cameras;$(y,it);for(let Lt=0;Lt<Mt.length;Lt++)$(Mt[Lt],it);Mt.length===2?N(y,R,T):y.projectionMatrix.copy(R.projectionMatrix),Q(W,y,it)};function Q(W,et,rt){rt===null?W.matrix.copy(et.matrixWorld):(W.matrix.copy(rt.matrixWorld),W.matrix.invert(),W.matrix.multiply(et.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(et.projectionMatrix),W.projectionMatrixInverse.copy(et.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=za*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&h===null))return c},this.setFoveation=function(W){c=W,d!==null&&(d.fixedFoveation=W),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=W)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let lt=null;function bt(W,et){if(u=et.getViewerPose(l||o),g=et,u!==null){let rt=u.views;h!==null&&(t.setRenderTargetFramebuffer(x,h.framebuffer),t.setRenderTarget(x));let it=!1;rt.length!==y.cameras.length&&(y.cameras.length=0,it=!0);for(let Lt=0;Lt<rt.length;Lt++){let qt=rt[Lt],Me=null;if(h!==null)Me=h.getViewport(qt);else{let we=f.getViewSubImage(d,qt);Me=we.viewport,Lt===0&&(t.setRenderTargetTextures(x,we.colorTexture,d.ignoreDepthValues?void 0:we.depthStencilTexture),t.setRenderTarget(x))}let ee=S[Lt];ee===void 0&&(ee=new Je,ee.layers.enable(Lt),ee.viewport=new ce,S[Lt]=ee),ee.matrix.fromArray(qt.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(qt.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(Me.x,Me.y,Me.width,Me.height),Lt===0&&(y.matrix.copy(ee.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),it===!0&&y.cameras.push(ee)}let Mt=i.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")){let Lt=f.getDepthInformation(rt[0]);Lt&&Lt.isValid&&Lt.texture&&v.init(t,Lt,i.renderState)}}for(let rt=0;rt<M.length;rt++){let it=b[rt],Mt=M[rt];it!==null&&Mt!==void 0&&Mt.update(it,et,l||o)}lt&&lt(W,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}let at=new gh;at.setAnimationLoop(bt),this.setAnimationLoop=function(W){lt=W},this.dispose=function(){}}},Ii=new Fe,E0=new zt;function T0(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,mh(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,x,M,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&h(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,x,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ge&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ge&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=t.get(p),M=x.envMap,b=x.envMapRotation;M&&(m.envMap.value=M,Ii.copy(b),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),m.envMapRotation.value.setFromMatrix4(E0.makeRotationFromEuler(Ii)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,x,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ge&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function A0(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,M){let b=M.program;n.uniformBlockBinding(x,b)}function l(x,M){let b=i[x.id];b===void 0&&(g(x),b=u(x),i[x.id]=b,x.addEventListener("dispose",m));let C=M.program;n.updateUBOMapping(x,C);let w=t.render.frame;r[x.id]!==w&&(d(x),r[x.id]=w)}function u(x){let M=f();x.__bindingPointIndex=M;let b=s.createBuffer(),C=x.__size,w=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,C,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,b),b}function f(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let M=i[x.id],b=x.uniforms,C=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let w=0,R=b.length;w<R;w++){let T=Array.isArray(b[w])?b[w]:[b[w]];for(let S=0,y=T.length;S<y;S++){let D=T[S];if(h(D,w,S,C)===!0){let G=D.__offset,B=Array.isArray(D.value)?D.value:[D.value],Z=0;for(let I=0;I<B.length;I++){let U=B[I],z=v(U);typeof U=="number"||typeof U=="boolean"?(D.__data[0]=U,s.bufferSubData(s.UNIFORM_BUFFER,G+Z,D.__data)):U.isMatrix3?(D.__data[0]=U.elements[0],D.__data[1]=U.elements[1],D.__data[2]=U.elements[2],D.__data[3]=0,D.__data[4]=U.elements[3],D.__data[5]=U.elements[4],D.__data[6]=U.elements[5],D.__data[7]=0,D.__data[8]=U.elements[6],D.__data[9]=U.elements[7],D.__data[10]=U.elements[8],D.__data[11]=0):(U.toArray(D.__data,Z),Z+=z.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,G,D.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(x,M,b,C){let w=x.value,R=M+"_"+b;if(C[R]===void 0)return typeof w=="number"||typeof w=="boolean"?C[R]=w:C[R]=w.clone(),!0;{let T=C[R];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return C[R]=w,!0}else if(T.equals(w)===!1)return T.copy(w),!0}return!1}function g(x){let M=x.uniforms,b=0,C=16;for(let R=0,T=M.length;R<T;R++){let S=Array.isArray(M[R])?M[R]:[M[R]];for(let y=0,D=S.length;y<D;y++){let G=S[y],B=Array.isArray(G.value)?G.value:[G.value];for(let Z=0,I=B.length;Z<I;Z++){let U=B[Z],z=v(U),N=b%C,$=N%z.boundary,Q=N+$;b+=$,Q!==0&&C-Q<z.storage&&(b+=C-Q),G.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=b,b+=z.storage}}}let w=b%C;return w>0&&(b+=C-w),x.__size=b,x.__cache={},this}function v(x){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function m(x){let M=x.target;M.removeEventListener("dispose",m);let b=o.indexOf(M.__bindingPointIndex);o.splice(b,1),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function p(){for(let x in i)s.deleteBuffer(i[x]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var Hr=class{constructor(t={}){let{canvas:e=Au(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,x=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=sn,this.toneMapping=Bn,this.toneMappingExposure=1;let b=this,C=!1,w=0,R=0,T=null,S=-1,y=null,D=new ce,G=new ce,B=null,Z=new $t(0),I=0,U=e.width,z=e.height,N=1,$=null,Q=null,lt=new ce(0,0,U,z),bt=new ce(0,0,U,z),at=!1,W=new zi,et=!1,rt=!1,it=new zt,Mt=new zt,Lt=new F,qt=new ce,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function we(){return T===null?N:1}let V=n;function mn(A,k){return e.getContext(A,k)}try{let A={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),V===null){let k="webgl2";if(V=mn(k,A),V===null)throw mn(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Kt,Jt,Ut,me,Dt,P,E,q,j,nt,J,At,dt,xt,ne,st,yt,Nt,Ot,_t,Qt,Xt,de,O;function ft(){Kt=new Gp(V),Kt.init(),Xt=new M0(V,Kt),Jt=new zp(V,Kt,t,Xt),Ut=new x0(V,Kt),Jt.reverseDepthBuffer&&d&&Ut.buffers.depth.setReversed(!0),me=new Xp(V),Dt=new r0,P=new _0(V,Kt,Ut,Dt,Jt,Xt,me),E=new Op(b),q=new Vp(b),j=new Qu(V),de=new Np(V,j),nt=new Wp(V,j,me,de),J=new Zp(V,nt,j,me),Ot=new Yp(V,Jt,P),st=new Bp(Dt),At=new s0(b,E,q,Kt,Jt,de,st),dt=new T0(b,Dt),xt=new a0,ne=new d0(Kt),Nt=new Up(b,E,q,Ut,J,h,c),yt=new g0(b,J,Jt),O=new A0(V,me,Jt,Ut),_t=new Fp(V,Kt,me),Qt=new qp(V,Kt,me),me.programs=At.programs,b.capabilities=Jt,b.extensions=Kt,b.properties=Dt,b.renderLists=xt,b.shadowMap=yt,b.state=Ut,b.info=me}ft();let K=new Ja(b,V);this.xr=K,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let A=Kt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Kt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(A){A!==void 0&&(N=A,this.setSize(U,z,!1))},this.getSize=function(A){return A.set(U,z)},this.setSize=function(A,k,X=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=A,z=k,e.width=Math.floor(A*N),e.height=Math.floor(k*N),X===!0&&(e.style.width=A+"px",e.style.height=k+"px"),this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(U*N,z*N).floor()},this.setDrawingBufferSize=function(A,k,X){U=A,z=k,N=X,e.width=Math.floor(A*X),e.height=Math.floor(k*X),this.setViewport(0,0,A,k)},this.getCurrentViewport=function(A){return A.copy(D)},this.getViewport=function(A){return A.copy(lt)},this.setViewport=function(A,k,X,Y){A.isVector4?lt.set(A.x,A.y,A.z,A.w):lt.set(A,k,X,Y),Ut.viewport(D.copy(lt).multiplyScalar(N).round())},this.getScissor=function(A){return A.copy(bt)},this.setScissor=function(A,k,X,Y){A.isVector4?bt.set(A.x,A.y,A.z,A.w):bt.set(A,k,X,Y),Ut.scissor(G.copy(bt).multiplyScalar(N).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(A){Ut.setScissorTest(at=A)},this.setOpaqueSort=function(A){$=A},this.setTransparentSort=function(A){Q=A},this.getClearColor=function(A){return A.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor.apply(Nt,arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha.apply(Nt,arguments)},this.clear=function(A=!0,k=!0,X=!0){let Y=0;if(A){let H=!1;if(T!==null){let ot=T.texture.format;H=ot===xc||ot===vc||ot===gc}if(H){let ot=T.texture.type,mt=ot===_n||ot===ii||ot===ks||ot===us||ot===pc||ot===mc,St=Nt.getClearColor(),wt=Nt.getClearAlpha(),kt=St.r,Gt=St.g,Et=St.b;mt?(g[0]=kt,g[1]=Gt,g[2]=Et,g[3]=wt,V.clearBufferuiv(V.COLOR,0,g)):(v[0]=kt,v[1]=Gt,v[2]=Et,v[3]=wt,V.clearBufferiv(V.COLOR,0,v))}else Y|=V.COLOR_BUFFER_BIT}k&&(Y|=V.DEPTH_BUFFER_BIT),X&&(Y|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),xt.dispose(),ne.dispose(),Dt.dispose(),E.dispose(),q.dispose(),J.dispose(),de.dispose(),O.dispose(),At.dispose(),K.dispose(),K.removeEventListener("sessionstart",Nc),K.removeEventListener("sessionend",Fc),Ei.stop()};function tt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let A=me.autoReset,k=yt.enabled,X=yt.autoUpdate,Y=yt.needsUpdate,H=yt.type;ft(),me.autoReset=A,yt.enabled=k,yt.autoUpdate=X,yt.needsUpdate=Y,yt.type=H}function pt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Vt(A){let k=A.target;k.removeEventListener("dispose",Vt),Se(k)}function Se(A){Be(A),Dt.remove(A)}function Be(A){let k=Dt.get(A).programs;k!==void 0&&(k.forEach(function(X){At.releaseProgram(X)}),A.isShaderMaterial&&At.releaseShaderCache(A))}this.renderBufferDirect=function(A,k,X,Y,H,ot){k===null&&(k=Me);let mt=H.isMesh&&H.matrixWorld.determinant()<0,St=kh(A,k,X,Y,H);Ut.setMaterial(Y,mt);let wt=X.index,kt=1;if(Y.wireframe===!0){if(wt=nt.getWireframeAttribute(X),wt===void 0)return;kt=2}let Gt=X.drawRange,Et=X.attributes.position,se=Gt.start*kt,pe=(Gt.start+Gt.count)*kt;ot!==null&&(se=Math.max(se,ot.start*kt),pe=Math.min(pe,(ot.start+ot.count)*kt)),wt!==null?(se=Math.max(se,0),pe=Math.min(pe,wt.count)):Et!=null&&(se=Math.max(se,0),pe=Math.min(pe,Et.count));let ge=pe-se;if(ge<0||ge===1/0)return;de.setup(H,Y,St,X,wt);let en,oe=_t;if(wt!==null&&(en=j.get(wt),oe=Qt,oe.setIndex(en)),H.isMesh)Y.wireframe===!0?(Ut.setLineWidth(Y.wireframeLinewidth*we()),oe.setMode(V.LINES)):oe.setMode(V.TRIANGLES);else if(H.isLine){let Rt=Y.linewidth;Rt===void 0&&(Rt=1),Ut.setLineWidth(Rt*we()),H.isLineSegments?oe.setMode(V.LINES):H.isLineLoop?oe.setMode(V.LINE_LOOP):oe.setMode(V.LINE_STRIP)}else H.isPoints?oe.setMode(V.POINTS):H.isSprite&&oe.setMode(V.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)oe.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Kt.get("WEBGL_multi_draw"))oe.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Rt=H._multiDrawStarts,qn=H._multiDrawCounts,ae=H._multiDrawCount,bn=wt?j.get(wt).bytesPerElement:1,Hi=Dt.get(Y).currentProgram.getUniforms();for(let hn=0;hn<ae;hn++)Hi.setValue(V,"_gl_DrawID",hn),oe.render(Rt[hn]/bn,qn[hn])}else if(H.isInstancedMesh)oe.renderInstances(se,ge,H.count);else if(X.isInstancedBufferGeometry){let Rt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,qn=Math.min(X.instanceCount,Rt);oe.renderInstances(se,ge,qn)}else oe.render(se,ge)};function he(A,k,X){A.transparent===!0&&A.side===_e&&A.forceSinglePass===!1?(A.side=Ge,A.needsUpdate=!0,js(A,k,X),A.side=xi,A.needsUpdate=!0,js(A,k,X),A.side=_e):js(A,k,X)}this.compile=function(A,k,X=null){X===null&&(X=A),p=ne.get(X),p.init(k),M.push(p),X.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),A!==X&&A.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();let Y=new Set;return A.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ot=H.material;if(ot)if(Array.isArray(ot))for(let mt=0;mt<ot.length;mt++){let St=ot[mt];he(St,X,H),Y.add(St)}else he(ot,X,H),Y.add(ot)}),M.pop(),p=null,Y},this.compileAsync=function(A,k,X=null){let Y=this.compile(A,k,X);return new Promise(H=>{function ot(){if(Y.forEach(function(mt){Dt.get(mt).currentProgram.isReady()&&Y.delete(mt)}),Y.size===0){H(A);return}setTimeout(ot,10)}Kt.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let Mn=null;function Wn(A){Mn&&Mn(A)}function Nc(){Ei.stop()}function Fc(){Ei.start()}let Ei=new gh;Ei.setAnimationLoop(Wn),typeof self<"u"&&Ei.setContext(self),this.setAnimationLoop=function(A){Mn=A,K.setAnimationLoop(A),A===null?Ei.stop():Ei.start()},K.addEventListener("sessionstart",Nc),K.addEventListener("sessionend",Fc),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(k),k=K.getCamera()),A.isScene===!0&&A.onBeforeRender(b,A,k,T),p=ne.get(A,M.length),p.init(k),M.push(p),Mt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),W.setFromProjectionMatrix(Mt),rt=this.localClippingEnabled,et=st.init(this.clippingPlanes,rt),m=xt.get(A,x.length),m.init(),x.push(m),K.enabled===!0&&K.isPresenting===!0){let ot=b.xr.getDepthSensingMesh();ot!==null&&_o(ot,k,-1/0,b.sortObjects)}_o(A,k,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort($,Q),ee=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,ee&&Nt.addToRenderList(m,A),this.info.render.frame++,et===!0&&st.beginShadows();let X=p.state.shadowsArray;yt.render(X,A,k),et===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=m.opaque,H=m.transmissive;if(p.setupLights(),k.isArrayCamera){let ot=k.cameras;if(H.length>0)for(let mt=0,St=ot.length;mt<St;mt++){let wt=ot[mt];Bc(Y,H,A,wt)}ee&&Nt.render(A);for(let mt=0,St=ot.length;mt<St;mt++){let wt=ot[mt];zc(m,A,wt,wt.viewport)}}else H.length>0&&Bc(Y,H,A,k),ee&&Nt.render(A),zc(m,A,k);T!==null&&(P.updateMultisampleRenderTarget(T),P.updateRenderTargetMipmap(T)),A.isScene===!0&&A.onAfterRender(b,A,k),de.resetDefaultState(),S=-1,y=null,M.pop(),M.length>0?(p=M[M.length-1],et===!0&&st.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function _o(A,k,X,Y){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)X=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||W.intersectsSprite(A)){Y&&qt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Mt);let mt=J.update(A),St=A.material;St.visible&&m.push(A,mt,St,X,qt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||W.intersectsObject(A))){let mt=J.update(A),St=A.material;if(Y&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),qt.copy(A.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),qt.copy(mt.boundingSphere.center)),qt.applyMatrix4(A.matrixWorld).applyMatrix4(Mt)),Array.isArray(St)){let wt=mt.groups;for(let kt=0,Gt=wt.length;kt<Gt;kt++){let Et=wt[kt],se=St[Et.materialIndex];se&&se.visible&&m.push(A,mt,se,X,qt.z,Et)}}else St.visible&&m.push(A,mt,St,X,qt.z,null)}}let ot=A.children;for(let mt=0,St=ot.length;mt<St;mt++)_o(ot[mt],k,X,Y)}function zc(A,k,X,Y){let H=A.opaque,ot=A.transmissive,mt=A.transparent;p.setupLightsView(X),et===!0&&st.setGlobalState(b.clippingPlanes,X),Y&&Ut.viewport(D.copy(Y)),H.length>0&&Qs(H,k,X),ot.length>0&&Qs(ot,k,X),mt.length>0&&Qs(mt,k,X),Ut.buffers.depth.setTest(!0),Ut.buffers.depth.setMask(!0),Ut.buffers.color.setMask(!0),Ut.setPolygonOffset(!1)}function Bc(A,k,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new je(1,1,{generateMipmaps:!0,type:Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float")?dn:_n,minFilter:rn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));let ot=p.state.transmissionRenderTarget[Y.id],mt=Y.viewport||D;ot.setSize(mt.z,mt.w);let St=b.getRenderTarget();b.setRenderTarget(ot),b.getClearColor(Z),I=b.getClearAlpha(),I<1&&b.setClearColor(16777215,.5),b.clear(),ee&&Nt.render(X);let wt=b.toneMapping;b.toneMapping=Bn;let kt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),et===!0&&st.setGlobalState(b.clippingPlanes,Y),Qs(A,X,Y),P.updateMultisampleRenderTarget(ot),P.updateRenderTargetMipmap(ot),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let Et=0,se=k.length;Et<se;Et++){let pe=k[Et],ge=pe.object,en=pe.geometry,oe=pe.material,Rt=pe.group;if(oe.side===_e&&ge.layers.test(Y.layers)){let qn=oe.side;oe.side=Ge,oe.needsUpdate=!0,Oc(ge,X,Y,en,oe,Rt),oe.side=qn,oe.needsUpdate=!0,Gt=!0}}Gt===!0&&(P.updateMultisampleRenderTarget(ot),P.updateRenderTargetMipmap(ot))}b.setRenderTarget(St),b.setClearColor(Z,I),kt!==void 0&&(Y.viewport=kt),b.toneMapping=wt}function Qs(A,k,X){let Y=k.isScene===!0?k.overrideMaterial:null;for(let H=0,ot=A.length;H<ot;H++){let mt=A[H],St=mt.object,wt=mt.geometry,kt=Y===null?mt.material:Y,Gt=mt.group;St.layers.test(X.layers)&&Oc(St,k,X,wt,kt,Gt)}}function Oc(A,k,X,Y,H,ot){A.onBeforeRender(b,k,X,Y,H,ot),A.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),H.onBeforeRender(b,k,X,Y,A,ot),H.transparent===!0&&H.side===_e&&H.forceSinglePass===!1?(H.side=Ge,H.needsUpdate=!0,b.renderBufferDirect(X,k,Y,H,A,ot),H.side=xi,H.needsUpdate=!0,b.renderBufferDirect(X,k,Y,H,A,ot),H.side=_e):b.renderBufferDirect(X,k,Y,H,A,ot),A.onAfterRender(b,k,X,Y,H,ot)}function js(A,k,X){k.isScene!==!0&&(k=Me);let Y=Dt.get(A),H=p.state.lights,ot=p.state.shadowsArray,mt=H.state.version,St=At.getParameters(A,H.state,ot,k,X),wt=At.getProgramCacheKey(St),kt=Y.programs;Y.environment=A.isMeshStandardMaterial?k.environment:null,Y.fog=k.fog,Y.envMap=(A.isMeshStandardMaterial?q:E).get(A.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,kt===void 0&&(A.addEventListener("dispose",Vt),kt=new Map,Y.programs=kt);let Gt=kt.get(wt);if(Gt!==void 0){if(Y.currentProgram===Gt&&Y.lightsStateVersion===mt)return Hc(A,St),Gt}else St.uniforms=At.getUniforms(A),A.onBeforeCompile(St,b),Gt=At.acquireProgram(St,wt),kt.set(wt,Gt),Y.uniforms=St.uniforms;let Et=Y.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Et.clippingPlanes=st.uniform),Hc(A,St),Y.needsLights=Vh(A),Y.lightsStateVersion=mt,Y.needsLights&&(Et.ambientLightColor.value=H.state.ambient,Et.lightProbe.value=H.state.probe,Et.directionalLights.value=H.state.directional,Et.directionalLightShadows.value=H.state.directionalShadow,Et.spotLights.value=H.state.spot,Et.spotLightShadows.value=H.state.spotShadow,Et.rectAreaLights.value=H.state.rectArea,Et.ltc_1.value=H.state.rectAreaLTC1,Et.ltc_2.value=H.state.rectAreaLTC2,Et.pointLights.value=H.state.point,Et.pointLightShadows.value=H.state.pointShadow,Et.hemisphereLights.value=H.state.hemi,Et.directionalShadowMap.value=H.state.directionalShadowMap,Et.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Et.spotShadowMap.value=H.state.spotShadowMap,Et.spotLightMatrix.value=H.state.spotLightMatrix,Et.spotLightMap.value=H.state.spotLightMap,Et.pointShadowMap.value=H.state.pointShadowMap,Et.pointShadowMatrix.value=H.state.pointShadowMatrix),Y.currentProgram=Gt,Y.uniformsList=null,Gt}function kc(A){if(A.uniformsList===null){let k=A.currentProgram.getUniforms();A.uniformsList=as.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function Hc(A,k){let X=Dt.get(A);X.outputColorSpace=k.outputColorSpace,X.batching=k.batching,X.batchingColor=k.batchingColor,X.instancing=k.instancing,X.instancingColor=k.instancingColor,X.instancingMorph=k.instancingMorph,X.skinning=k.skinning,X.morphTargets=k.morphTargets,X.morphNormals=k.morphNormals,X.morphColors=k.morphColors,X.morphTargetsCount=k.morphTargetsCount,X.numClippingPlanes=k.numClippingPlanes,X.numIntersection=k.numClipIntersection,X.vertexAlphas=k.vertexAlphas,X.vertexTangents=k.vertexTangents,X.toneMapping=k.toneMapping}function kh(A,k,X,Y,H){k.isScene!==!0&&(k=Me),P.resetTextureUnits();let ot=k.fog,mt=Y.isMeshStandardMaterial?k.environment:null,St=T===null?b.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:bi,wt=(Y.isMeshStandardMaterial?q:E).get(Y.envMap||mt),kt=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Gt=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Et=!!X.morphAttributes.position,se=!!X.morphAttributes.normal,pe=!!X.morphAttributes.color,ge=Bn;Y.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(ge=b.toneMapping);let en=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,oe=en!==void 0?en.length:0,Rt=Dt.get(Y),qn=p.state.lights;if(et===!0&&(rt===!0||A!==y)){let gn=A===y&&Y.id===S;st.setState(Y,A,gn)}let ae=!1;Y.version===Rt.__version?(Rt.needsLights&&Rt.lightsStateVersion!==qn.state.version||Rt.outputColorSpace!==St||H.isBatchedMesh&&Rt.batching===!1||!H.isBatchedMesh&&Rt.batching===!0||H.isBatchedMesh&&Rt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Rt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Rt.instancing===!1||!H.isInstancedMesh&&Rt.instancing===!0||H.isSkinnedMesh&&Rt.skinning===!1||!H.isSkinnedMesh&&Rt.skinning===!0||H.isInstancedMesh&&Rt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Rt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Rt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Rt.instancingMorph===!1&&H.morphTexture!==null||Rt.envMap!==wt||Y.fog===!0&&Rt.fog!==ot||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==st.numPlanes||Rt.numIntersection!==st.numIntersection)||Rt.vertexAlphas!==kt||Rt.vertexTangents!==Gt||Rt.morphTargets!==Et||Rt.morphNormals!==se||Rt.morphColors!==pe||Rt.toneMapping!==ge||Rt.morphTargetsCount!==oe)&&(ae=!0):(ae=!0,Rt.__version=Y.version);let bn=Rt.currentProgram;ae===!0&&(bn=js(Y,k,H));let Hi=!1,hn=!1,Ts=!1,ve=bn.getUniforms(),Nn=Rt.uniforms;if(Ut.useProgram(bn.program)&&(Hi=!0,hn=!0,Ts=!0),Y.id!==S&&(S=Y.id,hn=!0),Hi||y!==A){Ut.buffers.depth.getReversed()?(it.copy(A.projectionMatrix),Cu(it),Pu(it),ve.setValue(V,"projectionMatrix",it)):ve.setValue(V,"projectionMatrix",A.projectionMatrix),ve.setValue(V,"viewMatrix",A.matrixWorldInverse);let li=ve.map.cameraPosition;li!==void 0&&li.setValue(V,Lt.setFromMatrixPosition(A.matrixWorld)),Jt.logarithmicDepthBuffer&&ve.setValue(V,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ve.setValue(V,"isOrthographic",A.isOrthographicCamera===!0),y!==A&&(y=A,hn=!0,Ts=!0)}if(H.isSkinnedMesh){ve.setOptional(V,H,"bindMatrix"),ve.setOptional(V,H,"bindMatrixInverse");let gn=H.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),ve.setValue(V,"boneTexture",gn.boneTexture,P))}H.isBatchedMesh&&(ve.setOptional(V,H,"batchingTexture"),ve.setValue(V,"batchingTexture",H._matricesTexture,P),ve.setOptional(V,H,"batchingIdTexture"),ve.setValue(V,"batchingIdTexture",H._indirectTexture,P),ve.setOptional(V,H,"batchingColorTexture"),H._colorsTexture!==null&&ve.setValue(V,"batchingColorTexture",H._colorsTexture,P));let As=X.morphAttributes;if((As.position!==void 0||As.normal!==void 0||As.color!==void 0)&&Ot.update(H,X,bn),(hn||Rt.receiveShadow!==H.receiveShadow)&&(Rt.receiveShadow=H.receiveShadow,ve.setValue(V,"receiveShadow",H.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Nn.envMap.value=wt,Nn.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&k.environment!==null&&(Nn.envMapIntensity.value=k.environmentIntensity),hn&&(ve.setValue(V,"toneMappingExposure",b.toneMappingExposure),Rt.needsLights&&Hh(Nn,Ts),ot&&Y.fog===!0&&dt.refreshFogUniforms(Nn,ot),dt.refreshMaterialUniforms(Nn,Y,N,z,p.state.transmissionRenderTarget[A.id]),as.upload(V,kc(Rt),Nn,P)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(as.upload(V,kc(Rt),Nn,P),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ve.setValue(V,"center",H.center),ve.setValue(V,"modelViewMatrix",H.modelViewMatrix),ve.setValue(V,"normalMatrix",H.normalMatrix),ve.setValue(V,"modelMatrix",H.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let gn=Y.uniformsGroups;for(let li=0,hi=gn.length;li<hi;li++){let Vc=gn[li];O.update(Vc,bn),O.bind(Vc,bn)}}return bn}function Hh(A,k){A.ambientLightColor.needsUpdate=k,A.lightProbe.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function Vh(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(A,k,X){Dt.get(A.texture).__webglTexture=k,Dt.get(A.depthTexture).__webglTexture=X;let Y=Dt.get(A);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=X===void 0,Y.__autoAllocateDepthBuffer||Kt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,k){let X=Dt.get(A);X.__webglFramebuffer=k,X.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(A,k=0,X=0){T=A,w=k,R=X;let Y=!0,H=null,ot=!1,mt=!1;if(A){let wt=Dt.get(A);if(wt.__useDefaultFramebuffer!==void 0)Ut.bindFramebuffer(V.FRAMEBUFFER,null),Y=!1;else if(wt.__webglFramebuffer===void 0)P.setupRenderTarget(A);else if(wt.__hasExternalTextures)P.rebindTextures(A,Dt.get(A.texture).__webglTexture,Dt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Et=A.depthTexture;if(wt.__boundDepthTexture!==Et){if(Et!==null&&Dt.has(Et)&&(A.width!==Et.image.width||A.height!==Et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(A)}}let kt=A.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(mt=!0);let Gt=Dt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Gt[k])?H=Gt[k][X]:H=Gt[k],ot=!0):A.samples>0&&P.useMultisampledRTT(A)===!1?H=Dt.get(A).__webglMultisampledFramebuffer:Array.isArray(Gt)?H=Gt[X]:H=Gt,D.copy(A.viewport),G.copy(A.scissor),B=A.scissorTest}else D.copy(lt).multiplyScalar(N).floor(),G.copy(bt).multiplyScalar(N).floor(),B=at;if(Ut.bindFramebuffer(V.FRAMEBUFFER,H)&&Y&&Ut.drawBuffers(A,H),Ut.viewport(D),Ut.scissor(G),Ut.setScissorTest(B),ot){let wt=Dt.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+k,wt.__webglTexture,X)}else if(mt){let wt=Dt.get(A.texture),kt=k||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,wt.__webglTexture,X||0,kt)}S=-1},this.readRenderTargetPixels=function(A,k,X,Y,H,ot,mt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Dt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&mt!==void 0&&(St=St[mt]),St){Ut.bindFramebuffer(V.FRAMEBUFFER,St);try{let wt=A.texture,kt=wt.format,Gt=wt.type;if(!Jt.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Jt.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=A.width-Y&&X>=0&&X<=A.height-H&&V.readPixels(k,X,Y,H,Xt.convert(kt),Xt.convert(Gt),ot)}finally{let wt=T!==null?Dt.get(T).__webglFramebuffer:null;Ut.bindFramebuffer(V.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(A,k,X,Y,H,ot,mt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Dt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&mt!==void 0&&(St=St[mt]),St){let wt=A.texture,kt=wt.format,Gt=wt.type;if(!Jt.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Jt.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=A.width-Y&&X>=0&&X<=A.height-H){Ut.bindFramebuffer(V.FRAMEBUFFER,St);let Et=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Et),V.bufferData(V.PIXEL_PACK_BUFFER,ot.byteLength,V.STREAM_READ),V.readPixels(k,X,Y,H,Xt.convert(kt),Xt.convert(Gt),0);let se=T!==null?Dt.get(T).__webglFramebuffer:null;Ut.bindFramebuffer(V.FRAMEBUFFER,se);let pe=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Ru(V,pe,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Et),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,ot),V.deleteBuffer(Et),V.deleteSync(pe),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,k=null,X=0){A.isTexture!==!0&&(Ns("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,A=arguments[1]);let Y=Math.pow(2,-X),H=Math.floor(A.image.width*Y),ot=Math.floor(A.image.height*Y),mt=k!==null?k.x:0,St=k!==null?k.y:0;P.setTexture2D(A,0),V.copyTexSubImage2D(V.TEXTURE_2D,X,0,0,mt,St,H,ot),Ut.unbindTexture()},this.copyTextureToTexture=function(A,k,X=null,Y=null,H=0){A.isTexture!==!0&&(Ns("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,A=arguments[1],k=arguments[2],H=arguments[3]||0,X=null);let ot,mt,St,wt,kt,Gt,Et,se,pe,ge=A.isCompressedTexture?A.mipmaps[H]:A.image;X!==null?(ot=X.max.x-X.min.x,mt=X.max.y-X.min.y,St=X.isBox3?X.max.z-X.min.z:1,wt=X.min.x,kt=X.min.y,Gt=X.isBox3?X.min.z:0):(ot=ge.width,mt=ge.height,St=ge.depth||1,wt=0,kt=0,Gt=0),Y!==null?(Et=Y.x,se=Y.y,pe=Y.z):(Et=0,se=0,pe=0);let en=Xt.convert(k.format),oe=Xt.convert(k.type),Rt;k.isData3DTexture?(P.setTexture3D(k,0),Rt=V.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(P.setTexture2DArray(k,0),Rt=V.TEXTURE_2D_ARRAY):(P.setTexture2D(k,0),Rt=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,k.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,k.unpackAlignment);let qn=V.getParameter(V.UNPACK_ROW_LENGTH),ae=V.getParameter(V.UNPACK_IMAGE_HEIGHT),bn=V.getParameter(V.UNPACK_SKIP_PIXELS),Hi=V.getParameter(V.UNPACK_SKIP_ROWS),hn=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,ge.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ge.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,wt),V.pixelStorei(V.UNPACK_SKIP_ROWS,kt),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Gt);let Ts=A.isDataArrayTexture||A.isData3DTexture,ve=k.isDataArrayTexture||k.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let Nn=Dt.get(A),As=Dt.get(k),gn=Dt.get(Nn.__renderTarget),li=Dt.get(As.__renderTarget);Ut.bindFramebuffer(V.READ_FRAMEBUFFER,gn.__webglFramebuffer),Ut.bindFramebuffer(V.DRAW_FRAMEBUFFER,li.__webglFramebuffer);for(let hi=0;hi<St;hi++)Ts&&V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Dt.get(A).__webglTexture,H,Gt+hi),A.isDepthTexture?(ve&&V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Dt.get(k).__webglTexture,H,pe+hi),V.blitFramebuffer(wt,kt,ot,mt,Et,se,ot,mt,V.DEPTH_BUFFER_BIT,V.NEAREST)):ve?V.copyTexSubImage3D(Rt,H,Et,se,pe+hi,wt,kt,ot,mt):V.copyTexSubImage2D(Rt,H,Et,se,pe+hi,wt,kt,ot,mt);Ut.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ut.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else ve?A.isDataTexture||A.isData3DTexture?V.texSubImage3D(Rt,H,Et,se,pe,ot,mt,St,en,oe,ge.data):k.isCompressedArrayTexture?V.compressedTexSubImage3D(Rt,H,Et,se,pe,ot,mt,St,en,ge.data):V.texSubImage3D(Rt,H,Et,se,pe,ot,mt,St,en,oe,ge):A.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,H,Et,se,ot,mt,en,oe,ge.data):A.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,H,Et,se,ge.width,ge.height,en,ge.data):V.texSubImage2D(V.TEXTURE_2D,H,Et,se,ot,mt,en,oe,ge);V.pixelStorei(V.UNPACK_ROW_LENGTH,qn),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ae),V.pixelStorei(V.UNPACK_SKIP_PIXELS,bn),V.pixelStorei(V.UNPACK_SKIP_ROWS,Hi),V.pixelStorei(V.UNPACK_SKIP_IMAGES,hn),H===0&&k.generateMipmaps&&V.generateMipmap(Rt),Ut.unbindTexture()},this.copyTextureToTexture3D=function(A,k,X=null,Y=null,H=0){return A.isTexture!==!0&&(Ns("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,Y=arguments[1]||null,A=arguments[2],k=arguments[3],H=arguments[4]||0),Ns('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,k,X,Y,H)},this.initRenderTarget=function(A){Dt.get(A).__webglFramebuffer===void 0&&P.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?P.setTextureCube(A,0):A.isData3DTexture?P.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?P.setTexture2DArray(A,0):P.setTexture2D(A,0),Ut.unbindTexture()},this.resetState=function(){w=0,R=0,T=null,Ut.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var An=class extends qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fe,this.environmentIntensity=1,this.environmentRotation=new Fe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Gl=new F,Wl=new ce,ql=new ce,R0=new F,Xl=new zt,Mr=new F,Jo=new si,Yl=new zt,Qo=new Ur,_i=class extends Yt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Xc,this.bindMatrix=new zt,this.bindMatrixInverse=new zt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new On),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Mr),this.boundingBox.expandByPoint(Mr)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new si),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Mr),this.boundingSphere.expandByPoint(Mr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jo.copy(this.boundingSphere),Jo.applyMatrix4(i),t.ray.intersectsSphere(Jo)!==!1&&(Yl.copy(i).invert(),Qo.copy(t.ray).applyMatrix4(Yl),!(this.boundingBox!==null&&Qo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Qo)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ce,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Xc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===mu?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Wl.fromBufferAttribute(i.attributes.skinIndex,t),ql.fromBufferAttribute(i.attributes.skinWeight,t),Gl.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=ql.getComponent(r);if(o!==0){let a=Wl.getComponent(r);Xl.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(R0.copy(Gl).applyMatrix4(Xl),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},oi=class extends qe{constructor(){super(),this.isBone=!0,this.type="Bone"}},ai=class extends We{constructor(t=null,e=1,n=1,i,r,o,a,c,l=Qe,u=Qe,f,d){super(null,o,a,c,l,u,i,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Zl=new zt,C0=new zt,Mi=class s{constructor(t=[],e=[]){this.uuid=ys(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new zt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new zt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:C0;Zl.multiplyMatrices(a,e[r]),Zl.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new ai(e,t,t,He,Tn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new oi),this.bones.push(o),this.boneInverses.push(new zt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},on=class extends Zt{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ns=new zt,$l=new zt,br=[],Kl=new On,P0=new zt,Ls=new Yt,Us=new si,Vr=class extends Yt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new on(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,P0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new On),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ns),Kl.copy(t.boundingBox).applyMatrix4(ns),this.boundingBox.union(Kl)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new si),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ns),Us.copy(t.boundingSphere).applyMatrix4(ns),this.boundingSphere.union(Us)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Ls.geometry=this.geometry,Ls.material=this.material,Ls.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Us.copy(this.boundingSphere),Us.applyMatrix4(n),t.ray.intersectsSphere(Us)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ns),$l.multiplyMatrices(n,ns),Ls.matrixWorld=$l,Ls.raycast(t,br);for(let o=0,a=br.length;o<a;o++){let c=br[o];c.instanceId=r,c.object=this,e.push(c)}br.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new on(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ai(new Float32Array(i*this.count),i,this.count,Ws,Tn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Gr=class extends We{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qa=class s extends Ce{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),l(n),u(),this.setAttribute("position",new be(r,3)),this.setAttribute("normal",new be(r.slice(),3)),this.setAttribute("uv",new be(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let M=new F,b=new F,C=new F;for(let w=0;w<e.length;w+=3)h(e[w+0],M),h(e[w+1],b),h(e[w+2],C),c(M,b,C,x)}function c(x,M,b,C){let w=C+1,R=[];for(let T=0;T<=w;T++){R[T]=[];let S=x.clone().lerp(b,T/w),y=M.clone().lerp(b,T/w),D=w-T;for(let G=0;G<=D;G++)G===0&&T===w?R[T][G]=S:R[T][G]=S.clone().lerp(y,G/D)}for(let T=0;T<w;T++)for(let S=0;S<2*(w-T)-1;S++){let y=Math.floor(S/2);S%2===0?(d(R[T][y+1]),d(R[T+1][y]),d(R[T][y])):(d(R[T][y+1]),d(R[T+1][y+1]),d(R[T+1][y]))}}function l(x){let M=new F;for(let b=0;b<r.length;b+=3)M.x=r[b+0],M.y=r[b+1],M.z=r[b+2],M.normalize().multiplyScalar(x),r[b+0]=M.x,r[b+1]=M.y,r[b+2]=M.z}function u(){let x=new F;for(let M=0;M<r.length;M+=3){x.x=r[M+0],x.y=r[M+1],x.z=r[M+2];let b=m(x)/2/Math.PI+.5,C=p(x)/Math.PI+.5;o.push(b,1-C)}g(),f()}function f(){for(let x=0;x<o.length;x+=6){let M=o[x+0],b=o[x+2],C=o[x+4],w=Math.max(M,b,C),R=Math.min(M,b,C);w>.9&&R<.1&&(M<.2&&(o[x+0]+=1),b<.2&&(o[x+2]+=1),C<.2&&(o[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function h(x,M){let b=x*3;M.x=t[b+0],M.y=t[b+1],M.z=t[b+2]}function g(){let x=new F,M=new F,b=new F,C=new F,w=new Ft,R=new Ft,T=new Ft;for(let S=0,y=0;S<r.length;S+=9,y+=6){x.set(r[S+0],r[S+1],r[S+2]),M.set(r[S+3],r[S+4],r[S+5]),b.set(r[S+6],r[S+7],r[S+8]),w.set(o[y+0],o[y+1]),R.set(o[y+2],o[y+3]),T.set(o[y+4],o[y+5]),C.copy(x).add(M).add(b).divideScalar(3);let D=m(C);v(w,y+0,x,D),v(R,y+2,M,D),v(T,y+4,b,D)}}function v(x,M,b,C){C<0&&x.x===1&&(o[M]=x.x-1),b.x===0&&b.z===0&&(o[M]=C/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var Wr=class s extends Qa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var qr=class s extends Ce{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],f=new F,d=new F,h=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let x=[],M=p/n,b=0;p===0&&o===0?b=.5/e:p===n&&c===Math.PI&&(b=-.5/e);for(let C=0;C<=e;C++){let w=C/e;f.x=-t*Math.cos(i+w*r)*Math.sin(o+M*a),f.y=t*Math.cos(o+M*a),f.z=t*Math.sin(i+w*r)*Math.sin(o+M*a),g.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),m.push(w+b,1-M),x.push(l++)}u.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){let M=u[p][x+1],b=u[p][x],C=u[p+1][x],w=u[p+1][x+1];(p!==0||o>0)&&h.push(M,b,w),(p!==n-1||c<Math.PI)&&h.push(b,C,w)}this.setIndex(h),this.setAttribute("position",new be(g,3)),this.setAttribute("normal",new be(v,3)),this.setAttribute("uv",new be(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Xe=class extends Fi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hh,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Sr(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function I0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var gs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ja=class extends gs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yc,endingEnd:Yc}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zc:r=t,a=2*e-n;break;case $c:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Zc:o=t,c=2*n-e;break;case $c:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,h=this._weightNext,g=(n-e)/(i-e),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,x=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,M=(-1-h)*m+(1.5+h)*v+.5*g,b=h*m-h*v;for(let C=0;C!==a;++C)r[C]=p*o[u+C]+x*o[l+C]+M*o[c+C]+b*o[f+C];return r}},tc=class extends gs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(i-e),f=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*f+o[c+d]*u;return r}},ec=class extends gs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Rn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Sr(e,this.TimeBufferType),this.values=Sr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Sr(t.times,Array),values:Sr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ja(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Cr:e=this.InterpolantFactoryMethodDiscrete;break;case Fa:e=this.InterpolantFactoryMethodLinear;break;case bo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cr;case this.InterpolantFactoryMethodLinear:return Fa;case this.InterpolantFactoryMethodSmooth:return bo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&I0(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===bo,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(i)c=!0;else{let f=a*n,d=f-n,h=f+n;for(let g=0;g!==n;++g){let v=e[f+g];if(v!==e[d+g]||v!==e[h+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let h=0;h!==n;++h)e[d+h]=e[f+h]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=Fa;var Bi=class extends Rn{constructor(t,e,n){super(t,e,n)}};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=Cr;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var nc=class extends Rn{};nc.prototype.ValueTypeName="color";var ic=class extends Rn{};ic.prototype.ValueTypeName="number";var sc=class extends gs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let u=l+a;l!==u;l+=4)Ie.slerpFlat(r,0,o,l-a,o,l,c);return r}},Xr=class extends Rn{InterpolantFactoryMethodLinear(t){return new sc(this.times,this.values,this.getValueSize(),t)}};Xr.prototype.ValueTypeName="quaternion";Xr.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends Rn{constructor(t,e,n){super(t,e,n)}};Oi.prototype.ValueTypeName="string";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=Cr;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var rc=class extends Rn{};rc.prototype.ValueTypeName="vector";var oc=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=l.length;f<d;f+=2){let h=l[f],g=l[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return g}return null}}},D0=new oc,ac=class{constructor(t){this.manager=t!==void 0?t:D0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ac.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yr=class extends qe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Zr=class extends Yr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},jo=new zt,Jl=new F,Ql=new F,cc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.map=null,this.mapPass=null,this.matrix=new zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zi,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Jl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Jl),Ql.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ql),e.updateMatrixWorld(),jo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(jo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var lc=class extends cc{constructor(){super(new Hn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$r=class extends Yr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new lc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Cn=class extends Ce{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Mc="\\[\\]\\.:\\/",L0=new RegExp("["+Mc+"]","g"),bc="[^"+Mc+"]",U0="[^"+Mc.replace("\\.","")+"]",N0=/((?:WC+[\/:])*)/.source.replace("WC",bc),F0=/(WCOD+)?/.source.replace("WCOD",U0),z0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bc),B0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bc),O0=new RegExp("^"+N0+F0+z0+B0+"$"),k0=["material","materials","bones","map"],hc=class{constructor(t,e,n){let i=n||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ye=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(L0,"")}static parseTrackName(t){let e=O0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);k0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=hc;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ag=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var ut=(s,t=0,e=1)=>s<t?t:s>e?e:s,ct=(s,t,e)=>s+(t-s)*e,te=(s,t,e)=>{let n=ut((e-s)/(t-s));return n*n*(3-2*n)},Tt=(s,t,e,n)=>s+(t-s)*(1-Math.exp(-e*n)),jt=Math.PI*2;function qs(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Ct=qs(1234),L=(s,t)=>s+(t-s)*Ct(),Ye=(s,t)=>{let e=(t-s)%jt;return e>Math.PI&&(e-=jt),e<-Math.PI&&(e+=jt),e},jr=(s,t)=>{let e=Math.imul(s,374761393)+Math.imul(t,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296};function Xs(s,t){let e=Math.floor(s),n=Math.floor(t),i=s-e,r=t-n;return i=i*i*i*(i*(i*6-15)+10),r=r*r*r*(r*(r*6-15)+10),ct(ct(jr(e,n),jr(e+1,n),i),ct(jr(e,n+1),jr(e+1,n+1),i),r)}function Ys(s,t,e=5){let n=0,i=.5;for(let r=0;r<e;r++){n+=i*Xs(s,t);let o=s*.8-t*.6;t=(s*.6+t*.8)*2.03+7.1,s=o*2.03+3.7,i*=.5}return n}function Zs(s,t,e=5){let n=0,i=.5,r=1;for(let o=0;o<e;o++){let a=1-Math.abs(Xs(s,t)*2-1);a*=a,n+=i*a*r,r=ut(a*1.6);let c=s*.8-t*.6;t=(s*.6+t*.8)*2.05+5.1,s=c*2.05+1.7,i*=.5}return n}var Gn=new F(-.4,.185,-1).normalize(),Pn={x0:-512,z0:-768,size:1024,n:256},In={x0:-160,z0:-330,sx:320,sz:400},Ms=s=>-.0011*Math.pow(Math.max(0,-s-140),2)*.55,to=s=>ct(106,190,te(20,-520,s))+te(-520,-1500,s)*260-te(40,130,s)*44+te(170,900,s)*330;function Ze(s,t){let e=Ms(t),n=to(t)+(Xs(t*.021+4,s>e?1.5:8.2)-.5)*44*te(-30,-110,t),i=Math.abs(s-e)-n,r=5*te(-170,-10,t)+(Ys(s*.018+3,t*.018,4)-.5)*7*te(4,-46,t)+(Xs(s*.13,t*.13)-.5)*.7*te(0,-20,t);if(i>-14){let a=te(-14,190,i),c=te(-14,24,i),l=(Ys(s*.004+5,t*.004,3)-.5)*130,u=(Ys(s*.004,t*.004+9,3)-.5)*130,f=Zs((s+l)*.0021+11,(t+u)*.0021+3,7),d=Zs((s+u*.4)*.0125,(t+l*.4)*.0125,5);r+=c*(16+26*d)+a*(30+330*f+46*d)+te(120,1100,i)*230*Ys(s*.0013,t*.0013,3)}{let a=Math.hypot(s,t+60);if(a>420&&t<0){let c=(s*Gn.x+(t+60)*Gn.z)/(a*Math.hypot(Gn.x,Gn.z)),l=te(.955,.995,c)*te(420,900,a);r=ct(r,Math.min(r,30+r*.22),l)}}let o=te(120,420,t);if(o>0){let a=te(60,330,Math.abs(s+10));r+=o*Zs(s*.004+2,t*.004+9,6)*ct(70,330,a)+o*ct(10,110,a)+te(900,1700,t)*260*Zs(s*.0016+5,t*.0016+1,6)}return r}var Ee={x0:-260,z0:-560,n:330,m:460,c:1.6,d:null};function Mh(){Ee.d=new Float32Array(Ee.n*Ee.m);for(let s=0;s<Ee.m;s++)for(let t=0;t<Ee.n;t++)Ee.d[s*Ee.n+t]=Ze(Ee.x0+t*Ee.c,Ee.z0+s*Ee.c)}function Bt(s,t){let e=(s-Ee.x0)/Ee.c,n=(t-Ee.z0)/Ee.c,i=e|0,r=n|0;if(e<0||n<0||i>=Ee.n-1||r>=Ee.m-1)return Ze(s,t);let o=e-i,a=n-r,c=r*Ee.n+i,l=Ee.d;return(l[c]*(1-o)+l[c+1]*o)*(1-a)+(l[c+Ee.n]*(1-o)+l[c+Ee.n+1]*o)*a}var It={uTime:{value:0},uSunDir:{value:Gn.clone()},uSunCol:{value:new $t(1,.56,.26)},uSunI:{value:1},uAmb:{value:new $t(.16,.2,.3)},uStorm:{value:0},uWet:{value:0},uFlash:{value:0},uFlashPos:{value:new F(0,300,-300)},tHorizon:{value:null},uHz:{value:new F(Pn.x0,Pn.z0,Pn.size)},tNoise3:{value:null},tNoise2:{value:null},tBurn:{value:null},uBurn:{value:new ce(In.x0,In.z0,In.sx,In.sz)},uLPos:{value:[0,1,2,3,4,5].map(()=>new ce(0,-999,0,1))},uLCol:{value:[0,1,2,3,4,5].map(()=>new F)}},Sc=`
uniform float uTime,uSunI,uStorm,uWet,uFlash;uniform vec3 uSunDir,uSunCol,uAmb,uFlashPos,uHz;uniform vec4 uBurn;
uniform sampler2D tHorizon,tNoise2,tBurn;uniform vec4 uLPos[6];uniform vec3 uLCol[6];
float sunHorizon(vec3 p){vec2 q=(p.xz-uHz.xy)/uHz.z;float h=texture2D(tHorizon,clamp(q,.002,.998)).r;return smoothstep(-5.,9.,p.y-h);}
float cloudGobo(vec3 p){vec2 q=p.xz-uSunDir.xz/uSunDir.y*p.y*.35;q=q*.0022+vec2(uTime*.0024,uTime*.0011);
  float n=texture2D(tNoise2,q).r*.65+texture2D(tNoise2,q*2.7+.3).r*.35;return mix(1.,smoothstep(.40,.62,n),.72+.2*uStorm);}
`;function bh(){let s=Pn.n,t=Pn.size/s,e=new Float32Array(s*s),n=new Float32Array(s*s);for(let u=0;u<s;u++)for(let f=0;f<s;f++)n[u*s+f]=Ze(Pn.x0+(f+.5)*t,Pn.z0+(u+.5)*t);let i=Math.hypot(Gn.x,Gn.z),r=Gn.y/i,o=Gn.x/i,a=Gn.z/i;for(let u=0;u<s;u++)for(let f=0;f<s;f++){let d=n[u*s+f]-2,h=Pn.x0+(f+.5)*t,g=Pn.z0+(u+.5)*t;for(let v=10;v<1500;v*=1.09,v+=4){let m=h+o*v,p=g+a*v,x=(m-Pn.x0)/t-.5,M=(p-Pn.z0)/t-.5,b;x>=0&&M>=0&&x<s-1&&M<s-1?b=n[(M|0)*s+(x|0)]:b=Ze(m,p),b-v*r>d&&(d=b-v*r)}e[u*s+f]=d}let c=new Uint16Array(s*s);for(let u=0;u<s*s;u++)c[u]=ph.toHalfFloat(e[u]);let l=new ai(c,s,s,Ws,dn);l.minFilter=l.magFilter=xe,l.needsUpdate=!0,It.tHorizon.value=l}function Sh(){let t=(d,h,g,v)=>{d=(d%g+g)%g,h=(h%g+g)%g;let m=Math.imul(d+v*131,374761393)+Math.imul(h+v*17,668265263);return m=Math.imul(m^m>>>13,1274126177),((m^m>>>16)>>>0)/4294967296},e=new Uint8Array(262144),n=d=>d*d*(3-2*d),i=(d,h,g,v)=>{let m=Math.floor(d),p=Math.floor(h),x=n(d-m),M=n(h-p);return ct(ct(t(m,p,g,v),t(m+1,p,g,v),x),ct(t(m,p+1,g,v),t(m+1,p+1,g,v),x),M)};for(let d=0;d<256;d++)for(let h=0;h<256;h++){let g=(d*256+h)*4;for(let v=0;v<4;v++){let m=0,p=.5,x=v===3?32:v===1?16:6;for(let M=0;M<5;M++)m+=p*i(h/256*x,d/256*x,x,v*9+M),x*=2,p*=.5;e[g+v]=ut((m-.5)*1.5+.5)*255}}let r=new ai(e,256,256,He);r.wrapS=r.wrapT=yn,r.minFilter=rn,r.magFilter=xe,r.generateMipmaps=!0,r.needsUpdate=!0,It.tNoise2.value=r;let o=48,a=new Uint8Array(o*o*o*2),c=(d,h,g,v,m)=>{d=(d+v)%v,h=(h+v)%v,g=(g+v)%v;let p=Math.imul(d+m*31,374761393)+Math.imul(h,668265263)+Math.imul(g,1440662683);return p=Math.imul(p^p>>>13,1274126177),((p^p>>>16)>>>0)/4294967296},l=(d,h,g,v,m)=>{let p=Math.floor(d),x=Math.floor(h),M=Math.floor(g),b=n(d-p),C=n(h-x),w=n(g-M),R=T=>ct(ct(c(p,x,M+T,v,m),c(p+1,x,M+T,v,m),b),ct(c(p,x+1,M+T,v,m),c(p+1,x+1,M+T,v,m),b),C);return ct(R(0),R(1),w)},u=(d,h,g,v,m)=>{let p=Math.floor(d),x=Math.floor(h),M=Math.floor(g),b=9;for(let C=-1;C<2;C++)for(let w=-1;w<2;w++)for(let R=-1;R<2;R++){let T=p+C,S=x+w,y=M+R,D=T+c(T,S,y,v,m)-d,G=S+c(T,S,y,v,m+1)-h,B=y+c(T,S,y,v,m+2)-g;b=Math.min(b,D*D+G*G+B*B)}return 1-Math.sqrt(b)};for(let d=0;d<o;d++)for(let h=0;h<o;h++)for(let g=0;g<o;g++){let v=(d*o*o+h*o+g)*2,m=g/o,p=h/o,x=d/o,M=l(m*4,p*4,x*4,4,1)*.55+l(m*8,p*8,x*8,8,2)*.3+l(m*16,p*16,x*16,16,3)*.15,b=u(m*4,p*4,x*4,4,5)*.65+u(m*8,p*8,x*8,8,8)*.35;a[v]=ut(M*.5+b*.6)*255,a[v+1]=ut(u(m*12,p*12,x*12,12,11))*255}let f=new Hs(a,o,o,o);f.format=xs,f.wrapS=f.wrapT=f.wrapR=yn,f.minFilter=f.magFilter=xe,f.unpackAlignment=1,f.needsUpdate=!0,It.tNoise3.value=f}function an(s,t={}){return s.onBeforeCompile=e=>{Object.assign(e.uniforms,It,t.uniforms||{}),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;
`+(t.vPars||"")).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+(t.vNormal||"")).replace("#include <begin_vertex>",`#include <begin_vertex>
`+(t.vBegin||"")).replace("#include <project_vertex>",`#include <project_vertex>
`+(t.vEnd||"")),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
`+Sc+(t.fPars||"")).replace("#include <map_fragment>",`vec3 wPos=cameraPosition+transpose(mat3(viewMatrix))*(-vViewPosition);
#include <map_fragment>
`+(t.fMap||"")).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+(t.fRough||"")).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+(t.fNormal||"")).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+(t.fEmis||"")).replace("#include <lights_fragment_begin>",Ht.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );",`getDirectionalLightInfo( directionalLight, directLight );
 directLight.color*=sunHorizon(wPos)*cloudGobo(wPos);`)).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
       {vec3 dfc=diffuseColor.rgb*(1.-metalnessFactor*.6);vec3 wn=inverseTransformDirection(normal,viewMatrix);
        if(uFlash>.001){vec3 fl=normalize(uFlashPos-wPos);reflectedLight.directDiffuse+=dfc*vec3(.62,.75,1.)*uFlash*(max(dot(wn,fl),0.)*.9+.12);
          vec3 h=normalize(fl+normalize(cameraPosition-wPos));reflectedLight.directSpecular+=vec3(.6,.75,1.)*uFlash*pow(max(dot(wn,h),0.),mix(90.,8.,material.roughness))*(1.-material.roughness)*.9;}
        for(int i=0;i<6;i++){vec3 L=uLPos[i].xyz-wPos;float d2=dot(L,L);float r=uLPos[i].w;float at=clamp(1.-d2/(r*r),0.,1.);at*=at/(1.+d2*.018);
          if(at>0.){L*=inversesqrt(d2+.01);reflectedLight.directDiffuse+=dfc*uLCol[i]*at*(max(dot(wn,L),0.)*.85+.15);}}
        ${t.trans||""}}`).replace("#include <opaque_fragment>",(t.fEnd||"")+`
#include <opaque_fragment>`),t.after&&t.after(e)},s.customProgramCacheKey=()=>t.key||s.uuid,s}var Vn=[];for(let s=0;s<6;s++)Vn.push({t:0,life:0});var Ne={set(s,t,e,n){It.uLPos.value[s].set(t.x,t.y,t.z,n),It.uLCol.value[s].copy(e),Vn[s].hold=!0},off(s){It.uLCol.value[s].set(0,0,0),Vn[s].life=0},burst(s,t,e,n){let i=2;for(let r=2;r<6;r++)if(Vn[r].life<=0){i=r;break}else Vn[r].life-Vn[r].t<Vn[i].life-Vn[i].t&&(i=r);Vn[i]={t:0,life:n,col:t.clone()},It.uLPos.value[i].set(s.x,s.y,s.z,e)},update(s){for(let t=2;t<6;t++){let e=Vn[t];if(e.life>0){e.t+=s;let n=Math.max(0,1-e.t/e.life);It.uLCol.value[t].copy(e.col).multiplyScalar(n*n*(.85+.15*Math.sin(e.t*60))),n<=0&&(e.life=0,It.uLCol.value[t].set(0,0,0))}}}};var H0="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",V0=dn,eo=class{constructor(t){let e=this.r=new Hr({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1,depth:!1,preserveDrawingBuffer:/shot/.test(location.search)});e.outputColorSpace=bi,e.toneMapping=Bn,e.autoClear=!1,e.shadowMap.enabled=!0,e.shadowMap.type=uc,e.info.autoReset=!1,this.scene=new An,this.fx=new An,this.camera=new Je(55,1,.3,6e3);let n=this.sun=new $r(16777215,1);n.castShadow=!0,n.shadow.mapSize.set(2048,2048),n.shadow.bias=-6e-4,n.shadow.normalBias=.35,n.shadow.radius=2.2,this.scene.add(n,n.target),this.hemi=new Zr(9413832,3813936,1),this.scene.add(this.hemi),this.shadowFocus=new F(0,10,-60),this.shadowSize=150,this.scale=1,this.maxPix=1920*1080,this.dof={on:!0,focus:60,strength:0,cur:60},this.expo=1,this.grade={sat:1,warm:0,vig:1,ca:1,fade:0,hurt:0,bars:0},this.adaptive=!0,this.ft=16,this.q=2;let i=this.quad=new Yt(new kn(2,2));i.frustumCulled=!1,this.qs=new An,this.qs.add(i),this.qc=new Hn(-1,1,1,-1,0,1),this.mats(),this.makeRT(16,16),this.timer=e.getContext().getExtension("EXT_disjoint_timer_query_webgl2"),this.gpu=0,this.qry=[]}mat(t,e,n){return new ue({vertexShader:H0,fragmentShader:t,uniforms:e,depthTest:!1,depthWrite:!1,defines:n||{},blending:zn})}mats(){let t=`uniform sampler2D tDepth;uniform mat4 uInvP;uniform vec2 uNF;varying vec2 vUv;
      float lin(float d){return uNF.x*uNF.y/(uNF.y-d*(uNF.y-uNF.x));}
      vec3 vpos(vec2 uv,float d){vec4 q=uInvP*vec4(uv*2.-1.,d*2.-1.,1.);return q.xyz/q.w;}`;this.U={tDepth:{value:null},uInvP:{value:new zt},uNF:{value:new Ft},uInvV:{value:new zt},uRes:{value:new Ft},uFrame:{value:0}};let e=this.U;this.mAO=this.mat(t+`uniform vec2 uRes;uniform mat4 uP;
      float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
      void main(){float d=texture2D(tDepth,vUv).r;if(d>=.99999){gl_FragColor=vec4(1.);return;}vec3 p=vpos(vUv,d);
       vec2 e=1./uRes;vec3 dx1=vpos(vUv+vec2(e.x,0),texture2D(tDepth,vUv+vec2(e.x,0)).r)-p,dx2=p-vpos(vUv-vec2(e.x,0),texture2D(tDepth,vUv-vec2(e.x,0)).r);
       vec3 dy1=vpos(vUv+vec2(0,e.y),texture2D(tDepth,vUv+vec2(0,e.y)).r)-p,dy2=p-vpos(vUv-vec2(0,e.y),texture2D(tDepth,vUv-vec2(0,e.y)).r);
       vec3 n=normalize(cross(abs(dx1.z)<abs(dx2.z)?dx1:dx2,abs(dy1.z)<abs(dy2.z)?dy1:dy2));
       float R=clamp(-p.z*.03,.5,3.5);float rot=ign(gl_FragCoord.xy)*6.283;float o=0.;float pr=R/(-p.z)*uP[1][1]*.5;
       for(int i=0;i<9;i++){float a=rot+float(i)*2.4;float r=sqrt((float(i)+.5)/9.);vec2 q=vUv+vec2(cos(a)*uRes.y/uRes.x,sin(a))*r*pr;
         vec3 s=vpos(q,texture2D(tDepth,q).r)-p;float l=length(s);o+=max(dot(s,n)/l-.12,0.)*smoothstep(R*1.6,R*.4,l);}
       gl_FragColor=vec4(clamp(1.-o/9.*2.6,0.,1.),0,0,1);}`,{tDepth:e.tDepth,uInvP:e.uInvP,uNF:e.uNF,uRes:{value:new Ft},uP:{value:new zt}}),this.mFog=this.mat(`precision highp sampler3D;
#include <packing>
`+t+Sc+`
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
        gl_FragColor=vec4(S,T);}`,{...It,tDepth:e.tDepth,uInvP:e.uInvP,uNF:e.uNF,uInvV:e.uInvV,uCam:{value:new F},tShadow:{value:null},uShM:{value:new zt},uFogD:{value:.012},uFogH:{value:9},uHaze:{value:9e-4},uAniso:{value:.68}},{STEPS:20}),this.mBlur=this.mat(t+`uniform sampler2D tA;uniform vec2 uRes;void main(){float d0=lin(texture2D(tDepth,vUv).r);vec4 s=vec4(0.);float w=0.;
      for(int y=0;y<4;y++)for(int x=0;x<4;x++){vec2 q=vUv+(vec2(x,y)-1.5)/uRes;float d=lin(texture2D(tDepth,q).r);float k=exp(-abs(d-d0)/(d0*.06+.4)*2.)+.0005;s+=texture2D(tA,q)*k;w+=k;}gl_FragColor=s/w;}`,{tA:{value:null},tDepth:e.tDepth,uInvP:e.uInvP,uNF:e.uNF,uRes:{value:new Ft}}),this.mComp=this.mat(t+`uniform sampler2D tScene,tAO,tFog,tFx;uniform vec2 uHalf;
      vec4 up(sampler2D t,float d0){ // nearest-depth aware upsample
        vec2 q=vUv*uHalf-.5;vec2 f=fract(q);vec2 b=(floor(q)+.5)/uHalf;vec4 s=vec4(0.);float w=0.;
        for(int i=0;i<4;i++){vec2 o=vec2(i&1,i>>1);vec2 u=b+o/uHalf;float d=lin(texture2D(tDepth,u).r);float k=mix(1.-f.x,f.x,o.x)*mix(1.-f.y,f.y,o.y)/(1e-3+abs(d-d0)/d0)+1e-5;s+=texture2D(t,u)*k;w+=k;}return s/w;}
      void main(){float dr=texture2D(tDepth,vUv).r;float d0=lin(dr);vec3 c=texture2D(tScene,vUv).rgb;c=min(c,vec3(400.));float ao=dr>=.99999?1.:up(tAO,d0).r;float lum=dot(c,vec3(.3,.6,.1));
        c*=mix(ao,1.,smoothstep(.5,3.,lum)*.8);vec4 f=up(tFog,d0);c=c*f.a+f.rgb;vec4 p=texture2D(tFx,vUv);c=c*(1.-p.a)+p.rgb;gl_FragColor=vec4(c,d0);}`,{tScene:{value:null},tAO:{value:null},tFog:{value:null},tFx:{value:null},uHalf:{value:new Ft},tDepth:e.tDepth,uInvP:e.uInvP,uNF:e.uNF});let n="uniform float uFocus,uStr;float coc(float d){float c=(d-uFocus)/d;return clamp(c*uStr,-1.,1.);}";this.mDofP=this.mat(`varying vec2 vUv;uniform sampler2D tA;uniform vec2 uPx;${n}void main(){vec3 s=vec3(0.);float w=0.,m=0.;for(int i=0;i<4;i++){vec2 o=vec2(i&1,i>>1)-.5;vec4 c=texture2D(tA,vUv+o*uPx);float k=1./(1.+max(c.r,max(c.g,c.b)));s+=c.rgb*k;w+=k;m+=coc(c.a);}gl_FragColor=vec4(s/w,m*.25);}`,{tA:{value:null},uPx:{value:new Ft},uFocus:{value:50},uStr:{value:0}}),this.mDof=this.mat(`varying vec2 vUv;uniform sampler2D tA;uniform vec2 uPx;uniform float uRad;
      void main(){vec4 c0=texture2D(tA,vUv);vec3 s=c0.rgb;float w=1.;float mx=abs(c0.a);float rad=uRad;
       for(int i=1;i<30;i++){float r=sqrt(float(i)/30.);float a=float(i)*2.39996;vec4 c=texture2D(tA,vUv+vec2(cos(a),sin(a))*r*rad*uPx);float cc=c.a>c0.a?min(abs(c.a),abs(c0.a)*1.5):abs(c.a);float k=smoothstep(r-.12,r+.12,cc);s+=mix(s/w,c.rgb,k);w+=1.;mx=max(mx,k*abs(c.a)*step(c.a,0.));}
       gl_FragColor=vec4(s/w,mx);}`,{tA:{value:null},uPx:{value:new Ft},uRad:{value:9}}),this.mDown=this.mat(`varying vec2 vUv;uniform sampler2D tA;uniform vec2 uPx;uniform float uFirst;
      vec3 S(vec2 o){vec3 c=texture2D(tA,vUv+o*uPx).rgb;return c;}float K(vec3 c){return uFirst>.5?1./(1.+max(c.r,max(c.g,c.b))*.25):1.;}
      void main(){vec3 a=S(vec2(-2,2)),b=S(vec2(0,2)),c=S(vec2(2,2)),d=S(vec2(-2,0)),e=S(vec2(0)),f=S(vec2(2,0)),g=S(vec2(-2,-2)),h=S(vec2(0,-2)),i=S(vec2(2,-2)),j=S(vec2(-1,1)),k=S(vec2(1,1)),l=S(vec2(-1,-1)),m=S(vec2(1,-1));
       vec3 q0=(j+k+l+m)*.25,q1=(a+b+d+e)*.25,q2=(b+c+e+f)*.25,q3=(d+e+g+h)*.25,q4=(e+f+h+i)*.25;float w0=K(q0)*.5,w1=K(q1)*.125,w2=K(q2)*.125,w3=K(q3)*.125,w4=K(q4)*.125;
       vec3 o=(q0*w0+q1*w1+q2*w2+q3*w3+q4*w4)/(w0+w1+w2+w3+w4);if(uFirst>.5){float l0=max(o.r,max(o.g,o.b));o*=smoothstep(.35,1.8,l0);}gl_FragColor=vec4(min(o,vec3(60.)),1.);}`,{tA:{value:null},uPx:{value:new Ft},uFirst:{value:0}}),this.mUp=this.mat("varying vec2 vUv;uniform sampler2D tA;uniform vec2 uPx;uniform float uK;void main(){vec3 s=vec3(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++)s+=texture2D(tA,vUv+vec2(x,y)*uPx).rgb*float((2-abs(x))*(2-abs(y)));gl_FragColor=vec4(s/16.*uK,1.);}",{tA:{value:null},uPx:{value:new Ft},uK:{value:1}}),this.mUp.blending=xn,this.mUp.transparent=!0,this.mFinal=this.mat(`varying vec2 vUv;uniform sampler2D tA,tDof,tBloom;uniform vec2 uPx,uOut;uniform float uTime,uExpo,uDofOn,uSat,uWarm,uVig,uCA,uFade,uHurt,uBars,uFlash,uStorm,uRainLens;
      vec3 aces(vec3 v){v=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*v;vec3 a=v*(v+.0245786)-.000090537,b=v*(.983729*v+.432951)+.238081;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.);}
      vec3 tap(vec2 u){vec4 c=texture2D(tA,u);if(uDofOn>.5){vec4 b=texture2D(tDof,u);c.rgb=mix(c.rgb,b.rgb,smoothstep(.08,.45,b.a));}return c.rgb;}
      float h1(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      void main(){vec2 u=vUv;vec2 c=u-.5;float r2=dot(c,c);
       vec3 col;float ca=uCA*r2*.0042;col.r=tap(u-c*ca).r;vec3 mid=tap(u);col.g=mid.g;col.b=tap(u+c*ca).b;
       vec3 nb=texture2D(tA,u+vec2(uPx.x,0)).rgb+texture2D(tA,u-vec2(uPx.x,0)).rgb+texture2D(tA,u+vec2(0,uPx.y)).rgb+texture2D(tA,u-vec2(0,uPx.y)).rgb;
       if(uDofOn<.5||texture2D(tDof,u).a<.08)col+=clamp((mid-nb*.25)/(1.+mid),-.2,.2)*.35;
       vec3 bl=texture2D(tBloom,u).rgb;col=mix(col,bl,.055)+bl*.045;
       col*=uExpo;col*=mix(1.,smoothstep(.95,.12,r2*1.15),uVig*.75);
       col=aces(col*1.12);
       // grade: cool shadows, amber highlights, gentle S curve
       float l=dot(col,vec3(.2126,.7152,.0722));col=mix(vec3(l),col,uSat);vec3 sh=vec3(.93,1.0,1.10),hi=vec3(1.06,1.0,.91);col*=mix(sh,hi,smoothstep(.04,.62,l+uWarm*.1));
       col=mix(col,col*col*(3.-2.*col),.28);col=max(col+vec3(-.002,.001,.006)*(1.-l),0.);
       col=mix(col,vec3(.35,.02,.0)*(.4+l),uHurt*smoothstep(.06,.5,r2));
       col=pow(col,vec3(1./2.2));float g=h1(gl_FragCoord.xy+fract(uTime)*311.)-.5;col+=g*.028*(1.-l*.6);
       float bar=uBars*max(0.,.5-.5*(uOut.x/uOut.y)/2.39);if(vUv.y<bar||vUv.y>1.-bar)col=vec3(0.);
       gl_FragColor=vec4(col*(1.-uFade),1.);}`,{tA:{value:null},tDof:{value:null},tBloom:{value:null},uPx:{value:new Ft},uOut:{value:new Ft(16,9)},uTime:It.uTime,uExpo:{value:1},uDofOn:{value:0},uSat:{value:1},uWarm:{value:0},uVig:{value:1},uCA:{value:1},uFade:{value:0},uHurt:{value:0},uBars:{value:0},uFlash:It.uFlash,uStorm:It.uStorm,uRainLens:{value:0}})}makeRT(t,e){for(let l of["main","hdr","ao","ao2","fog","fog2","fxr","dA","dB"])this[l]?.dispose();this.bl?.forEach(l=>l.dispose());let n=(l,u,f={})=>{let d=new je(Math.max(1,l|0),Math.max(1,u|0),{type:V0,minFilter:xe,magFilter:xe,depthBuffer:!1,...f});return d.texture.generateMipmaps=!1,d};this.w=t,this.h=e;let i=new ms(t,e,ii);i.minFilter=i.magFilter=Qe,this.main=n(t,e,{depthBuffer:!0,depthTexture:i,samples:this.q>=1?4:0}),this.hdr=n(t,e);let r=Math.ceil(t/2),o=Math.ceil(e/2);this.ao=n(r,o,{type:_n}),this.ao2=n(r,o,{type:_n}),this.fog=n(r,o),this.fog2=n(r,o),this.fxr=n(r,o),this.dA=n(r,o),this.dB=n(r,o),this.bl=[];let a=r,c=o;for(let l=0;l<6;l++)this.bl.push(n(a,c)),a=Math.max(2,a>>1),c=Math.max(2,c>>1);this.U.tDepth.value=i,this.U.uRes.value.set(t,e)}resize(t){let e=innerWidth,n=innerHeight,i=Math.min(devicePixelRatio||1,2),r=e*n*i*i,o=i*Math.min(1,Math.sqrt(this.maxPix/r))*this.scale,a=Math.max(320,Math.round(e*o/4)*4),c=Math.max(180,Math.round(n*o/4)*4),l=Math.round(e*Math.min(i,1.5)),u=Math.round(n*Math.min(i,1.5));(l!==this.ow||u!==this.oh)&&(this.r.setPixelRatio(1),this.r.setSize(l,u,!1),this.ow=l,this.oh=u),(t||a!==this.w||c!==this.h)&&this.makeRT(a,c),this.camera.aspect=e/n,this.camera.updateProjectionMatrix()}pass(t,e,n){this.quad.material=t,this.r.setRenderTarget(e),n&&(this.r.setClearColor(0,0),this.r.clear()),this.r.render(this.qs,this.qc)}frame(t){this.adaptive&&(this.ft=Tt(this.ft,Math.min(t*1e3,60),1.2,t),this.cool=(this.cool||0)-t,this.cool<0&&(this.ft>18.6&&this.scale>.55?(this.scale=Math.max(.55,this.scale*.9),this.resize(),this.cool=1.6):this.ft<13.5&&this.scale<1&&(this.scale=Math.min(1,this.scale*1.06),this.resize(),this.cool=4)))}render(){let t=this.r,e=this.camera,n=this.U,i=t.getContext();t.info.reset();let r=null;this.timer&&this.qry.length<6&&(r=i.createQuery(),i.beginQuery(this.timer.TIME_ELAPSED_EXT,r)),e.updateMatrixWorld();let o=this.sun,a=this.shadowSize,c=o.shadow.camera;c.right!==a&&(c.left=-a,c.right=a,c.top=a*.8,c.bottom=-a*.8,c.near=10,c.far=900,c.updateProjectionMatrix());let l=this.shadowFocus,u=a*2/2048,f=new F(0,1,0).cross(It.uSunDir.value).normalize(),d=It.uSunDir.value.clone().cross(f),h=Math.round(l.dot(f)/u)*u,g=Math.round(l.dot(d)/u)*u,v=l.dot(It.uSunDir.value);o.target.position.copy(f).multiplyScalar(h).addScaledVector(d,g).addScaledVector(It.uSunDir.value,v),o.position.copy(o.target.position).addScaledVector(It.uSunDir.value,420),o.color.copy(It.uSunCol.value),o.intensity=It.uSunI.value*7.5,t.setRenderTarget(this.main),t.setClearColor(0,1),t.clear(),t.render(this.scene,e),n.uInvP.value.copy(e.projectionMatrixInverse),n.uInvV.value.copy(e.matrixWorld),n.uNF.value.set(e.near,e.far);let m=this.ao.width,p=this.ao.height;this.mAO.uniforms.uRes.value.set(m,p),this.mAO.uniforms.uP.value.copy(e.projectionMatrix),this.pass(this.mAO,this.ao),this.mBlur.uniforms.uRes.value.set(m,p),this.mBlur.uniforms.tA.value=this.ao.texture,this.pass(this.mBlur,this.ao2);let x=this.mFog.uniforms;x.uCam.value.copy(e.position),x.tShadow.value=o.shadow.map?.texture,x.uShM.value.copy(o.shadow.matrix),this.pass(this.mFog,this.fog),this.mBlur.uniforms.tA.value=this.fog.texture,this.pass(this.mBlur,this.fog2),t.setRenderTarget(this.fxr),t.setClearColor(0,0),t.clear(),this.fx.children.length&&t.render(this.fx,e);let M=this.mComp.uniforms;M.tScene.value=this.main.texture,M.tAO.value=this.ao2.texture,M.tFog.value=this.fog2.texture,M.tFx.value=this.fxr.texture,M.uHalf.value.set(m,p),this.pass(this.mComp,this.hdr);let b=this.dof.on&&this.dof.strength>.02,C=this.mFinal.uniforms;if(b){let y=this.mDofP.uniforms;y.tA.value=this.hdr.texture,y.uPx.value.set(1/this.w,1/this.h),y.uFocus.value=this.dof.cur,y.uStr.value=this.dof.strength,this.pass(this.mDofP,this.dA);let D=this.mDof.uniforms;D.tA.value=this.dA.texture,D.uPx.value.set(1/m,1/p),D.uRad.value=p*.013,this.pass(this.mDof,this.dB)}let w=this.mDown.uniforms,R=this.hdr;for(let y=0;y<6;y++)w.tA.value=R.texture,w.uPx.value.set(1/R.width,1/R.height),w.uFirst.value=y===0?1:0,this.pass(this.mDown,this.bl[y]),R=this.bl[y];let T=this.mUp.uniforms;for(let y=5;y>0;y--)T.tA.value=this.bl[y].texture,T.uPx.value.set(1/this.bl[y].width,1/this.bl[y].height),T.uK.value=.85,this.pass(this.mUp,this.bl[y-1]);C.tA.value=this.hdr.texture,C.tDof.value=this.dB.texture,C.tBloom.value=this.bl[0].texture,C.uPx.value.set(1/this.w,1/this.h),C.uOut.value.set(this.ow,this.oh),C.uDofOn.value=b?1:0,C.uExpo.value=this.expo;let S=this.grade;for(C.uSat.value=S.sat,C.uWarm.value=S.warm,C.uVig.value=S.vig,C.uCA.value=S.ca,C.uFade.value=S.fade,C.uHurt.value=S.hurt,C.uBars.value=S.bars,this.pass(this.mFinal,null),r&&(i.endQuery(this.timer.TIME_ELAPSED_EXT),this.qry.push(r));this.qry.length&&i.getQueryParameter(this.qry[0],i.QUERY_RESULT_AVAILABLE);){let y=i.getQueryParameter(this.qry[0],i.QUERY_RESULT)/1e6;i.deleteQuery(this.qry.shift()),y>0&&y<500&&(this.gpu=this.gpu?this.gpu*.95+y*.05:y)}}};var no=class{constructor(t){this.e=t;let e=this.W=1536,n=this.H=512;this.strip=0,this.N=12,this.rt=new je(e,n,{type:dn,depthBuffer:!1,minFilter:xe,magFilter:xe,wrapS:yn});let i=`vec3 dirOf(vec2 u){float a=(u.x-.5)*6.28318;float v=u.y*1.15-.15;float e=sign(v)*v*v*1.5707;return vec3(sin(a)*cos(e),sin(e),-cos(a)*cos(e));}
      vec2 uvOf(vec3 d){float a=atan(d.x,-d.z);float e=asin(clamp(d.y,-1.,1.))/1.5707;float v=sign(e)*sqrt(abs(e));return vec2(a/6.28318+.5,(v+.15)/1.15);}`;this.m=new ue({depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",uniforms:{...It,uOpen:{value:0}},fragmentShader:`precision highp sampler3D;varying vec2 vUv;uniform sampler3D tNoise3;uniform float uTime,uStorm,uSunI,uOpen;uniform vec3 uSunDir,uSunCol;${i}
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
        c=c*T+S;gl_FragColor=vec4(c,1.-T);}`}),this.qs=new An,this.q=new Yt(new kn(2,2),this.m),this.q.frustumCulled=!1,this.qs.add(this.q),this.qc=new Hn(-1,1,1,-1,0,1),this.dm=new ue({side:Ge,depthWrite:!1,uniforms:{...It,tSky:{value:this.rt.texture},uGain:{value:1}},vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 vD;uniform sampler2D tSky,tNoise2;uniform float uFlash,uTime,uSunI,uGain;uniform vec3 uFlashPos,uSunDir,uSunCol;${i}
      void main(){vec3 d=normalize(vD);vec2 u=uvOf(d);vec4 c=texture2D(tSky,u,-8.);vec3 o=c.rgb;float s=dot(d,uSunDir);o+=uSunCol*uSunI*smoothstep(.99966,.99985,s)*60.*(1.-c.a);
        if(uFlash>.001){float k=max(dot(d,normalize(uFlashPos-cameraPosition)),0.);float n=texture2D(tNoise2,u*vec2(9.,4.)).r;o+=vec3(.55,.68,1.)*uFlash*c.a*(pow(k,14.)*2.2*(.4+n)+pow(k,3.)*.16+.02);}
        gl_FragColor=vec4(o*uGain,1.);}`}),this.dome=new Yt(new qr(4e3,48,32),this.dm),this.dome.frustumCulled=!1,this.dome.renderOrder=-10,t.scene.add(this.dome),this.pm=new ps(t.r),this.envS=new An;let r=this.dome.clone();r.material=this.dm.clone(),r.material.uniforms={...this.dm.uniforms,uFlash:{value:0},uSunI:{value:0}},this.envS.add(r)}update(t){let e=this.e.r,n=t?1:this.N,i=Math.ceil(this.W/n),r=t?0:this.strip*i;this.strip=(this.strip+1)%this.N,this.rt.scissorTest=!0,this.rt.scissor.set(r,0,i,this.H),e.setRenderTarget(this.rt),e.render(this.qs,this.qc),this.rt.scissorTest=!1,e.setRenderTarget(null)}env(){let t=this.envRT;this.envRT=this.pm.fromScene(this.envS,0,.1,5e3),this.e.scene.environment=this.envRT.texture,t?.dispose()}};var io=class{constructor(t,e,n){let o=(m,p,x,M)=>{let b=Math.sign(m),C=Math.abs(m);return M+b*(C*p+x*Math.pow(Math.max(0,C-.45)/.55,3.2))},a=new Float32Array(410223),c=0;for(let m=0;m<=400;m++)for(let p=0;p<=340;p++){let x=o(p/340*2-1,330,2500,0),M=o(m/400*2-1,420,2700,-210);a[c++]=x,a[c++]=Ze(x,M),a[c++]=M}let l=new Uint32Array(340*400*6);c=0;for(let m=0;m<400;m++)for(let p=0;p<340;p++){let x=m*341+p,M=x+340+1;l[c++]=x,l[c++]=M,l[c++]=x+1,l[c++]=M,l[c++]=M+1,l[c++]=x+1}let u=new Ce;u.setAttribute("position",new Zt(a,3)),u.setIndex(new Zt(l,1)),u.computeVertexNormals();let f=an(new Xe({roughness:.95}),{key:"terrain",uniforms:{tRd:{value:e.d},tRn:{value:e.n},tRa:{value:e.a},tMd:{value:n.d},tMn:{value:n.n},tMa:{value:n.a}},vPars:"varying vec3 vWn;",vBegin:"vWn=normal;",fPars:`varying vec3 vWn;uniform sampler2D tRd,tRn,tRa,tMd,tMn,tMa;vec3 gN;float gR,gA,gPud,gHeat;
       vec3 tri(sampler2D t,vec3 p,vec3 w){return texture2D(t,p.zy).rgb*w.x+texture2D(t,p.xz).rgb*w.y+texture2D(t,p.xy).rgb*w.z;}`,fMap:`{vec3 n=normalize(vWn);vec3 w=pow(abs(n),vec3(5.));w/=w.x+w.y+w.z;float dist=length(wPos-cameraPosition);
        float slope=1.-n.y;float nz=texture2D(tNoise2,wPos.xz*.012).r;float rk=smoothstep(.10,.30,slope+(nz-.5)*.22);
        float farK=smoothstep(60.,320.,dist);
        vec3 p1=wPos*.085,p2=wPos*.014;vec3 rc=mix(tri(tRd,p1,w),tri(tRd,p2,w),.35+.45*farK);float rl=dot(rc,vec3(.33));rc=mix(vec3(rl),rc,.28)*vec3(.92,.96,1.06)*1.05;
        float strat=texture2D(tNoise2,vec2(wPos.y*.022+nz*.35,wPos.x*.0009)).g;rc*=.62+.72*strat;
        vec2 mu=wPos.xz*.16;vec2 mu2=mat2(.8,.6,-.6,.8)*wPos.xz*.037;vec3 mc=mix(texture2D(tMd,mu).rgb,texture2D(tMd,mu2).rgb,.45);mc*=vec3(1.0,.86,.72)*.95;
        float grass=smoothstep(.45,.62,texture2D(tNoise2,wPos.xz*.021+.4).g)*(1.-rk)*smoothstep(60.,130.,abs(wPos.x+30.)+max(0.,-wPos.z-230.));mc=mix(mc,vec3(.085,.09,.045)*(.6+.8*nz),grass*.75);
        vec3 rn=mix(tri(tRn,p1,w),tri(tRn,p2,w),.5+.3*farK)*2.-1.;vec3 mn=mix(texture2D(tMn,mu).rgb,texture2D(tMn,mu2).rgb,.4)*2.-1.;
        vec3 t1=normalize(vec3(n.y,-n.x,0.)+1e-4),t2=cross(t1,n);vec3 nR=normalize(n+(t1*rn.x+t2*rn.y)*1.15);vec3 nM=normalize(n+vec3(mn.x,0.,-mn.y)*.95);
        gN=normalize(mix(nM,nR,rk));vec3 c=mix(mc,rc,rk);gA=mix(texture2D(tMa,mu).r,tri(tRa,p1,w).r,rk);gR=mix(.92,.88,rk);
        float snow=smoothstep(95.,240.,wPos.y+(nz-.5)*120.)*smoothstep(.62,.30,1.-gN.y);c=mix(c,vec3(.62,.68,.78),snow*.92);gR=mix(gR,.6,snow);
        // puddles & rain-wet ground
        float pn=texture2D(tNoise2,wPos.xz*.031+.7).g*.6+texture2D(tMa,mu).r*.0+(1.-texture2D(tMd,mu).g)*.45;gPud=smoothstep(.62,.72,pn+uWet*.13)*(1.-rk)*smoothstep(.06,.015,slope)*(.35+.65*uWet);
        c*=mix(1.,.62,uWet*.8*(1.-snow));gR=mix(gR,.62,uWet*.7);c=mix(c,c*.35,gPud);gR=mix(gR,.05,gPud);gN=normalize(mix(gN,n,gPud*.92));
        if(uWet>.2&&gPud>.05&&dist<70.){vec2 q=wPos.xz*1.3;vec2 ic=floor(q),f=fract(q)-.5;float h=fract(sin(dot(ic,vec2(12.9,78.2)))*4375.5);float t=fract(uTime*1.5+h);float r=length(f+(vec2(h,fract(h*7.))-.5)*.4);gN.xz+=normalize(f+1e-3)*sin((r-t*.5)*40.)*exp(-abs(r-t*.5)*18.)*(1.-t)*.35*gPud;}
        // scorch: r=char, g=time of burn
        gHeat=0.;vec2 bq=(wPos.xz-uBurn.xy)/uBurn.zw;if(all(greaterThan(bq,vec2(0.)))&&all(lessThan(bq,vec2(1.)))){vec4 b=texture2D(tBurn,bq);float bn=texture2D(tNoise2,wPos.xz*.11).g;float ch=smoothstep(.12,.55,b.r*(.55+.9*bn));c=mix(c,vec3(.012,.010,.009),ch*.94);gR=mix(gR,.85,ch);gPud*=1.-ch;
          float age=max(uTime-b.g,0.);float c1=abs(texture2D(tNoise2,wPos.xz*.050).r-.5),c2=abs(texture2D(tNoise2,wPos.xz*.13+.3).g-.5);float cr=smoothstep(.075,.0,c1)*.9+smoothstep(.06,.0,c2)*.7;float ed=b.r*(.30+1.3*texture2D(tNoise2,wPos.xz*.035+.6).g);gHeat=smoothstep(.30,.75,ed)*exp(-age*.17)*(cr*.75+.035+.8*exp(-age*2.2))*(.7+.3*sin(uTime*3.+bn*30.));}
        diffuseColor.rgb=c;}`,fRough:"roughnessFactor=gR;",fNormal:"normal=normalize((viewMatrix*vec4(gN,0.)).xyz);",fEmis:"totalEmissiveRadiance+=vec3(5.5,1.35,.18)*gHeat;",trans:"reflectedLight.indirectDiffuse*=gA;reflectedLight.indirectSpecular*=mix(gA*mix(.45,.08,uWet),1.,gPud);reflectedLight.directSpecular*=mix(mix(.7,.22,uWet),1.,gPud);reflectedLight.indirectDiffuse*=mix(1.,.72,uWet);"});this.mesh=new Yt(u,f),this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,t.scene.add(this.mesh);let d=t.r;this.r=d,this.burn=new je(1024,1280,{type:dn,format:xs,depthBuffer:!1,minFilter:xe,magFilter:xe}),d.setRenderTarget(this.burn),d.setClearColor(0,0),d.clear(),d.setRenderTarget(null),It.tBurn.value=this.burn.texture,this.st=[];let h=this.sm=new ue({depthTest:!1,depthWrite:!1,transparent:!0,blending:Gs,blendEquation:fc,blendSrc:vs,blendDst:vs,uniforms:{uTime:It.uTime},vertexShader:"attribute vec4 aS;attribute float aK;varying vec2 vQ;varying float vK;void main(){vQ=position.xy;vK=aK;gl_Position=vec4((aS.xy+position.xy*aS.zw)*2.-1.,0.,1.);}",fragmentShader:"varying vec2 vQ;varying float vK;uniform float uTime;void main(){float k=smoothstep(1.,.15,length(vQ))*vK;if(k<.02)discard;gl_FragColor=vec4(k,k>.3?uTime:0.,0.,1.);}"}),g=new Cn;g.setAttribute("position",new Zt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),g.setIndex([0,1,2,0,2,3]),this.aS=new on(new Float32Array(256),4),this.aK=new on(new Float32Array(64),1),g.setAttribute("aS",this.aS),g.setAttribute("aK",this.aK),this.ig=g,this.sS=new An;let v=new Yt(g,h);v.frustumCulled=!1,this.sS.add(v),this.sC=new Hn(-1,1,1,-1,0,1)}scorch(t,e,n,i=1){this.st.length<64&&this.st.push([t,e,n,i])}flush(){let t=this.st.length;if(t){for(let e=0;e<t;e++){let[n,i,r,o]=this.st[e];this.aS.setXYZW(e,(n-In.x0)/In.sx,(i-In.z0)/In.sz,r/In.sx,r/In.sz),this.aK.setX(e,o)}this.aS.needsUpdate=this.aK.needsUpdate=!0,this.ig.instanceCount=t,this.st.length=0,this.r.setRenderTarget(this.burn),this.r.render(this.sS,this.sC),this.r.setRenderTarget(null)}}};function Eh(s=1024,t=16){let e=new Float32Array(s*s),n=new Float32Array(s*s),i=14,r=(c,l,u)=>{let f=Math.imul((c%t+t)%t+u*57,374761393)+Math.imul((l%i+i)%i,668265263);return f=Math.imul(f^f>>>13,1274126177),((f^f>>>16)>>>0)/4294967296};for(let c=0;c<s;c++)for(let l=0;l<s;l++){let u=l/s*i,f=c/s*t,d=Math.floor(f),h=-1,g=0;for(let v=d-2;v<=d;v++){let m=(v%2+2)%2*.5,p=Math.floor(u-m);for(let x=p-1;x<=p+1;x++){let M=(f-v-.1*(r(v,x,1)-.5))/1.95;if(M<0||M>1)continue;let b=(u-m-x-.5+.14*(r(v,x,2)-.5))/(.62*(.92+.16*r(v,x,3))),w=(M<.45?1:Math.sqrt(Math.max(0,1-Math.pow((M-.45)/.55,2.1))))-Math.abs(b);if(w<=0)continue;let R=.28+.62*M+.16*(1-b*b)-.14*Math.exp(-w*13)-.1*Math.exp(-Math.pow(b/.09,2))*-1*te(.1,.4,M)*(1-M*.6)+.03*Math.sin(b*24)*te(.3,.9,M);R>h&&(h=R,g=r(v,x,4))}}e[c*s+l]=Math.max(h,0),n[c*s+l]=g}let o=new Uint8Array(s*s*4);for(let c=0;c<s;c++)for(let l=0;l<s;l++){let u=(c*s+l)*4,f=e[c*s+(l+1)%s]-e[c*s+(l+s-1)%s],d=e[(c+1)%s*s+l]-e[(c+s-1)%s*s+l],h=9,g=-f*h,v=-d*h,m=Math.hypot(g,v,1);o[u]=(g/m*.5+.5)*255,o[u+1]=(v/m*.5+.5)*255,o[u+2]=ut(e[c*s+l])*255,o[u+3]=n[c*s+l]*255}let a=new ai(o,s,s,He);return a.wrapS=a.wrapT=yn,a.magFilter=xe,a.minFilter=rn,a.generateMipmaps=!0,a.anisotropy=8,a.needsUpdate=!0,a}function Th(){let s=document.createElement("canvas");s.width=s.height=1024;let t=s.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,1024,1024);let e=qs(77);t.lineCap="round",t.globalCompositeOperation="lighter";let n=(r,o,a,c,l,u)=>{if(u>6||c<.5)return;let f=r,d=o,h=Math.ceil(l/9);for(let g=0;g<h;g++){let v=f+Math.cos(a)*9,m=d+Math.sin(a)*9,p=c*(1-g/h*.5);t.strokeStyle=`rgba(${Math.min(255,60+c*26)|0},0,0,.75)`,t.lineWidth=p,t.beginPath(),t.moveTo(f,d),t.lineTo(v,m),t.stroke(),f=v,d=m,a+=(e()-.5)*.34+(Math.PI/2-a)*.03,e()<.17&&n(f,d,a+(e()<.5?-1:1)*(.35+e()*.7),p*.62,l*(.35+.4*e()),u+1)}};for(let r=0;r<7;r++)n(90+r*140+e()*40,-10,Math.PI/2+(e()-.5)*.5,8.5,900+e()*200,0);for(let r of[0,1])for(let o=0;o<11;o++)n(r?1024:0,o*92+e()*40,r?Math.PI*.8:Math.PI*.2,5,330+e()*200,1);let i=new Gr(s);return i.wrapS=i.wrapT=Os,i.anisotropy=8,i.generateMipmaps=!0,i.minFilter=rn,i}var G0={skarn:{base:[.02,.018,.021],hi:[.075,.03,.022],belly:[.055,.036,.028],horn:[.045,.036,.032],mem:[.04,.01,.008],trans:[1.25,.2,.04],eye:[5.5,1.6,.12],glow:[7,1.5,.16],rough:.4,sheen:[.5,.17,.1]},ilmar:{base:[.075,.125,.19],hi:[.26,.36,.46],belly:[.4,.41,.4],horn:[.36,.3,.2],mem:[.07,.12,.18],trans:[1.15,.8,.52],eye:[.5,2.6,3.8],glow:[.35,2.2,4.6],rough:.34,sheen:[.25,.42,.55]}},wh="varying vec3 vRest,vRestN;varying mat3 vSk;varying vec4 vInfo;varying vec2 vUvW;attribute vec4 aInfo;",$s=class{constructor(t,e,n,i=1){let{head:r,geo:o}=t;this.style=G0[e];let a=this.style;this.head=r,this.group=new Ve,this.scale=i,this.group.scale.setScalar(i),this.bones=[],this.b={},this.rest={};for(let p of r.bones){let x=new oi;x.name=p.name;let M=new F(...p.pos);this.rest[p.name]=M,p.parent>=0?(x.position.copy(M).sub(this.rest[r.bones[p.parent].name]),this.bones[p.parent].add(x)):(x.position.copy(M),this.group.add(x)),this.bones.push(x),this.b[p.name]=x}this.group.updateMatrixWorld(!0);let c=new Mi(this.bones),l=p=>({value:new F(...p)}),u=this.U={tScale:{value:n.scale},tVein:{value:n.vein},cBase:l(a.base),cHi:l(a.hi),cBelly:l(a.belly),cHorn:l(a.horn),cMem:l(a.mem),cTrans:l(a.trans),cEye:l(a.eye),cGlow:l(a.glow),cSheen:l(a.sheen),uGlow:{value:0},uBillow:{value:0},uHit:{value:0},uChar:{value:0}},f="",d="vRest=position;vRestN=normal;vInfo=aInfo;vUvW=uv;vSk=mat3(1.);",h=p=>{p.vertexShader=p.vertexShader.replace("#include <skinnormal_vertex>",`#include <skinnormal_vertex>
#ifdef USE_SKINNING
 vSkT=mat3(skinMatrix);
#endif`).replace("vSk=mat3(1.);","vSk=mat3(normalMatrix)*vSkT;").replace("#include <common>",`#include <common>
mat3 vSkT=mat3(1.);`)},g=an(new Xe({roughness:.5}),{key:"dragonBody",uniforms:u,vPars:wh,vBegin:d,after:h,fPars:`varying vec3 vRest,vRestN;varying mat3 vSk;varying vec4 vInfo;varying vec2 vUvW;uniform sampler2D tScale;uniform vec3 cBase,cHi,cBelly,cHorn,cEye,cGlow,cSheen;uniform float uGlow,uHit,uChar;
       vec3 dN;float dR,dCav;vec3 dE;
       vec4 S1(vec2 q){return texture2D(tScale,q);}
       void scal(vec3 p,vec3 n,vec3 w,float k,out vec3 nn,out float h,out float id){ // scales always point to the tail
         vec4 a=S1(vec2(p.y,-p.z)*k),b=S1(vec2(p.x,-p.z)*k+.37),c=S1(vec2(p.x,p.y)*k+.71);h=a.b*w.x+b.b*w.y+c.b*w.z;id=w.x>w.y?(w.x>w.z?a.a:c.a):(w.y>w.z?b.a:c.a);
         vec2 na=a.rg*2.-1.,nb=b.rg*2.-1.,nc=c.rg*2.-1.;nn=vec3(0.,na.x,-na.y)*w.x+vec3(nb.x,0.,-nb.y)*w.y+vec3(nc.x,nc.y,0.)*w.z;}`,fMap:`{vec3 n=normalize(vRestN);vec3 w=pow(abs(n),vec3(4.));w/=w.x+w.y+w.z;float mt=vInfo.y;dE=vec3(0.);float ao=vInfo.x;
        float skin=step(mt,.12);vec3 nn1,nn2;float h1,h2,i1,i2;float hd=smoothstep(14.8,16.5,vRest.z);
        scal(vRest,n,w,mix(.27,.52,hd),nn1,h1,i1);scal(vRest+3.1,n,w,mix(.085,.17,hd),nn2,h2,i2);
        float back=smoothstep(-.1,.75,n.y)*(1.-smoothstep(7.,13.,abs(vRest.x)));float belly=vInfo.z;
        float scute=0.;vec3 sn=vec3(0.);{float f=fract(vRest.z*1.35);scute=smoothstep(0.,.18,f)*(1.-.35*f);sn=vec3(0.,0.,smoothstep(.16,.0,f)*1.1-.28*f);}
        vec3 pert=mix(nn1*(1.-.4*back)+nn2*(.35+.75*back),sn+nn1*.18,belly);float h=mix(mix(h1,h2,.35+.3*back),scute,belly);
        float mott=texture2D(tNoise2,vRest.xz*.045+vRest.y*.03).r;float mott2=texture2D(tNoise2,vRest.zy*.13).g;
        vec3 c=mix(cBase,cHi,smoothstep(.35,.75,mott)*.55*(1.-back*.5)+i1*.16+pow(max(h,0.),3.)*.22);c=mix(c,cBelly*(.6+.5*mott2),belly*.85);c*=.55+.75*i2*.6+.35*mott2;
        c*=mix(.32,1.12,smoothstep(.15,.85,h));dR=mix(.62,uniformRough,smoothstep(.2,.9,h))+.18*mott2-.06*uWet;dCav=ao*mix(.45,1.,smoothstep(.1,.6,h));dN=normalize(n+pert*1.05);
        if(skin<.5){dN=n;dCav=ao;
          if(mt<.38){float rg=sin(vUvW.y*34.+sin(vUvW.x*6.28)*.6);c=cHorn*(.5+.55*mott2+.22*rg)*mix(1.,2.1,smoothstep(.45,1.,vInfo.z));dR=.42-.12*vInfo.z;dN=normalize(n+vec3(0.,0.,rg*.10));}
          else if(mt<.6){c=vec3(.20,.035,.03)*(.5+mott2);dR=.22;}
          else if(mt<.85){c=mix(vec3(.55,.45,.30),vec3(.32,.20,.10),vInfo.z<.2?.6:0.)*(.6+.4*vInfo.z);dR=.25;}
          else{vec2 e=vUvW;float r=length(e);float sl=abs(e.x)*3.6+pow(abs(e.y),1.4)*.42;float fib=texture2D(tNoise2,vec2(atan(e.y,e.x)*.8,r*.6)).g;c=vec3(.01);float iris=smoothstep(.62,.52,r)*smoothstep(.16,.24,sl);dE=cEye*iris*(.10+.75*fib*fib)*(1.-r*1.1)*step(.5,vInfo.w);dR=.06;dCav=1.;}}
        c=mix(c,vec3(.01),uChar*.8);diffuseColor.rgb=c;
        // furnace glow between the throat scales before and during a breath
        float vein=smoothstep(.55,.12,h1)*(.55+.45*sin(uTime*7.+vRest.z*1.7+mott*9.));dE+=cGlow*uGlow*vInfo.w*skin*(vein*1.5+.05);
        if(mt>.4&&mt<.6)dE+=cGlow*uGlow*.30*smoothstep(20.5,17.2,vRest.z)*(.4+mott2);dE+=vec3(1.4,.9,.5)*uHit*.25*(.3+h);}`.replace("uniformRough",a.rough.toFixed(2)),fRough:"roughnessFactor=clamp(dR,.05,1.);",fNormal:"normal=normalize(vSk*dN);",fEmis:"totalEmissiveRadiance+=dE;",trans:`reflectedLight.indirectDiffuse*=dCav;reflectedLight.indirectSpecular*=dCav*dCav;reflectedLight.directDiffuse*=mix(.55,1.,dCav);reflectedLight.directSpecular*=dCav;
        {float fr=pow(1.-max(dot(normal,normalize(vViewPosition)),0.),4.);vec3 vw=normalize(wPos-cameraPosition);float bk=pow(max(dot(vw,uSunDir),0.),3.);reflectedLight.directSpecular+=cSheen*fr*dCav*(uAmb*2.2+uSunCol*uSunI*bk*2.6*sunHorizon(wPos));}`}),v=an(new Xe({roughness:.5,side:_e}),{key:"dragonWing",uniforms:u,vPars:wh+"uniform float uBillow;",vBegin:d+"{float e=aInfo.w;transformed+=normal*(uBillow*aInfo.x*1.5+e*.16*sin(uTime*9.+position.x*.9+position.z*1.3)+aInfo.x*.05*sin(uTime*5.+position.x*.5));}",after:h,fPars:"varying vec3 vRest,vRestN;varying mat3 vSk;varying vec4 vInfo;varying vec2 vUvW;uniform sampler2D tVein,tScale;uniform vec3 cMem,cTrans,cGlow;uniform float uHit,uChar;vec3 dN;float mThick,mV;",fMap:`{vec2 u=vUvW;vec2 vu=vec2(u.x*.5+vInfo.z*.31,u.y*.98);float v=texture2D(tVein,vu).r;float v2=texture2D(tVein,vu*2.7+.3).r*.5;float nz=texture2D(tNoise2,vRest.xz*.09).r,n2=texture2D(tNoise2,vRest.xz*.32).g;
        mV=clamp(v+v2*.6,0.,1.);float edge=1.-smoothstep(0.,.13,vInfo.y);float tr=smoothstep(.80,1.,u.y);
        float tear=texture2D(tNoise2,vRest.xz*vec2(.21,.17)+3.3).g;if(u.y>.72&&tear*.75+tr*.42>1.0-.05*step(.93,u.y))discard;
        if(tear>.835&&vInfo.y>.3&&u.y>.45)discard;
        mThick=clamp(.30+.55*mV+.55*edge+.28*(nz-.5)-.12*n2+.35*(1.-smoothstep(0.,.2,u.y)),0.,1.);
        diffuseColor.rgb=cMem*(.55+.9*nz)*mix(1.25,.55,mV);
        float wr=sin(u.x*46.+n2*7.)*.09*smoothstep(1.,.2,u.y);float e=1./512.;vec2 g=vec2(texture2D(tVein,vu+vec2(e,0.)).r-v,texture2D(tVein,vu+vec2(0.,e)).r-v);
        dN=normalize(vRestN+vec3(wr+g.x*1.6,0.,g.y*1.6+.10*sin(u.y*30.+nz*9.)));}`,fRough:"roughnessFactor=.66+.2*mV-.12*uWet;",fNormal:"normal=normalize(vSk*dN)*faceDirection;",trans:`{ // light through the skin: strongest looking toward the sun, dark veins and bones stay visible
        vec3 Ls=(viewMatrix*vec4(uSunDir,0.)).xyz;vec3 V=normalize(vViewPosition);float nl=dot(normal,Ls);float back=max(-nl,0.);float fw=pow(max(dot(-V,Ls),0.),5.);float T=exp(-mThick*2.6);
        float sh=1.;
        #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
          sh=getShadow(directionalShadowMap[0],directionalLightShadows[0].shadowMapSize,directionalLightShadows[0].shadowIntensity,-.004,directionalLightShadows[0].shadowRadius,vDirectionalShadowCoord[0]);
        #endif
        vec3 tint=mix(cTrans,cTrans*cTrans*.5,mV);vec3 sun=uSunCol*uSunI*sunHorizon(wPos)*mix(.35,1.,cloudGobo(wPos))*sh;
        reflectedLight.directDiffuse+=tint*T*sun*(back*1.6+fw*back*5.+.07)*(.55+.9*texture2D(tNoise2,vRest.xz*.035).b);
        reflectedLight.indirectDiffuse+=tint*T*uAmb*.55;
        reflectedLight.directDiffuse+=tint*T*uFlash*vec3(.5,.6,.9)*.35;
        for(int i=0;i<6;i++){vec3 L=uLPos[i].xyz-wPos;float d2=dot(L,L);float r=uLPos[i].w;float at=clamp(1.-d2/(r*r),0.,1.);reflectedLight.directDiffuse+=tint*T*uLCol[i]*at*at/(1.+d2*.018)*.5;}
        reflectedLight.directDiffuse+=vec3(1.,.5,.3)*uHit*.1;}`}),m=(p,x)=>{let M=new _i(p,x);return M.bind(c,new zt),M.castShadow=M.receiveShadow=!0,M.frustumCulled=!1,this.group.add(M),M};this.body=m(o.body,g),this.wing=m(o.wing,v),this.body.customDepthMaterial=this.wing.customDepthMaterial=void 0,this.pos=this.group.position,this.vel=new F(0,0,20),this.yaw=0,this.pitch=0,this.roll=0,this.yr=0,this.pr=0,this.yh=[],this.ph=[],this.phase=Math.random()*jt,this.amp=1,this.flapT=1,this.speed=22,this.jaw=0,this.jawT=0,this.glow=0,this.glowT=0,this.hover=0,this.hoverT=0,this.hit=0,this.fold=0,this.foldT=0,this.lookY=0,this.lookP=0,this.look=null,this.beat=0,this.onBeat=null,this.dead=0,this._e=new Fe(0,0,0,"YXZ"),this._v=new F,this._q=new Ie}R(t,e,n,i){this.b[t].rotation.set(e,n,i,"YXZ")}point(t,e,n){let i=this.b[t];return n.set(e[0],e[1],e[2]).sub(this.rest[t]),i.localToWorld(n)}mouth(t){return this.point("jaw",this.head.mouth,t)}seat(t){return this.point("neck0",this.head.seat,t)}fwd(t){let e=Math.cos(this.pitch);return t.set(Math.sin(this.yaw)*e,Math.sin(this.pitch),Math.cos(this.yaw)*e)}steer(t,e,n,i=1){let r=this._v.copy(t).sub(this.pos),o=Math.atan2(r.x,r.z),a=ut(Math.atan2(r.y,Math.hypot(r.x,r.z)),-.8,.7),c=Ye(this.yaw,o),l=.62*i;this.yr=Tt(this.yr,ut(c*1.3,-l,l),2.2,n),this.yaw+=this.yr*n,this.pr=Tt(this.pr,ut((a-this.pitch)*1.5,-.5*i,.5*i),2.4,n),this.pitch+=this.pr*n,this.speed=Tt(this.speed,e,.8,n),this.fwd(this.vel).multiplyScalar(this.speed),this.pos.addScaledVector(this.vel,n)}update(t,e){let n=this,i=te(-.15,.35,n.pitch);n.hover=Tt(n.hover,n.hoverT,1.6,t),n.fold=Tt(n.fold,n.foldT,2.2,t),n.jaw=Tt(n.jaw,n.jawT,7,t),n.glow=Tt(n.glow,n.glowT,n.glowT>n.glow?1.8:3.2,t),n.hit=Math.max(0,n.hit-t*2.5),n.amp=Tt(n.amp,n.flapT,1.1,t);let r=(.4+.1*i+.17*n.hover)*jt*(1-.35*n.fold),o=n.phase,a=1+.42*Math.cos(n.phase-.35);n.phase+=r*a*t;let c=n.phase;Math.floor((c-.2)/jt)!==Math.floor((o-.2)/jt)&&n.amp>.35&&(n.beat=1,n.onBeat&&n.onBeat(n)),n.beat=Math.max(0,n.beat-t*1.8);let l=n.amp*(1-.8*n.fold),u=Math.cos(c),f=Math.cos(c-.62),d=Math.cos(c-1.15),h=Math.cos(c-1.7),g=te(-.2,1,Math.sin(c)),v=Math.max(0,Math.sin(c)),m=Math.max(0,-Math.sin(c))*l;n.roll=Tt(n.roll,ut(-n.yr*1.55,-1.05,1.05),2.6,t),n._e.set(-n.pitch-.62*n.hover,n.yaw,n.roll,"YXZ"),n.group.quaternion.setFromEuler(n._e),n.dead&&(n._e.set(-n.pitch,n.yaw,n.deadRoll,"YXZ"),n.group.quaternion.setFromEuler(n._e)),n.b.root.position.set(0,n.rest.root.y-1.25*Math.cos(c-.5)*l*(.8+.5*n.hover)*.75,0),n.R("root",.045*Math.sin(c-.3)*l,0,0);let p=1-l,x=n.fold;for(let[S,y]of[["L",1],["R",-1]]){let D=n.roll*y*.1,G=.1+.62*u*l+.1*p+D+.05*p*Math.sin(e*.9)+.25*n.hover*u*l,B=.1+.2*m+.95*x-.12*n.hover,Z=-.1*Math.sin(c)*l-.3*n.hover*Math.sin(c)*l;n.R("shoulder"+S,Z,B*y,G*y),n.R("elbow"+S,0,(-.1-.42*m-1.55*x)*y,(-.1+.34*f*l-.16*p)*y),n.R("wrist"+S,.04*d*l,(.08+.5*m+1.75*x)*y,(-.1+.42*d*l-.1*p)*y);for(let U=0;U<4;U++){let z=(U-1.2)*.05,N=x*(-.12+.3*(3-U)/3)+m*.05*(3-U),$=.1+.04*U;n.R(`f${U}0${S}`,0,(-z*.6+N)*y,($*h*l*1.1-.03*p)*y),n.R(`f${U}1${S}`,0,N*.5*y,(.2*Math.cos(c-1.75-.1*U)*l+.05*p-.05)*y),n.R(`f${U}2${S}`,0,0,(.24*Math.cos(c-2.15-.1*U)*l+.09*p-.05)*y)}let I=.07*Math.sin(e*1.3+y);n.R("hip"+S,ct(1.38,.25,n.hover)+I*.6+.07*Math.sin(c-1)*l,0,ct(-.1,.08,n.hover)*y),n.R("knee"+S,ct(-.38,.15,n.hover),0,0),n.R("ankle"+S,ct(-.22,-.15,n.hover)-I,0,0),n.R("foot"+S,ct(.95,.45,n.hover)+.08*Math.sin(c-1.6)*l,0,0),n.R("toe"+S,ct(.35,.55,n.hover),0,0)}n.U.uBillow.value=Tt(n.U.uBillow.value,(.75*v-.45*Math.max(0,-Math.sin(c)))*l+.35*p*(1-x)-.3*x,9,t),n.yh.unshift(n.yaw),n.ph.unshift(n.pitch);let M=Math.ceil(1.9/Math.max(t,.004));n.yh.length>M&&(n.yh.length=M,n.ph.length=M);let b=(S,y)=>S[Math.min(S.length-1,Math.floor(y/Math.max(t,.004)))];n.R("pelvis",.05*Math.sin(c-1)*l+.1*n.hover,0,0),n.R("chest",-.05*Math.sin(c-.6)*l+.05*n.hover,0,0);for(let S=0;S<12;S++){let y=.12*S,D=.12*(S+1),G=ut(Ye(b(n.yh,y),b(n.yh,D)),-.2,.2),B=ut(b(n.ph,D)-b(n.ph,y),-.15,.15);n.R("tail"+S,-B*.9+.052*Math.sin(c-1.5-.42*S)*(.35+l)*(1+S*.05)+.045*n.hover*(S<6?1.2:-.8),G*.95+.035*Math.sin(e*.8-.45*S)*(1+S*.08),0)}let C=n.yr*.55,w=0;if(n.look){let S=n._v.copy(n.look);n.b.neck0.getWorldPosition(n._w||(n._w=new F)),S.sub(n._w),S.applyQuaternion(n._q.copy(n.group.quaternion).invert()),C=ut(Math.atan2(S.x,S.z),-1.75,1.75),w=ut(-Math.atan2(S.y,Math.hypot(S.x,S.z)),-1.2,1.35)}n.lookY=Tt(n.lookY,C,2.6,t),n.lookP=Tt(n.lookP,w,2.6,t);let R=-.035*Math.cos(c-.5)*l,T=[-.2,-.1,0,.08,.12,.1];for(let S=0;S<6;S++)n.R("neck"+S,n.lookP*.125+T[S]*(1-.3*n.hover)*.9+R*.6+.016*Math.sin(e*1.1-S*.6)-n.jaw*.02,n.lookY*.135+.02*Math.sin(e*.7-S*.5),0);n.R("head",n.lookP*.22-.04-n.jaw*.12,n.lookY*.19,n.lookY*-.12),n.R("jaw",.04+n.jaw*.62+.015*Math.sin(e*2.1),0,0),n.U.uGlow.value=n.glow*(.85+.15*Math.sin(e*23)*Math.sin(e*17.3)),n.U.uHit.value=n.hit,n.group.updateMatrixWorld(!0)}};var Te={x:0,z:34,y:73,r:7.6};var bs=[-58,-47,-33,-22,22,33,47,58],cn=class{constructor(){this.p=[],this.n=[],this.a=[],this.i=[]}v(t,e,n){return this.p.push(...t),this.n.push(...e),this.a.push(...n),this.p.length/3-1}quad(t,e,n,i,r,o){let a=[t,e,n,i].map(c=>this.v(c,r,o));this.i.push(a[0],a[1],a[2],a[0],a[2],a[3])}box(t,e,n,i,r,o,a={}){let{ry:c=0,tx:l=1,tz:u=1,inf:f=[1,0,0,Math.random()]}=a,d=Math.cos(c),h=Math.sin(c),g=i/2,v=r/2,m=o/2,p=(M,b,C)=>{let w=b>0?1:0;return M*=g*(w?l:1),C*=m*(w?u:1),[t+M*d+C*h,e+b*v,n-M*h+C*d]},x=(M,b,C)=>[M*d+C*h,b,-M*h+C*d];this.quad(p(-1,-1,1),p(1,-1,1),p(1,1,1),p(-1,1,1),x(0,0,1),f),this.quad(p(1,-1,-1),p(-1,-1,-1),p(-1,1,-1),p(1,1,-1),x(0,0,-1),f),this.quad(p(1,-1,1),p(1,-1,-1),p(1,1,-1),p(1,1,1),x(1,0,0),f),this.quad(p(-1,-1,-1),p(-1,-1,1),p(-1,1,1),p(-1,1,-1),x(-1,0,0),f),this.quad(p(-1,1,1),p(1,1,1),p(1,1,-1),p(-1,1,-1),[0,1,0],f),this.quad(p(-1,-1,-1),p(1,-1,-1),p(1,-1,1),p(-1,-1,1),[0,-1,0],f)}cyl(t,e,n,i,r,o,a={}){let{seg:c=28,cap:l=!0,inf:u=[1,0,0,0],flute:f=0}=a,d=this.p.length/3,h=(r-o)/(i-n||1);for(let g=0;g<=c;g++){let v=g/c*jt,m=Math.cos(v),p=Math.sin(v),x=1+f*Math.cos(v*8),M=[m,h,p],b=Math.hypot(...M);this.v([t+m*r*x,n,e+p*r*x],M.map(C=>C/b),u),this.v([t+m*o*x,i,e+p*o*x],M.map(C=>C/b),u)}for(let g=0;g<c;g++){let v=d+g*2;this.i.push(v,v+1,v+2,v+2,v+1,v+3)}if(l&&o>.05){let g=this.v([t,i,e],[0,1,0],u);for(let v=0;v<=c;v++){let m=v/c*jt;this.v([t+Math.cos(m)*o,i,e+Math.sin(m)*o],[0,1,0],u)}for(let v=0;v<c;v++)this.i.push(g,g+2+v,g+1+v)}if(l&&r>o+0||a.under){let g=this.v([t,n,e],[0,-1,0],u);for(let v=0;v<=c;v++){let m=v/c*jt;this.v([t+Math.cos(m)*r,n,e+Math.sin(m)*r],[0,-1,0],u)}for(let v=0;v<c;v++)this.i.push(g,g+1+v,g+2+v)}}geo(){let t=new Ce;return t.setAttribute("position",new be(this.p,3)),t.setAttribute("normal",new be(this.n,3)),t.setAttribute("aInfo",new be(this.a,4)),t.setIndex(this.i),t}};function ki(s,t={}){return an(new Xe({roughness:.8,metalness:0}),{key:"tri"+(t.key||""),uniforms:{tD:{value:s.d},tN:{value:s.n},tA:{value:s.a},...t.uniforms||{}},vPars:"attribute vec4 aInfo;varying vec4 vI;varying vec3 vLp,vWn;"+(t.vPars||""),vBegin:(t.local?"vLp=position;vWn=normal;":"vLp=(modelMatrix*vec4(position,1.)).xyz;vWn=mat3(modelMatrix)*normal;")+"vI=aInfo;"+(t.vBegin||""),fPars:`varying vec4 vI;varying vec3 vLp,vWn;uniform sampler2D tD,tN,tA;vec3 gN;float gR,gA;vec3 gE;${t.local?"uniform mat3 normalMatrix;":""}`+(t.fPars||""),fMap:`{vec3 n=normalize(vWn);vec3 w=pow(abs(n),vec3(8.));w/=w.x+w.y+w.z;vec3 p=vLp*${(t.scale||.2).toFixed(3)};${t.swap?"p=p.zyx;w=w.zyx;n=n.zyx;":""}
      vec2 ua=p.zy,ub=p.xz,uc=p.xy;vec3 c=texture2D(tD,ua).rgb*w.x+texture2D(tD,ub).rgb*w.y+texture2D(tD,uc).rgb*w.z;vec3 na=texture2D(tN,ua).rgb*2.-1.,nb=texture2D(tN,ub).rgb*2.-1.,nc=texture2D(tN,uc).rgb*2.-1.;
      vec3 a=texture2D(tA,ua).rgb*w.x+texture2D(tA,ub).rgb*w.y+texture2D(tA,uc).rgb*w.z;gA=a.r;gR=a.g;gE=vec3(0.);
      gN=normalize(n+(vec3(0.,na.y,na.x)*w.x+vec3(nb.x,0.,-nb.y)*w.y+vec3(nc.x,nc.y,0.)*w.z)*${(t.bump||1).toFixed(2)});${t.swap?"gN=gN.zyx;n=n.zyx;":""}
      float m1=texture2D(tNoise2,vLp.xz*.021+vLp.y*.017).r,m2=texture2D(tNoise2,vec2(vLp.x+vLp.z,vLp.y*.11)*.13).g;${t.color||""}
      vec2 bq=(wPos.xz-uBurn.xy)/uBurn.zw;if(all(greaterThan(bq,vec2(0.)))&&all(lessThan(bq,vec2(1.)))){float ch=smoothstep(.15,.6,texture2D(tBurn,bq).r)*${(t.burn??.75).toFixed(2)};c*=1.-ch*.85;}
      c*=mix(1.,.7,uWet);gR=mix(gR,.32,uWet*.6);diffuseColor.rgb=c;}`,fRough:"roughnessFactor=gR;"+(t.fRough||""),fNormal:t.local?"normal=normalize(normalMatrix*gN);":"normal=normalize((viewMatrix*vec4(gN,0.)).xyz);",fEmis:"totalEmissiveRadiance+=gE;",trans:"reflectedLight.indirectDiffuse*=gA;reflectedLight.indirectSpecular*=gA*gA;",after:t.after})}var so=class{constructor(t,e){this.group=new Ve,t.scene.add(this.group);let n=qs(5),i=new cn,r=new cn,o=new cn,a=new cn;this.fires=[],this.stand=[];let c=()=>[1,0,0,n()],l=[1,1,1,0],u=[1,.5,0,0],f=[1,.25,0,0],d=(I,U,z,N,$=2.2,Q=.35,lt=!1)=>{i.box(I,U,z,Q,$,.3,{ry:N,inf:lt?l:f}),i.box(I,U-$/2-.18,z,Q+.7,.3,.55,{ry:N,inf:c()}),i.box(I,U+$/2+.2,z,Q+.7,.36,.55,{ry:N,inf:c()})},h=(I,U,z,N,$,Q)=>{let lt=Math.hypot(z-I,N-U),bt=Math.round(lt/2.5),at=-Math.atan2(N-U,z-I);for(let W=0;W<bt;W++){let et=(W+.5)/bt,rt=ct(I,z,et),it=ct(U,N,et)+Q;i.box(rt,$+1,it,1.45,2,.85,{ry:at,inf:c()}),i.box(rt,$+2.08,it,1.62,.22,1.05,{ry:at,inf:c()})}i.box((I+z)/2,$+.45,(U+N)/2+Q,lt,.9,.8,{ry:at,inf:c()})},g=(I,U,z,N,$,Q={})=>{i.cyl(I,U,N-8,N+4,z*1.32,z*1.06),i.cyl(I,U,N+4,$,z*1.06,z*.98);for(let at of[N+4,ct(N,$,.55),$-2.6])i.cyl(I,U,at-.22,at+.28,z*1.1,z*1.1);let lt=Math.round(z*5);for(let at=0;at<lt;at++){let W=at/lt*jt;i.box(I+Math.cos(W)*(z+.45),$-.9,U+Math.sin(W)*(z+.45),.55,1.7,1.3,{ry:-W+Math.PI/2,tz:1,inf:c()})}i.cyl(I,U,$,$+.6,z+1.05,z+1.05,{under:!0});let bt=Math.round(z*2.3);if(!Q.noMerlon)for(let at=0;at<bt;at++){let W=at/bt*jt;i.box(I+Math.cos(W)*(z+.6),$+1.6,U+Math.sin(W)*(z+.6),1.35,2.1,.75,{ry:-W+Math.PI/2,inf:c()}),i.box(I+Math.cos(W)*(z+.6),$+2.75,U+Math.sin(W)*(z+.6),1.5,.2,.95,{ry:-W+Math.PI/2,inf:c()})}if(!Q.noMerlon)for(let at=0;at<bt;at++){let W=(at+.5)/bt*jt;i.box(I+Math.cos(W)*(z+.6),$+.95,U+Math.sin(W)*(z+.6),1.5,.8,.6,{ry:-W+Math.PI/2,inf:c()})}for(let at=0;at<(Q.win??3);at++)for(let W=0;W<5;W++){let et=-Math.PI/2+(W-2)*.75+at%2*.3,rt=ct(N+8,$-6,(at+.5)/(Q.win??3));d(I+Math.cos(et)*(z*1.01),rt,U+Math.sin(et)*(z*1.01),-et+Math.PI/2,2.1,.42,n()<.45)}if(Q.roof){let at=$+.6;i.cyl(I,U,at,at+3.6,z*.8,z*.78);for(let W=0;W<8;W++){let et=W/8*jt;d(I+Math.cos(et)*z*.79,at+2,U+Math.sin(et)*z*.79,-et+Math.PI/2,1.9,.6,!0)}r.cyl(I,U,at+3.4,at+3.4+Q.roof,z*1.08,.12,{seg:24,under:!0}),r.cyl(I,U,at+3.1,at+3.5,z*1.14,z*1.08,{seg:24,under:!0}),i.cyl(I,U,at+3+Q.roof,at+5+Q.roof,.14,.05,{seg:6,inf:u}),i.cyl(I,U,at+3.4+Q.roof,at+3.9+Q.roof,.34,.34,{seg:8,inf:u,under:!0}),this.flags.push([I,at+5+Q.roof,U])}};this.flags=[];let v=(I,U)=>{let z=(I+U)/2,N=Math.abs(U-I);i.box(z,11,.2,N,28,6.2,{inf:c()}),i.box(z,5,-3.4,N,14,2.4,{tz:.1,inf:c()}),i.box(z,20.6,-3.1,N,.5,.5,{inf:c()}),i.box(z,13.5,-2.98,N,.35,.4,{inf:c()}),i.box(z,24.3,-3.35,N,1.8,1.7,{inf:c()});for(let $=I+.8;$<U;$+=1.5)i.box($,22.8,-3.45,.55,1.5,1.2,{inf:c()});h(I,-3.75,U,-3.75,25.2,0),i.box(z,25.5,3,N,.7,.4,{inf:c()});for(let $=I+7;$<U-3;$+=13)i.box($,9,-4.1,2.2,22,2.6,{tz:.35,inf:c()}),i.box($,20.2,-3.6,2.5,.5,1.6,{inf:c()});for(let $=I+3.4;$<U-2;$+=6.5)d($,17,-2.95,0,2.4,.36,!1)};v(-88,-16),v(16,88);for(let I of[1,-1])g(I*42,-1.5,6.4,5,32,{roof:13}),g(I*74,-1,6.8,6,35,{roof:14}),g(I*12.5,-3,6.2,5,33.5,{win:3});i.box(0,24.5,-.5,15,9.5,9.5,{inf:c()}),h(-6.5,-5.4,6.5,-5.4,29.2,0),i.box(0,28.6,-5,14,1.2,1.2,{inf:c()});for(let I=0;I<=14;I++){let U=I/14*Math.PI,z=5.1;i.box(Math.cos(U)*z,14.6+Math.sin(U)*z*1.05,-5.35,1.15,1.7,1,{ry:0,inf:c()})}for(let I=0;I<9;I++){let U=-6+I*1.5,z=14.6+Math.sqrt(Math.max(0,27-U*U))*1.02;i.box(U,(z+20.5)/2,-4.4,1.6,Math.max(.2,20.5-z),1.4,{inf:c()})}for(let I of[1,-1])i.box(I*5.9,9.5,-5.2,1.8,11.5,1.5,{inf:c()});o.box(0,10.5,-2.2,10.6,19,.6,{inf:[1,0,0,0]});for(let I=0;I<8;I++)i.box(-4.6+I*1.31,11.5,-3.3,.22,17,.22,{inf:f});for(let I=0;I<8;I++)i.box(0,5.5+I*1.7,-3.3,10,.2,.2,{inf:f});i.box(0,25,-5.5,4.2,4.2,.5,{ry:0,inf:c()}),i.cyl(0,-5.6,23.2,26.8,.18,.18,{inf:u}),i.box(0,25,-5.9,.5,3.4,.25,{inf:u}),i.box(0,25.6,-5.9,2.4,.4,.25,{inf:u}),i.box(0,24.4,-5.9,1.3,.4,.25,{inf:u}),i.box(0,8,66,96,20,44,{inf:c()});for(let I=-44;I<=44;I+=8)i.box(I,9,43.6,2,19,2,{tz:.5,inf:c()});h(-47,44.2,47,44.2,18,0),i.box(0,30,72,40,26,24,{inf:c()});for(let I=0;I<7;I++){let U=-18+I*6;if(i.box(U,29,59.2,1.6,24,2.4,{tz:.4,inf:c()}),I<6){let z=U+3;i.box(z,32,59.9,2.3,9,.3,{inf:l}),i.box(z,36.9,59.8,1.6,1.2,.3,{inf:l});for(let N of[-1,0,1])i.box(z+N*.75,32,59.7,.12,9.4,.3,{inf:c()});i.box(z,32,59.7,2.4,.14,.3,{inf:c()}),i.box(z,27.3,59.5,3,.4,1,{inf:c()})}}{let I=[[-21,43,59],[21,43,59],[21,43,85],[-21,43,85]],U=[-21,58,72],z=[21,58,72],N=[0,.655,-.755],$=[0,.655,.755];r.quad(I[1],I[0],U,z,N,[1,0,0,0]),r.quad(I[3],I[2],z,U,$,[1,0,0,0]);for(let Q of[-20,20]){i.v;let lt=i.v([Q,43,60],[Math.sign(Q),0,0],c()),bt=i.v([Q,43,84],[Math.sign(Q),0,0],c()),at=i.v([Q,57,72],[Math.sign(Q),0,0],c());Q>0?i.i.push(lt,at,bt):i.i.push(lt,bt,at)}}h(-20,59,20,59,43,0),g(-25,60,5.6,18,52,{roof:17,win:4}),g(25,60,5.6,18,52,{roof:17,win:4}),g(-40,56,5,18,38,{roof:12}),g(40,56,5,18,38,{roof:12}),g(-14,86,6,18,66,{roof:20,win:5}),g(14,86,6,18,60,{roof:20,win:5});for(let I of[1,-1]){i.box(I*62,12,30,16,16,24,{inf:c()});let U=[I*.6,.8,0];r.box(I*62,22.6,30,18,6,26,{tx:.05,inf:[1,0,0,0]})}let m=Te.x,p=Te.z,x=Te.y;i.cyl(m,p,-2,14,9.6,7.2),i.cyl(m,p,14,62,7,5,{flute:.035,seg:48}),i.cyl(m,p,62,70.5,5,8.2,{seg:48}),i.cyl(m,p,70.5,x,8.5,8.5,{seg:48,under:!0});for(let I of[14,26,38,50,61])i.cyl(m,p,I-.3,I+.4,ct(7.5,5.5,(I-14)/47),ct(7.5,5.5,(I-14)/47),{under:!0});for(let I=0;I<8;I++){let U=I/8*jt+.39;for(let z=0;z<4;z++){let N=20+z*12,$=ct(7,5,(N-14)/48);d(m+Math.cos(U)*$,N,p+Math.sin(U)*$,-U+Math.PI/2,3,.5,n()<.6)}for(let z=0;z<5;z++)i.box(m+Math.cos(U)*(5.2+z*.75),62.8+z*1.6,p+Math.sin(U)*(5.2+z*.75),.6,2.6,1.4,{ry:-U,inf:c()})}for(let I=0;I<26;I++){let U=I/26*jt;i.box(m+Math.cos(U)*8.1,x+.42,p+Math.sin(U)*8.1,1.4,.84,.6,{ry:-U+Math.PI/2,inf:c()})}i.cyl(m,p,x+.84,x+.98,8.5,8.5,{cap:!1,seg:48});for(let I=0;I<6;I++){let U=(I+.5)/6*jt+Math.PI/2;if(Math.sin(U)<-.6)continue;let z=m+Math.cos(U)*8.1,N=p+Math.sin(U)*8.1;i.box(z,x+2.6,N,.9,5.2,.9,{ry:-U,tx:.7,tz:.7,inf:c()}),i.cyl(z,N,x+5.1,x+7.6,.5,.02,{seg:8}),i.cyl(z,N,x+7.4,x+8.2,.08,.02,{seg:6,inf:u})}for(let I=0;I<3;I++)i.cyl(m,p,x+.005+I*.004,x+.02+I*.004,[5.6,5.3,2.4][I],[5.6,5.3,2.4][I],{seg:48,inf:I%2?c():u});for(let I of[-82,-66,-50,-34,-20,20,34,50,66,82])this.fires.push([I,26.8,.8,1]);for(let I of[1,-1])this.fires.push([I*12.5,35.2,-3,1.5]),this.fires.push([I*7.4,13,-7.4,1.1]),this.fires.push([I*6,x+1.5,p+3,.8]);for(let[I,U,z,N]of this.fires)i.cyl(I,z,U-1.2,U-.4,.18*N,.3*N,{seg:8,inf:f}),i.cyl(I,z,U-.45,U,.35*N,.7*N,{seg:10,inf:f});for(let I=0;I<90;I++){let U=-80+n()*160,z=-6.2-n()*3;if(Math.abs(U)<9)continue;let N=.4+n()*1.3;i.box(U,Bt(U,z)+N*.2,z,N*1.4,N,N,{ry:n()*3,tx:.7,tz:.8,inf:c()})}let M=ki(e.stone,{key:"stone",scale:.155,bump:1.15,color:`float ty=vI.y;float l=dot(c,vec3(.33));c=mix(vec3(l),c,.45)*vec3(1.42,1.43,1.47);c=pow(c,vec3(.86));c*=.80+.34*m1;c*=mix(1.,.55+.6*m2,.55);
       c*=mix(vec3(.55,.56,.50),vec3(1.),smoothstep(2.,15.,vLp.y+m1*8.));c=min(c,vec3(.86));gR=.55+.35*gR;
       if(ty>.9){float f=.85+.15*sin(uTime*7.+vLp.x*3.1)*sin(uTime*4.3+vLp.y);c=vec3(.1,.05,.02);gE=vec3(3.4,1.45,.38)*f*(.6+.6*m2);gR=.3;}else if(ty>.4){c=vec3(.75,.50,.18);gR=.3;}else if(ty>.2){c=vec3(.022);gR=.7;}`}),b=(I,U)=>{let z=new Yt(I.geo(),U);return z.castShadow=z.receiveShadow=!0,this.group.add(z),z};b(i,M),b(r,ki(e.slate,{key:"slate",scale:.17,bump:1.2,color:"c*=vec3(.42,.50,.66)*(.7+.6*m1);gR*=.8;"})),b(o,ki(e.wood,{key:"wood",scale:.22,color:"c*=.9;"})),this.ladders=new Ve;let C=new cn;for(let I of bs){let U=Bt(I,-9)-.3;for(let z of[-.5,.5])for(let $=0;$<10;$++){let Q=($+.5)/10;C.box(I+z,ct(U,26.2,Q),ct(-9,-4.6,Q),.16,(26.2-U)/10*1.06,.2,{inf:[1,0,0,0]})}for(let z=0;z<30;z++){let N=(z+.5)/30;C.box(I,ct(U,26.2,N),ct(-9,-4.6,N),1.1,.1,.12,{inf:[1,0,0,0]})}}this.ladder=b(C,ki(e.wood,{key:"wood",scale:.22,color:"c*=.9;"})),this.ladder.visible=!1;let w=an(new Xe({roughness:.85,side:_e}),{key:"banner",vPars:"attribute vec4 aB;varying vec2 vB;varying float vK;",vBegin:"{vB=uv;vK=aB.w;float free=aB.w>.5?uv.x:1.-uv.y;float t=uTime*(aB.w>.5?7.:2.2)+aB.x*3.;float a=free*free*(aB.w>.5?.55:.8);transformed+=vec3(aB.w>.5?0.:sin(t*.7+uv.y*5.)*.22*free,aB.w>.5?sin(t+uv.x*8.)*.3*free-free*free*.6:0.,sin(t+uv.y*4.+uv.x*(aB.w>.5?9.:3.))*a);}",fPars:"varying vec2 vB;varying float vK;",fMap:"{vec2 q=vB;vec3 c=mix(vec3(.055,.13,.30),vec3(.75,.76,.80),step(abs(q.x-.5),.27));vec2 e=vec2((q.x-.5)*1.,(q.y-.62)*(vK>.5?.5:3.2));float flame=length(e*vec2(1.6,1.)+vec2(.0,.02))-.13+.05*sin(atan(e.x,e.y)*6.);if(vK<.5&&flame<0.)c=vec3(.80,.52,.14);if(vK<.5&&abs(length(e*vec2(1.6,1.))-.24)<.018)c=vec3(.80,.52,.14);if(abs(q.x-.5)>.44)c=vec3(.70,.46,.14);if(vK<.5&&q.y<.12*abs(sin(q.x*9.42+1.57))*1.2)discard;diffuseColor.rgb=c*mix(1.,.6,uWet);}",trans:"reflectedLight.directDiffuse+=diffuseColor.rgb*uSunCol*uSunI*max(-dot(normal,(viewMatrix*vec4(uSunDir,0.)).xyz),0.)*.5;"}),R=[],T=[],S=[],y=[],D=[],G=(I,U,z,N,$,Q)=>{let lt=R.length/3,bt=Math.random()*9,at=Q?12:4,W=Q?3:14;for(let et=0;et<=W;et++)for(let rt=0;rt<=at;rt++){let it=rt/at,Mt=et/W;R.push(Q?I+it*N:I+(it-.5)*N,U-$*(1-Mt)*(Q?1-it*.8:1)-(Q?$*.4*it*0:0),z),T.push(0,0,-1),S.push(it,Mt),y.push(bt,0,0,Q?1:0)}for(let et=0;et<W;et++)for(let rt=0;rt<at;rt++){let it=lt+et*(at+1)+rt,Mt=it+at+1;D.push(it,Mt,it+1,Mt,Mt+1,it+1)}};for(let I of[1,-1]){for(let U of[26,53,64])G(I*U,20.2,-4.9,3.4,11,0);G(I*12.5,27,-10.1,3.6,14,0),G(I*42,24,-8.8,3.2,11,0),G(I*11,41,58,3,13,0)}for(let[I,U,z]of this.flags)G(I,U,z,4.6,1.7,1);let B=new Ce;B.setAttribute("position",new be(R,3)),B.setAttribute("normal",new be(T,3)),B.setAttribute("uv",new be(S,2)),B.setAttribute("aB",new be(y,4)),B.setIndex(D);let Z=new Yt(B,w);Z.receiveShadow=!0,Z.castShadow=!0,Z.frustumCulled=!1,this.group.add(Z),this.group.traverse(I=>{I.isMesh&&(I.frustumCulled=!1)}),this.B=cn}};var Ss=16384,ro=class{constructor(t){this.e=t;let e=this.g=new Cn;e.setAttribute("position",new Zt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),e.setIndex([0,1,2,0,2,3]);let n=l=>{let u=new on(new Float32Array(Ss*l),l);return u.setUsage(Si),u};this.a=n(4),this.b=n(4),this.c=n(4),this.d=n(4);for(let l=0;l<Ss;l++)this.a.array[l*4+3]=-1e4;e.setAttribute("a",this.a),e.setAttribute("b",this.b),e.setAttribute("c",this.c),e.setAttribute("d",this.d),e.instanceCount=Ss,this.head=0,this.from=0,this.dirty=0;let i=l=>`attribute vec4 a,b,c,d;uniform float uTime;varying vec2 vQ;varying vec4 vM;varying vec3 vC;varying float vZ;varying float vF;uniform vec3 uWind;uniform float uAsp;
      // a: pos,birth  b: vel,life  c: size0,size1,type,seed  d: colour,drag
      void main(){float t=(uTime-a.w)/b.w;float ty=c.z;bool mine=${l?"(ty<2.5||ty>5.5)":"(ty>2.5&&ty<5.5)"};if(t<0.||t>=1.||!mine){gl_Position=vec4(2.,2.,2.,1.);return;}
        float s=t*b.w;float k=max(d.w,.01);float dr=(1.-exp(-k*s))/k;vec3 p=a.xyz+b.xyz*dr;float sd=c.w*37.;
        float grav=ty<.5?3.2:ty<1.5?1.7:ty<2.5?-.4:ty<3.5?-9.8:ty<4.5?1.2:ty<5.5?.3:0.;p.y+=grav*(ty<3.5&&ty>2.5?s*s*.5:s*s*.5/(1.+s*.6));
        float tb=ty<2.5?.55:ty<3.5?.05:1.1;p+=vec3(sin(s*1.7+sd),sin(s*1.3+sd*1.7)*.5,cos(s*1.5+sd*2.3))*tb*s*(ty<4.5&&ty>3.5?1.3:.8);p+=uWind*s*(ty<1.5||ty>5.5?.9:ty>3.5?1.:.15)*min(s*.4,1.);
        vec4 mv=viewMatrix*vec4(p,1.);float sz=mix(c.x,c.y,ty<.5?1.-pow(1.-t,2.2):ty<2.5||ty>5.5?1.-pow(1.-t,2.):t);vec2 q=position.xy;
        if(ty>2.5&&ty<4.5){vec3 v=b.xyz*exp(-k*s)+vec3(0.,ty<3.5?-9.8*s:1.2,0.)+vec3(cos(s*1.7+sd),0.,sin(s*1.5+sd))*tb*1.7;vec3 vv=(viewMatrix*vec4(v,0.)).xyz;float l=length(vv.xy);vec2 dn=l>.01?vv.xy/l:vec2(0.,1.);float st=sz+l*(ty<3.5?.022:.012);mv.xy+=dn*q.y*st+vec2(-dn.y,dn.x)*q.x*sz;}
        else{float r=sd+s*(fract(sd)-.5)*(ty<.5?2.2:.7);mv.xy+=mat2(cos(r),sin(r),-sin(r),cos(r))*q*sz;}
        vQ=q;vM=vec4(t,ty,c.w,sz);vC=d.rgb;vZ=-mv.z;vF=exp(-vZ*.0011);gl_Position=projectionMatrix*mv;}`,r={...It,uWind:{value:new F(1.6,0,1.2)},tDepth:t.U.tDepth,uNF:t.U.uNF,uHalf:{value:new Ft}};this.U=r;let o={transparent:!0,depthWrite:!1,blending:Gs,blendSrc:vs,blendDst:Bs,blendEquation:jn};this.mS=new ue({...o,depthTest:!1,uniforms:r,vertexShader:i(!0),fragmentShader:`varying vec2 vQ;varying vec4 vM;varying vec3 vC;varying float vZ,vF;uniform sampler2D tDepth,tNoise2;uniform vec2 uNF,uHalf;uniform float uTime,uSunI,uFlash,uStorm;uniform vec3 uSunCol,uAmb,uSunDir;uniform vec4 uLPos[6];uniform vec3 uLCol[6];
      void main(){float d=texture2D(tDepth,gl_FragCoord.xy/uHalf).r;float z=uNF.x*uNF.y/(uNF.y-d*(uNF.y-uNF.x));float sf=clamp((z-vZ)/(vM.w*.45+.05),0.,1.)*smoothstep(.4,2.,vZ);if(sf<=0.)discard;
        float t=vM.x,r=length(vQ);float sd=vM.z;vec2 u=vQ*.23+vec2(sd*7.3,sd*3.1);float n=texture2D(tNoise2,u+vec2(0.,-t*.22)).r,n2=texture2D(tNoise2,u*2.3+vec2(t*.1,-t*.35)).g;float nn=n*.6+n2*.4;
        if(vM.y<.5){float body=smoothstep(1.,.15,r);float er=smoothstep(t*.95-.12,t*.95+.32,nn*1.05*body+.12*(1.-t));float heat=clamp(body*nn*2.1*(1.05-t*.95),0.,1.35);
          vec3 c=mix(vec3(1.4,.10,.01),vec3(5.2,1.35,.16),smoothstep(.08,.5,heat));c=mix(c,vec3(9.5,5.6,2.0),smoothstep(.55,1.15,heat));c*=vC;float al=er*body*sf;float sm=smoothstep(.45,1.,t);c=mix(c,vec3(.10,.055,.04),sm*.8);
          gl_FragColor=vec4(c*al*vF*.85*smoothstep(1.5,26.,vZ+4.),al*mix(.30,.46,sm));}
        else{float body=smoothstep(1.,.35,r+(nn-.5)*.95);float al=body*smoothstep(vM.y<1.5?.05:0.,vM.y<1.5?.34:.10,t)*pow(1.-t,1.25)*sf*(vM.y<1.5?.38:vM.y<2.5?.45:.26);
          vec3 nr=normalize(vec3(vQ+(vec2(n,n2)-.5)*1.3,sqrt(max(0.,1.-r*r))+.25));vec3 ls=normalize((viewMatrix*vec4(uSunDir,0.)).xyz);float dl=clamp(dot(nr,ls)*.5+.42,0.,1.);
          vec3 L=uAmb*1.25+uSunCol*uSunI*dl*.75+vec3(.6,.72,1.)*uFlash*.5;if(vM.y<1.5)L*=3.1;vec3 c=vC*L;if(vM.y<1.5)c+=vec3(1.7,.42,.06)*exp(-t*9.)*body*.8;gl_FragColor=vec4(c*al,al);}
      }`}),this.mH=new ue({...o,depthTest:!0,uniforms:r,vertexShader:i(!1),fragmentShader:`varying vec2 vQ;varying vec4 vM;varying vec3 vC;varying float vZ,vF;uniform float uTime;
      void main(){float t=vM.x;float r=length(vQ);float a;if(vM.y<4.5){a=smoothstep(1.,.0,abs(vQ.x))*smoothstep(1.,.3,abs(vQ.y));a*=(1.-t)*(vM.y>3.5?.65+.6*sin(uTime*24.+vM.z*90.):1.);}else{a=exp(-r*r*5.)-.0067;a=max(a,0.)*sin(3.14159*min(t*1.4+.12,1.))*(.8+.35*sin(uTime*17.+vM.z*77.));}
        gl_FragColor=vec4(vC*max(a,0.)*vF,0.);}`});let a=new Yt(e,this.mS),c=new Yt(e,this.mH);a.frustumCulled=c.frustumCulled=!1,c.renderOrder=20,t.fx.add(a),t.scene.add(c)}emit(t,e,n,i,r,o,a,c,l,u,f=1,d=1,h=1,g=.8){let v=this.head,m=v*4;this.head=(v+1)%Ss,this.dirty++;let p=this.a.array,x=this.b.array,M=this.c.array,b=this.d.array;p[m]=e,p[m+1]=n,p[m+2]=i,p[m+3]=It.uTime.value-(this.back||0),x[m]=r,x[m+1]=o,x[m+2]=a,x[m+3]=c,M[m]=l,M[m+1]=u,M[m+2]=t,M[m+3]=Math.random(),b[m]=f,b[m+1]=d,b[m+2]=h,b[m+3]=g}burst(t,e,n,i,r,o,a,c,{up:l=0,drag:u=1,spread:f=.3,flat:d=1}={}){for(let h=0;h<n;h++){let g=Math.random()*jt,v=Math.random()*2-1,m=Math.sqrt(1-v*v),p=i*(.35+.65*Math.random()),x=Math.cos(g)*m,M=v*d,b=Math.sin(g)*m;this.emit(t,e.x+x*f,e.y+Math.abs(M)*f,e.z+b*f,x*p,M*p+l*(.5+Math.random()),b*p,r*(.6+.6*Math.random()),o*(.7+.6*Math.random()),a*(.7+.6*Math.random()),c[0],c[1],c[2],u)}}flush(){if(this.U.uHalf.value.set(this.e.fxr.width,this.e.fxr.height),!this.dirty)return;let t=this.dirty>=Ss;for(let e of[this.a,this.b,this.c,this.d]){if(e.clearUpdateRanges(),!t){let n=this.head,i=this.from;n>i?e.addUpdateRange(i*4,(n-i)*4):(e.addUpdateRange(i*4,(Ss-i)*4),n&&e.addUpdateRange(0,n*4))}e.needsUpdate=!0}this.from=this.head,this.dirty=0}},oo=class{constructor(t,e=1600){this.max=e;let n=(i,r,o)=>{let a=new Cn;a.setAttribute("position",new Zt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),a.setIndex([0,1,2,0,2,3]),a.setAttribute("a",this.a);let c=new Yt(a,new ue({transparent:!0,depthWrite:!1,blending:xn,uniforms:It,vertexShader:i,fragmentShader:r,side:_e}));return c.frustumCulled=!1,c.renderOrder=o,t.scene.add(c),a};this.a=new on(new Float32Array(e*4),4),this.a.setUsage(Si),this.n=0,this.g1=n("attribute vec4 a;varying vec2 vQ;varying float vS,vZ;void main(){float s=fract(a.w)*50.;float sz=floor(a.w)*.1;vec4 mv=viewMatrix*vec4(a.xyz,1.);sz*=max(.29,min(1.,-mv.z*.0032));vQ=position.xy;vS=s;mv.xy+=vec2(position.x*.55,position.y+.62)*sz*2.1;vZ=-mv.z;gl_Position=projectionMatrix*mv;}",`varying vec2 vQ;varying float vS,vZ;uniform float uTime;uniform sampler2D tNoise2;void main(){vec2 q=vQ;float y=q.y*.5+.5;float n=texture2D(tNoise2,vec2(q.x*.22+vS,y*.32-uTime*.85+vS)).r-.5;q.x+=n*1.5*y;float w=mix(.55,.05,pow(y,.8))*smoothstep(0.,.16,y);float f=smoothstep(w,w*.15,abs(q.x));f*=smoothstep(1.,.45,y+n*.5);
       vec3 c=mix(vec3(2.6,.42,.04),vec3(7.,3.2,.8),f*f*(1.-y*.6));float halo=exp(-dot(vQ*vec2(1.,.9)+vec2(0.,.2),vQ*vec2(1.,.9)+vec2(0.,.2))*4.5)-.02;gl_FragColor=vec4((c*f+vec3(1.5,.45,.08)*max(halo,0.)*.32)*exp(-vZ*.0016),1.);}`,12),this.g2=n("attribute vec4 a;varying vec2 vQ;varying float vS;void main(){float s=fract(a.w);float sz=floor(a.w)*.1;vQ=position.xy;vS=s;vec3 p=vec3(a.x+position.x*7.5*sz,a.y-(sz<1.2?2.05:1.0*sz)+.12,a.z+position.y*7.5*sz);vec4 q=projectionMatrix*viewMatrix*vec4(p,1.);q.z-=.0009*q.w;gl_Position=q;}","varying vec2 vQ;varying float vS;uniform float uTime;uniform sampler2D tNoise2;void main(){float r=dot(vQ,vQ);float f=max(0.,1.-r);f*=f*f;float fl=.8+.2*sin(uTime*11.+vS*90.)*sin(uTime*7.3+vS*50.);float n=texture2D(tNoise2,vQ*.3+vS).g;gl_FragColor=vec4(vec3(.62,.19,.035)*f*fl*(.35+n)*.17,1.);}",2)}begin(){this.n=0}add(t,e,n,i,r){if(this.n>=this.max)return;let o=this.n++*4,a=this.a.array;a[o]=t,a[o+1]=e,a[o+2]=n,a[o+3]=Math.round(i*10)+Math.min(.99,r)}end(){this.a.clearUpdateRanges(),this.a.addUpdateRange(0,this.n*4),this.a.needsUpdate=!0,this.g1.instanceCount=this.g2.instanceCount=this.n}},ao=class{constructor(t){let n=new Cn;n.setAttribute("position",new Zt(new Float32Array([-1,0,0,1,0,0,1,1,0,-1,1,0]),3)),n.setIndex([0,1,2,0,2,3]);let i=new Float32Array(9e3*4);for(let o=0;o<9e3*4;o++)i[o]=Math.random();n.setAttribute("a",new on(i,4)),this.g=n,this.n=9e3,this.U={...It,uK:{value:0},uCamV:{value:new F}};let r=new Yt(n,new ue({transparent:!0,depthWrite:!1,blending:xn,uniforms:this.U,vertexShader:"attribute vec4 a;uniform float uTime;uniform vec3 uCamV;varying float vA;varying vec2 vQ;void main(){float B=a.w<.6?26.:60.;vec3 v=vec3(5.,-(26.+8.*a.w),3.);vec3 p=a.xyz*B*2.+v*uTime;p=mod(p-cameraPosition,vec3(B*2.))-B+cameraPosition;vec3 dir=normalize(v-uCamV*.5);float L=a.w<.6?.75:1.7;vec3 tc=normalize(cameraPosition-p);vec3 sd=normalize(cross(dir,tc));float d=length(cameraPosition-p);p+=dir*L*position.y+sd*position.x*(.006+d*.0005);vQ=position.xy;vA=smoothstep(B,B*.4,d)*smoothstep(1.,4.,d);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"varying float vA;varying vec2 vQ;uniform float uK,uFlash,uSunI;uniform vec3 uAmb,uSunCol;void main(){float f=(1.-abs(vQ.x))*sin(vQ.y*3.14);gl_FragColor=vec4((uAmb*1.1+uSunCol*uSunI*.12+vec3(.7,.8,1.)*uFlash*1.2)*f*vA*uK*.55,1.);}"}));r.frustumCulled=!1,r.renderOrder=25,this.m=r,t.scene.add(r)}set(t,e){this.U.uK.value=t,this.U.uCamV.value.copy(e),this.g.instanceCount=Math.floor(this.n*Math.min(1,t)),this.m.visible=t>.02}};var ze=5e3,gt={MARCH:0,RUN:1,FIGHT:2,FLY:3,DEAD:4,CLIMB:5,IDLE:6,BURN:7,GONE:8,STAG:9},Rh=`attribute vec4 aInfo,skinIndex,skinWeight,iA,iB,iC;varying vec4 vI;varying vec3 vC;varying vec2 vL;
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
  mat3 H=ry(iA.w);p=H*p+iA.xyz;n=H*n;}`,W0="{vec3 pp=position;vec3 nn=normal;body(pp,nn);objectNormal=nn;bodyP=pp;}";function Ah(s){return an(new Xe({roughness:.6}),{key:"army"+(s?1:0),vPars:Rh+`
vec3 bodyP;`,vNormal:W0,vBegin:"transformed=bodyP;vI=aInfo;vC=vec3(iC.y,iC.z,iB.w);vL=vec2(position.y,position.x);",fPars:"varying vec4 vI;varying vec3 vC;varying vec2 vL;float gM,gRo;vec3 gEm;",fMap:`{float m=vI.y;float sd=vC.z;vec3 c;gM=0.;gRo=.8;gEm=vec3(0.);float n=texture2D(tNoise2,vL*vec2(1.7,2.3)+sd*3.).g;float n1=texture2D(tNoise2,vL*.6+sd*9.).r;
      ${s?"if(m<.1){c=vec3(.56,.58,.62)*(.75+.5*n);gM=.95;gRo=.28+.25*n;}else if(m<.3){c=mix(vec3(.07,.16,.36),vec3(.80,.80,.82),step(.5,vI.w));if(vI.w>.7){float q=step(abs(fract(vL.y*1.6+.5)-.5),.06);c=mix(vec3(.80,.80,.84),vec3(.08,.17,.38),step(.0,vL.x-1.02));}c*=.7+.5*n1;}else if(m<.5){c=vec3(.10,.07,.05);}else if(m<.7){c=vec3(.01);}else if(m<.85){c=vec3(.03);}else if(m<.95){c=vec3(.16,.10,.06);}else{c=vec3(.75,.52,.20);gM=1.;gRo=.35;}":"float ty=fract(sd*5.);if(m<.1){c=mix(vec3(.085,.082,.090),vec3(.16,.085,.05),smoothstep(.52,.75,n1)*.75)*(.6+.8*n);gM=.8;gRo=.36+.35*n;if(vI.w>.4){c*=1.1;}}else if(m<.23){c=mix(vec3(.055,.018,.018),vec3(.035,.032,.036),step(.35,ty))*(.6+.8*n1);gRo=.95;}else if(m<.3){c=mix(vec3(.075,.016,.014),vec3(.03,.028,.032),step(.3,ty))*(.55+.8*n);gRo=.95;}else if(m<.5){c=vec3(.050,.036,.028)*(.6+.8*n);}else if(m<.7){c=vec3(.01);}else if(m<.85){c=vec3(.02);gEm=vec3(3.2,.50,.05)*step(vI.z,.1);}else if(m<.95){c=vec3(.075,.05,.035)*(.6+.7*n);}else{c=vec3(.20,.17,.13)*(.6+.6*n);gRo=.55;}"}
      c*=mix(vI.x,1.,.25);float mud=smoothstep(.55,.02,vL.x)*.8;c=mix(c,vec3(.055,.045,.036),mud*(.5+.5*n));gM*=1.-mud*.8;c=mix(c,vec3(.008),vC.y*.92);gM*=1.-vC.y;gEm+=vec3(2.6,.55,.06)*vC.y*smoothstep(.55,.8,n)*step(.05,1.-vC.y);gRo=mix(gRo,.25,uWet*.45);diffuseColor.rgb=c;}`,fRough:"roughnessFactor=gRo;",fEmis:"totalEmissiveRadiance+=gEm;metalnessFactor=gM;",trans:`reflectedLight.indirectDiffuse*=vI.x;reflectedLight.indirectSpecular*=vI.x;{vec3 wn2=inverseTransformDirection(normal,viewMatrix);float fl=.8+.2*sin(uTime*9.+vC.z*50.);reflectedLight.directDiffuse+=(diffuseColor.rgb+.02)*vec3(2.4,.80,.18)*vC.x*fl*(.35+.65*clamp(wn2.y*.5+.5+.3*wn2.x,0.,1.));
      float rim=pow(1.-max(dot(normal,normalize(vViewPosition)),0.),3.);float bk=pow(max(dot(normalize(wPos-cameraPosition),uSunDir),0.),3.);reflectedLight.directSpecular+=uSunCol*uSunI*rim*bk*.9*sunHorizon(wPos)*cloudGobo(wPos);}`})}function q0(){let s=new Vs({depthPacking:yc,side:_e});return s.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
`+Rh).replace("#include <begin_vertex>","vec3 transformed=position;{vec3 nn=normal;body(transformed,nn);}").replace("#include <beginnormal_vertex>","")},s.customProgramCacheKey=()=>"armyDepth",s}var co=class{constructor(t,e,n,i,r){this.l=[],this.dist=r;let o=q0();["l0","l1","l2"].forEach((a,c)=>{let l=new Cn;for(let h in e[a].attributes)l.setAttribute(h,e[a].attributes[h]);l.setIndex(e[a].index);let u=i[c],f={n:0,cap:u,g:l};for(let h of["iA","iB","iC"])f[h]=new on(new Float32Array(u*4),4),f[h].setUsage(Si),l.setAttribute(h,f[h]);let d=new Yt(l,n);d.frustumCulled=!1,d.castShadow=d.receiveShadow=!0,d.customDepthMaterial=o,t.scene.add(d),f.mesh=d,this.l.push(f)})}begin(t){for(let n of this.l)n.n=0;this.cam=t.position,t.updateMatrixWorld();let e=new zt().multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);this.fr=new zi().setFromProjectionMatrix(e).planes,this.zf=Math.tan(t.fov*Math.PI/360)/.52}add(t,e,n,i,r,o,a,c,l,u,f,d){let h=this.fr;for(let b=0;b<5;b++){let C=h[b];if(C.normal.x*t+C.normal.y*(e+1)+C.normal.z*n+C.constant<-5)return}let g=this.cam,v=Math.hypot(t-g.x,e-g.y,n-g.z)*this.zf,m=v<this.dist[0]?0:v<this.dist[1]?1:2;for(;m<2&&this.l[m].n>=this.l[m].cap;)m++;let p=this.l[m];if(p.n>=p.cap)return;let x=p.n++*4,M=p.iA.array;M[x]=t,M[x+1]=e,M[x+2]=n,M[x+3]=i,M=p.iB.array,M[x]=r,M[x+1]=o,M[x+2]=a,M[x+3]=c,M=p.iC.array,M[x]=l,M[x+1]=u,M[x+2]=f,M[x+3]=d}end(){for(let t of this.l){for(let e of["iA","iB","iC"])t[e].clearUpdateRanges(),t[e].addUpdateRange(0,t.n*4),t[e].needsUpdate=!0;t.g.instanceCount=t.n,t.mesh.visible=t.n>0}}},Ec=280,Ch=352,X0=-140,Y0=-350,Dn=new Int16Array(Ec*Ch),wc=new Float32Array(4032),lo=class{constructor(t,e,n,i,r){this.e=t,this.P=i,this.torches=r,this.c=new co(t,e.geo,Ah(!1),[70,560,ze],[15,46]),this.k=new co(t,n.geo,Ah(!0),[60,200,420],[15,46]);let o=()=>new Float32Array(ze);this.x=o(),this.y=o(),this.z=o(),this.vx=o(),this.vy=o(),this.vz=o(),this.h=o(),this.ph=o(),this.t=o(),this.sp=o(),this.sd=o(),this.tb=o(),this.tv=o(),this.sx=o(),this.sz=o(),this.ch=o(),this.hp=o(),this.lx=o(),this.cd=o(),this.st=new Uint8Array(ze),this.ty=new Uint8Array(ze),this.co=new Uint8Array(ze),this.alive=ze,this.killed=0,this.atWall=0,this.onKill=null,this.hero=null,this.breach=0,this.ladderOn=!1,this.obst=[],this.lcd=bs.map(()=>0),this.ext=[],this.reset(),this.kn=[];for(let a=0;a<190;a++){let c=-84+a/189*168,l=a%3===0?1:0;Math.abs(c)<18||this.kn.push({x:c+L(-.3,.3),y:25.35,z:-2.4+l*2.2+L(-.3,.3),h:Math.PI+L(-.25,.25),ph:L(0,9),sp:L(.8,1.3),ty:a%7===0?2:a%2,sd:Ct(),m:Ct()<.45?gt.FIGHT:gt.IDLE,sc:L(1,1.08)})}for(let a of[[-12.5,-3,34.1],[12.5,-3,34.1],[0,-2.5,29.3]])for(let c=0;c<9;c++){let l=Math.PI+c/8*Math.PI;this.kn.push({x:a[0]+Math.cos(l)*4.6,y:a[2],z:a[1]+Math.sin(l)*4.2,h:Math.PI+L(-.3,.3),ph:L(0,9),sp:1,ty:c%2,sd:Ct(),m:gt.IDLE,sc:1.05})}this.shield=[];for(let a=0;a<72;a++){let c=a/24|0,u={x:(a%24-11.5)*1.25,z:-15+c*1.7,h:Math.PI,ph:L(0,9),sp:L(.8,1.4),ty:c===0?0:1,sd:Ct(),m:gt.IDLE,sc:L(1,1.08),g:1,dead:0};u.y=Bt(u.x,u.z),this.kn.push(u),this.shield.push(u)}}reset(){for(let t=0;t<ze;t++){let e=t/250|0,n=t%250,i=e%4,r=e/4|0,o=n%25,a=n/25|0,c=-125-r*34-a*2.1,l=Ms(c)*.6+(i-1.5)*47;this.sx[t]=l+(o-12)*1.72+L(-.28,.28),this.sz[t]=c+L(-.28,.28),this.co[t]=e,this.x[t]=this.sx[t]+L(-.5,.5),this.z[t]=this.sz[t]-26-r*4+L(-.6,.6),this.y[t]=Bt(this.x[t],this.z[t]),this.h[t]=0,this.ph[t]=L(0,jt),this.sp[t]=L(.86,1.16),this.sd[t]=Ct(),this.st[t]=gt.MARCH,this.t[t]=0,this.tb[t]=0,this.ch[t]=0,this.hp[t]=1,this.cd[t]=0,this.ty[t]=a===0||o%8===3?Ct()<.7?2:1:a<3?1:Ct()<.55?0:1,this.lx[t]=ut(this.sx[t]*.62+L(-9,9),-68,68)}this.alive=ze,this.killed=0}crew(...t){this.ext.push(t)}charge(t){for(let e=t*250;e<t*250+250;e++)(this.st[e]===gt.IDLE||this.st[e]===gt.MARCH)&&(this.st[e]=gt.RUN,this.t[e]=-L(0,2.5))}kill(t,e){return this.hp[t]<=0?!1:(this.hp[t]=0,this.alive--,this.killed++,!0)}blast(t,e,n,i={}){let r=0,o=e*e;for(let a=0;a<ze;a++){let c=this.st[a];if(c===gt.GONE)continue;let l=this.x[a]-t.x,u=this.z[a]-t.z,f=l*l+u*u;if(f>o)continue;let d=this.y[a]-t.y;if(Math.abs(d)>e)continue;let h=Math.sqrt(f)+.1,g=1-h/e;if(c===gt.DEAD&&g<.35)continue;this.kill(a)&&r++;let v=n*(.45+.75*g)*L(.7,1.25);this.vx[a]=l/h*v*(i.out??1)+L(-1,1),this.vz[a]=u/h*v*(i.out??1)+L(-1,1),this.vy[a]=n*(.35+.65*g)*L(.7,1.2)*(i.up??1),this.st[a]=gt.FLY,this.t[a]=0,this.tv[a]=L(3,9)*(Ct()<.5?-1:1),this.h[a]=Math.atan2(-l,-u)+L(-.5,.5),i.char&&(this.ch[a]=Math.max(this.ch[a],ut(g*1.4)*i.char))}return r}ignite(t,e,n=1){let i=0,r=e*e;for(let o=0;o<ze;o++){let a=this.st[o];if(a>=gt.FLY&&a!==gt.CLIMB&&a!==gt.IDLE&&a!==gt.STAG)continue;let c=this.x[o]-t.x,l=this.z[o]-t.z;c*c+l*l>r||Ct()>n||Math.abs(this.y[o]-t.y)>12||(this.kill(o)&&i++,this.st[o]=gt.BURN,this.t[o]=0,this.cd[o]=L(1.2,3.4),this.h[o]=Math.atan2(c,l)+L(-1,1))}return i}strike(t,e,n,i,r,o){let a=0,c=0;for(let l=0;l<ze;l++){let u=this.st[l];if(u===gt.GONE||u===gt.DEAD||u===gt.FLY)continue;let f=this.x[l]-t.x,d=this.z[l]-t.z,h=Math.hypot(f,d);if(!(h>n||Math.abs(this.y[l]-t.y)>3)&&!(h>.7&&Math.abs(Ye(e,Math.atan2(f,d)))>i)){if(c++,this.hp[l]-=o,this.hp[l]<=.001){this.hp[l]=.001,this.kill(l)&&a++;let g=r*L(.8,1.3);this.vx[l]=f/(h+.1)*g,this.vz[l]=d/(h+.1)*g,this.vy[l]=r*L(.35,.7),this.st[l]=gt.FLY,this.t[l]=0,this.tv[l]=L(4,9)*(Ct()<.5?-1:1)}else this.st[l]=gt.STAG,this.t[l]=0,this.vx[l]=f/(h+.1)*r*.35,this.vz[l]=d/(h+.1)*r*.35;this.P.burst(3,{x:this.x[l],y:this.y[l]+1.2,z:this.z[l]},7,7,.4,.018,.006,[5,3.6,2.2],{drag:1})}}return{n:a,hit:c}}nearest(t,e,n){let i=-1,r=n*n;for(let o=0;o<ze;o++){if(this.hp[o]<=0||this.st[o]===gt.GONE)continue;let a=this.x[o]-t,c=this.z[o]-e,l=a*a+c*c;l<r&&(r=l,i=o)}return i}update(t,e){let n=this.x,i=this.y,r=this.z,o=this.st,a=this.h,c=this.t,l=this.hero;Dn.fill(-1),this.atWall=0,this.heroHits=0;let u=0,f=(h,g)=>{let v=h-X0|0,m=g-Y0|0;return v<0||m<0||v>=Ec||m>=Ch?-1:m*Ec+v};for(let h of this.shield)if(!h.dead){let g=f(h.x,h.z);g>=0&&(Dn[g]=ze)}for(let h=0;h<ze;h++){let g=o[h];if(g<=gt.FIGHT||g===gt.IDLE||g===gt.STAG){let v=f(n[h],r[h]);v>=0&&Dn[v]<0&&(Dn[v]=h)}}for(let h=0;h<this.lcd.length;h++)this.lcd[h]-=t;wc.fill(0);let d=this.e.camera;this.c.begin(d),this.k.begin(d);for(let h of this.ext)this.c.add(...h);this.ext.length=0;for(let h=0;h<ze;h++){let g=o[h];if(g===gt.GONE)continue;c[h]+=t;let v=this.sp[h];if(g===gt.MARCH){let w=this.sx[h]-n[h],R=this.sz[h]-r[h],T=Math.hypot(w,R);if(T<.25)o[h]=gt.IDLE;else{let S=Math.min(T*2,1.75);n[h]+=w/T*S*t,r[h]+=R/T*S*t,this.ph[h]+=t*4.6*v,a[h]+=Ye(a[h],Math.atan2(w,Math.max(R,.6)))*Math.min(1,t*3),i[h]=Bt(n[h],r[h])}}else if(g===gt.IDLE)this.ph[h]+=t*2.6*v,a[h]+=Ye(a[h],0)*t*2,l&&l.ground&&Math.hypot(l.x-n[h],l.z-r[h])<24&&(o[h]=gt.RUN);else if(g===gt.RUN||g===gt.FIGHT)if(c[h]<0)this.ph[h]+=t*2;else{let w=this.lx[h],R=-7.2,T=!1,S=w,y=0;if(l&&l.ground){let I=Math.hypot(l.x-n[h],l.z-r[h]);I<26&&(w=l.x,R=l.z,T=!0,S=w,y=R,I<1.95&&(u++,g!==gt.FIGHT&&(o[h]=g=gt.FIGHT,this.cd[h]=L(.4,1.1)),this.cd[h]-=t,this.cd[h]<=0&&(this.cd[h]=L(1,1.9),l.dodge||this.heroHits++)))}let D=w-n[h],G=R-r[h],B=Math.hypot(D,G),Z=!T&&r[h]>-11.5;if(Z&&this.atWall++,B<(T?1.55:.6))g!==gt.FIGHT&&(o[h]=gt.FIGHT),this.ph[h]+=t*4.2*v;else{let I=(T?4.3:3.9)*v*(r[h]<-60&&!T?1.75:1),U=D/B,z=G/B,N=Math.sin(e*.7+this.sd[h]*40)*.18,$=U+z*N,Q=z-U*N,lt=n[h]+$*I*t,bt=r[h]+Q*I*t,at=f(n[h],r[h]),W=f(lt+$*.55,bt+Q*.55),et=W===at||W<0||Dn[W]<0||Dn[W]===h;for(let rt of this.obst){let it=lt-rt.x,Mt=bt-rt.z;if(it*it+Mt*Mt<rt.r*rt.r&&rt.r>0){let Lt=Math.hypot(it,Mt)||1;n[h]=rt.x+it/Lt*rt.r,r[h]=rt.z+Mt/Lt*rt.r,et=!1;break}}if(et)n[h]=lt,r[h]=bt,g!==gt.RUN&&(o[h]=gt.RUN),this.ph[h]+=t*I*2.35;else{let rt=h&1?1:-1,it=n[h]+z*rt*I*.5*t,Mt=r[h]-U*rt*I*.5*t,Lt=f(it+z*rt*.5,Mt-U*rt*.5);(Lt<0||Dn[Lt]<0||Dn[Lt]===h)&&(n[h]=it,r[h]=Mt);let qt=Dn[W]===ze;qt||Z||B<9?(o[h]!==gt.FIGHT&&(o[h]=gt.FIGHT),this.ph[h]+=t*4.4*v,qt&&Ct()<t*.1&&(this.kill(h),this.vx[h]=L(-1,1),this.vz[h]=-3,this.vy[h]=2,o[h]=gt.FLY,c[h]=0,this.tv[h]=-4)):(o[h]=gt.RUN,this.ph[h]+=t*4)}}if(a[h]+=Ye(a[h],Math.atan2(S-n[h],(T?y:1)-r[h]))*Math.min(1,t*6),i[h]=Bt(n[h],r[h]),this.ladderOn&&Z&&!T){for(let I=0;I<bs.length;I++)if(this.lcd[I]<=0&&Math.abs(n[h]-bs[I])<3.2){this.lcd[I]=L(1,1.9),n[h]=bs[I]+L(-.15,.15),r[h]=-9.2,o[h]=gt.CLIMB,c[h]=0;break}}}else if(g===gt.CLIMB){let w=Bt(n[h],-9);i[h]+=2.5*v*t,this.ph[h]+=t*6*v;let R=ut((i[h]-w)/(26.2-w));r[h]=ct(-9.45,-5,R),a[h]=0,R>=1&&(this.breach+=t,this.cd[h]<=0&&(this.cd[h]=L(.6,2.2)),this.cd[h]-=t,i[h]=26.2,this.cd[h]<=0&&(this.kill(h),o[h]=gt.FLY,c[h]=0,this.vx[h]=L(-2,2),this.vy[h]=2,this.vz[h]=-L(3,6),this.tv[h]=-L(3,6)))}else if(g===gt.FLY){this.vy[h]-=16*t,n[h]+=this.vx[h]*t,r[h]+=this.vz[h]*t,i[h]+=this.vy[h]*t,this.tb[h]+=this.tv[h]*t,this.ph[h]+=t*7;let w=Bt(n[h],r[h]);if(r[h]>-5&&i[h]<25&&(r[h]=-5,this.vz[h]*=-.3),i[h]<=w&&this.vy[h]<0)if(this.vy[h]<-9)this.vy[h]*=-.25,this.vx[h]*=.5,this.vz[h]*=.5,i[h]=w+.02,Ct()<.4&&this.P.emit(2,n[h],w+.3,r[h],0,1,0,1.3,.4,1.8,.1,.085,.07,1);else{i[h]=w,o[h]=gt.DEAD,c[h]=0;let R=this.tb[h];this.tb[h]=(Math.sin(R)>=0?1:-1)*1.52}}else if(g===gt.BURN)a[h]+=Math.sin(e*2.1+this.sd[h]*30)*t*2.4,n[h]+=Math.sin(a[h])*4.4*t,r[h]+=Math.cos(a[h])*4.4*t,r[h]>-6&&(r[h]=-6),this.ph[h]+=t*10,i[h]=Bt(n[h],r[h]),this.ch[h]=Math.min(1,this.ch[h]+t*.5),Ct()<t*9&&this.P.emit(0,n[h]+L(-.2,.2),i[h]+L(.6,1.7),r[h]+L(-.2,.2),0,1.6,0,L(.4,.8),.28,.75,1,1,1,1),c[h]>this.cd[h]&&(o[h]=gt.DEAD,c[h]=0,this.tb[h]=1.5,this.vy[h]=0);else if(g===gt.DEAD){if(c[h]>15&&(i[h]-=t*.35,c[h]>19)){o[h]=gt.GONE;continue}}else if(g===gt.STAG){let w=Math.exp(-c[h]*5);n[h]+=this.vx[h]*w*t*3,r[h]+=this.vz[h]*w*t*3,i[h]=Bt(n[h],r[h]),c[h]>.55&&(o[h]=gt.RUN,c[h]=0)}g=o[h];let m=n[h],p=i[h],x=r[h],M=0,b=(m+140)/5|0,C=(x+350)/5|0;if(this.ty[h]===2&&(g<=gt.FIGHT||g===gt.IDLE)){b>=0&&C>=0&&b<56&&C<72&&(wc[C*56+b]+=1),M=.9;let w=a[h],R=g===gt.IDLE?.62:.55,T=g===gt.FIGHT?2.2:2.12,S=Math.sin(w),y=Math.cos(w);this.torches.add(m+S*R-y*.31,p+T*1.02,x+y*R+S*.31,1,this.sd[h])}else this.pw&&b>=0&&C>=0&&b<56&&C<72&&(M=Math.min(1,this.pw[C*56+b]*.42));this.c.add(m,p+(g===gt.DEAD?.04:0),x,a[h],this.ph[h],g,g===gt.FLY||g===gt.DEAD?g===gt.DEAD?ct(0,this.tb[h],ut(c[h]*4+(this.vy[h]?1:0))):this.tb[h]:0,this.sd[h],this.ty[h],M,this.ch[h],.98+.14*this.sd[h])}this.pw=this.pw||new Float32Array(4032),this.pw.set(wc),this.near=u;for(let h of this.kn)if(!h.gone){if(h.ph+=t*(h.m===gt.FIGHT?3.6:2.2)*h.sp,h.g){let g=f(h.x,h.z-1.4);h.m=g>=0&&Dn[g]>=0&&Dn[g]<ze?gt.FIGHT:gt.IDLE}else h.y<26&&Ct()<t*.12&&(h.m=h.m===gt.FIGHT?gt.IDLE:gt.FIGHT);h.ty===2&&this.torches.add(h.x+Math.sin(h.h)*.6-Math.cos(h.h)*.3,h.y+2.12,h.z+Math.cos(h.h)*.6+Math.sin(h.h)*.3,1,h.sd),this.k.add(h.x,h.y,h.z,h.h,h.ph,h.m,0,h.sd,h.ty,h.ty===2?.9:.25,0,h.sc)}this.c.end(),this.k.end()}},ho=class{constructor(t){let e=this.n=500,n=this.g=new Cn,i=new ri(.07,.07,1.5);n.setAttribute("position",i.attributes.position),n.setIndex(i.index);let r=a=>{let c=new on(new Float32Array(e*4),4);return c.setUsage(Si),n.setAttribute(a,c),c};this.a=r("a"),this.b=r("b");for(let a=0;a<e;a++)this.a.array[a*4+3]=-99;this.h=0,this.q=[];let o=new Yt(n,new ue({uniforms:It,vertexShader:"attribute vec4 a,b;uniform float uTime;varying float vT;void main(){float t=uTime-a.w;if(t<0.||t>b.w+5.){gl_Position=vec4(2.,2.,2.,1.);return;}float s=min(t,b.w);vec3 v=b.xyz-vec3(0.,9.8*s,0.);vec3 p=a.xyz+b.xyz*s-vec3(0.,4.9*s*s,0.);vec3 f=normalize(v),r=normalize(cross(vec3(0.,1.,0.),f)),u=cross(f,r);vT=position.z>0.&&t<b.w?1.:0.;p+=r*position.x+u*position.y+f*position.z;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"varying float vT;uniform vec3 uAmb;void main(){gl_FragColor=vec4(mix(uAmb*.25,vec3(7.,2.4,.4),smoothstep(.85,1.,vT)),1.);}"}));o.frustumCulled=!1,t.scene.add(o)}shoot(t,e,n,i,r,o,a){let l=Math.hypot(i-t,o-n)/38+.5,u=this.h*4;this.h=(this.h+1)%this.n,this.a.array.set([t,e,n,It.uTime.value],u),this.b.array.set([(i-t)/l,(r-e)/l+4.9*l,(o-n)/l,l],u),this.a.needsUpdate=this.b.needsUpdate=!0,a&&this.q.push([It.uTime.value+l,a])}update(){let t=It.uTime.value;for(let e=this.q.length-1;e>=0;e--)if(this.q[e][0]<=t){let n=this.q[e][1];this.q.splice(e,1),n()}}};var uo=class{constructor(t,e,n){this.W=t,this.towers=[],this.beasts=[];let i=ki(e.wood,{key:"towerW",local:!0,scale:.24,color:"if(vI.y>.7){c=mix(vec3(.10,.075,.06),vec3(.05,.03,.028),m2)*(.7+.6*m1);gR=.95;}else if(vI.y>.4){c=vec3(.06,.055,.055)*(.6+.8*m2);gR=.45;}else if(vI.y>.2){c=vec3(.30,.02,.015)*(.6+.6*m1);gR=.9;}else c*=vec3(.95,.8,.68)*.85;",burn:0});this.wood=i;let r=new cn,o=[1,.8,0,0],a=[1,.5,0,0],c=[1,0,0,0],l=[1,.3,0,0],u=7,f=8,d=21.5;for(let T of[-1,1])for(let S of[-1,1])r.box(T*u/2*.9,d/2+1,S*f/2*.9,.6,d+1,.6,{inf:c,tx:1});for(let T=0;T<5;T++){let S=2+T*4.6,y=1-.025*T;r.box(0,S,0,u*y,.35,f*y,{inf:c});for(let D of[-1,1])r.box(D*u*.46*y,S+2.2,0,.3,4.2,f*.9*y,{inf:T%2?o:c}),r.box(0,S+2.2,D*f*.46*y,u*.9*y,T===4?1.8:4.2,.3,{inf:T%2?c:o}),r.box(D*u*.5*y,S+2.3,0,.25,.4,f*y,{inf:a});for(let D=0;D<5;D++)r.box((D-2)*1.35,S+2.1,f*.49*y,.16,4.1,.16,{inf:c}),r.box((D-2)*1.35,S+2.1,-f*.49*y,.16,4.1,.16,{inf:c})}r.box(0,d+3.6,-2.5,u*.95,.3,3,{inf:o});for(let T=0;T<9;T++){r.box((T-4)*.82,d+2.6,-f*.48,.7,2.4+T%2*.5,.25,{inf:c,tx:.35});for(let S of[-1,1])r.box(S*u*.46,d+2.4,(T-4)*.8,.25,2+T%2*.5,.7,{inf:c,tz:.35})}r.box(0,10,f*.52,2.6,9,.08,{inf:l}),r.box(0,12,f*.53,1.4,1.4,.1,{ry:0,inf:[1,.5,0,0]});for(let T of[-1,1])for(let S=0;S<4;S++)r.box(T*(1.3+S*.5),4+S*.8,f*.55+.6,.18,.18,2.2,{inf:a,tx:.2,tz:1});let h=new cn;for(let T=0;T<14;T++){let S=T/14*jt,y=(D,G,B,Z,I)=>{let U=new cn;U.box(0,0,0,Z,G,B,{inf:I});for(let N=0;N<U.p.length;N+=3){let $=U.p[N+1]+D,Q=U.p[N+2],lt=Math.cos(S),bt=Math.sin(S);U.p[N+1]=$*lt-Q*bt,U.p[N+2]=$*bt+Q*lt;let at=U.n[N+1],W=U.n[N+2];U.n[N+1]=at*lt-W*bt,U.n[N+2]=at*bt+W*lt}let z=h.p.length/3;h.p.push(...U.p),h.n.push(...U.n),h.a.push(...U.a),h.i.push(...U.i.map(N=>N+z))};y(1.35,.4,.72,.6,c),y(1.58,.12,.78,.66,a),T%2&&y(.7,1.3,.25,.4,c)}let g=new cn;g.box(0,2.9,0,4.6,5.8,.3,{inf:c});for(let T=0;T<4;T++)g.box(0,.8+T*1.5,.2,4.8,.25,.2,{inf:a});for(let T of[-1.8,0,1.8])g.box(T,6.1,0,.3,1,.3,{inf:a,tx:.1,tz:.1});let v=r.geo(),m=h.geo(),p=g.geo(),x=(T,S)=>{let y=new Yt(T,i);return y.castShadow=y.receiveShadow=!0,S.add(y),y};[-55,-29,29,55,8].forEach((T,S)=>{let y=new Ve;x(v,y);let D=[];for(let B of[-1,1])for(let Z of[-1,1]){let I=x(m,y);I.position.set(B*3.7,1.6,Z*2.8),D.push(I)}let G=x(p,y);G.position.set(0,18.6,4.1),y.visible=!1,t.e.scene.add(y),this.towers.push({g:y,wh:D,ramp:G,x:T,z:-200-S*9,hp:100,max:100,st:0,drop:0,hit:0,i:S,kind:"tower",torch:[[-3,24.6,3.6],[3,24.6,3.6],[-3.6,13,4.2],[3.6,13,4.2],[0,24.6,-3.6]]})});let M=new ri(1,1,1);M.setAttribute("aInfo",new Zt(new Float32Array(96).fill(0),4)),this.dn=260,this.deb=new Vr(M,ki(e.wood,{key:"deb",local:!0,scale:.5,color:"c*=vec3(.8,.66,.56)*.8;"}),this.dn),this.deb.instanceMatrix.setUsage(Si),this.deb.frustumCulled=!1,this.deb.castShadow=!0,t.e.scene.add(this.deb),this.dp=[];for(let T=0;T<this.dn;T++)this.dp.push({p:new F(0,-90,0),v:new F,q:new Ie,w:new F,s:new F(1,1,1),t:99});this.dh=0,this._m=new zt,this._q=new Ie;for(let T=0;T<this.dn;T++)this.deb.setMatrixAt(T,this._m.makeTranslation(0,-90,0));let b=an(new Xe({roughness:.8}),{key:"beast",uniforms:{tScale:{value:e.scaleTex}},vPars:"attribute vec4 aInfo;varying vec4 vI;varying vec3 vR,vRn;varying mat3 vSk;",vBegin:"vI=aInfo;vR=position;vRn=normal;vSk=mat3(1.);",after:T=>{T.vertexShader=T.vertexShader.replace("#include <common>",`#include <common>
mat3 vSkT=mat3(1.);`).replace("#include <skinnormal_vertex>",`#include <skinnormal_vertex>
vSkT=mat3(skinMatrix);`).replace("vSk=mat3(1.);","vSk=mat3(normalMatrix)*vSkT;")},fPars:"varying vec4 vI;varying vec3 vR,vRn;varying mat3 vSk;uniform sampler2D tScale;vec3 gN;float gR;vec3 gE;",fMap:`{vec3 n=normalize(vRn);vec3 w=pow(abs(n),vec3(4.));w/=w.x+w.y+w.z;vec3 p=vR*.22;vec4 a=texture2D(tScale,vec2(p.y,-p.z)),b=texture2D(tScale,vec2(p.x,-p.z)),c4=texture2D(tScale,p.xy);float h=a.b*w.x+b.b*w.y+c4.b*w.z;vec2 na=a.rg*2.-1.,nb=b.rg*2.-1.;float n1=texture2D(tNoise2,vR.xz*.12+vR.y*.1).r,n2=texture2D(tNoise2,vR.zy*.4).g;
        float pl=vI.z;gN=normalize(n+(vec3(0.,na.x,-na.y)*w.x+vec3(nb.x,0.,-nb.y)*w.y)*mix(.35,.9,pl)+vec3(0.,(n2-.5)*.5,(n1-.5)*.4));vec3 c=mix(vec3(.085,.070,.062),vec3(.15,.115,.09),n1)*(.6+.7*n2);c=mix(c,vec3(.050,.046,.050)*(.6+.7*h),pl);gR=mix(.85,.5,pl);gE=vec3(0.);
        if(vI.y>.9){c=vec3(0.);gE=vec3(6.,1.6,.1);}else if(vI.y>.1){c=mix(vec3(.09,.075,.06),vec3(.42,.36,.27),vI.z)*(.7+.5*n2);gR=.4;gN=n;}c*=mix(.35,1.,vI.x);c*=mix(1.,.65,uWet);gR*=mix(1.,.55,uWet);diffuseColor.rgb=c;}`,fRough:"roughnessFactor=gR;",fNormal:"normal=normalize(vSk*gN);",fEmis:"totalEmissiveRadiance+=gE;",trans:"reflectedLight.indirectDiffuse*=vI.x;reflectedLight.indirectSpecular*=vI.x;"}),C=new cn;C.box(0,8.6,-.6,4.8,.3,5.6,{inf:c});for(let T=0;T<8;T++){for(let S of[-1,1])C.box(S*2.35,9.4,-3.1+T*.72,.18,1.7+T%2*.4,.55,{inf:T%3?c:o,tz:.5});T<7&&(C.box(-2.1+T*.7,9.4,2.15,.55,1.6+T%2*.4,.18,{inf:c,tx:.5}),C.box(-2.1+T*.7,9.4,-3.35,.55,1.6+T%2*.4,.18,{inf:c,tx:.5}))}for(let T of[-1,1])C.box(T*2.2,7.2,1.2,.3,3.2,.5,{inf:o}),C.box(T*2.2,7,-2.4,.3,3.2,.5,{inf:o}),C.box(T*2.1,11,-3.2,.2,5.5,.2,{inf:c}),C.box(T*2.1,12,-2.6,.06,3,1.2,{inf:l});let w=C.geo(),R=n.head.bones;[[-44,-150],[-16,-172],[20,-160],[48,-178]].forEach(([T,S],y)=>{let D=new Ve,G=[],B={},Z={};for(let z of R){let N=new oi,$=new F(...z.pos);Z[z.name]=$,z.parent>=0?(N.position.copy($).sub(Z[R[z.parent].name]),G[z.parent].add(N)):(N.position.copy($),D.add(N)),G.push(N),B[z.name]=N}D.updateMatrixWorld(!0);let I=new _i(n.geo.body,b);I.bind(new Mi(G),new zt),I.castShadow=I.receiveShadow=!0,I.frustumCulled=!1,D.add(I),x(w,B.root).position.copy(Z.root).negate(),t.e.scene.add(D),this.beasts.push({g:D,b:B,rest:Z,x:T,z:S,x0:T,z0:S,h:0,ph:L(0,9),hp:100,max:100,st:0,sp:0,hit:0,i:y,kind:"beast",cd:0,fall:0,roar:L(2,12)})})}launch(t){(t==="tower"?this.towers:this.beasts).forEach((e,n)=>{e.st===0&&(e.st=1,e.wait=n*1.8,e.g&&(e.g.visible=!0))})}center(t,e){return e.set(t.x,Bt(t.x,t.z)+(t.kind==="tower"?11:5.4),t.z)}live(t){return(t==="tower"?this.towers:this.beasts).filter(e=>e.st<9).length}damage(t,e,n){return t.st>=9||t.st===0&&t.kind==="tower"?!1:(t.hp-=e,t.hit=1,t.hp<=0?(this.destroy(t),!0):!1)}splash(t,e,n){let i=0,r=this._c||(this._c=new F);for(let o of[...this.towers,...this.beasts]){if(o.st>=9||!o.g.visible)continue;this.center(o,r);let a=Math.hypot(t.x-r.x,t.z-r.z),c=Math.abs(t.y-r.y),l=e+(o.kind==="tower"?4.5:4);a<l&&c<(o.kind==="tower"?14:7)+e*.5&&this.damage(o,n*ut(1.35-a/l,.35,1),t)&&i++}return i}ray(t,e,n){let i=null,r=n,o=new F;for(let a of[...this.towers,...this.beasts]){if(a.st>=9||!a.g.visible)continue;this.center(a,o);let c=a.kind==="tower"?[-7,0,7]:[0];for(let l of c){let u=o.x-t.x,f=o.y+l-t.y,d=o.z-t.z,h=u*e.x+f*e.y+d*e.z;if(h<0||h>r)continue;let g=u*u+f*f+d*d-h*h,v=a.kind==="tower"?5.2:5.6;g<v*v&&(r=h-3,i=a)}}return i?{t:r,o:i}:null}debris(t,e,n,i,r=1){for(let o=0;o<e;o++){let a=this.dp[this.dh];this.dh=(this.dh+1)%this.dn,a.p.set(t.x+L(-i,i),t.y+L(-i,i)*1.8,t.z+L(-i,i));let c=L(0,jt);a.v.set(Math.cos(c)*n*Ct(),L(.2,1.1)*n,Math.sin(c)*n*Ct()),a.w.set(L(-6,6),L(-6,6),L(-6,6)),a.s.set(L(.2,.6)*r,L(1,4.2)*r,L(.2,.7)*r),a.t=0,a.q.setFromEuler(new Fe(L(0,6),L(0,6),0))}}destroy(t){let e=this.W;t.st=9,t.fall=0;let n=this.center(t,new F);if(e.score.siege++,t.kind==="tower"){t.g.visible=!1,e.magic.explode(n,{r:15,force:17,big:1.5}),e.later(.18,()=>e.magic.explode(n.clone().add(new F(L(-2,2),7,L(-2,2))),{r:8,force:9,scorch:0})),e.later(.4,()=>e.magic.explode(n.clone().add(new F(L(-2,2),-8,L(-2,2))),{r:14,force:12})),this.debris(n,85,17,4.5);for(let i=0;i<4;i++)e.magic.fire(t.x+L(-5,5),t.z+L(-5,5),L(14,30),L(1.4,2.4));e.shake(1.2,n),e.audio.crash(n)}else e.audio.beast(n,1),e.shake(.5,n);e.onSiege&&e.onSiege(t)}update(t,e){let n=this.W,i=n.army;i.obst.length=0;for(let o of this.towers){if(!o.g.visible&&o.st!==0||o.st===0)continue;if(o.wait-=t,o.wait>0&&o.g.position.set(o.x,Bt(o.x,o.z),o.z),o.st===1&&o.wait<=0){let l=(o.z<-60?6.4:3.3)*(1-.6*o.hit);o.z+=l*t;for(let u of o.wh)u.rotation.x+=l*t/1.6;o.z>-9.8&&(o.z=-9.8,o.st=2,n.shake(.35,o.g.position),n.audio.crash(o.g.position,.5)),Ct()<t*7&&n.P.emit(2,o.x+L(-4,4),Bt(o.x,o.z)+.4,o.z-L(2,5),0,.6,-1,2.2,.8,3.2,.09,.075,.06,.8)}o.st===2&&(o.drop=Math.min(1,o.drop+t*.75),n.breaching++),o.hit=Math.max(0,o.hit-t*1.6);let a=Bt(o.x,o.z);o.g.position.set(o.x,a,o.z),o.g.rotation.set(Math.sin(e*2.1+o.i)*.008+o.hit*Math.sin(e*30)*.012,0,Math.sin(e*1.7+o.i*2)*.01),o.ramp.rotation.x=ct(0,1.5,o.drop*o.drop);for(let[l,u]of o.torch.entries())n.torches.add(o.x+u[0],a+u[1],o.z+u[2],1.7,(o.i*.17+l*.2)%1);let c=[[-2,24,-1,0],[1.5,24,1.4,.4],[2.2,24,-1.2,.7],[-1.4,24,1.6,.2],[0,24,0,.9],[.4,14.9,3,.5],[-1.6,14.9,2.6,.3]];for(let l of c)i.crew(o.x+l[0],a+l[1]-.05,o.z+l[2],l[3]-.4,e*3.4+l[3]*20,o.st===2?2:6,0,l[3],l[3]>.5?1:0,.8,0,1.05);o.hp<60&&Ct()<t*16*(1-o.hp/100)+t*4&&n.P.emit(0,o.x+L(-3,3),a+L(5,22),o.z+3.6,0,2,0,L(.5,1),.7,2),o.hp<60&&Ct()<t*5&&n.P.emit(1,o.x+L(-3,3),a+L(14,24),o.z,0,2,0,L(3,5),1.4,5,.05,.045,.045,.5),i.obst.push({x:o.x,z:o.z,r:5.2})}let r=n.hero;for(let o of this.beasts){if(!o.g.visible)continue;let a=o.b;o.hit=Math.max(0,o.hit-t*1.4);let c=0,l=Bt(o.x,o.z);if(o.st===1&&(o.wait-=t,o.wait<=0)){let p=o.x0*.45,x=-13,M=r.mode==="ground"&&Math.hypot(r.pos.x-o.x,r.pos.z-o.z)<34;M&&(p=r.pos.x,x=r.pos.z);let b=p-o.x,C=x-o.z,w=Math.hypot(b,C);o.h+=ut(Ye(o.h,Math.atan2(b,C)),-1,1)*t*1.1;let R=M?6.5:4;c=w>R?(w>40?8.2:6)*(1-.5*o.hit):0,o.cd-=t,w<=R+.8&&o.cd<=0&&(o.cd=2.4,o.stomp=1,n.later(.35,()=>{if(o.st===1){n.shake(.55,o.g.position),n.audio.thud(o.g.position);for(let T=0;T<14;T++)n.P.emit(2,o.x+Math.sin(o.h)*5+L(-2,2),l+.4,o.z+Math.cos(o.h)*5+L(-2,2),L(-4,4),L(1,3),L(-4,4),L(1.2,2.2),.8,3.4,.1,.085,.07,1.2);M?r.hurt(24,o.g.position,9):n.ram()}}))}if(o.sp=Tt(o.sp,c,2.2,t),o.x+=Math.sin(o.h)*o.sp*t,o.z+=Math.cos(o.h)*o.sp*t,o.sp>1){let p=o.ph;if(o.ph+=t*o.sp*.52,Math.floor(p/Math.PI)!==Math.floor(o.ph/Math.PI)){n.e.camera.position.distanceTo(o.g.position)<90&&n.shake(.1,o.g.position),n.audio.step(o.g.position);for(let M=0;M<3;M++)n.P.emit(2,o.x+L(-2,2),l+.2,o.z+L(-3,3),L(-1,1),1,L(-1,1),1.4,.5,2.2,.09,.075,.06,1)}if(o.st===1)for(let x=0;x<60;x++){let M=Ct()*5e3|0;i.hp[M]>0&&i.st[M]<=2&&Math.hypot(i.x[M]-o.x,i.z[M]-o.z)<3.4&&(i.kill(M),i.st[M]=3,i.t[M]=0,i.vx[M]=L(-5,5),i.vy[M]=L(4,8),i.vz[M]=L(-5,5),i.tv[M]=L(-6,6))}}o.stomp=Math.max(0,(o.stomp||0)-t*1.1);let u=o.ph,f=ut(o.sp/6),d=Math.sin(e*1.3+o.i),h=Math.sin(o.stomp*Math.PI);if(o.st===9&&(o.fall=Math.min(1,o.fall+t*.75),o.fall>=.72&&!o.down)){o.down=1,n.shake(.9,o.g.position),n.audio.crash(o.g.position,.8),i.blast(o.g.position,8,7);for(let p=0;p<34;p++)n.P.emit(2,o.x+L(-5,5),l+.4,o.z+L(-5,5),L(-6,6),L(.5,3),L(-6,6),L(2,3.4),1.2,5,.1,.085,.07,1.2)}let g=o.fall*o.fall*(3-2*o.fall);o.g.position.set(o.x,l-g*.2+Math.abs(Math.sin(u))*.12*f+g*1.6,o.z),o.g.rotation.set(0,o.h,g*1.45*(o.i%2?1:-1),"YXZ");let v=(p,x)=>{let M=Math.sin(u+x),b=Math.max(0,Math.cos(u+x));a[p[0]].rotation.x=-M*.42*f-(p[0][0]==="F"?h*.9:0)+g*.4,a[p[1]].rotation.x=b*.75*f+(p[0][0]==="F"?h*.8:0)+g*.5,a[p[2]].rotation.x=-b*.35*f+M*.12*f};v(["F0L","F1L","F2L"],0),v(["H0R","H1R","H2R"],.5),v(["F0R","F1R","F2R"],Math.PI),v(["H0L","H1L","H2L"],Math.PI+.5),a.chest.rotation.set(-h*.34+.03*Math.sin(u*2)*f,.04*Math.sin(u)*f,.05*Math.sin(u)*f),a.pelvis.rotation.z=-.05*Math.sin(u)*f,o.roar-=t;let m=o.roar<1.4?Math.sin(ut(1-o.roar/1.4)*Math.PI):0;o.roar<0&&(o.roar=L(9,20)),o.roar<1.4&&!o.rd&&o.st<9&&(o.rd=1,n.audio.beast(o.g.position,.6)),o.roar>2&&(o.rd=0),a.neck.rotation.set(.1+.05*d-.4*m+.1*Math.sin(u*2+.6)*f,.1*Math.sin(e*.6+o.i),0),a.head.rotation.set(-.05-.25*m+h*.4,.08*Math.sin(e*.8),0),a.jaw.rotation.x=.05+.45*m+.04*d;for(let p=0;p<4;p++)a["tail"+p].rotation.set(.1+.05*d,.16*Math.sin(e*1.4-p*.6+o.i),0);if(o.st<9){i.obst.push({x:o.x,z:o.z,r:o.st===0?3.4:0});for(let p of[-1,1]){let x=a.root.localToWorld(new F(p*2.1,8.6,-3.2));n.torches.add(x.x,x.y,x.z,1.5,(o.i*.21+p*.1+.2)%1)}for(let p=0;p<4;p++){let x=a.root.localToWorld(new F(-1.4+p*.95,3.75,p%2*2-1.2));i.crew(x.x,x.y,x.z,o.h+Z0(p),e*3+p*7,6,0,(p*.27+.1)%1,p%2,.8,0,1)}}}for(let o=0;o<this.dn;o++){let a=this.dp[o];if(a.t>14)continue;a.t+=t;let c=Bt(a.p.x,a.p.z)+.2;(a.p.y>c||a.v.y>0)&&(a.v.y-=15*t,a.p.addScaledVector(a.v,t),this._q.set(a.w.x*t*.5,a.w.y*t*.5,a.w.z*t*.5,1).normalize(),a.q.premultiply(this._q),a.p.y<c&&(a.p.y=c,a.v.y<-5?(a.v.multiplyScalar(.35),a.v.y*=-1):a.v.set(0,0,0))),a.t>10&&(a.p.y-=t*.4),a.t>14&&(a.p.y=-90),a.t<3&&Ct()<t*.8&&this.W.P.emit(0,a.p.x,a.p.y,a.p.z,0,.8,0,.6,.35,.8),this.deb.setMatrixAt(o,this._m.compose(a.p,a.q,a.s))}this.deb.instanceMatrix.needsUpdate=!0}},Z0=s=>[-.5,.3,.8,-1][s];var Pe=()=>new F,fo=class{constructor(t){this.W=t,this.balls=[],this.fires=[],this.flash=0,this.bolts=[],this.rings=[],this.arcs=[];let e=420;this.boltM=new ue({transparent:!0,depthWrite:!1,blending:xn,side:_e,uniforms:{uK:{value:1},uC:{value:new F(1,1,1)}},vertexShader:"attribute vec3 d;attribute vec2 s;varying float vS,vW;void main(){vec3 c=normalize(cameraPosition-position);vec3 r=normalize(cross(d,c));float dist=length(cameraPosition-position);float w=max(s.y*5.,dist*.0045*min(1.,s.y*2.5));vS=s.x;vW=s.y;gl_Position=projectionMatrix*viewMatrix*vec4(position+r*s.x*w,1.);}",fragmentShader:"varying float vS,vW;uniform float uK;uniform vec3 uC;void main(){float a=abs(vS);float core=smoothstep(.22,.05,a),gl=exp(-a*a*7.)-.0009;gl_FragColor=vec4((vec3(1.)*core*26.+uC*gl*3.4)*uK*min(1.,vW*1.6+.12),1.);}"});for(let c=0;c<8;c++){let l=new Ce;l.setAttribute("position",new Zt(new Float32Array(e*4*3),3)),l.setAttribute("d",new Zt(new Float32Array(e*4*3),3)),l.setAttribute("s",new Zt(new Float32Array(e*4*2),2));let u=new Uint16Array(e*6);for(let h=0;h<e;h++)u.set([h*4,h*4+1,h*4+2,h*4+2,h*4+1,h*4+3],h*6);l.setIndex(new Zt(u,1));let f=this.boltM.clone(),d=new Yt(l,f);d.frustumCulled=!1,d.visible=!1,d.renderOrder=30,t.e.scene.add(d),this.bolts.push({q:d,g:l,t:9,life:1,MAXS:e})}let n=new kn(2,2);n.rotateX(-Math.PI/2);for(let c=0;c<10;c++){let l=new Yt(n,new ue({transparent:!0,depthWrite:!1,blending:xn,side:_e,uniforms:{uT:{value:0},uC:{value:Pe()}},vertexShader:"varying vec2 q;void main(){q=uv*2.-1.;vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);p.z-=.002*p.w;gl_Position=p;}",fragmentShader:"varying vec2 q;uniform float uT;uniform vec3 uC;void main(){float r=length(q);float w=.05+.16*(1.-uT);float a=smoothstep(w,0.,abs(r-uT*.95))*(1.-uT)*(1.-uT)+smoothstep(uT,uT*.3,r)*.10*(1.-uT);gl_FragColor=vec4(uC*a,1.);}"}));l.visible=!1,l.frustumCulled=!1,l.renderOrder=11,t.e.scene.add(l),this.rings.push({m:l,t:9,life:1})}this.hits=[0,1,2,3,4,5].map(()=>new ce(0,1,0,-9)),this.hi=0,this.shieldM=new ue({transparent:!0,depthWrite:!1,blending:xn,side:_e,uniforms:{...It,uK:{value:0},uH:{value:this.hits}},vertexShader:"varying vec3 vN,vP,vL;void main(){vL=normalize(position);vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 vN,vP,vL;uniform float uK,uTime;uniform vec4 uH[6];uniform sampler2D tNoise2;
        vec2 hex(vec2 p){vec2 s=vec2(1.,1.732);vec2 a=mod(p,s)-s*.5,b=mod(p+s*.5,s)-s*.5;vec2 g=dot(a,a)<dot(b,b)?a:b;g=abs(g);return vec2(.5-max(g.x,dot(g,normalize(s))),0.);}
        void main(){float f=1.-abs(dot(normalize(cameraPosition-vP),vN));vec2 q=vec2(atan(vL.x,vL.z)*4.7,asin(clamp(vL.y,-1.,1.))*5.);float h=smoothstep(.055,.0,hex(q*1.5).x);float n=texture2D(tNoise2,q*.09+uTime*.03).r;float rise=smoothstep(uK*2.4-1.2,uK*2.4-1.5,vL.y);float edge=smoothstep(.10,0.,abs(vL.y-(uK*2.4-1.35)))*step(uK,.98);
          float hit=0.;for(int i=0;i<6;i++){float t=uTime-uH[i].w;if(t<1.4){float d=acos(clamp(dot(vL,uH[i].xyz),-1.,1.));hit+=exp(-pow((d-t*1.9)*7.,2.))*exp(-t*2.6)*2.6+exp(-d*d*9.)*exp(-t*4.)*3.;}}
          float band=pow(.5+.5*sin(vL.y*18.-uTime*2.4+n*6.),6.);float a=pow(f,3.2)*.85+h*(.05+.22*band+.30*min(hit,2.))+min(hit,1.6)*.16+.012;a*=rise;vec3 c=mix(vec3(.12,.42,1.),vec3(.75,.93,1.),clamp(pow(f,5.)+hit*.6,0.,1.));c=mix(c,vec3(1.,.75,.4),clamp(hit*.35,0.,.6));gl_FragColor=vec4(c*(a*1.9+edge*2.),1.);}`}),this.shield=new Yt(new Wr(1,24),this.shieldM),this.shield.visible=!1,this.shield.renderOrder=22,this.shield.frustumCulled=!1,t.e.scene.add(this.shield),this.sk=0,this.sr=6;let i=26,r=new Ce;this.tn=i,this.tp=new Float32Array(i*2*3),r.setAttribute("position",new Zt(this.tp,3));let o=new Float32Array(i*2*2),a=[];for(let c=0;c<i;c++)if(o.set([c/(i-1),0,c/(i-1),1],c*4),c<i-1){let l=c*2;a.push(l,l+1,l+2,l+2,l+1,l+3)}r.setAttribute("uv",new Zt(o,2)),r.setIndex(a),this.trailM=new ue({transparent:!0,depthWrite:!1,blending:xn,side:_e,uniforms:{uK:{value:0},tNoise2:It.tNoise2},vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 q;uniform float uK;uniform sampler2D tNoise2;void main(){float n=texture2D(tNoise2,q*vec2(.9,.25)).g;float a=pow(1.-q.x,1.7)*smoothstep(0.,.07,q.x)*smoothstep(0.,.75,q.y)*smoothstep(1.02,.93,q.y);gl_FragColor=vec4(mix(vec3(.12,.45,1.4),vec3(2.4,3.2,4.),q.y*q.y)*a*uK*(.4+n)*1.5,1.);}"}),this.trail=new Yt(r,this.trailM),this.trail.frustumCulled=!1,this.trail.renderOrder=21,t.e.scene.add(this.trail),this.th=[]}ring(t,e,n,i=.6){let r=this.rings[0];for(let o of this.rings)o.t>r.t&&(r=o);r.t=0,r.life=i,r.m.visible=!0,r.m.position.copy(t),r.m.position.y+=.35,r.m.scale.setScalar(e),r.m.material.uniforms.uC.value.set(...n)}bolt(t,e,{w:n=1,life:i=.42,branches:r=5,jag:o=.16,col:a=[.42,.62,1.5]}={}){let c=this.bolts[0];for(let p of this.bolts)p.t/p.life>c.t/c.life&&(c=p);let l=c.g.attributes.position.array,u=c.g.attributes.d.array,f=c.g.attributes.s.array,d=0,h=(p,x,M,b)=>{if(d>=c.MAXS)return;let C=x.x-p.x,w=x.y-p.y,R=x.z-p.z,T=d*12;l.set([p.x,p.y,p.z,p.x,p.y,p.z,x.x,x.y,x.z,x.x,x.y,x.z],T);for(let S=0;S<4;S++)u.set([C,w,R],T+S*3);f.set([-1,M,1,M,-1,b,1,b],d*8),d++},g=(p,x,M,b,C)=>{let w=[p.clone(),x.clone()],R=p.distanceTo(x)*o;for(let T=0;T<M;T++){let S=[w[0]];for(let y=0;y<w.length-1;y++){let D=w[y].clone().lerp(w[y+1],L(.4,.6));D.x+=L(-R,R),D.y+=L(-R,R)*.5,D.z+=L(-R,R),S.push(D,w[y+1])}w=S,R*=.52}for(let T=0;T<w.length-1;T++)h(w[T],w[T+1],ct(b,C,T/(w.length-1)),ct(b,C,(T+1)/(w.length-1)));return w},v=g(t,e,6,n*.8,n),m=t.distanceTo(e);for(let p=0;p<r;p++){let x=v.length*L(.12,.85)|0,M=v[x],b=e.clone().sub(t).normalize(),C=M.clone().addScaledVector(b,m*L(.1,.3));C.x+=L(-1,1)*m*.2,C.z+=L(-1,1)*m*.2,C.y+=L(-.2,.4)*m*.06,g(M,C,4,n*.4,n*.05)}c.g.setDrawRange(0,d*6);for(let p of["position","d","s"])c.g.attributes[p].needsUpdate=!0;return c.t=0,c.life=i,c.q.visible=!0,c.q.material.uniforms.uC.value.set(...a),v}flashAt(t,e){e>this.flash*.6&&(It.uFlashPos.value.copy(t),this.flash=Math.max(this.flash,e))}lightning(t,{r:e=8.5,dmg:n=36,quiet:i=!1,hero:r=!0}={}){let o=this.W,a=Pe().set(t.x+L(-50,50),L(270,340),t.z+L(-70,20));this.bolt(a,t,{w:1.15,life:.55,branches:7}),o.later(.09,()=>this.bolt(a,t,{w:.8,life:.3,branches:3})),this.flashAt(Pe().set(t.x,t.y+46,t.z),3.2),Ne.burst(Pe().set(t.x,t.y+4,t.z),Pe().set(26,36,60),70,.5);let c=o.P;c.burst(3,t,70,24,.9,.035,.012,[3.4,4.6,8],{up:7,drag:.7}),c.burst(5,t,16,5,.5,1.3,.2,[1.1,1.7,4]),c.burst(2,t,16,8,2.2,1,4.6,[.11,.1,.1],{flat:.25,up:1.2,drag:1.6}),c.burst(4,t,26,9,2,.05,.02,[4,2,.7],{up:4}),this.ring(t,e*1.6,[1.6,2.6,6],.5);let l=Bt(t.x,t.z);t.y-l<4&&(o.terrain.scorch(t.x,t.z,e*.62,.95),this.fire(t.x,t.z,5,.8));let u=o.army.blast(t,e,11.5,{up:1.15,char:1});o.siege.splash(t,3.5,n);for(let f=0;f<3;f++){let d=o.army.nearest(t.x+L(-20,20),t.z+L(-20,20),9);if(d>=0){let h=Pe().set(o.army.x[d],o.army.y[d]+1.2,o.army.z[d]);this.bolt(Pe().set(t.x,t.y+1,t.z),h,{w:.22,life:.32,branches:0,jag:.12}),u+=o.army.blast(h,2.6,7,{char:1})}}return o.shake(.85,t),o.audio.thunder(t,1),o.credit(u),u}strikeDistant(){let t=L(-1.2,1.2),e=L(700,1500),n=Pe().set(Math.sin(t)*e,L(40,160),-Math.cos(t)*e-60),i=n.clone();i.y=L(620,800),i.x+=L(-120,120),Ct()<.6&&this.bolt(i,n,{w:2.8,life:.45,branches:6,jag:.13}),this.flashAt(i,L(.5,1.3)),this.W.audio.thunder(n,.35,e/900)}fireball(t,e,{sp:n=78,owner:i="hero",r=9,col:o}={}){this.balls.push({p:t.clone(),v:e.clone().multiplyScalar(n),t:0,owner:i,r}),this.W.audio.cast("fire",t),this.W.P.burst(3,t,14,8,.4,.02,.01,[6,3,1])}fire(t,e,n=12,i=1){this.fires.length>46&&this.fires.shift(),this.fires.push({x:t,z:e,y:Bt(t,e),t:0,life:n,size:i,a:0})}explode(t,{r:e=9,force:n=13,big:i=1,scorch:r=1,dmg:o=30,hero:a=!1}={}){let c=this.W,l=c.P,u=Bt(t.x,t.z),f=t.y-u<e*.6;l.burst(0,t,46*i|0,16*i,1.15,1.5*i,6.2*i,[1.15,1,.9],{up:4,drag:2.4,flat:f?.7:1}),l.burst(0,t,16,6,.8,2.8*i,7*i,[1.5,1.3,1.1],{drag:3}),l.burst(1,t,20*i|0,8*i,3.6,2*i,7.5*i,[.055,.048,.046],{up:4.5,drag:1.6}),l.burst(4,t,70*i|0,17,2.6,.07,.03,[6,2.2,.4],{up:8,drag:.9}),l.burst(3,t,46*i|0,30,.9,.045,.015,[8,4.2,1.4],{up:6,drag:1}),f&&(l.burst(2,t,18,11*i,2.6,1.4,6*i,[.12,.1,.08],{flat:.15,drag:1.8}),r&&c.terrain.scorch(t.x,t.z,e*.9,1),r&&this.fire(t.x,t.z,L(8,14),1.3*i)),Ne.burst(Pe().set(t.x,t.y+3,t.z),Pe().set(95,36,9).multiplyScalar(i),e*7.5,.9),this.ring(Pe().set(t.x,Math.max(u,t.y-1),t.z),e*2,[5,1.9,.5],.55);let d=c.army.blast(t,e*1.15,n,{char:.75});return o&&c.siege.splash(t,e*.35,o),c.shake(.75*i,t),c.audio.boom(t,i),a&&c.credit(d),d}shieldHit(t){let e=this.hits[this.hi++%6],n=Pe().copy(t).sub(this.shield.position).normalize();e.set(n.x,n.y,n.z,It.uTime.value)}update(t,e){let n=this.W,i=n.P;this.flash*=Math.exp(-t*7.5),this.flash<.004&&(this.flash=0),It.uFlash.value=this.flash*(this.flash>.05?.72+.5*Math.sin(e*88)*Math.sin(e*47):1);for(let u of this.bolts){if(!u.q.visible)continue;u.t+=t;let f=1-u.t/u.life;if(f<=0){u.q.visible=!1;continue}u.q.material.uniforms.uK.value=f*f*(.65+.6*Math.abs(Math.sin(u.t*70)))}for(let u of this.rings){if(!u.m.visible)continue;u.t+=t;let f=u.t/u.life;if(f>=1){u.m.visible=!1;continue}u.m.material.uniforms.uT.value=1-Math.pow(1-f,2.4)}let r=Pe();for(let u=this.balls.length-1;u>=0;u--){let f=this.balls[u];f.t+=t,f.v.y-=5*t;let d=null,h=3;for(let v=0;v<h&&!d;v++){f.p.addScaledVector(f.v,t/h);let m=Bt(f.p.x,f.p.z);if(f.p.y<m+.3&&(f.p.y=m+.3,d="g"),!d){let p=f.v.length();r.copy(f.v).divideScalar(p),n.siege.ray(f.p,r,5)?d="s":f.p.y-m<2.4&&n.army.nearest(f.p.x,f.p.z,1.1)>=0?d="a":n.boss.active&&n.boss.test(f.p,2.6)?d="d":f.p.z>-3.2&&f.p.z<2.5&&f.p.y<25&&f.owner==="hero"&&n.hero.mode!=="tower"&&(d="w")}}let g=Math.max(1,Math.round(t*150));for(let v=0;v<g;v++){let m=v/g;r.copy(f.p).addScaledVector(f.v,-t*m),i.emit(0,r.x+L(-.2,.2),r.y+L(-.2,.2),r.z+L(-.2,.2),f.v.x*.12+L(-1,1),f.v.y*.12+L(-1,1),f.v.z*.12+L(-1,1),L(.28,.6),.95,.35,1.5,1.25,1.1,2),Ct()<.5&&i.emit(4,r.x,r.y,r.z,L(-3,3),L(-2,3),L(-3,3),L(.5,1.3),.045,.02,6,2.4,.5,1),Ct()<.2&&i.emit(1,r.x,r.y,r.z,0,.5,0,L(1,1.8),.5,1.6,.05,.045,.045,1)}(u===0||f.owner==="hero")&&Ne.set(1,f.p,r.set(34,14,4),38),(d||f.t>5)&&(Ne.off(1),d==="d"?(n.boss.damage(46,f.p),this.explode(f.p,{r:7,force:6,scorch:0,dmg:0,hero:!0})):this.explode(f.p,{r:f.r,hero:!0,dmg:34}),this.balls.splice(u,1))}for(let u=this.fires.length-1;u>=0;u--){let f=this.fires[u];if(f.t+=t,f.t>f.life){this.fires.splice(u,1);continue}let d=ut((f.life-f.t)/3)*ut(f.t*2+.3);f.a+=t*13*d*Math.min(1.8,f.size);let h=f.size;for(;f.a>1;){f.a-=1;let g=L(0,jt),v=Math.sqrt(Ct())*2.1*h;i.emit(0,f.x+Math.cos(g)*v,f.y+.35,f.z+Math.sin(g)*v,L(-.2,.2),L(1.4,2.9)*Math.sqrt(h),L(-.2,.2),L(.6,1.15),.55*h*d+.15,1.35*h*d+.2),Ct()<.16&&i.emit(1,f.x+L(-1,1),f.y+2.4*h,f.z+L(-1,1),0,2.2,0,L(3,5.5),1.2*h,4.6*h,.05,.045,.045,.4),Ct()<.32&&i.emit(4,f.x+L(-1,1)*h,f.y+1,f.z+L(-1,1)*h,L(-1,1),L(2,5),L(-1,1),L(1,2.6),.04,.02,5,1.8,.3,.6)}}let o=n.hero,a=o.shielding;this.sk=Tt(this.sk,a?1:0,a?5.5:7,t),this.shield.visible=this.sk>.02,this.shieldM.uniforms.uK.value=this.sk;let c=o.mode==="tower"?9.8:o.mode==="ride"?24:4.4;if(this.sr=Tt(this.sr,c,6,t),this.shield.position.copy(o.mode==="ride"?n.ilmar.pos:o.pos),o.mode!=="ride"&&(this.shield.position.y+=.6),this.shield.scale.setScalar(this.sr),a&&Ct()<t*40){let u=L(0,jt);i.emit(5,this.shield.position.x+Math.cos(u)*this.sr,this.shield.position.y+L(-.5,2),this.shield.position.z+Math.sin(u)*this.sr,0,2,0,.9,.18,.05,.6,1.5,4)}let l=o.trail;if(l>0){o.tipWorld(r);let u=Pe();o.gripWorld(u),this.th.unshift([r.clone(),u])}else this.th.length&&this.th.pop();if(this.th.length>this.tn&&(this.th.length=this.tn),this.trailM.uniforms.uK.value=Tt(this.trailM.uniforms.uK.value,l>0?1:0,l>0?30:9,t),this.trail.visible=this.th.length>1,this.trail.visible){for(let u=0;u<this.tn;u++){let f=this.th[Math.min(u,this.th.length-1)],d=ct(.3,.92,u/this.tn);this.tp.set([ct(f[1].x,f[0].x,d),ct(f[1].y,f[0].y,d),ct(f[1].z,f[0].z,d),ct(f[1].x,f[0].x,1.12),ct(f[1].y,f[0].y,1.12),ct(f[1].z,f[0].z,1.12)],u*6)}this.trail.geometry.attributes.position.needsUpdate=!0}}breath(t,e,n,i){let r=this.W,o=r.P,a=t.mouth(Pe()),c=e.clone().sub(a),l=c.length();c.divideScalar(l);let u=i.sp||62,f=i.cold,d=f?[.35,1.15,3.6]:[.8,.66,.55],h=n*(f?150:230),g=Math.floor(h)+(Ct()<h%1?1:0),v=!1,m=this.shield.position,p=this.sr,x=l;if(!f&&this.sk>.6){let w=a.clone().sub(m),R=w.dot(c),T=w.lengthSq()-p*p*1.04,S=R*R-T;if(S>0){let y=-R-Math.sqrt(S);y>0&&y<l+8&&(v=!0,x=y)}}let M=ut(x/u*1.25,.35,1.5);for(let w=0;w<g;w++){let R=L(.86,1.12)*u,T=i.spread||.055,S=c.x*R+L(-1,1)*u*T,y=c.y*R+L(-1,1)*u*T,D=c.z*R+L(-1,1)*u*T,G=Ct()*n;o.emit(0,a.x+S*G,a.y+y*G,a.z+D*G,S+t.vel.x*.25,y,D+t.vel.z*.25,M*L(.8,1.1),.7,L(3.6,6.4),d[0]*1.25,d[1]*1.2,d[2]*1.1,.42),w%7===0&&o.emit(4,a.x,a.y,a.z,S*.9+L(-5,5),y*.9+L(-4,6),D*.9+L(-5,5),L(1,2.4),.08,.03,f?1:6,f?3:2.2,f?7:.4,.6),w%6===0&&!f&&o.emit(1,a.x+c.x*x*.7,a.y+c.y*x*.7+2,a.z+c.z*x*.7,c.x*12,5,c.z*12,L(2.5,4),2,8,.05,.045,.045,1)}let b=a.clone().addScaledVector(c,x),C=.8+.35*Math.sin(It.uTime.value*31)*Math.sin(It.uTime.value*19);if(Ne.set(f?1:0,Pe().copy(b).addScaledVector(c,-Math.min(6,x*.2)).add(Pe().set(0,3.5,0)),f?Pe().set(14,46,95).multiplyScalar(C):Pe().set(120,44,10).multiplyScalar(C*(v?.28:r.hero.pos.distanceTo(b)<22?.42:.85)),95),v){Ct()<n*14&&this.shieldHit(b);for(let w=0;w<g*.7;w++){let R=b.clone().sub(m).normalize(),T=Pe().set(L(-1,1),L(-1,1),L(-1,1)).cross(R).normalize();o.emit(0,b.x,b.y,b.z,T.x*22+R.x*7,T.y*22+R.y*7,T.z*22+R.z*7,L(.3,.6),.9,2.4,.55,.42,.36,1.6),Ct()<.5&&o.emit(3,b.x,b.y,b.z,T.x*30,T.y*30+4,T.z*30,L(.3,.8),.04,.01,5,5,7,1)}}return{p:b,blocked:v,d:c}}};var ln=(s=0,t=0,e=0)=>new F(s,t,e),po=class{constructor(t,e){this.W=t,this.d=e,this.hp=this.max=1400,this.active=!1,this.st="circle",this.t=0,this.a=0,this.tgt=ln(),this.aim=ln(),this.burnT=0,this.next=14,this.dead=!1,e.pos.set(60,150,-420),e.yaw=.2,e.speed=24,this.spine=["head","neck2","chest","pelvis","tail4"].map(n=>[n,n==="head"?3:n==="chest"?5:n==="pelvis"?3.6:2.4]),this.sp=ln(),this.canBurn=!0}test(t,e){for(let[n,i]of this.spine)if(this.d.b[n].getWorldPosition(this.sp),this.sp.distanceToSquared(t)<(i+e)*(i+e))return!0;return!1}ray(t,e,n,i=1.6){let r=n;for(let[o,a]of this.spine){this.d.b[o].getWorldPosition(this.sp);let c=this.sp.sub(t),l=c.dot(e);if(l<0||l>r)continue;let u=c.lengthSq()-l*l,f=a+i+l*.012;u<f*f&&(r=l)}return r<n?r:null}damage(t,e){if(!this.active||this.dead)return;this.hp-=t,this.d.hit=1;let n=this.W;e&&n.P.burst(3,e,30,18,.8,.05,.02,[8,3,.8],{up:3}),Ct()<.35&&n.audio.roar(this.d.pos,.55,1.25),this.hp<=0?this.die():this.st==="breathe"&&Ct()<t/170&&(this.st="leave",this.t=0)}die(){this.dead=!0,this.st="fall",this.t=0,this.d.dead=1,this.d.deadRoll=this.d.roll,this.d.glowT=0,this.d.jawT=1;{let t=this.d.pos,e=ut(t.x*.6,-42,42),n=ut(t.z,-120,-66),i=Bt(e,n)+3,r=t.z>-14?13:4,o=(r+Math.sqrt(r*r+22*Math.max(t.y-i,4)))/11;this.land=ln(e,i,n),this.fv=ln((e-t.x)/o,r,(n-t.z)/o)}this.W.audio.roar(this.d.pos,1.2,.7),this.W.magic.explode(this.d.pos.clone(),{r:10,force:4,scorch:0,dmg:0}),Ne.off(0),this.W.onBossDown&&this.W.onBossDown()}begin(){this.active=!0,this.st="circle",this.t=0,this.next=2.5}update(t,e){let n=this.W,i=this.d,r=n.hero;if(this.t+=t,this.st==="fall"){let c=Math.max(Bt(i.pos.x,i.pos.z),0);if(this.down)i.deadRoll=Tt(i.deadRoll,Math.round(i.deadRoll/jt)*jt+.38,5,t),i.pitch=Tt(i.pitch,-.02,5,t),i.pos.y=Tt(i.pos.y,c+2.1,5,t),i.flapT=0,i.amp=Tt(i.amp,0,4,t),i.foldT=.72,i.jawT=.35,i.yr=0,i.U.uChar.value=Tt(i.U.uChar.value,.5,.3,t);else if(this.fv.y-=11*t,i.pos.addScaledVector(this.fv,t),i.pitch=Tt(i.pitch,-.75,1,t),i.deadRoll+=t*1.5,i.yaw+=t*.5,i.flapT=.15,i.foldT=.55,i.yr=1,Ct()<t*60&&n.P.emit(0,i.pos.x+L(-3,3),i.pos.y+L(-2,2),i.pos.z+L(-3,3),0,2,0,L(.8,1.6),1.5,4),Ct()<t*40&&n.P.emit(1,i.pos.x+L(-3,3),i.pos.y,i.pos.z+L(-3,3),0,2,0,L(4,7),3,11,.05,.045,.045,.4),i.pos.y<c+3.2){this.down=!0,i.pos.y=c+2.4,this.t=0,n.army.blast(i.pos,34,22,{});for(let l=0;l<9;l++)n.later(l*.07,()=>{let u=L(0,jt),f=L(0,18);n.terrain.scorch(i.pos.x+Math.cos(u)*f,i.pos.z+Math.sin(u)*f,L(6,11),1),n.magic.fire(i.pos.x+Math.cos(u)*f,i.pos.z+Math.sin(u)*f,L(20,40),L(1.4,2.6))});for(let l=0;l<130;l++){let u=L(0,jt),f=L(10,34);n.P.emit(2,i.pos.x,c+1,i.pos.z,Math.cos(u)*f,L(1,9),Math.sin(u)*f,L(3,5.5),3,13,.13,.11,.09,1.1)}n.magic.explode(i.pos.clone(),{r:20,force:20,big:2.2}),n.shake(2.4,i.pos),n.audio.crash(i.pos,1.6),n.onBossLanded&&n.onBossLanded()}i.look=null,i.update(t,this.down?e*.05:e);return}let o=!this.active;if(this.st==="circle"){this.a+=t*(this.active?.2:.145);let c=this.active?95:118,l=ln($0(this.a),0,-125),u=l.x+Math.sin(this.a)*c*.95,f=l.z+Math.cos(this.a)*c*1.12,d=74+16*Math.sin(this.a*1.7)+(this.active?0:14);this.tgt.set(u,Math.max(d,Ze(u,f)+30),f),i.steer(this.tgt,this.active?33:25,t,1.15),i.flapT=i.pitch<-.12?.25:Math.sin(e*.33)>.45?.18:1,i.hoverT=0,i.jawT=Tt(i.jawT,0,2,t),i.glowT=0,i.look=this.active?r.pos:null,!o&&this.t>this.next?(this.t=0,this.st="approach",n.audio.roar(i.pos,1,1),i.jawT=1):o&&this.canBurn&&this.t>this.next&&i.pos.z<-120&&Math.cos(i.yaw)>.3&&(this.t=0,this.next=L(26,38),this.st="strafe",this.aim.set(i.pos.x+Math.sin(i.yaw)*60,0,i.pos.z+Math.cos(i.yaw)*60),n.audio.roar(i.pos,.9,1))}else if(this.st==="strafe"){if(this.tgt.set(ut(i.pos.x*.6,-50,50),Bt(i.pos.x,i.pos.z)+38,i.pos.z+80),i.steer(this.tgt,34,t,1.3),i.flapT=.35,i.jawT=1,i.glowT=1,this.t>.9){let c=i.fwd(ln()),l=ln(i.pos.x+c.x*46,0,i.pos.z+c.z*46);l.z=Math.min(l.z,-22),l.y=Bt(l.x,l.z),i.look=l,this.burn(l,t,!1)}(this.t>4.2||i.pos.z>-55)&&(this.st="leave",this.t=0,Ne.off(0))}else if(this.st==="approach"){let c=r.mode==="tower"?ln(r.pos.x+Math.sin(this.a*3)*26,r.pos.y+7,r.pos.z-50):ln(r.pos.x+Math.sin(this.a*3)*28,r.pos.y+24,r.pos.z-44);r.mode==="ride"&&c.copy(r.pos).addScaledVector(n.ilmar.fwd(ln()),62).add(ln(0,8,0)),c.y=Math.max(c.y,Ze(c.x,c.z)+18),this.tgt.copy(c);let l=i.pos.distanceTo(c);i.steer(c,ct(16,40,ut(l/90)),t,1.9),i.look=r.pos,i.flapT=1,i.glowT=l<70?.9:0,(l<17||this.t>9)&&(this.st="breathe",this.t=0,this.aim.copy(r.pos),n.audio.inhale(i.pos),n.warn())}else if(this.st==="breathe"){i.hoverT=1,i.flapT=1,i.speed=Tt(i.speed,0,2.4,t);let c=r.pos.x-i.pos.x,l=r.pos.z-i.pos.z;if(i.yr=Tt(i.yr,0,3,t),i.yaw+=ut(Ye(i.yaw,Math.atan2(c,l)),-1,1)*t*2.2,i.pitch=Tt(i.pitch,0,3,t),i.pos.addScaledVector(i.fwd(ln()),i.speed*t*.3),r.mode==="ride"){let u=r.pos.clone().sub(i.pos),f=u.length();f>45&&i.pos.addScaledVector(u.normalize(),Math.min(22,f-45)*t)}if(this.aim.lerp(r.pos,1-Math.exp(-t*(r.mode==="ground"?1.35:2.6))),i.look=this.aim,i.glowT=1,this.t<1.25)i.jawT=.35;else if(this.t<4.6){i.jawT=1;let u=this.aim.clone();r.mode==="ground"?u.y=Bt(u.x,u.z):u.y+=.8,this.burn(u,t,!0)}else this.st="leave",this.t=0,Ne.off(0)}else if(this.st==="leave"){Ne.off(0),i.hoverT=0,i.glowT=0,i.jawT=0,i.look=null;let c=i.fwd(ln());this.t<.1&&this.tgt.set(i.pos.x+(Ct()<.5?-1:1)*90,110,i.pos.z-20),i.steer(this.tgt,30,t,1.6),i.flapT=1,this.t>3.6&&(this.st="circle",this.t=0,this.next=this.active?L(3,6)*(.5+.5*this.hp/this.max):L(22,34),this.a=Math.atan2(i.pos.x,i.pos.z+125)+.5)}let a=Ze(i.pos.x,i.pos.z)+13;i.pos.y<a&&(i.pos.y=Tt(i.pos.y,a,4,t)),i.pos.z>4&&i.pos.y<92&&Math.abs(i.pos.x)<70&&(i.pos.y=Tt(i.pos.y,92,1.5,t)),i.update(t,e)}burn(t,e,n){let i=this.W,r=i.hero,o=i.magic.breath(this.d,t,e,{});if(this.burnT-=e,i.shake(.1,r.pos,1),i.audio.flame(1),!o.blocked&&this.burnT<=0){this.burnT=.1;let a=Bt(o.p.x,o.p.z);o.p.y-a<7&&(i.terrain.scorch(o.p.x+L(-2,2),o.p.z+L(-2,2),L(4.5,7.5),1),i.army.ignite(o.p,7.5,.75),Ct()<.32&&i.magic.fire(o.p.x+L(-3,3),o.p.z+L(-3,3),L(16,28),L(1,1.9))),r.mode==="tower"&&n&&Ct()<.3&&i.terrain.scorch(r.pos.x+L(-6,6),r.pos.z+L(-6,6),3,.5)}if(n){let a=r.mode==="tower"?7:r.mode==="ride"?16:6.2;o.blocked?i.blocked+=e:o.p.distanceTo(r.pos)<a&&!r.dodge&&r.burn(e*(r.mode==="ride"?15:30))}}},$0=s=>-6*Math.sin(s);var re=(s=0,t=0,e=0)=>new F(s,t,e),mo=class{constructor(t,e){this.W=t;let{head:n,geo:i}=e;this.g=new Ve,this.b={},this.rest={},this.tip=re(...n.tip);let r=[];for(let c of n.bones){let l=new oi,u=re(...c.pos);this.rest[c.name]=u,c.parent>=0?(l.position.copy(u).sub(this.rest[n.bones[c.parent].name]),r[c.parent].add(l)):(l.position.copy(u),this.g.add(l)),l.rotation.order="YXZ",r.push(l),this.b[c.name]=l}this.g.updateMatrixWorld(!0);let o=new Mi(r);this.U={uCast:{value:0},uHurtK:{value:0}};let a=an(new Xe({roughness:.8,side:_e}),{key:"wizard",uniforms:this.U,vPars:"attribute vec4 aInfo;varying vec4 vI;varying vec3 vR;",vBegin:"vI=aInfo;vR=position;",fPars:"varying vec4 vI;varying vec3 vR;uniform float uCast,uHurtK;float gM,gR;vec3 gE;",fMap:`{float m=vI.y;gM=0.;gR=.85;gE=vec3(0.);float n=texture2D(tNoise2,vec2(vR.x+vR.z,vR.y)*2.1).g,n1=texture2D(tNoise2,vR.xy*.5).r;float wv=.92+.08*sin(vR.y*520.)*sin((vR.x+vR.z)*520.);vec3 c;
       if(m<.22){c=mix(vec3(.060,.085,.135),vec3(.10,.13,.19),n1)*wv;float hem=smoothstep(.10,.12,vR.y)*smoothstep(.185,.165,vR.y);float ru=step(.35,fract(atan(vR.x,vR.z)*7.))*hem;c=mix(c,vec3(.62,.43,.15),ru*.8);gR=mix(.88,.4,ru);gM=ru*.8;c=mix(c,vec3(.05,.042,.035),smoothstep(.28,.05,vR.y)*(.4+.6*n));}
       else if(m<.27){c=mix(vec3(.17,.185,.215),vec3(.26,.27,.30),n1)*wv;if(vI.w>.5){float e=smoothstep(.03,.0,abs(vR.y-.30))+smoothstep(.02,.0,abs(vR.y-.36));c=mix(c,vec3(.55,.40,.16),e*.8);float s=length(vec2(vR.x*1.3,vR.y-1.0));float em=smoothstep(.012,.0,abs(s-.13))+smoothstep(.05,.03,length(vec2(vR.x*2.2,vR.y-1.0)));c=mix(c,vec3(.65,.47,.18),clamp(em,0.,1.)*.85);c=mix(c,vec3(.05,.042,.035),smoothstep(.4,.13,vR.y)*(.4+.6*n));}}
       else if(m<.35){c=vec3(.42,.30,.12)*(.7+.5*n);gR=.55;}else if(m<.5){c=vec3(.07,.045,.03);}else if(m<.65){c=vec3(.50,.32,.23)*(.85+.25*n);gR=.55;}else if(m<.75){float h=texture2D(tNoise2,vec2(vR.x*16.,vR.y*1.2)).a;c=vec3(.72,.72,.74)*(.55+.6*h);gR=.6;}
       else if(m<.85){c=vec3(.02);float pu=.8+.2*sin(uTime*3.);gE=mix(vec3(.35,1.1,3.4),vec3(3.,4.2,6.),clamp(uCast,0.,1.))*(vI.w>.5?(1.3+uCast*5.)*pu:1.6+uCast*3.);gR=.1;}
       else if(m<.95){float g=texture2D(tNoise2,vec2(vR.x*9.,vR.z*.9)).g;c=vec3(.15,.095,.055)*(.45+g);gR=.6;}else{c=vec3(.80,.56,.22);gM=1.;gR=.28;}
       c*=mix(1.,.62,uWet*.8);gR=mix(gR,gR*.6,uWet*.6);diffuseColor.rgb=c*mix(.35,1.,vI.x);gE+=vec3(1.2,.1,.02)*uHurtK*.09;}`,fRough:"roughnessFactor=gR;",fEmis:"totalEmissiveRadiance+=gE;metalnessFactor=gM;",trans:"reflectedLight.indirectDiffuse*=vI.x;{float rim=pow(1.-max(dot(normal,normalize(vViewPosition)),0.),3.);float bk=pow(max(dot(normalize(wPos-cameraPosition),uSunDir),0.),2.);reflectedLight.directSpecular+=(uSunCol*uSunI*bk*1.1*sunHorizon(wPos)+uAmb*.35)*rim*vI.x;reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(.3,.7,1.8)*uCast*.30*smoothstep(.6,1.9,vR.y);}"});for(let c of["body","staff"]){let l=new _i(i[c],a);l.bind(o,new zt),l.castShadow=l.receiveShadow=!0,l.frustumCulled=!1,this.g.add(l)}t.e.scene.add(this.g),this.pos=this.g.position,this.pos.set(Te.x,Te.y,Te.z-5.2),this.yaw=Math.PI,this.cy=Math.PI,this.cp=-.16,this.vel=re(),this.mode="tower",this.hp=100,this.mana=100,this.keys={},this.mb=[0,0,0],this.shielding=!1,this.dodge=0,this.trail=0,this.ph=0,this.pose={},this.cds={bolt:0,fire:0,melee:0,dodge:0,step:0},this.cast=0,this.castK="",this.combo=0,this.comboT=0,this.sw=-1,this.lastHurt=9,this.aimP=re(0,5,-80),this.aimD=60,this.camP=re(),this.camQ=new Ie,this.shk=0,this.bl=1,this.bp=re(),this.bq=new Ie,this.air=0,this.vy=0,this.stats={bolts:0,fireballs:0,strikes:0,rides:0,wards:0},this.fov=58,this.ride=0,this._p=re(),this._q=re(),this.lastV=re(),this.free=!1}get ground(){return this.mode==="ground"&&this.hp>0}get x(){return this.pos.x}get z(){return this.pos.z}dir(t,e=this.cy,n=this.cp){let i=Math.cos(n);return t.set(Math.sin(e)*i,Math.sin(n),Math.cos(e)*i)}tipWorld(t){return this.b.foreR.localToWorld(t.copy(this.tip).sub(this.rest.foreR))}gripWorld(t){return this.b.foreR.localToWorld(t.set(-.02,-.32,.05))}blend(){this.bp.copy(this.W.e.camera.position),this.bq.copy(this.W.e.camera.quaternion),this.bl=0}hurt(t,e,n=0){if(!(this.hp<=0||this.dodge>0||this.mode==="mount")){if(this.shielding){this.mana-=t*.4,e&&this.W.magic.shieldHit(e),this.W.audio.ward(.4);return}if(this.hp-=t,this.lastHurt=0,this.W.e.grade.hurt=1,this.W.shake(.25,this.pos),this.W.audio.hurt(),n&&e){let i=this._p.copy(this.pos).sub(e).setY(0).normalize();this.vel.addScaledVector(i,n*1.6)}this.hp<=0&&this.fallen()}}burn(t){this.hp<=0||this.mode==="mount"||this.shielding||(this.hp-=t,this.lastHurt=0,this.W.e.grade.hurt=Math.min(1,this.W.e.grade.hurt+.2),this.hp<=0&&this.fallen())}fallen(){this.hp=0,this.W.fallen()}bolt(){let t=this.W;if(this.cds.bolt>0||this.mana<20||this.hp<=0)return!1;this.cds.bolt=.85,this.mana-=20,this.cast=1,this.castK="bolt",this.stats.bolts++;let e=this.aimP.clone(),n=this.aimBoss;t.audio.cast("bolt",this.pos);let i=this.tipWorld(re());return t.P.burst(5,i,18,5,.5,.2,.03,[.8,1.7,4.5]),t.later(.16,()=>{if(n&&t.boss.active&&!t.boss.dead){let r=t.boss.d.b.chest.getWorldPosition(re());t.boss.damage(62,r),t.magic.lightning(r,{r:7})}else t.magic.lightning(e)}),!0}fire(){let t=this.W;if(this.cds.fire>0||this.mana<12||this.hp<=0)return!1;this.cds.fire=.42,this.mana-=12,this.cast=1,this.castK="fire",this.stats.fireballs++;let e=this.tipWorld(re()),n=this.aimP.clone();if(this.aimBoss&&t.boss.d){let a=e.distanceTo(n);n.addScaledVector(t.boss.d.vel,a/95)}let i=this.mode==="ride"?120:82,r=n.sub(e),o=r.length()/i;return r.y+=2.5*o*o,r.normalize(),t.magic.fireball(e,r,{sp:i}),Ne.burst(e,re(20,9,3),14,.25),!0}melee(){if(this.cds.melee>0||this.hp<=0||this.mode!=="ground")return!1;this.comboT<=0&&(this.combo=0),this.sw=0,this.swN=this.combo,this.combo=(this.combo+1)%3,this.comboT=1.1,this.cds.melee=this.swN===2?.72:.44,this.swH=!1,this.stats.strikes++;let t=this.dir(re()).setY(0).normalize();return this.vel.addScaledVector(t,4.5),this.W.audio.swing(this.swN),!0}roll(){if(this.mode!=="ground"||this.cds.dodge>0||this.hp<=0)return!1;this.cds.dodge=1.1,this.dodge=.34;let t=this.move(re());return t.lengthSq()<.01&&this.dir(t).setY(0).negate(),t.normalize(),this.vel.copy(t).multiplyScalar(19),this.W.audio.cast("dash",this.pos),!0}move(t){let e=this.keys,n=(e.KeyW||e.ArrowUp?1:0)-(e.KeyS||e.ArrowDown?1:0),i=(e.KeyD||e.ArrowRight?1:0)-(e.KeyA||e.ArrowLeft?1:0),r=Math.sin(this.cy),o=Math.cos(this.cy);return t.set(r*n-o*i,0,o*n+r*i)}step(t){let e=this.W;if(this.cds.step>0||this.hp<=0||this.mode==="mount")return!1;this.cds.step=1.6;let n=this.mode==="ride";if(t===void 0&&(t=this.mode==="ground"?"tower":"ground"),t===this.mode)return!1;n&&e.release(),this.bl=1,this.fov=78;let i=this.pos.clone();if(e.P.burst(5,i.clone().add(re(0,1,0)),44,9,.7,.26,.03,[.8,1.8,5]),t==="ground"){let r=n?i.x:0,o=n?i.z:-27;if(o=ut(o,-300,-16),r=ut(r,-70,70),n){let a=Ms(o),c=to(o)-22;r=ut(i.x,a-c,a+c)}this.pos.set(r,Bt(r,o),o),this.mode="ground",this.g.rotation.set(0,this.yaw,0),this.cp=-.06,n||(this.cy=Math.PI),e.magic.bolt(re(r+L(-40,40),290,o+L(-30,30)),this.pos.clone(),{w:1.3,life:.6,branches:8}),e.magic.flashAt(re(r,40,o),2.6),e.credit(e.army.blast(this.pos,9,11,{char:.7})),e.terrain.scorch(r,o,6,.8),e.magic.ring(this.pos,16,[1.5,2.6,6],.6),e.P.burst(2,this.pos,24,10,2,1,4,[.11,.1,.09],{flat:.15}),e.shake(1,this.pos),e.audio.thunder(this.pos,1)}else this.pos.set(Te.x,Te.y,Te.z-5.2),this.mode="tower",this.cy=Math.PI,this.cp=-.2,e.magic.flashAt(re(0,110,0),1.6),e.audio.thunder(this.pos,.6),e.P.burst(5,this.pos.clone().add(re(0,1,0)),50,8,.8,.24,.03,[.8,1.8,5]);return this.g.quaternion.setFromEuler(new Fe(0,this.yaw,0)),this.vel.set(0,0,0),!0}aim(){let t=this.W,e=t.e.camera,n=e.getWorldDirection(re()),i=e.position,r=520;this.aimBoss=!1;let o=this.mode==="ride"?32:this.mode==="tower"?6:4;for(let c=o;c<520;c+=c<60?1.2:3.5){let l=i.x+n.x*c,u=i.y+n.y*c,f=i.z+n.z*c,d=c<420?Bt(l,f):Ze(l,f);if(this.mode==="ground"&&f>-4?d=Math.max(d,26):Math.abs(f)<4&&(d=Math.max(d,25.3)),u<d){r=c;break}}let a=t.siege.ray(i,n,r);if(a&&(r=a.t),t.boss.active&&!t.boss.dead){let c=t.boss.ray(i,n,620,this.mode==="ride"?5:3.4);c&&(c<r||r>=519)&&(r=c,this.aimBoss=!0)}this.aimP.copy(i).addScaledVector(n,r),this.aimBoss||(this.aimP.z>-9&&(this.aimP.z=-9-L(0,1)),r<519&&!a&&(this.aimP.y=Bt(this.aimP.x,this.aimP.z))),this.aimD=r}update(t,e,n){let i=this.W,r=this.keys,o=this.b;for(let w in this.cds)this.cds[w]=Math.max(0,this.cds[w]-t);if(this.comboT-=t,this.cast=Math.max(0,this.cast-t*2.1),this.dodge=Math.max(0,this.dodge-t),this.lastHurt+=t,n){this.aim();let w=this.hp>0;this.shielding=w&&!!(r.KeyF||r.ShiftRight)&&this.mana>2&&this.mode!=="mount",this.shielding?(this.ws||(this.ws=1,this.stats.wards++,i.audio.ward(1)),this.mana-=t*13,this.mana<=2&&(this.wardLock=1)):this.ws=0,this.wardLock&&(this.shielding=!1,this.mana>22&&(this.wardLock=0)),this.mb[0]&&(this.mode==="ground"?this.melee():this.mode==="tower"&&this.fire()),this.mb[2]&&this.fire(),r.KeyQ&&this.bolt()}else this.shielding=!1;this.mana=ut(this.mana+t*(this.shielding?0:15),0,100),this.hp>0&&this.lastHurt>4&&(this.hp=Math.min(100,this.hp+t*7)),i.e.grade.hurt=Tt(i.e.grade.hurt,this.hp<30&&this.hp>0?.5+.2*Math.sin(e*5):0,2.4,t);let a=n&&this.hp>0?this.move(this._p):this._p.set(0,0,0),c=0,l=this._q.copy(this.pos);if(this.mode==="tower"||this.mode==="ground"){let w=this.mode==="tower",R=(r.ShiftLeft?1.6:1)*(w?3.6:6.1)*(this.shielding?.45:1)*(this.sw>=0?.45:1);a.lengthSq()>.01&&a.normalize();let T=a.multiplyScalar(R);if(this.dodge<=0&&(this.vel.x=Tt(this.vel.x,T.x,9,t),this.vel.z=Tt(this.vel.z,T.z,9,t)),this.pos.x+=this.vel.x*t,this.pos.z+=this.vel.z*t,c=Math.hypot(this.vel.x,this.vel.z),w){let D=this.pos.x-Te.x,G=this.pos.z-Te.z,B=Math.hypot(D,G);B>6.9&&(this.pos.x=Te.x+D/B*6.9,this.pos.z=Te.z+G/B*6.9),this.pos.y=Te.y+.03}else{this.pos.z=ut(this.pos.z,-318,-6.6);let D=Ms(this.pos.z),G=to(this.pos.z)-9;this.pos.x=ut(this.pos.x,D-G,D+G);for(let B of i.army.obst){if(!B.r)continue;let Z=this.pos.x-B.x,I=this.pos.z-B.z,U=Math.hypot(Z,I);U<B.r+.4&&U>.01&&(this.pos.x=B.x+Z/U*(B.r+.4),this.pos.z=B.z+I/U*(B.r+.4))}if(this.pos.y=Tt(this.pos.y,Bt(this.pos.x,this.pos.z),24,t),this.dodge>0)for(let B=0;B<4;B++)i.P.emit(5,this.pos.x+L(-.3,.3),this.pos.y+L(.2,1.8),this.pos.z+L(-.3,.3),0,.4,0,.5,.4,.05,.4,1.1,3.2);if(i.army.heroHits&&n){let B=Math.min(i.army.heroHits,4);this.hurt(B*4.2,null)}}let S=this.cast>.15||this.shielding||this.sw>=0,y=S?this.cy:c>.6?Math.atan2(this.vel.x,this.vel.z):w?this.cy:this.yaw;this.yaw+=Ye(this.yaw,y)*(1-Math.exp(-t*(S?16:9))),this.g.rotation.set(0,this.yaw,0),this.ph+=c*t*1.95,c>1&&Math.floor(this.ph/Math.PI)!==Math.floor((this.ph-c*t*1.95)/Math.PI)&&i.audio.foot(w)}let u=Math.sin(this.ph),f=Math.cos(this.ph),d=ut(c/5.5),h=ut((c-5)/5),g=Math.sin(e*1.6),v={},m=(w,R=0,T=0,S=0)=>v[w]=[R,T,S],p=.62*d+.25*h;if(m("legL",-u*p),m("legR",u*p),m("shinL",Math.max(0,f)*p*1.3),m("shinR",Math.max(0,-f)*p*1.3),m("hips",.03*d,u*.08*d,0),m("spine",.04+.1*d+.14*h+.012*g,-u*.12*d,0),m("head",-.04-.08*d,0,0),m("armR",-.42+.16*u*d,0,-.1),m("foreR",-1.1-.05*g),m("armL",.05+.42*u*d*1.1,0,.1+.02*g),m("foreL",-.35-.5*d),this.castK==="bolt"&&this.cast>.1){let w=te(1,.8,this.cast)*te(.1,.3,this.cast);m("armR",ct(-.42,-2.35,w),0,-.2*w),m("foreR",ct(-1.1,.35,w)),m("armL",-.3*w,0,.9*w),m("foreL",-.5),m("spine",-.16*w,-.1*w,0),m("head",-.3*w)}if(this.castK==="fire"&&this.cast>.25){let w=te(1,.85,this.cast)*te(.25,.5,this.cast);m("armR",ct(-.42,-1.35,w),.15*w,-.1),m("foreR",ct(-1.1,.55,w)),m("spine",.16*w,.35*w,0),m("armL",.5*w,0,.35*w),m("foreL",-.7)}if(this.shielding&&(m("armR",-1.55,.1,-.15),m("foreR",.05),m("armL",-1.45,-.1,.25),m("foreL",-.25),m("spine",.1,0,0),m("head",.02),m("legL",-.28-u*p*.5),m("legR",.25+u*p*.5),m("shinL",.2),m("shinR",.12)),this.sw>=0){let w=this.swN===2?.62:.4;this.sw+=t/w;let R=this.sw,T=this.swN===2?.46:.4,S=te(.12,.62,R);if(this.swN===0)m("armR",ct(-2.05,-.78,S),ct(-1.5,1.55,S),0),m("foreR",.45),m("spine",.16,ct(-.75,.75,S),0);else if(this.swN===1)m("armR",ct(-.8,-1.85,S),ct(1.6,-1.5,S),0),m("foreR",.45),m("spine",.18,ct(.75,-.75,S),0);else{let y=te(.36,.52,R);m("armR",ct(-2.7,-.75,y),0,0),m("foreR",ct(-.35,.75,y)),m("spine",ct(-.32,.52,y),0,0),m("armL",ct(-2.4,-.8,y),0,.1),m("foreL",-.4)}if(m("legL",-.55),m("legR",.5),m("shinL",.45),m("shinR",.25),this.trail=R>.1&&R<.66?1:0,!this.swH&&R>T){this.swH=!0;let y=this.swN===2,D=this.dir(re(),this.cy,0),G=i.army.strike(this.pos,this.cy,y?5:4.1,y?1:1.35,y?12:8.5,y?1.4:.62);if(i.credit(G.n),y){let B=this.pos.clone().addScaledVector(D,2.6);B.y=Bt(B.x,B.z),i.credit(i.army.blast(B,4.2,9,{})),i.magic.ring(B,7,[1.2,2.2,5.5],.45),i.P.burst(5,B,40,9,.6,.2,.03,[.8,1.8,5],{flat:.3,up:3}),i.P.burst(2,B,12,6,1.4,.6,2.4,[.11,.1,.08],{flat:.2}),i.shake(.42,B),i.audio.boom(B,.45),Ne.burst(B.clone().add(re(0,1.4,0)),re(10,20,42),16,.35)}G.hit&&(i.audio.hit(y?1:.6),i.shake(y?.2:.13,this.pos),i.hitStop=y?.07:.045),i.siege.splash(this.pos.clone().addScaledVector(D,3),1.2,y?16:8)}R>=1&&(this.sw=-1,this.trail=0)}else this.trail=0;(this.mode==="ride"||this.mode==="mount")&&(m("legL",-1.25*1,0,.62),m("legR",-1.25*1,0,-.62),m("shinL",1.35),m("shinR",1.35),this.cast<.15&&!this.shielding&&(m("spine",.3,0,0),m("head",-.22),m("armL",-.95,0,.05),m("foreL",-.45),m("armR",-.75,0,-.25),m("foreR",-.72))),this.hp<=0&&(m("spine",.9),m("head",.5),m("legL",-1.1),m("legR",.1),m("shinL",1.6),m("shinR",1.4),m("armR",-.6),m("foreR",-.4));let x=this.lastV.copy(this.pos).sub(l).divideScalar(Math.max(t,.001)),M=x.x*Math.sin(this.yaw)+x.z*Math.cos(this.yaw),b=this.mode==="ride"?1:ut(M*.075,-.3,.75)+.12+.09*Math.sin(e*2.3)+(this.mode==="tower"?.12:0);m("robeB",b+.1*Math.sin(e*4.1)*Math.min(1,b*2),.05*Math.sin(e*1.9),.06*Math.sin(e*2.7)),m("robeF",ut(M*.03,-.1,.25)+.03*Math.sin(e*3)),m("beard",.05*Math.sin(e*2.1)+ut(M*.02,-.1,.3),0,.05*Math.sin(e*1.7));let C=1-Math.exp(-t*(this.sw>=0?34:14));for(let w in v){let R=this.pose[w]||(this.pose[w]=[0,0,0]);for(let T=0;T<3;T++)R[T]+=(v[w][T]-R[T])*C;o[w].rotation.set(R[0],R[1],R[2])}if(o.hips.position.y=this.rest.hips.y+Math.abs(f)*.05*d-.03*d-(this.sw>=0?.07:0)-(this.hp<=0?.42:0),this.U.uCast.value=Tt(this.U.uCast.value,Math.max(this.cast,this.shielding?.7:0,this.sw>=0?.5:0),14,t),this.U.uHurtK.value=i.e.grade.hurt,this.g.updateMatrixWorld(!0),Ct()<t*(10+this.cast*120)){let w=this.tipWorld(re());i.P.emit(5,w.x+L(-.07,.07),w.y+L(-.07,.07),w.z+L(-.07,.07),L(-.4,.4),L(.2,1),L(-.4,.4),L(.5,1.1),.13+.25*this.cast,.02,.5,1.3,3.6)}}camera(t,e){let n=this.W,i=n.e.camera,r=this.dir(re()),o=re(-Math.cos(this.cy),0,Math.sin(this.cy)),a=re(),c=58;if(this.mode==="ride"){let u=n.ilmar,f=re().crossVectors(o,r).normalize();a.copy(u.pos).addScaledVector(r,-31).addScaledVector(f,f.y<0?-14.5:14.5).addScaledVector(o,3.5),c=ct(62,76,ut((u.speed-24)/34)),a.y=Math.max(a.y,Ze(a.x,a.z)+3)}else this.mode==="mount"?a.copy(this.pos).addScaledVector(r,-14).add(re(0,4,0)):this.mode==="tower"?(a.copy(this.pos).addScaledVector(r,-4.3).addScaledVector(o,.95).add(re(0,2.25,0)),a.y=Math.max(a.y,Te.y+.7),c=60):(a.copy(this.pos).addScaledVector(r,-4.4).addScaledVector(o,.85).add(re(0,1.95,0)),a.y=Math.max(a.y,Bt(a.x,a.z)+.45),a.z>-4.6&&(a.z=-4.6),c=60+(this.dodge>0?8:0)+(Math.hypot(this.vel.x,this.vel.z)>7?4:0));let l=new Ie().setFromEuler(new Fe(this.cp,this.cy+Math.PI,this.mode==="ride"?n.ilmar.roll*-.22:0,"YXZ"));if(this.mode==="ride"||this.mode==="mount"?(this.camInit||this.camP.copy(a),this.camP.lerp(a,1-Math.exp(-t*9))):this.camP.copy(a),this.camInit=!0,this.bl<1){this.bl=Math.min(1,this.bl+t/(this.mode==="mount"?.9:.75));let u=te(0,1,this.bl);i.position.lerpVectors(this.bp,this.camP,u),i.quaternion.slerpQuaternions(this.bq,l,u)}else i.position.copy(this.camP),i.quaternion.copy(l);this.fov=Tt(this.fov,c,5,t),Math.abs(i.fov-this.fov)>.01&&(i.fov=this.fov,i.updateProjectionMatrix())}};var go=class{constructor(t){this.W=t,this.on=!1,this.vol=.9,this.int=0,this.muted=!1,this.count={}}start(){if(this.on){this.c.resume();return}let t=this.c=new(window.AudioContext||window.webkitAudioContext);this.on=!0;let e=this.master=t.createGain();e.gain.value=this.muted?0:this.vol;let n=t.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=5,n.attack.value=.004,n.release.value=.22,e.connect(n),n.connect(t.destination);let i=3.6*t.sampleRate|0,r=t.createBuffer(2,i,t.sampleRate);for(let m=0;m<2;m++){let p=r.getChannelData(m),x=0;for(let M=0;M<i;M++){let b=M/i;x+=(Math.random()*2-1-x)*(.75-.62*b),p[M]=x*Math.pow(1-b,2.6)*(M<900?M/900:1)}}this.rev=t.createConvolver(),this.rev.buffer=r;let o=t.createGain();o.gain.value=1.5,this.rev.connect(o),o.connect(e),this.sfx=t.createGain(),this.sfx.gain.value=1,this.sfx.connect(e);let a=t.createGain();a.gain.value=.35,this.sfx.connect(a),a.connect(this.rev),this.mus=t.createGain(),this.mus.gain.value=.62,this.mus.connect(e);let c=t.createGain();c.gain.value=.55,this.mus.connect(c),c.connect(this.rev);let l=t.sampleRate*4,u=this.nb=t.createBuffer(1,l,t.sampleRate),f=this.bb=t.createBuffer(1,l,t.sampleRate),d=u.getChannelData(0),h=f.getChannelData(0),g=0;for(let m=0;m<l;m++){let p=Math.random()*2-1;d[m]=p,g=(g+.02*p)/1.02,h[m]=g*3.4}let v=(m,p,x,M,b)=>{let C=t.createBufferSource();C.buffer=m,C.loop=!0;let w=t.createBiquadFilter();w.type=p,w.frequency.value=x,w.Q.value=M;let R=t.createGain();return R.gain.value=b,C.connect(w),w.connect(R),R.connect(this.sfx),C.start(0,Math.random()*3),{g:R.gain,f:w.frequency}};this.wind=v(f,"bandpass",260,.7,.16),this.rain=v(u,"highpass",2600,.4,0),this.rain2=v(f,"lowpass",900,.3,0),this.crowd=v(f,"bandpass",420,1.1,0),this.crowd2=v(u,"bandpass",900,2.2,0),this.fl1=v(f,"lowpass",620,.6,0),this.fl2=v(u,"bandpass",1500,.6,0),this.rush=v(u,"bandpass",700,.5,0),this.next=t.currentTime+.1,this.beat=0,this.pads=[],this.bar=-1}mute(){return this.muted=!this.muted,this.on&&this.master.gain.setTargetAtTime(this.muted?0:this.vol,this.c.currentTime,.05),this.muted}at(t,e=45,n=0){let i=this.c,r=this.W.e.camera,o=1,a=0,c=0;if(t){let d=new F().copy(t).sub(r.position);c=d.length(),o=1/(1+Math.pow(c/e,1.35)),d.applyQuaternion(r.quaternion.clone().invert()),a=ut(d.x/(c+8),-.85,.85)}let l=i.createGain(),u=i.createStereoPanner(),f=i.createBiquadFilter();return f.type="lowpass",f.frequency.value=ut(19e3/(1+c/90),700,19e3),u.pan.value=a,l.connect(f),f.connect(u),u.connect(this.sfx),{o:l,g:o,d:c,t:i.currentTime+Math.min(c/900,.35)}}ok(t,e=0){if(this.count[t]=(this.count[t]||0)+1,!this.on)return!1;if(e){this.lt=this.lt||{};let n=this.c.currentTime;if(n-(this.lt[t]||-9)<e)return!1;this.lt[t]=n}return!0}noise(t,e,n,i,r,o,a,c=.7,l=this.nb,u=.004){let f=this.c,d=f.createBufferSource();d.buffer=l,d.loop=!0;let h=f.createBiquadFilter();h.type=r,h.Q.value=c,h.frequency.setValueAtTime(o,e),h.frequency.exponentialRampToValueAtTime(Math.max(20,a),e+n);let g=f.createGain();return g.gain.setValueAtTime(0,e),g.gain.linearRampToValueAtTime(i,e+u),g.gain.exponentialRampToValueAtTime(8e-4,e+n),d.connect(h),h.connect(g),g.connect(t),d.start(e,Math.random()*3),d.stop(e+n+.05),g}tone(t,e,n,i,r,o,a="sine",c=.004){let l=this.c,u=l.createOscillator(),f=l.createGain();return u.type=a,u.frequency.setValueAtTime(r,e),u.frequency.exponentialRampToValueAtTime(Math.max(12,o),e+n),f.gain.setValueAtTime(0,e),f.gain.linearRampToValueAtTime(i,e+c),f.gain.exponentialRampToValueAtTime(8e-4,e+n),u.connect(f),f.connect(t),u.start(e),u.stop(e+n+.05),u}thunder(t,e=1,n=0){if(!this.ok("thunder"))return;let{o:i,g:r,t:o}=this.at(t,150),a=o+n,c=r*e;if(e>.5){this.noise(i,a,.22,1.5*c,"highpass",2600,900,.4);for(let l=0;l<7;l++)this.noise(i,a+.03+L(0,.35),L(.05,.16),L(.4,1)*c,"bandpass",L(900,3200),L(300,800),.8)}this.noise(i,a+.04,3.8,2.6*c,"lowpass",e>.5?520:190,55,.5,this.bb,.03);for(let l=0;l<5;l++)this.noise(i,a+.3+l*.38+L(0,.25),L(.7,1.5),L(.8,1.8)*c,"lowpass",L(120,260),50,.8,this.bb,.09);this.tone(i,a,1.4,.9*c,72,26)}boom(t,e=1){if(!this.ok("boom"))return;let{o:n,g:i,t:r}=this.at(t,70),o=i*e;this.tone(n,r,1.1,1.5*o,118,28),this.noise(n,r,1.5,1.9*o,"lowpass",2400,70,.5,this.nb,.006),this.noise(n,r+.05,2.4,1.5*o,"lowpass",420,50,.6,this.bb,.03);for(let a=0;a<5;a++)this.noise(n,r+L(.1,.9),.06,.25*o,"bandpass",L(900,3e3),700,3)}crash(t,e=1){if(!this.ok("crash"))return;let{o:n,g:i,t:r}=this.at(t,80),o=i*e;this.tone(n,r,1.6,1.3*o,80,22),this.noise(n,r,2.2,1.6*o,"lowpass",900,60,.5,this.bb,.01);for(let a=0;a<16;a++){let c=r+Math.pow(Ct(),1.5)*1.5;this.noise(n,c,L(.05,.16),L(.25,.8)*o,"bandpass",L(260,1500),L(120,500),5)}}thud(t){if(!this.ok("thud"))return;let{o:e,g:n,t:i}=this.at(t,45);this.tone(e,i,.7,1.4*n,75,26),this.noise(e,i,.6,1.1*n,"lowpass",500,60,.5,this.bb)}step(t){if(!this.ok("step",.09))return;let{o:e,g:n,t:i}=this.at(t,26);n<.05||(this.tone(e,i,.4,.8*n,58,26),this.noise(e,i,.3,.6*n,"lowpass",300,60,.5,this.bb))}growl(t,e,n,i,r){let{o,g:a,t:c}=this.at(t,r),l=this.c,u=a*e,f=l.createGain();f.gain.setValueAtTime(0,c),f.gain.linearRampToValueAtTime(u,c+i*.1),f.gain.setValueAtTime(u,c+i*.45),f.gain.exponentialRampToValueAtTime(.001,c+i);let d=l.createWaveShaper(),h=new Float32Array(257);for(let x=0;x<257;x++){let M=x/128-1;h[x]=Math.tanh(M*3.6)}d.curve=h,f.connect(d),d.connect(o);let g=[[310,480,230,3,1],[820,1240,560,4,.75],[1900,2500,1300,4,.35]].map(([x,M,b,C,w])=>{let R=l.createBiquadFilter();R.type="bandpass",R.Q.value=C,R.frequency.setValueAtTime(x*n,c),R.frequency.linearRampToValueAtTime(M*n,c+i*.25),R.frequency.linearRampToValueAtTime(b*n,c+i);let T=l.createGain();return T.gain.value=w*2.2,R.connect(T),T.connect(f),R}),v=l.createBiquadFilter();v.type="lowpass",v.frequency.value=230*n,v.connect(f);for(let[x,M]of[[1,"sawtooth"],[1.017,"sawtooth"],[.502,"square"],[1.49,"sawtooth"]]){let b=l.createOscillator();b.type=M;let C=62*n*x;b.frequency.setValueAtTime(C*.8,c),b.frequency.linearRampToValueAtTime(C*1.75,c+i*.18),b.frequency.linearRampToValueAtTime(C*1.35,c+i*.5),b.frequency.exponentialRampToValueAtTime(C*.55,c+i);let w=l.createOscillator(),R=l.createGain();w.frequency.value=L(23,34)*n,R.gain.value=C*.55,w.connect(R),R.connect(b.frequency);let T=l.createGain();T.gain.value=.3,b.connect(T),g.forEach(S=>T.connect(S)),T.connect(v),b.start(c),w.start(c),b.stop(c+i+.1),w.stop(c+i+.1)}let m=l.createBufferSource();m.buffer=this.nb,m.loop=!0;let p=l.createGain();p.gain.value=.55,m.connect(p),g.forEach(x=>p.connect(x)),m.start(c,Ct()*3),m.stop(c+i+.1)}roar(t,e=1,n=1){this.ok("roar",.6)&&(this.growl(t,e*.95,n,2.9/n**.3,170),this.growl(t,e*.4,n*1.9,2.2,170))}beast(t,e=1){if(!this.ok("beast",.5))return;this.growl(t,e*.8,.62,2.1,80);let{o:n,g:i,t:r}=this.at(t,80),o=this.tone(n,r+.1,1.8,.35*i*e,170,95,"sawtooth",.2)}inhale(t){if(!this.ok("inhale"))return;let{o:e,g:n,t:i}=this.at(t,120);this.noise(e,i,1.35,1.2*n,"bandpass",260,2300,1.1,this.nb,1.05),this.tone(e,i,1.3,.5*n,48,120,"sawtooth",1)}flame(){this.flT=.16,this.count.flame=(this.count.flame||0)+1}whoosh(t,e=1){if(!this.ok("whoosh",.2))return;let{o:n,g:i,t:r}=this.at(t,60);this.noise(n,r,.95,1.9*i*e,"lowpass",160,420,.8,this.bb,.34),this.noise(n,r+.12,.6,.3*i*e,"bandpass",420,240,.8,this.nb,.2)}cast(t,e){if(!this.ok("cast_"+t))return;let{o:n,g:i,t:r}=this.at(e,60);if(t==="fire")this.noise(n,r,.65,1.1*i,"bandpass",380,1700,.8,this.nb,.03),this.tone(n,r,.5,.6*i,210,75,"sawtooth"),this.noise(n,r,.8,.9*i,"lowpass",900,160,.5,this.bb);else if(t==="bolt"){for(let o=0;o<5;o++)this.tone(n,r+o*.03,.5,.13*i,[587,880,1174,1760,2349][o],[587,880,1174,1760,2349][o]*1.5,"triangle",.05);this.noise(n,r,.3,.35*i,"highpass",3e3,8e3,.5,this.nb,.18)}else this.noise(n,r,.35,.7*i,"bandpass",1400,350,.8,this.nb,.02),this.tone(n,r,.3,.16*i,880,330,"triangle")}ward(t=1){if(!this.ok("ward",.12))return;let{o:e,g:n,t:i}=this.at(null);for(let[r,o]of[146.8,220,293.7,440,587.3].entries())this.tone(e,i+r*.015,1.6*t,.15*t,o,o*1.005,"sine",.08);this.noise(e,i,.7*t,.16*t,"bandpass",900,3400,2,this.nb,.15)}swing(t){if(!this.ok("swing"))return;let{o:e,t:n}=this.at(null);this.noise(e,n+.06,.28,.85,"bandpass",t===2?320:520,t===2?1100:1500,1.1,this.nb,.12),this.tone(e,n+.05,.22,.1,440,880,"triangle",.08)}hit(t){if(!this.ok("hit",.04))return;let{o:e,t:n}=this.at(null);this.tone(e,n,.18,.9*t,170,52),this.noise(e,n,.12,.7*t,"bandpass",1900,500,1.2);for(let i of[1240,2170,3310])this.tone(e,n,.28,.07*t,i*L(.94,1.06),i*.97,"triangle")}hurt(){if(!this.ok("hurt",.25))return;let{o:t,t:e}=this.at(null);this.tone(t,e,.28,.8,120,44),this.noise(t,e,.16,.5,"lowpass",900,200,.6)}foot(t){if(!this.ok("foot"))return;let{o:e,t:n}=this.at(null);this.noise(e,n,.1,.14,"bandpass",t?1500:480,t?700:180,1,this.nb)}horn(t=1){if(!this.ok("horn"))return;let e=this.c,n=e.currentTime+.05;for(let[i,r,o]of[[73.4,0,2.6],[110,0,2.6],[146.8,.9,2.4]])for(let a of[1,1.004,.997]){let c=e.createOscillator();c.type="sawtooth",c.frequency.setValueAtTime(i*a*.97,n+r),c.frequency.linearRampToValueAtTime(i*a,n+r+.15);let l=e.createBiquadFilter();l.type="lowpass",l.Q.value=1.4,l.frequency.setValueAtTime(180,n+r),l.frequency.linearRampToValueAtTime(1150,n+r+.7),l.frequency.linearRampToValueAtTime(300,n+r+o);let u=e.createGain();u.gain.setValueAtTime(0,n+r),u.gain.linearRampToValueAtTime(.17*t,n+r+.16),u.gain.setValueAtTime(.17*t,n+r+o*.6),u.gain.linearRampToValueAtTime(0,n+r+o),c.connect(l),l.connect(u),u.connect(this.mus),c.start(n+r),c.stop(n+r+o+.1)}}taiko(t,e,n=1){let i=this.c,r=this.mus;this.tone(r,t,.62*n,1.25*e,98/n,40/n),this.tone(r,t,.13,.5*e,205/n,85),this.noise(r,t,.09,.5*e,"lowpass",2100,300,.5),this.noise(r,t,.4,.35*e,"lowpass",240,60,.6,this.bb)}choir(t,e,n,i){let r=this.c,o=r.createGain();o.gain.setValueAtTime(0,t),o.gain.linearRampToValueAtTime(i,t+e*.32),o.gain.setValueAtTime(i,t+e*.72),o.gain.linearRampToValueAtTime(0,t+e*1.18),o.connect(this.mus);let a=[[650,7,1],[1080,9,.55],[2650,10,.18]].map(([u,f,d])=>{let h=r.createBiquadFilter();h.type="bandpass",h.frequency.setValueAtTime(u*.82,t),h.frequency.linearRampToValueAtTime(u,t+e*.5),h.Q.value=f*.55;let g=r.createGain();return g.gain.value=d*1.5,h.connect(g),g.connect(o),h}),c=r.createBiquadFilter();c.type="lowpass",c.frequency.value=420;let l=r.createGain();l.gain.value=.5,c.connect(l),l.connect(o);for(let u of n)for(let f=0;f<3;f++){let d=r.createOscillator();d.type="sawtooth",d.frequency.value=u,d.detune.value=L(-13,13);let h=r.createOscillator(),g=r.createGain();h.frequency.value=L(4.3,5.8),g.gain.value=L(5,10),h.connect(g),g.connect(d.detune);let v=r.createGain();v.gain.value=.055,d.connect(v),a.forEach(m=>v.connect(m)),v.connect(c),d.start(t),h.start(t),d.stop(t+e*1.2+.1),h.stop(t+e*1.2+.1)}}low(t,e,n,i){let r=this.c;for(let o of[1,1.006,2.003]){let a=r.createOscillator();a.type="sawtooth",a.frequency.value=n*o;let c=r.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(140,t),c.frequency.linearRampToValueAtTime(o>1.5?380:300,t+e*.4);let l=r.createGain();l.gain.setValueAtTime(0,t),l.gain.linearRampToValueAtTime(i*(o>1.5?.35:1),t+.18),l.gain.linearRampToValueAtTime(0,t+e),a.connect(c),c.connect(l),l.connect(this.mus),a.start(t),a.stop(t+e+.05)}}update(t,e){if(!this.on||this.c.state!=="running")return;let n=this.c,i=n.currentTime,r=(d,h,g=.3)=>d.setTargetAtTime(h,i,g);r(this.wind.g,.12+.1*e.high+.05*Math.sin(e.time*.7)),r(this.wind.f,240+140*Math.sin(e.time*.31)+e.speed*9),r(this.rain.g,.085*e.rain),r(this.rain2.g,.1*e.rain),r(this.crowd.g,.3*e.crowd),r(this.crowd.f,400+90*Math.sin(e.time*1.7)),r(this.crowd2.g,.028*e.crowd*(.7+.3*Math.sin(e.time*2.3))),r(this.rush.g,Math.max(0,e.speed-22)*.006),this.flT=(this.flT||0)-t;let o=this.flT>0?1:0;r(this.fl1.g,o*2+e.fire*.16,.08),r(this.fl2.g,o*.35+e.fire*.02,.08);let a=this.int,c=a>=3?104:a>=2?96:a>=1?88:66,l=60/c,u=[[73.42,[146.8,220,293.7,349.2]],[58.27,[146.8,233.1,293.7,349.2]],[49,[146.8,196,233.1,392]],[55,[138.6,220,277.2,329.6]]],f=[[73.42,[220,293.7,370,440]],[49,[196,293.7,392,493.9]],[61.74,[185,246.9,293.7,493.9]],[55,[220,277.2,329.6,440]]];for(;this.next<i+.22;){let d=this.next,h=this.beat%16,g=this.beat/16|0,v=(a<0?f:u)[g%4];h===0&&(this.choir(d,l*4,a>=3?[...v[1],v[1][0]*4]:v[1],a<0?.55:.34+.1*Math.min(3,a)),this.low(d,l*4.1,v[0],a<0?.1:.12+.02*a),a>=1&&g%4===0&&this.taiko(d,.9,1.5));let m={0:[[0,.55],[10,.3]],1:[[0,.8],[3,.35],[6,.55],[8,.65],[11,.35],[14,.45]],2:[[0,.95],[2,.35],[3,.45],[6,.7],[8,.85],[10,.4],[11,.5],[12,.65],[14,.55],[15,.4]],3:[[0,1],[1,.35],[2,.45],[3,.6],[4,.75],[6,.8],[7,.4],[8,1],[9,.35],[10,.6],[11,.6],[12,.85],[13,.45],[14,.75],[15,.6]]}[Math.max(0,Math.min(3,a))]||[];if(a>=0)for(let[p,x]of m)p===h&&this.taiko(d+L(0,.008),x*.62,h%8===0?1.18:h%2?.78:1);a>=2&&h%2===0&&this.low(d,l*.22,v[0]*(h%8===6?1.5:2),.085),this.beat++,this.next+=l/4}}};var K0=()=>window.__ASSETS,J0=s=>{let t=atob(s),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e.buffer};async function Ph(s){let t=K0();if(t&&t[s])return J0(t[s]);let e=await fetch(s);if(!e.ok)throw new Error("missing "+s);return e.arrayBuffer()}async function Tc(s,{srgb:t=!1,aniso:e=8}={}){let n=new Blob([await Ph(s)],{type:"image/jpeg"}),i=await createImageBitmap(n,{imageOrientation:"flipY",colorSpaceConversion:"none"}),r=new We(i);return r.flipY=!1,r.wrapS=r.wrapT=yn,r.anisotropy=e,t&&(r.colorSpace=sn),r.generateMipmaps=!0,r.minFilter=rn,r.needsUpdate=!0,r}async function ws(s,t=8){let[e,n,i]=await Promise.all([Tc(`assets/tex/${s}_diff.jpg`,{srgb:!0,aniso:t}),Tc(`assets/tex/${s}_nor_gl.jpg`,{aniso:t}),Tc(`assets/tex/${s}_arm.jpg`,{aniso:4})]);return{d:e,n,a:i}}async function Ih(s){let t=await Ph(s),e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),i=4+e,r={};for(let[o,a]of Object.entries(n.meshes)){let c=new Ce,l=(u,[f,d])=>new u(t,i+f,d);c.setAttribute("position",new Zt(l(Float32Array,a.p),3)),c.setAttribute("normal",new Zt(l(Int8Array,a.n),3,!0)),c.setAttribute("uv",new Zt(l(Float32Array,a.uv),2)),c.setAttribute("aInfo",new Zt(l(Uint8Array,a.a),4,!0)),c.setAttribute("skinIndex",new Zt(l(Uint8Array,a.si),4)),c.setAttribute("skinWeight",new Zt(l(Uint8Array,a.sw),4,!0)),c.setIndex(new Zt(l(Uint32Array,a.i),1)),r[o]=c}return{head:n,geo:r}}var le=s=>document.querySelector(s),Ic=new URLSearchParams(location.search),Ae=(s=0,t=0,e=0)=>new F(s,t,e),_=window.GAME={score:{kills:0,siege:0},blocked:0,breaching:0,queue:[],shk:0,state:"load",t:0,time:0,timeScale:1,hitStop:0,gate:100,storm:.2,stormT:.2,rain:0,rainT:0,sunT:1,wave:0,wk:0};_.later=(s,t)=>_.queue.push([_.time+s,t]);_.shake=(s,t,e)=>{let n=t?_.e.camera.position.distanceTo(t):0,i=e?s:s*1.15/(1+Math.pow(n/55,1.6));e?_.shk=Math.max(_.shk,i):_.shk=Math.min(1.6,_.shk+i)};_.credit=s=>{_.score.kills+=s};_.ram=()=>{_.gate-=2.2};var Pt=_.e=new eo(le("#c"));async function j0(){Mh(),Sh(),bh();let[s,t,e,n,i,r,o,a,c,l,u]=await Promise.all([ws("rock_face_03"),ws("brown_mud_03"),ws("white_sandstone_blocks_02"),ws("roof_slates_02"),ws("weathered_planks"),...["skarn","ilmar","soldier","knight","wizard","beast"].map(m=>Ih(`assets/mesh/${m}.bin`))]),f=Eh(),d=Th(),h={stone:e,slate:n,wood:i,scaleTex:f};_.sky=new no(Pt),_.terrain=new io(Pt,s,t),_.P=new ro(Pt),_.torches=new oo(Pt),_.rain_=new ao(Pt),_.fort=new so(Pt,h),_.army=new lo(Pt,a,c,_.P,_.torches),_.arrows=new ho(Pt),_.siege=new uo(_,h,u),_.magic=new fo(_);let g=new $s(r,"skarn",{scale:f,vein:d},1.18),v=new $s(o,"ilmar",{scale:f,vein:d},.8);Pt.scene.add(g.group,v.group),_.boss=new po(_,g),_.ilmar=v,v.pos.set(-60,120,150),_.il={st:"roam",a:0},_.audio=new go(_),g.onBeat=m=>_.audio.whoosh(m.pos,1.2),v.onBeat=m=>_.audio.whoosh(m.pos,.8),_.hero=new mo(_,l),_.army.hero=_.hero,_.dt0=performance.now(),Pt.scene.environmentIntensity=1.15,Pt.hemi.intensity=.75,_.sky.update(!0),_.sky.env(),Pt.resize(!0),_.siege.towers.forEach(m=>m.g.visible=!0),_.fort.ladder.visible=!0,_.magic.shield.visible=!0,_.magic.rings[0].m.visible=!0,_.magic.bolts[0].q.visible=!0,_.terrain.scorch(0,-9e3,1,0),await Pt.r.compileAsync(Pt.scene,Pt.camera),Fh(0),Uc(1/60,!0),_.siege.towers.forEach(m=>m.g.visible=!1),_.fort.ladder.visible=!1,_.state="title",le("#go").disabled=!1,le("#go").textContent="Take the tower",requestAnimationFrame(Bh),window.READY=!0}_.release=()=>{_.il.st="leave",_.il.t=0,_.ilmar.U.uGlow.value=0,_.ilmar.glowT=0,_.ilmar.jawT=0,Ne.off(1)};_.callRide=()=>{let s=_.hero,t=_.il,e=_.ilmar;if(s.hp<=0)return!1;if(s.mode==="ride")return s.step("tower");if(t.st==="come"||s.mode==="mount")return!1;let n=s.dir(Ae(),s.cy,0).negate();return e.pos.distanceTo(s.pos)>70&&(e.pos.copy(s.pos).addScaledVector(n,75).add(Ae(-n.z*26,34,n.x*26)),e.yaw=Math.atan2(-n.x,-n.z),e.yh.length=0,e.ph.length=0),e.speed=38,t.st="come",t.t=0,_.audio.roar(e.pos,.6,1.7),_.audio.whoosh(e.pos,1.5),Un("Ilmaris answers the call.",2.6),!0};function Dh(s,t,e){let n=_.hero,i=_.il,r=_.ilmar;i.t+=s;let o=i.st;if(o==="roam"){i.a+=s*.16;let a=Ae(Math.sin(i.a)*105,112+12*Math.sin(i.a*2.1),95+Math.cos(i.a)*80);a.y=Math.max(a.y,Ze(a.x,a.z)+28),r.steer(a,23,s,1.2),r.flapT=Math.sin(t*.4)>.3?.2:1,r.foldT=0,r.hoverT=0,r.look=null}else if(o==="come"){let a=n.pos.clone().add(Ae(0,n.mode==="tower"?2.5:5,0)),c=r.pos.distanceTo(a);r.steer(a,ct(13,40,ut(c/70)),s,3),r.flapT=1,r.hoverT=ut(1-c/34),r.look=n.pos,r.pos.y<Bt(r.pos.x,r.pos.z)+6&&(r.pos.y=Bt(r.pos.x,r.pos.z)+6),(c<13||i.t>3.4)&&(i.st="mount",i.t=0,i.from=n.pos.clone(),n.blend(),n.mode="mount",n.stats.rides++)}else if(o==="mount"){r.hoverT=.6,r.flapT=1,r.steer(r.pos.clone().add(n.dir(Ae(),n.cy,.25).multiplyScalar(40)),13,s,2),r.update(s,t);let a=ut(i.t/.85),c=r.seat(Ae());n.pos.lerpVectors(i.from,c,te(0,1,a)),n.pos.y+=Math.sin(a*Math.PI)*4.2,n.yaw=r.yaw,n.g.rotation.set(0,r.yaw,0),a>=1&&(i.st="ride",n.blend(),n.mode="ride",n.cp=.05,n.bl=.35);return}else if(o==="ride"){let a=n.keys;r.look=null,r.hoverT=0;let c=a.Space?.42:0,l=(a.KeyA||a.ArrowLeft?1:0)-(a.KeyD||a.ArrowRight?1:0);l&&e&&(n.cy+=l*s*.9);let u=r.pos.clone().add(n.dir(Ae(),n.cy,ut(n.cp+.05+c,-1,.85)).multiplyScalar(60)),f=a.ShiftLeft?56:a.KeyW||a.ArrowUp?42:a.KeyS||a.ArrowDown?17:30;r.steer(u,f,s,2.4),r.flapT=r.pitch<-.22&&!a.KeyS?.1:f>50?.45:1,r.foldT=a.ShiftLeft&&r.pitch<-.1?.42:0,r.hoverT=f<20?.35:0;let d=r.pos,h=Ze(d.x,d.z)+7;Math.abs(d.z)<9&&Math.abs(d.x)<88&&(h=Math.max(h,46)),d.z>40&&d.z<98&&Math.abs(d.x)<50&&(h=Math.max(h,96)),d.y<h&&(d.y=Tt(d.y,h,7,s));let g=d.x-Te.x,v=d.z-Te.z,m=Math.hypot(g,v);if(m<27&&d.y<92&&(d.x=Te.x+g/m*27,d.z=Te.z+v/m*27),d.y=Math.min(d.y,260),d.z<-560&&(d.z=-560),d.z>210&&(d.z=210),d.x=ut(d.x,-300,240),e&&n.mb[0]&&n.mana>3&&n.hp>0){n.mana-=s*24,r.jawT=1,r.glowT=1,r.look=n.aimP;let x=r.mouth(Ae()),M=n.aimP.clone(),b=M.distanceTo(x);b>105&&M.sub(x).multiplyScalar(105/b).add(x);let C=_.magic.breath(r,M,s,{cold:!0,sp:85});if(_.audio.flame(),i.b=(i.b||0)-s,i.b<=0){i.b=.09;let w=Bt(C.p.x,C.p.z);C.p.y-w<8&&(_.credit(_.army.blast(C.p,5.2,8.5,{char:.4})),Ct()<.4&&_.terrain.scorch(C.p.x,C.p.z,4.5,.8)),_.siege.splash(C.p,2.5,5.5),_.boss.active&&!_.boss.dead&&(n.aimBoss||_.boss.test(C.p,7))&&b<125&&_.boss.damage(9.5,C.p),Ct()<.5&&_.magic.ring(C.p,7,[.4,1.4,3.4],.4)}}else r.jawT>0&&(r.jawT=0,r.glowT=0,Ne.off(1))}else o==="leave"&&(r.jawT=0,r.glowT=0,r.look=null,r.foldT=0,r.steer(Ae(-90,130,120),36,s,1.4),r.flapT=1,i.t>6&&(i.st="roam",i.a=Math.atan2(r.pos.x,r.pos.z-95)));r.update(s,t),n.mode==="ride"&&(r.seat(n.pos),n.yaw=r.yaw,n.g.quaternion.copy(r.group.quaternion),(n.cast>.1||n.shielding)&&n.g.quaternion.multiply(new Ie().setFromAxisAngle(Ae(0,1,0),ut(Ye(r.yaw,n.cy),-1.2,1.2))),n.g.updateMatrixWorld(!0))}var wi=[[0,-40,10.5,-352,-10,9,-230],[3.6,-24,7.4,-288,8,10,-170],[7.4,-3,8.2,-222,12,17,-130],[10.6,10,15,-165,2,36,-20],[13.6,14,38,-86,0,40,20],[16.2,-13,66,-34,0,73,34],[18.4,-13,78.5,20,0,75.6,30],[20,1.1,76.6,33.2,.7,71.2,0]];function tg(s){let t=0;for(;t<wi.length-2&&wi[t+1][0]<s;)t++;let e=wi[Math.max(0,t-1)],n=wi[t],i=wi[t+1],r=wi[Math.min(wi.length-1,t+2)],o=i[0]-n[0],a=ut((s-n[0])/o),c=[];for(let u=1;u<7;u++){let f=t?(i[u]-e[u])/(i[0]-e[0])*o:i[u]-n[u],d=t<wi.length-2?(r[u]-n[u])/(r[0]-n[0])*o:0,h=a*a,g=h*a;c.push((2*g-3*h+1)*n[u]+(g-2*h+a)*f+(-2*g+3*h)*i[u]+(g-h)*d)}let l=Pt.camera;l.position.set(c[0],Math.max(c[1],Bt(c[0],c[2])+3.4),c[2]),l.lookAt(c[3],c[4],c[5]),l.fov=ct(46,56,te(12,20,s)),l.updateProjectionMatrix()}function Fh(s){let t=Pt.camera,e=Math.sin(s*.05)*.1;t.position.set(-66+Math.sin(e)*50,17+Math.sin(s*.09)*1.5,-128),t.lookAt(4,40,18),t.fov=44,t.updateProjectionMatrix()}var Ks=0;function Un(s,t=3.4){let e=le("#say");e.textContent=s,e.style.opacity=1,Ks=t}_.say=Un;var Js=0;function Ac(s,t,e=4){le("#big .a").textContent=s,le("#big .b").textContent=t,le("#big").style.opacity=1,Js=e}_.warn=()=>Un(_.hero.mode==="ride"?"She is drawing breath. Raise your ward or break away.":"She is drawing breath. Hold F to raise your ward.",2.6);var Ln=(s,t)=>le(s).classList.toggle("hide",!t),vo=[[.8,3.2,"The Harrowgate pass, at last light."],[4.3,3.4,"Five thousand of the Hollow Host march on Solvane."],[8.4,3.6,"Skarnveth, the Cinder Queen, flies with them."],[12.6,3,"On the walls, the knights light their fires."],[16.2,3.4,"On the Lantern Spire, the Stormwarden waits."]];_.begin=()=>{_.state==="title"&&(document.activeElement&&document.activeElement.blur(),_.audio.start(),_.audio.int=0,Ln("#title",!1),Ln("#hud",!1),Ln("#end",!1),_.state="intro",_.t=0,_.li=0,Pt.grade.bars=1,Pt.grade.fade=1,Ln("#skip",!0),_.army.reset(),_.boss.d.pos.set(70,95,-560),_.boss.d.yaw=0,_.boss.st="script",Dc())};function eg(){_.state="play",_.t=0,Ln("#skip",!1),Ln("#hud",!0),_.hero.mode="tower",_.hero.cy=Math.PI,_.hero.cp=-.2,_.hero.blend(),_.boss.st="circle",_.boss.t=0,_.boss.a=2.4,le("#say").style.opacity=0,Cc(1)}function Cc(s){_.wave=s,_.wt=0,_.wk=_.army.killed,_.audio.int=s,_.audio.horn(1),s===1&&(Ac("The Ground Attack","Break the charge before it reaches the gate"),_.stormT=.42,_.sunT=.95,_.rainT=.12,_.fort.ladder.visible=!0,_.army.ladderOn=!0,[0,1,2,3].forEach(t=>_.later(1+t*.5,()=>_.army.charge(t)))),s===2&&(Ac("The Siege Towers","Burn the towers and bring down the beasts"),_.stormT=.75,_.sunT=.62,_.rainT=.65,_.siege.launch("tower"),_.later(6,()=>_.siege.launch("beast")),_.gate=Math.min(100,_.gate+25)),s===3&&(Ac("The Cinder Queen","Face Skarnveth from the tower, the field or the air"),_.stormT=1,_.sunT=.42,_.rainT=1,_.gate=Math.min(100,_.gate+30),_.boss.begin(),_.hero.hp=100,le("#boss").style.opacity=1,_.audio.roar(_.boss.d.pos,1.3,.85),_.later(5,()=>Un("Press R to call Ilmaris and meet her in the sky.",5))),_.later(3,()=>_.sky.env())}var ng=[[4,()=>"Aim with the mouse. Right click throws fire. Q calls lightning."],[11,()=>_.hero.mode==="tower"?"Press G to descend and fight on the field.":_.hero.mode==="ground"?"Left click swings your staff. Space dodges. G returns you to the spire.":""],[19,()=>_.hero.stats.rides?"":"Press R to call your dragon, Ilmaris."]];function ig(s){_.wt+=s;let t=_.army,e=t.killed-_.wk;if(_.wave===1){for(let[n,i]of ng)if(_.wt-s<n&&_.wt>=n){let r=i();r&&Un(r,5)}_.wt-s<26&&_.wt>=26&&[4,5].forEach(n=>t.charge(n)),_.wt-s<55&&_.wt>=55&&[6,7].forEach(n=>t.charge(n)),_.goal=[`Fell the attackers: ${Math.min(e,1e3).toLocaleString("en")} of 1,000`],e>=1e3&&!_.next&&(_.next=1,Un("The first charge is broken.",3),_.later(4.5,()=>{_.next=0,Cc(2)}))}else if(_.wave===2){if(Math.floor(_.wt/24)!==Math.floor((_.wt-s)/24)){let r=6+Math.floor(_.wt/24);r<14&&t.charge(r)}let n=_.siege.live("tower"),i=_.siege.live("beast");_.goal=[`Siege towers: ${n}   Gorhulks: ${i}`],n+i===0&&!_.next&&(_.next=1,Un("The towers burn. Something screams above the clouds.",4),_.audio.roar(Ae(0,200,-200),1.2,.8),_.later(6,()=>{_.next=0,Cc(3)}))}else if(_.wave===3){if(_.wt-s<6&&_.wt>=6)for(let n=0;n<20;n++)_.later(L(0,30)+n*1.5,()=>t.charge(n));_.goal=[_.boss.dead?"She falls":"Slay Skarnveth"]}_.gate-=s*(t.atWall*42e-5+Math.min(_.breaching,5)*.42)+t.breach*.16,t.breach=0,_.gate<=0&&_.state==="play"&&(_.gate=0,sg())}_.fallen=()=>{Un("You fall. The storm carries you back to the spire.",3.4),_.gate-=6,_.audio.boom(_.hero.pos,.6),_.hero.mode==="ride"&&(_.release(),_.hero.mode="ground",_.hero.pos.y=Math.max(_.hero.pos.y,0)),_.later(2.6,()=>{_.state==="play"&&(_.hero.hp=100,_.hero.mana=100,_.hero.cds.step=0,_.hero.mode=_.hero.mode==="tower"?"fallen":_.hero.mode,_.hero.step("tower"))})};_.onBossDown=()=>{_.state="over",Ln("#hud",!1),_.hero.keys={},_.hero.mb=[0,0,0];let s=_.boss.land;_.cine={a:0,h:0,c:_.boss.d.pos.clone()},_.cine.p=Ae(s.x*.4+(s.x>0?-46:46),Math.max(Bt(0,-60)+9,20),ut(s.z*.5-10,-120,-34)),_.timeScale=.4,_.later(1.3,()=>{_.timeScale=1}),Un("Skarnveth is broken.",4),_.audio.int=0};_.onBossLanded=()=>{for(let s=0;s<5e3;s++)_.army.hp[s]>0&&_.army.st[s]<=2&&(_.army.sx[s]=_.army.x[s]+L(-20,20),_.army.sz[s]=-420-L(0,60),_.army.st[s]=gt.MARCH);_.army.ladderOn=!1,_.rout=!0,_.stormT=.1,_.rainT=0,_.sunT=1.25,_.later(3,()=>{_.audio.int=-1,_.audio.horn(1),_.later(4,()=>_.sky.env())}),_.later(11,()=>{zh("Solvane stands",`The Host breaks and runs. You felled ${_.score.kills.toLocaleString("en")} of its soldiers, threw back ${_.score.siege} siege engines and beasts, and turned aside ${_.blocked.toFixed(0)} seconds of dragon fire.`)})};function sg(){_.audio.crash(Ae(0,10,-4),1.5),_.shake(1.4),_.audio.int=0;for(let s=0;s<5;s++)_.later(s*.25,()=>_.magic.explode(Ae(L(-8,8),L(8,22),-6),{r:9,scorch:0}));_.later(3,()=>zh("The gate is broken",`Solvane falls to the Hollow Host. You felled ${_.score.kills.toLocaleString("en")} before the end.`)),_.state="over"}function zh(s,t){_.state="end",le("#end h2").textContent=s,le("#end p").textContent=t,Ln("#end",!0),Ln("#hud",!1),document.exitPointerLock?.()}var Pc=!1,Dc=()=>{try{le("#c").requestPointerLock?.()?.catch?.(()=>{})}catch{}};document.addEventListener("pointerlockchange",()=>{let s=document.pointerLockElement===le("#c");Pc&&!s&&_.state==="play"&&Es(!0),Pc=s});function Es(s){s&&(_.state==="play"||_.state==="intro")?(_.was=_.state,_.state="pause",Ln("#pause",!0),_.hero.keys={},_.hero.mb=[0,0,0],_.audio.on&&_.audio.c.suspend(),document.exitPointerLock?.()):!s&&_.state==="pause"&&(_.state=_.was,Ln("#pause",!1),_.audio.on&&_.audio.c.resume(),Dc(),le("#c").focus())}_.pause=Es;addEventListener("mousemove",s=>{if(_.state!=="play")return;let t=_.hero,e=.0021*(t.mode==="ride"?.8:1);t.cy-=ut(s.movementX,-160,160)*e,t.cp=ut(t.cp-ut(s.movementY,-160,160)*e,-1.35,t.mode==="ground"?.85:1.1)});addEventListener("mousedown",s=>{_.state==="play"&&(s.target.closest("button")||(Pc||Dc(),_.hero.mb[s.button]=1))});addEventListener("mouseup",s=>{_.hero&&(_.hero.mb[s.button]=0)});addEventListener("contextmenu",s=>s.preventDefault());addEventListener("blur",()=>{_.hero&&(_.hero.keys={},_.hero.mb=[0,0,0])});addEventListener("keydown",s=>{if(!_.hero)return;let t=s.code;if(/^(Space|Arrow|Tab)/.test(t)&&_.state==="play"&&s.preventDefault(),t==="KeyM"&&!s.repeat){let e=_.audio.mute();Un(e?"Sound off":"Sound on",1.2)}if((t==="F3"||t==="KeyP")&&(s.repeat||(_.fpsOn=!_.fpsOn,le("#fps").style.display=_.fpsOn?"block":"none"),s.preventDefault()),t==="Escape"&&!s.repeat){_.state==="pause"?Es(!1):Es(!0);return}if(_.state==="intro"&&(t==="Enter"||t==="Space")){_.t=20;return}_.state==="play"&&(_.hero.keys[t]=1,!s.repeat&&(t==="KeyG"&&_.hero.step(),t==="KeyR"&&_.callRide(),t==="Space"&&_.hero.roll()))});addEventListener("keyup",s=>{_.hero&&(_.hero.keys[s.code]=0)});addEventListener("resize",()=>Pt.resize());document.addEventListener("visibilitychange",()=>{document.hidden&&_.state==="play"&&!Ic.has("test")&&Es(!0)});le("#go").onclick=()=>_.begin();le("#resume").onclick=()=>Es(!1);le("#restart").onclick=le("#again").onclick=()=>location.reload();le("#pause .keys").innerHTML=le("#title .keys").innerHTML;var rg=["Performance","High","Ultra"];function Lc(s){_.qual=s,Pt.q=s,Pt.maxPix=[1280*720,1920*1080,2560*1440][s],Pt.mFog.defines.STEPS=[12,20,28][s],Pt.mFog.needsUpdate=!0,Pt.sun.shadow.mapSize.setScalar([1024,2048,3072][s]),Pt.sun.shadow.map?.dispose(),Pt.sun.shadow.map=null,Pt.scale=1,Pt.resize(!0),le("#qual").textContent="Quality: "+rg[s];try{localStorage.solvaneQ=s}catch{}}_.setQ=Lc;le("#qual").onclick=()=>Lc((_.qual+1)%3);var Lh={},ci=(s,t,e)=>{if(Lh[s]===e)return;Lh[s]=e;let n=le(t);s[0]==="_"?n.style.transform=e:n.textContent=e};function og(){let s=_.hero;ci("w","#wave .n",["","The Ground Attack","The Siege Towers","The Cinder Queen"][_.wave]||""),ci("o","#wave .o",_.goal?.[0]||""),ci("n","#host .n",_.army.alive.toLocaleString("en"));let t=o=>`scaleX(${ut(o).toFixed(3)})`;ci("_g","#gate i",t(_.gate/100)),ci("_h","#hp i",t(s.hp/100)),ci("_m","#mp i",t(s.mana/100)),ci("_b","#boss i",t(_.boss.hp/_.boss.max));let e={melee:s.mode==="ground"?s.cds.melee/.5:0,fire:s.cds.fire/.42,bolt:s.cds.bolt/.85,step:s.cds.step/1.6,ride:_.il.st==="come"?1:0,ward:0},n={fire:s.mana<12,bolt:s.mana<20,ward:s.mana<3};for(let o of document.querySelectorAll(".sp")){let a=o.dataset.s,c=ut(e[a]).toFixed(2);o._y!==c&&(o._y=c,o.lastElementChild.style.transform=`scaleY(${c})`),o.classList.toggle("on",a==="ward"&&s.shielding),o.classList.toggle("low",!!n[a])}ci("s1","[data-s=step] span",s.mode==="ground"?"Ascend":"Descend"),ci("s2","[data-s=ride] span",s.mode==="ride"?"Dismount":"Ilmaris");let i=s.mode==="ground"?"Staff":s.mode==="ride"?"Starfire":"Fireball",r=document.querySelector("[data-s=melee]");r._n!==i&&(r._n=i,r.childNodes[1].textContent=i),le("#cross").classList.toggle("lock",s.aimBoss)}var Uh=Ae(),pn=Ae();function Uc(s,t){let e=_.state==="play",n=_.hero,i=Pt.camera,r=s*_.timeScale;_.hitStop>0&&(_.hitStop-=s,r*=.08),_.time+=r,It.uTime.value=_.time;let o=_.time;for(let u=_.queue.length-1;u>=0;u--)if(_.queue[u][0]<=o){let f=_.queue[u][1];_.queue.splice(u,1),f()}_.storm=Tt(_.storm,_.stormT,.22,r),_.rain=Tt(_.rain,_.rainT,.25,r),It.uStorm.value=_.storm,It.uWet.value=Tt(It.uWet.value,ut(_.rain*1.4),.12,r),It.uSunI.value=Tt(It.uSunI.value,_.sunT,.25,r),It.uAmb.value.setRGB(ct(.17,.1,_.storm),ct(.205,.135,_.storm),ct(.31,.205,_.storm)),Pt.scene.environmentIntensity=ct(1.7,1.9,_.storm),_.state!=="title"&&_.state!=="load"&&Ct()<r*.13*_.storm&&_.magic.strikeDistant(),_.torches.begin(),_.breaching=0,(e||_.state==="over"||_.state==="end")&&ig(e?r:0),_.siege.update(r,o),_.army.update(r,o);for(let u=0;u<_.fort.fires.length;u++){let[f,d,h,g]=_.fort.fires[u];_.torches.add(f,d-.1,h,1.9*g,u*.137%1),Ct()<r*2&&_.P.emit(4,f,d+.7*g,h,L(-.4,.4),L(1,3),L(-.4,.4),L(1,2.4),.03,.015,5,1.7,.3,.5)}if(e&&(_.av=(_.av||2)-r,_.av<0)){_.av=L(3.2,5);for(let u=0;u<34;u++)_.later(L(0,.7),()=>{let f=Ct()*5e3|0,d=f;for(let m=0;m<400&&(d=(f+m*13)%5e3,!(_.army.hp[d]>0&&_.army.st[d]<=2&&_.army.z[d]>-105&&_.army.z[d]<-9));m++);if(_.army.st[d]>2||_.army.z[d]<-120)return;let h=ut(_.army.x[d]+L(-22,22),-82,82),g=_.army.x[d]+L(-.8,.8),v=_.army.z[d]+L(-.8,.8);_.arrows.shoot(h,27,-3.4,g,Bt(g,v),v,()=>{let m=_.army.nearest(g,v,2.2);m>=0&&_.army.st[m]<=2&&Ct()<.55&&_.army.kill(m)&&(_.army.st[m]=gt.DEAD,_.army.t[m]=0,_.army.tb[m]=-1.5,_.army.vy[m]=0)})})}if(_.arrows.update(),_.boss.st==="script"){let u=_.t,f=_.boss.d;u<4.6?(f.pos.set(-14,44,-470),f.yaw=.06,f.speed=58):(f.steer(u<11.6?Ae(10,u<9.5?27:58,-40):Ae(-150,125,-130),u<9.6?58:40,r,1.25),f.flapT=u<7.6||u>10.4?1:.3,f.jawT=u>8.6&&u<10.8?1:0,f.glowT=f.jawT,u>8.4&&!_.sr&&(_.sr=1,_.audio.roar(f.pos,1.3,.9),_.later(.25,()=>_.shake(.35)))),f.update(r,o)}else _.boss.update(r,o);if((n.mode==="ride"||n.mode==="mount")&&Dh(r,o,e),n.update(r,o,e),n.mode!=="ride"&&n.mode!=="mount"&&Dh(r,o,e),_.state==="title"||_.state==="load")Fh(_.time),_.boss.a+=0;else if(_.state==="intro"){for(_.t+=s,tg(_.t),Pt.grade.fade=Math.max(0,1-_.t/1.4);_.li<vo.length&&_.t>vo[_.li][0];)Un(vo[_.li][2],vo[_.li][1]),_.li++;_.t>=20&&(Pt.grade.fade=0,eg())}else if(_.cine){let u=_.boss.d.pos,f=_.cine;if(f.c.lerp(u,1-Math.exp(-s*7)),_.boss.down){f.r||(f.r=1,f.o=f.p.clone().sub(u)),f.a=(f.a2=(f.a2||0)+s)*-.055*Math.sign(f.o.x);let h=f.o,g=Math.cos(f.a),v=Math.sin(f.a);f.p.set(u.x+h.x*g-h.z*v,f.p.y,u.z+h.x*v+h.z*g),f.p.y=Tt(f.p.y,Bt(f.p.x,f.p.z)+11,.5,s)}i.position.copy(f.p),i.lookAt(f.c.x,f.c.y+2,f.c.z);let d=ut(2*Math.atan(24/f.p.distanceTo(f.c))*57.3,26,62);Math.abs(i.fov-d)>.05&&(i.fov=Tt(i.fov,d,4,s),i.updateProjectionMatrix())}else _.state!=="pause"&&n.camera(s,o);if(_.camHook&&_.camHook(i),Uh.copy(i.position),_.shk>.001){let u=_.shk*_.shk*.8+_.shk*.1,f=performance.now()*.001,d=(h,g)=>Math.sin(f*h+g)*.6+Math.sin(f*h*2.3+g*3)*.4;i.position.x+=d(41,0)*u*.55,i.position.y+=d(47,2)*u*.55,i.rotateZ(d(37,4)*u*.03),i.rotateX(d(43,1)*u*.022),i.rotateY(d(39,5)*u*.018),_.shk*=Math.exp(-s*3.6)}Pt.grade.bars=Tt(Pt.grade.bars,_.state==="intro"||_.cine&&_.state!=="end"?1:0,3.5,s);let a=Pt.dof;_.state==="intro"?(a.strength=Tt(a.strength,_.t<16?.24:.2,2,s),a.focus=_.t<8?24:_.t<16?60:ct(26,12,te(16,20,_.t))):_.state==="title"?(a.strength=.1,a.focus=150):_.cine?(a.strength=.05,a.focus=60):n.mode==="ground"?(a.strength=Tt(a.strength,.19,2,s),a.focus=6.5):(a.strength=Tt(a.strength,.13,2,s),a.focus=n.mode==="tower"?7:36),a.cur=Tt(a.cur,a.focus,4,s),n.mode==="ground"&&e?(Pt.shadowSize=Tt(Pt.shadowSize,62,3,s),pn.copy(n.pos).addScaledVector(n.dir(Ae(),n.cy,0),24)):n.mode==="ride"&&e?(Pt.shadowSize=Tt(Pt.shadowSize,120,3,s),pn.copy(n.pos).addScaledVector(n.dir(Ae(),n.cy,0),40),pn.y=ct(pn.y,20,.4)):_.state==="intro"?(Pt.shadowSize=_.t<11?95:135,i.getWorldDirection(pn).multiplyScalar(62).add(i.position),pn.y=Math.min(pn.y,30)):_.cine?(Pt.shadowSize=Tt(Pt.shadowSize,110,3,s),pn.copy(_.boss.d.pos),pn.y=Math.min(pn.y,30)):(Pt.shadowSize=Tt(Pt.shadowSize,135,3,s),pn.set(0,18,-46)),t?Pt.shadowFocus.copy(pn):Pt.shadowFocus.lerp(pn,1-Math.exp(-s*6)),_.magic.update(r,o),Ne.update(r),_.terrain.flush(),_.P.flush(),_.torches.end(),_.rain_.set(_.rain,n.mode==="ride"?_.ilmar.vel:n.vel),_.sky.update(!1);let c=0;for(let u of _.magic.fires)c+=1/(1+Math.pow(i.position.distanceTo(Ae(u.x,u.y,u.z))/14,2));let l=ut(1-(i.position.y-8)/90);_.audio.update(s,{time:o,rain:_.rain,high:ut(i.position.y/120),speed:n.mode==="ride"?_.ilmar.speed:0,crowd:_.state==="title"?.25:ut(_.army.alive/5e3)*ct(.35,1,l),fire:ut(c)}),Ks-=s,Ks<=0&&Ks>-1&&(le("#say").style.opacity=0,Ks=-2),Js-=s,Js<=0&&Js>-1&&(le("#big").style.opacity=0,Js=-2),e&&og(),Pt.expo=ct(1.12,1.3,_.storm),Pt.render(),i.position.copy(Uh)}_.frame=Uc;var Nh=0,Rc=0,xo=0,yo=0;function Bh(s){requestAnimationFrame(Bh);let t=Math.min(.05,(s-Nh)/1e3||.016);if(Nh=s,_.manual||_.state==="pause")return;let e=performance.now();Uc(t),yo=yo*.95+(performance.now()-e)*.05,_.cpu=yo,Pt.frame((s-_.lt||16)/1e3),_.lt=s,xo+=t,Rc++,xo>.5&&(_.fps=Rc/xo,xo=0,Rc=0,_.fpsOn&&(le("#fps").textContent=`${_.fps.toFixed(0)} fps
cpu ${yo.toFixed(1)} ms
gpu ${Pt.gpu.toFixed(1)} ms
${Pt.w}x${Pt.h}
${(Pt.r.info.render.triangles/1e6).toFixed(2)}M tris
${Pt.r.info.render.calls} calls`))}var Oh=1;try{Oh=+(Ic.get("q")??localStorage.solvaneQ??1)}catch{}Lc(ut(Oh|0,0,2));Pt.adaptive=!Ic.has("noadapt");j0().catch(s=>{console.error(s.stack||s),le("#go").textContent="The fortress could not be raised. Reload to try again."});})();
