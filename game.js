(()=>{/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var eu=0,$c=1,nu=2;var oh=0,ah=1,vc=2,ei=3,_i=0,qe=1,Me=2,kn=0,as=1,yn=2,Jc=3,Qc=4,Xs=5,ii=100,iu=101,su=102,ru=103,xc=104,ou=200,_s=201,au=202,cu=203,oa=204,Hs=205,lu=206,hu=207,uu=208,fu=209,du=210,pu=211,mu=212,gu=213,vu=214,aa=0,ca=1,la=2,us=3,ha=4,ua=5,fa=6,da=7,ch=0,xu=1,yu=2,Hn=0,_u=1,Mu=2,bu=3,Su=4,wu=5,Eu=6,Tu=7,jc="attached",Au="detached",lh=300,fs=301,ds=302,pa=303,ma=304,to=306,_n=1e3,Bi=1001,Vs=1002,je=1003,Ru=1004;var sr=1005;var ye=1006,Ao=1007;var on=1008;var Mn=1009,hh=1010,uh=1011,Gs=1012,yc=1013,ai=1014,Cn=1015,pn=1016,_c=1017,Mc=1018,ps=1020,fh=35902,dh=1021,ph=1022,Ge=1023,mh=1024,gh=1025,cs=1026,ms=1027,Ys=1028,bc=1029,Ms=1030,Sc=1031;var wc=1033,Rr=33776,Cr=33777,Pr=33778,Ir=33779,ga=35840,va=35841,xa=35842,ya=35843,_a=36196,Ma=37492,ba=37496,Sa=37808,wa=37809,Ea=37810,Ta=37811,Aa=37812,Ra=37813,Ca=37814,Pa=37815,Ia=37816,Da=37817,La=37818,Ua=37819,Na=37820,Fa=37821,Dr=36492,za=36494,Ba=36495,vh=36283,Oa=36284,ka=36285,Ha=36286;var Lr=2300,Va=2301,Ro=2302,tl=2400,el=2401,nl=2402;var Cu=3200,Ec=3201;var xh=0,Pu=1,yi="",rn="srgb",wi="srgb-linear",eo="linear",de="srgb";var qi=7680;var il=519,Iu=512,Du=513,Lu=514,yh=515,Uu=516,Nu=517,Fu=518,zu=519,sl=35044,Ei=35048;var rl="300 es",ri=2e3,Ur=2001,Mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Co=Math.PI/180,Ga=180/Math.PI;function bs(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(He[s&255]+He[s>>8&255]+He[s>>16&255]+He[s>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]).toLowerCase()}function Je(s,t,e){return Math.max(t,Math.min(e,s))}function Bu(s,t){return(s%t+t)%t}function Po(s,t,e){return(1-e)*s+e*t}function Is(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function sn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Ft=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Je(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wt=class s{constructor(t,e,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=i,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],p=n[2],h=n[5],g=n[8],v=i[0],m=i[3],d=i[6],y=i[1],_=i[4],M=i[7],I=i[2],w=i[5],R=i[8];return r[0]=o*v+a*y+c*I,r[3]=o*m+a*_+c*w,r[6]=o*d+a*M+c*R,r[1]=l*v+u*y+f*I,r[4]=l*m+u*_+f*w,r[7]=l*d+u*M+f*R,r[2]=p*v+h*y+g*I,r[5]=p*m+h*_+g*w,r[8]=p*d+h*M+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=u*o-a*l,p=a*c-u*r,h=l*r-o*c,g=e*f+n*p+i*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=f*v,t[1]=(i*l-u*n)*v,t[2]=(a*n-i*o)*v,t[3]=p*v,t[4]=(u*e-i*c)*v,t[5]=(i*r-a*e)*v,t[6]=h*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Io.makeScale(t,e)),this}rotate(t){return this.premultiply(Io.makeRotation(-t)),this}translate(t,e){return this.premultiply(Io.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Io=new Wt;function _h(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Nr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ou(){let s=Nr("canvas");return s.style.display="block",s}var ol={};function Bs(s){s in ol||(ol[s]=!0,console.warn(s))}function ku(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Hu(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Vu(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var se={enabled:!0,workingColorSpace:wi,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===de&&(s.r=oi(s.r),s.g=oi(s.g),s.b=oi(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===de&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===yi?eo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function oi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ls(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var al=[.64,.33,.3,.6,.15,.06],cl=[.2126,.7152,.0722],ll=[.3127,.329],hl=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ul=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);se.define({[wi]:{primaries:al,whitePoint:ll,transfer:eo,toXYZ:hl,fromXYZ:ul,luminanceCoefficients:cl,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:al,whitePoint:ll,transfer:de,toXYZ:hl,fromXYZ:ul,luminanceCoefficients:cl,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}});var Xi,Wa=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Xi===void 0&&(Xi=Nr("canvas")),Xi.width=t.width,Xi.height=t.height;let n=Xi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Xi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Nr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=oi(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(oi(e[n]/255)*255):e[n]=oi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Gu=0,Fr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=bs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Do(i[o].image)):r.push(Do(i[o]))}else r=Do(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Do(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Wa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Wu=0,Be=class s extends Mi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Bi,i=Bi,r=ye,o=on,a=Ge,c=Mn,l=s.DEFAULT_ANISOTROPY,u=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=bs(),this.name="",this.source=new Fr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _n:t.x=t.x-Math.floor(t.x);break;case Bi:t.x=t.x<0?0:1;break;case Vs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _n:t.y=t.y-Math.floor(t.y);break;case Bi:t.y=t.y<0?0:1;break;case Vs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=lh;Be.DEFAULT_ANISOTROPY=1;var he=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,l=c[0],u=c[4],f=c[8],p=c[1],h=c[5],g=c[9],v=c[2],m=c[6],d=c[10];if(Math.abs(u-p)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+h+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,M=(h+1)/2,I=(d+1)/2,w=(u+p)/4,R=(f+v)/4,T=(g+m)/4;return _>M&&_>I?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=w/n,r=R/n):M>I?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=w/i,r=T/i):I<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(I),n=R/r,i=T/r),this.set(n,i,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(p-u)*(p-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(f-v)/y,this.z=(p-u)/y,this.w=Math.acos((l+h+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qa=class extends Mi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ye,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Be(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Fr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends qa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},zr=class extends Be{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=je,this.minFilter=je,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ws=class extends Be{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=je,this.minFilter=je,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var De=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],f=n[i+3],p=r[o+0],h=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=p,t[e+1]=h,t[e+2]=g,t[e+3]=v;return}if(f!==v||c!==p||l!==h||u!==g){let m=1-a,d=c*p+l*h+u*g+f*v,y=d>=0?1:-1,_=1-d*d;if(_>Number.EPSILON){let I=Math.sqrt(_),w=Math.atan2(I,d*y);m=Math.sin(m*w)/I,a=Math.sin(a*w)/I}let M=a*y;if(c=c*m+p*M,l=l*m+h*M,u=u*m+g*M,f=f*m+v*M,m===1-a){let I=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=I,l*=I,u*=I,f*=I}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],f=r[o],p=r[o+1],h=r[o+2],g=r[o+3];return t[e]=a*g+u*f+c*h-l*p,t[e+1]=c*g+u*p+l*f-a*h,t[e+2]=l*g+u*h+a*p-c*f,t[e+3]=u*g-a*f-c*p-l*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),f=a(r/2),p=c(n/2),h=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=p*u*f+l*h*g,this._y=l*h*f-p*u*g,this._z=l*u*g+p*h*f,this._w=l*u*f-p*h*g;break;case"YXZ":this._x=p*u*f+l*h*g,this._y=l*h*f-p*u*g,this._z=l*u*g-p*h*f,this._w=l*u*f+p*h*g;break;case"ZXY":this._x=p*u*f-l*h*g,this._y=l*h*f+p*u*g,this._z=l*u*g+p*h*f,this._w=l*u*f-p*h*g;break;case"ZYX":this._x=p*u*f-l*h*g,this._y=l*h*f+p*u*g,this._z=l*u*g-p*h*f,this._w=l*u*f+p*h*g;break;case"YZX":this._x=p*u*f+l*h*g,this._y=l*h*f+p*u*g,this._z=l*u*g-p*h*f,this._w=l*u*f-p*h*g;break;case"XZY":this._x=p*u*f-l*h*g,this._y=l*h*f-p*u*g,this._z=l*u*g+p*h*f,this._w=l*u*f+p*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],f=e[10],p=n+a+f;if(p>0){let h=.5/Math.sqrt(p+1);this._w=.25/h,this._x=(u-c)*h,this._y=(r-l)*h,this._z=(o-i)*h}else if(n>a&&n>f){let h=2*Math.sqrt(1+n-a-f);this._w=(u-c)/h,this._x=.25*h,this._y=(i+o)/h,this._z=(r+l)/h}else if(a>f){let h=2*Math.sqrt(1+a-n-f);this._w=(r-l)/h,this._x=(i+o)/h,this._y=.25*h,this._z=(c+u)/h}else{let h=2*Math.sqrt(1+f-n-a);this._w=(o-i)/h,this._x=(r+l)/h,this._y=(c+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Je(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let h=1-e;return this._w=h*o+e*this._w,this._x=h*n+e*this._x,this._y=h*i+e*this._y,this._z=h*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-e)*u)/l,p=Math.sin(e*u)/l;return this._w=o*f+this._w*p,this._x=n*f+this._x*p,this._y=i*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),u=2*(a*e-r*i),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*u,this.y=n+c*u+a*l-r*f,this.z=i+c*f+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Lo.copy(this).projectOnVector(t),this.sub(Lo)}reflect(t){return this.sub(Lo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Je(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Lo=new z,fl=new De,Vn=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Tn):Tn.fromBufferAttribute(r,o),Tn.applyMatrix4(t.matrixWorld),this.expandByPoint(Tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),rr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),rr.copy(n.boundingBox)),rr.applyMatrix4(t.matrixWorld),this.union(rr)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Tn),Tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ds),or.subVectors(this.max,Ds),Yi.subVectors(t.a,Ds),Zi.subVectors(t.b,Ds),Ki.subVectors(t.c,Ds),di.subVectors(Zi,Yi),pi.subVectors(Ki,Zi),Ci.subVectors(Yi,Ki);let e=[0,-di.z,di.y,0,-pi.z,pi.y,0,-Ci.z,Ci.y,di.z,0,-di.x,pi.z,0,-pi.x,Ci.z,0,-Ci.x,-di.y,di.x,0,-pi.y,pi.x,0,-Ci.y,Ci.x,0];return!Uo(e,Yi,Zi,Ki,or)||(e=[1,0,0,0,1,0,0,0,1],!Uo(e,Yi,Zi,Ki,or))?!1:(ar.crossVectors(di,pi),e=[ar.x,ar.y,ar.z],Uo(e,Yi,Zi,Ki,or))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($n),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},$n=[new z,new z,new z,new z,new z,new z,new z,new z],Tn=new z,rr=new Vn,Yi=new z,Zi=new z,Ki=new z,di=new z,pi=new z,Ci=new z,Ds=new z,or=new z,ar=new z,Pi=new z;function Uo(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Pi.fromArray(s,r);let a=i.x*Math.abs(Pi.x)+i.y*Math.abs(Pi.y)+i.z*Math.abs(Pi.z),c=t.dot(Pi),l=e.dot(Pi),u=n.dot(Pi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var qu=new Vn,Ls=new z,No=new z,ci=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):qu.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ls.subVectors(t,this.center);let e=Ls.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ls,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(No.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ls.copy(t.center).add(No)),this.expandByPoint(Ls.copy(t.center).sub(No))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Jn=new z,Fo=new z,cr=new z,mi=new z,zo=new z,lr=new z,Bo=new z,Br=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Jn.copy(this.origin).addScaledVector(this.direction,e),Jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Fo.copy(t).add(e).multiplyScalar(.5),cr.copy(e).sub(t).normalize(),mi.copy(this.origin).sub(Fo);let r=t.distanceTo(e)*.5,o=-this.direction.dot(cr),a=mi.dot(this.direction),c=-mi.dot(cr),l=mi.lengthSq(),u=Math.abs(1-o*o),f,p,h,g;if(u>0)if(f=o*c-a,p=o*a-c,g=r*u,f>=0)if(p>=-g)if(p<=g){let v=1/u;f*=v,p*=v,h=f*(f+o*p+2*a)+p*(o*f+p+2*c)+l}else p=r,f=Math.max(0,-(o*p+a)),h=-f*f+p*(p+2*c)+l;else p=-r,f=Math.max(0,-(o*p+a)),h=-f*f+p*(p+2*c)+l;else p<=-g?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-c),r),h=-f*f+p*(p+2*c)+l):p<=g?(f=0,p=Math.min(Math.max(-r,-c),r),h=p*(p+2*c)+l):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-c),r),h=-f*f+p*(p+2*c)+l);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),h=-f*f+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Fo).addScaledVector(cr,p),h}intersectSphere(t,e){Jn.subVectors(t.center,this.origin);let n=Jn.dot(this.direction),i=Jn.dot(Jn)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,i=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,i=(t.min.x-p.x)*l),u>=0?(r=(t.min.y-p.y)*u,o=(t.max.y-p.y)*u):(r=(t.max.y-p.y)*u,o=(t.min.y-p.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),f>=0?(a=(t.min.z-p.z)*f,c=(t.max.z-p.z)*f):(a=(t.max.z-p.z)*f,c=(t.min.z-p.z)*f),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Jn)!==null}intersectTriangle(t,e,n,i,r){zo.subVectors(e,t),lr.subVectors(n,t),Bo.crossVectors(zo,lr);let o=this.direction.dot(Bo),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;mi.subVectors(this.origin,t);let c=a*this.direction.dot(lr.crossVectors(mi,lr));if(c<0)return null;let l=a*this.direction.dot(zo.cross(mi));if(l<0||c+l>o)return null;let u=-a*mi.dot(Bo);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zt=class s{constructor(t,e,n,i,r,o,a,c,l,u,f,p,h,g,v,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,u,f,p,h,g,v,m)}set(t,e,n,i,r,o,a,c,l,u,f,p,h,g,v,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=i,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=u,d[10]=f,d[14]=p,d[3]=h,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/$i.setFromMatrixColumn(t,0).length(),r=1/$i.setFromMatrixColumn(t,1).length(),o=1/$i.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let p=o*u,h=o*f,g=a*u,v=a*f;e[0]=c*u,e[4]=-c*f,e[8]=l,e[1]=h+g*l,e[5]=p-v*l,e[9]=-a*c,e[2]=v-p*l,e[6]=g+h*l,e[10]=o*c}else if(t.order==="YXZ"){let p=c*u,h=c*f,g=l*u,v=l*f;e[0]=p+v*a,e[4]=g*a-h,e[8]=o*l,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=h*a-g,e[6]=v+p*a,e[10]=o*c}else if(t.order==="ZXY"){let p=c*u,h=c*f,g=l*u,v=l*f;e[0]=p-v*a,e[4]=-o*f,e[8]=g+h*a,e[1]=h+g*a,e[5]=o*u,e[9]=v-p*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let p=o*u,h=o*f,g=a*u,v=a*f;e[0]=c*u,e[4]=g*l-h,e[8]=p*l+v,e[1]=c*f,e[5]=v*l+p,e[9]=h*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let p=o*c,h=o*l,g=a*c,v=a*l;e[0]=c*u,e[4]=v-p*f,e[8]=g*f+h,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=h*f+g,e[10]=p-v*f}else if(t.order==="XZY"){let p=o*c,h=o*l,g=a*c,v=a*l;e[0]=c*u,e[4]=-f,e[8]=l*u,e[1]=p*f+v,e[5]=o*u,e[9]=h*f-g,e[2]=g*f-h,e[6]=a*u,e[10]=v*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xu,t,Yu)}lookAt(t,e,n){let i=this.elements;return fn.subVectors(t,e),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),gi.crossVectors(n,fn),gi.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),gi.crossVectors(n,fn)),gi.normalize(),hr.crossVectors(fn,gi),i[0]=gi.x,i[4]=hr.x,i[8]=fn.x,i[1]=gi.y,i[5]=hr.y,i[9]=fn.y,i[2]=gi.z,i[6]=hr.z,i[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],p=n[9],h=n[13],g=n[2],v=n[6],m=n[10],d=n[14],y=n[3],_=n[7],M=n[11],I=n[15],w=i[0],R=i[4],T=i[8],S=i[12],b=i[1],D=i[5],O=i[9],k=i[13],q=i[2],P=i[6],U=i[10],F=i[14],N=i[3],K=i[7],Q=i[11],ht=i[15];return r[0]=o*w+a*b+c*q+l*N,r[4]=o*R+a*D+c*P+l*K,r[8]=o*T+a*O+c*U+l*Q,r[12]=o*S+a*k+c*F+l*ht,r[1]=u*w+f*b+p*q+h*N,r[5]=u*R+f*D+p*P+h*K,r[9]=u*T+f*O+p*U+h*Q,r[13]=u*S+f*k+p*F+h*ht,r[2]=g*w+v*b+m*q+d*N,r[6]=g*R+v*D+m*P+d*K,r[10]=g*T+v*O+m*U+d*Q,r[14]=g*S+v*k+m*F+d*ht,r[3]=y*w+_*b+M*q+I*N,r[7]=y*R+_*D+M*P+I*K,r[11]=y*T+_*O+M*U+I*Q,r[15]=y*S+_*k+M*F+I*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],f=t[6],p=t[10],h=t[14],g=t[3],v=t[7],m=t[11],d=t[15];return g*(+r*c*f-i*l*f-r*a*p+n*l*p+i*a*h-n*c*h)+v*(+e*c*h-e*l*p+r*o*p-i*o*h+i*l*u-r*c*u)+m*(+e*l*f-e*a*h-r*o*f+n*o*h+r*a*u-n*l*u)+d*(-i*a*u-e*c*f+e*a*p+i*o*f-n*o*p+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=t[9],p=t[10],h=t[11],g=t[12],v=t[13],m=t[14],d=t[15],y=f*m*l-v*p*l+v*c*h-a*m*h-f*c*d+a*p*d,_=g*p*l-u*m*l-g*c*h+o*m*h+u*c*d-o*p*d,M=u*v*l-g*f*l+g*a*h-o*v*h-u*a*d+o*f*d,I=g*f*c-u*v*c-g*a*p+o*v*p+u*a*m-o*f*m,w=e*y+n*_+i*M+r*I;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/w;return t[0]=y*R,t[1]=(v*p*r-f*m*r-v*i*h+n*m*h+f*i*d-n*p*d)*R,t[2]=(a*m*r-v*c*r+v*i*l-n*m*l-a*i*d+n*c*d)*R,t[3]=(f*c*r-a*p*r-f*i*l+n*p*l+a*i*h-n*c*h)*R,t[4]=_*R,t[5]=(u*m*r-g*p*r+g*i*h-e*m*h-u*i*d+e*p*d)*R,t[6]=(g*c*r-o*m*r-g*i*l+e*m*l+o*i*d-e*c*d)*R,t[7]=(o*p*r-u*c*r+u*i*l-e*p*l-o*i*h+e*c*h)*R,t[8]=M*R,t[9]=(g*f*r-u*v*r-g*n*h+e*v*h+u*n*d-e*f*d)*R,t[10]=(o*v*r-g*a*r+g*n*l-e*v*l-o*n*d+e*a*d)*R,t[11]=(u*a*r-o*f*r-u*n*l+e*f*l+o*n*h-e*a*h)*R,t[12]=I*R,t[13]=(u*v*i-g*f*i+g*n*p-e*v*p-u*n*m+e*f*m)*R,t[14]=(g*a*i-o*v*i-g*n*c+e*v*c+o*n*m-e*a*m)*R,t[15]=(o*f*i-u*a*i+u*n*c-e*f*c-o*n*p+e*a*p)*R,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,f=a+a,p=r*l,h=r*u,g=r*f,v=o*u,m=o*f,d=a*f,y=c*l,_=c*u,M=c*f,I=n.x,w=n.y,R=n.z;return i[0]=(1-(v+d))*I,i[1]=(h+M)*I,i[2]=(g-_)*I,i[3]=0,i[4]=(h-M)*w,i[5]=(1-(p+d))*w,i[6]=(m+y)*w,i[7]=0,i[8]=(g+_)*R,i[9]=(m-y)*R,i[10]=(1-(p+v))*R,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=$i.set(i[0],i[1],i[2]).length(),o=$i.set(i[4],i[5],i[6]).length(),a=$i.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],An.copy(this);let l=1/r,u=1/o,f=1/a;return An.elements[0]*=l,An.elements[1]*=l,An.elements[2]*=l,An.elements[4]*=u,An.elements[5]*=u,An.elements[6]*=u,An.elements[8]*=f,An.elements[9]*=f,An.elements[10]*=f,e.setFromRotationMatrix(An),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=ri){let c=this.elements,l=2*r/(e-t),u=2*r/(n-i),f=(e+t)/(e-t),p=(n+i)/(n-i),h,g;if(a===ri)h=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ur)h=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=ri){let c=this.elements,l=1/(e-t),u=1/(n-i),f=1/(o-r),p=(e+t)*l,h=(n+i)*u,g,v;if(a===ri)g=(o+r)*f,v=-2*f;else if(a===Ur)g=r*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-h,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},$i=new z,An=new zt,Xu=new z(0,0,0),Yu=new z(1,1,1),gi=new z,hr=new z,fn=new z,dl=new zt,pl=new De,Oe=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],f=i[2],p=i[6],h=i[10];switch(e){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Je(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,h),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return dl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(dl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pl.setFromEuler(this),this.setFromQuaternion(pl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Oe.DEFAULT_ORDER="XYZ";var Or=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Zu=0,ml=new z,Ji=new De,Qn=new zt,ur=new z,Us=new z,Ku=new z,$u=new De,gl=new z(1,0,0),vl=new z(0,1,0),xl=new z(0,0,1),yl={type:"added"},Ju={type:"removed"},Qi={type:"childadded",child:null},Oo={type:"childremoved",child:null},Xe=class s extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new z,e=new Oe,n=new De,i=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new zt},normalMatrix:{value:new Wt}}),this.matrix=new zt,this.matrixWorld=new zt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ji.setFromAxisAngle(t,e),this.quaternion.multiply(Ji),this}rotateOnWorldAxis(t,e){return Ji.setFromAxisAngle(t,e),this.quaternion.premultiply(Ji),this}rotateX(t){return this.rotateOnAxis(gl,t)}rotateY(t){return this.rotateOnAxis(vl,t)}rotateZ(t){return this.rotateOnAxis(xl,t)}translateOnAxis(t,e){return ml.copy(t).applyQuaternion(this.quaternion),this.position.add(ml.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gl,t)}translateY(t){return this.translateOnAxis(vl,t)}translateZ(t){return this.translateOnAxis(xl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ur.copy(t):ur.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(Us,ur,this.up):Qn.lookAt(ur,Us,this.up),this.quaternion.setFromRotationMatrix(Qn),i&&(Qn.extractRotation(i.matrixWorld),Ji.setFromRotationMatrix(Qn),this.quaternion.premultiply(Ji.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yl),Qi.child=t,this.dispatchEvent(Qi),Qi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ju),Oo.child=t,this.dispatchEvent(Oo),Oo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yl),Qi.child=t,this.dispatchEvent(Qi),Qi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,t,Ku),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,$u,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),f=o(t.shapes),p=o(t.skeletons),h=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),h.length>0&&(n.animations=h),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Xe.DEFAULT_UP=new z(0,1,0);Xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=new z,jn=new z,ko=new z,ti=new z,ji=new z,ts=new z,_l=new z,Ho=new z,Vo=new z,Go=new z,Wo=new he,qo=new he,Xo=new he,Fi=class s{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Rn.subVectors(t,e),i.cross(Rn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Rn.subVectors(i,e),jn.subVectors(n,e),ko.subVectors(t,e);let o=Rn.dot(Rn),a=Rn.dot(jn),c=Rn.dot(ko),l=jn.dot(jn),u=jn.dot(ko),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let p=1/f,h=(l*c-a*u)*p,g=(o*u-a*c)*p;return r.set(1-h-g,g,h)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,ti)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ti.x),c.addScaledVector(o,ti.y),c.addScaledVector(a,ti.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return Wo.setScalar(0),qo.setScalar(0),Xo.setScalar(0),Wo.fromBufferAttribute(t,e),qo.fromBufferAttribute(t,n),Xo.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Wo,r.x),o.addScaledVector(qo,r.y),o.addScaledVector(Xo,r.z),o}static isFrontFacing(t,e,n,i){return Rn.subVectors(n,e),jn.subVectors(t,e),Rn.cross(jn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Rn.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),Rn.cross(jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;ji.subVectors(i,n),ts.subVectors(r,n),Ho.subVectors(t,n);let c=ji.dot(Ho),l=ts.dot(Ho);if(c<=0&&l<=0)return e.copy(n);Vo.subVectors(t,i);let u=ji.dot(Vo),f=ts.dot(Vo);if(u>=0&&f<=u)return e.copy(i);let p=c*f-u*l;if(p<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(ji,o);Go.subVectors(t,r);let h=ji.dot(Go),g=ts.dot(Go);if(g>=0&&h<=g)return e.copy(r);let v=h*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(ts,a);let m=u*g-h*f;if(m<=0&&f-u>=0&&h-g>=0)return _l.subVectors(r,i),a=(f-u)/(f-u+(h-g)),e.copy(i).addScaledVector(_l,a);let d=1/(m+v+p);return o=v*d,a=p*d,e.copy(n).addScaledVector(ji,o).addScaledVector(ts,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Mh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},fr={h:0,s:0,l:0};function Yo(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var $t=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=se.workingColorSpace){if(t=Bu(t,1),e=Je(e,0,1),n=Je(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Yo(o,r,t+1/3),this.g=Yo(o,r,t),this.b=Yo(o,r,t-1/3)}return se.toWorkingColorSpace(this,i),this}setStyle(t,e=rn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let n=Mh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=oi(t.r),this.g=oi(t.g),this.b=oi(t.b),this}copyLinearToSRGB(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return se.fromWorkingColorSpace(Ve.copy(this),t),Math.round(Je(Ve.r*255,0,255))*65536+Math.round(Je(Ve.g*255,0,255))*256+Math.round(Je(Ve.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace(Ve.copy(this),e);let n=Ve.r,i=Ve.g,r=Ve.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(i-r)/f+(i<r?6:0);break;case i:c=(r-n)/f+2;break;case r:c=(n-i)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=rn){se.fromWorkingColorSpace(Ve.copy(this),t);let e=Ve.r,n=Ve.g,i=Ve.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(vi),this.setHSL(vi.h+t,vi.s+e,vi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vi),t.getHSL(fr);let n=Po(vi.h,fr.h,e),i=Po(vi.s,fr.s,e),r=Po(vi.l,fr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ve=new $t;$t.NAMES=Mh;var Qu=0,Oi=class extends Mi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=bs(),this.name="",this.blending=as,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oa,this.blendDst=Hs,this.blendEquation=ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=il,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qi,this.stencilZFail=qi,this.stencilZPass=qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==as&&(n.blending=this.blending),this.side!==_i&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==oa&&(n.blendSrc=this.blendSrc),this.blendDst!==Hs&&(n.blendDst=this.blendDst),this.blendEquation!==ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==us&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==il&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},kr=class extends Oi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oe,this.combine=ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},si=ju();function ju(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[c]=l|u}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function tf(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=Je(s,-65504,65504),si.floatView[0]=s;let t=si.uint32View[0],e=t>>23&511;return si.baseTable[e]+((t&8388607)>>si.shiftTable[e])}function ef(s){let t=s>>10;return si.uint32View[0]=si.mantissaTable[si.offsetTable[t]+(s&1023)]+si.exponentTable[t],si.floatView[0]}var bh={toHalfFloat:tf,fromHalfFloat:ef},Ce=new z,dr=new Ft,Kt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=sl,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)dr.fromBufferAttribute(this,e),dr.applyMatrix3(t),this.setXY(e,dr.x,dr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Is(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=sn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Is(e,this.array)),e}setX(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Is(e,this.array)),e}setY(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Is(e,this.array)),e}setZ(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Is(e,this.array)),e}setW(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),n=sn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),n=sn(n,this.array),i=sn(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),n=sn(n,this.array),i=sn(i,this.array),r=sn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==sl&&(t.usage=this.usage),t}};var Hr=class extends Kt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Vr=class extends Kt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Se=class extends Kt{constructor(t,e,n){super(new Float32Array(t),e,n)}},nf=0,xn=new zt,Zo=new Xe,es=new z,dn=new Vn,Ns=new Vn,Ne=new z,Pe=class s extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_h(t)?Vr:Hr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,n){return xn.makeTranslation(t,e,n),this.applyMatrix4(xn),this}scale(t,e,n){return xn.makeScale(t,e,n),this.applyMatrix4(xn),this}lookAt(t){return Zo.lookAt(t),Zo.updateMatrix(),this.applyMatrix4(Zo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Se(n,3))}else{for(let n=0,i=e.count;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ne.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Ne),Ne.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Ne)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ns.setFromBufferAttribute(a),this.morphTargetsRelative?(Ne.addVectors(dn.min,Ns.min),dn.expandByPoint(Ne),Ne.addVectors(dn.max,Ns.max),dn.expandByPoint(Ne)):(dn.expandByPoint(Ns.min),dn.expandByPoint(Ns.max))}dn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Ne.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ne));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ne.fromBufferAttribute(a,l),c&&(es.fromBufferAttribute(t,l),Ne.add(es)),i=Math.max(i,n.distanceToSquared(Ne))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<n.count;T++)a[T]=new z,c[T]=new z;let l=new z,u=new z,f=new z,p=new Ft,h=new Ft,g=new Ft,v=new z,m=new z;function d(T,S,b){l.fromBufferAttribute(n,T),u.fromBufferAttribute(n,S),f.fromBufferAttribute(n,b),p.fromBufferAttribute(r,T),h.fromBufferAttribute(r,S),g.fromBufferAttribute(r,b),u.sub(l),f.sub(l),h.sub(p),g.sub(p);let D=1/(h.x*g.y-g.x*h.y);isFinite(D)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(f,-h.y).multiplyScalar(D),m.copy(f).multiplyScalar(h.x).addScaledVector(u,-g.x).multiplyScalar(D),a[T].add(v),a[S].add(v),a[b].add(v),c[T].add(m),c[S].add(m),c[b].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let T=0,S=y.length;T<S;++T){let b=y[T],D=b.start,O=b.count;for(let k=D,q=D+O;k<q;k+=3)d(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let _=new z,M=new z,I=new z,w=new z;function R(T){I.fromBufferAttribute(i,T),w.copy(I);let S=a[T];_.copy(S),_.sub(I.multiplyScalar(I.dot(S))).normalize(),M.crossVectors(w,S);let D=M.dot(c[T])<0?-1:1;o.setXYZW(T,_.x,_.y,_.z,D)}for(let T=0,S=y.length;T<S;++T){let b=y[T],D=b.start,O=b.count;for(let k=D,q=D+O;k<q;k+=3)R(t.getX(k+0)),R(t.getX(k+1)),R(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Kt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,h=n.count;p<h;p++)n.setXYZ(p,0,0,0);let i=new z,r=new z,o=new z,a=new z,c=new z,l=new z,u=new z,f=new z;if(t)for(let p=0,h=t.count;p<h;p+=3){let g=t.getX(p+0),v=t.getX(p+1),m=t.getX(p+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,h=e.count;p<h;p+=3)i.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ne.fromBufferAttribute(t,e),Ne.normalize(),t.setXYZ(e,Ne.x,Ne.y,Ne.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,f=a.normalized,p=new l.constructor(c.length*u),h=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?h=c[v]*a.data.stride+a.offset:h=c[v]*u;for(let d=0;d<u;d++)p[g++]=l[h++]}return new Kt(p,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){let p=l[u],h=t(p,n);c.push(h)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,p=l.length;f<p;f++){let h=l[f];u.push(h.toJSON(t.data))}u.length>0&&(i[c]=u,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let l in i){let u=i[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],f=r[l];for(let p=0,h=f.length;p<h;p++)u.push(f[p].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ml=new zt,Ii=new Br,pr=new ci,bl=new z,mr=new z,gr=new z,vr=new z,Ko=new z,xr=new z,Sl=new z,yr=new z,Zt=class extends Xe{constructor(t=new Pe,e=new kr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){xr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],f=r[c];u!==0&&(Ko.fromBufferAttribute(f,t),o?xr.addScaledVector(Ko,u):xr.addScaledVector(Ko.sub(e),u))}e.add(xr)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pr.copy(n.boundingSphere),pr.applyMatrix4(r),Ii.copy(t.ray).recast(t.near),!(pr.containsPoint(Ii.origin)===!1&&(Ii.intersectSphere(pr,bl)===null||Ii.origin.distanceToSquared(bl)>(t.far-t.near)**2))&&(Ml.copy(r).invert(),Ii.copy(t.ray).applyMatrix4(Ml),!(n.boundingBox!==null&&Ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ii)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,p=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=p.length;g<v;g++){let m=p[g],d=o[m.materialIndex],y=Math.max(m.start,h.start),_=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let M=y,I=_;M<I;M+=3){let w=a.getX(M),R=a.getX(M+1),T=a.getX(M+2);i=_r(this,d,t,n,l,u,f,w,R,T),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,h.start),v=Math.min(a.count,h.start+h.count);for(let m=g,d=v;m<d;m+=3){let y=a.getX(m),_=a.getX(m+1),M=a.getX(m+2);i=_r(this,o,t,n,l,u,f,y,_,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=p.length;g<v;g++){let m=p[g],d=o[m.materialIndex],y=Math.max(m.start,h.start),_=Math.min(c.count,Math.min(m.start+m.count,h.start+h.count));for(let M=y,I=_;M<I;M+=3){let w=M,R=M+1,T=M+2;i=_r(this,d,t,n,l,u,f,w,R,T),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,h.start),v=Math.min(c.count,h.start+h.count);for(let m=g,d=v;m<d;m+=3){let y=m,_=m+1,M=m+2;i=_r(this,o,t,n,l,u,f,y,_,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function sf(s,t,e,n,i,r,o,a){let c;if(t.side===qe?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===_i,a),c===null)return null;yr.copy(a),yr.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(yr);return l<e.near||l>e.far?null:{distance:l,point:yr.clone(),object:s}}function _r(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,mr),s.getVertexPosition(c,gr),s.getVertexPosition(l,vr);let u=sf(s,t,e,n,mr,gr,vr,Sl);if(u){let f=new z;Fi.getBarycoord(Sl,mr,gr,vr,f),i&&(u.uv=Fi.getInterpolatedAttribute(i,a,c,l,f,new Ft)),r&&(u.uv1=Fi.getInterpolatedAttribute(r,a,c,l,f,new Ft)),o&&(u.normal=Fi.getInterpolatedAttribute(o,a,c,l,f,new z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new z,materialIndex:0};Fi.getNormal(mr,gr,vr,p.normal),u.face=p,u.barycoord=f}return u}var li=class s extends Pe{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],f=[],p=0,h=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Se(l,3)),this.setAttribute("normal",new Se(u,3)),this.setAttribute("uv",new Se(f,2));function g(v,m,d,y,_,M,I,w,R,T,S){let b=M/R,D=I/T,O=M/2,k=I/2,q=w/2,P=R+1,U=T+1,F=0,N=0,K=new z;for(let Q=0;Q<U;Q++){let ht=Q*D-k;for(let bt=0;bt<P;bt++){let ct=bt*b-O;K[v]=ct*y,K[m]=ht*_,K[d]=q,l.push(K.x,K.y,K.z),K[v]=0,K[m]=0,K[d]=w>0?1:-1,u.push(K.x,K.y,K.z),f.push(bt/R),f.push(1-Q/T),F+=1}}for(let Q=0;Q<T;Q++)for(let ht=0;ht<R;ht++){let bt=p+ht+P*Q,ct=p+ht+P*(Q+1),W=p+(ht+1)+P*(Q+1),et=p+(ht+1)+P*Q;c.push(bt,ct,et),c.push(ct,W,et),N+=6}a.addGroup(h,N,S),h+=N,p+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function gs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function $e(s){let t={};for(let e=0;e<s.length;e++){let n=gs(s[e]);for(let i in n)t[i]=n[i]}return t}function rf(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Sh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var of={clone:gs,merge:$e},af=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ue=class extends Oi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=af,this.fragmentShader=cf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gs(t.uniforms),this.uniformsGroups=rf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Gr=class extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new zt,this.projectionMatrix=new zt,this.projectionMatrixInverse=new zt,this.coordinateSystem=ri}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},xi=new z,wl=new Ft,El=new Ft,Qe=class extends Gr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ga*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Co*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ga*2*Math.atan(Math.tan(Co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xi.x,xi.y).multiplyScalar(-t/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xi.x,xi.y).multiplyScalar(-t/xi.z)}getViewSize(t,e){return this.getViewBounds(t,wl,El),e.subVectors(El,wl)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Co*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ns=-90,is=1,Xa=class extends Xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Qe(ns,is,t,e);i.layers=this.layers,this.add(i);let r=new Qe(ns,is,t,e);r.layers=this.layers,this.add(r);let o=new Qe(ns,is,t,e);o.layers=this.layers,this.add(o);let a=new Qe(ns,is,t,e);a.layers=this.layers,this.add(a);let c=new Qe(ns,is,t,e);c.layers=this.layers,this.add(c);let l=new Qe(ns,is,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ri)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,u),t.setRenderTarget(f,p,h),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Wr=class extends Be{constructor(t,e,n,i,r,o,a,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:fs,super(t,e,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ya=class extends tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Wr(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ye}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new li(5,5,5),r=new ue({name:"CubemapFromEquirect",uniforms:gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:kn});r.uniforms.tEquirect.value=e;let o=new Zt(i,r),a=e.minFilter;return e.minFilter===on&&(e.minFilter=ye),new Xa(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},$o=new z,lf=new z,hf=new Wt,ni=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=$o.subVectors(n,e).cross(lf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta($o),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||hf.getNormalMatrix(t),i=this.coplanarPoint($o).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Di=new ci,Mr=new z,ki=class{constructor(t=new ni,e=new ni,n=new ni,i=new ni,r=new ni,o=new ni){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ri){let n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],u=i[5],f=i[6],p=i[7],h=i[8],g=i[9],v=i[10],m=i[11],d=i[12],y=i[13],_=i[14],M=i[15];if(n[0].setComponents(c-r,p-l,m-h,M-d).normalize(),n[1].setComponents(c+r,p+l,m+h,M+d).normalize(),n[2].setComponents(c+o,p+u,m+g,M+y).normalize(),n[3].setComponents(c-o,p-u,m-g,M-y).normalize(),n[4].setComponents(c-a,p-f,m-v,M-_).normalize(),e===ri)n[5].setComponents(c+a,p+f,m+v,M+_).normalize();else if(e===Ur)n[5].setComponents(a,f,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(t){return Di.center.set(0,0,0),Di.radius=.7071067811865476,Di.applyMatrix4(t.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Mr.x=i.normal.x>0?t.max.x:t.min.x,Mr.y=i.normal.y>0?t.max.y:t.min.y,Mr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Mr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function wh(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function uf(s){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,f=l.byteLength,p=s.createBuffer();s.bindBuffer(c,p),s.bufferData(c,l,u),a.onUploadCallback();let h;if(l instanceof Float32Array)h=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?h=s.HALF_FLOAT:h=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=s.SHORT;else if(l instanceof Uint32Array)h=s.UNSIGNED_INT;else if(l instanceof Int32Array)h=s.INT;else if(l instanceof Int8Array)h=s.BYTE;else if(l instanceof Uint8Array)h=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let u=c.array,f=c.updateRanges;if(s.bindBuffer(l,a),f.length===0)s.bufferSubData(l,0,u);else{f.sort((h,g)=>h.start-g.start);let p=0;for(let h=1;h<f.length;h++){let g=f[p],v=f[h];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++p,f[p]=v)}f.length=p+1;for(let h=0,g=f.length;h<g;h++){let v=f[h];s.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Gn=class s extends Pe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,f=t/a,p=e/c,h=[],g=[],v=[],m=[];for(let d=0;d<u;d++){let y=d*p-o;for(let _=0;_<l;_++){let M=_*f-r;g.push(M,-y,0),v.push(0,0,1),m.push(_/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let y=0;y<a;y++){let _=y+l*d,M=y+l*(d+1),I=y+1+l*(d+1),w=y+1+l*d;h.push(_,M,w),h.push(M,I,w)}this.setIndex(h),this.setAttribute("position",new Se(g,3)),this.setAttribute("normal",new Se(v,3)),this.setAttribute("uv",new Se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},ff=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,df=`#ifdef USE_ALPHAHASH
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
#endif`,pf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xf=`#ifdef USE_AOMAP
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
#endif`,yf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_f=`#ifdef USE_BATCHING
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
#endif`,Mf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ef=`#ifdef USE_IRIDESCENCE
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
#endif`,Tf=`#ifdef USE_BUMPMAP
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
#endif`,Af=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,If=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Df=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Lf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Uf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Nf=`#define PI 3.141592653589793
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
} // validated`,Ff=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zf=`vec3 transformedNormal = objectNormal;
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
#endif`,Bf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Of=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wf=`#ifdef USE_ENVMAP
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
#endif`,qf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xf=`#ifdef USE_ENVMAP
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
#endif`,Yf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zf=`#ifdef USE_ENVMAP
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
#endif`,Kf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$f=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jf=`#ifdef USE_GRADIENTMAP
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
}`,td=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ed=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,id=`uniform bool receiveShadow;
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
#endif`,sd=`#ifdef USE_ENVMAP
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
#endif`,rd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,od=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ad=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ld=`PhysicalMaterial material;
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
#endif`,hd=`struct PhysicalMaterial {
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
}`,ud=`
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
#endif`,fd=`#if defined( RE_IndirectDiffuse )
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
#endif`,dd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,md=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_d=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Md=`#if defined( USE_POINTS_UV )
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
#endif`,bd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ed=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Td=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ad=`#ifdef USE_MORPHTARGETS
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
#endif`,Rd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Id=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ld=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ud=`#ifdef USE_NORMALMAP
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
#endif`,Nd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Od=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$d=`float getShadowMask() {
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
}`,Jd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qd=`#ifdef USE_SKINNING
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
#endif`,jd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tp=`#ifdef USE_SKINNING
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
#endif`,ep=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,np=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ip=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rp=`#ifdef USE_TRANSMISSION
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
#endif`,op=`#ifdef USE_TRANSMISSION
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
#endif`,ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,up=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fp=`uniform sampler2D t2D;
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
}`,dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vp=`#include <common>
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
}`,xp=`#if DEPTH_PACKING == 3200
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
}`,yp=`#define DISTANCE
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
}`,_p=`#define DISTANCE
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
}`,Mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sp=`uniform float scale;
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
}`,wp=`uniform vec3 diffuse;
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
}`,Ep=`#include <common>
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
}`,Tp=`uniform vec3 diffuse;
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
}`,Ap=`#define LAMBERT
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
}`,Rp=`#define LAMBERT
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
}`,Cp=`#define MATCAP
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
}`,Pp=`#define MATCAP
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
}`,Ip=`#define NORMAL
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
}`,Dp=`#define NORMAL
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
}`,Lp=`#define PHONG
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
}`,Up=`#define PHONG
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
}`,Np=`#define STANDARD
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
}`,Fp=`#define STANDARD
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
}`,zp=`#define TOON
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
}`,Bp=`#define TOON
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
}`,Op=`uniform float size;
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
}`,kp=`uniform vec3 diffuse;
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
}`,Hp=`#include <common>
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
}`,Vp=`uniform vec3 color;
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
}`,Gp=`uniform float rotation;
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
}`,Wp=`uniform vec3 diffuse;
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
}`,kt={alphahash_fragment:ff,alphahash_pars_fragment:df,alphamap_fragment:pf,alphamap_pars_fragment:mf,alphatest_fragment:gf,alphatest_pars_fragment:vf,aomap_fragment:xf,aomap_pars_fragment:yf,batching_pars_vertex:_f,batching_vertex:Mf,begin_vertex:bf,beginnormal_vertex:Sf,bsdfs:wf,iridescence_fragment:Ef,bumpmap_pars_fragment:Tf,clipping_planes_fragment:Af,clipping_planes_pars_fragment:Rf,clipping_planes_pars_vertex:Cf,clipping_planes_vertex:Pf,color_fragment:If,color_pars_fragment:Df,color_pars_vertex:Lf,color_vertex:Uf,common:Nf,cube_uv_reflection_fragment:Ff,defaultnormal_vertex:zf,displacementmap_pars_vertex:Bf,displacementmap_vertex:Of,emissivemap_fragment:kf,emissivemap_pars_fragment:Hf,colorspace_fragment:Vf,colorspace_pars_fragment:Gf,envmap_fragment:Wf,envmap_common_pars_fragment:qf,envmap_pars_fragment:Xf,envmap_pars_vertex:Yf,envmap_physical_pars_fragment:sd,envmap_vertex:Zf,fog_vertex:Kf,fog_pars_vertex:$f,fog_fragment:Jf,fog_pars_fragment:Qf,gradientmap_pars_fragment:jf,lightmap_pars_fragment:td,lights_lambert_fragment:ed,lights_lambert_pars_fragment:nd,lights_pars_begin:id,lights_toon_fragment:rd,lights_toon_pars_fragment:od,lights_phong_fragment:ad,lights_phong_pars_fragment:cd,lights_physical_fragment:ld,lights_physical_pars_fragment:hd,lights_fragment_begin:ud,lights_fragment_maps:fd,lights_fragment_end:dd,logdepthbuf_fragment:pd,logdepthbuf_pars_fragment:md,logdepthbuf_pars_vertex:gd,logdepthbuf_vertex:vd,map_fragment:xd,map_pars_fragment:yd,map_particle_fragment:_d,map_particle_pars_fragment:Md,metalnessmap_fragment:bd,metalnessmap_pars_fragment:Sd,morphinstance_vertex:wd,morphcolor_vertex:Ed,morphnormal_vertex:Td,morphtarget_pars_vertex:Ad,morphtarget_vertex:Rd,normal_fragment_begin:Cd,normal_fragment_maps:Pd,normal_pars_fragment:Id,normal_pars_vertex:Dd,normal_vertex:Ld,normalmap_pars_fragment:Ud,clearcoat_normal_fragment_begin:Nd,clearcoat_normal_fragment_maps:Fd,clearcoat_pars_fragment:zd,iridescence_pars_fragment:Bd,opaque_fragment:Od,packing:kd,premultiplied_alpha_fragment:Hd,project_vertex:Vd,dithering_fragment:Gd,dithering_pars_fragment:Wd,roughnessmap_fragment:qd,roughnessmap_pars_fragment:Xd,shadowmap_pars_fragment:Yd,shadowmap_pars_vertex:Zd,shadowmap_vertex:Kd,shadowmask_pars_fragment:$d,skinbase_vertex:Jd,skinning_pars_vertex:Qd,skinning_vertex:jd,skinnormal_vertex:tp,specularmap_fragment:ep,specularmap_pars_fragment:np,tonemapping_fragment:ip,tonemapping_pars_fragment:sp,transmission_fragment:rp,transmission_pars_fragment:op,uv_pars_fragment:ap,uv_pars_vertex:cp,uv_vertex:lp,worldpos_vertex:hp,background_vert:up,background_frag:fp,backgroundCube_vert:dp,backgroundCube_frag:pp,cube_vert:mp,cube_frag:gp,depth_vert:vp,depth_frag:xp,distanceRGBA_vert:yp,distanceRGBA_frag:_p,equirect_vert:Mp,equirect_frag:bp,linedashed_vert:Sp,linedashed_frag:wp,meshbasic_vert:Ep,meshbasic_frag:Tp,meshlambert_vert:Ap,meshlambert_frag:Rp,meshmatcap_vert:Cp,meshmatcap_frag:Pp,meshnormal_vert:Ip,meshnormal_frag:Dp,meshphong_vert:Lp,meshphong_frag:Up,meshphysical_vert:Np,meshphysical_frag:Fp,meshtoon_vert:zp,meshtoon_frag:Bp,points_vert:Op,points_frag:kp,shadow_vert:Hp,shadow_frag:Vp,sprite_vert:Gp,sprite_frag:Wp},ut={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},On={basic:{uniforms:$e([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:$e([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new $t(0)}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:$e([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:$e([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:$e([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new $t(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:$e([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:$e([ut.points,ut.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:$e([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:$e([ut.common,ut.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:$e([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:$e([ut.sprite,ut.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distanceRGBA:{uniforms:$e([ut.common,ut.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distanceRGBA_vert,fragmentShader:kt.distanceRGBA_frag},shadow:{uniforms:$e([ut.lights,ut.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};On.physical={uniforms:$e([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};var br={r:0,b:0,g:0},Li=new Oe,qp=new zt;function Xp(s,t,e,n,i,r,o){let a=new $t(0),c=r===!0?0:1,l,u,f=null,p=0,h=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function v(y){let _=!1,M=g(y);M===null?d(a,c):M&&M.isColor&&(d(M,1),_=!0);let I=s.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(y,_){let M=g(_);M&&(M.isCubeTexture||M.mapping===to)?(u===void 0&&(u=new Zt(new li(1,1,1),new ue({name:"BackgroundCubeMaterial",uniforms:gs(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(I,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Li.copy(_.backgroundRotation),Li.x*=-1,Li.y*=-1,Li.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(qp.makeRotationFromEuler(Li)),u.material.toneMapped=se.getTransfer(M.colorSpace)!==de,(f!==M||p!==M.version||h!==s.toneMapping)&&(u.material.needsUpdate=!0,f=M,p=M.version,h=s.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Zt(new Gn(2,2),new ue({name:"BackgroundMaterial",uniforms:gs(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=se.getTransfer(M.colorSpace)!==de,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||p!==M.version||h!==s.toneMapping)&&(l.material.needsUpdate=!0,f=M,p=M.version,h=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function d(y,_){y.getRGB(br,Sh(s)),n.buffers.color.setClear(br.r,br.g,br.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),c=_,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,d(a,c)},render:v,addToRenderList:m}}function Yp(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=p(null),r=i,o=!1;function a(b,D,O,k,q){let P=!1,U=f(k,O,D);r!==U&&(r=U,l(r.object)),P=h(b,k,O,q),P&&g(b,k,O,q),q!==null&&t.update(q,s.ELEMENT_ARRAY_BUFFER),(P||o)&&(o=!1,M(b,D,O,k),q!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function c(){return s.createVertexArray()}function l(b){return s.bindVertexArray(b)}function u(b){return s.deleteVertexArray(b)}function f(b,D,O){let k=O.wireframe===!0,q=n[b.id];q===void 0&&(q={},n[b.id]=q);let P=q[D.id];P===void 0&&(P={},q[D.id]=P);let U=P[k];return U===void 0&&(U=p(c()),P[k]=U),U}function p(b){let D=[],O=[],k=[];for(let q=0;q<e;q++)D[q]=0,O[q]=0,k[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:O,attributeDivisors:k,object:b,attributes:{},index:null}}function h(b,D,O,k){let q=r.attributes,P=D.attributes,U=0,F=O.getAttributes();for(let N in F)if(F[N].location>=0){let Q=q[N],ht=P[N];if(ht===void 0&&(N==="instanceMatrix"&&b.instanceMatrix&&(ht=b.instanceMatrix),N==="instanceColor"&&b.instanceColor&&(ht=b.instanceColor)),Q===void 0||Q.attribute!==ht||ht&&Q.data!==ht.data)return!0;U++}return r.attributesNum!==U||r.index!==k}function g(b,D,O,k){let q={},P=D.attributes,U=0,F=O.getAttributes();for(let N in F)if(F[N].location>=0){let Q=P[N];Q===void 0&&(N==="instanceMatrix"&&b.instanceMatrix&&(Q=b.instanceMatrix),N==="instanceColor"&&b.instanceColor&&(Q=b.instanceColor));let ht={};ht.attribute=Q,Q&&Q.data&&(ht.data=Q.data),q[N]=ht,U++}r.attributes=q,r.attributesNum=U,r.index=k}function v(){let b=r.newAttributes;for(let D=0,O=b.length;D<O;D++)b[D]=0}function m(b){d(b,0)}function d(b,D){let O=r.newAttributes,k=r.enabledAttributes,q=r.attributeDivisors;O[b]=1,k[b]===0&&(s.enableVertexAttribArray(b),k[b]=1),q[b]!==D&&(s.vertexAttribDivisor(b,D),q[b]=D)}function y(){let b=r.newAttributes,D=r.enabledAttributes;for(let O=0,k=D.length;O<k;O++)D[O]!==b[O]&&(s.disableVertexAttribArray(O),D[O]=0)}function _(b,D,O,k,q,P,U){U===!0?s.vertexAttribIPointer(b,D,O,q,P):s.vertexAttribPointer(b,D,O,k,q,P)}function M(b,D,O,k){v();let q=k.attributes,P=O.getAttributes(),U=D.defaultAttributeValues;for(let F in P){let N=P[F];if(N.location>=0){let K=q[F];if(K===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(K=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(K=b.instanceColor)),K!==void 0){let Q=K.normalized,ht=K.itemSize,bt=t.get(K);if(bt===void 0)continue;let ct=bt.buffer,W=bt.type,et=bt.bytesPerElement,rt=W===s.INT||W===s.UNSIGNED_INT||K.gpuType===yc;if(K.isInterleavedBufferAttribute){let it=K.data,Mt=it.stride,Lt=K.offset;if(it.isInstancedInterleavedBuffer){for(let Xt=0;Xt<N.locationSize;Xt++)d(N.location+Xt,it.meshPerAttribute);b.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Xt=0;Xt<N.locationSize;Xt++)m(N.location+Xt);s.bindBuffer(s.ARRAY_BUFFER,ct);for(let Xt=0;Xt<N.locationSize;Xt++)_(N.location+Xt,ht/N.locationSize,W,Q,Mt*et,(Lt+ht/N.locationSize*Xt)*et,rt)}else{if(K.isInstancedBufferAttribute){for(let it=0;it<N.locationSize;it++)d(N.location+it,K.meshPerAttribute);b.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let it=0;it<N.locationSize;it++)m(N.location+it);s.bindBuffer(s.ARRAY_BUFFER,ct);for(let it=0;it<N.locationSize;it++)_(N.location+it,ht/N.locationSize,W,Q,ht*et,ht/N.locationSize*it*et,rt)}}else if(U!==void 0){let Q=U[F];if(Q!==void 0)switch(Q.length){case 2:s.vertexAttrib2fv(N.location,Q);break;case 3:s.vertexAttrib3fv(N.location,Q);break;case 4:s.vertexAttrib4fv(N.location,Q);break;default:s.vertexAttrib1fv(N.location,Q)}}}}y()}function I(){T();for(let b in n){let D=n[b];for(let O in D){let k=D[O];for(let q in k)u(k[q].object),delete k[q];delete D[O]}delete n[b]}}function w(b){if(n[b.id]===void 0)return;let D=n[b.id];for(let O in D){let k=D[O];for(let q in k)u(k[q].object),delete k[q];delete D[O]}delete n[b.id]}function R(b){for(let D in n){let O=n[D];if(O[b.id]===void 0)continue;let k=O[b.id];for(let q in k)u(k[q].object),delete k[q];delete O[b.id]}}function T(){S(),o=!0,r!==i&&(r=i,l(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:T,resetDefaultState:S,dispose:I,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function Zp(s,t,e){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,f){f!==0&&(s.drawArraysInstanced(n,l,u,f),e.update(u,n,f))}function a(l,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let h=0;for(let g=0;g<f;g++)h+=u[g];e.update(h,n,1)}function c(l,u,f,p){if(f===0)return;let h=t.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<l.length;g++)o(l[g],u[g],p[g]);else{h.multiDrawArraysInstancedWEBGL(n,l,0,u,0,p,0,f);let g=0;for(let v=0;v<f;v++)g+=u[v]*p[v];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Kp(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(R){return!(R!==Ge&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let T=R===pn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Mn&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Cn&&!T)}function c(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),h=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:p,maxTextures:h,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:M,vertexTextures:I,maxSamples:w}}function $p(s){let t=this,e=null,n=0,i=!1,r=!1,o=new ni,a=new Wt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let h=f.length!==0||p||n!==0||i;return i=p,n=f.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=u(f,p,0)},this.setState=function(f,p,h){let g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,d=s.get(f);if(!i||g===null||g.length===0||r&&!m)r?u(null):l();else{let y=r?0:n,_=y*4,M=d.clippingState||null;c.value=M,M=u(g,p,_,h);for(let I=0;I!==_;++I)M[I]=e[I];d.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,p,h,g){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let d=h+v*4,y=p.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<d)&&(m=new Float32Array(d));for(let _=0,M=h;_!==v;++_,M+=4)o.copy(f[_]).applyMatrix4(y,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Jp(s){let t=new WeakMap;function e(o,a){return a===pa?o.mapping=fs:a===ma&&(o.mapping=ds),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===pa||a===ma)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ya(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Wn=class extends Gr{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},os=4,Tl=[.125,.215,.35,.446,.526,.582],zi=20,Jo=new Wn,Al=new $t,Qo=null,jo=0,ta=0,ea=!1,Ni=(1+Math.sqrt(5))/2,ss=1/Ni,Rl=[new z(-Ni,ss,0),new z(Ni,ss,0),new z(-ss,0,Ni),new z(ss,0,Ni),new z(0,Ni,-ss),new z(0,Ni,ss),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],vs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Qo=this._renderer.getRenderTarget(),jo=this._renderer.getActiveCubeFace(),ta=this._renderer.getActiveMipmapLevel(),ea=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Il(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Qo,jo,ta),this._renderer.xr.enabled=ea,t.scissorTest=!1,Sr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===fs||t.mapping===ds?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Qo=this._renderer.getRenderTarget(),jo=this._renderer.getActiveCubeFace(),ta=this._renderer.getActiveMipmapLevel(),ea=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ye,minFilter:ye,generateMipmaps:!1,type:pn,format:Ge,colorSpace:wi,depthBuffer:!1},i=Cl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cl(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qp(r)),this._blurMaterial=jp(r,t,e)}return i}_compileMaterial(t){let e=new Zt(this._lodPlanes[0],t);this._renderer.compile(e,Jo)}_sceneToCubeUV(t,e,n,i){let a=new Qe(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(Al),u.toneMapping=Hn,u.autoClear=!1;let h=new kr({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1}),g=new Zt(new li,h),v=!1,m=t.background;m?m.isColor&&(h.color.copy(m),t.background=null,v=!0):(h.color.copy(Al),v=!0);for(let d=0;d<6;d++){let y=d%3;y===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):y===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));let _=this._cubeSize;Sr(i,y*_,d>2?_:0,_,_),u.setRenderTarget(i),v&&u.render(g,a),u.render(t,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=p,u.autoClear=f,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===fs||t.mapping===ds;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Il()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pl());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Zt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Sr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Jo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Rl[(i-r-1)%Rl.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Zt(this._lodPlanes[i],l),p=l.uniforms,h=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*zi-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):zi;m>zi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${zi}`);let d=[],y=0;for(let R=0;R<zi;++R){let T=R/v,S=Math.exp(-T*T/2);d.push(S),R===0?y+=S:R<m&&(y+=2*S)}for(let R=0;R<d.length;R++)d[R]=d[R]/y;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=d,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:_}=this;p.dTheta.value=g,p.mipInt.value=_-n;let M=this._sizeLods[i],I=3*M*(i>_-os?i-_+os:0),w=4*(this._cubeSize-M);Sr(e,I,w,3*M,2*M),c.setRenderTarget(e),c.render(f,Jo)}};function Qp(s){let t=[],e=[],n=[],i=s,r=s-os+1+Tl.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>s-os?c=Tl[o-s+os-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,f=1+l,p=[u,u,f,u,f,f,u,u,f,f,u,f],h=6,g=6,v=3,m=2,d=1,y=new Float32Array(v*g*h),_=new Float32Array(m*g*h),M=new Float32Array(d*g*h);for(let w=0;w<h;w++){let R=w%3*2/3-1,T=w>2?0:-1,S=[R,T,0,R+2/3,T,0,R+2/3,T+1,0,R,T,0,R+2/3,T+1,0,R,T+1,0];y.set(S,v*g*w),_.set(p,m*g*w);let b=[w,w,w,w,w,w];M.set(b,d*g*w)}let I=new Pe;I.setAttribute("position",new Kt(y,v)),I.setAttribute("uv",new Kt(_,m)),I.setAttribute("faceIndex",new Kt(M,d)),t.push(I),i>os&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Cl(s,t,e){let n=new tn(s,t,e);return n.texture.mapping=to,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Sr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function jp(s,t,e){let n=new Float32Array(zi),i=new z(0,1,0);return new ue({name:"SphericalGaussianBlur",defines:{n:zi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Tc(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function Pl(){return new ue({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tc(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function Il(){return new ue({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:kn,depthTest:!1,depthWrite:!1})}function Tc(){return`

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
	`}function tm(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===pa||c===ma,u=c===fs||c===ds;if(l||u){let f=t.get(a),p=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new vs(s)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let h=a.image;return l&&h&&h.height>0||u&&h&&i(h)?(e===null&&(e=new vs(s)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function i(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function em(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Bs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function nm(s,t,e,n){let i={},r=new WeakMap;function o(f){let p=f.target;p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);for(let g in p.morphAttributes){let v=p.morphAttributes[g];for(let m=0,d=v.length;m<d;m++)t.remove(v[m])}p.removeEventListener("dispose",o),delete i[p.id];let h=r.get(p);h&&(t.remove(h),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(f,p){return i[p.id]===!0||(p.addEventListener("dispose",o),i[p.id]=!0,e.memory.geometries++),p}function c(f){let p=f.attributes;for(let g in p)t.update(p[g],s.ARRAY_BUFFER);let h=f.morphAttributes;for(let g in h){let v=h[g];for(let m=0,d=v.length;m<d;m++)t.update(v[m],s.ARRAY_BUFFER)}}function l(f){let p=[],h=f.index,g=f.attributes.position,v=0;if(h!==null){let y=h.array;v=h.version;for(let _=0,M=y.length;_<M;_+=3){let I=y[_+0],w=y[_+1],R=y[_+2];p.push(I,w,w,R,R,I)}}else if(g!==void 0){let y=g.array;v=g.version;for(let _=0,M=y.length/3-1;_<M;_+=3){let I=_+0,w=_+1,R=_+2;p.push(I,w,w,R,R,I)}}else return;let m=new(_h(p)?Vr:Hr)(p,1);m.version=v;let d=r.get(f);d&&t.remove(d),r.set(f,m)}function u(f){let p=r.get(f);if(p){let h=f.index;h!==null&&p.version<h.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function im(s,t,e){let n;function i(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,h){s.drawElements(n,h,r,p*o),e.update(h,n,1)}function l(p,h,g){g!==0&&(s.drawElementsInstanced(n,h,r,p*o,g),e.update(h,n,g))}function u(p,h,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,p,0,g);let m=0;for(let d=0;d<g;d++)m+=h[d];e.update(m,n,1)}function f(p,h,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<p.length;d++)l(p[d]/o,h[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(n,h,0,r,p,0,v,0,g);let d=0;for(let y=0;y<g;y++)d+=h[y]*v[y];e.update(d,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function sm(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function rm(s,t,e){let n=new WeakMap,i=new he;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,p=n.get(a);if(p===void 0||p.count!==f){let S=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",S)};p!==void 0&&p.texture.dispose();let h=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;h===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let M=a.attributes.position.count*_,I=1;M>t.maxTextureSize&&(I=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let w=new Float32Array(M*I*4*f),R=new zr(w,M,I,f);R.type=Cn,R.needsUpdate=!0;let T=_*4;for(let b=0;b<f;b++){let D=m[b],O=d[b],k=y[b],q=M*I*4*b;for(let P=0;P<D.count;P++){let U=P*T;h===!0&&(i.fromBufferAttribute(D,P),w[q+U+0]=i.x,w[q+U+1]=i.y,w[q+U+2]=i.z,w[q+U+3]=0),g===!0&&(i.fromBufferAttribute(O,P),w[q+U+4]=i.x,w[q+U+5]=i.y,w[q+U+6]=i.z,w[q+U+7]=0),v===!0&&(i.fromBufferAttribute(k,P),w[q+U+8]=i.x,w[q+U+9]=i.y,w[q+U+10]=i.z,w[q+U+11]=k.itemSize===4?i.w:1)}}p={count:f,texture:R,size:new Ft(M,I)},n.set(a,p),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let h=0;for(let v=0;v<l.length;v++)h+=l[v];let g=a.morphTargetsRelative?1:1-h;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}return{update:r}}function om(s,t,e,n){let i=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,f=t.get(c,u);if(i.get(f)!==l&&(t.update(f),i.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;i.get(p)!==l&&(p.update(),i.set(p,l))}return f}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var xs=class extends Be{constructor(t,e,n,i,r,o,a,c,l,u=cs){if(u!==cs&&u!==ms)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===cs&&(n=ai),n===void 0&&u===ms&&(n=ps),super(null,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:je,this.minFilter=c!==void 0?c:je,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Eh=new Be,Dl=new xs(1,1),Th=new zr,Ah=new Ws,Rh=new Wr,Ll=[],Ul=[],Nl=new Float32Array(16),Fl=new Float32Array(9),zl=new Float32Array(4);function Ss(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Ll[i];if(r===void 0&&(r=new Float32Array(i),Ll[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Le(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ue(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function no(s,t){let e=Ul[t];e===void 0&&(e=new Int32Array(t),Ul[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function am(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function cm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2fv(this.addr,t),Ue(e,t)}}function lm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;s.uniform3fv(this.addr,t),Ue(e,t)}}function hm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4fv(this.addr,t),Ue(e,t)}}function um(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(Le(e,n))return;zl.set(n),s.uniformMatrix2fv(this.addr,!1,zl),Ue(e,n)}}function fm(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(Le(e,n))return;Fl.set(n),s.uniformMatrix3fv(this.addr,!1,Fl),Ue(e,n)}}function dm(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(Le(e,n))return;Nl.set(n),s.uniformMatrix4fv(this.addr,!1,Nl),Ue(e,n)}}function pm(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function mm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2iv(this.addr,t),Ue(e,t)}}function gm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;s.uniform3iv(this.addr,t),Ue(e,t)}}function vm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4iv(this.addr,t),Ue(e,t)}}function xm(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function ym(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2uiv(this.addr,t),Ue(e,t)}}function _m(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;s.uniform3uiv(this.addr,t),Ue(e,t)}}function Mm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4uiv(this.addr,t),Ue(e,t)}}function bm(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Dl.compareFunction=yh,r=Dl):r=Eh,e.setTexture2D(t||r,i)}function Sm(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Ah,i)}function wm(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Rh,i)}function Em(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Th,i)}function Tm(s){switch(s){case 5126:return am;case 35664:return cm;case 35665:return lm;case 35666:return hm;case 35674:return um;case 35675:return fm;case 35676:return dm;case 5124:case 35670:return pm;case 35667:case 35671:return mm;case 35668:case 35672:return gm;case 35669:case 35673:return vm;case 5125:return xm;case 36294:return ym;case 36295:return _m;case 36296:return Mm;case 35678:case 36198:case 36298:case 36306:case 35682:return bm;case 35679:case 36299:case 36307:return Sm;case 35680:case 36300:case 36308:case 36293:return wm;case 36289:case 36303:case 36311:case 36292:return Em}}function Am(s,t){s.uniform1fv(this.addr,t)}function Rm(s,t){let e=Ss(t,this.size,2);s.uniform2fv(this.addr,e)}function Cm(s,t){let e=Ss(t,this.size,3);s.uniform3fv(this.addr,e)}function Pm(s,t){let e=Ss(t,this.size,4);s.uniform4fv(this.addr,e)}function Im(s,t){let e=Ss(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Dm(s,t){let e=Ss(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Lm(s,t){let e=Ss(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Um(s,t){s.uniform1iv(this.addr,t)}function Nm(s,t){s.uniform2iv(this.addr,t)}function Fm(s,t){s.uniform3iv(this.addr,t)}function zm(s,t){s.uniform4iv(this.addr,t)}function Bm(s,t){s.uniform1uiv(this.addr,t)}function Om(s,t){s.uniform2uiv(this.addr,t)}function km(s,t){s.uniform3uiv(this.addr,t)}function Hm(s,t){s.uniform4uiv(this.addr,t)}function Vm(s,t,e){let n=this.cache,i=t.length,r=no(e,i);Le(n,r)||(s.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Eh,r[o])}function Gm(s,t,e){let n=this.cache,i=t.length,r=no(e,i);Le(n,r)||(s.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Ah,r[o])}function Wm(s,t,e){let n=this.cache,i=t.length,r=no(e,i);Le(n,r)||(s.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Rh,r[o])}function qm(s,t,e){let n=this.cache,i=t.length,r=no(e,i);Le(n,r)||(s.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Th,r[o])}function Xm(s){switch(s){case 5126:return Am;case 35664:return Rm;case 35665:return Cm;case 35666:return Pm;case 35674:return Im;case 35675:return Dm;case 35676:return Lm;case 5124:case 35670:return Um;case 35667:case 35671:return Nm;case 35668:case 35672:return Fm;case 35669:case 35673:return zm;case 5125:return Bm;case 36294:return Om;case 36295:return km;case 36296:return Hm;case 35678:case 36198:case 36298:case 36306:case 35682:return Vm;case 35679:case 36299:case 36307:return Gm;case 35680:case 36300:case 36308:case 36293:return Wm;case 36289:case 36303:case 36311:case 36292:return qm}}var Za=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Tm(e.type)}},Ka=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Xm(e.type)}},$a=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},na=/(\w+)(\])?(\[|\.)?/g;function Bl(s,t){s.seq.push(t),s.map[t.id]=t}function Ym(s,t,e){let n=s.name,i=n.length;for(na.lastIndex=0;;){let r=na.exec(n),o=na.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Bl(e,l===void 0?new Za(a,s,t):new Ka(a,s,t));break}else{let f=e.map[a];f===void 0&&(f=new $a(a),Bl(e,f)),e=f}}}var hs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);Ym(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Ol(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Zm=37297,Km=0;function $m(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var kl=new Wt;function Jm(s){se._getMatrix(kl,se.workingColorSpace,s);let t=`mat3( ${kl.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(s)){case eo:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Hl(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+$m(s.getShaderSource(t),o)}else return i}function Qm(s,t){let e=Jm(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function jm(s,t){let e;switch(t){case _u:e="Linear";break;case Mu:e="Reinhard";break;case bu:e="Cineon";break;case Su:e="ACESFilmic";break;case Eu:e="AgX";break;case Tu:e="Neutral";break;case wu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var wr=new z;function t0(){se.getLuminanceCoefficients(wr);let s=wr.x.toFixed(4),t=wr.y.toFixed(4),e=wr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function e0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Os).join(`
`)}function n0(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function i0(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Os(s){return s!==""}function Vl(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Gl(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var s0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ja(s){return s.replace(s0,o0)}var r0=new Map;function o0(s,t){let e=kt[t];if(e===void 0){let n=r0.get(t);if(n!==void 0)e=kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ja(e)}var a0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wl(s){return s.replace(a0,c0)}function c0(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function ql(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function l0(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===ah?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===vc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ei&&(t="SHADOWMAP_TYPE_VSM"),t}function h0(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case fs:case ds:t="ENVMAP_TYPE_CUBE";break;case to:t="ENVMAP_TYPE_CUBE_UV";break}return t}function u0(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===ds&&(t="ENVMAP_MODE_REFRACTION"),t}function f0(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ch:t="ENVMAP_BLENDING_MULTIPLY";break;case xu:t="ENVMAP_BLENDING_MIX";break;case yu:t="ENVMAP_BLENDING_ADD";break}return t}function d0(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function p0(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=l0(e),l=h0(e),u=u0(e),f=f0(e),p=d0(e),h=e0(e),g=n0(r),v=i.createProgram(),m,d,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Os).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Os).join(`
`),d.length>0&&(d+=`
`)):(m=[ql(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Os).join(`
`),d=[ql(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hn?"#define TONE_MAPPING":"",e.toneMapping!==Hn?kt.tonemapping_pars_fragment:"",e.toneMapping!==Hn?jm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,Qm("linearToOutputTexel",e.outputColorSpace),t0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Os).join(`
`)),o=Ja(o),o=Vl(o,e),o=Gl(o,e),a=Ja(a),a=Vl(a,e),a=Gl(a,e),o=Wl(o),a=Wl(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===rl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===rl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let _=y+m+o,M=y+d+a,I=Ol(i,i.VERTEX_SHADER,_),w=Ol(i,i.FRAGMENT_SHADER,M);i.attachShader(v,I),i.attachShader(v,w),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function R(D){if(s.debug.checkShaderErrors){let O=i.getProgramInfoLog(v).trim(),k=i.getShaderInfoLog(I).trim(),q=i.getShaderInfoLog(w).trim(),P=!0,U=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(P=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,I,w);else{let F=Hl(i,I,"vertex"),N=Hl(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+O+`
`+F+`
`+N)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(k===""||q==="")&&(U=!1);U&&(D.diagnostics={runnable:P,programLog:O,vertexShader:{log:k,prefix:m},fragmentShader:{log:q,prefix:d}})}i.deleteShader(I),i.deleteShader(w),T=new hs(i,v),S=i0(i,v)}let T;this.getUniforms=function(){return T===void 0&&R(this),T};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(v,Zm)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Km++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=I,this.fragmentShader=w,this}var m0=0,Qa=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ja(t),e.set(t,n)),n}},ja=class{constructor(t){this.id=m0++,this.code=t,this.usedTimes=0}};function g0(s,t,e,n,i,r,o){let a=new Or,c=new Qa,l=new Set,u=[],f=i.logarithmicDepthBuffer,p=i.vertexTextures,h=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,b,D,O,k){let q=O.fog,P=k.geometry,U=S.isMeshStandardMaterial?O.environment:null,F=(S.isMeshStandardMaterial?e:t).get(S.envMap||U),N=F&&F.mapping===to?F.image.height:null,K=g[S.type];S.precision!==null&&(h=i.getMaxPrecision(S.precision),h!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",h,"instead."));let Q=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ht=Q!==void 0?Q.length:0,bt=0;P.morphAttributes.position!==void 0&&(bt=1),P.morphAttributes.normal!==void 0&&(bt=2),P.morphAttributes.color!==void 0&&(bt=3);let ct,W,et,rt;if(K){let fe=On[K];ct=fe.vertexShader,W=fe.fragmentShader}else ct=S.vertexShader,W=S.fragmentShader,c.update(S),et=c.getVertexShaderID(S),rt=c.getFragmentShaderID(S);let it=s.getRenderTarget(),Mt=s.state.buffers.depth.getReversed(),Lt=k.isInstancedMesh===!0,Xt=k.isBatchedMesh===!0,be=!!S.map,ne=!!S.matcap,Ee=!!F,G=!!S.aoMap,gn=!!S.lightMap,Qt=!!S.bumpMap,jt=!!S.normalMap,Ut=!!S.displacementMap,ge=!!S.emissiveMap,It=!!S.metalnessMap,C=!!S.roughnessMap,E=S.anisotropy>0,X=S.clearcoat>0,j=S.dispersion>0,nt=S.iridescence>0,J=S.sheen>0,At=S.transmission>0,dt=E&&!!S.anisotropyMap,xt=X&&!!S.clearcoatMap,ie=X&&!!S.clearcoatNormalMap,st=X&&!!S.clearcoatRoughnessMap,yt=nt&&!!S.iridescenceMap,Nt=nt&&!!S.iridescenceThicknessMap,Ot=J&&!!S.sheenColorMap,_t=J&&!!S.sheenRoughnessMap,te=!!S.specularMap,Yt=!!S.specularColorMap,pe=!!S.specularIntensityMap,B=At&&!!S.transmissionMap,ft=At&&!!S.thicknessMap,$=!!S.gradientMap,tt=!!S.alphaMap,vt=S.alphaTest>0,pt=!!S.alphaHash,Vt=!!S.extensions,we=Hn;S.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(we=s.toneMapping);let ke={shaderID:K,shaderType:S.type,shaderName:S.name,vertexShader:ct,fragmentShader:W,defines:S.defines,customVertexShaderID:et,customFragmentShaderID:rt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:h,batching:Xt,batchingColor:Xt&&k._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&k.instanceColor!==null,instancingMorph:Lt&&k.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:it===null?s.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:wi,alphaToCoverage:!!S.alphaToCoverage,map:be,matcap:ne,envMap:Ee,envMapMode:Ee&&F.mapping,envMapCubeUVHeight:N,aoMap:G,lightMap:gn,bumpMap:Qt,normalMap:jt,displacementMap:p&&Ut,emissiveMap:ge,normalMapObjectSpace:jt&&S.normalMapType===Pu,normalMapTangentSpace:jt&&S.normalMapType===xh,metalnessMap:It,roughnessMap:C,anisotropy:E,anisotropyMap:dt,clearcoat:X,clearcoatMap:xt,clearcoatNormalMap:ie,clearcoatRoughnessMap:st,dispersion:j,iridescence:nt,iridescenceMap:yt,iridescenceThicknessMap:Nt,sheen:J,sheenColorMap:Ot,sheenRoughnessMap:_t,specularMap:te,specularColorMap:Yt,specularIntensityMap:pe,transmission:At,transmissionMap:B,thicknessMap:ft,gradientMap:$,opaque:S.transparent===!1&&S.blending===as&&S.alphaToCoverage===!1,alphaMap:tt,alphaTest:vt,alphaHash:pt,combine:S.combine,mapUv:be&&v(S.map.channel),aoMapUv:G&&v(S.aoMap.channel),lightMapUv:gn&&v(S.lightMap.channel),bumpMapUv:Qt&&v(S.bumpMap.channel),normalMapUv:jt&&v(S.normalMap.channel),displacementMapUv:Ut&&v(S.displacementMap.channel),emissiveMapUv:ge&&v(S.emissiveMap.channel),metalnessMapUv:It&&v(S.metalnessMap.channel),roughnessMapUv:C&&v(S.roughnessMap.channel),anisotropyMapUv:dt&&v(S.anisotropyMap.channel),clearcoatMapUv:xt&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:ie&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:_t&&v(S.sheenRoughnessMap.channel),specularMapUv:te&&v(S.specularMap.channel),specularColorMapUv:Yt&&v(S.specularColorMap.channel),specularIntensityMapUv:pe&&v(S.specularIntensityMap.channel),transmissionMapUv:B&&v(S.transmissionMap.channel),thicknessMapUv:ft&&v(S.thicknessMap.channel),alphaMapUv:tt&&v(S.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(jt||E),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!P.attributes.uv&&(be||tt),fog:!!q,useFog:S.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Mt,skinning:k.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:bt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:we,decodeVideoTexture:be&&S.map.isVideoTexture===!0&&se.getTransfer(S.map.colorSpace)===de,decodeVideoTextureEmissive:ge&&S.emissiveMap.isVideoTexture===!0&&se.getTransfer(S.emissiveMap.colorSpace)===de,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Me,flipSided:S.side===qe,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Vt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&S.extensions.multiDraw===!0||Xt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ke.vertexUv1s=l.has(1),ke.vertexUv2s=l.has(2),ke.vertexUv3s=l.has(3),l.clear(),ke}function d(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let D in S.defines)b.push(D),b.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(y(b,S),_(b,S),b.push(s.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function y(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function _(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function M(S){let b=g[S.type],D;if(b){let O=On[b];D=of.clone(O.uniforms)}else D=S.uniforms;return D}function I(S,b){let D;for(let O=0,k=u.length;O<k;O++){let q=u[O];if(q.cacheKey===b){D=q,++D.usedTimes;break}}return D===void 0&&(D=new p0(s,b,S,r),u.push(D)),D}function w(S){if(--S.usedTimes===0){let b=u.indexOf(S);u[b]=u[u.length-1],u.pop(),S.destroy()}}function R(S){c.remove(S)}function T(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:M,acquireProgram:I,releaseProgram:w,releaseShaderCache:R,programs:u,dispose:T}}function v0(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function x0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Xl(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Yl(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(f,p,h,g,v,m){let d=s[t];return d===void 0?(d={id:f.id,object:f,geometry:p,material:h,groupOrder:g,renderOrder:f.renderOrder,z:v,group:m},s[t]=d):(d.id=f.id,d.object=f,d.geometry=p,d.material=h,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=v,d.group=m),t++,d}function a(f,p,h,g,v,m){let d=o(f,p,h,g,v,m);h.transmission>0?n.push(d):h.transparent===!0?i.push(d):e.push(d)}function c(f,p,h,g,v,m){let d=o(f,p,h,g,v,m);h.transmission>0?n.unshift(d):h.transparent===!0?i.unshift(d):e.unshift(d)}function l(f,p){e.length>1&&e.sort(f||x0),n.length>1&&n.sort(p||Xl),i.length>1&&i.sort(p||Xl)}function u(){for(let f=t,p=s.length;f<p;f++){let h=s[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:u,sort:l}}function y0(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Yl,s.set(n,[o])):i>=r.length?(o=new Yl,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function _0(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new $t};break;case"SpotLight":e={position:new z,direction:new z,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new z,halfWidth:new z,halfHeight:new z};break}return s[t.id]=e,e}}}function M0(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var b0=0;function S0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function w0(s){let t=new _0,e=M0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);let i=new z,r=new zt,o=new zt;function a(l){let u=0,f=0,p=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let h=0,g=0,v=0,m=0,d=0,y=0,_=0,M=0,I=0,w=0,R=0;l.sort(S0);for(let S=0,b=l.length;S<b;S++){let D=l[S],O=D.color,k=D.intensity,q=D.distance,P=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=O.r*k,f+=O.g*k,p+=O.b*k;else if(D.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(D.sh.coefficients[U],k);R++}else if(D.isDirectionalLight){let U=t.get(D);if(U.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let F=D.shadow,N=e.get(D);N.shadowIntensity=F.intensity,N.shadowBias=F.bias,N.shadowNormalBias=F.normalBias,N.shadowRadius=F.radius,N.shadowMapSize=F.mapSize,n.directionalShadow[h]=N,n.directionalShadowMap[h]=P,n.directionalShadowMatrix[h]=D.shadow.matrix,y++}n.directional[h]=U,h++}else if(D.isSpotLight){let U=t.get(D);U.position.setFromMatrixPosition(D.matrixWorld),U.color.copy(O).multiplyScalar(k),U.distance=q,U.coneCos=Math.cos(D.angle),U.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),U.decay=D.decay,n.spot[v]=U;let F=D.shadow;if(D.map&&(n.spotLightMap[I]=D.map,I++,F.updateMatrices(D),D.castShadow&&w++),n.spotLightMatrix[v]=F.matrix,D.castShadow){let N=e.get(D);N.shadowIntensity=F.intensity,N.shadowBias=F.bias,N.shadowNormalBias=F.normalBias,N.shadowRadius=F.radius,N.shadowMapSize=F.mapSize,n.spotShadow[v]=N,n.spotShadowMap[v]=P,M++}v++}else if(D.isRectAreaLight){let U=t.get(D);U.color.copy(O).multiplyScalar(k),U.halfWidth.set(D.width*.5,0,0),U.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=U,m++}else if(D.isPointLight){let U=t.get(D);if(U.color.copy(D.color).multiplyScalar(D.intensity),U.distance=D.distance,U.decay=D.decay,D.castShadow){let F=D.shadow,N=e.get(D);N.shadowIntensity=F.intensity,N.shadowBias=F.bias,N.shadowNormalBias=F.normalBias,N.shadowRadius=F.radius,N.shadowMapSize=F.mapSize,N.shadowCameraNear=F.camera.near,N.shadowCameraFar=F.camera.far,n.pointShadow[g]=N,n.pointShadowMap[g]=P,n.pointShadowMatrix[g]=D.shadow.matrix,_++}n.point[g]=U,g++}else if(D.isHemisphereLight){let U=t.get(D);U.skyColor.copy(D.color).multiplyScalar(k),U.groundColor.copy(D.groundColor).multiplyScalar(k),n.hemi[d]=U,d++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ut.LTC_FLOAT_1,n.rectAreaLTC2=ut.LTC_FLOAT_2):(n.rectAreaLTC1=ut.LTC_HALF_1,n.rectAreaLTC2=ut.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=p;let T=n.hash;(T.directionalLength!==h||T.pointLength!==g||T.spotLength!==v||T.rectAreaLength!==m||T.hemiLength!==d||T.numDirectionalShadows!==y||T.numPointShadows!==_||T.numSpotShadows!==M||T.numSpotMaps!==I||T.numLightProbes!==R)&&(n.directional.length=h,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=M+I-w,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=R,T.directionalLength=h,T.pointLength=g,T.spotLength=v,T.rectAreaLength=m,T.hemiLength=d,T.numDirectionalShadows=y,T.numPointShadows=_,T.numSpotShadows=M,T.numSpotMaps=I,T.numLightProbes=R,n.version=b0++)}function c(l,u){let f=0,p=0,h=0,g=0,v=0,m=u.matrixWorldInverse;for(let d=0,y=l.length;d<y;d++){let _=l[d];if(_.isDirectionalLight){let M=n.directional[f];M.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),f++}else if(_.isSpotLight){let M=n.spot[h];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),h++}else if(_.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let M=n.point[p];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),p++}else if(_.isHemisphereLight){let M=n.hemi[v];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function Zl(s){let t=new w0(s),e=[],n=[];function i(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function E0(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new Zl(s),t.set(i,[a])):r>=o.length?(a=new Zl(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var qs=class extends Oi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Cu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},tc=class extends Oi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},T0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A0=`uniform sampler2D shadow_pass;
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
}`;function R0(s,t,e){let n=new ki,i=new Ft,r=new Ft,o=new he,a=new qs({depthPacking:Ec}),c=new tc,l={},u=e.maxTextureSize,f={[_i]:qe,[qe]:_i,[Me]:Me},p=new ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:T0,fragmentShader:A0}),h=p.clone();h.defines.HORIZONTAL_PASS=1;let g=new Pe;g.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Zt(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ah;let d=this.type;this.render=function(w,R,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let S=s.getRenderTarget(),b=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),O=s.state;O.setBlending(kn),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let k=d!==ei&&this.type===ei,q=d===ei&&this.type!==ei;for(let P=0,U=w.length;P<U;P++){let F=w[P],N=F.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;i.copy(N.mapSize);let K=N.getFrameExtents();if(i.multiply(K),r.copy(N.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/K.x),i.x=r.x*K.x,N.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/K.y),i.y=r.y*K.y,N.mapSize.y=r.y)),N.map===null||k===!0||q===!0){let ht=this.type!==ei?{minFilter:je,magFilter:je}:{};N.map!==null&&N.map.dispose(),N.map=new tn(i.x,i.y,ht),N.map.texture.name=F.name+".shadowMap",N.camera.updateProjectionMatrix()}s.setRenderTarget(N.map),s.clear();let Q=N.getViewportCount();for(let ht=0;ht<Q;ht++){let bt=N.getViewport(ht);o.set(r.x*bt.x,r.y*bt.y,r.x*bt.z,r.y*bt.w),O.viewport(o),N.updateMatrices(F,ht),n=N.getFrustum(),M(R,T,N.camera,F,this.type)}N.isPointLightShadow!==!0&&this.type===ei&&y(N,T),N.needsUpdate=!1}d=this.type,m.needsUpdate=!1,s.setRenderTarget(S,b,D)};function y(w,R){let T=t.update(v);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,h.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,h.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new tn(i.x,i.y)),p.uniforms.shadow_pass.value=w.map.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(R,null,T,p,v,null),h.uniforms.shadow_pass.value=w.mapPass.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(R,null,T,h,v,null)}function _(w,R,T,S){let b=null,D=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)b=D;else if(b=T.isPointLight===!0?c:a,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let O=b.uuid,k=R.uuid,q=l[O];q===void 0&&(q={},l[O]=q);let P=q[k];P===void 0&&(P=b.clone(),q[k]=P,R.addEventListener("dispose",I)),b=P}if(b.visible=R.visible,b.wireframe=R.wireframe,S===ei?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:f[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,T.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let O=s.properties.get(b);O.light=T}return b}function M(w,R,T,S,b){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===ei)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);let k=t.update(w),q=w.material;if(Array.isArray(q)){let P=k.groups;for(let U=0,F=P.length;U<F;U++){let N=P[U],K=q[N.materialIndex];if(K&&K.visible){let Q=_(w,K,S,b);w.onBeforeShadow(s,w,R,T,k,Q,N),s.renderBufferDirect(T,null,k,Q,w,N),w.onAfterShadow(s,w,R,T,k,Q,N)}}}else if(q.visible){let P=_(w,q,S,b);w.onBeforeShadow(s,w,R,T,k,P,null),s.renderBufferDirect(T,null,k,P,w,null),w.onAfterShadow(s,w,R,T,k,P,null)}}let O=w.children;for(let k=0,q=O.length;k<q;k++)M(O[k],R,T,S,b)}function I(w){w.target.removeEventListener("dispose",I);for(let T in l){let S=l[T],b=w.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var C0={[aa]:ca,[la]:fa,[ha]:da,[us]:ua,[ca]:aa,[fa]:la,[da]:ha,[ua]:us};function P0(s,t){function e(){let B=!1,ft=new he,$=null,tt=new he(0,0,0,0);return{setMask:function(vt){$!==vt&&!B&&(s.colorMask(vt,vt,vt,vt),$=vt)},setLocked:function(vt){B=vt},setClear:function(vt,pt,Vt,we,ke){ke===!0&&(vt*=we,pt*=we,Vt*=we),ft.set(vt,pt,Vt,we),tt.equals(ft)===!1&&(s.clearColor(vt,pt,Vt,we),tt.copy(ft))},reset:function(){B=!1,$=null,tt.set(-1,0,0,0)}}}function n(){let B=!1,ft=!1,$=null,tt=null,vt=null;return{setReversed:function(pt){if(ft!==pt){let Vt=t.get("EXT_clip_control");ft?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT);let we=vt;vt=null,this.setClear(we)}ft=pt},getReversed:function(){return ft},setTest:function(pt){pt?it(s.DEPTH_TEST):Mt(s.DEPTH_TEST)},setMask:function(pt){$!==pt&&!B&&(s.depthMask(pt),$=pt)},setFunc:function(pt){if(ft&&(pt=C0[pt]),tt!==pt){switch(pt){case aa:s.depthFunc(s.NEVER);break;case ca:s.depthFunc(s.ALWAYS);break;case la:s.depthFunc(s.LESS);break;case us:s.depthFunc(s.LEQUAL);break;case ha:s.depthFunc(s.EQUAL);break;case ua:s.depthFunc(s.GEQUAL);break;case fa:s.depthFunc(s.GREATER);break;case da:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}tt=pt}},setLocked:function(pt){B=pt},setClear:function(pt){vt!==pt&&(ft&&(pt=1-pt),s.clearDepth(pt),vt=pt)},reset:function(){B=!1,$=null,tt=null,vt=null,ft=!1}}}function i(){let B=!1,ft=null,$=null,tt=null,vt=null,pt=null,Vt=null,we=null,ke=null;return{setTest:function(fe){B||(fe?it(s.STENCIL_TEST):Mt(s.STENCIL_TEST))},setMask:function(fe){ft!==fe&&!B&&(s.stencilMask(fe),ft=fe)},setFunc:function(fe,wn,Zn){($!==fe||tt!==wn||vt!==Zn)&&(s.stencilFunc(fe,wn,Zn),$=fe,tt=wn,vt=Zn)},setOp:function(fe,wn,Zn){(pt!==fe||Vt!==wn||we!==Zn)&&(s.stencilOp(fe,wn,Zn),pt=fe,Vt=wn,we=Zn)},setLocked:function(fe){B=fe},setClear:function(fe){ke!==fe&&(s.clearStencil(fe),ke=fe)},reset:function(){B=!1,ft=null,$=null,tt=null,vt=null,pt=null,Vt=null,we=null,ke=null}}}let r=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap,u={},f={},p=new WeakMap,h=[],g=null,v=!1,m=null,d=null,y=null,_=null,M=null,I=null,w=null,R=new $t(0,0,0),T=0,S=!1,b=null,D=null,O=null,k=null,q=null,P=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,F=0,N=s.getParameter(s.VERSION);N.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(N)[1]),U=F>=1):N.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),U=F>=2);let K=null,Q={},ht=s.getParameter(s.SCISSOR_BOX),bt=s.getParameter(s.VIEWPORT),ct=new he().fromArray(ht),W=new he().fromArray(bt);function et(B,ft,$,tt){let vt=new Uint8Array(4),pt=s.createTexture();s.bindTexture(B,pt),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Vt=0;Vt<$;Vt++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(ft,0,s.RGBA,1,1,tt,0,s.RGBA,s.UNSIGNED_BYTE,vt):s.texImage2D(ft+Vt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,vt);return pt}let rt={};rt[s.TEXTURE_2D]=et(s.TEXTURE_2D,s.TEXTURE_2D,1),rt[s.TEXTURE_CUBE_MAP]=et(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),rt[s.TEXTURE_2D_ARRAY]=et(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),rt[s.TEXTURE_3D]=et(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),it(s.DEPTH_TEST),o.setFunc(us),Qt(!1),jt($c),it(s.CULL_FACE),G(kn);function it(B){u[B]!==!0&&(s.enable(B),u[B]=!0)}function Mt(B){u[B]!==!1&&(s.disable(B),u[B]=!1)}function Lt(B,ft){return f[B]!==ft?(s.bindFramebuffer(B,ft),f[B]=ft,B===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=ft),B===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=ft),!0):!1}function Xt(B,ft){let $=h,tt=!1;if(B){$=p.get(ft),$===void 0&&($=[],p.set(ft,$));let vt=B.textures;if($.length!==vt.length||$[0]!==s.COLOR_ATTACHMENT0){for(let pt=0,Vt=vt.length;pt<Vt;pt++)$[pt]=s.COLOR_ATTACHMENT0+pt;$.length=vt.length,tt=!0}}else $[0]!==s.BACK&&($[0]=s.BACK,tt=!0);tt&&s.drawBuffers($)}function be(B){return g!==B?(s.useProgram(B),g=B,!0):!1}let ne={[ii]:s.FUNC_ADD,[iu]:s.FUNC_SUBTRACT,[su]:s.FUNC_REVERSE_SUBTRACT};ne[ru]=s.MIN,ne[xc]=s.MAX;let Ee={[ou]:s.ZERO,[_s]:s.ONE,[au]:s.SRC_COLOR,[oa]:s.SRC_ALPHA,[du]:s.SRC_ALPHA_SATURATE,[uu]:s.DST_COLOR,[lu]:s.DST_ALPHA,[cu]:s.ONE_MINUS_SRC_COLOR,[Hs]:s.ONE_MINUS_SRC_ALPHA,[fu]:s.ONE_MINUS_DST_COLOR,[hu]:s.ONE_MINUS_DST_ALPHA,[pu]:s.CONSTANT_COLOR,[mu]:s.ONE_MINUS_CONSTANT_COLOR,[gu]:s.CONSTANT_ALPHA,[vu]:s.ONE_MINUS_CONSTANT_ALPHA};function G(B,ft,$,tt,vt,pt,Vt,we,ke,fe){if(B===kn){v===!0&&(Mt(s.BLEND),v=!1);return}if(v===!1&&(it(s.BLEND),v=!0),B!==Xs){if(B!==m||fe!==S){if((d!==ii||M!==ii)&&(s.blendEquation(s.FUNC_ADD),d=ii,M=ii),fe)switch(B){case as:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case yn:s.blendFunc(s.ONE,s.ONE);break;case Jc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Qc:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case as:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case yn:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Jc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Qc:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}y=null,_=null,I=null,w=null,R.set(0,0,0),T=0,m=B,S=fe}return}vt=vt||ft,pt=pt||$,Vt=Vt||tt,(ft!==d||vt!==M)&&(s.blendEquationSeparate(ne[ft],ne[vt]),d=ft,M=vt),($!==y||tt!==_||pt!==I||Vt!==w)&&(s.blendFuncSeparate(Ee[$],Ee[tt],Ee[pt],Ee[Vt]),y=$,_=tt,I=pt,w=Vt),(we.equals(R)===!1||ke!==T)&&(s.blendColor(we.r,we.g,we.b,ke),R.copy(we),T=ke),m=B,S=!1}function gn(B,ft){B.side===Me?Mt(s.CULL_FACE):it(s.CULL_FACE);let $=B.side===qe;ft&&($=!$),Qt($),B.blending===as&&B.transparent===!1?G(kn):G(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let tt=B.stencilWrite;a.setTest(tt),tt&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),ge(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?it(s.SAMPLE_ALPHA_TO_COVERAGE):Mt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Qt(B){b!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),b=B)}function jt(B){B!==eu?(it(s.CULL_FACE),B!==D&&(B===$c?s.cullFace(s.BACK):B===nu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Mt(s.CULL_FACE),D=B}function Ut(B){B!==O&&(U&&s.lineWidth(B),O=B)}function ge(B,ft,$){B?(it(s.POLYGON_OFFSET_FILL),(k!==ft||q!==$)&&(s.polygonOffset(ft,$),k=ft,q=$)):Mt(s.POLYGON_OFFSET_FILL)}function It(B){B?it(s.SCISSOR_TEST):Mt(s.SCISSOR_TEST)}function C(B){B===void 0&&(B=s.TEXTURE0+P-1),K!==B&&(s.activeTexture(B),K=B)}function E(B,ft,$){$===void 0&&(K===null?$=s.TEXTURE0+P-1:$=K);let tt=Q[$];tt===void 0&&(tt={type:void 0,texture:void 0},Q[$]=tt),(tt.type!==B||tt.texture!==ft)&&(K!==$&&(s.activeTexture($),K=$),s.bindTexture(B,ft||rt[B]),tt.type=B,tt.texture=ft)}function X(){let B=Q[K];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function j(){try{s.compressedTexImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function nt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function J(){try{s.texSubImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function At(){try{s.texSubImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function dt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function xt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ie(){try{s.texStorage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function st(){try{s.texStorage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function yt(){try{s.texImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Nt(){try{s.texImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ot(B){ct.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),ct.copy(B))}function _t(B){W.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),W.copy(B))}function te(B,ft){let $=l.get(ft);$===void 0&&($=new WeakMap,l.set(ft,$));let tt=$.get(B);tt===void 0&&(tt=s.getUniformBlockIndex(ft,B.name),$.set(B,tt))}function Yt(B,ft){let tt=l.get(ft).get(B);c.get(ft)!==tt&&(s.uniformBlockBinding(ft,tt,B.__bindingPointIndex),c.set(ft,tt))}function pe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},K=null,Q={},f={},p=new WeakMap,h=[],g=null,v=!1,m=null,d=null,y=null,_=null,M=null,I=null,w=null,R=new $t(0,0,0),T=0,S=!1,b=null,D=null,O=null,k=null,q=null,ct.set(0,0,s.canvas.width,s.canvas.height),W.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:it,disable:Mt,bindFramebuffer:Lt,drawBuffers:Xt,useProgram:be,setBlending:G,setMaterial:gn,setFlipSided:Qt,setCullFace:jt,setLineWidth:Ut,setPolygonOffset:ge,setScissorTest:It,activeTexture:C,bindTexture:E,unbindTexture:X,compressedTexImage2D:j,compressedTexImage3D:nt,texImage2D:yt,texImage3D:Nt,updateUBOMapping:te,uniformBlockBinding:Yt,texStorage2D:ie,texStorage3D:st,texSubImage2D:J,texSubImage3D:At,compressedTexSubImage2D:dt,compressedTexSubImage3D:xt,scissor:Ot,viewport:_t,reset:pe}}function Kl(s,t,e,n){let i=I0(n);switch(e){case dh:return s*t;case mh:return s*t;case gh:return s*t*2;case Ys:return s*t/i.components*i.byteLength;case bc:return s*t/i.components*i.byteLength;case Ms:return s*t*2/i.components*i.byteLength;case Sc:return s*t*2/i.components*i.byteLength;case ph:return s*t*3/i.components*i.byteLength;case Ge:return s*t*4/i.components*i.byteLength;case wc:return s*t*4/i.components*i.byteLength;case Rr:case Cr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Pr:case Ir:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case va:case ya:return Math.max(s,16)*Math.max(t,8)/4;case ga:case xa:return Math.max(s,8)*Math.max(t,8)/2;case _a:case Ma:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ba:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Sa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case wa:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ea:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ta:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Aa:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ra:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ca:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Pa:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ia:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Da:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case La:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ua:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Na:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Fa:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Dr:case za:case Ba:return Math.ceil(s/4)*Math.ceil(t/4)*16;case vh:case Oa:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ka:case Ha:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function I0(s){switch(s){case Mn:case hh:return{byteLength:1,components:1};case Gs:case uh:case pn:return{byteLength:2,components:1};case _c:case Mc:return{byteLength:2,components:4};case ai:case yc:case Cn:return{byteLength:4,components:1};case fh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function D0(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ft,u=new WeakMap,f,p=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,E){return h?new OffscreenCanvas(C,E):Nr("canvas")}function v(C,E,X){let j=1,nt=It(C);if((nt.width>X||nt.height>X)&&(j=X/Math.max(nt.width,nt.height)),j<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let J=Math.floor(j*nt.width),At=Math.floor(j*nt.height);f===void 0&&(f=g(J,At));let dt=E?g(J,At):f;return dt.width=J,dt.height=At,dt.getContext("2d").drawImage(C,0,0,J,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+J+"x"+At+")."),dt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),C;return C}function m(C){return C.generateMipmaps}function d(C){s.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(C,E,X,j,nt=!1){if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let J=E;if(E===s.RED&&(X===s.FLOAT&&(J=s.R32F),X===s.HALF_FLOAT&&(J=s.R16F),X===s.UNSIGNED_BYTE&&(J=s.R8)),E===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(J=s.R8UI),X===s.UNSIGNED_SHORT&&(J=s.R16UI),X===s.UNSIGNED_INT&&(J=s.R32UI),X===s.BYTE&&(J=s.R8I),X===s.SHORT&&(J=s.R16I),X===s.INT&&(J=s.R32I)),E===s.RG&&(X===s.FLOAT&&(J=s.RG32F),X===s.HALF_FLOAT&&(J=s.RG16F),X===s.UNSIGNED_BYTE&&(J=s.RG8)),E===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(J=s.RG8UI),X===s.UNSIGNED_SHORT&&(J=s.RG16UI),X===s.UNSIGNED_INT&&(J=s.RG32UI),X===s.BYTE&&(J=s.RG8I),X===s.SHORT&&(J=s.RG16I),X===s.INT&&(J=s.RG32I)),E===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(J=s.RGB8UI),X===s.UNSIGNED_SHORT&&(J=s.RGB16UI),X===s.UNSIGNED_INT&&(J=s.RGB32UI),X===s.BYTE&&(J=s.RGB8I),X===s.SHORT&&(J=s.RGB16I),X===s.INT&&(J=s.RGB32I)),E===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),X===s.UNSIGNED_INT&&(J=s.RGBA32UI),X===s.BYTE&&(J=s.RGBA8I),X===s.SHORT&&(J=s.RGBA16I),X===s.INT&&(J=s.RGBA32I)),E===s.RGB&&X===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),E===s.RGBA){let At=nt?eo:se.getTransfer(j);X===s.FLOAT&&(J=s.RGBA32F),X===s.HALF_FLOAT&&(J=s.RGBA16F),X===s.UNSIGNED_BYTE&&(J=At===de?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function M(C,E){let X;return C?E===null||E===ai||E===ps?X=s.DEPTH24_STENCIL8:E===Cn?X=s.DEPTH32F_STENCIL8:E===Gs&&(X=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ai||E===ps?X=s.DEPTH_COMPONENT24:E===Cn?X=s.DEPTH_COMPONENT32F:E===Gs&&(X=s.DEPTH_COMPONENT16),X}function I(C,E){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==je&&C.minFilter!==ye?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function w(C){let E=C.target;E.removeEventListener("dispose",w),T(E),E.isVideoTexture&&u.delete(E)}function R(C){let E=C.target;E.removeEventListener("dispose",R),b(E)}function T(C){let E=n.get(C);if(E.__webglInit===void 0)return;let X=C.source,j=p.get(X);if(j){let nt=j[E.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&S(C),Object.keys(j).length===0&&p.delete(X)}n.remove(C)}function S(C){let E=n.get(C);s.deleteTexture(E.__webglTexture);let X=C.source,j=p.get(X);delete j[E.__cacheKey],o.memory.textures--}function b(C){let E=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(E.__webglFramebuffer[j]))for(let nt=0;nt<E.__webglFramebuffer[j].length;nt++)s.deleteFramebuffer(E.__webglFramebuffer[j][nt]);else s.deleteFramebuffer(E.__webglFramebuffer[j]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[j])}else{if(Array.isArray(E.__webglFramebuffer))for(let j=0;j<E.__webglFramebuffer.length;j++)s.deleteFramebuffer(E.__webglFramebuffer[j]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let j=0;j<E.__webglColorRenderbuffer.length;j++)E.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[j]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let X=C.textures;for(let j=0,nt=X.length;j<nt;j++){let J=n.get(X[j]);J.__webglTexture&&(s.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(X[j])}n.remove(C)}let D=0;function O(){D=0}function k(){let C=D;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),D+=1,C}function q(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function P(C,E){let X=n.get(C);if(C.isVideoTexture&&Ut(C),C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){let j=C.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(X,C,E);return}}e.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+E)}function U(C,E){let X=n.get(C);if(C.version>0&&X.__version!==C.version){W(X,C,E);return}e.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+E)}function F(C,E){let X=n.get(C);if(C.version>0&&X.__version!==C.version){W(X,C,E);return}e.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+E)}function N(C,E){let X=n.get(C);if(C.version>0&&X.__version!==C.version){et(X,C,E);return}e.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+E)}let K={[_n]:s.REPEAT,[Bi]:s.CLAMP_TO_EDGE,[Vs]:s.MIRRORED_REPEAT},Q={[je]:s.NEAREST,[Ru]:s.NEAREST_MIPMAP_NEAREST,[sr]:s.NEAREST_MIPMAP_LINEAR,[ye]:s.LINEAR,[Ao]:s.LINEAR_MIPMAP_NEAREST,[on]:s.LINEAR_MIPMAP_LINEAR},ht={[Iu]:s.NEVER,[zu]:s.ALWAYS,[Du]:s.LESS,[yh]:s.LEQUAL,[Lu]:s.EQUAL,[Fu]:s.GEQUAL,[Uu]:s.GREATER,[Nu]:s.NOTEQUAL};function bt(C,E){if(E.type===Cn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===ye||E.magFilter===Ao||E.magFilter===sr||E.magFilter===on||E.minFilter===ye||E.minFilter===Ao||E.minFilter===sr||E.minFilter===on)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,K[E.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,K[E.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,K[E.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,Q[E.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,Q[E.minFilter]),E.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,ht[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===je||E.minFilter!==sr&&E.minFilter!==on||E.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ct(C,E){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",w));let j=E.source,nt=p.get(j);nt===void 0&&(nt={},p.set(j,nt));let J=q(E);if(J!==C.__cacheKey){nt[J]===void 0&&(nt[J]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,X=!0),nt[J].usedTimes++;let At=nt[C.__cacheKey];At!==void 0&&(nt[C.__cacheKey].usedTimes--,At.usedTimes===0&&S(E)),C.__cacheKey=J,C.__webglTexture=nt[J].texture}return X}function W(C,E,X){let j=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(j=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(j=s.TEXTURE_3D);let nt=ct(C,E),J=E.source;e.bindTexture(j,C.__webglTexture,s.TEXTURE0+X);let At=n.get(J);if(J.version!==At.__version||nt===!0){e.activeTexture(s.TEXTURE0+X);let dt=se.getPrimaries(se.workingColorSpace),xt=E.colorSpace===yi?null:se.getPrimaries(E.colorSpace),ie=E.colorSpace===yi||dt===xt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let st=v(E.image,!1,i.maxTextureSize);st=ge(E,st);let yt=r.convert(E.format,E.colorSpace),Nt=r.convert(E.type),Ot=_(E.internalFormat,yt,Nt,E.colorSpace,E.isVideoTexture);bt(j,E);let _t,te=E.mipmaps,Yt=E.isVideoTexture!==!0,pe=At.__version===void 0||nt===!0,B=J.dataReady,ft=I(E,st);if(E.isDepthTexture)Ot=M(E.format===ms,E.type),pe&&(Yt?e.texStorage2D(s.TEXTURE_2D,1,Ot,st.width,st.height):e.texImage2D(s.TEXTURE_2D,0,Ot,st.width,st.height,0,yt,Nt,null));else if(E.isDataTexture)if(te.length>0){Yt&&pe&&e.texStorage2D(s.TEXTURE_2D,ft,Ot,te[0].width,te[0].height);for(let $=0,tt=te.length;$<tt;$++)_t=te[$],Yt?B&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,_t.width,_t.height,yt,Nt,_t.data):e.texImage2D(s.TEXTURE_2D,$,Ot,_t.width,_t.height,0,yt,Nt,_t.data);E.generateMipmaps=!1}else Yt?(pe&&e.texStorage2D(s.TEXTURE_2D,ft,Ot,st.width,st.height),B&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,st.width,st.height,yt,Nt,st.data)):e.texImage2D(s.TEXTURE_2D,0,Ot,st.width,st.height,0,yt,Nt,st.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Yt&&pe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ft,Ot,te[0].width,te[0].height,st.depth);for(let $=0,tt=te.length;$<tt;$++)if(_t=te[$],E.format!==Ge)if(yt!==null)if(Yt){if(B)if(E.layerUpdates.size>0){let vt=Kl(_t.width,_t.height,E.format,E.type);for(let pt of E.layerUpdates){let Vt=_t.data.subarray(pt*vt/_t.data.BYTES_PER_ELEMENT,(pt+1)*vt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,pt,_t.width,_t.height,1,yt,Vt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,_t.width,_t.height,st.depth,yt,_t.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,$,Ot,_t.width,_t.height,st.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?B&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,_t.width,_t.height,st.depth,yt,Nt,_t.data):e.texImage3D(s.TEXTURE_2D_ARRAY,$,Ot,_t.width,_t.height,st.depth,0,yt,Nt,_t.data)}else{Yt&&pe&&e.texStorage2D(s.TEXTURE_2D,ft,Ot,te[0].width,te[0].height);for(let $=0,tt=te.length;$<tt;$++)_t=te[$],E.format!==Ge?yt!==null?Yt?B&&e.compressedTexSubImage2D(s.TEXTURE_2D,$,0,0,_t.width,_t.height,yt,_t.data):e.compressedTexImage2D(s.TEXTURE_2D,$,Ot,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?B&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,_t.width,_t.height,yt,Nt,_t.data):e.texImage2D(s.TEXTURE_2D,$,Ot,_t.width,_t.height,0,yt,Nt,_t.data)}else if(E.isDataArrayTexture)if(Yt){if(pe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ft,Ot,st.width,st.height,st.depth),B)if(E.layerUpdates.size>0){let $=Kl(st.width,st.height,E.format,E.type);for(let tt of E.layerUpdates){let vt=st.data.subarray(tt*$/st.data.BYTES_PER_ELEMENT,(tt+1)*$/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,tt,st.width,st.height,1,yt,Nt,vt)}E.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,yt,Nt,st.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ot,st.width,st.height,st.depth,0,yt,Nt,st.data);else if(E.isData3DTexture)Yt?(pe&&e.texStorage3D(s.TEXTURE_3D,ft,Ot,st.width,st.height,st.depth),B&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,yt,Nt,st.data)):e.texImage3D(s.TEXTURE_3D,0,Ot,st.width,st.height,st.depth,0,yt,Nt,st.data);else if(E.isFramebufferTexture){if(pe)if(Yt)e.texStorage2D(s.TEXTURE_2D,ft,Ot,st.width,st.height);else{let $=st.width,tt=st.height;for(let vt=0;vt<ft;vt++)e.texImage2D(s.TEXTURE_2D,vt,Ot,$,tt,0,yt,Nt,null),$>>=1,tt>>=1}}else if(te.length>0){if(Yt&&pe){let $=It(te[0]);e.texStorage2D(s.TEXTURE_2D,ft,Ot,$.width,$.height)}for(let $=0,tt=te.length;$<tt;$++)_t=te[$],Yt?B&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,yt,Nt,_t):e.texImage2D(s.TEXTURE_2D,$,Ot,yt,Nt,_t);E.generateMipmaps=!1}else if(Yt){if(pe){let $=It(st);e.texStorage2D(s.TEXTURE_2D,ft,Ot,$.width,$.height)}B&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,yt,Nt,st)}else e.texImage2D(s.TEXTURE_2D,0,Ot,yt,Nt,st);m(E)&&d(j),At.__version=J.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function et(C,E,X){if(E.image.length!==6)return;let j=ct(C,E),nt=E.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+X);let J=n.get(nt);if(nt.version!==J.__version||j===!0){e.activeTexture(s.TEXTURE0+X);let At=se.getPrimaries(se.workingColorSpace),dt=E.colorSpace===yi?null:se.getPrimaries(E.colorSpace),xt=E.colorSpace===yi||At===dt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let ie=E.isCompressedTexture||E.image[0].isCompressedTexture,st=E.image[0]&&E.image[0].isDataTexture,yt=[];for(let tt=0;tt<6;tt++)!ie&&!st?yt[tt]=v(E.image[tt],!0,i.maxCubemapSize):yt[tt]=st?E.image[tt].image:E.image[tt],yt[tt]=ge(E,yt[tt]);let Nt=yt[0],Ot=r.convert(E.format,E.colorSpace),_t=r.convert(E.type),te=_(E.internalFormat,Ot,_t,E.colorSpace),Yt=E.isVideoTexture!==!0,pe=J.__version===void 0||j===!0,B=nt.dataReady,ft=I(E,Nt);bt(s.TEXTURE_CUBE_MAP,E);let $;if(ie){Yt&&pe&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ft,te,Nt.width,Nt.height);for(let tt=0;tt<6;tt++){$=yt[tt].mipmaps;for(let vt=0;vt<$.length;vt++){let pt=$[vt];E.format!==Ge?Ot!==null?Yt?B&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt,0,0,pt.width,pt.height,Ot,pt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt,te,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?B&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt,0,0,pt.width,pt.height,Ot,_t,pt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt,te,pt.width,pt.height,0,Ot,_t,pt.data)}}}else{if($=E.mipmaps,Yt&&pe){$.length>0&&ft++;let tt=It(yt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ft,te,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(st){Yt?B&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,yt[tt].width,yt[tt].height,Ot,_t,yt[tt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,te,yt[tt].width,yt[tt].height,0,Ot,_t,yt[tt].data);for(let vt=0;vt<$.length;vt++){let Vt=$[vt].image[tt].image;Yt?B&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt+1,0,0,Vt.width,Vt.height,Ot,_t,Vt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt+1,te,Vt.width,Vt.height,0,Ot,_t,Vt.data)}}else{Yt?B&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Ot,_t,yt[tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,te,Ot,_t,yt[tt]);for(let vt=0;vt<$.length;vt++){let pt=$[vt];Yt?B&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt+1,0,0,Ot,_t,pt.image[tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt+1,te,Ot,_t,pt.image[tt])}}}m(E)&&d(s.TEXTURE_CUBE_MAP),J.__version=nt.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function rt(C,E,X,j,nt,J){let At=r.convert(X.format,X.colorSpace),dt=r.convert(X.type),xt=_(X.internalFormat,At,dt,X.colorSpace),ie=n.get(E),st=n.get(X);if(st.__renderTarget=E,!ie.__hasExternalTextures){let yt=Math.max(1,E.width>>J),Nt=Math.max(1,E.height>>J);nt===s.TEXTURE_3D||nt===s.TEXTURE_2D_ARRAY?e.texImage3D(nt,J,xt,yt,Nt,E.depth,0,At,dt,null):e.texImage2D(nt,J,xt,yt,Nt,0,At,dt,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),jt(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,j,nt,st.__webglTexture,0,Qt(E)):(nt===s.TEXTURE_2D||nt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,j,nt,st.__webglTexture,J),e.bindFramebuffer(s.FRAMEBUFFER,null)}function it(C,E,X){if(s.bindRenderbuffer(s.RENDERBUFFER,C),E.depthBuffer){let j=E.depthTexture,nt=j&&j.isDepthTexture?j.type:null,J=M(E.stencilBuffer,nt),At=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=Qt(E);jt(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,dt,J,E.width,E.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,dt,J,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,J,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,At,s.RENDERBUFFER,C)}else{let j=E.textures;for(let nt=0;nt<j.length;nt++){let J=j[nt],At=r.convert(J.format,J.colorSpace),dt=r.convert(J.type),xt=_(J.internalFormat,At,dt,J.colorSpace),ie=Qt(E);X&&jt(E)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ie,xt,E.width,E.height):jt(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ie,xt,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,xt,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Mt(C,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(E.depthTexture);j.__renderTarget=E,(!j.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),P(E.depthTexture,0);let nt=j.__webglTexture,J=Qt(E);if(E.depthTexture.format===cs)jt(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,nt,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,nt,0);else if(E.depthTexture.format===ms)jt(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,nt,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Lt(C){let E=n.get(C),X=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let j=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),j){let nt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,j.removeEventListener("dispose",nt)};j.addEventListener("dispose",nt),E.__depthDisposeCallback=nt}E.__boundDepthTexture=j}if(C.depthTexture&&!E.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");Mt(E.__webglFramebuffer,C)}else if(X){E.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[j]),E.__webglDepthbuffer[j]===void 0)E.__webglDepthbuffer[j]=s.createRenderbuffer(),it(E.__webglDepthbuffer[j],C,!1);else{let nt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=E.__webglDepthbuffer[j];s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,J)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),it(E.__webglDepthbuffer,C,!1);else{let j=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,nt=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,nt),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,nt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Xt(C,E,X){let j=n.get(C);E!==void 0&&rt(j.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&Lt(C)}function be(C){let E=C.texture,X=n.get(C),j=n.get(E);C.addEventListener("dispose",R);let nt=C.textures,J=C.isWebGLCubeRenderTarget===!0,At=nt.length>1;if(At||(j.__webglTexture===void 0&&(j.__webglTexture=s.createTexture()),j.__version=E.version,o.memory.textures++),J){X.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(E.mipmaps&&E.mipmaps.length>0){X.__webglFramebuffer[dt]=[];for(let xt=0;xt<E.mipmaps.length;xt++)X.__webglFramebuffer[dt][xt]=s.createFramebuffer()}else X.__webglFramebuffer[dt]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){X.__webglFramebuffer=[];for(let dt=0;dt<E.mipmaps.length;dt++)X.__webglFramebuffer[dt]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(At)for(let dt=0,xt=nt.length;dt<xt;dt++){let ie=n.get(nt[dt]);ie.__webglTexture===void 0&&(ie.__webglTexture=s.createTexture(),o.memory.textures++)}if(C.samples>0&&jt(C)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let dt=0;dt<nt.length;dt++){let xt=nt[dt];X.__webglColorRenderbuffer[dt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[dt]);let ie=r.convert(xt.format,xt.colorSpace),st=r.convert(xt.type),yt=_(xt.internalFormat,ie,st,xt.colorSpace,C.isXRRenderTarget===!0),Nt=Qt(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,Nt,yt,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,X.__webglColorRenderbuffer[dt])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),it(X.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(J){e.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture),bt(s.TEXTURE_CUBE_MAP,E);for(let dt=0;dt<6;dt++)if(E.mipmaps&&E.mipmaps.length>0)for(let xt=0;xt<E.mipmaps.length;xt++)rt(X.__webglFramebuffer[dt][xt],C,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,xt);else rt(X.__webglFramebuffer[dt],C,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);m(E)&&d(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let dt=0,xt=nt.length;dt<xt;dt++){let ie=nt[dt],st=n.get(ie);e.bindTexture(s.TEXTURE_2D,st.__webglTexture),bt(s.TEXTURE_2D,ie),rt(X.__webglFramebuffer,C,ie,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,0),m(ie)&&d(s.TEXTURE_2D)}e.unbindTexture()}else{let dt=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(dt=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(dt,j.__webglTexture),bt(dt,E),E.mipmaps&&E.mipmaps.length>0)for(let xt=0;xt<E.mipmaps.length;xt++)rt(X.__webglFramebuffer[xt],C,E,s.COLOR_ATTACHMENT0,dt,xt);else rt(X.__webglFramebuffer,C,E,s.COLOR_ATTACHMENT0,dt,0);m(E)&&d(dt),e.unbindTexture()}C.depthBuffer&&Lt(C)}function ne(C){let E=C.textures;for(let X=0,j=E.length;X<j;X++){let nt=E[X];if(m(nt)){let J=y(C),At=n.get(nt).__webglTexture;e.bindTexture(J,At),d(J),e.unbindTexture()}}}let Ee=[],G=[];function gn(C){if(C.samples>0){if(jt(C)===!1){let E=C.textures,X=C.width,j=C.height,nt=s.COLOR_BUFFER_BIT,J=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,At=n.get(C),dt=E.length>1;if(dt)for(let xt=0;xt<E.length;xt++)e.bindFramebuffer(s.FRAMEBUFFER,At.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,At.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let xt=0;xt<E.length;xt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(nt|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(nt|=s.STENCIL_BUFFER_BIT)),dt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,At.__webglColorRenderbuffer[xt]);let ie=n.get(E[xt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ie,0)}s.blitFramebuffer(0,0,X,j,0,0,X,j,nt,s.NEAREST),c===!0&&(Ee.length=0,G.length=0,Ee.push(s.COLOR_ATTACHMENT0+xt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ee.push(J),G.push(J),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,G)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ee))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),dt)for(let xt=0;xt<E.length;xt++){e.bindFramebuffer(s.FRAMEBUFFER,At.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,At.__webglColorRenderbuffer[xt]);let ie=n.get(E[xt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,At.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,ie,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let E=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function Qt(C){return Math.min(i.maxSamples,C.samples)}function jt(C){let E=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ut(C){let E=o.render.frame;u.get(C)!==E&&(u.set(C,E),C.update())}function ge(C,E){let X=C.colorSpace,j=C.format,nt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==wi&&X!==yi&&(se.getTransfer(X)===de?(j!==Ge||nt!==Mn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),E}function It(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=O,this.setTexture2D=P,this.setTexture2DArray=U,this.setTexture3D=F,this.setTextureCube=N,this.rebindTextures=Xt,this.setupRenderTarget=be,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=gn,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=jt}function L0(s,t){function e(n,i=yi){let r,o=se.getTransfer(i);if(n===Mn)return s.UNSIGNED_BYTE;if(n===_c)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Mc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===fh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===hh)return s.BYTE;if(n===uh)return s.SHORT;if(n===Gs)return s.UNSIGNED_SHORT;if(n===yc)return s.INT;if(n===ai)return s.UNSIGNED_INT;if(n===Cn)return s.FLOAT;if(n===pn)return s.HALF_FLOAT;if(n===dh)return s.ALPHA;if(n===ph)return s.RGB;if(n===Ge)return s.RGBA;if(n===mh)return s.LUMINANCE;if(n===gh)return s.LUMINANCE_ALPHA;if(n===cs)return s.DEPTH_COMPONENT;if(n===ms)return s.DEPTH_STENCIL;if(n===Ys)return s.RED;if(n===bc)return s.RED_INTEGER;if(n===Ms)return s.RG;if(n===Sc)return s.RG_INTEGER;if(n===wc)return s.RGBA_INTEGER;if(n===Rr||n===Cr||n===Pr||n===Ir)if(o===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Rr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Rr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ga||n===va||n===xa||n===ya)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ga)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===va)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ya)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_a||n===Ma||n===ba)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_a||n===Ma)return o===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ba)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Sa||n===wa||n===Ea||n===Ta||n===Aa||n===Ra||n===Ca||n===Pa||n===Ia||n===Da||n===La||n===Ua||n===Na||n===Fa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sa)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wa)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ea)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ta)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Aa)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ra)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ca)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pa)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ia)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Da)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===La)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ua)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Na)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fa)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Dr||n===za||n===Ba)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Dr)return o===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===za)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ba)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vh||n===Oa||n===ka||n===Ha)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Oa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ka)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ha)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ps?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var ec=class extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},We=class extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}},U0={type:"move"},ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new We,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new We,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new We,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),d=this._getHandJoint(l,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],p=u.position.distanceTo(f.position),h=.02,g=.005;l.inputState.pinching&&p>h+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=h-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(U0)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new We;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},N0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,F0=`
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

}`,nc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new Be,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ue({vertexShader:N0,fragmentShader:F0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new Gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ic=class extends Mi{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,p=null,h=null,g=null,v=new nc,m=e.getContextAttributes(),d=null,y=null,_=[],M=[],I=new Ft,w=null,R=new Qe;R.viewport=new he;let T=new Qe;T.viewport=new he;let S=[R,T],b=new ec,D=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let et=_[W];return et===void 0&&(et=new ks,_[W]=et),et.getTargetRaySpace()},this.getControllerGrip=function(W){let et=_[W];return et===void 0&&(et=new ks,_[W]=et),et.getGripSpace()},this.getHand=function(W){let et=_[W];return et===void 0&&(et=new ks,_[W]=et),et.getHandSpace()};function k(W){let et=M.indexOf(W.inputSource);if(et===-1)return;let rt=_[et];rt!==void 0&&(rt.update(W.inputSource,W.frame,l||o),rt.dispatchEvent({type:W.type,data:W.inputSource}))}function q(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",q),i.removeEventListener("inputsourceschange",P);for(let W=0;W<_.length;W++){let et=M[W];et!==null&&(M[W]=null,_[W].disconnect(et))}D=null,O=null,v.reset(),t.setRenderTarget(d),h=null,p=null,f=null,i=null,y=null,ct.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return p!==null?p:h},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(d=t.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",q),i.addEventListener("inputsourceschange",P),m.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(I),i.renderState.layers===void 0){let et={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(i,e,et),i.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new tn(h.framebufferWidth,h.framebufferHeight,{format:Ge,type:Mn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let et=null,rt=null,it=null;m.depth&&(it=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=m.stencil?ms:cs,rt=m.stencil?ps:ai);let Mt={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};f=new XRWebGLBinding(i,e),p=f.createProjectionLayer(Mt),i.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),y=new tn(p.textureWidth,p.textureHeight,{format:Ge,type:Mn,depthTexture:new xs(p.textureWidth,p.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),ct.setContext(i),ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function P(W){for(let et=0;et<W.removed.length;et++){let rt=W.removed[et],it=M.indexOf(rt);it>=0&&(M[it]=null,_[it].disconnect(rt))}for(let et=0;et<W.added.length;et++){let rt=W.added[et],it=M.indexOf(rt);if(it===-1){for(let Lt=0;Lt<_.length;Lt++)if(Lt>=M.length){M.push(rt),it=Lt;break}else if(M[Lt]===null){M[Lt]=rt,it=Lt;break}if(it===-1)break}let Mt=_[it];Mt&&Mt.connect(rt)}}let U=new z,F=new z;function N(W,et,rt){U.setFromMatrixPosition(et.matrixWorld),F.setFromMatrixPosition(rt.matrixWorld);let it=U.distanceTo(F),Mt=et.projectionMatrix.elements,Lt=rt.projectionMatrix.elements,Xt=Mt[14]/(Mt[10]-1),be=Mt[14]/(Mt[10]+1),ne=(Mt[9]+1)/Mt[5],Ee=(Mt[9]-1)/Mt[5],G=(Mt[8]-1)/Mt[0],gn=(Lt[8]+1)/Lt[0],Qt=Xt*G,jt=Xt*gn,Ut=it/(-G+gn),ge=Ut*-G;if(et.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(ge),W.translateZ(Ut),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Mt[10]===-1)W.projectionMatrix.copy(et.projectionMatrix),W.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{let It=Xt+Ut,C=be+Ut,E=Qt-ge,X=jt+(it-ge),j=ne*be/C*It,nt=Ee*be/C*It;W.projectionMatrix.makePerspective(E,X,j,nt,It,C),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function K(W,et){et===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(et.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;let et=W.near,rt=W.far;v.texture!==null&&(v.depthNear>0&&(et=v.depthNear),v.depthFar>0&&(rt=v.depthFar)),b.near=T.near=R.near=et,b.far=T.far=R.far=rt,(D!==b.near||O!==b.far)&&(i.updateRenderState({depthNear:b.near,depthFar:b.far}),D=b.near,O=b.far),R.layers.mask=W.layers.mask|2,T.layers.mask=W.layers.mask|4,b.layers.mask=R.layers.mask|T.layers.mask;let it=W.parent,Mt=b.cameras;K(b,it);for(let Lt=0;Lt<Mt.length;Lt++)K(Mt[Lt],it);Mt.length===2?N(b,R,T):b.projectionMatrix.copy(R.projectionMatrix),Q(W,b,it)};function Q(W,et,rt){rt===null?W.matrix.copy(et.matrixWorld):(W.matrix.copy(rt.matrixWorld),W.matrix.invert(),W.matrix.multiply(et.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(et.projectionMatrix),W.projectionMatrixInverse.copy(et.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Ga*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(p===null&&h===null))return c},this.setFoveation=function(W){c=W,p!==null&&(p.fixedFoveation=W),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=W)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let ht=null;function bt(W,et){if(u=et.getViewerPose(l||o),g=et,u!==null){let rt=u.views;h!==null&&(t.setRenderTargetFramebuffer(y,h.framebuffer),t.setRenderTarget(y));let it=!1;rt.length!==b.cameras.length&&(b.cameras.length=0,it=!0);for(let Lt=0;Lt<rt.length;Lt++){let Xt=rt[Lt],be=null;if(h!==null)be=h.getViewport(Xt);else{let Ee=f.getViewSubImage(p,Xt);be=Ee.viewport,Lt===0&&(t.setRenderTargetTextures(y,Ee.colorTexture,p.ignoreDepthValues?void 0:Ee.depthStencilTexture),t.setRenderTarget(y))}let ne=S[Lt];ne===void 0&&(ne=new Qe,ne.layers.enable(Lt),ne.viewport=new he,S[Lt]=ne),ne.matrix.fromArray(Xt.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Xt.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(be.x,be.y,be.width,be.height),Lt===0&&(b.matrix.copy(ne.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),it===!0&&b.cameras.push(ne)}let Mt=i.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")){let Lt=f.getDepthInformation(rt[0]);Lt&&Lt.isValid&&Lt.texture&&v.init(t,Lt,i.renderState)}}for(let rt=0;rt<_.length;rt++){let it=M[rt],Mt=_[rt];it!==null&&Mt!==void 0&&Mt.update(it,et,l||o)}ht&&ht(W,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}let ct=new wh;ct.setAnimationLoop(bt),this.setAnimationLoop=function(W){ht=W},this.dispose=function(){}}},Ui=new Oe,z0=new zt;function B0(s,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Sh(s)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function i(m,d,y,_,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d)):d.isMeshStandardMaterial?(r(m,d),p(m,d),d.isMeshPhysicalMaterial&&h(m,d,M)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,y,_):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===qe&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===qe&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let y=t.get(d),_=y.envMap,M=y.envMapRotation;_&&(m.envMap.value=_,Ui.copy(M),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),m.envMapRotation.value.setFromMatrix4(z0.makeRotationFromEuler(Ui)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,y,_){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*y,m.scale.value=_*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function h(m,d,y){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===qe&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){let y=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function O0(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,_){let M=_.program;n.uniformBlockBinding(y,M)}function l(y,_){let M=i[y.id];M===void 0&&(g(y),M=u(y),i[y.id]=M,y.addEventListener("dispose",m));let I=_.program;n.updateUBOMapping(y,I);let w=t.render.frame;r[y.id]!==w&&(p(y),r[y.id]=w)}function u(y){let _=f();y.__bindingPointIndex=_;let M=s.createBuffer(),I=y.__size,w=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,I,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,M),M}function f(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(y){let _=i[y.id],M=y.uniforms,I=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let w=0,R=M.length;w<R;w++){let T=Array.isArray(M[w])?M[w]:[M[w]];for(let S=0,b=T.length;S<b;S++){let D=T[S];if(h(D,w,S,I)===!0){let O=D.__offset,k=Array.isArray(D.value)?D.value:[D.value],q=0;for(let P=0;P<k.length;P++){let U=k[P],F=v(U);typeof U=="number"||typeof U=="boolean"?(D.__data[0]=U,s.bufferSubData(s.UNIFORM_BUFFER,O+q,D.__data)):U.isMatrix3?(D.__data[0]=U.elements[0],D.__data[1]=U.elements[1],D.__data[2]=U.elements[2],D.__data[3]=0,D.__data[4]=U.elements[3],D.__data[5]=U.elements[4],D.__data[6]=U.elements[5],D.__data[7]=0,D.__data[8]=U.elements[6],D.__data[9]=U.elements[7],D.__data[10]=U.elements[8],D.__data[11]=0):(U.toArray(D.__data,q),q+=F.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,O,D.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,_,M,I){let w=y.value,R=_+"_"+M;if(I[R]===void 0)return typeof w=="number"||typeof w=="boolean"?I[R]=w:I[R]=w.clone(),!0;{let T=I[R];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return I[R]=w,!0}else if(T.equals(w)===!1)return T.copy(w),!0}return!1}function g(y){let _=y.uniforms,M=0,I=16;for(let R=0,T=_.length;R<T;R++){let S=Array.isArray(_[R])?_[R]:[_[R]];for(let b=0,D=S.length;b<D;b++){let O=S[b],k=Array.isArray(O.value)?O.value:[O.value];for(let q=0,P=k.length;q<P;q++){let U=k[q],F=v(U),N=M%I,K=N%F.boundary,Q=N+K;M+=K,Q!==0&&I-Q<F.storage&&(M+=I-Q),O.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=M,M+=F.storage}}}let w=M%I;return w>0&&(M+=I-w),y.__size=M,y.__cache={},this}function v(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){let _=y.target;_.removeEventListener("dispose",m);let M=o.indexOf(_.__bindingPointIndex);o.splice(M,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function d(){for(let y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:c,update:l,dispose:d}}var qr=class{constructor(t={}){let{canvas:e=Ou(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,d=null,y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=rn,this.toneMapping=Hn,this.toneMappingExposure=1;let M=this,I=!1,w=0,R=0,T=null,S=-1,b=null,D=new he,O=new he,k=null,q=new $t(0),P=0,U=e.width,F=e.height,N=1,K=null,Q=null,ht=new he(0,0,U,F),bt=new he(0,0,U,F),ct=!1,W=new ki,et=!1,rt=!1,it=new zt,Mt=new zt,Lt=new z,Xt=new he,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function Ee(){return T===null?N:1}let G=n;function gn(A,H){return e.getContext(A,H)}try{let A={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),G===null){let H="webgl2";if(G=gn(H,A),G===null)throw gn(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Qt,jt,Ut,ge,It,C,E,X,j,nt,J,At,dt,xt,ie,st,yt,Nt,Ot,_t,te,Yt,pe,B;function ft(){Qt=new em(G),Qt.init(),Yt=new L0(G,Qt),jt=new Kp(G,Qt,t,Yt),Ut=new P0(G,Qt),jt.reverseDepthBuffer&&p&&Ut.buffers.depth.setReversed(!0),ge=new sm(G),It=new v0,C=new D0(G,Qt,Ut,It,jt,Yt,ge),E=new Jp(M),X=new tm(M),j=new uf(G),pe=new Yp(G,j),nt=new nm(G,j,ge,pe),J=new om(G,nt,j,ge),Ot=new rm(G,jt,C),st=new $p(It),At=new g0(M,E,X,Qt,jt,pe,st),dt=new B0(M,It),xt=new y0,ie=new E0(Qt),Nt=new Xp(M,E,X,Ut,J,h,c),yt=new R0(M,J,jt),B=new O0(G,ge,jt,Ut),_t=new Zp(G,Qt,ge),te=new im(G,Qt,ge),ge.programs=At.programs,M.capabilities=jt,M.extensions=Qt,M.properties=It,M.renderLists=xt,M.shadowMap=yt,M.state=Ut,M.info=ge}ft();let $=new ic(M,G);this.xr=$,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let A=Qt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Qt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(A){A!==void 0&&(N=A,this.setSize(U,F,!1))},this.getSize=function(A){return A.set(U,F)},this.setSize=function(A,H,Y=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=A,F=H,e.width=Math.floor(A*N),e.height=Math.floor(H*N),Y===!0&&(e.style.width=A+"px",e.style.height=H+"px"),this.setViewport(0,0,A,H)},this.getDrawingBufferSize=function(A){return A.set(U*N,F*N).floor()},this.setDrawingBufferSize=function(A,H,Y){U=A,F=H,N=Y,e.width=Math.floor(A*Y),e.height=Math.floor(H*Y),this.setViewport(0,0,A,H)},this.getCurrentViewport=function(A){return A.copy(D)},this.getViewport=function(A){return A.copy(ht)},this.setViewport=function(A,H,Y,Z){A.isVector4?ht.set(A.x,A.y,A.z,A.w):ht.set(A,H,Y,Z),Ut.viewport(D.copy(ht).multiplyScalar(N).round())},this.getScissor=function(A){return A.copy(bt)},this.setScissor=function(A,H,Y,Z){A.isVector4?bt.set(A.x,A.y,A.z,A.w):bt.set(A,H,Y,Z),Ut.scissor(O.copy(bt).multiplyScalar(N).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(A){Ut.setScissorTest(ct=A)},this.setOpaqueSort=function(A){K=A},this.setTransparentSort=function(A){Q=A},this.getClearColor=function(A){return A.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor.apply(Nt,arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha.apply(Nt,arguments)},this.clear=function(A=!0,H=!0,Y=!0){let Z=0;if(A){let V=!1;if(T!==null){let ot=T.texture.format;V=ot===wc||ot===Sc||ot===bc}if(V){let ot=T.texture.type,mt=ot===Mn||ot===ai||ot===Gs||ot===ps||ot===_c||ot===Mc,St=Nt.getClearColor(),wt=Nt.getClearAlpha(),Ht=St.r,Gt=St.g,Et=St.b;mt?(g[0]=Ht,g[1]=Gt,g[2]=Et,g[3]=wt,G.clearBufferuiv(G.COLOR,0,g)):(v[0]=Ht,v[1]=Gt,v[2]=Et,v[3]=wt,G.clearBufferiv(G.COLOR,0,v))}else Z|=G.COLOR_BUFFER_BIT}H&&(Z|=G.DEPTH_BUFFER_BIT),Y&&(Z|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),xt.dispose(),ie.dispose(),It.dispose(),E.dispose(),X.dispose(),J.dispose(),pe.dispose(),B.dispose(),At.dispose(),$.dispose(),$.removeEventListener("sessionstart",Vc),$.removeEventListener("sessionend",Gc),Ri.stop()};function tt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let A=ge.autoReset,H=yt.enabled,Y=yt.autoUpdate,Z=yt.needsUpdate,V=yt.type;ft(),ge.autoReset=A,yt.enabled=H,yt.autoUpdate=Y,yt.needsUpdate=Z,yt.type=V}function pt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Vt(A){let H=A.target;H.removeEventListener("dispose",Vt),we(H)}function we(A){ke(A),It.remove(A)}function ke(A){let H=It.get(A).programs;H!==void 0&&(H.forEach(function(Y){At.releaseProgram(Y)}),A.isShaderMaterial&&At.releaseShaderCache(A))}this.renderBufferDirect=function(A,H,Y,Z,V,ot){H===null&&(H=be);let mt=V.isMesh&&V.matrixWorld.determinant()<0,St=Qh(A,H,Y,Z,V);Ut.setMaterial(Z,mt);let wt=Y.index,Ht=1;if(Z.wireframe===!0){if(wt=nt.getWireframeAttribute(Y),wt===void 0)return;Ht=2}let Gt=Y.drawRange,Et=Y.attributes.position,re=Gt.start*Ht,me=(Gt.start+Gt.count)*Ht;ot!==null&&(re=Math.max(re,ot.start*Ht),me=Math.min(me,(ot.start+ot.count)*Ht)),wt!==null?(re=Math.max(re,0),me=Math.min(me,wt.count)):Et!=null&&(re=Math.max(re,0),me=Math.min(me,Et.count));let ve=me-re;if(ve<0||ve===1/0)return;pe.setup(V,Z,St,Y,wt);let nn,ce=_t;if(wt!==null&&(nn=j.get(wt),ce=te,ce.setIndex(nn)),V.isMesh)Z.wireframe===!0?(Ut.setLineWidth(Z.wireframeLinewidth*Ee()),ce.setMode(G.LINES)):ce.setMode(G.TRIANGLES);else if(V.isLine){let Rt=Z.linewidth;Rt===void 0&&(Rt=1),Ut.setLineWidth(Rt*Ee()),V.isLineSegments?ce.setMode(G.LINES):V.isLineLoop?ce.setMode(G.LINE_LOOP):ce.setMode(G.LINE_STRIP)}else V.isPoints?ce.setMode(G.POINTS):V.isSprite&&ce.setMode(G.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)ce.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Qt.get("WEBGL_multi_draw"))ce.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Rt=V._multiDrawStarts,Kn=V._multiDrawCounts,le=V._multiDrawCount,En=wt?j.get(wt).bytesPerElement:1,Wi=It.get(Z).currentProgram.getUniforms();for(let un=0;un<le;un++)Wi.setValue(G,"_gl_DrawID",un),ce.render(Rt[un]/En,Kn[un])}else if(V.isInstancedMesh)ce.renderInstances(re,ve,V.count);else if(Y.isInstancedBufferGeometry){let Rt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Kn=Math.min(Y.instanceCount,Rt);ce.renderInstances(re,ve,Kn)}else ce.render(re,ve)};function fe(A,H,Y){A.transparent===!0&&A.side===Me&&A.forceSinglePass===!1?(A.side=qe,A.needsUpdate=!0,ir(A,H,Y),A.side=_i,A.needsUpdate=!0,ir(A,H,Y),A.side=Me):ir(A,H,Y)}this.compile=function(A,H,Y=null){Y===null&&(Y=A),d=ie.get(Y),d.init(H),_.push(d),Y.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(d.pushLight(V),V.castShadow&&d.pushShadow(V))}),A!==Y&&A.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(d.pushLight(V),V.castShadow&&d.pushShadow(V))}),d.setupLights();let Z=new Set;return A.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ot=V.material;if(ot)if(Array.isArray(ot))for(let mt=0;mt<ot.length;mt++){let St=ot[mt];fe(St,Y,V),Z.add(St)}else fe(ot,Y,V),Z.add(ot)}),_.pop(),d=null,Z},this.compileAsync=function(A,H,Y=null){let Z=this.compile(A,H,Y);return new Promise(V=>{function ot(){if(Z.forEach(function(mt){It.get(mt).currentProgram.isReady()&&Z.delete(mt)}),Z.size===0){V(A);return}setTimeout(ot,10)}Qt.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let wn=null;function Zn(A){wn&&wn(A)}function Vc(){Ri.stop()}function Gc(){Ri.start()}let Ri=new wh;Ri.setAnimationLoop(Zn),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(A){wn=A,$.setAnimationLoop(A),A===null?Ri.stop():Ri.start()},$.addEventListener("sessionstart",Vc),$.addEventListener("sessionend",Gc),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(H),H=$.getCamera()),A.isScene===!0&&A.onBeforeRender(M,A,H,T),d=ie.get(A,_.length),d.init(H),_.push(d),Mt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),W.setFromProjectionMatrix(Mt),rt=this.localClippingEnabled,et=st.init(this.clippingPlanes,rt),m=xt.get(A,y.length),m.init(),y.push(m),$.enabled===!0&&$.isPresenting===!0){let ot=M.xr.getDepthSensingMesh();ot!==null&&To(ot,H,-1/0,M.sortObjects)}To(A,H,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(K,Q),ne=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,ne&&Nt.addToRenderList(m,A),this.info.render.frame++,et===!0&&st.beginShadows();let Y=d.state.shadowsArray;yt.render(Y,A,H),et===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=m.opaque,V=m.transmissive;if(d.setupLights(),H.isArrayCamera){let ot=H.cameras;if(V.length>0)for(let mt=0,St=ot.length;mt<St;mt++){let wt=ot[mt];qc(Z,V,A,wt)}ne&&Nt.render(A);for(let mt=0,St=ot.length;mt<St;mt++){let wt=ot[mt];Wc(m,A,wt,wt.viewport)}}else V.length>0&&qc(Z,V,A,H),ne&&Nt.render(A),Wc(m,A,H);T!==null&&(C.updateMultisampleRenderTarget(T),C.updateRenderTargetMipmap(T)),A.isScene===!0&&A.onAfterRender(M,A,H),pe.resetDefaultState(),S=-1,b=null,_.pop(),_.length>0?(d=_[_.length-1],et===!0&&st.setGlobalState(M.clippingPlanes,d.state.camera)):d=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function To(A,H,Y,Z){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)Y=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(H);else if(A.isLight)d.pushLight(A),A.castShadow&&d.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||W.intersectsSprite(A)){Z&&Xt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Mt);let mt=J.update(A),St=A.material;St.visible&&m.push(A,mt,St,Y,Xt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||W.intersectsObject(A))){let mt=J.update(A),St=A.material;if(Z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Xt.copy(A.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Xt.copy(mt.boundingSphere.center)),Xt.applyMatrix4(A.matrixWorld).applyMatrix4(Mt)),Array.isArray(St)){let wt=mt.groups;for(let Ht=0,Gt=wt.length;Ht<Gt;Ht++){let Et=wt[Ht],re=St[Et.materialIndex];re&&re.visible&&m.push(A,mt,re,Y,Xt.z,Et)}}else St.visible&&m.push(A,mt,St,Y,Xt.z,null)}}let ot=A.children;for(let mt=0,St=ot.length;mt<St;mt++)To(ot[mt],H,Y,Z)}function Wc(A,H,Y,Z){let V=A.opaque,ot=A.transmissive,mt=A.transparent;d.setupLightsView(Y),et===!0&&st.setGlobalState(M.clippingPlanes,Y),Z&&Ut.viewport(D.copy(Z)),V.length>0&&nr(V,H,Y),ot.length>0&&nr(ot,H,Y),mt.length>0&&nr(mt,H,Y),Ut.buffers.depth.setTest(!0),Ut.buffers.depth.setMask(!0),Ut.buffers.color.setMask(!0),Ut.setPolygonOffset(!1)}function qc(A,H,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Z.id]===void 0&&(d.state.transmissionRenderTarget[Z.id]=new tn(1,1,{generateMipmaps:!0,type:Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float")?pn:Mn,minFilter:on,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));let ot=d.state.transmissionRenderTarget[Z.id],mt=Z.viewport||D;ot.setSize(mt.z,mt.w);let St=M.getRenderTarget();M.setRenderTarget(ot),M.getClearColor(q),P=M.getClearAlpha(),P<1&&M.setClearColor(16777215,.5),M.clear(),ne&&Nt.render(Y);let wt=M.toneMapping;M.toneMapping=Hn;let Ht=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),d.setupLightsView(Z),et===!0&&st.setGlobalState(M.clippingPlanes,Z),nr(A,Y,Z),C.updateMultisampleRenderTarget(ot),C.updateRenderTargetMipmap(ot),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let Et=0,re=H.length;Et<re;Et++){let me=H[Et],ve=me.object,nn=me.geometry,ce=me.material,Rt=me.group;if(ce.side===Me&&ve.layers.test(Z.layers)){let Kn=ce.side;ce.side=qe,ce.needsUpdate=!0,Xc(ve,Y,Z,nn,ce,Rt),ce.side=Kn,ce.needsUpdate=!0,Gt=!0}}Gt===!0&&(C.updateMultisampleRenderTarget(ot),C.updateRenderTargetMipmap(ot))}M.setRenderTarget(St),M.setClearColor(q,P),Ht!==void 0&&(Z.viewport=Ht),M.toneMapping=wt}function nr(A,H,Y){let Z=H.isScene===!0?H.overrideMaterial:null;for(let V=0,ot=A.length;V<ot;V++){let mt=A[V],St=mt.object,wt=mt.geometry,Ht=Z===null?mt.material:Z,Gt=mt.group;St.layers.test(Y.layers)&&Xc(St,H,Y,wt,Ht,Gt)}}function Xc(A,H,Y,Z,V,ot){A.onBeforeRender(M,H,Y,Z,V,ot),A.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),V.onBeforeRender(M,H,Y,Z,A,ot),V.transparent===!0&&V.side===Me&&V.forceSinglePass===!1?(V.side=qe,V.needsUpdate=!0,M.renderBufferDirect(Y,H,Z,V,A,ot),V.side=_i,V.needsUpdate=!0,M.renderBufferDirect(Y,H,Z,V,A,ot),V.side=Me):M.renderBufferDirect(Y,H,Z,V,A,ot),A.onAfterRender(M,H,Y,Z,V,ot)}function ir(A,H,Y){H.isScene!==!0&&(H=be);let Z=It.get(A),V=d.state.lights,ot=d.state.shadowsArray,mt=V.state.version,St=At.getParameters(A,V.state,ot,H,Y),wt=At.getProgramCacheKey(St),Ht=Z.programs;Z.environment=A.isMeshStandardMaterial?H.environment:null,Z.fog=H.fog,Z.envMap=(A.isMeshStandardMaterial?X:E).get(A.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,Ht===void 0&&(A.addEventListener("dispose",Vt),Ht=new Map,Z.programs=Ht);let Gt=Ht.get(wt);if(Gt!==void 0){if(Z.currentProgram===Gt&&Z.lightsStateVersion===mt)return Zc(A,St),Gt}else St.uniforms=At.getUniforms(A),A.onBeforeCompile(St,M),Gt=At.acquireProgram(St,wt),Ht.set(wt,Gt),Z.uniforms=St.uniforms;let Et=Z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Et.clippingPlanes=st.uniform),Zc(A,St),Z.needsLights=tu(A),Z.lightsStateVersion=mt,Z.needsLights&&(Et.ambientLightColor.value=V.state.ambient,Et.lightProbe.value=V.state.probe,Et.directionalLights.value=V.state.directional,Et.directionalLightShadows.value=V.state.directionalShadow,Et.spotLights.value=V.state.spot,Et.spotLightShadows.value=V.state.spotShadow,Et.rectAreaLights.value=V.state.rectArea,Et.ltc_1.value=V.state.rectAreaLTC1,Et.ltc_2.value=V.state.rectAreaLTC2,Et.pointLights.value=V.state.point,Et.pointLightShadows.value=V.state.pointShadow,Et.hemisphereLights.value=V.state.hemi,Et.directionalShadowMap.value=V.state.directionalShadowMap,Et.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Et.spotShadowMap.value=V.state.spotShadowMap,Et.spotLightMatrix.value=V.state.spotLightMatrix,Et.spotLightMap.value=V.state.spotLightMap,Et.pointShadowMap.value=V.state.pointShadowMap,Et.pointShadowMatrix.value=V.state.pointShadowMatrix),Z.currentProgram=Gt,Z.uniformsList=null,Gt}function Yc(A){if(A.uniformsList===null){let H=A.currentProgram.getUniforms();A.uniformsList=hs.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function Zc(A,H){let Y=It.get(A);Y.outputColorSpace=H.outputColorSpace,Y.batching=H.batching,Y.batchingColor=H.batchingColor,Y.instancing=H.instancing,Y.instancingColor=H.instancingColor,Y.instancingMorph=H.instancingMorph,Y.skinning=H.skinning,Y.morphTargets=H.morphTargets,Y.morphNormals=H.morphNormals,Y.morphColors=H.morphColors,Y.morphTargetsCount=H.morphTargetsCount,Y.numClippingPlanes=H.numClippingPlanes,Y.numIntersection=H.numClipIntersection,Y.vertexAlphas=H.vertexAlphas,Y.vertexTangents=H.vertexTangents,Y.toneMapping=H.toneMapping}function Qh(A,H,Y,Z,V){H.isScene!==!0&&(H=be),C.resetTextureUnits();let ot=H.fog,mt=Z.isMeshStandardMaterial?H.environment:null,St=T===null?M.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:wi,wt=(Z.isMeshStandardMaterial?X:E).get(Z.envMap||mt),Ht=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Gt=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Et=!!Y.morphAttributes.position,re=!!Y.morphAttributes.normal,me=!!Y.morphAttributes.color,ve=Hn;Z.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(ve=M.toneMapping);let nn=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ce=nn!==void 0?nn.length:0,Rt=It.get(Z),Kn=d.state.lights;if(et===!0&&(rt===!0||A!==b)){let vn=A===b&&Z.id===S;st.setState(Z,A,vn)}let le=!1;Z.version===Rt.__version?(Rt.needsLights&&Rt.lightsStateVersion!==Kn.state.version||Rt.outputColorSpace!==St||V.isBatchedMesh&&Rt.batching===!1||!V.isBatchedMesh&&Rt.batching===!0||V.isBatchedMesh&&Rt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Rt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Rt.instancing===!1||!V.isInstancedMesh&&Rt.instancing===!0||V.isSkinnedMesh&&Rt.skinning===!1||!V.isSkinnedMesh&&Rt.skinning===!0||V.isInstancedMesh&&Rt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Rt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Rt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Rt.instancingMorph===!1&&V.morphTexture!==null||Rt.envMap!==wt||Z.fog===!0&&Rt.fog!==ot||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==st.numPlanes||Rt.numIntersection!==st.numIntersection)||Rt.vertexAlphas!==Ht||Rt.vertexTangents!==Gt||Rt.morphTargets!==Et||Rt.morphNormals!==re||Rt.morphColors!==me||Rt.toneMapping!==ve||Rt.morphTargetsCount!==ce)&&(le=!0):(le=!0,Rt.__version=Z.version);let En=Rt.currentProgram;le===!0&&(En=ir(Z,H,V));let Wi=!1,un=!1,Cs=!1,xe=En.getUniforms(),Bn=Rt.uniforms;if(Ut.useProgram(En.program)&&(Wi=!0,un=!0,Cs=!0),Z.id!==S&&(S=Z.id,un=!0),Wi||b!==A){Ut.buffers.depth.getReversed()?(it.copy(A.projectionMatrix),Hu(it),Vu(it),xe.setValue(G,"projectionMatrix",it)):xe.setValue(G,"projectionMatrix",A.projectionMatrix),xe.setValue(G,"viewMatrix",A.matrixWorldInverse);let ui=xe.map.cameraPosition;ui!==void 0&&ui.setValue(G,Lt.setFromMatrixPosition(A.matrixWorld)),jt.logarithmicDepthBuffer&&xe.setValue(G,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&xe.setValue(G,"isOrthographic",A.isOrthographicCamera===!0),b!==A&&(b=A,un=!0,Cs=!0)}if(V.isSkinnedMesh){xe.setOptional(G,V,"bindMatrix"),xe.setOptional(G,V,"bindMatrixInverse");let vn=V.skeleton;vn&&(vn.boneTexture===null&&vn.computeBoneTexture(),xe.setValue(G,"boneTexture",vn.boneTexture,C))}V.isBatchedMesh&&(xe.setOptional(G,V,"batchingTexture"),xe.setValue(G,"batchingTexture",V._matricesTexture,C),xe.setOptional(G,V,"batchingIdTexture"),xe.setValue(G,"batchingIdTexture",V._indirectTexture,C),xe.setOptional(G,V,"batchingColorTexture"),V._colorsTexture!==null&&xe.setValue(G,"batchingColorTexture",V._colorsTexture,C));let Ps=Y.morphAttributes;if((Ps.position!==void 0||Ps.normal!==void 0||Ps.color!==void 0)&&Ot.update(V,Y,En),(un||Rt.receiveShadow!==V.receiveShadow)&&(Rt.receiveShadow=V.receiveShadow,xe.setValue(G,"receiveShadow",V.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Bn.envMap.value=wt,Bn.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&H.environment!==null&&(Bn.envMapIntensity.value=H.environmentIntensity),un&&(xe.setValue(G,"toneMappingExposure",M.toneMappingExposure),Rt.needsLights&&jh(Bn,Cs),ot&&Z.fog===!0&&dt.refreshFogUniforms(Bn,ot),dt.refreshMaterialUniforms(Bn,Z,N,F,d.state.transmissionRenderTarget[A.id]),hs.upload(G,Yc(Rt),Bn,C)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(hs.upload(G,Yc(Rt),Bn,C),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&xe.setValue(G,"center",V.center),xe.setValue(G,"modelViewMatrix",V.modelViewMatrix),xe.setValue(G,"normalMatrix",V.normalMatrix),xe.setValue(G,"modelMatrix",V.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let vn=Z.uniformsGroups;for(let ui=0,fi=vn.length;ui<fi;ui++){let Kc=vn[ui];B.update(Kc,En),B.bind(Kc,En)}}return En}function jh(A,H){A.ambientLightColor.needsUpdate=H,A.lightProbe.needsUpdate=H,A.directionalLights.needsUpdate=H,A.directionalLightShadows.needsUpdate=H,A.pointLights.needsUpdate=H,A.pointLightShadows.needsUpdate=H,A.spotLights.needsUpdate=H,A.spotLightShadows.needsUpdate=H,A.rectAreaLights.needsUpdate=H,A.hemisphereLights.needsUpdate=H}function tu(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(A,H,Y){It.get(A.texture).__webglTexture=H,It.get(A.depthTexture).__webglTexture=Y;let Z=It.get(A);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=Y===void 0,Z.__autoAllocateDepthBuffer||Qt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,H){let Y=It.get(A);Y.__webglFramebuffer=H,Y.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(A,H=0,Y=0){T=A,w=H,R=Y;let Z=!0,V=null,ot=!1,mt=!1;if(A){let wt=It.get(A);if(wt.__useDefaultFramebuffer!==void 0)Ut.bindFramebuffer(G.FRAMEBUFFER,null),Z=!1;else if(wt.__webglFramebuffer===void 0)C.setupRenderTarget(A);else if(wt.__hasExternalTextures)C.rebindTextures(A,It.get(A.texture).__webglTexture,It.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Et=A.depthTexture;if(wt.__boundDepthTexture!==Et){if(Et!==null&&It.has(Et)&&(A.width!==Et.image.width||A.height!==Et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(A)}}let Ht=A.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(mt=!0);let Gt=It.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Gt[H])?V=Gt[H][Y]:V=Gt[H],ot=!0):A.samples>0&&C.useMultisampledRTT(A)===!1?V=It.get(A).__webglMultisampledFramebuffer:Array.isArray(Gt)?V=Gt[Y]:V=Gt,D.copy(A.viewport),O.copy(A.scissor),k=A.scissorTest}else D.copy(ht).multiplyScalar(N).floor(),O.copy(bt).multiplyScalar(N).floor(),k=ct;if(Ut.bindFramebuffer(G.FRAMEBUFFER,V)&&Z&&Ut.drawBuffers(A,V),Ut.viewport(D),Ut.scissor(O),Ut.setScissorTest(k),ot){let wt=It.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+H,wt.__webglTexture,Y)}else if(mt){let wt=It.get(A.texture),Ht=H||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,wt.__webglTexture,Y||0,Ht)}S=-1},this.readRenderTargetPixels=function(A,H,Y,Z,V,ot,mt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=It.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&mt!==void 0&&(St=St[mt]),St){Ut.bindFramebuffer(G.FRAMEBUFFER,St);try{let wt=A.texture,Ht=wt.format,Gt=wt.type;if(!jt.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!jt.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=A.width-Z&&Y>=0&&Y<=A.height-V&&G.readPixels(H,Y,Z,V,Yt.convert(Ht),Yt.convert(Gt),ot)}finally{let wt=T!==null?It.get(T).__webglFramebuffer:null;Ut.bindFramebuffer(G.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(A,H,Y,Z,V,ot,mt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=It.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&mt!==void 0&&(St=St[mt]),St){let wt=A.texture,Ht=wt.format,Gt=wt.type;if(!jt.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!jt.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=A.width-Z&&Y>=0&&Y<=A.height-V){Ut.bindFramebuffer(G.FRAMEBUFFER,St);let Et=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Et),G.bufferData(G.PIXEL_PACK_BUFFER,ot.byteLength,G.STREAM_READ),G.readPixels(H,Y,Z,V,Yt.convert(Ht),Yt.convert(Gt),0);let re=T!==null?It.get(T).__webglFramebuffer:null;Ut.bindFramebuffer(G.FRAMEBUFFER,re);let me=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await ku(G,me,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Et),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,ot),G.deleteBuffer(Et),G.deleteSync(me),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,H=null,Y=0){A.isTexture!==!0&&(Bs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,A=arguments[1]);let Z=Math.pow(2,-Y),V=Math.floor(A.image.width*Z),ot=Math.floor(A.image.height*Z),mt=H!==null?H.x:0,St=H!==null?H.y:0;C.setTexture2D(A,0),G.copyTexSubImage2D(G.TEXTURE_2D,Y,0,0,mt,St,V,ot),Ut.unbindTexture()},this.copyTextureToTexture=function(A,H,Y=null,Z=null,V=0){A.isTexture!==!0&&(Bs("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,A=arguments[1],H=arguments[2],V=arguments[3]||0,Y=null);let ot,mt,St,wt,Ht,Gt,Et,re,me,ve=A.isCompressedTexture?A.mipmaps[V]:A.image;Y!==null?(ot=Y.max.x-Y.min.x,mt=Y.max.y-Y.min.y,St=Y.isBox3?Y.max.z-Y.min.z:1,wt=Y.min.x,Ht=Y.min.y,Gt=Y.isBox3?Y.min.z:0):(ot=ve.width,mt=ve.height,St=ve.depth||1,wt=0,Ht=0,Gt=0),Z!==null?(Et=Z.x,re=Z.y,me=Z.z):(Et=0,re=0,me=0);let nn=Yt.convert(H.format),ce=Yt.convert(H.type),Rt;H.isData3DTexture?(C.setTexture3D(H,0),Rt=G.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(C.setTexture2DArray(H,0),Rt=G.TEXTURE_2D_ARRAY):(C.setTexture2D(H,0),Rt=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,H.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,H.unpackAlignment);let Kn=G.getParameter(G.UNPACK_ROW_LENGTH),le=G.getParameter(G.UNPACK_IMAGE_HEIGHT),En=G.getParameter(G.UNPACK_SKIP_PIXELS),Wi=G.getParameter(G.UNPACK_SKIP_ROWS),un=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,ve.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ve.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,wt),G.pixelStorei(G.UNPACK_SKIP_ROWS,Ht),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Gt);let Cs=A.isDataArrayTexture||A.isData3DTexture,xe=H.isDataArrayTexture||H.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let Bn=It.get(A),Ps=It.get(H),vn=It.get(Bn.__renderTarget),ui=It.get(Ps.__renderTarget);Ut.bindFramebuffer(G.READ_FRAMEBUFFER,vn.__webglFramebuffer),Ut.bindFramebuffer(G.DRAW_FRAMEBUFFER,ui.__webglFramebuffer);for(let fi=0;fi<St;fi++)Cs&&G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,It.get(A).__webglTexture,V,Gt+fi),A.isDepthTexture?(xe&&G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,It.get(H).__webglTexture,V,me+fi),G.blitFramebuffer(wt,Ht,ot,mt,Et,re,ot,mt,G.DEPTH_BUFFER_BIT,G.NEAREST)):xe?G.copyTexSubImage3D(Rt,V,Et,re,me+fi,wt,Ht,ot,mt):G.copyTexSubImage2D(Rt,V,Et,re,me+fi,wt,Ht,ot,mt);Ut.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ut.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else xe?A.isDataTexture||A.isData3DTexture?G.texSubImage3D(Rt,V,Et,re,me,ot,mt,St,nn,ce,ve.data):H.isCompressedArrayTexture?G.compressedTexSubImage3D(Rt,V,Et,re,me,ot,mt,St,nn,ve.data):G.texSubImage3D(Rt,V,Et,re,me,ot,mt,St,nn,ce,ve):A.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,V,Et,re,ot,mt,nn,ce,ve.data):A.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,V,Et,re,ve.width,ve.height,nn,ve.data):G.texSubImage2D(G.TEXTURE_2D,V,Et,re,ot,mt,nn,ce,ve);G.pixelStorei(G.UNPACK_ROW_LENGTH,Kn),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,le),G.pixelStorei(G.UNPACK_SKIP_PIXELS,En),G.pixelStorei(G.UNPACK_SKIP_ROWS,Wi),G.pixelStorei(G.UNPACK_SKIP_IMAGES,un),V===0&&H.generateMipmaps&&G.generateMipmap(Rt),Ut.unbindTexture()},this.copyTextureToTexture3D=function(A,H,Y=null,Z=null,V=0){return A.isTexture!==!0&&(Bs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,Z=arguments[1]||null,A=arguments[2],H=arguments[3],V=arguments[4]||0),Bs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,H,Y,Z,V)},this.initRenderTarget=function(A){It.get(A).__webglFramebuffer===void 0&&C.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?C.setTextureCube(A,0):A.isData3DTexture?C.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?C.setTexture2DArray(A,0):C.setTexture2D(A,0),Ut.unbindTexture()},this.resetState=function(){w=0,R=0,T=null,Ut.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};var Pn=class extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oe,this.environmentIntensity=1,this.environmentRotation=new Oe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var $l=new z,Jl=new he,Ql=new he,k0=new z,jl=new zt,Er=new z,ia=new ci,th=new zt,sa=new Br,bi=class extends Zt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=jc,this.bindMatrix=new zt,this.bindMatrixInverse=new zt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Vn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Er),this.boundingBox.expandByPoint(Er)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ci),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Er),this.boundingSphere.expandByPoint(Er)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ia.copy(this.boundingSphere),ia.applyMatrix4(i),t.ray.intersectsSphere(ia)!==!1&&(th.copy(i).invert(),sa.copy(t.ray).applyMatrix4(th),!(this.boundingBox!==null&&sa.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,sa)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new he,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===jc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Au?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Jl.fromBufferAttribute(i.attributes.skinIndex,t),Ql.fromBufferAttribute(i.attributes.skinWeight,t),$l.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Ql.getComponent(r);if(o!==0){let a=Jl.getComponent(r);jl.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(k0.copy($l).applyMatrix4(jl),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},hi=class extends Xe{constructor(){super(),this.isBone=!0,this.type="Bone"}},In=class extends Be{constructor(t=null,e=1,n=1,i,r,o,a,c,l=je,u=je,f,p){super(null,o,a,c,l,u,i,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},eh=new zt,H0=new zt,Si=class s{constructor(t=[],e=[]){this.uuid=bs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new zt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new zt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:H0;eh.multiplyMatrices(a,e[r]),eh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new In(e,t,t,Ge,Cn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new hi),this.bones.push(o),this.boneInverses.push(new zt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},an=class extends Kt{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},rs=new zt,nh=new zt,Tr=[],ih=new Vn,V0=new zt,Fs=new Zt,zs=new ci,Xr=class extends Zt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new an(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,V0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Vn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rs),ih.copy(t.boundingBox).applyMatrix4(rs),this.boundingBox.union(ih)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ci),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rs),zs.copy(t.boundingSphere).applyMatrix4(rs),this.boundingSphere.union(zs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Fs.geometry=this.geometry,Fs.material=this.material,Fs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zs.copy(this.boundingSphere),zs.applyMatrix4(n),t.ray.intersectsSphere(zs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,rs),nh.multiplyMatrices(n,rs),Fs.matrixWorld=nh,Fs.raycast(t,Tr);for(let o=0,a=Tr.length;o<a;o++){let c=Tr[o];c.instanceId=r,c.object=this,e.push(c)}Tr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new an(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new In(new Float32Array(i*this.count),i,this.count,Ys,Cn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Yr=class extends Be{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var sc=class s extends Pe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),l(n),u(),this.setAttribute("position",new Se(r,3)),this.setAttribute("normal",new Se(r.slice(),3)),this.setAttribute("uv",new Se(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let _=new z,M=new z,I=new z;for(let w=0;w<e.length;w+=3)h(e[w+0],_),h(e[w+1],M),h(e[w+2],I),c(_,M,I,y)}function c(y,_,M,I){let w=I+1,R=[];for(let T=0;T<=w;T++){R[T]=[];let S=y.clone().lerp(M,T/w),b=_.clone().lerp(M,T/w),D=w-T;for(let O=0;O<=D;O++)O===0&&T===w?R[T][O]=S:R[T][O]=S.clone().lerp(b,O/D)}for(let T=0;T<w;T++)for(let S=0;S<2*(w-T)-1;S++){let b=Math.floor(S/2);S%2===0?(p(R[T][b+1]),p(R[T+1][b]),p(R[T][b])):(p(R[T][b+1]),p(R[T+1][b+1]),p(R[T+1][b]))}}function l(y){let _=new z;for(let M=0;M<r.length;M+=3)_.x=r[M+0],_.y=r[M+1],_.z=r[M+2],_.normalize().multiplyScalar(y),r[M+0]=_.x,r[M+1]=_.y,r[M+2]=_.z}function u(){let y=new z;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let M=m(y)/2/Math.PI+.5,I=d(y)/Math.PI+.5;o.push(M,1-I)}g(),f()}function f(){for(let y=0;y<o.length;y+=6){let _=o[y+0],M=o[y+2],I=o[y+4],w=Math.max(_,M,I),R=Math.min(_,M,I);w>.9&&R<.1&&(_<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),I<.2&&(o[y+4]+=1))}}function p(y){r.push(y.x,y.y,y.z)}function h(y,_){let M=y*3;_.x=t[M+0],_.y=t[M+1],_.z=t[M+2]}function g(){let y=new z,_=new z,M=new z,I=new z,w=new Ft,R=new Ft,T=new Ft;for(let S=0,b=0;S<r.length;S+=9,b+=6){y.set(r[S+0],r[S+1],r[S+2]),_.set(r[S+3],r[S+4],r[S+5]),M.set(r[S+6],r[S+7],r[S+8]),w.set(o[b+0],o[b+1]),R.set(o[b+2],o[b+3]),T.set(o[b+4],o[b+5]),I.copy(y).add(_).add(M).divideScalar(3);let D=m(I);v(w,b+0,y,D),v(R,b+2,_,D),v(T,b+4,M,D)}}function v(y,_,M,I){I<0&&y.x===1&&(o[_]=y.x-1),M.x===0&&M.z===0&&(o[_]=I/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var Zr=class s extends sc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Kr=class s extends Pe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],f=new z,p=new z,h=[],g=[],v=[],m=[];for(let d=0;d<=n;d++){let y=[],_=d/n,M=0;d===0&&o===0?M=.5/e:d===n&&c===Math.PI&&(M=-.5/e);for(let I=0;I<=e;I++){let w=I/e;f.x=-t*Math.cos(i+w*r)*Math.sin(o+_*a),f.y=t*Math.cos(o+_*a),f.z=t*Math.sin(i+w*r)*Math.sin(o+_*a),g.push(f.x,f.y,f.z),p.copy(f).normalize(),v.push(p.x,p.y,p.z),m.push(w+M,1-_),y.push(l++)}u.push(y)}for(let d=0;d<n;d++)for(let y=0;y<e;y++){let _=u[d][y+1],M=u[d][y],I=u[d+1][y],w=u[d+1][y+1];(d!==0||o>0)&&h.push(_,M,w),(d!==n-1||c<Math.PI)&&h.push(M,I,w)}this.setIndex(h),this.setAttribute("position",new Se(g,3)),this.setAttribute("normal",new Se(v,3)),this.setAttribute("uv",new Se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ye=class extends Oi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xh,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ar(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function G0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var ys=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},rc=class extends ys{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tl,endingEnd:tl}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case el:r=t,a=2*e-n;break;case nl:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case el:o=t,c=2*n-e;break;case nl:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,h=this._weightNext,g=(n-e)/(i-e),v=g*g,m=v*g,d=-p*m+2*p*v-p*g,y=(1+p)*m+(-1.5-2*p)*v+(-.5+p)*g+1,_=(-1-h)*m+(1.5+h)*v+.5*g,M=h*m-h*v;for(let I=0;I!==a;++I)r[I]=d*o[u+I]+y*o[l+I]+_*o[c+I]+M*o[f+I];return r}},oc=class extends ys{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(i-e),f=1-u;for(let p=0;p!==a;++p)r[p]=o[l+p]*f+o[c+p]*u;return r}},ac=class extends ys{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Dn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ar(e,this.TimeBufferType),this.values=Ar(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ar(t.times,Array),values:Ar(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new rc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Lr:e=this.InterpolantFactoryMethodDiscrete;break;case Va:e=this.InterpolantFactoryMethodLinear;break;case Ro:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lr;case this.InterpolantFactoryMethodLinear:return Va;case this.InterpolantFactoryMethodSmooth:return Ro}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&G0(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ro,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(i)c=!0;else{let f=a*n,p=f-n,h=f+n;for(let g=0;g!==n;++g){let v=e[f+g];if(v!==e[p+g]||v!==e[h+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,p=o*n;for(let h=0;h!==n;++h)e[p+h]=e[f+h]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=Va;var Hi=class extends Dn{constructor(t,e,n){super(t,e,n)}};Hi.prototype.ValueTypeName="bool";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Lr;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var cc=class extends Dn{};cc.prototype.ValueTypeName="color";var lc=class extends Dn{};lc.prototype.ValueTypeName="number";var hc=class extends ys{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let u=l+a;l!==u;l+=4)De.slerpFlat(r,0,o,l-a,o,l,c);return r}},$r=class extends Dn{InterpolantFactoryMethodLinear(t){return new hc(this.times,this.values,this.getValueSize(),t)}};$r.prototype.ValueTypeName="quaternion";$r.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends Dn{constructor(t,e,n){super(t,e,n)}};Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Lr;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var uc=class extends Dn{};uc.prototype.ValueTypeName="vector";var fc=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,p=l.length;f<p;f+=2){let h=l[f],g=l[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return g}return null}}},W0=new fc,dc=class{constructor(t){this.manager=t!==void 0?t:W0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};dc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Jr=class extends Xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Qr=class extends Jr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ra=new zt,sh=new z,rh=new z,pc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.map=null,this.mapPass=null,this.matrix=new zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ki,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;sh.setFromMatrixPosition(t.matrixWorld),e.position.copy(sh),rh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(rh),e.updateMatrixWorld(),ra.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ra),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ra)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var mc=class extends pc{constructor(){super(new Wn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},jr=class extends Jr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new mc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ln=class extends Pe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ac="\\[\\]\\.:\\/",q0=new RegExp("["+Ac+"]","g"),Rc="[^"+Ac+"]",X0="[^"+Ac.replace("\\.","")+"]",Y0=/((?:WC+[\/:])*)/.source.replace("WC",Rc),Z0=/(WCOD+)?/.source.replace("WCOD",X0),K0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rc),$0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rc),J0=new RegExp("^"+Y0+Z0+K0+$0+"$"),Q0=["material","materials","bones","map"],gc=class{constructor(t,e,n){let i=n||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},_e=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(q0,"")}static parseTrackName(t){let e=J0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Q0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=gc;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _g=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var qn=new URLSearchParams(location.search),j0=matchMedia("(pointer:coarse)").matches&&navigator.maxTouchPoints>0,ae=qn.has("phone")?qn.get("phone")!=="0":j0;var at=(s,t=0,e=1)=>s<t?t:s>e?e:s,lt=(s,t,e)=>s+(t-s)*e,Jt=(s,t,e)=>{let n=at((e-s)/(t-s));return n*n*(3-2*n)},Tt=(s,t,e,n)=>s+(t-s)*(1-Math.exp(-e*n)),ee=Math.PI*2;function Zs(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Ct=Zs(1234),L=(s,t)=>s+(t-s)*Ct(),Ze=(s,t)=>{let e=(t-s)%ee;return e>Math.PI&&(e-=ee),e<-Math.PI&&(e+=ee),e},io=(s,t)=>{let e=Math.imul(s,374761393)+Math.imul(t,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296};function Ks(s,t){let e=Math.floor(s),n=Math.floor(t),i=s-e,r=t-n;return i=i*i*i*(i*(i*6-15)+10),r=r*r*r*(r*(r*6-15)+10),lt(lt(io(e,n),io(e+1,n),i),lt(io(e,n+1),io(e+1,n+1),i),r)}function $s(s,t,e=5){let n=0,i=.5;for(let r=0;r<e;r++){n+=i*Ks(s,t);let o=s*.8-t*.6;t=(s*.6+t*.8)*2.03+7.1,s=o*2.03+3.7,i*=.5}return n}function Js(s,t,e=5){let n=0,i=.5,r=1;for(let o=0;o<e;o++){let a=1-Math.abs(Ks(s,t)*2-1);a*=a,n+=i*a*r,r=at(a*1.6);let c=s*.8-t*.6;t=(s*.6+t*.8)*2.05+5.1,s=c*2.05+1.7,i*=.5}return n}var Yn=new z(-.4,.185,-1).normalize(),Un={x0:-512,z0:-768,size:1024,n:256},Nn={x0:-160,z0:-330,sx:320,sz:400},ws=s=>-.0011*Math.pow(Math.max(0,-s-140),2)*.55,so=s=>lt(106,190,Jt(20,-520,s))+Jt(-520,-1500,s)*260-Jt(40,130,s)*44+Jt(170,900,s)*330;function Ke(s,t){let e=ws(t),n=so(t)+(Ks(t*.021+4,s>e?1.5:8.2)-.5)*44*Jt(-30,-110,t),i=Math.abs(s-e)-n,r=5*Jt(-170,-10,t)+($s(s*.018+3,t*.018,4)-.5)*7*Jt(4,-46,t)+(Ks(s*.13,t*.13)-.5)*.7*Jt(0,-20,t);if(i>-14){let a=Jt(-14,190,i),c=Jt(-14,24,i),l=($s(s*.004+5,t*.004,3)-.5)*130,u=($s(s*.004,t*.004+9,3)-.5)*130,f=Js((s+l)*.0021+11,(t+u)*.0021+3,7),p=Js((s+u*.4)*.0125,(t+l*.4)*.0125,5);r+=c*(16+26*p)+a*(30+330*f+46*p)+Jt(120,1100,i)*230*$s(s*.0013,t*.0013,3)}{let a=Math.hypot(s,t+60);if(a>420&&t<0){let c=(s*Yn.x+(t+60)*Yn.z)/(a*Math.hypot(Yn.x,Yn.z)),l=Jt(.955,.995,c)*Jt(420,900,a);r=lt(r,Math.min(r,30+r*.22),l)}}let o=Jt(120,420,t);if(o>0){let a=Jt(60,330,Math.abs(s+10));r+=o*Js(s*.004+2,t*.004+9,6)*lt(70,330,a)+o*lt(10,110,a)+Jt(900,1700,t)*260*Js(s*.0016+5,t*.0016+1,6)}return r}var Te={x0:-260,z0:-560,n:330,m:460,c:1.6,d:null};function Ch(){Te.d=new Float32Array(Te.n*Te.m);for(let s=0;s<Te.m;s++)for(let t=0;t<Te.n;t++)Te.d[s*Te.n+t]=Ke(Te.x0+t*Te.c,Te.z0+s*Te.c)}function Bt(s,t){let e=(s-Te.x0)/Te.c,n=(t-Te.z0)/Te.c,i=e|0,r=n|0;if(e<0||n<0||i>=Te.n-1||r>=Te.m-1)return Ke(s,t);let o=e-i,a=n-r,c=r*Te.n+i,l=Te.d;return(l[c]*(1-o)+l[c+1]*o)*(1-a)+(l[c+Te.n]*(1-o)+l[c+Te.n+1]*o)*a}var Pt={uTime:{value:0},uSunDir:{value:Yn.clone()},uSunCol:{value:new $t(1,.56,.26)},uSunI:{value:1},uAmb:{value:new $t(.16,.2,.3)},uStorm:{value:0},uWet:{value:0},uFlash:{value:0},uFlashPos:{value:new z(0,300,-300)},tHorizon:{value:null},uHz:{value:new z(Un.x0,Un.z0,Un.size)},tNoise3:{value:null},tNoise2:{value:null},tBurn:{value:null},uBurn:{value:new he(Nn.x0,Nn.z0,Nn.sx,Nn.sz)},uLPos:{value:[0,1,2,3,4,5].map(()=>new he(0,-999,0,1))},uLCol:{value:[0,1,2,3,4,5].map(()=>new z)}},Qs=`
uniform float uTime,uSunI,uStorm,uWet,uFlash;uniform vec3 uSunDir,uSunCol,uAmb,uFlashPos,uHz;uniform vec4 uBurn;
uniform sampler2D tHorizon,tNoise2,tBurn;uniform vec4 uLPos[6];uniform vec3 uLCol[6];
float sunHorizon(vec3 p){vec2 q=(p.xz-uHz.xy)/uHz.z;float h=texture2D(tHorizon,clamp(q,.002,.998)).r;return smoothstep(-5.,9.,p.y-h);}
float cloudGobo(vec3 p){vec2 q=p.xz-uSunDir.xz/uSunDir.y*p.y*.35;q=q*.0022+vec2(uTime*.0024,uTime*.0011);
  float n=texture2D(tNoise2,q).r*.65+texture2D(tNoise2,q*2.7+.3).r*.35;return mix(1.,smoothstep(.40,.62,n),.72+.2*uStorm);}
`;function Ph(){let s=Un.n,t=Un.size/s,e=new Float32Array(s*s),n=new Float32Array(s*s);for(let u=0;u<s;u++)for(let f=0;f<s;f++)n[u*s+f]=Ke(Un.x0+(f+.5)*t,Un.z0+(u+.5)*t);let i=Math.hypot(Yn.x,Yn.z),r=Yn.y/i,o=Yn.x/i,a=Yn.z/i;for(let u=0;u<s;u++)for(let f=0;f<s;f++){let p=n[u*s+f]-2,h=Un.x0+(f+.5)*t,g=Un.z0+(u+.5)*t;for(let v=10;v<1500;v*=1.09,v+=4){let m=h+o*v,d=g+a*v,y=(m-Un.x0)/t-.5,_=(d-Un.z0)/t-.5,M;y>=0&&_>=0&&y<s-1&&_<s-1?M=n[(_|0)*s+(y|0)]:M=Ke(m,d),M-v*r>p&&(p=M-v*r)}e[u*s+f]=p}let c=new Uint16Array(s*s);for(let u=0;u<s*s;u++)c[u]=bh.toHalfFloat(e[u]);let l=new In(c,s,s,Ys,pn);l.minFilter=l.magFilter=ye,l.needsUpdate=!0,Pt.tHorizon.value=l}function Ih(){let t=(p,h,g,v)=>{p=(p%g+g)%g,h=(h%g+g)%g;let m=Math.imul(p+v*131,374761393)+Math.imul(h+v*17,668265263);return m=Math.imul(m^m>>>13,1274126177),((m^m>>>16)>>>0)/4294967296},e=new Uint8Array(262144),n=p=>p*p*(3-2*p),i=(p,h,g,v)=>{let m=Math.floor(p),d=Math.floor(h),y=n(p-m),_=n(h-d);return lt(lt(t(m,d,g,v),t(m+1,d,g,v),y),lt(t(m,d+1,g,v),t(m+1,d+1,g,v),y),_)};for(let p=0;p<256;p++)for(let h=0;h<256;h++){let g=(p*256+h)*4;for(let v=0;v<4;v++){let m=0,d=.5,y=v===3?32:v===1?16:6;for(let _=0;_<5;_++)m+=d*i(h/256*y,p/256*y,y,v*9+_),y*=2,d*=.5;e[g+v]=at((m-.5)*1.5+.5)*255}}let r=new In(e,256,256,Ge);r.wrapS=r.wrapT=_n,r.minFilter=on,r.magFilter=ye,r.generateMipmaps=!0,r.needsUpdate=!0,Pt.tNoise2.value=r;let o=48,a=new Uint8Array(o*o*o*2),c=(p,h,g,v,m)=>{p=(p+v)%v,h=(h+v)%v,g=(g+v)%v;let d=Math.imul(p+m*31,374761393)+Math.imul(h,668265263)+Math.imul(g,1440662683);return d=Math.imul(d^d>>>13,1274126177),((d^d>>>16)>>>0)/4294967296},l=(p,h,g,v,m)=>{let d=Math.floor(p),y=Math.floor(h),_=Math.floor(g),M=n(p-d),I=n(h-y),w=n(g-_),R=T=>lt(lt(c(d,y,_+T,v,m),c(d+1,y,_+T,v,m),M),lt(c(d,y+1,_+T,v,m),c(d+1,y+1,_+T,v,m),M),I);return lt(R(0),R(1),w)},u=(p,h,g,v,m)=>{let d=Math.floor(p),y=Math.floor(h),_=Math.floor(g),M=9;for(let I=-1;I<2;I++)for(let w=-1;w<2;w++)for(let R=-1;R<2;R++){let T=d+I,S=y+w,b=_+R,D=T+c(T,S,b,v,m)-p,O=S+c(T,S,b,v,m+1)-h,k=b+c(T,S,b,v,m+2)-g;M=Math.min(M,D*D+O*O+k*k)}return 1-Math.sqrt(M)};for(let p=0;p<o;p++)for(let h=0;h<o;h++)for(let g=0;g<o;g++){let v=(p*o*o+h*o+g)*2,m=g/o,d=h/o,y=p/o,_=l(m*4,d*4,y*4,4,1)*.55+l(m*8,d*8,y*8,8,2)*.3+l(m*16,d*16,y*16,16,3)*.15,M=u(m*4,d*4,y*4,4,5)*.65+u(m*8,d*8,y*8,8,8)*.35;a[v]=at(_*.5+M*.6)*255,a[v+1]=at(u(m*12,d*12,y*12,12,11))*255}let f=new Ws(a,o,o,o);f.format=Ms,f.wrapS=f.wrapT=f.wrapR=_n,f.minFilter=f.magFilter=ye,f.unpackAlignment=1,f.needsUpdate=!0,Pt.tNoise3.value=f}function cn(s,t={}){return s.onBeforeCompile=e=>{Object.assign(e.uniforms,Pt,t.uniforms||{}),ae&&(e.fragmentShader=`#define LITE
`+e.fragmentShader),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;
`+(t.vPars||"")).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+(t.vNormal||"")).replace("#include <begin_vertex>",`#include <begin_vertex>
`+(t.vBegin||"")).replace("#include <project_vertex>",`#include <project_vertex>
`+(t.vEnd||"")),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
`+Qs+(t.fPars||"")).replace("#include <map_fragment>",`vec3 wPos=cameraPosition+transpose(mat3(viewMatrix))*(-vViewPosition);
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
#include <opaque_fragment>`),t.after&&t.after(e)},s.customProgramCacheKey=()=>t.key||s.uuid,s}var Xn=[];for(let s=0;s<6;s++)Xn.push({t:0,life:0});var Fe={set(s,t,e,n){Pt.uLPos.value[s].set(t.x,t.y,t.z,n),Pt.uLCol.value[s].copy(e),Xn[s].hold=!0},off(s){Pt.uLCol.value[s].set(0,0,0),Xn[s].life=0},burst(s,t,e,n){let i=2;for(let r=2;r<6;r++)if(Xn[r].life<=0){i=r;break}else Xn[r].life-Xn[r].t<Xn[i].life-Xn[i].t&&(i=r);Xn[i]={t:0,life:n,col:t.clone()},Pt.uLPos.value[i].set(s.x,s.y,s.z,e)},update(s){for(let t=2;t<6;t++){let e=Xn[t];if(e.life>0){e.t+=s;let n=Math.max(0,1-e.t/e.life);Pt.uLCol.value[t].copy(e.col).multiplyScalar(n*n*(.85+.15*Math.sin(e.t*60))),n<=0&&(e.life=0,Pt.uLCol.value[t].set(0,0,0))}}}};var tg="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",eg=pn;ae&&(kt.shadowmap_pars_fragment=kt.shadowmap_pars_fragment.replace("shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );",`{vec2 q=shadowCoord.xy*shadowMapSize-.5,f=fract(q),b=(floor(q)+.5)/shadowMapSize,e=1./shadowMapSize;float z=shadowCoord.z;
 shadow=mix(mix(texture2DCompare(shadowMap,b,z),texture2DCompare(shadowMap,b+vec2(e.x,0.),z),f.x),mix(texture2DCompare(shadowMap,b+vec2(0.,e.y),z),texture2DCompare(shadowMap,b+e,z),f.x),f.y);}`));var ro=class{constructor(t){let e=this.r=new qr({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1,depth:!1,preserveDrawingBuffer:/shot/.test(location.search)});e.outputColorSpace=wi,e.toneMapping=Hn,e.autoClear=!1,e.shadowMap.enabled=!0,e.shadowMap.type=ae?oh:vc,e.info.autoReset=!1,this.scene=new Pn,this.fx=new Pn,this.camera=new Qe(55,1,.3,6e3);let n=this.sun=new jr(16777215,1);n.castShadow=!0,n.shadow.mapSize.set(2048,2048),n.shadow.bias=-6e-4,n.shadow.normalBias=.35,n.shadow.radius=2.2,this.scene.add(n,n.target),this.hemi=new Qr(9413832,3813936,1),this.scene.add(this.hemi),this.shadowFocus=new z(0,10,-60),this.shadowSize=150,this.scale=1,this.maxPix=1920*1080,this.dof={on:!0,focus:60,strength:0,cur:60},this.expo=1,this.grade={sat:1,warm:0,vig:1,ca:1,fade:0,hurt:0,bars:0},this.adaptive=!0,this.ft=16,this.q=2;let i=this.quad=new Zt(new Gn(2,2));i.frustumCulled=!1,this.qs=new Pn,this.qs.add(i),this.qc=new Wn(-1,1,1,-1,0,1);let r=this.white=new In(new Uint8Array([255,255,255,255]),1,1);r.needsUpdate=!0,this.fc=0,this.mats(),this.makeRT(16,16),this.timer=ae&&!qn.has("test")?null:e.getContext().getExtension("EXT_disjoint_timer_query_webgl2"),this.gpu=0,this.qry=[]}mat(t,e,n){return new ue({vertexShader:tg,fragmentShader:t,uniforms:e,depthTest:!1,depthWrite:!1,defines:n||{},blending:kn})}mats(){let t=`uniform sampler2D tDepth;uniform mat4 uInvP;uniform vec2 uNF;varying vec2 vUv;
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
`+t+Qs+`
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
        gl_FragColor=vec4(S,T);}`,{...Pt,tDepth:e.tDepth,uInvP:e.uInvP,uNF:e.uNF,uInvV:e.uInvV,uCam:{value:new z},tShadow:{value:null},uShM:{value:new zt},uFogD:{value:.012},uFogH:{value:9},uHaze:{value:9e-4},uAniso:{value:.68}},{STEPS:20}),this.mBlur=this.mat(t+`uniform sampler2D tA;uniform vec2 uRes;void main(){float d0=lin(texture2D(tDepth,vUv).r);vec4 s=vec4(0.);float w=0.;
      for(int y=0;y<4;y++)for(int x=0;x<4;x++){vec2 q=vUv+(vec2(x,y)-1.5)/uRes;float d=lin(texture2D(tDepth,q).r);float k=exp(-abs(d-d0)/(d0*.06+.4)*2.)+.0005;s+=texture2D(tA,q)*k;w+=k;}gl_FragColor=s/w;}`,{tA:{value:null},tDepth:e.tDepth,uInvP:e.uInvP,uNF:e.uNF,uRes:{value:new Ft}}),this.mComp=this.mat(t+`uniform sampler2D tScene,tAO,tFog,tFx;uniform vec2 uHalf;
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
        c*=mix(ao,1.,smoothstep(.5,3.,lum)*.8);vec4 f=up(tFog,d0);c=c*f.a+f.rgb;vec4 p=texture2D(tFx,vUv);c=c*(1.-p.a)+p.rgb;gl_FragColor=vec4(c,d0);}`,{tScene:{value:null},tAO:{value:null},tFog:{value:null},tFx:{value:null},uHalf:{value:new Ft},tDepth:e.tDepth,uInvP:e.uInvP,uNF:e.uNF});let n="uniform float uFocus,uStr;float coc(float d){float c=(d-uFocus)/d;return clamp(c*uStr,-1.,1.);}";this.mDofP=this.mat(`varying vec2 vUv;uniform sampler2D tA;uniform vec2 uPx;${n}void main(){vec3 s=vec3(0.);float w=0.,m=0.;for(int i=0;i<4;i++){vec2 o=vec2(i&1,i>>1)-.5;vec4 c=texture2D(tA,vUv+o*uPx);float k=1./(1.+max(c.r,max(c.g,c.b)));s+=c.rgb*k;w+=k;m+=coc(c.a);}gl_FragColor=vec4(s/w,m*.25);}`,{tA:{value:null},uPx:{value:new Ft},uFocus:{value:50},uStr:{value:0}}),this.mDof=this.mat(`varying vec2 vUv;uniform sampler2D tA;uniform vec2 uPx;uniform float uRad;
      void main(){vec4 c0=texture2D(tA,vUv);vec3 s=c0.rgb;float w=1.;float mx=abs(c0.a);float rad=uRad;
       for(int i=1;i<30;i++){float r=sqrt(float(i)/30.);float a=float(i)*2.39996;vec4 c=texture2D(tA,vUv+vec2(cos(a),sin(a))*r*rad*uPx);float cc=c.a>c0.a?min(abs(c.a),abs(c0.a)*1.5):abs(c.a);float k=smoothstep(r-.12,r+.12,cc);s+=mix(s/w,c.rgb,k);w+=1.;mx=max(mx,k*abs(c.a)*step(c.a,0.));}
       gl_FragColor=vec4(s/w,mx);}`,{tA:{value:null},uPx:{value:new Ft},uRad:{value:9}}),this.mDown=this.mat(`varying vec2 vUv;uniform sampler2D tA;uniform vec2 uPx;uniform float uFirst;
      vec3 S(vec2 o){vec3 c=texture2D(tA,vUv+o*uPx).rgb;return c;}float K(vec3 c){return uFirst>.5?1./(1.+max(c.r,max(c.g,c.b))*.25):1.;}
      void main(){vec3 a=S(vec2(-2,2)),b=S(vec2(0,2)),c=S(vec2(2,2)),d=S(vec2(-2,0)),e=S(vec2(0)),f=S(vec2(2,0)),g=S(vec2(-2,-2)),h=S(vec2(0,-2)),i=S(vec2(2,-2)),j=S(vec2(-1,1)),k=S(vec2(1,1)),l=S(vec2(-1,-1)),m=S(vec2(1,-1));
       vec3 q0=(j+k+l+m)*.25,q1=(a+b+d+e)*.25,q2=(b+c+e+f)*.25,q3=(d+e+g+h)*.25,q4=(e+f+h+i)*.25;float w0=K(q0)*.5,w1=K(q1)*.125,w2=K(q2)*.125,w3=K(q3)*.125,w4=K(q4)*.125;
       vec3 o=(q0*w0+q1*w1+q2*w2+q3*w3+q4*w4)/(w0+w1+w2+w3+w4);if(uFirst>.5){float l0=max(o.r,max(o.g,o.b));o*=smoothstep(.35,1.8,l0);}gl_FragColor=vec4(min(o,vec3(60.)),1.);}`,{tA:{value:null},uPx:{value:new Ft},uFirst:{value:0}}),this.mUp=this.mat("varying vec2 vUv;uniform sampler2D tA;uniform vec2 uPx;uniform float uK;void main(){vec3 s=vec3(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++)s+=texture2D(tA,vUv+vec2(x,y)*uPx).rgb*float((2-abs(x))*(2-abs(y)));gl_FragColor=vec4(s/16.*uK,1.);}",{tA:{value:null},uPx:{value:new Ft},uK:{value:1}}),this.mUp.blending=yn,this.mUp.transparent=!0,this.mFinal=this.mat(`varying vec2 vUv;uniform sampler2D tA,tDof,tBloom;uniform vec2 uPx,uOut;uniform float uTime,uExpo,uDofOn,uSat,uWarm,uVig,uCA,uFade,uHurt,uBars,uFlash,uStorm,uRainLens;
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
       gl_FragColor=vec4(col*(1.-uFade),1.);}`,{tA:{value:null},tDof:{value:null},tBloom:{value:null},uPx:{value:new Ft},uOut:{value:new Ft(16,9)},uTime:Pt.uTime,uExpo:{value:1},uDofOn:{value:0},uSat:{value:1},uWarm:{value:0},uVig:{value:1},uCA:{value:1},uFade:{value:0},uHurt:{value:0},uBars:{value:0},uFlash:Pt.uFlash,uStorm:Pt.uStorm,uRainLens:{value:0}})}setQ(t){this.q=t;let e=t+1;this.maxPix=[72e4,1280*720,1920*1080,2560*1440][e],this.scaleMax=1,this.mFog.defines.STEPS=[9,12,20,28][e],this.mFog.needsUpdate=!0;for(let i of[this.mComp,this.mFinal])t<0?i.defines.LITE=1:delete i.defines.LITE,i.needsUpdate=!0;let n=this.sun.shadow;n.mapSize.setScalar([1024,1024,2048,3072][e]),n.map?.dispose(),n.map=null,this.r.shadowMap.autoUpdate=t>=0,this.fc=0,this.scale=t<0?.85:1,this.cap=0,this.capD=20,this.drops=0,this.cool=2,this.resize(!0)}makeRT(t,e){for(let l of["main","hdr","ao","ao2","fog","fog2","fxr","dA","dB"])this[l]?.dispose();this.bl?.forEach(l=>l.dispose());let n=(l,u,f={})=>{let p=new tn(Math.max(1,l|0),Math.max(1,u|0),{type:eg,minFilter:ye,magFilter:ye,depthBuffer:!1,...f});return p.texture.generateMipmaps=!1,p};this.w=t,this.h=e;let i=new xs(t,e,ai);i.minFilter=i.magFilter=je,this.main=n(t,e,{depthBuffer:!0,depthTexture:i,samples:this.q>=1?4:0}),this.hdr=n(t,e);let r=Math.ceil(t/2),o=Math.ceil(e/2);this.ao=n(r,o,{type:Mn}),this.ao2=n(r,o,{type:Mn}),this.fog=n(r,o),this.fog2=n(r,o),this.fxr=n(r,o),this.dA=n(r,o),this.dB=n(r,o),this.bl=[];let a=r,c=o;for(let l=0;l<(this.q<0?5:6);l++)this.bl.push(n(a,c)),a=Math.max(2,a>>1),c=Math.max(2,c>>1);this.U.tDepth.value=i,this.U.uRes.value.set(t,e)}resize(t){let e=innerWidth,n=innerHeight,i=Math.min(devicePixelRatio||1,2),r=e*n*i*i,o=i*Math.min(1,Math.sqrt(this.maxPix/r))*this.scale,a=Math.max(320,Math.round(e*o/4)*4),c=Math.max(180,Math.round(n*o/4)*4),l=Math.round(e*Math.min(i,1.5)),u=Math.round(n*Math.min(i,1.5));(l!==this.ow||u!==this.oh)&&(this.r.setPixelRatio(1),this.r.setSize(l,u,!1),this.ow=l,this.oh=u),(t||a!==this.w||c!==this.h)&&this.makeRT(a,c),this.camera.aspect=e/n,this.camera.zoom=at(this.camera.aspect/1.05,.55,1),this.camera.updateProjectionMatrix()}pass(t,e,n){this.quad.material=t,this.r.setRenderTarget(e),n&&(this.r.setClearColor(0,0),this.r.clear()),this.r.render(this.qs,this.qc)}frame(t){if(!this.adaptive)return;let e=this.ft=Tt(this.ft,Math.min(t*1e3,60),1.2,t);if(this.cool=(this.cool||0)-t,this.capT=(this.capT||0)-t,this.cool>0)return;let n=(i,r)=>{this.scale=i,this.resize(),this.cool=r};if(e>18.6){if(this.drops||(this.ft0=e),this.drops>=4&&e>this.ft0-2){this.drops=0,this.cap=0,n(Math.min(1,this.scaleMax),30);return}this.scale>.55&&(this.drops++,this.cap=this.scale*.96,this.capT=this.capD=Math.min(240,(this.capD||20)*1.6),n(Math.max(.55,this.scale*.9),1.6))}else if(e<17.4){this.drops=0;let i=this.cap&&this.capT>0?Math.min(this.cap,this.scaleMax):this.scaleMax;this.scale<i-.01&&n(Math.min(i,this.scale*1.07),e<13.5?3:5)}}render(){let t=this.r,e=this.camera,n=this.U,i=t.getContext();t.info.reset();let r=null;this.timer&&this.qry.length<6&&(r=i.createQuery(),i.beginQuery(this.timer.TIME_ELAPSED_EXT,r)),e.updateMatrixWorld();let o=this.sun,a=this.shadowSize,c=o.shadow.camera;c.right!==a&&(c.left=-a,c.right=a,c.top=a*.8,c.bottom=-a*.8,c.near=10,c.far=900,c.updateProjectionMatrix());let l=this.shadowFocus,u=a*2/o.shadow.mapSize.x,f=new z(0,1,0).cross(Pt.uSunDir.value).normalize(),p=Pt.uSunDir.value.clone().cross(f),h=Math.round(l.dot(f)/u)*u,g=Math.round(l.dot(p)/u)*u,v=l.dot(Pt.uSunDir.value);o.target.position.copy(f).multiplyScalar(h).addScaledVector(p,g).addScaledVector(Pt.uSunDir.value,v),o.position.copy(o.target.position).addScaledVector(Pt.uSunDir.value,420),o.color.copy(Pt.uSunCol.value),o.intensity=Pt.uSunI.value*7.5;let m=this.q<0;m&&(this.fc++&1)===0&&(t.shadowMap.needsUpdate=!0),t.setRenderTarget(this.main),t.setClearColor(0,1),t.clear(),t.render(this.scene,e),n.uInvP.value.copy(e.projectionMatrixInverse),n.uInvV.value.copy(e.matrixWorld),n.uNF.value.set(e.near,e.far);let d=this.ao.width,y=this.ao.height;this.mBlur.uniforms.uRes.value.set(d,y),m||(this.mAO.uniforms.uRes.value.set(d,y),this.mAO.uniforms.uP.value.copy(e.projectionMatrix),this.pass(this.mAO,this.ao),this.mBlur.uniforms.tA.value=this.ao.texture,this.pass(this.mBlur,this.ao2));let _=this.mFog.uniforms;_.uCam.value.copy(e.position),_.tShadow.value=o.shadow.map?.texture,_.uShM.value.copy(o.shadow.matrix),this.pass(this.mFog,this.fog),this.mBlur.uniforms.tA.value=this.fog.texture,this.pass(this.mBlur,this.fog2),t.setRenderTarget(this.fxr),t.setClearColor(0,0),t.clear(),this.fx.children.length&&t.render(this.fx,e);let M=this.mComp.uniforms;M.tScene.value=this.main.texture,M.tAO.value=m?this.white:this.ao2.texture,M.tFog.value=this.fog2.texture,M.tFx.value=this.fxr.texture,M.uHalf.value.set(d,y),this.pass(this.mComp,this.hdr);let I=!m&&this.dof.on&&this.dof.strength>.02,w=this.mFinal.uniforms;if(I){let O=this.mDofP.uniforms;O.tA.value=this.hdr.texture,O.uPx.value.set(1/this.w,1/this.h),O.uFocus.value=this.dof.cur,O.uStr.value=this.dof.strength,this.pass(this.mDofP,this.dA);let k=this.mDof.uniforms;k.tA.value=this.dA.texture,k.uPx.value.set(1/d,1/y),k.uRad.value=y*.013,this.pass(this.mDof,this.dB)}let R=this.mDown.uniforms,T=this.bl.length,S=this.hdr;for(let O=0;O<T;O++)R.tA.value=S.texture,R.uPx.value.set(1/S.width,1/S.height),R.uFirst.value=O===0?1:0,this.pass(this.mDown,this.bl[O]),S=this.bl[O];let b=this.mUp.uniforms;for(let O=T-1;O>0;O--)b.tA.value=this.bl[O].texture,b.uPx.value.set(1/this.bl[O].width,1/this.bl[O].height),b.uK.value=.85,this.pass(this.mUp,this.bl[O-1]);w.tA.value=this.hdr.texture,w.tDof.value=this.dB.texture,w.tBloom.value=this.bl[0].texture,w.uPx.value.set(1/this.w,1/this.h),w.uOut.value.set(this.ow,this.oh),w.uDofOn.value=I?1:0,w.uExpo.value=this.expo;let D=this.grade;for(w.uSat.value=D.sat,w.uWarm.value=D.warm,w.uVig.value=D.vig,w.uCA.value=D.ca,w.uFade.value=D.fade,w.uHurt.value=D.hurt,w.uBars.value=D.bars,this.pass(this.mFinal,null),r&&(i.endQuery(this.timer.TIME_ELAPSED_EXT),this.qry.push(r));this.qry.length&&i.getQueryParameter(this.qry[0],i.QUERY_RESULT_AVAILABLE);){let O=i.getQueryParameter(this.qry[0],i.QUERY_RESULT)/1e6;i.deleteQuery(this.qry.shift()),O>0&&O<500&&(this.gpu=this.gpu?this.gpu*.95+O*.05:O)}}};var oo=class{constructor(t){this.e=t;let e=this.W=1536,n=this.H=512;this.strip=0,this.N=12,this.rt=new tn(e,n,{type:pn,depthBuffer:!1,minFilter:ye,magFilter:ye,wrapS:_n});let i=`vec3 dirOf(vec2 u){float a=(u.x-.5)*6.28318;float v=u.y*1.15-.15;float e=sign(v)*v*v*1.5707;return vec3(sin(a)*cos(e),sin(e),-cos(a)*cos(e));}
      vec2 uvOf(vec3 d){float a=atan(d.x,-d.z);float e=asin(clamp(d.y,-1.,1.))/1.5707;float v=sign(e)*sqrt(abs(e));return vec2(a/6.28318+.5,(v+.15)/1.15);}`;this.m=new ue({depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",uniforms:{...Pt,uOpen:{value:0}},fragmentShader:`precision highp sampler3D;varying vec2 vUv;uniform sampler3D tNoise3;uniform float uTime,uStorm,uSunI,uOpen;uniform vec3 uSunDir,uSunCol;${i}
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
        c=c*T+S;gl_FragColor=vec4(c,1.-T);}`}),this.qs=new Pn,this.q=new Zt(new Gn(2,2),this.m),this.q.frustumCulled=!1,this.qs.add(this.q),this.qc=new Wn(-1,1,1,-1,0,1),this.dm=new ue({side:qe,depthWrite:!1,uniforms:{...Pt,tSky:{value:this.rt.texture},uGain:{value:1}},vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 vD;uniform sampler2D tSky,tNoise2;uniform float uFlash,uTime,uSunI,uGain;uniform vec3 uFlashPos,uSunDir,uSunCol;${i}
      void main(){vec3 d=normalize(vD);vec2 u=uvOf(d);vec4 c=texture2D(tSky,u,-8.);vec3 o=c.rgb;float s=dot(d,uSunDir);o+=uSunCol*uSunI*smoothstep(.99966,.99985,s)*60.*(1.-c.a);
        if(uFlash>.001){float k=max(dot(d,normalize(uFlashPos-cameraPosition)),0.);float n=texture2D(tNoise2,u*vec2(9.,4.)).r;o+=vec3(.55,.68,1.)*uFlash*c.a*(pow(k,14.)*2.2*(.4+n)+pow(k,3.)*.16+.02);}
        gl_FragColor=vec4(o*uGain,1.);}`}),this.dome=new Zt(new Kr(4e3,48,32),this.dm),this.dome.frustumCulled=!1,this.dome.renderOrder=-10,t.scene.add(this.dome),this.pm=new vs(t.r),this.envS=new Pn;let r=this.dome.clone();r.material=this.dm.clone(),r.material.uniforms={...this.dm.uniforms,uFlash:{value:0},uSunI:{value:0}},this.envS.add(r)}update(t){let e=this.e.r,n=t?1:this.N,i=Math.ceil(this.W/n),r=t?0:this.strip*i;this.strip=(this.strip+1)%this.N,this.rt.scissorTest=!0,this.rt.scissor.set(r,0,i,this.H),e.setRenderTarget(this.rt),e.render(this.qs,this.qc),this.rt.scissorTest=!1,e.setRenderTarget(null)}env(){let t=this.envRT;this.envRT=this.pm.fromScene(this.envS,0,.1,5e3),this.e.scene.environment=this.envRT.texture,t?.dispose()}};var ao=class{constructor(t,e,n){let i=ae?250:340,r=ae?300:400,o=(m,d,y,_)=>{let M=Math.sign(m),I=Math.abs(m);return _+M*(I*d+y*Math.pow(Math.max(0,I-.45)/.55,3.2))},a=new Float32Array((i+1)*(r+1)*3),c=0;for(let m=0;m<=r;m++)for(let d=0;d<=i;d++){let y=o(d/i*2-1,330,2500,0),_=o(m/r*2-1,420,2700,-210);a[c++]=y,a[c++]=Ke(y,_),a[c++]=_}let l=new Uint32Array(i*r*6);c=0;for(let m=0;m<r;m++)for(let d=0;d<i;d++){let y=m*(i+1)+d,_=y+i+1;l[c++]=y,l[c++]=_,l[c++]=y+1,l[c++]=_,l[c++]=_+1,l[c++]=y+1}let u=new Pe;u.setAttribute("position",new Kt(a,3)),u.setIndex(new Kt(l,1)),u.computeVertexNormals();let f=cn(new Ye({roughness:.95}),{key:"terrain",uniforms:{tRd:{value:e.d},tRn:{value:e.n},tRa:{value:e.a},tMd:{value:n.d},tMn:{value:n.n},tMa:{value:n.a}},vPars:"varying vec3 vWn;",vBegin:"vWn=normal;",fPars:`varying vec3 vWn;uniform sampler2D tRd,tRn,tRa,tMd,tMn,tMa;vec3 gN;float gR,gA,gPud,gHeat;
       
       #ifdef LITE   // phones: sample only what shows (needs explicit gradients, as it branches)
       vec3 dX,dY,wPosL;vec3 tri(sampler2D t,float s,vec3 w){vec3 p=wPosL*s,a=dX*s,b=dY*s;vec3 c=vec3(0.);float k=0.;if(w.x>.12){c+=textureGrad(t,p.zy,a.zy,b.zy).rgb*w.x;k+=w.x;}if(w.y>.12){c+=textureGrad(t,p.xz,a.xz,b.xz).rgb*w.y;k+=w.y;}if(w.z>.12){c+=textureGrad(t,p.xy,a.xy,b.xy).rgb*w.z;k+=w.z;}return c/k;}
       #else
       vec3 tri(sampler2D t,vec3 p,vec3 w){return texture2D(t,p.zy).rgb*w.x+texture2D(t,p.xz).rgb*w.y+texture2D(t,p.xy).rgb*w.z;}
       #endif`,fMap:`{vec3 n=normalize(vWn);vec3 w=pow(abs(n),vec3(5.));w/=w.x+w.y+w.z;float dist=length(wPos-cameraPosition);
        float slope=1.-n.y;float nz=texture2D(tNoise2,wPos.xz*.012).r;float rk=smoothstep(.10,.30,slope+(nz-.5)*.22);
        float farK=smoothstep(60.,320.,dist);
        vec2 mu=wPos.xz*.16;vec2 mu2=mat2(.8,.6,-.6,.8)*wPos.xz*.037;
        #ifdef LITE
        dX=dFdx(wPos);dY=dFdy(wPos);wPosL=wPos;float lK=smoothstep(130.,220.,dist),kc=max(.35+.45*farK,lK),kn=max(.5+.3*farK,lK);vec3 rc=vec3(.2),rnS=vec3(.5,.5,1.),mdS=vec3(.2),mnS=vec3(.5,.5,1.);float raS=1.,maS=1.,mdG=.5;
        if(rk>.02){rc=tri(tRd,.014,w);rnS=tri(tRn,.014,w);if(lK<.99){rc=mix(tri(tRd,.085,w),rc,kc);rnS=mix(tri(tRn,.085,w),rnS,kn);raS=mix(tri(tRa,.085,w).r,.85,lK);}else raS=.85;}
        if(rk<.98){vec2 a=dX.xz*.16,b=dY.xz*.16;mat2 q=mat2(.8,.6,-.6,.8)*.231;vec3 t=textureGrad(tMd,mu,a,b).rgb;mdG=t.g;mdS=mix(t,textureGrad(tMd,mu2,q*a,q*b).rgb,.45);mnS=textureGrad(tMn,mu,a,b).rgb;maS=textureGrad(tMa,mu,a,b).r;}
        #else
        vec3 p1=wPos*.085,p2=wPos*.014;vec3 rc=mix(tri(tRd,p1,w),tri(tRd,p2,w),.35+.45*farK),rnS=mix(tri(tRn,p1,w),tri(tRn,p2,w),.5+.3*farK),mdS=mix(texture2D(tMd,mu).rgb,texture2D(tMd,mu2).rgb,.45),mnS=mix(texture2D(tMn,mu).rgb,texture2D(tMn,mu2).rgb,.4);float raS=tri(tRa,p1,w).r,maS=texture2D(tMa,mu).r,mdG=texture2D(tMd,mu).g;
        #endif
        float rl=dot(rc,vec3(.33));rc=mix(vec3(rl),rc,.28)*vec3(.92,.96,1.06)*1.05;
        float strat=texture2D(tNoise2,vec2(wPos.y*.022+nz*.35,wPos.x*.0009)).g;rc*=.62+.72*strat;
        vec3 mc=mdS*vec3(1.0,.86,.72)*.95;
        float grass=smoothstep(.45,.62,texture2D(tNoise2,wPos.xz*.021+.4).g)*(1.-rk)*smoothstep(60.,130.,abs(wPos.x+30.)+max(0.,-wPos.z-230.));mc=mix(mc,vec3(.085,.09,.045)*(.6+.8*nz),grass*.75);
        vec3 rn=rnS*2.-1.,mn=mnS*2.-1.;
        vec3 t1=normalize(vec3(n.y,-n.x,0.)+1e-4),t2=cross(t1,n);vec3 nR=normalize(n+(t1*rn.x+t2*rn.y)*1.15);vec3 nM=normalize(n+vec3(mn.x,0.,-mn.y)*.95);
        gN=normalize(mix(nM,nR,rk));vec3 c=mix(mc,rc,rk);gA=mix(maS,raS,rk);gR=mix(.92,.88,rk);
        float snow=smoothstep(95.,240.,wPos.y+(nz-.5)*120.)*smoothstep(.62,.30,1.-gN.y);c=mix(c,vec3(.62,.68,.78),snow*.92);gR=mix(gR,.6,snow);
        // puddles & rain-wet ground
        float pn=texture2D(tNoise2,wPos.xz*.031+.7).g*.6+(1.-mdG)*.45;gPud=smoothstep(.62,.72,pn+uWet*.13)*(1.-rk)*smoothstep(.06,.015,slope)*(.35+.65*uWet);
        c*=mix(1.,.62,uWet*.8*(1.-snow));gR=mix(gR,.62,uWet*.7);c=mix(c,c*.35,gPud);gR=mix(gR,.05,gPud);gN=normalize(mix(gN,n,gPud*.92));
        if(uWet>.2&&gPud>.05&&dist<70.){vec2 q=wPos.xz*1.3;vec2 ic=floor(q),f=fract(q)-.5;float h=fract(sin(dot(ic,vec2(12.9,78.2)))*4375.5);float t=fract(uTime*1.5+h);float r=length(f+(vec2(h,fract(h*7.))-.5)*.4);gN.xz+=normalize(f+1e-3)*sin((r-t*.5)*40.)*exp(-abs(r-t*.5)*18.)*(1.-t)*.35*gPud;}
        // scorch: r=char, g=time of burn
        gHeat=0.;vec2 bq=(wPos.xz-uBurn.xy)/uBurn.zw;if(all(greaterThan(bq,vec2(0.)))&&all(lessThan(bq,vec2(1.)))){vec4 b=texture2D(tBurn,bq);float bn=texture2D(tNoise2,wPos.xz*.11).g;float ch=smoothstep(.12,.55,b.r*(.55+.9*bn));c=mix(c,vec3(.012,.010,.009),ch*.94);gR=mix(gR,.85,ch);gPud*=1.-ch;
          float age=max(uTime-b.g,0.);float c1=abs(texture2D(tNoise2,wPos.xz*.050).r-.5),c2=abs(texture2D(tNoise2,wPos.xz*.13+.3).g-.5);float cr=smoothstep(.075,.0,c1)*.9+smoothstep(.06,.0,c2)*.7;float ed=b.r*(.30+1.3*texture2D(tNoise2,wPos.xz*.035+.6).g);gHeat=smoothstep(.30,.75,ed)*exp(-age*.17)*(cr*.75+.035+.8*exp(-age*2.2))*(.7+.3*sin(uTime*3.+bn*30.));}
        diffuseColor.rgb=c;}`,fRough:"roughnessFactor=gR;",fNormal:"normal=normalize((viewMatrix*vec4(gN,0.)).xyz);",fEmis:"totalEmissiveRadiance+=vec3(5.5,1.35,.18)*gHeat;",trans:"reflectedLight.indirectDiffuse*=gA;reflectedLight.indirectSpecular*=mix(gA*mix(.45,.08,uWet),1.,gPud);reflectedLight.directSpecular*=mix(mix(.7,.22,uWet),1.,gPud);reflectedLight.indirectDiffuse*=mix(1.,.72,uWet);"});this.mesh=new Zt(u,f),this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,t.scene.add(this.mesh);let p=t.r;this.r=p,this.burn=new tn(1024,1280,{type:pn,format:Ms,depthBuffer:!1,minFilter:ye,magFilter:ye}),p.setRenderTarget(this.burn),p.setClearColor(0,0),p.clear(),p.setRenderTarget(null),Pt.tBurn.value=this.burn.texture,this.st=[];let h=this.sm=new ue({depthTest:!1,depthWrite:!1,transparent:!0,blending:Xs,blendEquation:xc,blendSrc:_s,blendDst:_s,uniforms:{uTime:Pt.uTime},vertexShader:"attribute vec4 aS;attribute float aK;varying vec2 vQ;varying float vK;void main(){vQ=position.xy;vK=aK;gl_Position=vec4((aS.xy+position.xy*aS.zw)*2.-1.,0.,1.);}",fragmentShader:"varying vec2 vQ;varying float vK;uniform float uTime;void main(){float k=smoothstep(1.,.15,length(vQ))*vK;if(k<.02)discard;gl_FragColor=vec4(k,k>.3?uTime:0.,0.,1.);}"}),g=new Ln;g.setAttribute("position",new Kt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),g.setIndex([0,1,2,0,2,3]),this.aS=new an(new Float32Array(256),4),this.aK=new an(new Float32Array(64),1),g.setAttribute("aS",this.aS),g.setAttribute("aK",this.aK),this.ig=g,this.sS=new Pn;let v=new Zt(g,h);v.frustumCulled=!1,this.sS.add(v),this.sC=new Wn(-1,1,1,-1,0,1)}scorch(t,e,n,i=1){this.st.length<64&&this.st.push([t,e,n,i])}flush(){let t=this.st.length;if(t){for(let e=0;e<t;e++){let[n,i,r,o]=this.st[e];this.aS.setXYZW(e,(n-Nn.x0)/Nn.sx,(i-Nn.z0)/Nn.sz,r/Nn.sx,r/Nn.sz),this.aK.setX(e,o)}this.aS.needsUpdate=this.aK.needsUpdate=!0,this.ig.instanceCount=t,this.st.length=0,this.r.setRenderTarget(this.burn),this.r.render(this.sS,this.sC),this.r.setRenderTarget(null)}}};function Lh(s=1024,t=16){let e=new Float32Array(s*s),n=new Float32Array(s*s),i=14,r=(c,l,u)=>{let f=Math.imul((c%t+t)%t+u*57,374761393)+Math.imul((l%i+i)%i,668265263);return f=Math.imul(f^f>>>13,1274126177),((f^f>>>16)>>>0)/4294967296};for(let c=0;c<s;c++)for(let l=0;l<s;l++){let u=l/s*i,f=c/s*t,p=Math.floor(f),h=-1,g=0;for(let v=p-2;v<=p;v++){let m=(v%2+2)%2*.5,d=Math.floor(u-m);for(let y=d-1;y<=d+1;y++){let _=(f-v-.1*(r(v,y,1)-.5))/1.95;if(_<0||_>1)continue;let M=(u-m-y-.5+.14*(r(v,y,2)-.5))/(.62*(.92+.16*r(v,y,3))),w=(_<.45?1:Math.sqrt(Math.max(0,1-Math.pow((_-.45)/.55,2.1))))-Math.abs(M);if(w<=0)continue;let R=.28+.62*_+.16*(1-M*M)-.14*Math.exp(-w*13)-.1*Math.exp(-Math.pow(M/.09,2))*-1*Jt(.1,.4,_)*(1-_*.6)+.03*Math.sin(M*24)*Jt(.3,.9,_);R>h&&(h=R,g=r(v,y,4))}}e[c*s+l]=Math.max(h,0),n[c*s+l]=g}let o=new Uint8Array(s*s*4);for(let c=0;c<s;c++)for(let l=0;l<s;l++){let u=(c*s+l)*4,f=e[c*s+(l+1)%s]-e[c*s+(l+s-1)%s],p=e[(c+1)%s*s+l]-e[(c+s-1)%s*s+l],h=9,g=-f*h,v=-p*h,m=Math.hypot(g,v,1);o[u]=(g/m*.5+.5)*255,o[u+1]=(v/m*.5+.5)*255,o[u+2]=at(e[c*s+l])*255,o[u+3]=n[c*s+l]*255}let a=new In(o,s,s,Ge);return a.wrapS=a.wrapT=_n,a.magFilter=ye,a.minFilter=on,a.generateMipmaps=!0,a.anisotropy=8,a.needsUpdate=!0,a}function Uh(){let s=document.createElement("canvas");s.width=s.height=1024;let t=s.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,1024,1024);let e=Zs(77);t.lineCap="round",t.globalCompositeOperation="lighter";let n=(r,o,a,c,l,u)=>{if(u>6||c<.5)return;let f=r,p=o,h=Math.ceil(l/9);for(let g=0;g<h;g++){let v=f+Math.cos(a)*9,m=p+Math.sin(a)*9,d=c*(1-g/h*.5);t.strokeStyle=`rgba(${Math.min(255,60+c*26)|0},0,0,.75)`,t.lineWidth=d,t.beginPath(),t.moveTo(f,p),t.lineTo(v,m),t.stroke(),f=v,p=m,a+=(e()-.5)*.34+(Math.PI/2-a)*.03,e()<.17&&n(f,p,a+(e()<.5?-1:1)*(.35+e()*.7),d*.62,l*(.35+.4*e()),u+1)}};for(let r=0;r<7;r++)n(90+r*140+e()*40,-10,Math.PI/2+(e()-.5)*.5,8.5,900+e()*200,0);for(let r of[0,1])for(let o=0;o<11;o++)n(r?1024:0,o*92+e()*40,r?Math.PI*.8:Math.PI*.2,5,330+e()*200,1);let i=new Yr(s);return i.wrapS=i.wrapT=Vs,i.anisotropy=8,i.generateMipmaps=!0,i.minFilter=on,i}var ng={skarn:{base:[.02,.018,.021],hi:[.075,.03,.022],belly:[.055,.036,.028],horn:[.045,.036,.032],mem:[.04,.01,.008],trans:[1.25,.2,.04],eye:[5.5,1.6,.12],glow:[7,1.5,.16],rough:.4,sheen:[.5,.17,.1]},ilmar:{base:[.075,.125,.19],hi:[.26,.36,.46],belly:[.4,.41,.4],horn:[.36,.3,.2],mem:[.07,.12,.18],trans:[1.15,.8,.52],eye:[.5,2.6,3.8],glow:[.35,2.2,4.6],rough:.34,sheen:[.25,.42,.55]}},Dh="varying vec3 vRest,vRestN;varying mat3 vSk;varying vec4 vInfo;varying vec2 vUvW;attribute vec4 aInfo;",js=class{constructor(t,e,n,i=1){let{head:r,geo:o}=t;this.style=ng[e];let a=this.style;this.head=r,this.group=new We,this.scale=i,this.group.scale.setScalar(i),this.bones=[],this.b={},this.rest={};for(let d of r.bones){let y=new hi;y.name=d.name;let _=new z(...d.pos);this.rest[d.name]=_,d.parent>=0?(y.position.copy(_).sub(this.rest[r.bones[d.parent].name]),this.bones[d.parent].add(y)):(y.position.copy(_),this.group.add(y)),this.bones.push(y),this.b[d.name]=y}this.group.updateMatrixWorld(!0);let c=new Si(this.bones),l=d=>({value:new z(...d)}),u=this.U={tScale:{value:n.scale},tVein:{value:n.vein},cBase:l(a.base),cHi:l(a.hi),cBelly:l(a.belly),cHorn:l(a.horn),cMem:l(a.mem),cTrans:l(a.trans),cEye:l(a.eye),cGlow:l(a.glow),cSheen:l(a.sheen),uGlow:{value:0},uBillow:{value:0},uHit:{value:0},uChar:{value:0}},f="",p="vRest=position;vRestN=normal;vInfo=aInfo;vUvW=uv;vSk=mat3(1.);",h=d=>{d.vertexShader=d.vertexShader.replace("#include <skinnormal_vertex>",`#include <skinnormal_vertex>
#ifdef USE_SKINNING
 vSkT=mat3(skinMatrix);
#endif`).replace("vSk=mat3(1.);","vSk=mat3(normalMatrix)*vSkT;").replace("#include <common>",`#include <common>
mat3 vSkT=mat3(1.);`)},g=cn(new Ye({roughness:.5}),{key:"dragonBody",uniforms:u,vPars:Dh,vBegin:p,after:h,fPars:`varying vec3 vRest,vRestN;varying mat3 vSk;varying vec4 vInfo;varying vec2 vUvW;uniform sampler2D tScale;uniform vec3 cBase,cHi,cBelly,cHorn,cEye,cGlow,cSheen;uniform float uGlow,uHit,uChar;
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
        {float fr=pow(1.-max(dot(normal,normalize(vViewPosition)),0.),4.);vec3 vw=normalize(wPos-cameraPosition);float bk=pow(max(dot(vw,uSunDir),0.),3.);reflectedLight.directSpecular+=cSheen*fr*dCav*(uAmb*2.2+uSunCol*uSunI*bk*2.6*sunHorizon(wPos));}`}),v=cn(new Ye({roughness:.5,side:Me}),{key:"dragonWing",uniforms:u,vPars:Dh+"uniform float uBillow;",vBegin:p+"{float e=aInfo.w;transformed+=normal*(uBillow*aInfo.x*1.5+e*.16*sin(uTime*9.+position.x*.9+position.z*1.3)+aInfo.x*.05*sin(uTime*5.+position.x*.5));}",after:h,fPars:"varying vec3 vRest,vRestN;varying mat3 vSk;varying vec4 vInfo;varying vec2 vUvW;uniform sampler2D tVein,tScale;uniform vec3 cMem,cTrans,cGlow;uniform float uHit,uChar;vec3 dN;float mThick,mV;",fMap:`{vec2 u=vUvW;vec2 vu=vec2(u.x*.5+vInfo.z*.31,u.y*.98);float v=texture2D(tVein,vu).r;float v2=texture2D(tVein,vu*2.7+.3).r*.5;float nz=texture2D(tNoise2,vRest.xz*.09).r,n2=texture2D(tNoise2,vRest.xz*.32).g;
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
        reflectedLight.directDiffuse+=vec3(1.,.5,.3)*uHit*.1;}`}),m=(d,y)=>{let _=new bi(d,y);return _.bind(c,new zt),_.castShadow=_.receiveShadow=!0,_.frustumCulled=!1,this.group.add(_),_};this.body=m(o.body,g),this.wing=m(o.wing,v),this.body.customDepthMaterial=this.wing.customDepthMaterial=void 0,this.pos=this.group.position,this.vel=new z(0,0,20),this.yaw=0,this.pitch=0,this.roll=0,this.yr=0,this.pr=0,this.yh=[],this.ph=[],this.phase=Math.random()*ee,this.amp=1,this.flapT=1,this.speed=22,this.jaw=0,this.jawT=0,this.glow=0,this.glowT=0,this.hover=0,this.hoverT=0,this.hit=0,this.fold=0,this.foldT=0,this.lookY=0,this.lookP=0,this.look=null,this.beat=0,this.onBeat=null,this.dead=0,this._e=new Oe(0,0,0,"YXZ"),this._v=new z,this._q=new De}R(t,e,n,i){this.b[t].rotation.set(e,n,i,"YXZ")}point(t,e,n){let i=this.b[t];return n.set(e[0],e[1],e[2]).sub(this.rest[t]),i.localToWorld(n)}mouth(t){return this.point("jaw",this.head.mouth,t)}seat(t){return this.point("neck0",this.head.seat,t)}fwd(t){let e=Math.cos(this.pitch);return t.set(Math.sin(this.yaw)*e,Math.sin(this.pitch),Math.cos(this.yaw)*e)}steer(t,e,n,i=1){let r=this._v.copy(t).sub(this.pos),o=Math.atan2(r.x,r.z),a=at(Math.atan2(r.y,Math.hypot(r.x,r.z)),-.8,.7),c=Ze(this.yaw,o),l=.62*i;this.yr=Tt(this.yr,at(c*1.3,-l,l),2.2,n),this.yaw+=this.yr*n,this.pr=Tt(this.pr,at((a-this.pitch)*1.5,-.5*i,.5*i),2.4,n),this.pitch+=this.pr*n,this.speed=Tt(this.speed,e,.8,n),this.fwd(this.vel).multiplyScalar(this.speed),this.pos.addScaledVector(this.vel,n)}update(t,e){let n=this,i=Jt(-.15,.35,n.pitch);n.hover=Tt(n.hover,n.hoverT,1.6,t),n.fold=Tt(n.fold,n.foldT,2.2,t),n.jaw=Tt(n.jaw,n.jawT,7,t),n.glow=Tt(n.glow,n.glowT,n.glowT>n.glow?1.8:3.2,t),n.hit=Math.max(0,n.hit-t*2.5),n.amp=Tt(n.amp,n.flapT,1.1,t);let r=(.4+.1*i+.17*n.hover)*ee*(1-.35*n.fold),o=n.phase,a=1+.42*Math.cos(n.phase-.35);n.phase+=r*a*t;let c=n.phase;Math.floor((c-.2)/ee)!==Math.floor((o-.2)/ee)&&n.amp>.35&&(n.beat=1,n.onBeat&&n.onBeat(n)),n.beat=Math.max(0,n.beat-t*1.8);let l=n.amp*(1-.8*n.fold),u=Math.cos(c),f=Math.cos(c-.62),p=Math.cos(c-1.15),h=Math.cos(c-1.7),g=Jt(-.2,1,Math.sin(c)),v=Math.max(0,Math.sin(c)),m=Math.max(0,-Math.sin(c))*l;n.roll=Tt(n.roll,at(-n.yr*1.55,-1.05,1.05),2.6,t),n._e.set(-n.pitch-.62*n.hover,n.yaw,n.roll,"YXZ"),n.group.quaternion.setFromEuler(n._e),n.dead&&(n._e.set(-n.pitch,n.yaw,n.deadRoll,"YXZ"),n.group.quaternion.setFromEuler(n._e)),n.b.root.position.set(0,n.rest.root.y-1.25*Math.cos(c-.5)*l*(.8+.5*n.hover)*.75,0),n.R("root",.045*Math.sin(c-.3)*l,0,0);let d=1-l,y=n.fold;for(let[S,b]of[["L",1],["R",-1]]){let D=n.roll*b*.1,O=.1+.62*u*l+.1*d+D+.05*d*Math.sin(e*.9)+.25*n.hover*u*l,k=.1+.2*m+.95*y-.12*n.hover,q=-.1*Math.sin(c)*l-.3*n.hover*Math.sin(c)*l;n.R("shoulder"+S,q,k*b,O*b),n.R("elbow"+S,0,(-.1-.42*m-1.55*y)*b,(-.1+.34*f*l-.16*d)*b),n.R("wrist"+S,.04*p*l,(.08+.5*m+1.75*y)*b,(-.1+.42*p*l-.1*d)*b);for(let U=0;U<4;U++){let F=(U-1.2)*.05,N=y*(-.12+.3*(3-U)/3)+m*.05*(3-U),K=.1+.04*U;n.R(`f${U}0${S}`,0,(-F*.6+N)*b,(K*h*l*1.1-.03*d)*b),n.R(`f${U}1${S}`,0,N*.5*b,(.2*Math.cos(c-1.75-.1*U)*l+.05*d-.05)*b),n.R(`f${U}2${S}`,0,0,(.24*Math.cos(c-2.15-.1*U)*l+.09*d-.05)*b)}let P=.07*Math.sin(e*1.3+b);n.R("hip"+S,lt(1.38,.25,n.hover)+P*.6+.07*Math.sin(c-1)*l,0,lt(-.1,.08,n.hover)*b),n.R("knee"+S,lt(-.38,.15,n.hover),0,0),n.R("ankle"+S,lt(-.22,-.15,n.hover)-P,0,0),n.R("foot"+S,lt(.95,.45,n.hover)+.08*Math.sin(c-1.6)*l,0,0),n.R("toe"+S,lt(.35,.55,n.hover),0,0)}n.U.uBillow.value=Tt(n.U.uBillow.value,(.75*v-.45*Math.max(0,-Math.sin(c)))*l+.35*d*(1-y)-.3*y,9,t),n.yh.unshift(n.yaw),n.ph.unshift(n.pitch);let _=Math.ceil(1.9/Math.max(t,.004));n.yh.length>_&&(n.yh.length=_,n.ph.length=_);let M=(S,b)=>S[Math.min(S.length-1,Math.floor(b/Math.max(t,.004)))];n.R("pelvis",.05*Math.sin(c-1)*l+.1*n.hover,0,0),n.R("chest",-.05*Math.sin(c-.6)*l+.05*n.hover,0,0);for(let S=0;S<12;S++){let b=.12*S,D=.12*(S+1),O=at(Ze(M(n.yh,b),M(n.yh,D)),-.2,.2),k=at(M(n.ph,D)-M(n.ph,b),-.15,.15);n.R("tail"+S,-k*.9+.052*Math.sin(c-1.5-.42*S)*(.35+l)*(1+S*.05)+.045*n.hover*(S<6?1.2:-.8),O*.95+.035*Math.sin(e*.8-.45*S)*(1+S*.08),0)}let I=n.yr*.55,w=0;if(n.look){let S=n._v.copy(n.look);n.b.neck0.getWorldPosition(n._w||(n._w=new z)),S.sub(n._w),S.applyQuaternion(n._q.copy(n.group.quaternion).invert()),I=at(Math.atan2(S.x,S.z),-1.75,1.75),w=at(-Math.atan2(S.y,Math.hypot(S.x,S.z)),-1.2,1.35)}n.lookY=Tt(n.lookY,I,2.6,t),n.lookP=Tt(n.lookP,w,2.6,t);let R=-.035*Math.cos(c-.5)*l,T=[-.2,-.1,0,.08,.12,.1];for(let S=0;S<6;S++)n.R("neck"+S,n.lookP*.125+T[S]*(1-.3*n.hover)*.9+R*.6+.016*Math.sin(e*1.1-S*.6)-n.jaw*.02,n.lookY*.135+.02*Math.sin(e*.7-S*.5),0);n.R("head",n.lookP*.22-.04-n.jaw*.12,n.lookY*.19,n.lookY*-.12),n.R("jaw",.04+n.jaw*.62+.015*Math.sin(e*2.1),0,0),n.U.uGlow.value=n.glow*(.85+.15*Math.sin(e*23)*Math.sin(e*17.3)),n.U.uHit.value=n.hit,n.group.updateMatrixWorld(!0)}};var Ae={x:0,z:34,y:73,r:7.6};var Es=[-58,-47,-33,-22,22,33,47,58],ln=class{constructor(){this.p=[],this.n=[],this.a=[],this.i=[]}v(t,e,n){return this.p.push(...t),this.n.push(...e),this.a.push(...n),this.p.length/3-1}quad(t,e,n,i,r,o){let a=[t,e,n,i].map(c=>this.v(c,r,o));this.i.push(a[0],a[1],a[2],a[0],a[2],a[3])}box(t,e,n,i,r,o,a={}){let{ry:c=0,tx:l=1,tz:u=1,inf:f=[1,0,0,Math.random()]}=a,p=Math.cos(c),h=Math.sin(c),g=i/2,v=r/2,m=o/2,d=(_,M,I)=>{let w=M>0?1:0;return _*=g*(w?l:1),I*=m*(w?u:1),[t+_*p+I*h,e+M*v,n-_*h+I*p]},y=(_,M,I)=>[_*p+I*h,M,-_*h+I*p];this.quad(d(-1,-1,1),d(1,-1,1),d(1,1,1),d(-1,1,1),y(0,0,1),f),this.quad(d(1,-1,-1),d(-1,-1,-1),d(-1,1,-1),d(1,1,-1),y(0,0,-1),f),this.quad(d(1,-1,1),d(1,-1,-1),d(1,1,-1),d(1,1,1),y(1,0,0),f),this.quad(d(-1,-1,-1),d(-1,-1,1),d(-1,1,1),d(-1,1,-1),y(-1,0,0),f),this.quad(d(-1,1,1),d(1,1,1),d(1,1,-1),d(-1,1,-1),[0,1,0],f),this.quad(d(-1,-1,-1),d(1,-1,-1),d(1,-1,1),d(-1,-1,1),[0,-1,0],f)}cyl(t,e,n,i,r,o,a={}){let{seg:c=28,cap:l=!0,inf:u=[1,0,0,0],flute:f=0}=a,p=this.p.length/3,h=(r-o)/(i-n||1);for(let g=0;g<=c;g++){let v=g/c*ee,m=Math.cos(v),d=Math.sin(v),y=1+f*Math.cos(v*8),_=[m,h,d],M=Math.hypot(..._);this.v([t+m*r*y,n,e+d*r*y],_.map(I=>I/M),u),this.v([t+m*o*y,i,e+d*o*y],_.map(I=>I/M),u)}for(let g=0;g<c;g++){let v=p+g*2;this.i.push(v,v+1,v+2,v+2,v+1,v+3)}if(l&&o>.05){let g=this.v([t,i,e],[0,1,0],u);for(let v=0;v<=c;v++){let m=v/c*ee;this.v([t+Math.cos(m)*o,i,e+Math.sin(m)*o],[0,1,0],u)}for(let v=0;v<c;v++)this.i.push(g,g+2+v,g+1+v)}if(l&&r>o+0||a.under){let g=this.v([t,n,e],[0,-1,0],u);for(let v=0;v<=c;v++){let m=v/c*ee;this.v([t+Math.cos(m)*r,n,e+Math.sin(m)*r],[0,-1,0],u)}for(let v=0;v<c;v++)this.i.push(g,g+1+v,g+2+v)}}geo(){let t=new Pe;return t.setAttribute("position",new Se(this.p,3)),t.setAttribute("normal",new Se(this.n,3)),t.setAttribute("aInfo",new Se(this.a,4)),t.setIndex(this.i),t}};function Gi(s,t={}){return cn(new Ye({roughness:.8,metalness:0}),{key:"tri"+(t.key||""),uniforms:{tD:{value:s.d},tN:{value:s.n},tA:{value:s.a},...t.uniforms||{}},vPars:"attribute vec4 aInfo;varying vec4 vI;varying vec3 vLp,vWn;"+(t.vPars||""),vBegin:(t.local?"vLp=position;vWn=normal;":"vLp=(modelMatrix*vec4(position,1.)).xyz;vWn=mat3(modelMatrix)*normal;")+"vI=aInfo;"+(t.vBegin||""),fPars:`varying vec4 vI;varying vec3 vLp,vWn;uniform sampler2D tD,tN,tA;vec3 gN;float gR,gA;vec3 gE;${t.local?"uniform mat3 normalMatrix;":""}`+(t.fPars||""),fMap:`{vec3 n=normalize(vWn);vec3 w=pow(abs(n),vec3(8.));w/=w.x+w.y+w.z;vec3 p=vLp*${(t.scale||.2).toFixed(3)};${t.swap?"p=p.zyx;w=w.zyx;n=n.zyx;":""}
      vec2 ua=p.zy,ub=p.xz,uc=p.xy;vec3 c=texture2D(tD,ua).rgb*w.x+texture2D(tD,ub).rgb*w.y+texture2D(tD,uc).rgb*w.z;vec3 na=texture2D(tN,ua).rgb*2.-1.,nb=texture2D(tN,ub).rgb*2.-1.,nc=texture2D(tN,uc).rgb*2.-1.;
      vec3 a=texture2D(tA,ua).rgb*w.x+texture2D(tA,ub).rgb*w.y+texture2D(tA,uc).rgb*w.z;gA=a.r;gR=a.g;gE=vec3(0.);
      gN=normalize(n+(vec3(0.,na.y,na.x)*w.x+vec3(nb.x,0.,-nb.y)*w.y+vec3(nc.x,nc.y,0.)*w.z)*${(t.bump||1).toFixed(2)});${t.swap?"gN=gN.zyx;n=n.zyx;":""}
      float m1=texture2D(tNoise2,vLp.xz*.021+vLp.y*.017).r,m2=texture2D(tNoise2,vec2(vLp.x+vLp.z,vLp.y*.11)*.13).g;${t.color||""}
      vec2 bq=(wPos.xz-uBurn.xy)/uBurn.zw;if(all(greaterThan(bq,vec2(0.)))&&all(lessThan(bq,vec2(1.)))){float ch=smoothstep(.15,.6,texture2D(tBurn,bq).r)*${(t.burn??.75).toFixed(2)};c*=1.-ch*.85;}
      c*=mix(1.,.7,uWet);gR=mix(gR,.32,uWet*.6);diffuseColor.rgb=c;}`,fRough:"roughnessFactor=gR;"+(t.fRough||""),fNormal:t.local?"normal=normalize(normalMatrix*gN);":"normal=normalize((viewMatrix*vec4(gN,0.)).xyz);",fEmis:"totalEmissiveRadiance+=gE;",trans:"reflectedLight.indirectDiffuse*=gA;reflectedLight.indirectSpecular*=gA*gA;",after:t.after})}var co=class{constructor(t,e){this.group=new We,t.scene.add(this.group);let n=Zs(5),i=new ln,r=new ln,o=new ln,a=new ln;this.fires=[],this.stand=[];let c=()=>[1,0,0,n()],l=[1,1,1,0],u=[1,.5,0,0],f=[1,.25,0,0],p=(P,U,F,N,K=2.2,Q=.35,ht=!1)=>{i.box(P,U,F,Q,K,.3,{ry:N,inf:ht?l:f}),i.box(P,U-K/2-.18,F,Q+.7,.3,.55,{ry:N,inf:c()}),i.box(P,U+K/2+.2,F,Q+.7,.36,.55,{ry:N,inf:c()})},h=(P,U,F,N,K,Q)=>{let ht=Math.hypot(F-P,N-U),bt=Math.round(ht/2.5),ct=-Math.atan2(N-U,F-P);for(let W=0;W<bt;W++){let et=(W+.5)/bt,rt=lt(P,F,et),it=lt(U,N,et)+Q;i.box(rt,K+1,it,1.45,2,.85,{ry:ct,inf:c()}),i.box(rt,K+2.08,it,1.62,.22,1.05,{ry:ct,inf:c()})}i.box((P+F)/2,K+.45,(U+N)/2+Q,ht,.9,.8,{ry:ct,inf:c()})},g=(P,U,F,N,K,Q={})=>{i.cyl(P,U,N-8,N+4,F*1.32,F*1.06),i.cyl(P,U,N+4,K,F*1.06,F*.98);for(let ct of[N+4,lt(N,K,.55),K-2.6])i.cyl(P,U,ct-.22,ct+.28,F*1.1,F*1.1);let ht=Math.round(F*5);for(let ct=0;ct<ht;ct++){let W=ct/ht*ee;i.box(P+Math.cos(W)*(F+.45),K-.9,U+Math.sin(W)*(F+.45),.55,1.7,1.3,{ry:-W+Math.PI/2,tz:1,inf:c()})}i.cyl(P,U,K,K+.6,F+1.05,F+1.05,{under:!0});let bt=Math.round(F*2.3);if(!Q.noMerlon)for(let ct=0;ct<bt;ct++){let W=ct/bt*ee;i.box(P+Math.cos(W)*(F+.6),K+1.6,U+Math.sin(W)*(F+.6),1.35,2.1,.75,{ry:-W+Math.PI/2,inf:c()}),i.box(P+Math.cos(W)*(F+.6),K+2.75,U+Math.sin(W)*(F+.6),1.5,.2,.95,{ry:-W+Math.PI/2,inf:c()})}if(!Q.noMerlon)for(let ct=0;ct<bt;ct++){let W=(ct+.5)/bt*ee;i.box(P+Math.cos(W)*(F+.6),K+.95,U+Math.sin(W)*(F+.6),1.5,.8,.6,{ry:-W+Math.PI/2,inf:c()})}for(let ct=0;ct<(Q.win??3);ct++)for(let W=0;W<5;W++){let et=-Math.PI/2+(W-2)*.75+ct%2*.3,rt=lt(N+8,K-6,(ct+.5)/(Q.win??3));p(P+Math.cos(et)*(F*1.01),rt,U+Math.sin(et)*(F*1.01),-et+Math.PI/2,2.1,.42,n()<.45)}if(Q.roof){let ct=K+.6;i.cyl(P,U,ct,ct+3.6,F*.8,F*.78);for(let W=0;W<8;W++){let et=W/8*ee;p(P+Math.cos(et)*F*.79,ct+2,U+Math.sin(et)*F*.79,-et+Math.PI/2,1.9,.6,!0)}r.cyl(P,U,ct+3.4,ct+3.4+Q.roof,F*1.08,.12,{seg:24,under:!0}),r.cyl(P,U,ct+3.1,ct+3.5,F*1.14,F*1.08,{seg:24,under:!0}),i.cyl(P,U,ct+3+Q.roof,ct+5+Q.roof,.14,.05,{seg:6,inf:u}),i.cyl(P,U,ct+3.4+Q.roof,ct+3.9+Q.roof,.34,.34,{seg:8,inf:u,under:!0}),this.flags.push([P,ct+5+Q.roof,U])}};this.flags=[];let v=(P,U)=>{let F=(P+U)/2,N=Math.abs(U-P);i.box(F,11,.2,N,28,6.2,{inf:c()}),i.box(F,5,-3.4,N,14,2.4,{tz:.1,inf:c()}),i.box(F,20.6,-3.1,N,.5,.5,{inf:c()}),i.box(F,13.5,-2.98,N,.35,.4,{inf:c()}),i.box(F,24.3,-3.35,N,1.8,1.7,{inf:c()});for(let K=P+.8;K<U;K+=1.5)i.box(K,22.8,-3.45,.55,1.5,1.2,{inf:c()});h(P,-3.75,U,-3.75,25.2,0),i.box(F,25.5,3,N,.7,.4,{inf:c()});for(let K=P+7;K<U-3;K+=13)i.box(K,9,-4.1,2.2,22,2.6,{tz:.35,inf:c()}),i.box(K,20.2,-3.6,2.5,.5,1.6,{inf:c()});for(let K=P+3.4;K<U-2;K+=6.5)p(K,17,-2.95,0,2.4,.36,!1)};v(-88,-16),v(16,88);for(let P of[1,-1])g(P*42,-1.5,6.4,5,32,{roof:13}),g(P*74,-1,6.8,6,35,{roof:14}),g(P*12.5,-3,6.2,5,33.5,{win:3});i.box(0,24.5,-.5,15,9.5,9.5,{inf:c()}),h(-6.5,-5.4,6.5,-5.4,29.2,0),i.box(0,28.6,-5,14,1.2,1.2,{inf:c()});for(let P=0;P<=14;P++){let U=P/14*Math.PI,F=5.1;i.box(Math.cos(U)*F,14.6+Math.sin(U)*F*1.05,-5.35,1.15,1.7,1,{ry:0,inf:c()})}for(let P=0;P<9;P++){let U=-6+P*1.5,F=14.6+Math.sqrt(Math.max(0,27-U*U))*1.02;i.box(U,(F+20.5)/2,-4.4,1.6,Math.max(.2,20.5-F),1.4,{inf:c()})}for(let P of[1,-1])i.box(P*5.9,9.5,-5.2,1.8,11.5,1.5,{inf:c()});o.box(0,10.5,-2.2,10.6,19,.6,{inf:[1,0,0,0]});for(let P=0;P<8;P++)i.box(-4.6+P*1.31,11.5,-3.3,.22,17,.22,{inf:f});for(let P=0;P<8;P++)i.box(0,5.5+P*1.7,-3.3,10,.2,.2,{inf:f});i.box(0,25,-5.5,4.2,4.2,.5,{ry:0,inf:c()}),i.cyl(0,-5.6,23.2,26.8,.18,.18,{inf:u}),i.box(0,25,-5.9,.5,3.4,.25,{inf:u}),i.box(0,25.6,-5.9,2.4,.4,.25,{inf:u}),i.box(0,24.4,-5.9,1.3,.4,.25,{inf:u}),i.box(0,8,66,96,20,44,{inf:c()});for(let P=-44;P<=44;P+=8)i.box(P,9,43.6,2,19,2,{tz:.5,inf:c()});h(-47,44.2,47,44.2,18,0),i.box(0,30,72,40,26,24,{inf:c()});for(let P=0;P<7;P++){let U=-18+P*6;if(i.box(U,29,59.2,1.6,24,2.4,{tz:.4,inf:c()}),P<6){let F=U+3;i.box(F,32,59.9,2.3,9,.3,{inf:l}),i.box(F,36.9,59.8,1.6,1.2,.3,{inf:l});for(let N of[-1,0,1])i.box(F+N*.75,32,59.7,.12,9.4,.3,{inf:c()});i.box(F,32,59.7,2.4,.14,.3,{inf:c()}),i.box(F,27.3,59.5,3,.4,1,{inf:c()})}}{let P=[[-21,43,59],[21,43,59],[21,43,85],[-21,43,85]],U=[-21,58,72],F=[21,58,72],N=[0,.655,-.755],K=[0,.655,.755];r.quad(P[1],P[0],U,F,N,[1,0,0,0]),r.quad(P[3],P[2],F,U,K,[1,0,0,0]);for(let Q of[-20,20]){i.v;let ht=i.v([Q,43,60],[Math.sign(Q),0,0],c()),bt=i.v([Q,43,84],[Math.sign(Q),0,0],c()),ct=i.v([Q,57,72],[Math.sign(Q),0,0],c());Q>0?i.i.push(ht,ct,bt):i.i.push(ht,bt,ct)}}h(-20,59,20,59,43,0),g(-25,60,5.6,18,52,{roof:17,win:4}),g(25,60,5.6,18,52,{roof:17,win:4}),g(-40,56,5,18,38,{roof:12}),g(40,56,5,18,38,{roof:12}),g(-14,86,6,18,66,{roof:20,win:5}),g(14,86,6,18,60,{roof:20,win:5});for(let P of[1,-1]){i.box(P*62,12,30,16,16,24,{inf:c()});let U=[P*.6,.8,0];r.box(P*62,22.6,30,18,6,26,{tx:.05,inf:[1,0,0,0]})}let m=Ae.x,d=Ae.z,y=Ae.y;i.cyl(m,d,-2,14,9.6,7.2),i.cyl(m,d,14,62,7,5,{flute:.035,seg:48}),i.cyl(m,d,62,70.5,5,8.2,{seg:48}),i.cyl(m,d,70.5,y,8.5,8.5,{seg:48,under:!0});for(let P of[14,26,38,50,61])i.cyl(m,d,P-.3,P+.4,lt(7.5,5.5,(P-14)/47),lt(7.5,5.5,(P-14)/47),{under:!0});for(let P=0;P<8;P++){let U=P/8*ee+.39;for(let F=0;F<4;F++){let N=20+F*12,K=lt(7,5,(N-14)/48);p(m+Math.cos(U)*K,N,d+Math.sin(U)*K,-U+Math.PI/2,3,.5,n()<.6)}for(let F=0;F<5;F++)i.box(m+Math.cos(U)*(5.2+F*.75),62.8+F*1.6,d+Math.sin(U)*(5.2+F*.75),.6,2.6,1.4,{ry:-U,inf:c()})}for(let P=0;P<26;P++){let U=P/26*ee;i.box(m+Math.cos(U)*8.1,y+.42,d+Math.sin(U)*8.1,1.4,.84,.6,{ry:-U+Math.PI/2,inf:c()})}i.cyl(m,d,y+.84,y+.98,8.5,8.5,{cap:!1,seg:48});for(let P=0;P<6;P++){let U=(P+.5)/6*ee+Math.PI/2;if(Math.sin(U)<-.6)continue;let F=m+Math.cos(U)*8.1,N=d+Math.sin(U)*8.1;i.box(F,y+2.6,N,.9,5.2,.9,{ry:-U,tx:.7,tz:.7,inf:c()}),i.cyl(F,N,y+5.1,y+7.6,.5,.02,{seg:8}),i.cyl(F,N,y+7.4,y+8.2,.08,.02,{seg:6,inf:u})}for(let P=0;P<3;P++)i.cyl(m,d,y+.005+P*.004,y+.02+P*.004,[5.6,5.3,2.4][P],[5.6,5.3,2.4][P],{seg:48,inf:P%2?c():u});for(let P of[-82,-66,-50,-34,-20,20,34,50,66,82])this.fires.push([P,26.8,.8,1]);for(let P of[1,-1])this.fires.push([P*12.5,35.2,-3,1.5]),this.fires.push([P*7.4,13,-7.4,1.1]),this.fires.push([P*6,y+1.5,d+3,.8]);for(let[P,U,F,N]of this.fires)i.cyl(P,F,U-1.2,U-.4,.18*N,.3*N,{seg:8,inf:f}),i.cyl(P,F,U-.45,U,.35*N,.7*N,{seg:10,inf:f});for(let P=0;P<90;P++){let U=-80+n()*160,F=-6.2-n()*3;if(Math.abs(U)<9)continue;let N=.4+n()*1.3;i.box(U,Bt(U,F)+N*.2,F,N*1.4,N,N,{ry:n()*3,tx:.7,tz:.8,inf:c()})}let _=Gi(e.stone,{key:"stone",scale:.155,bump:1.15,color:`float ty=vI.y;float l=dot(c,vec3(.33));c=mix(vec3(l),c,.45)*vec3(1.42,1.43,1.47);c=pow(c,vec3(.86));c*=.80+.34*m1;c*=mix(1.,.55+.6*m2,.55);
       c*=mix(vec3(.55,.56,.50),vec3(1.),smoothstep(2.,15.,vLp.y+m1*8.));c=min(c,vec3(.86));gR=.55+.35*gR;
       if(ty>.9){float f=.85+.15*sin(uTime*7.+vLp.x*3.1)*sin(uTime*4.3+vLp.y);c=vec3(.1,.05,.02);gE=vec3(3.4,1.45,.38)*f*(.6+.6*m2);gR=.3;}else if(ty>.4){c=vec3(.75,.50,.18);gR=.3;}else if(ty>.2){c=vec3(.022);gR=.7;}`}),M=(P,U)=>{let F=new Zt(P.geo(),U);return F.castShadow=F.receiveShadow=!0,this.group.add(F),F};M(i,_),M(r,Gi(e.slate,{key:"slate",scale:.17,bump:1.2,color:"c*=vec3(.42,.50,.66)*(.7+.6*m1);gR*=.8;"})),M(o,Gi(e.wood,{key:"wood",scale:.22,color:"c*=.9;"})),this.ladders=new We;let I=new ln;for(let P of Es){let U=Bt(P,-9)-.3;for(let F of[-.5,.5])for(let K=0;K<10;K++){let Q=(K+.5)/10;I.box(P+F,lt(U,26.2,Q),lt(-9,-4.6,Q),.16,(26.2-U)/10*1.06,.2,{inf:[1,0,0,0]})}for(let F=0;F<30;F++){let N=(F+.5)/30;I.box(P,lt(U,26.2,N),lt(-9,-4.6,N),1.1,.1,.12,{inf:[1,0,0,0]})}}this.ladder=M(I,Gi(e.wood,{key:"wood",scale:.22,color:"c*=.9;"})),this.ladder.visible=!1;let w=cn(new Ye({roughness:.85,side:Me}),{key:"banner",vPars:"attribute vec4 aB;varying vec2 vB;varying float vK;",vBegin:"{vB=uv;vK=aB.w;float free=aB.w>.5?uv.x:1.-uv.y;float t=uTime*(aB.w>.5?7.:2.2)+aB.x*3.;float a=free*free*(aB.w>.5?.55:.8);transformed+=vec3(aB.w>.5?0.:sin(t*.7+uv.y*5.)*.22*free,aB.w>.5?sin(t+uv.x*8.)*.3*free-free*free*.6:0.,sin(t+uv.y*4.+uv.x*(aB.w>.5?9.:3.))*a);}",fPars:"varying vec2 vB;varying float vK;",fMap:"{vec2 q=vB;vec3 c=mix(vec3(.055,.13,.30),vec3(.75,.76,.80),step(abs(q.x-.5),.27));vec2 e=vec2((q.x-.5)*1.,(q.y-.62)*(vK>.5?.5:3.2));float flame=length(e*vec2(1.6,1.)+vec2(.0,.02))-.13+.05*sin(atan(e.x,e.y)*6.);if(vK<.5&&flame<0.)c=vec3(.80,.52,.14);if(vK<.5&&abs(length(e*vec2(1.6,1.))-.24)<.018)c=vec3(.80,.52,.14);if(abs(q.x-.5)>.44)c=vec3(.70,.46,.14);if(vK<.5&&q.y<.12*abs(sin(q.x*9.42+1.57))*1.2)discard;diffuseColor.rgb=c*mix(1.,.6,uWet);}",trans:"reflectedLight.directDiffuse+=diffuseColor.rgb*uSunCol*uSunI*max(-dot(normal,(viewMatrix*vec4(uSunDir,0.)).xyz),0.)*.5;"}),R=[],T=[],S=[],b=[],D=[],O=(P,U,F,N,K,Q)=>{let ht=R.length/3,bt=Math.random()*9,ct=Q?12:4,W=Q?3:14;for(let et=0;et<=W;et++)for(let rt=0;rt<=ct;rt++){let it=rt/ct,Mt=et/W;R.push(Q?P+it*N:P+(it-.5)*N,U-K*(1-Mt)*(Q?1-it*.8:1)-(Q?K*.4*it*0:0),F),T.push(0,0,-1),S.push(it,Mt),b.push(bt,0,0,Q?1:0)}for(let et=0;et<W;et++)for(let rt=0;rt<ct;rt++){let it=ht+et*(ct+1)+rt,Mt=it+ct+1;D.push(it,Mt,it+1,Mt,Mt+1,it+1)}};for(let P of[1,-1]){for(let U of[26,53,64])O(P*U,20.2,-4.9,3.4,11,0);O(P*12.5,27,-10.1,3.6,14,0),O(P*42,24,-8.8,3.2,11,0),O(P*11,41,58,3,13,0)}for(let[P,U,F]of this.flags)O(P,U,F,4.6,1.7,1);let k=new Pe;k.setAttribute("position",new Se(R,3)),k.setAttribute("normal",new Se(T,3)),k.setAttribute("uv",new Se(S,2)),k.setAttribute("aB",new Se(b,4)),k.setIndex(D);let q=new Zt(k,w);q.receiveShadow=!0,q.castShadow=!0,q.frustumCulled=!1,this.group.add(q),this.group.traverse(P=>{P.isMesh&&(P.frustumCulled=!1)}),this.B=ln}};var Ts=16384,lo=class{constructor(t){this.e=t;let e=this.g=new Ln;e.setAttribute("position",new Kt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),e.setIndex([0,1,2,0,2,3]);let n=l=>{let u=new an(new Float32Array(Ts*l),l);return u.setUsage(Ei),u};this.a=n(4),this.b=n(4),this.c=n(4),this.d=n(4);for(let l=0;l<Ts;l++)this.a.array[l*4+3]=-1e4;e.setAttribute("a",this.a),e.setAttribute("b",this.b),e.setAttribute("c",this.c),e.setAttribute("d",this.d),e.instanceCount=Ts,this.head=0,this.from=0,this.dirty=0;let i=l=>`attribute vec4 a,b,c,d;uniform float uTime;varying vec2 vQ;varying vec4 vM;varying vec3 vC;varying float vZ;varying float vF;uniform vec3 uWind;uniform float uAsp;
      // a: pos,birth  b: vel,life  c: size0,size1,type,seed  d: colour,drag
      void main(){float t=(uTime-a.w)/b.w;float ty=c.z;bool mine=${l?"(ty<2.5||ty>5.5)":"(ty>2.5&&ty<5.5)"};if(t<0.||t>=1.||!mine){gl_Position=vec4(2.,2.,2.,1.);return;}
        float s=t*b.w;float k=max(d.w,.01);float dr=(1.-exp(-k*s))/k;vec3 p=a.xyz+b.xyz*dr;float sd=c.w*37.;
        float grav=ty<.5?3.2:ty<1.5?1.7:ty<2.5?-.4:ty<3.5?-9.8:ty<4.5?1.2:ty<5.5?.3:0.;p.y+=grav*(ty<3.5&&ty>2.5?s*s*.5:s*s*.5/(1.+s*.6));
        float tb=ty<2.5?.55:ty<3.5?.05:1.1;p+=vec3(sin(s*1.7+sd),sin(s*1.3+sd*1.7)*.5,cos(s*1.5+sd*2.3))*tb*s*(ty<4.5&&ty>3.5?1.3:.8);p+=uWind*s*(ty<1.5||ty>5.5?.9:ty>3.5?1.:.15)*min(s*.4,1.);
        vec4 mv=viewMatrix*vec4(p,1.);float sz=mix(c.x,c.y,ty<.5?1.-pow(1.-t,2.2):ty<2.5||ty>5.5?1.-pow(1.-t,2.):t);vec2 q=position.xy;
        if(ty>2.5&&ty<4.5){vec3 v=b.xyz*exp(-k*s)+vec3(0.,ty<3.5?-9.8*s:1.2,0.)+vec3(cos(s*1.7+sd),0.,sin(s*1.5+sd))*tb*1.7;vec3 vv=(viewMatrix*vec4(v,0.)).xyz;float l=length(vv.xy);vec2 dn=l>.01?vv.xy/l:vec2(0.,1.);float st=sz+l*(ty<3.5?.022:.012);mv.xy+=dn*q.y*st+vec2(-dn.y,dn.x)*q.x*sz;}
        else{float r=sd+s*(fract(sd)-.5)*(ty<.5?2.2:.7);mv.xy+=mat2(cos(r),sin(r),-sin(r),cos(r))*q*sz;}
        vQ=q;vM=vec4(t,ty,c.w,sz);vC=d.rgb;vZ=-mv.z;vF=exp(-vZ*.0011);gl_Position=projectionMatrix*mv;}`,r={...Pt,uWind:{value:new z(1.6,0,1.2)},tDepth:t.U.tDepth,uNF:t.U.uNF,uHalf:{value:new Ft}};this.U=r;let o={transparent:!0,depthWrite:!1,blending:Xs,blendSrc:_s,blendDst:Hs,blendEquation:ii};this.mS=new ue({...o,depthTest:!1,uniforms:r,vertexShader:i(!0),fragmentShader:`varying vec2 vQ;varying vec4 vM;varying vec3 vC;varying float vZ,vF;uniform sampler2D tDepth,tNoise2;uniform vec2 uNF,uHalf;uniform float uTime,uSunI,uFlash,uStorm;uniform vec3 uSunCol,uAmb,uSunDir;uniform vec4 uLPos[6];uniform vec3 uLCol[6];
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
        gl_FragColor=vec4(vC*max(a,0.)*vF,0.);}`});let a=new Zt(e,this.mS),c=new Zt(e,this.mH);a.frustumCulled=c.frustumCulled=!1,c.renderOrder=20,t.fx.add(a),t.scene.add(c)}emit(t,e,n,i,r,o,a,c,l,u,f=1,p=1,h=1,g=.8){let v=this.head,m=v*4;this.head=(v+1)%Ts,this.dirty++;let d=this.a.array,y=this.b.array,_=this.c.array,M=this.d.array;d[m]=e,d[m+1]=n,d[m+2]=i,d[m+3]=Pt.uTime.value-(this.back||0),y[m]=r,y[m+1]=o,y[m+2]=a,y[m+3]=c,_[m]=l,_[m+1]=u,_[m+2]=t,_[m+3]=Math.random(),M[m]=f,M[m+1]=p,M[m+2]=h,M[m+3]=g}burst(t,e,n,i,r,o,a,c,{up:l=0,drag:u=1,spread:f=.3,flat:p=1}={}){for(let h=0;h<n;h++){let g=Math.random()*ee,v=Math.random()*2-1,m=Math.sqrt(1-v*v),d=i*(.35+.65*Math.random()),y=Math.cos(g)*m,_=v*p,M=Math.sin(g)*m;this.emit(t,e.x+y*f,e.y+Math.abs(_)*f,e.z+M*f,y*d,_*d+l*(.5+Math.random()),M*d,r*(.6+.6*Math.random()),o*(.7+.6*Math.random()),a*(.7+.6*Math.random()),c[0],c[1],c[2],u)}}flush(){if(this.U.uHalf.value.set(this.e.fxr.width,this.e.fxr.height),!this.dirty)return;let t=this.dirty>=Ts;for(let e of[this.a,this.b,this.c,this.d]){if(e.clearUpdateRanges(),!t){let n=this.head,i=this.from;n>i?e.addUpdateRange(i*4,(n-i)*4):(e.addUpdateRange(i*4,(Ts-i)*4),n&&e.addUpdateRange(0,n*4))}e.needsUpdate=!0}this.from=this.head,this.dirty=0}},ho=class{constructor(t,e=1600){this.max=e;let n=(i,r,o)=>{let a=new Ln;a.setAttribute("position",new Kt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),a.setIndex([0,1,2,0,2,3]),a.setAttribute("a",this.a);let c=new Zt(a,new ue({transparent:!0,depthWrite:!1,blending:yn,uniforms:Pt,vertexShader:i,fragmentShader:r,side:Me}));return c.frustumCulled=!1,c.renderOrder=o,t.scene.add(c),a};this.a=new an(new Float32Array(e*4),4),this.a.setUsage(Ei),this.n=0,this.g1=n("attribute vec4 a;varying vec2 vQ;varying float vS,vZ;void main(){float s=fract(a.w)*50.;float sz=floor(a.w)*.1;vec4 mv=viewMatrix*vec4(a.xyz,1.);sz*=max(.29,min(1.,-mv.z*.0032));vQ=position.xy;vS=s;mv.xy+=vec2(position.x*.55,position.y+.62)*sz*2.1;vZ=-mv.z;gl_Position=projectionMatrix*mv;}",`varying vec2 vQ;varying float vS,vZ;uniform float uTime;uniform sampler2D tNoise2;void main(){vec2 q=vQ;float y=q.y*.5+.5;float n=texture2D(tNoise2,vec2(q.x*.22+vS,y*.32-uTime*.85+vS)).r-.5;q.x+=n*1.5*y;float w=mix(.55,.05,pow(y,.8))*smoothstep(0.,.16,y);float f=smoothstep(w,w*.15,abs(q.x));f*=smoothstep(1.,.45,y+n*.5);
       vec3 c=mix(vec3(2.6,.42,.04),vec3(7.,3.2,.8),f*f*(1.-y*.6));float halo=exp(-dot(vQ*vec2(1.,.9)+vec2(0.,.2),vQ*vec2(1.,.9)+vec2(0.,.2))*4.5)-.02;gl_FragColor=vec4((c*f+vec3(1.5,.45,.08)*max(halo,0.)*.32)*exp(-vZ*.0016),1.);}`,12),this.g2=n("attribute vec4 a;varying vec2 vQ;varying float vS;void main(){float s=fract(a.w);float sz=floor(a.w)*.1;vQ=position.xy;vS=s;vec3 p=vec3(a.x+position.x*7.5*sz,a.y-(sz<1.2?2.05:1.0*sz)+.12,a.z+position.y*7.5*sz);vec4 q=projectionMatrix*viewMatrix*vec4(p,1.);q.z-=.0009*q.w;gl_Position=q;}","varying vec2 vQ;varying float vS;uniform float uTime;uniform sampler2D tNoise2;void main(){float r=dot(vQ,vQ);float f=max(0.,1.-r);f*=f*f;float fl=.8+.2*sin(uTime*11.+vS*90.)*sin(uTime*7.3+vS*50.);float n=texture2D(tNoise2,vQ*.3+vS).g;gl_FragColor=vec4(vec3(.62,.19,.035)*f*fl*(.35+n)*.17,1.);}",2)}begin(){this.n=0}add(t,e,n,i,r){if(this.n>=this.max)return;let o=this.n++*4,a=this.a.array;a[o]=t,a[o+1]=e,a[o+2]=n,a[o+3]=Math.round(i*10)+Math.min(.99,r)}end(){this.a.clearUpdateRanges(),this.a.addUpdateRange(0,this.n*4),this.a.needsUpdate=!0,this.g1.instanceCount=this.g2.instanceCount=this.n}},uo=class{constructor(t){let e=ae?4500:9e3,n=new Ln;n.setAttribute("position",new Kt(new Float32Array([-1,0,0,1,0,0,1,1,0,-1,1,0]),3)),n.setIndex([0,1,2,0,2,3]);let i=new Float32Array(e*4);for(let o=0;o<e*4;o++)i[o]=Math.random();n.setAttribute("a",new an(i,4)),this.g=n,this.n=e,this.U={...Pt,uK:{value:0},uCamV:{value:new z}};let r=new Zt(n,new ue({transparent:!0,depthWrite:!1,blending:yn,uniforms:this.U,vertexShader:"attribute vec4 a;uniform float uTime;uniform vec3 uCamV;varying float vA;varying vec2 vQ;void main(){float B=a.w<.6?26.:60.;vec3 v=vec3(5.,-(26.+8.*a.w),3.);vec3 p=a.xyz*B*2.+v*uTime;p=mod(p-cameraPosition,vec3(B*2.))-B+cameraPosition;vec3 dir=normalize(v-uCamV*.5);float L=a.w<.6?.75:1.7;vec3 tc=normalize(cameraPosition-p);vec3 sd=normalize(cross(dir,tc));float d=length(cameraPosition-p);p+=dir*L*position.y+sd*position.x*(.006+d*.0005);vQ=position.xy;vA=smoothstep(B,B*.4,d)*smoothstep(1.,4.,d);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"varying float vA;varying vec2 vQ;uniform float uK,uFlash,uSunI;uniform vec3 uAmb,uSunCol;void main(){float f=(1.-abs(vQ.x))*sin(vQ.y*3.14);gl_FragColor=vec4((uAmb*1.1+uSunCol*uSunI*.12+vec3(.7,.8,1.)*uFlash*1.2)*f*vA*uK*.55,1.);}"}));r.frustumCulled=!1,r.renderOrder=25,this.m=r,t.scene.add(r)}set(t,e){this.U.uK.value=t,this.U.uCamV.value.copy(e),this.g.instanceCount=Math.floor(this.n*Math.min(1,t)),this.m.visible=t>.02}};var ze=5e3,gt={MARCH:0,RUN:1,FIGHT:2,FLY:3,DEAD:4,CLIMB:5,IDLE:6,BURN:7,GONE:8,STAG:9},zh=`attribute vec4 aInfo,skinIndex,skinWeight,iA,iB,iC;varying vec4 vI;varying vec3 vC;varying vec2 vL;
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
  mat3 H=ry(iA.w);p=H*p+iA.xyz;n=H*n;}`,ig=`attribute vec4 aInfo,skinIndex,iA,iB,iC;varying vec3 vCol;
 void turn(inout vec2 v,float a){float c=cos(a),s=sin(a);v=vec2(c*v.x-s*v.y,s*v.x+c*v.y);}
 void body(inout vec3 p,inout vec3 n){float st=iB.y,sd=iB.w;int i=int(skinIndex.x+.5);bool walk=st<1.5||st>6.5&&st<7.5,run=walk&&st>.5;
  if(aInfo.z>.4&&aInfo.z<.6){if(abs(iC.x-1.)>.4)p=vec3(0.,.9,0.);else{vec3 h=vec3(-.33,.92,.02);p-=h;turn(p.yz,run?-2.2:-1.65);turn(n.yz,run?-2.2:-1.65);p+=h+vec3(0.,.2,.25);}}
  else if(i==2||i==4){float a=walk?sin(iB.x)*(run?.95:.5):st<2.5?.32:st<5.5&&st>4.5?.6*sin(iB.x):.08;if(i==2)a=-a;p.y-=.95;turn(p.yz,a);p.y+=.95;}
  if(i<2||i>4)p.z+=(p.y-1.)*(run?.24:walk?.08:st>8.5?-.45:.04);
  p*=iC.w;if(abs(iB.z)>.001){float o=iB.y>3.5?.12:.95;p.y-=o;turn(p.yz,iB.z);turn(n.yz,iB.z);p.y+=o;}
  turn(p.zx,iA.w);turn(n.zx,iA.w);p+=iA.xyz;}`,sg="{vec3 pp=position;vec3 nn=normal;body(pp,nn);objectNormal=nn;bodyP=pp;}";function Nh(s){return cn(new Ye({roughness:.6}),{key:"army"+(s?1:0),vPars:zh+`
vec3 bodyP;`,vNormal:sg,vBegin:"transformed=bodyP;vI=aInfo;vC=vec3(iC.y,iC.z,iB.w);vL=vec2(position.y,position.x);",fPars:"varying vec4 vI;varying vec3 vC;varying vec2 vL;float gM,gRo;vec3 gEm;",fMap:`{float m=vI.y;float sd=vC.z;vec3 c;gM=0.;gRo=.8;gEm=vec3(0.);float n=texture2D(tNoise2,vL*vec2(1.7,2.3)+sd*3.).g;float n1=texture2D(tNoise2,vL*.6+sd*9.).r;
      ${s?"if(m<.1){c=vec3(.56,.58,.62)*(.75+.5*n);gM=.95;gRo=.28+.25*n;}else if(m<.3){c=mix(vec3(.07,.16,.36),vec3(.80,.80,.82),step(.5,vI.w));if(vI.w>.7){float q=step(abs(fract(vL.y*1.6+.5)-.5),.06);c=mix(vec3(.80,.80,.84),vec3(.08,.17,.38),step(.0,vL.x-1.02));}c*=.7+.5*n1;}else if(m<.5){c=vec3(.10,.07,.05);}else if(m<.7){c=vec3(.01);}else if(m<.85){c=vec3(.03);}else if(m<.95){c=vec3(.16,.10,.06);}else{c=vec3(.75,.52,.20);gM=1.;gRo=.35;}":"float ty=fract(sd*5.);if(m<.1){c=mix(vec3(.085,.082,.090),vec3(.16,.085,.05),smoothstep(.52,.75,n1)*.75)*(.6+.8*n);gM=.8;gRo=.36+.35*n;if(vI.w>.4){c*=1.1;}}else if(m<.23){c=mix(vec3(.055,.018,.018),vec3(.035,.032,.036),step(.35,ty))*(.6+.8*n1);gRo=.95;}else if(m<.3){c=mix(vec3(.075,.016,.014),vec3(.03,.028,.032),step(.3,ty))*(.55+.8*n);gRo=.95;}else if(m<.5){c=vec3(.050,.036,.028)*(.6+.8*n);}else if(m<.7){c=vec3(.01);}else if(m<.85){c=vec3(.02);gEm=vec3(3.2,.50,.05)*step(vI.z,.1);}else if(m<.95){c=vec3(.075,.05,.035)*(.6+.7*n);}else{c=vec3(.20,.17,.13)*(.6+.6*n);gRo=.55;}"}
      c*=mix(vI.x,1.,.25);float mud=smoothstep(.55,.02,vL.x)*.8;c=mix(c,vec3(.055,.045,.036),mud*(.5+.5*n));gM*=1.-mud*.8;c=mix(c,vec3(.008),vC.y*.92);gM*=1.-vC.y;gEm+=vec3(2.6,.55,.06)*vC.y*smoothstep(.55,.8,n)*step(.05,1.-vC.y);gRo=mix(gRo,.25,uWet*.45);diffuseColor.rgb=c;}`,fRough:"roughnessFactor=gRo;",fEmis:"totalEmissiveRadiance+=gEm;metalnessFactor=gM;",trans:`reflectedLight.indirectDiffuse*=vI.x;reflectedLight.indirectSpecular*=vI.x;{vec3 wn2=inverseTransformDirection(normal,viewMatrix);float fl=.8+.2*sin(uTime*9.+vC.z*50.);reflectedLight.directDiffuse+=(diffuseColor.rgb+.02)*vec3(2.4,.80,.18)*vC.x*fl*(.35+.65*clamp(wn2.y*.5+.5+.3*wn2.x,0.,1.));
      float rim=pow(1.-max(dot(normal,normalize(vViewPosition)),0.),3.);float bk=pow(max(dot(normalize(wPos-cameraPosition),uSunDir),0.),3.);reflectedLight.directSpecular+=uSunCol*uSunI*rim*bk*.9*sunHorizon(wPos)*cloudGobo(wPos);}`})}function Fh(s){return new ue({uniforms:{...Pt},vertexShader:Qs+ig+`void main(){vec3 p=position,n=normal;body(p,n);n=normalize(n);float m=aInfo.y,sd=iB.w,k=.6+.5*fract(sd*31.),ty=fract(sd*5.);vec3 c;
   ${s?"c=m<.1?vec3(.40,.41,.44):m<.3?mix(vec3(.07,.16,.36),vec3(.7),step(.5,aInfo.w)):vec3(.10,.07,.05);":"c=m<.1?mix(vec3(.085,.082,.090),vec3(.14,.083,.06),step(.6,fract(sd*17.))):m<.23?mix(vec3(.055,.018,.018),vec3(.035,.032,.036),step(.35,ty)):m<.3?mix(vec3(.075,.016,.014),vec3(.03,.028,.032),step(.3,ty)):vec3(.06,.042,.03);"}
   c=mix(c*k,vec3(.055,.045,.036)*.75,smoothstep(.55,.02,position.y)*.6);c=mix(c,vec3(.008),iC.z*.92);
   vec3 V=normalize(cameraPosition-p);float s=sunHorizon(p)*cloudGobo(p);vec3 sun=uSunCol*uSunI*s;
   vec3 e=c*(sun*max(dot(n,uSunDir),0.)*SUNK+uAmb*(AMBK+AMBK*.4*n.y));
   e+=(c+.02)*vec3(2.4,.80,.18)*iC.y*(.8+.2*sin(uTime*9.+sd*50.))*(.35+.65*clamp(n.y*.5+.5+.3*n.x,0.,1.))*.318;
   e+=sun*pow(1.-max(dot(n,V),0.),3.)*pow(max(dot(-V,uSunDir),0.),3.)*.9;e+=vec3(2.6,.55,.06)*iC.z*.25*step(iC.z,.95);
   if(uFlash>.001)e+=c*vec3(.62,.75,1.)*uFlash*(max(dot(n,normalize(uFlashPos-p)),0.)*.9+.12);
   for(int i=0;i<6;i++){vec3 L=uLPos[i].xyz-p;float d2=dot(L,L),r=uLPos[i].w,at=clamp(1.-d2/(r*r),0.,1.);at*=at/(1.+d2*.018);e+=c*uLCol[i]*at*.6;}
   vCol=e*mix(1.,aInfo.x,.6);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`.replace(/SUNK/g,"1.0").replace(/AMBK/g,"1.0"),fragmentShader:"varying vec3 vCol;void main(){gl_FragColor=vec4(vCol,1.);}"})}function rg(){let s=new qs({depthPacking:Ec,side:Me});return s.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
`+zh).replace("#include <begin_vertex>","vec3 transformed=position;{vec3 nn=normal;body(transformed,nn);}").replace("#include <beginnormal_vertex>","")},s.customProgramCacheKey=()=>"armyDepth",s}var fo=class{constructor(t,e,n,i,r,o){this.l=[],this.dist=r;let a=rg();this.top=i.length-1,["l0","l1","l2","l3"].slice(0,i.length).forEach((c,l)=>{let u=new Ln;for(let g in e[c].attributes)u.setAttribute(g,e[c].attributes[g]);u.setIndex(e[c].index);let f=i[l],p={n:0,cap:f,g:u};for(let g of["iA","iB","iC"])p[g]=new an(new Float32Array(f*4),4),p[g].setUsage(Ei),u.setAttribute(g,p[g]);let h=new Zt(u,l===3?o:n);h.frustumCulled=!1,h.castShadow=l<3,h.receiveShadow=l<3,h.customDepthMaterial=a,t.scene.add(h),p.mesh=h,this.l.push(p)})}begin(t){for(let n of this.l)n.n=0;this.cam=t.position,t.updateMatrixWorld();let e=new zt().multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);this.fr=new ki().setFromProjectionMatrix(e).planes,this.zf=Math.tan(t.fov*Math.PI/360)/.52}add(t,e,n,i,r,o,a,c,l,u,f,p){let h=this.fr;for(let M=0;M<5;M++){let I=h[M];if(I.normal.x*t+I.normal.y*(e+1)+I.normal.z*n+I.constant<-5)return}let g=this.cam,v=Math.hypot(t-g.x,e-g.y,n-g.z)*this.zf,m=0;for(;m<this.top&&v>=this.dist[m];)m++;for(;m<this.top&&this.l[m].n>=this.l[m].cap;)m++;let d=this.l[m];if(d.n>=d.cap)return;let y=d.n++*4,_=d.iA.array;_[y]=t,_[y+1]=e,_[y+2]=n,_[y+3]=i,_=d.iB.array,_[y]=r,_[y+1]=o,_[y+2]=a,_[y+3]=c,_=d.iC.array,_[y]=l,_[y+1]=u,_[y+2]=f,_[y+3]=p}end(){for(let t of this.l){for(let e of["iA","iB","iC"])t[e].clearUpdateRanges(),t[e].addUpdateRange(0,t.n*4),t[e].needsUpdate=!0;t.g.instanceCount=t.n,t.mesh.visible=t.n>0}}},Pc=280,Bh=352,og=-140,ag=-350,Fn=new Int16Array(Pc*Bh),Cc=new Float32Array(4032),po=class{constructor(t,e,n,i,r){this.e=t,this.P=i,this.torches=r,this.c=new fo(t,e.geo,Nh(!1),ae?[28,180,1100,ze]:[70,560,ze],ae?[10,30,65]:[15,46],ae&&Fh(!1)),this.k=new fo(t,n.geo,Nh(!0),ae?[20,100,260,420]:[60,200,420],ae?[10,30,60]:[15,46],ae&&Fh(!0));let o=()=>new Float32Array(ze);this.x=o(),this.y=o(),this.z=o(),this.vx=o(),this.vy=o(),this.vz=o(),this.h=o(),this.ph=o(),this.t=o(),this.sp=o(),this.sd=o(),this.tb=o(),this.tv=o(),this.sx=o(),this.sz=o(),this.ch=o(),this.hp=o(),this.lx=o(),this.cd=o(),this.st=new Uint8Array(ze),this.ty=new Uint8Array(ze),this.co=new Uint8Array(ze),this.alive=ze,this.killed=0,this.atWall=0,this.onKill=null,this.hero=null,this.breach=0,this.ladderOn=!1,this.obst=[],this.lcd=Es.map(()=>0),this.ext=[],this.reset(),this.kn=[];for(let a=0;a<190;a++){let c=-84+a/189*168,l=a%3===0?1:0;Math.abs(c)<18||this.kn.push({x:c+L(-.3,.3),y:25.35,z:-2.4+l*2.2+L(-.3,.3),h:Math.PI+L(-.25,.25),ph:L(0,9),sp:L(.8,1.3),ty:a%7===0?2:a%2,sd:Ct(),m:Ct()<.45?gt.FIGHT:gt.IDLE,sc:L(1,1.08)})}for(let a of[[-12.5,-3,34.1],[12.5,-3,34.1],[0,-2.5,29.3]])for(let c=0;c<9;c++){let l=Math.PI+c/8*Math.PI;this.kn.push({x:a[0]+Math.cos(l)*4.6,y:a[2],z:a[1]+Math.sin(l)*4.2,h:Math.PI+L(-.3,.3),ph:L(0,9),sp:1,ty:c%2,sd:Ct(),m:gt.IDLE,sc:1.05})}this.shield=[];for(let a=0;a<72;a++){let c=a/24|0,u={x:(a%24-11.5)*1.25,z:-15+c*1.7,h:Math.PI,ph:L(0,9),sp:L(.8,1.4),ty:c===0?0:1,sd:Ct(),m:gt.IDLE,sc:L(1,1.08),g:1,dead:0};u.y=Bt(u.x,u.z),this.kn.push(u),this.shield.push(u)}}reset(){for(let t=0;t<ze;t++){let e=t/250|0,n=t%250,i=e%4,r=e/4|0,o=n%25,a=n/25|0,c=-125-r*34-a*2.1,l=ws(c)*.6+(i-1.5)*47;this.sx[t]=l+(o-12)*1.72+L(-.28,.28),this.sz[t]=c+L(-.28,.28),this.co[t]=e,this.x[t]=this.sx[t]+L(-.5,.5),this.z[t]=this.sz[t]-26-r*4+L(-.6,.6),this.y[t]=Bt(this.x[t],this.z[t]),this.h[t]=0,this.ph[t]=L(0,ee),this.sp[t]=L(.86,1.16),this.sd[t]=Ct(),this.st[t]=gt.MARCH,this.t[t]=0,this.tb[t]=0,this.ch[t]=0,this.hp[t]=1,this.cd[t]=0,this.ty[t]=a===0||o%8===3?Ct()<.7?2:1:a<3?1:Ct()<.55?0:1,this.lx[t]=at(this.sx[t]*.62+L(-9,9),-68,68)}this.alive=ze,this.killed=0}crew(...t){this.ext.push(t)}charge(t){for(let e=t*250;e<t*250+250;e++)(this.st[e]===gt.IDLE||this.st[e]===gt.MARCH)&&(this.st[e]=gt.RUN,this.t[e]=-L(0,2.5))}kill(t,e){return this.hp[t]<=0?!1:(this.hp[t]=0,this.alive--,this.killed++,!0)}blast(t,e,n,i={}){let r=0,o=e*e;for(let a=0;a<ze;a++){let c=this.st[a];if(c===gt.GONE)continue;let l=this.x[a]-t.x,u=this.z[a]-t.z,f=l*l+u*u;if(f>o)continue;let p=this.y[a]-t.y;if(Math.abs(p)>e)continue;let h=Math.sqrt(f)+.1,g=1-h/e;if(c===gt.DEAD&&g<.35)continue;this.kill(a)&&r++;let v=n*(.45+.75*g)*L(.7,1.25);this.vx[a]=l/h*v*(i.out??1)+L(-1,1),this.vz[a]=u/h*v*(i.out??1)+L(-1,1),this.vy[a]=n*(.35+.65*g)*L(.7,1.2)*(i.up??1),this.st[a]=gt.FLY,this.t[a]=0,this.tv[a]=L(3,9)*(Ct()<.5?-1:1),this.h[a]=Math.atan2(-l,-u)+L(-.5,.5),i.char&&(this.ch[a]=Math.max(this.ch[a],at(g*1.4)*i.char))}return r}ignite(t,e,n=1){let i=0,r=e*e;for(let o=0;o<ze;o++){let a=this.st[o];if(a>=gt.FLY&&a!==gt.CLIMB&&a!==gt.IDLE&&a!==gt.STAG)continue;let c=this.x[o]-t.x,l=this.z[o]-t.z;c*c+l*l>r||Ct()>n||Math.abs(this.y[o]-t.y)>12||(this.kill(o)&&i++,this.st[o]=gt.BURN,this.t[o]=0,this.cd[o]=L(1.2,3.4),this.h[o]=Math.atan2(c,l)+L(-1,1))}return i}strike(t,e,n,i,r,o){let a=0,c=0;for(let l=0;l<ze;l++){let u=this.st[l];if(u===gt.GONE||u===gt.DEAD||u===gt.FLY)continue;let f=this.x[l]-t.x,p=this.z[l]-t.z,h=Math.hypot(f,p);if(!(h>n||Math.abs(this.y[l]-t.y)>3)&&!(h>.7&&Math.abs(Ze(e,Math.atan2(f,p)))>i)){if(c++,this.hp[l]-=o,this.hp[l]<=.001){this.hp[l]=.001,this.kill(l)&&a++;let g=r*L(.8,1.3);this.vx[l]=f/(h+.1)*g,this.vz[l]=p/(h+.1)*g,this.vy[l]=r*L(.35,.7),this.st[l]=gt.FLY,this.t[l]=0,this.tv[l]=L(4,9)*(Ct()<.5?-1:1)}else this.st[l]=gt.STAG,this.t[l]=0,this.vx[l]=f/(h+.1)*r*.35,this.vz[l]=p/(h+.1)*r*.35;this.P.burst(3,{x:this.x[l],y:this.y[l]+1.2,z:this.z[l]},7,7,.4,.018,.006,[5,3.6,2.2],{drag:1})}}return{n:a,hit:c}}nearest(t,e,n){let i=-1,r=n*n;for(let o=0;o<ze;o++){if(this.hp[o]<=0||this.st[o]===gt.GONE)continue;let a=this.x[o]-t,c=this.z[o]-e,l=a*a+c*c;l<r&&(r=l,i=o)}return i}update(t,e){let n=this.x,i=this.y,r=this.z,o=this.st,a=this.h,c=this.t,l=this.hero;Fn.fill(-1),this.atWall=0,this.heroHits=0;let u=0,f=(h,g)=>{let v=h-og|0,m=g-ag|0;return v<0||m<0||v>=Pc||m>=Bh?-1:m*Pc+v};for(let h of this.shield)if(!h.dead){let g=f(h.x,h.z);g>=0&&(Fn[g]=ze)}for(let h=0;h<ze;h++){let g=o[h];if(g<=gt.FIGHT||g===gt.IDLE||g===gt.STAG){let v=f(n[h],r[h]);v>=0&&Fn[v]<0&&(Fn[v]=h)}}for(let h=0;h<this.lcd.length;h++)this.lcd[h]-=t;Cc.fill(0);let p=this.e.camera;this.c.begin(p),this.k.begin(p);for(let h of this.ext)this.c.add(...h);this.ext.length=0;for(let h=0;h<ze;h++){let g=o[h];if(g===gt.GONE)continue;c[h]+=t;let v=this.sp[h];if(g===gt.MARCH){let w=this.sx[h]-n[h],R=this.sz[h]-r[h],T=Math.hypot(w,R);if(T<.25)o[h]=gt.IDLE;else{let S=Math.min(T*2,1.75);n[h]+=w/T*S*t,r[h]+=R/T*S*t,this.ph[h]+=t*4.6*v,a[h]+=Ze(a[h],Math.atan2(w,Math.max(R,.6)))*Math.min(1,t*3),i[h]=Bt(n[h],r[h])}}else if(g===gt.IDLE)this.ph[h]+=t*2.6*v,a[h]+=Ze(a[h],0)*t*2,l&&l.ground&&Math.hypot(l.x-n[h],l.z-r[h])<24&&(o[h]=gt.RUN);else if(g===gt.RUN||g===gt.FIGHT)if(c[h]<0)this.ph[h]+=t*2;else{let w=this.lx[h],R=-7.2,T=!1,S=w,b=0;if(l&&l.ground){let P=Math.hypot(l.x-n[h],l.z-r[h]);P<26&&(w=l.x,R=l.z,T=!0,S=w,b=R,P<1.95&&(u++,g!==gt.FIGHT&&(o[h]=g=gt.FIGHT,this.cd[h]=L(.4,1.1)),this.cd[h]-=t,this.cd[h]<=0&&(this.cd[h]=L(1,1.9),l.dodge||this.heroHits++)))}let D=w-n[h],O=R-r[h],k=Math.hypot(D,O),q=!T&&r[h]>-11.5;if(q&&this.atWall++,k<(T?1.55:.6))g!==gt.FIGHT&&(o[h]=gt.FIGHT),this.ph[h]+=t*4.2*v;else{let P=(T?4.3:3.9)*v*(r[h]<-60&&!T?1.75:1),U=D/k,F=O/k,N=Math.sin(e*.7+this.sd[h]*40)*.18,K=U+F*N,Q=F-U*N,ht=n[h]+K*P*t,bt=r[h]+Q*P*t,ct=f(n[h],r[h]),W=f(ht+K*.55,bt+Q*.55),et=W===ct||W<0||Fn[W]<0||Fn[W]===h;for(let rt of this.obst){let it=ht-rt.x,Mt=bt-rt.z;if(it*it+Mt*Mt<rt.r*rt.r&&rt.r>0){let Lt=Math.hypot(it,Mt)||1;n[h]=rt.x+it/Lt*rt.r,r[h]=rt.z+Mt/Lt*rt.r,et=!1;break}}if(et)n[h]=ht,r[h]=bt,g!==gt.RUN&&(o[h]=gt.RUN),this.ph[h]+=t*P*2.35;else{let rt=h&1?1:-1,it=n[h]+F*rt*P*.5*t,Mt=r[h]-U*rt*P*.5*t,Lt=f(it+F*rt*.5,Mt-U*rt*.5);(Lt<0||Fn[Lt]<0||Fn[Lt]===h)&&(n[h]=it,r[h]=Mt);let Xt=Fn[W]===ze;Xt||q||k<9?(o[h]!==gt.FIGHT&&(o[h]=gt.FIGHT),this.ph[h]+=t*4.4*v,Xt&&Ct()<t*.1&&(this.kill(h),this.vx[h]=L(-1,1),this.vz[h]=-3,this.vy[h]=2,o[h]=gt.FLY,c[h]=0,this.tv[h]=-4)):(o[h]=gt.RUN,this.ph[h]+=t*4)}}if(a[h]+=Ze(a[h],Math.atan2(S-n[h],(T?b:1)-r[h]))*Math.min(1,t*6),i[h]=Bt(n[h],r[h]),this.ladderOn&&q&&!T){for(let P=0;P<Es.length;P++)if(this.lcd[P]<=0&&Math.abs(n[h]-Es[P])<3.2){this.lcd[P]=L(1,1.9),n[h]=Es[P]+L(-.15,.15),r[h]=-9.2,o[h]=gt.CLIMB,c[h]=0;break}}}else if(g===gt.CLIMB){let w=Bt(n[h],-9);i[h]+=2.5*v*t,this.ph[h]+=t*6*v;let R=at((i[h]-w)/(26.2-w));r[h]=lt(-9.45,-5,R),a[h]=0,R>=1&&(this.breach+=t,this.cd[h]<=0&&(this.cd[h]=L(.6,2.2)),this.cd[h]-=t,i[h]=26.2,this.cd[h]<=0&&(this.kill(h),o[h]=gt.FLY,c[h]=0,this.vx[h]=L(-2,2),this.vy[h]=2,this.vz[h]=-L(3,6),this.tv[h]=-L(3,6)))}else if(g===gt.FLY){this.vy[h]-=16*t,n[h]+=this.vx[h]*t,r[h]+=this.vz[h]*t,i[h]+=this.vy[h]*t,this.tb[h]+=this.tv[h]*t,this.ph[h]+=t*7;let w=Bt(n[h],r[h]);if(r[h]>-5&&i[h]<25&&(r[h]=-5,this.vz[h]*=-.3),i[h]<=w&&this.vy[h]<0)if(this.vy[h]<-9)this.vy[h]*=-.25,this.vx[h]*=.5,this.vz[h]*=.5,i[h]=w+.02,Ct()<.4&&this.P.emit(2,n[h],w+.3,r[h],0,1,0,1.3,.4,1.8,.1,.085,.07,1);else{i[h]=w,o[h]=gt.DEAD,c[h]=0;let R=this.tb[h];this.tb[h]=(Math.sin(R)>=0?1:-1)*1.52}}else if(g===gt.BURN)a[h]+=Math.sin(e*2.1+this.sd[h]*30)*t*2.4,n[h]+=Math.sin(a[h])*4.4*t,r[h]+=Math.cos(a[h])*4.4*t,r[h]>-6&&(r[h]=-6),this.ph[h]+=t*10,i[h]=Bt(n[h],r[h]),this.ch[h]=Math.min(1,this.ch[h]+t*.5),Ct()<t*9&&this.P.emit(0,n[h]+L(-.2,.2),i[h]+L(.6,1.7),r[h]+L(-.2,.2),0,1.6,0,L(.4,.8),.28,.75,1,1,1,1),c[h]>this.cd[h]&&(o[h]=gt.DEAD,c[h]=0,this.tb[h]=1.5,this.vy[h]=0);else if(g===gt.DEAD){if(c[h]>15&&(i[h]-=t*.35,c[h]>19)){o[h]=gt.GONE;continue}}else if(g===gt.STAG){let w=Math.exp(-c[h]*5);n[h]+=this.vx[h]*w*t*3,r[h]+=this.vz[h]*w*t*3,i[h]=Bt(n[h],r[h]),c[h]>.55&&(o[h]=gt.RUN,c[h]=0)}g=o[h];let m=n[h],d=i[h],y=r[h],_=0,M=(m+140)/5|0,I=(y+350)/5|0;if(this.ty[h]===2&&(g<=gt.FIGHT||g===gt.IDLE)){M>=0&&I>=0&&M<56&&I<72&&(Cc[I*56+M]+=1),_=.9;let w=a[h],R=g===gt.IDLE?.62:.55,T=g===gt.FIGHT?2.2:2.12,S=Math.sin(w),b=Math.cos(w);this.torches.add(m+S*R-b*.31,d+T*1.02,y+b*R+S*.31,1,this.sd[h])}else this.pw&&M>=0&&I>=0&&M<56&&I<72&&(_=Math.min(1,this.pw[I*56+M]*.42));this.c.add(m,d+(g===gt.DEAD?.04:0),y,a[h],this.ph[h],g,g===gt.FLY||g===gt.DEAD?g===gt.DEAD?lt(0,this.tb[h],at(c[h]*4+(this.vy[h]?1:0))):this.tb[h]:0,this.sd[h],this.ty[h],_,this.ch[h],.98+.14*this.sd[h])}this.pw=this.pw||new Float32Array(4032),this.pw.set(Cc),this.near=u;for(let h of this.kn)if(!h.gone){if(h.ph+=t*(h.m===gt.FIGHT?3.6:2.2)*h.sp,h.g){let g=f(h.x,h.z-1.4);h.m=g>=0&&Fn[g]>=0&&Fn[g]<ze?gt.FIGHT:gt.IDLE}else h.y<26&&Ct()<t*.12&&(h.m=h.m===gt.FIGHT?gt.IDLE:gt.FIGHT);h.ty===2&&this.torches.add(h.x+Math.sin(h.h)*.6-Math.cos(h.h)*.3,h.y+2.12,h.z+Math.cos(h.h)*.6+Math.sin(h.h)*.3,1,h.sd),this.k.add(h.x,h.y,h.z,h.h,h.ph,h.m,0,h.sd,h.ty,h.ty===2?.9:.25,0,h.sc)}this.c.end(),this.k.end()}},mo=class{constructor(t){let e=this.n=500,n=this.g=new Ln,i=new li(.07,.07,1.5);n.setAttribute("position",i.attributes.position),n.setIndex(i.index);let r=a=>{let c=new an(new Float32Array(e*4),4);return c.setUsage(Ei),n.setAttribute(a,c),c};this.a=r("a"),this.b=r("b");for(let a=0;a<e;a++)this.a.array[a*4+3]=-99;this.h=0,this.q=[];let o=new Zt(n,new ue({uniforms:Pt,vertexShader:"attribute vec4 a,b;uniform float uTime;varying float vT;void main(){float t=uTime-a.w;if(t<0.||t>b.w+5.){gl_Position=vec4(2.,2.,2.,1.);return;}float s=min(t,b.w);vec3 v=b.xyz-vec3(0.,9.8*s,0.);vec3 p=a.xyz+b.xyz*s-vec3(0.,4.9*s*s,0.);vec3 f=normalize(v),r=normalize(cross(vec3(0.,1.,0.),f)),u=cross(f,r);vT=position.z>0.&&t<b.w?1.:0.;p+=r*position.x+u*position.y+f*position.z;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"varying float vT;uniform vec3 uAmb;void main(){gl_FragColor=vec4(mix(uAmb*.25,vec3(7.,2.4,.4),smoothstep(.85,1.,vT)),1.);}"}));o.frustumCulled=!1,t.scene.add(o)}shoot(t,e,n,i,r,o,a){let l=Math.hypot(i-t,o-n)/38+.5,u=this.h*4;this.h=(this.h+1)%this.n,this.a.array.set([t,e,n,Pt.uTime.value],u),this.b.array.set([(i-t)/l,(r-e)/l+4.9*l,(o-n)/l,l],u),this.a.needsUpdate=this.b.needsUpdate=!0,a&&this.q.push([Pt.uTime.value+l,a])}update(){let t=Pt.uTime.value;for(let e=this.q.length-1;e>=0;e--)if(this.q[e][0]<=t){let n=this.q[e][1];this.q.splice(e,1),n()}}};var go=class{constructor(t,e,n){this.W=t,this.towers=[],this.beasts=[];let i=Gi(e.wood,{key:"towerW",local:!0,scale:.24,color:"if(vI.y>.7){c=mix(vec3(.10,.075,.06),vec3(.05,.03,.028),m2)*(.7+.6*m1);gR=.95;}else if(vI.y>.4){c=vec3(.06,.055,.055)*(.6+.8*m2);gR=.45;}else if(vI.y>.2){c=vec3(.30,.02,.015)*(.6+.6*m1);gR=.9;}else c*=vec3(.95,.8,.68)*.85;",burn:0});this.wood=i;let r=new ln,o=[1,.8,0,0],a=[1,.5,0,0],c=[1,0,0,0],l=[1,.3,0,0],u=7,f=8,p=21.5;for(let T of[-1,1])for(let S of[-1,1])r.box(T*u/2*.9,p/2+1,S*f/2*.9,.6,p+1,.6,{inf:c,tx:1});for(let T=0;T<5;T++){let S=2+T*4.6,b=1-.025*T;r.box(0,S,0,u*b,.35,f*b,{inf:c});for(let D of[-1,1])r.box(D*u*.46*b,S+2.2,0,.3,4.2,f*.9*b,{inf:T%2?o:c}),r.box(0,S+2.2,D*f*.46*b,u*.9*b,T===4?1.8:4.2,.3,{inf:T%2?c:o}),r.box(D*u*.5*b,S+2.3,0,.25,.4,f*b,{inf:a});for(let D=0;D<5;D++)r.box((D-2)*1.35,S+2.1,f*.49*b,.16,4.1,.16,{inf:c}),r.box((D-2)*1.35,S+2.1,-f*.49*b,.16,4.1,.16,{inf:c})}r.box(0,p+3.6,-2.5,u*.95,.3,3,{inf:o});for(let T=0;T<9;T++){r.box((T-4)*.82,p+2.6,-f*.48,.7,2.4+T%2*.5,.25,{inf:c,tx:.35});for(let S of[-1,1])r.box(S*u*.46,p+2.4,(T-4)*.8,.25,2+T%2*.5,.7,{inf:c,tz:.35})}r.box(0,10,f*.52,2.6,9,.08,{inf:l}),r.box(0,12,f*.53,1.4,1.4,.1,{ry:0,inf:[1,.5,0,0]});for(let T of[-1,1])for(let S=0;S<4;S++)r.box(T*(1.3+S*.5),4+S*.8,f*.55+.6,.18,.18,2.2,{inf:a,tx:.2,tz:1});let h=new ln;for(let T=0;T<14;T++){let S=T/14*ee,b=(D,O,k,q,P)=>{let U=new ln;U.box(0,0,0,q,O,k,{inf:P});for(let N=0;N<U.p.length;N+=3){let K=U.p[N+1]+D,Q=U.p[N+2],ht=Math.cos(S),bt=Math.sin(S);U.p[N+1]=K*ht-Q*bt,U.p[N+2]=K*bt+Q*ht;let ct=U.n[N+1],W=U.n[N+2];U.n[N+1]=ct*ht-W*bt,U.n[N+2]=ct*bt+W*ht}let F=h.p.length/3;h.p.push(...U.p),h.n.push(...U.n),h.a.push(...U.a),h.i.push(...U.i.map(N=>N+F))};b(1.35,.4,.72,.6,c),b(1.58,.12,.78,.66,a),T%2&&b(.7,1.3,.25,.4,c)}let g=new ln;g.box(0,2.9,0,4.6,5.8,.3,{inf:c});for(let T=0;T<4;T++)g.box(0,.8+T*1.5,.2,4.8,.25,.2,{inf:a});for(let T of[-1.8,0,1.8])g.box(T,6.1,0,.3,1,.3,{inf:a,tx:.1,tz:.1});let v=r.geo(),m=h.geo(),d=g.geo(),y=(T,S)=>{let b=new Zt(T,i);return b.castShadow=b.receiveShadow=!0,S.add(b),b};[-55,-29,29,55,8].forEach((T,S)=>{let b=new We;y(v,b);let D=[];for(let k of[-1,1])for(let q of[-1,1]){let P=y(m,b);P.position.set(k*3.7,1.6,q*2.8),D.push(P)}let O=y(d,b);O.position.set(0,18.6,4.1),b.visible=!1,t.e.scene.add(b),this.towers.push({g:b,wh:D,ramp:O,x:T,z:-200-S*9,hp:100,max:100,st:0,drop:0,hit:0,i:S,kind:"tower",torch:[[-3,24.6,3.6],[3,24.6,3.6],[-3.6,13,4.2],[3.6,13,4.2],[0,24.6,-3.6]]})});let _=new li(1,1,1);_.setAttribute("aInfo",new Kt(new Float32Array(96).fill(0),4)),this.dn=260,this.deb=new Xr(_,Gi(e.wood,{key:"deb",local:!0,scale:.5,color:"c*=vec3(.8,.66,.56)*.8;"}),this.dn),this.deb.instanceMatrix.setUsage(Ei),this.deb.frustumCulled=!1,this.deb.castShadow=!0,t.e.scene.add(this.deb),this.dp=[];for(let T=0;T<this.dn;T++)this.dp.push({p:new z(0,-90,0),v:new z,q:new De,w:new z,s:new z(1,1,1),t:99});this.dh=0,this._m=new zt,this._q=new De;for(let T=0;T<this.dn;T++)this.deb.setMatrixAt(T,this._m.makeTranslation(0,-90,0));let M=cn(new Ye({roughness:.8}),{key:"beast",uniforms:{tScale:{value:e.scaleTex}},vPars:"attribute vec4 aInfo;varying vec4 vI;varying vec3 vR,vRn;varying mat3 vSk;",vBegin:"vI=aInfo;vR=position;vRn=normal;vSk=mat3(1.);",after:T=>{T.vertexShader=T.vertexShader.replace("#include <common>",`#include <common>
mat3 vSkT=mat3(1.);`).replace("#include <skinnormal_vertex>",`#include <skinnormal_vertex>
vSkT=mat3(skinMatrix);`).replace("vSk=mat3(1.);","vSk=mat3(normalMatrix)*vSkT;")},fPars:"varying vec4 vI;varying vec3 vR,vRn;varying mat3 vSk;uniform sampler2D tScale;vec3 gN;float gR;vec3 gE;",fMap:`{vec3 n=normalize(vRn);vec3 w=pow(abs(n),vec3(4.));w/=w.x+w.y+w.z;vec3 p=vR*.22;vec4 a=texture2D(tScale,vec2(p.y,-p.z)),b=texture2D(tScale,vec2(p.x,-p.z)),c4=texture2D(tScale,p.xy);float h=a.b*w.x+b.b*w.y+c4.b*w.z;vec2 na=a.rg*2.-1.,nb=b.rg*2.-1.;float n1=texture2D(tNoise2,vR.xz*.12+vR.y*.1).r,n2=texture2D(tNoise2,vR.zy*.4).g;
        float pl=vI.z;gN=normalize(n+(vec3(0.,na.x,-na.y)*w.x+vec3(nb.x,0.,-nb.y)*w.y)*mix(.35,.9,pl)+vec3(0.,(n2-.5)*.5,(n1-.5)*.4));vec3 c=mix(vec3(.085,.070,.062),vec3(.15,.115,.09),n1)*(.6+.7*n2);c=mix(c,vec3(.050,.046,.050)*(.6+.7*h),pl);gR=mix(.85,.5,pl);gE=vec3(0.);
        if(vI.y>.9){c=vec3(0.);gE=vec3(6.,1.6,.1);}else if(vI.y>.1){c=mix(vec3(.09,.075,.06),vec3(.42,.36,.27),vI.z)*(.7+.5*n2);gR=.4;gN=n;}c*=mix(.35,1.,vI.x);c*=mix(1.,.65,uWet);gR*=mix(1.,.55,uWet);diffuseColor.rgb=c;}`,fRough:"roughnessFactor=gR;",fNormal:"normal=normalize(vSk*gN);",fEmis:"totalEmissiveRadiance+=gE;",trans:"reflectedLight.indirectDiffuse*=vI.x;reflectedLight.indirectSpecular*=vI.x;"}),I=new ln;I.box(0,8.6,-.6,4.8,.3,5.6,{inf:c});for(let T=0;T<8;T++){for(let S of[-1,1])I.box(S*2.35,9.4,-3.1+T*.72,.18,1.7+T%2*.4,.55,{inf:T%3?c:o,tz:.5});T<7&&(I.box(-2.1+T*.7,9.4,2.15,.55,1.6+T%2*.4,.18,{inf:c,tx:.5}),I.box(-2.1+T*.7,9.4,-3.35,.55,1.6+T%2*.4,.18,{inf:c,tx:.5}))}for(let T of[-1,1])I.box(T*2.2,7.2,1.2,.3,3.2,.5,{inf:o}),I.box(T*2.2,7,-2.4,.3,3.2,.5,{inf:o}),I.box(T*2.1,11,-3.2,.2,5.5,.2,{inf:c}),I.box(T*2.1,12,-2.6,.06,3,1.2,{inf:l});let w=I.geo(),R=n.head.bones;[[-44,-150],[-16,-172],[20,-160],[48,-178]].forEach(([T,S],b)=>{let D=new We,O=[],k={},q={};for(let F of R){let N=new hi,K=new z(...F.pos);q[F.name]=K,F.parent>=0?(N.position.copy(K).sub(q[R[F.parent].name]),O[F.parent].add(N)):(N.position.copy(K),D.add(N)),O.push(N),k[F.name]=N}D.updateMatrixWorld(!0);let P=new bi(n.geo.body,M);P.bind(new Si(O),new zt),P.castShadow=P.receiveShadow=!0,P.frustumCulled=!1,D.add(P),y(w,k.root).position.copy(q.root).negate(),t.e.scene.add(D),this.beasts.push({g:D,b:k,rest:q,x:T,z:S,x0:T,z0:S,h:0,ph:L(0,9),hp:100,max:100,st:0,sp:0,hit:0,i:b,kind:"beast",cd:0,fall:0,roar:L(2,12)})})}launch(t){(t==="tower"?this.towers:this.beasts).forEach((e,n)=>{e.st===0&&(e.st=1,e.wait=n*1.8,e.g&&(e.g.visible=!0))})}center(t,e){return e.set(t.x,Bt(t.x,t.z)+(t.kind==="tower"?11:5.4),t.z)}live(t){return(t==="tower"?this.towers:this.beasts).filter(e=>e.st<9).length}damage(t,e,n){return t.st>=9||t.st===0&&t.kind==="tower"?!1:(t.hp-=e,t.hit=1,t.hp<=0?(this.destroy(t),!0):!1)}splash(t,e,n){let i=0,r=this._c||(this._c=new z);for(let o of[...this.towers,...this.beasts]){if(o.st>=9||!o.g.visible)continue;this.center(o,r);let a=Math.hypot(t.x-r.x,t.z-r.z),c=Math.abs(t.y-r.y),l=e+(o.kind==="tower"?4.5:4);a<l&&c<(o.kind==="tower"?14:7)+e*.5&&this.damage(o,n*at(1.35-a/l,.35,1),t)&&i++}return i}ray(t,e,n){let i=null,r=n,o=new z;for(let a of[...this.towers,...this.beasts]){if(a.st>=9||!a.g.visible)continue;this.center(a,o);let c=a.kind==="tower"?[-7,0,7]:[0];for(let l of c){let u=o.x-t.x,f=o.y+l-t.y,p=o.z-t.z,h=u*e.x+f*e.y+p*e.z;if(h<0||h>r)continue;let g=u*u+f*f+p*p-h*h,v=a.kind==="tower"?5.2:5.6;g<v*v&&(r=h-3,i=a)}}return i?{t:r,o:i}:null}debris(t,e,n,i,r=1){for(let o=0;o<e;o++){let a=this.dp[this.dh];this.dh=(this.dh+1)%this.dn,a.p.set(t.x+L(-i,i),t.y+L(-i,i)*1.8,t.z+L(-i,i));let c=L(0,ee);a.v.set(Math.cos(c)*n*Ct(),L(.2,1.1)*n,Math.sin(c)*n*Ct()),a.w.set(L(-6,6),L(-6,6),L(-6,6)),a.s.set(L(.2,.6)*r,L(1,4.2)*r,L(.2,.7)*r),a.t=0,a.q.setFromEuler(new Oe(L(0,6),L(0,6),0))}}destroy(t){let e=this.W;t.st=9,t.fall=0;let n=this.center(t,new z);if(e.score.siege++,t.kind==="tower"){t.g.visible=!1,e.magic.explode(n,{r:15,force:17,big:1.5}),e.later(.18,()=>e.magic.explode(n.clone().add(new z(L(-2,2),7,L(-2,2))),{r:8,force:9,scorch:0})),e.later(.4,()=>e.magic.explode(n.clone().add(new z(L(-2,2),-8,L(-2,2))),{r:14,force:12})),this.debris(n,85,17,4.5);for(let i=0;i<4;i++)e.magic.fire(t.x+L(-5,5),t.z+L(-5,5),L(14,30),L(1.4,2.4));e.shake(1.2,n),e.audio.crash(n)}else e.audio.beast(n,1),e.shake(.5,n);e.onSiege&&e.onSiege(t)}update(t,e){let n=this.W,i=n.army;i.obst.length=0;for(let o of this.towers){if(!o.g.visible&&o.st!==0||o.st===0)continue;if(o.wait-=t,o.wait>0&&o.g.position.set(o.x,Bt(o.x,o.z),o.z),o.st===1&&o.wait<=0){let l=(o.z<-60?6.4:3.3)*(1-.6*o.hit);o.z+=l*t;for(let u of o.wh)u.rotation.x+=l*t/1.6;o.z>-9.8&&(o.z=-9.8,o.st=2,n.shake(.35,o.g.position),n.audio.crash(o.g.position,.5)),Ct()<t*7&&n.P.emit(2,o.x+L(-4,4),Bt(o.x,o.z)+.4,o.z-L(2,5),0,.6,-1,2.2,.8,3.2,.09,.075,.06,.8)}o.st===2&&(o.drop=Math.min(1,o.drop+t*.75),n.breaching++),o.hit=Math.max(0,o.hit-t*1.6);let a=Bt(o.x,o.z);o.g.position.set(o.x,a,o.z),o.g.rotation.set(Math.sin(e*2.1+o.i)*.008+o.hit*Math.sin(e*30)*.012,0,Math.sin(e*1.7+o.i*2)*.01),o.ramp.rotation.x=lt(0,1.5,o.drop*o.drop);for(let[l,u]of o.torch.entries())n.torches.add(o.x+u[0],a+u[1],o.z+u[2],1.7,(o.i*.17+l*.2)%1);let c=[[-2,24,-1,0],[1.5,24,1.4,.4],[2.2,24,-1.2,.7],[-1.4,24,1.6,.2],[0,24,0,.9],[.4,14.9,3,.5],[-1.6,14.9,2.6,.3]];for(let l of c)i.crew(o.x+l[0],a+l[1]-.05,o.z+l[2],l[3]-.4,e*3.4+l[3]*20,o.st===2?2:6,0,l[3],l[3]>.5?1:0,.8,0,1.05);o.hp<60&&Ct()<t*16*(1-o.hp/100)+t*4&&n.P.emit(0,o.x+L(-3,3),a+L(5,22),o.z+3.6,0,2,0,L(.5,1),.7,2),o.hp<60&&Ct()<t*5&&n.P.emit(1,o.x+L(-3,3),a+L(14,24),o.z,0,2,0,L(3,5),1.4,5,.05,.045,.045,.5),i.obst.push({x:o.x,z:o.z,r:5.2})}let r=n.hero;for(let o of this.beasts){if(!o.g.visible)continue;let a=o.b;o.hit=Math.max(0,o.hit-t*1.4);let c=0,l=Bt(o.x,o.z);if(o.st===1&&(o.wait-=t,o.wait<=0)){let d=o.x0*.45,y=-13,_=r.mode==="ground"&&Math.hypot(r.pos.x-o.x,r.pos.z-o.z)<34;_&&(d=r.pos.x,y=r.pos.z);let M=d-o.x,I=y-o.z,w=Math.hypot(M,I);o.h+=at(Ze(o.h,Math.atan2(M,I)),-1,1)*t*1.1;let R=_?6.5:4;c=w>R?(w>40?8.2:6)*(1-.5*o.hit):0,o.cd-=t,w<=R+.8&&o.cd<=0&&(o.cd=2.4,o.stomp=1,n.later(.35,()=>{if(o.st===1){n.shake(.55,o.g.position),n.audio.thud(o.g.position);for(let T=0;T<14;T++)n.P.emit(2,o.x+Math.sin(o.h)*5+L(-2,2),l+.4,o.z+Math.cos(o.h)*5+L(-2,2),L(-4,4),L(1,3),L(-4,4),L(1.2,2.2),.8,3.4,.1,.085,.07,1.2);_?r.hurt(24,o.g.position,9):n.ram()}}))}if(o.sp=Tt(o.sp,c,2.2,t),o.x+=Math.sin(o.h)*o.sp*t,o.z+=Math.cos(o.h)*o.sp*t,o.sp>1){let d=o.ph;if(o.ph+=t*o.sp*.52,Math.floor(d/Math.PI)!==Math.floor(o.ph/Math.PI)){n.e.camera.position.distanceTo(o.g.position)<90&&n.shake(.1,o.g.position),n.audio.step(o.g.position);for(let _=0;_<3;_++)n.P.emit(2,o.x+L(-2,2),l+.2,o.z+L(-3,3),L(-1,1),1,L(-1,1),1.4,.5,2.2,.09,.075,.06,1)}if(o.st===1)for(let y=0;y<60;y++){let _=Ct()*5e3|0;i.hp[_]>0&&i.st[_]<=2&&Math.hypot(i.x[_]-o.x,i.z[_]-o.z)<3.4&&(i.kill(_),i.st[_]=3,i.t[_]=0,i.vx[_]=L(-5,5),i.vy[_]=L(4,8),i.vz[_]=L(-5,5),i.tv[_]=L(-6,6))}}o.stomp=Math.max(0,(o.stomp||0)-t*1.1);let u=o.ph,f=at(o.sp/6),p=Math.sin(e*1.3+o.i),h=Math.sin(o.stomp*Math.PI);if(o.st===9&&(o.fall=Math.min(1,o.fall+t*.75),o.fall>=.72&&!o.down)){o.down=1,n.shake(.9,o.g.position),n.audio.crash(o.g.position,.8),i.blast(o.g.position,8,7);for(let d=0;d<34;d++)n.P.emit(2,o.x+L(-5,5),l+.4,o.z+L(-5,5),L(-6,6),L(.5,3),L(-6,6),L(2,3.4),1.2,5,.1,.085,.07,1.2)}let g=o.fall*o.fall*(3-2*o.fall);o.g.position.set(o.x,l-g*.2+Math.abs(Math.sin(u))*.12*f+g*1.6,o.z),o.g.rotation.set(0,o.h,g*1.45*(o.i%2?1:-1),"YXZ");let v=(d,y)=>{let _=Math.sin(u+y),M=Math.max(0,Math.cos(u+y));a[d[0]].rotation.x=-_*.42*f-(d[0][0]==="F"?h*.9:0)+g*.4,a[d[1]].rotation.x=M*.75*f+(d[0][0]==="F"?h*.8:0)+g*.5,a[d[2]].rotation.x=-M*.35*f+_*.12*f};v(["F0L","F1L","F2L"],0),v(["H0R","H1R","H2R"],.5),v(["F0R","F1R","F2R"],Math.PI),v(["H0L","H1L","H2L"],Math.PI+.5),a.chest.rotation.set(-h*.34+.03*Math.sin(u*2)*f,.04*Math.sin(u)*f,.05*Math.sin(u)*f),a.pelvis.rotation.z=-.05*Math.sin(u)*f,o.roar-=t;let m=o.roar<1.4?Math.sin(at(1-o.roar/1.4)*Math.PI):0;o.roar<0&&(o.roar=L(9,20)),o.roar<1.4&&!o.rd&&o.st<9&&(o.rd=1,n.audio.beast(o.g.position,.6)),o.roar>2&&(o.rd=0),a.neck.rotation.set(.1+.05*p-.4*m+.1*Math.sin(u*2+.6)*f,.1*Math.sin(e*.6+o.i),0),a.head.rotation.set(-.05-.25*m+h*.4,.08*Math.sin(e*.8),0),a.jaw.rotation.x=.05+.45*m+.04*p;for(let d=0;d<4;d++)a["tail"+d].rotation.set(.1+.05*p,.16*Math.sin(e*1.4-d*.6+o.i),0);if(o.st<9){i.obst.push({x:o.x,z:o.z,r:o.st===0?3.4:0});for(let d of[-1,1]){let y=a.root.localToWorld(new z(d*2.1,8.6,-3.2));n.torches.add(y.x,y.y,y.z,1.5,(o.i*.21+d*.1+.2)%1)}for(let d=0;d<4;d++){let y=a.root.localToWorld(new z(-1.4+d*.95,3.75,d%2*2-1.2));i.crew(y.x,y.y,y.z,o.h+cg(d),e*3+d*7,6,0,(d*.27+.1)%1,d%2,.8,0,1)}}}for(let o=0;o<this.dn;o++){let a=this.dp[o];if(a.t>14)continue;a.t+=t;let c=Bt(a.p.x,a.p.z)+.2;(a.p.y>c||a.v.y>0)&&(a.v.y-=15*t,a.p.addScaledVector(a.v,t),this._q.set(a.w.x*t*.5,a.w.y*t*.5,a.w.z*t*.5,1).normalize(),a.q.premultiply(this._q),a.p.y<c&&(a.p.y=c,a.v.y<-5?(a.v.multiplyScalar(.35),a.v.y*=-1):a.v.set(0,0,0))),a.t>10&&(a.p.y-=t*.4),a.t>14&&(a.p.y=-90),a.t<3&&Ct()<t*.8&&this.W.P.emit(0,a.p.x,a.p.y,a.p.z,0,.8,0,.6,.35,.8),this.deb.setMatrixAt(o,this._m.compose(a.p,a.q,a.s))}this.deb.instanceMatrix.needsUpdate=!0}},cg=s=>[-.5,.3,.8,-1][s];var Ie=()=>new z,vo=class{constructor(t){this.W=t,this.balls=[],this.fires=[],this.flash=0,this.bolts=[],this.rings=[],this.arcs=[];let e=420;this.boltM=new ue({transparent:!0,depthWrite:!1,blending:yn,side:Me,uniforms:{uK:{value:1},uC:{value:new z(1,1,1)}},vertexShader:"attribute vec3 d;attribute vec2 s;varying float vS,vW;void main(){vec3 c=normalize(cameraPosition-position);vec3 r=normalize(cross(d,c));float dist=length(cameraPosition-position);float w=max(s.y*5.,dist*.0045*min(1.,s.y*2.5));vS=s.x;vW=s.y;gl_Position=projectionMatrix*viewMatrix*vec4(position+r*s.x*w,1.);}",fragmentShader:"varying float vS,vW;uniform float uK;uniform vec3 uC;void main(){float a=abs(vS);float core=smoothstep(.22,.05,a),gl=exp(-a*a*7.)-.0009;gl_FragColor=vec4((vec3(1.)*core*26.+uC*gl*3.4)*uK*min(1.,vW*1.6+.12),1.);}"});for(let c=0;c<8;c++){let l=new Pe;l.setAttribute("position",new Kt(new Float32Array(e*4*3),3)),l.setAttribute("d",new Kt(new Float32Array(e*4*3),3)),l.setAttribute("s",new Kt(new Float32Array(e*4*2),2));let u=new Uint16Array(e*6);for(let h=0;h<e;h++)u.set([h*4,h*4+1,h*4+2,h*4+2,h*4+1,h*4+3],h*6);l.setIndex(new Kt(u,1));let f=this.boltM.clone(),p=new Zt(l,f);p.frustumCulled=!1,p.visible=!1,p.renderOrder=30,t.e.scene.add(p),this.bolts.push({q:p,g:l,t:9,life:1,MAXS:e})}let n=new Gn(2,2);n.rotateX(-Math.PI/2);for(let c=0;c<10;c++){let l=new Zt(n,new ue({transparent:!0,depthWrite:!1,blending:yn,side:Me,uniforms:{uT:{value:0},uC:{value:Ie()}},vertexShader:"varying vec2 q;void main(){q=uv*2.-1.;vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);p.z-=.002*p.w;gl_Position=p;}",fragmentShader:"varying vec2 q;uniform float uT;uniform vec3 uC;void main(){float r=length(q);float w=.05+.16*(1.-uT);float a=smoothstep(w,0.,abs(r-uT*.95))*(1.-uT)*(1.-uT)+smoothstep(uT,uT*.3,r)*.10*(1.-uT);gl_FragColor=vec4(uC*a,1.);}"}));l.visible=!1,l.frustumCulled=!1,l.renderOrder=11,t.e.scene.add(l),this.rings.push({m:l,t:9,life:1})}this.hits=[0,1,2,3,4,5].map(()=>new he(0,1,0,-9)),this.hi=0,this.shieldM=new ue({transparent:!0,depthWrite:!1,blending:yn,side:Me,uniforms:{...Pt,uK:{value:0},uH:{value:this.hits}},vertexShader:"varying vec3 vN,vP,vL;void main(){vL=normalize(position);vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 vN,vP,vL;uniform float uK,uTime;uniform vec4 uH[6];uniform sampler2D tNoise2;
        vec2 hex(vec2 p){vec2 s=vec2(1.,1.732);vec2 a=mod(p,s)-s*.5,b=mod(p+s*.5,s)-s*.5;vec2 g=dot(a,a)<dot(b,b)?a:b;g=abs(g);return vec2(.5-max(g.x,dot(g,normalize(s))),0.);}
        void main(){float f=1.-abs(dot(normalize(cameraPosition-vP),vN));vec2 q=vec2(atan(vL.x,vL.z)*4.7,asin(clamp(vL.y,-1.,1.))*5.);float h=smoothstep(.055,.0,hex(q*1.5).x);float n=texture2D(tNoise2,q*.09+uTime*.03).r;float rise=smoothstep(uK*2.4-1.2,uK*2.4-1.5,vL.y);float edge=smoothstep(.10,0.,abs(vL.y-(uK*2.4-1.35)))*step(uK,.98);
          float hit=0.;for(int i=0;i<6;i++){float t=uTime-uH[i].w;if(t<1.4){float d=acos(clamp(dot(vL,uH[i].xyz),-1.,1.));hit+=exp(-pow((d-t*1.9)*7.,2.))*exp(-t*2.6)*2.6+exp(-d*d*9.)*exp(-t*4.)*3.;}}
          float band=pow(.5+.5*sin(vL.y*18.-uTime*2.4+n*6.),6.);float a=pow(f,3.2)*.85+h*(.05+.22*band+.30*min(hit,2.))+min(hit,1.6)*.16+.012;a*=rise;vec3 c=mix(vec3(.12,.42,1.),vec3(.75,.93,1.),clamp(pow(f,5.)+hit*.6,0.,1.));c=mix(c,vec3(1.,.75,.4),clamp(hit*.35,0.,.6));gl_FragColor=vec4(c*(a*1.9+edge*2.),1.);}`}),this.shield=new Zt(new Zr(1,24),this.shieldM),this.shield.visible=!1,this.shield.renderOrder=22,this.shield.frustumCulled=!1,t.e.scene.add(this.shield),this.sk=0,this.sr=6;let i=26,r=new Pe;this.tn=i,this.tp=new Float32Array(i*2*3),r.setAttribute("position",new Kt(this.tp,3));let o=new Float32Array(i*2*2),a=[];for(let c=0;c<i;c++)if(o.set([c/(i-1),0,c/(i-1),1],c*4),c<i-1){let l=c*2;a.push(l,l+1,l+2,l+2,l+1,l+3)}r.setAttribute("uv",new Kt(o,2)),r.setIndex(a),this.trailM=new ue({transparent:!0,depthWrite:!1,blending:yn,side:Me,uniforms:{uK:{value:0},tNoise2:Pt.tNoise2},vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 q;uniform float uK;uniform sampler2D tNoise2;void main(){float n=texture2D(tNoise2,q*vec2(.9,.25)).g;float a=pow(1.-q.x,1.7)*smoothstep(0.,.07,q.x)*smoothstep(0.,.75,q.y)*smoothstep(1.02,.93,q.y);gl_FragColor=vec4(mix(vec3(.12,.45,1.4),vec3(2.4,3.2,4.),q.y*q.y)*a*uK*(.4+n)*1.5,1.);}"}),this.trail=new Zt(r,this.trailM),this.trail.frustumCulled=!1,this.trail.renderOrder=21,t.e.scene.add(this.trail),this.th=[]}ring(t,e,n,i=.6){let r=this.rings[0];for(let o of this.rings)o.t>r.t&&(r=o);r.t=0,r.life=i,r.m.visible=!0,r.m.position.copy(t),r.m.position.y+=.35,r.m.scale.setScalar(e),r.m.material.uniforms.uC.value.set(...n)}bolt(t,e,{w:n=1,life:i=.42,branches:r=5,jag:o=.16,col:a=[.42,.62,1.5]}={}){let c=this.bolts[0];for(let d of this.bolts)d.t/d.life>c.t/c.life&&(c=d);let l=c.g.attributes.position.array,u=c.g.attributes.d.array,f=c.g.attributes.s.array,p=0,h=(d,y,_,M)=>{if(p>=c.MAXS)return;let I=y.x-d.x,w=y.y-d.y,R=y.z-d.z,T=p*12;l.set([d.x,d.y,d.z,d.x,d.y,d.z,y.x,y.y,y.z,y.x,y.y,y.z],T);for(let S=0;S<4;S++)u.set([I,w,R],T+S*3);f.set([-1,_,1,_,-1,M,1,M],p*8),p++},g=(d,y,_,M,I)=>{let w=[d.clone(),y.clone()],R=d.distanceTo(y)*o;for(let T=0;T<_;T++){let S=[w[0]];for(let b=0;b<w.length-1;b++){let D=w[b].clone().lerp(w[b+1],L(.4,.6));D.x+=L(-R,R),D.y+=L(-R,R)*.5,D.z+=L(-R,R),S.push(D,w[b+1])}w=S,R*=.52}for(let T=0;T<w.length-1;T++)h(w[T],w[T+1],lt(M,I,T/(w.length-1)),lt(M,I,(T+1)/(w.length-1)));return w},v=g(t,e,6,n*.8,n),m=t.distanceTo(e);for(let d=0;d<r;d++){let y=v.length*L(.12,.85)|0,_=v[y],M=e.clone().sub(t).normalize(),I=_.clone().addScaledVector(M,m*L(.1,.3));I.x+=L(-1,1)*m*.2,I.z+=L(-1,1)*m*.2,I.y+=L(-.2,.4)*m*.06,g(_,I,4,n*.4,n*.05)}c.g.setDrawRange(0,p*6);for(let d of["position","d","s"])c.g.attributes[d].needsUpdate=!0;return c.t=0,c.life=i,c.q.visible=!0,c.q.material.uniforms.uC.value.set(...a),v}flashAt(t,e){e>this.flash*.6&&(Pt.uFlashPos.value.copy(t),this.flash=Math.max(this.flash,e))}lightning(t,{r:e=8.5,dmg:n=36,quiet:i=!1,hero:r=!0}={}){let o=this.W,a=Ie().set(t.x+L(-50,50),L(270,340),t.z+L(-70,20));this.bolt(a,t,{w:1.15,life:.55,branches:7}),o.later(.09,()=>this.bolt(a,t,{w:.8,life:.3,branches:3})),this.flashAt(Ie().set(t.x,t.y+46,t.z),3.2),Fe.burst(Ie().set(t.x,t.y+4,t.z),Ie().set(26,36,60),70,.5);let c=o.P;c.burst(3,t,70,24,.9,.035,.012,[3.4,4.6,8],{up:7,drag:.7}),c.burst(5,t,16,5,.5,1.3,.2,[1.1,1.7,4]),c.burst(2,t,16,8,2.2,1,4.6,[.11,.1,.1],{flat:.25,up:1.2,drag:1.6}),c.burst(4,t,26,9,2,.05,.02,[4,2,.7],{up:4}),this.ring(t,e*1.6,[1.6,2.6,6],.5);let l=Bt(t.x,t.z);t.y-l<4&&(o.terrain.scorch(t.x,t.z,e*.62,.95),this.fire(t.x,t.z,5,.8));let u=o.army.blast(t,e,11.5,{up:1.15,char:1});o.siege.splash(t,3.5,n);for(let f=0;f<3;f++){let p=o.army.nearest(t.x+L(-20,20),t.z+L(-20,20),9);if(p>=0){let h=Ie().set(o.army.x[p],o.army.y[p]+1.2,o.army.z[p]);this.bolt(Ie().set(t.x,t.y+1,t.z),h,{w:.22,life:.32,branches:0,jag:.12}),u+=o.army.blast(h,2.6,7,{char:1})}}return o.shake(.85,t),o.audio.thunder(t,1),o.credit(u),u}strikeDistant(){let t=L(-1.2,1.2),e=L(700,1500),n=Ie().set(Math.sin(t)*e,L(40,160),-Math.cos(t)*e-60),i=n.clone();i.y=L(620,800),i.x+=L(-120,120),Ct()<.6&&this.bolt(i,n,{w:2.8,life:.45,branches:6,jag:.13}),this.flashAt(i,L(.5,1.3)),this.W.audio.thunder(n,.35,e/900)}fireball(t,e,{sp:n=78,owner:i="hero",r=9,col:o}={}){this.balls.push({p:t.clone(),v:e.clone().multiplyScalar(n),t:0,owner:i,r}),this.W.audio.cast("fire",t),this.W.P.burst(3,t,14,8,.4,.02,.01,[6,3,1])}fire(t,e,n=12,i=1){this.fires.length>46&&this.fires.shift(),this.fires.push({x:t,z:e,y:Bt(t,e),t:0,life:n,size:i,a:0})}explode(t,{r:e=9,force:n=13,big:i=1,scorch:r=1,dmg:o=30,hero:a=!1}={}){let c=this.W,l=c.P,u=Bt(t.x,t.z),f=t.y-u<e*.6;l.burst(0,t,46*i|0,16*i,1.15,1.5*i,6.2*i,[1.15,1,.9],{up:4,drag:2.4,flat:f?.7:1}),l.burst(0,t,16,6,.8,2.8*i,7*i,[1.5,1.3,1.1],{drag:3}),l.burst(1,t,20*i|0,8*i,3.6,2*i,7.5*i,[.055,.048,.046],{up:4.5,drag:1.6}),l.burst(4,t,70*i|0,17,2.6,.07,.03,[6,2.2,.4],{up:8,drag:.9}),l.burst(3,t,46*i|0,30,.9,.045,.015,[8,4.2,1.4],{up:6,drag:1}),f&&(l.burst(2,t,18,11*i,2.6,1.4,6*i,[.12,.1,.08],{flat:.15,drag:1.8}),r&&c.terrain.scorch(t.x,t.z,e*.9,1),r&&this.fire(t.x,t.z,L(8,14),1.3*i)),Fe.burst(Ie().set(t.x,t.y+3,t.z),Ie().set(95,36,9).multiplyScalar(i),e*7.5,.9),this.ring(Ie().set(t.x,Math.max(u,t.y-1),t.z),e*2,[5,1.9,.5],.55);let p=c.army.blast(t,e*1.15,n,{char:.75});return o&&c.siege.splash(t,e*.35,o),c.shake(.75*i,t),c.audio.boom(t,i),a&&c.credit(p),p}shieldHit(t){let e=this.hits[this.hi++%6],n=Ie().copy(t).sub(this.shield.position).normalize();e.set(n.x,n.y,n.z,Pt.uTime.value)}update(t,e){let n=this.W,i=n.P;this.flash*=Math.exp(-t*7.5),this.flash<.004&&(this.flash=0),Pt.uFlash.value=this.flash*(this.flash>.05?.72+.5*Math.sin(e*88)*Math.sin(e*47):1);for(let u of this.bolts){if(!u.q.visible)continue;u.t+=t;let f=1-u.t/u.life;if(f<=0){u.q.visible=!1;continue}u.q.material.uniforms.uK.value=f*f*(.65+.6*Math.abs(Math.sin(u.t*70)))}for(let u of this.rings){if(!u.m.visible)continue;u.t+=t;let f=u.t/u.life;if(f>=1){u.m.visible=!1;continue}u.m.material.uniforms.uT.value=1-Math.pow(1-f,2.4)}let r=Ie();for(let u=this.balls.length-1;u>=0;u--){let f=this.balls[u];f.t+=t,f.v.y-=5*t;let p=null,h=3;for(let v=0;v<h&&!p;v++){f.p.addScaledVector(f.v,t/h);let m=Bt(f.p.x,f.p.z);if(f.p.y<m+.3&&(f.p.y=m+.3,p="g"),!p){let d=f.v.length();r.copy(f.v).divideScalar(d),n.siege.ray(f.p,r,5)?p="s":f.p.y-m<2.4&&n.army.nearest(f.p.x,f.p.z,1.1)>=0?p="a":n.boss.active&&n.boss.test(f.p,2.6)?p="d":f.p.z>-3.2&&f.p.z<2.5&&f.p.y<25&&f.owner==="hero"&&n.hero.mode!=="tower"&&(p="w")}}let g=Math.max(1,Math.round(t*150));for(let v=0;v<g;v++){let m=v/g;r.copy(f.p).addScaledVector(f.v,-t*m),i.emit(0,r.x+L(-.2,.2),r.y+L(-.2,.2),r.z+L(-.2,.2),f.v.x*.12+L(-1,1),f.v.y*.12+L(-1,1),f.v.z*.12+L(-1,1),L(.28,.6),.95,.35,1.5,1.25,1.1,2),Ct()<.5&&i.emit(4,r.x,r.y,r.z,L(-3,3),L(-2,3),L(-3,3),L(.5,1.3),.045,.02,6,2.4,.5,1),Ct()<.2&&i.emit(1,r.x,r.y,r.z,0,.5,0,L(1,1.8),.5,1.6,.05,.045,.045,1)}(u===0||f.owner==="hero")&&Fe.set(1,f.p,r.set(34,14,4),38),(p||f.t>5)&&(Fe.off(1),p==="d"?(n.boss.damage(46,f.p),this.explode(f.p,{r:7,force:6,scorch:0,dmg:0,hero:!0})):this.explode(f.p,{r:f.r,hero:!0,dmg:34}),this.balls.splice(u,1))}for(let u=this.fires.length-1;u>=0;u--){let f=this.fires[u];if(f.t+=t,f.t>f.life){this.fires.splice(u,1);continue}let p=at((f.life-f.t)/3)*at(f.t*2+.3);f.a+=t*13*p*Math.min(1.8,f.size);let h=f.size;for(;f.a>1;){f.a-=1;let g=L(0,ee),v=Math.sqrt(Ct())*2.1*h;i.emit(0,f.x+Math.cos(g)*v,f.y+.35,f.z+Math.sin(g)*v,L(-.2,.2),L(1.4,2.9)*Math.sqrt(h),L(-.2,.2),L(.6,1.15),.55*h*p+.15,1.35*h*p+.2),Ct()<.16&&i.emit(1,f.x+L(-1,1),f.y+2.4*h,f.z+L(-1,1),0,2.2,0,L(3,5.5),1.2*h,4.6*h,.05,.045,.045,.4),Ct()<.32&&i.emit(4,f.x+L(-1,1)*h,f.y+1,f.z+L(-1,1)*h,L(-1,1),L(2,5),L(-1,1),L(1,2.6),.04,.02,5,1.8,.3,.6)}}let o=n.hero,a=o.shielding;this.sk=Tt(this.sk,a?1:0,a?5.5:7,t),this.shield.visible=this.sk>.02,this.shieldM.uniforms.uK.value=this.sk;let c=o.mode==="tower"?9.8:o.mode==="ride"?24:4.4;if(this.sr=Tt(this.sr,c,6,t),this.shield.position.copy(o.mode==="ride"?n.ilmar.pos:o.pos),o.mode!=="ride"&&(this.shield.position.y+=.6),this.shield.scale.setScalar(this.sr),a&&Ct()<t*40){let u=L(0,ee);i.emit(5,this.shield.position.x+Math.cos(u)*this.sr,this.shield.position.y+L(-.5,2),this.shield.position.z+Math.sin(u)*this.sr,0,2,0,.9,.18,.05,.6,1.5,4)}let l=o.trail;if(l>0){o.tipWorld(r);let u=Ie();o.gripWorld(u),this.th.unshift([r.clone(),u])}else this.th.length&&this.th.pop();if(this.th.length>this.tn&&(this.th.length=this.tn),this.trailM.uniforms.uK.value=Tt(this.trailM.uniforms.uK.value,l>0?1:0,l>0?30:9,t),this.trail.visible=this.th.length>1,this.trail.visible){for(let u=0;u<this.tn;u++){let f=this.th[Math.min(u,this.th.length-1)],p=lt(.3,.92,u/this.tn);this.tp.set([lt(f[1].x,f[0].x,p),lt(f[1].y,f[0].y,p),lt(f[1].z,f[0].z,p),lt(f[1].x,f[0].x,1.12),lt(f[1].y,f[0].y,1.12),lt(f[1].z,f[0].z,1.12)],u*6)}this.trail.geometry.attributes.position.needsUpdate=!0}}breath(t,e,n,i){let r=this.W,o=r.P,a=t.mouth(Ie()),c=e.clone().sub(a),l=c.length();c.divideScalar(l);let u=i.sp||62,f=i.cold,p=f?[.35,1.15,3.6]:[.8,.66,.55],h=n*(f?150:230),g=Math.floor(h)+(Ct()<h%1?1:0),v=!1,m=this.shield.position,d=this.sr,y=l;if(!f&&this.sk>.6){let w=a.clone().sub(m),R=w.dot(c),T=w.lengthSq()-d*d*1.04,S=R*R-T;if(S>0){let b=-R-Math.sqrt(S);b>0&&b<l+8&&(v=!0,y=b)}}let _=at(y/u*1.25,.35,1.5);for(let w=0;w<g;w++){let R=L(.86,1.12)*u,T=i.spread||.055,S=c.x*R+L(-1,1)*u*T,b=c.y*R+L(-1,1)*u*T,D=c.z*R+L(-1,1)*u*T,O=Ct()*n;o.emit(0,a.x+S*O,a.y+b*O,a.z+D*O,S+t.vel.x*.25,b,D+t.vel.z*.25,_*L(.8,1.1),.7,L(3.6,6.4),p[0]*1.25,p[1]*1.2,p[2]*1.1,.42),w%7===0&&o.emit(4,a.x,a.y,a.z,S*.9+L(-5,5),b*.9+L(-4,6),D*.9+L(-5,5),L(1,2.4),.08,.03,f?1:6,f?3:2.2,f?7:.4,.6),w%6===0&&!f&&o.emit(1,a.x+c.x*y*.7,a.y+c.y*y*.7+2,a.z+c.z*y*.7,c.x*12,5,c.z*12,L(2.5,4),2,8,.05,.045,.045,1)}let M=a.clone().addScaledVector(c,y),I=.8+.35*Math.sin(Pt.uTime.value*31)*Math.sin(Pt.uTime.value*19);if(Fe.set(f?1:0,Ie().copy(M).addScaledVector(c,-Math.min(6,y*.2)).add(Ie().set(0,3.5,0)),f?Ie().set(14,46,95).multiplyScalar(I):Ie().set(120,44,10).multiplyScalar(I*(v?.28:r.hero.pos.distanceTo(M)<22?.42:.85)),95),v){Ct()<n*14&&this.shieldHit(M);for(let w=0;w<g*.7;w++){let R=M.clone().sub(m).normalize(),T=Ie().set(L(-1,1),L(-1,1),L(-1,1)).cross(R).normalize();o.emit(0,M.x,M.y,M.z,T.x*22+R.x*7,T.y*22+R.y*7,T.z*22+R.z*7,L(.3,.6),.9,2.4,.55,.42,.36,1.6),Ct()<.5&&o.emit(3,M.x,M.y,M.z,T.x*30,T.y*30+4,T.z*30,L(.3,.8),.04,.01,5,5,7,1)}}return{p:M,blocked:v,d:c}}};var hn=(s=0,t=0,e=0)=>new z(s,t,e),xo=class{constructor(t,e){this.W=t,this.d=e,this.hp=this.max=1400,this.active=!1,this.st="circle",this.t=0,this.a=0,this.tgt=hn(),this.aim=hn(),this.burnT=0,this.next=14,this.dead=!1,e.pos.set(60,150,-420),e.yaw=.2,e.speed=24,this.spine=["head","neck2","chest","pelvis","tail4"].map(n=>[n,n==="head"?3:n==="chest"?5:n==="pelvis"?3.6:2.4]),this.sp=hn(),this.canBurn=!0}test(t,e){for(let[n,i]of this.spine)if(this.d.b[n].getWorldPosition(this.sp),this.sp.distanceToSquared(t)<(i+e)*(i+e))return!0;return!1}ray(t,e,n,i=1.6){let r=n;for(let[o,a]of this.spine){this.d.b[o].getWorldPosition(this.sp);let c=this.sp.sub(t),l=c.dot(e);if(l<0||l>r)continue;let u=c.lengthSq()-l*l,f=a+i+l*.012;u<f*f&&(r=l)}return r<n?r:null}damage(t,e){if(!this.active||this.dead)return;this.hp-=t,this.d.hit=1;let n=this.W;e&&n.P.burst(3,e,30,18,.8,.05,.02,[8,3,.8],{up:3}),Ct()<.35&&n.audio.roar(this.d.pos,.55,1.25),this.hp<=0?this.die():this.st==="breathe"&&Ct()<t/170&&(this.st="leave",this.t=0)}die(){this.dead=!0,this.st="fall",this.t=0,this.d.dead=1,this.d.deadRoll=this.d.roll,this.d.glowT=0,this.d.jawT=1;{let t=this.d.pos,e=at(t.x*.6,-42,42),n=at(t.z,-120,-66),i=Bt(e,n)+3,r=t.z>-14?13:4,o=(r+Math.sqrt(r*r+22*Math.max(t.y-i,4)))/11;this.land=hn(e,i,n),this.fv=hn((e-t.x)/o,r,(n-t.z)/o)}this.W.audio.roar(this.d.pos,1.2,.7),this.W.magic.explode(this.d.pos.clone(),{r:10,force:4,scorch:0,dmg:0}),Fe.off(0),this.W.onBossDown&&this.W.onBossDown()}begin(){this.active=!0,this.st="circle",this.t=0,this.next=2.5}update(t,e){let n=this.W,i=this.d,r=n.hero;if(this.t+=t,this.st==="fall"){let c=Math.max(Bt(i.pos.x,i.pos.z),0);if(this.down)i.deadRoll=Tt(i.deadRoll,Math.round(i.deadRoll/ee)*ee+.38,5,t),i.pitch=Tt(i.pitch,-.02,5,t),i.pos.y=Tt(i.pos.y,c+2.1,5,t),i.flapT=0,i.amp=Tt(i.amp,0,4,t),i.foldT=.72,i.jawT=.35,i.yr=0,i.U.uChar.value=Tt(i.U.uChar.value,.5,.3,t);else if(this.fv.y-=11*t,i.pos.addScaledVector(this.fv,t),i.pitch=Tt(i.pitch,-.75,1,t),i.deadRoll+=t*1.5,i.yaw+=t*.5,i.flapT=.15,i.foldT=.55,i.yr=1,Ct()<t*60&&n.P.emit(0,i.pos.x+L(-3,3),i.pos.y+L(-2,2),i.pos.z+L(-3,3),0,2,0,L(.8,1.6),1.5,4),Ct()<t*40&&n.P.emit(1,i.pos.x+L(-3,3),i.pos.y,i.pos.z+L(-3,3),0,2,0,L(4,7),3,11,.05,.045,.045,.4),i.pos.y<c+3.2){this.down=!0,i.pos.y=c+2.4,this.t=0,n.army.blast(i.pos,34,22,{});for(let l=0;l<9;l++)n.later(l*.07,()=>{let u=L(0,ee),f=L(0,18);n.terrain.scorch(i.pos.x+Math.cos(u)*f,i.pos.z+Math.sin(u)*f,L(6,11),1),n.magic.fire(i.pos.x+Math.cos(u)*f,i.pos.z+Math.sin(u)*f,L(20,40),L(1.4,2.6))});for(let l=0;l<130;l++){let u=L(0,ee),f=L(10,34);n.P.emit(2,i.pos.x,c+1,i.pos.z,Math.cos(u)*f,L(1,9),Math.sin(u)*f,L(3,5.5),3,13,.13,.11,.09,1.1)}n.magic.explode(i.pos.clone(),{r:20,force:20,big:2.2}),n.shake(2.4,i.pos),n.audio.crash(i.pos,1.6),n.onBossLanded&&n.onBossLanded()}i.look=null,i.update(t,this.down?e*.05:e);return}let o=!this.active;if(this.st==="circle"){this.a+=t*(this.active?.2:.145);let c=this.active?95:118,l=hn(lg(this.a),0,-125),u=l.x+Math.sin(this.a)*c*.95,f=l.z+Math.cos(this.a)*c*1.12,p=74+16*Math.sin(this.a*1.7)+(this.active?0:14);this.tgt.set(u,Math.max(p,Ke(u,f)+30),f),i.steer(this.tgt,this.active?33:25,t,1.15),i.flapT=i.pitch<-.12?.25:Math.sin(e*.33)>.45?.18:1,i.hoverT=0,i.jawT=Tt(i.jawT,0,2,t),i.glowT=0,i.look=this.active?r.pos:null,!o&&this.t>this.next?(this.t=0,this.st="approach",n.audio.roar(i.pos,1,1),i.jawT=1):o&&this.canBurn&&this.t>this.next&&i.pos.z<-120&&Math.cos(i.yaw)>.3&&(this.t=0,this.next=L(26,38),this.st="strafe",this.aim.set(i.pos.x+Math.sin(i.yaw)*60,0,i.pos.z+Math.cos(i.yaw)*60),n.audio.roar(i.pos,.9,1))}else if(this.st==="strafe"){if(this.tgt.set(at(i.pos.x*.6,-50,50),Bt(i.pos.x,i.pos.z)+38,i.pos.z+80),i.steer(this.tgt,34,t,1.3),i.flapT=.35,i.jawT=1,i.glowT=1,this.t>.9){let c=i.fwd(hn()),l=hn(i.pos.x+c.x*46,0,i.pos.z+c.z*46);l.z=Math.min(l.z,-22),l.y=Bt(l.x,l.z),i.look=l,this.burn(l,t,!1)}(this.t>4.2||i.pos.z>-55)&&(this.st="leave",this.t=0,Fe.off(0))}else if(this.st==="approach"){let c=r.mode==="tower"?hn(r.pos.x+Math.sin(this.a*3)*26,r.pos.y+7,r.pos.z-50):hn(r.pos.x+Math.sin(this.a*3)*28,r.pos.y+24,r.pos.z-44);r.mode==="ride"&&c.copy(r.pos).addScaledVector(n.ilmar.fwd(hn()),62).add(hn(0,8,0)),c.y=Math.max(c.y,Ke(c.x,c.z)+18),this.tgt.copy(c);let l=i.pos.distanceTo(c);i.steer(c,lt(16,40,at(l/90)),t,1.9),i.look=r.pos,i.flapT=1,i.glowT=l<70?.9:0,(l<17||this.t>9)&&(this.st="breathe",this.t=0,this.aim.copy(r.pos),n.audio.inhale(i.pos),n.warn())}else if(this.st==="breathe"){i.hoverT=1,i.flapT=1,i.speed=Tt(i.speed,0,2.4,t);let c=r.pos.x-i.pos.x,l=r.pos.z-i.pos.z;if(i.yr=Tt(i.yr,0,3,t),i.yaw+=at(Ze(i.yaw,Math.atan2(c,l)),-1,1)*t*2.2,i.pitch=Tt(i.pitch,0,3,t),i.pos.addScaledVector(i.fwd(hn()),i.speed*t*.3),r.mode==="ride"){let u=r.pos.clone().sub(i.pos),f=u.length();f>45&&i.pos.addScaledVector(u.normalize(),Math.min(22,f-45)*t)}if(this.aim.lerp(r.pos,1-Math.exp(-t*(r.mode==="ground"?1.35:2.6))),i.look=this.aim,i.glowT=1,this.t<1.25)i.jawT=.35;else if(this.t<4.6){i.jawT=1;let u=this.aim.clone();r.mode==="ground"?u.y=Bt(u.x,u.z):u.y+=.8,this.burn(u,t,!0)}else this.st="leave",this.t=0,Fe.off(0)}else if(this.st==="leave"){Fe.off(0),i.hoverT=0,i.glowT=0,i.jawT=0,i.look=null;let c=i.fwd(hn());this.t<.1&&this.tgt.set(i.pos.x+(Ct()<.5?-1:1)*90,110,i.pos.z-20),i.steer(this.tgt,30,t,1.6),i.flapT=1,this.t>3.6&&(this.st="circle",this.t=0,this.next=this.active?L(3,6)*(.5+.5*this.hp/this.max):L(22,34),this.a=Math.atan2(i.pos.x,i.pos.z+125)+.5)}let a=Ke(i.pos.x,i.pos.z)+13;i.pos.y<a&&(i.pos.y=Tt(i.pos.y,a,4,t)),i.pos.z>4&&i.pos.y<92&&Math.abs(i.pos.x)<70&&(i.pos.y=Tt(i.pos.y,92,1.5,t)),i.update(t,e)}burn(t,e,n){let i=this.W,r=i.hero,o=i.magic.breath(this.d,t,e,{});if(this.burnT-=e,i.shake(.1,r.pos,1),i.audio.flame(1),!o.blocked&&this.burnT<=0){this.burnT=.1;let a=Bt(o.p.x,o.p.z);o.p.y-a<7&&(i.terrain.scorch(o.p.x+L(-2,2),o.p.z+L(-2,2),L(4.5,7.5),1),i.army.ignite(o.p,7.5,.75),Ct()<.32&&i.magic.fire(o.p.x+L(-3,3),o.p.z+L(-3,3),L(16,28),L(1,1.9))),r.mode==="tower"&&n&&Ct()<.3&&i.terrain.scorch(r.pos.x+L(-6,6),r.pos.z+L(-6,6),3,.5)}if(n){let a=r.mode==="tower"?7:r.mode==="ride"?16:6.2;o.blocked?i.blocked+=e:o.p.distanceTo(r.pos)<a&&!r.dodge&&r.burn(e*(r.mode==="ride"?15:30))}}},lg=s=>-6*Math.sin(s);var oe=(s=0,t=0,e=0)=>new z(s,t,e),yo=class{constructor(t,e){this.W=t;let{head:n,geo:i}=e;this.g=new We,this.b={},this.rest={},this.tip=oe(...n.tip);let r=[];for(let c of n.bones){let l=new hi,u=oe(...c.pos);this.rest[c.name]=u,c.parent>=0?(l.position.copy(u).sub(this.rest[n.bones[c.parent].name]),r[c.parent].add(l)):(l.position.copy(u),this.g.add(l)),l.rotation.order="YXZ",r.push(l),this.b[c.name]=l}this.g.updateMatrixWorld(!0);let o=new Si(r);this.U={uCast:{value:0},uHurtK:{value:0}};let a=cn(new Ye({roughness:.8,side:Me}),{key:"wizard",uniforms:this.U,vPars:"attribute vec4 aInfo;varying vec4 vI;varying vec3 vR;",vBegin:"vI=aInfo;vR=position;",fPars:"varying vec4 vI;varying vec3 vR;uniform float uCast,uHurtK;float gM,gR;vec3 gE;",fMap:`{float m=vI.y;gM=0.;gR=.85;gE=vec3(0.);float n=texture2D(tNoise2,vec2(vR.x+vR.z,vR.y)*2.1).g,n1=texture2D(tNoise2,vR.xy*.5).r;float wv=.92+.08*sin(vR.y*520.)*sin((vR.x+vR.z)*520.);vec3 c;
       if(m<.22){c=mix(vec3(.060,.085,.135),vec3(.10,.13,.19),n1)*wv;float hem=smoothstep(.10,.12,vR.y)*smoothstep(.185,.165,vR.y);float ru=step(.35,fract(atan(vR.x,vR.z)*7.))*hem;c=mix(c,vec3(.62,.43,.15),ru*.8);gR=mix(.88,.4,ru);gM=ru*.8;c=mix(c,vec3(.05,.042,.035),smoothstep(.28,.05,vR.y)*(.4+.6*n));}
       else if(m<.27){c=mix(vec3(.17,.185,.215),vec3(.26,.27,.30),n1)*wv;if(vI.w>.5){float e=smoothstep(.03,.0,abs(vR.y-.30))+smoothstep(.02,.0,abs(vR.y-.36));c=mix(c,vec3(.55,.40,.16),e*.8);float s=length(vec2(vR.x*1.3,vR.y-1.0));float em=smoothstep(.012,.0,abs(s-.13))+smoothstep(.05,.03,length(vec2(vR.x*2.2,vR.y-1.0)));c=mix(c,vec3(.65,.47,.18),clamp(em,0.,1.)*.85);c=mix(c,vec3(.05,.042,.035),smoothstep(.4,.13,vR.y)*(.4+.6*n));}}
       else if(m<.35){c=vec3(.42,.30,.12)*(.7+.5*n);gR=.55;}else if(m<.5){c=vec3(.07,.045,.03);}else if(m<.65){c=vec3(.50,.32,.23)*(.85+.25*n);gR=.55;}else if(m<.75){float h=texture2D(tNoise2,vec2(vR.x*16.,vR.y*1.2)).a;c=vec3(.72,.72,.74)*(.55+.6*h);gR=.6;}
       else if(m<.85){c=vec3(.02);float pu=.8+.2*sin(uTime*3.);gE=mix(vec3(.35,1.1,3.4),vec3(3.,4.2,6.),clamp(uCast,0.,1.))*(vI.w>.5?(1.3+uCast*5.)*pu:1.6+uCast*3.);gR=.1;}
       else if(m<.95){float g=texture2D(tNoise2,vec2(vR.x*9.,vR.z*.9)).g;c=vec3(.15,.095,.055)*(.45+g);gR=.6;}else{c=vec3(.80,.56,.22);gM=1.;gR=.28;}
       c*=mix(1.,.62,uWet*.8);gR=mix(gR,gR*.6,uWet*.6);diffuseColor.rgb=c*mix(.35,1.,vI.x);gE+=vec3(1.2,.1,.02)*uHurtK*.09;}`,fRough:"roughnessFactor=gR;",fEmis:"totalEmissiveRadiance+=gE;metalnessFactor=gM;",trans:"reflectedLight.indirectDiffuse*=vI.x;{float rim=pow(1.-max(dot(normal,normalize(vViewPosition)),0.),3.);float bk=pow(max(dot(normalize(wPos-cameraPosition),uSunDir),0.),2.);reflectedLight.directSpecular+=(uSunCol*uSunI*bk*1.1*sunHorizon(wPos)+uAmb*.35)*rim*vI.x;reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(.3,.7,1.8)*uCast*.30*smoothstep(.6,1.9,vR.y);}"});{let c=i.body.attributes,l=c.position,u=c.aInfo.array,f=c.skinIndex.array,p=c.skinWeight.array,h=n.bones.findIndex(g=>g.name==="robeB");for(let g=0;g<l.count;g++){let v=u[g*4+1]/255;if(v<.22||v>.27||u[g*4+3]<128)continue;let m=Math.round(255*Jt(1.04,.66,l.getY(g)));f.set([1,h,0,0],g*4),p.set([255-m,m,0,0],g*4)}}for(let c of["body","staff"]){let l=new bi(i[c],a);l.bind(o,new zt),l.castShadow=l.receiveShadow=!0,l.frustumCulled=!1,this.g.add(l)}t.e.scene.add(this.g),this.pos=this.g.position,this.pos.set(Ae.x,Ae.y,Ae.z-5.2),this.yaw=Math.PI,this.cy=Math.PI,this.cp=-.16,this.vel=oe(),this.mode="tower",this.hp=100,this.mana=100,this.keys={},this.joy={x:0,y:0,m:0,run:!1},this.mb=[0,0,0],this.shielding=!1,this.dodge=0,this.trail=0,this.ph=0,this.pose={},this.cds={bolt:0,fire:0,melee:0,dodge:0,step:0},this.cast=0,this.castK="",this.combo=0,this.comboT=0,this.sw=-1,this.lastHurt=9,this.aimP=oe(0,5,-80),this.aimD=60,this.camP=oe(),this.camQ=new De,this.shk=0,this.bl=1,this.bp=oe(),this.bq=new De,this.air=0,this.vy=0,this.stats={bolts:0,fireballs:0,strikes:0,rides:0,wards:0},this.fov=58,this.ride=0,this._p=oe(),this._q=oe(),this.lastV=oe(),this.free=!1}get ground(){return this.mode==="ground"&&this.hp>0}get x(){return this.pos.x}get z(){return this.pos.z}dir(t,e=this.cy,n=this.cp){let i=Math.cos(n);return t.set(Math.sin(e)*i,Math.sin(n),Math.cos(e)*i)}tipWorld(t){return this.b.foreR.localToWorld(t.copy(this.tip).sub(this.rest.foreR))}gripWorld(t){return this.b.foreR.localToWorld(t.set(-.02,-.32,.05))}blend(){this.bp.copy(this.W.e.camera.position),this.bq.copy(this.W.e.camera.quaternion),this.bl=0}hurt(t,e,n=0){if(!(this.hp<=0||this.dodge>0||this.mode==="mount")){if(this.shielding){this.mana-=t*.4,e&&this.W.magic.shieldHit(e),this.W.audio.ward(.4);return}if(this.hp-=t,this.lastHurt=0,this.W.e.grade.hurt=1,this.W.shake(.25,this.pos),this.W.audio.hurt(),n&&e){let i=this._p.copy(this.pos).sub(e).setY(0).normalize();this.vel.addScaledVector(i,n*1.6)}this.hp<=0&&this.fallen()}}burn(t){this.hp<=0||this.mode==="mount"||this.shielding||(this.hp-=t,this.lastHurt=0,this.W.e.grade.hurt=Math.min(1,this.W.e.grade.hurt+.2),this.hp<=0&&this.fallen())}fallen(){this.hp=0,this.W.fallen()}bolt(){let t=this.W;if(this.cds.bolt>0||this.mana<20||this.hp<=0)return!1;this.cds.bolt=.85,this.mana-=20,this.cast=1,this.castK="bolt",this.stats.bolts++;let e=this.aimP.clone(),n=this.aimBoss;t.audio.cast("bolt",this.pos);let i=this.tipWorld(oe());return t.P.burst(5,i,18,5,.5,.2,.03,[.8,1.7,4.5]),t.later(.16,()=>{if(n&&t.boss.active&&!t.boss.dead){let r=t.boss.d.b.chest.getWorldPosition(oe());t.boss.damage(62,r),t.magic.lightning(r,{r:7})}else t.magic.lightning(e)}),!0}fire(){let t=this.W;if(this.cds.fire>0||this.mana<12||this.hp<=0)return!1;this.cds.fire=.42,this.mana-=12,this.cast=1,this.castK="fire",this.stats.fireballs++;let e=this.tipWorld(oe()),n=this.aimP.clone();if(this.aimBoss&&t.boss.d){let a=e.distanceTo(n);n.addScaledVector(t.boss.d.vel,a/95)}let i=this.mode==="ride"?120:82,r=n.sub(e),o=r.length()/i;return r.y+=2.5*o*o,r.normalize(),t.magic.fireball(e,r,{sp:i}),Fe.burst(e,oe(20,9,3),14,.25),!0}melee(){if(this.cds.melee>0||this.hp<=0||this.mode!=="ground")return!1;this.comboT<=0&&(this.combo=0),this.sw=0,this.swN=this.combo,this.combo=(this.combo+1)%3,this.comboT=1.1,this.cds.melee=this.swN===2?.72:.44,this.swH=!1,this.stats.strikes++;let t=this.dir(oe()).setY(0).normalize();return this.vel.addScaledVector(t,4.5),this.W.audio.swing(this.swN),!0}roll(){if(this.mode!=="ground"||this.cds.dodge>0||this.hp<=0)return!1;this.cds.dodge=1.1,this.dodge=.34;let t=this.move(oe());return t.lengthSq()<.01&&this.dir(t).setY(0).negate(),t.normalize(),this.vel.copy(t).multiplyScalar(19),this.W.audio.cast("dash",this.pos),!0}move(t){let e=this.keys,n=this.joy,i=(e.KeyW||e.ArrowUp?1:0)-(e.KeyS||e.ArrowDown?1:0)+n.y,r=(e.KeyD||e.ArrowRight?1:0)-(e.KeyA||e.ArrowLeft?1:0)+n.x,o=Math.sin(this.cy),a=Math.cos(this.cy);return t.set(o*i-a*r,0,a*i+o*r)}step(t){let e=this.W;if(this.cds.step>0||this.hp<=0||this.mode==="mount")return!1;this.cds.step=1.6;let n=this.mode==="ride";if(t===void 0&&(t=this.mode==="ground"?"tower":"ground"),t===this.mode)return!1;n&&e.release(),this.bl=1,this.fov=78;let i=this.pos.clone();if(e.P.burst(5,i.clone().add(oe(0,1,0)),44,9,.7,.26,.03,[.8,1.8,5]),t==="ground"){let r=n?i.x:0,o=n?i.z:-27;if(o=at(o,-300,-16),r=at(r,-70,70),n){let a=ws(o),c=so(o)-22;r=at(i.x,a-c,a+c)}this.pos.set(r,Bt(r,o),o),this.mode="ground",this.g.rotation.set(0,this.yaw,0),this.cp=-.06,n||(this.cy=Math.PI),e.magic.bolt(oe(r+L(-40,40),290,o+L(-30,30)),this.pos.clone(),{w:1.3,life:.6,branches:8}),e.magic.flashAt(oe(r,40,o),2.6),e.credit(e.army.blast(this.pos,9,11,{char:.7})),e.terrain.scorch(r,o,6,.8),e.magic.ring(this.pos,16,[1.5,2.6,6],.6),e.P.burst(2,this.pos,24,10,2,1,4,[.11,.1,.09],{flat:.15}),e.shake(1,this.pos),e.audio.thunder(this.pos,1)}else this.pos.set(Ae.x,Ae.y,Ae.z-5.2),this.mode="tower",this.cy=Math.PI,this.cp=-.2,e.magic.flashAt(oe(0,110,0),1.6),e.audio.thunder(this.pos,.6),e.P.burst(5,this.pos.clone().add(oe(0,1,0)),50,8,.8,.24,.03,[.8,1.8,5]);return this.g.quaternion.setFromEuler(new Oe(0,this.yaw,0)),this.vel.set(0,0,0),!0}aim(){let t=this.W,e=t.e.camera,n=e.getWorldDirection(oe()),i=e.position,r=520;this.aimBoss=!1;let o=this.mode==="ride"?32:this.mode==="tower"?6:4;for(let c=o;c<520;c+=c<60?1.2:3.5){let l=i.x+n.x*c,u=i.y+n.y*c,f=i.z+n.z*c,p=c<420?Bt(l,f):Ke(l,f);if(this.mode==="ground"&&f>-4?p=Math.max(p,26):Math.abs(f)<4&&(p=Math.max(p,25.3)),u<p){r=c;break}}let a=t.siege.ray(i,n,r);if(a&&(r=a.t),t.boss.active&&!t.boss.dead){let c=t.boss.ray(i,n,620,(this.mode==="ride"?5:3.4)+(t.touchOn?2.5:0));c&&(c<r||r>=519)&&(r=c,this.aimBoss=!0)}this.aimP.copy(i).addScaledVector(n,r),this.aimBoss||(this.aimP.z>-9&&(this.aimP.z=-9-L(0,1)),r<519&&!a&&(this.aimP.y=Bt(this.aimP.x,this.aimP.z))),this.aimD=r}update(t,e,n){let i=this.W,r=this.keys,o=this.b;for(let w in this.cds)this.cds[w]=Math.max(0,this.cds[w]-t);if(this.comboT-=t,this.cast=Math.max(0,this.cast-t*2.1),this.dodge=Math.max(0,this.dodge-t),this.lastHurt+=t,n){this.aim();let w=this.hp>0;this.shielding=w&&!!(r.KeyF||r.ShiftRight)&&this.mana>2&&this.mode!=="mount",this.shielding?(this.ws||(this.ws=1,this.stats.wards++,i.audio.ward(1)),this.mana-=t*13,this.mana<=2&&(this.wardLock=1)):this.ws=0,this.wardLock&&(this.shielding=!1,this.mana>22&&(this.wardLock=0)),this.mb[0]&&(this.mode==="ground"?this.melee():this.mode==="tower"&&this.fire()),this.mb[2]&&this.fire(),r.KeyQ&&this.bolt()}else this.shielding=!1;this.mana=at(this.mana+t*(this.shielding?0:15),0,100),this.hp>0&&this.lastHurt>4&&(this.hp=Math.min(100,this.hp+t*7)),i.e.grade.hurt=Tt(i.e.grade.hurt,this.hp<30&&this.hp>0?.5+.2*Math.sin(e*5):0,2.4,t);let a=n&&this.hp>0?this.move(this._p):this._p.set(0,0,0),c=0,l=this._q.copy(this.pos);if(this.mode==="tower"||this.mode==="ground"){let w=this.mode==="tower",R=this.joy,T=(r.ShiftLeft||R.run?1.6:1)*(R.m?Math.max(.3,R.m):1)*(w?3.6:6.1)*(this.shielding?.45:1)*(this.sw>=0?.45:1);a.lengthSq()>.01&&a.normalize();let S=a.multiplyScalar(T);if(this.dodge<=0&&(this.vel.x=Tt(this.vel.x,S.x,9,t),this.vel.z=Tt(this.vel.z,S.z,9,t)),this.pos.x+=this.vel.x*t,this.pos.z+=this.vel.z*t,c=Math.hypot(this.vel.x,this.vel.z),w){let O=this.pos.x-Ae.x,k=this.pos.z-Ae.z,q=Math.hypot(O,k);q>6.9&&(this.pos.x=Ae.x+O/q*6.9,this.pos.z=Ae.z+k/q*6.9),this.pos.y=Ae.y+.03}else{this.pos.z=at(this.pos.z,-318,-6.6);let O=ws(this.pos.z),k=so(this.pos.z)-9;this.pos.x=at(this.pos.x,O-k,O+k);for(let q of i.army.obst){if(!q.r)continue;let P=this.pos.x-q.x,U=this.pos.z-q.z,F=Math.hypot(P,U);F<q.r+.4&&F>.01&&(this.pos.x=q.x+P/F*(q.r+.4),this.pos.z=q.z+U/F*(q.r+.4))}if(this.pos.y=Tt(this.pos.y,Bt(this.pos.x,this.pos.z),24,t),this.dodge>0)for(let q=0;q<4;q++)i.P.emit(5,this.pos.x+L(-.3,.3),this.pos.y+L(.2,1.8),this.pos.z+L(-.3,.3),0,.4,0,.5,.4,.05,.4,1.1,3.2);if(i.army.heroHits&&n){let q=Math.min(i.army.heroHits,4);this.hurt(q*4.2,null)}}let b=this.cast>.15||this.shielding||this.sw>=0,D=b?this.cy:c>.6?Math.atan2(this.vel.x,this.vel.z):w?this.cy:this.yaw;this.yaw+=Ze(this.yaw,D)*(1-Math.exp(-t*(b?16:9))),this.g.rotation.set(0,this.yaw,0),this.ph+=c*t*1.95,c>1&&Math.floor(this.ph/Math.PI)!==Math.floor((this.ph-c*t*1.95)/Math.PI)&&i.audio.foot(w)}let u=Math.sin(this.ph),f=Math.cos(this.ph),p=at(c/5.5),h=at((c-5)/5),g=Math.sin(e*1.6),v={},m=(w,R=0,T=0,S=0)=>v[w]=[R,T,S],d=.62*p+.25*h;if(m("legL",-u*d),m("legR",u*d),m("shinL",Math.max(0,f)*d*1.3),m("shinR",Math.max(0,-f)*d*1.3),m("hips",.03*p,u*.08*p,0),m("spine",.04+.1*p+.14*h+.012*g,-u*.12*p,0),m("head",-.04-.08*p,0,0),m("armR",-.42+.16*u*p,0,-.1),m("foreR",-1.1-.05*g),m("armL",.05+.42*u*p*1.1,0,.1+.02*g),m("foreL",-.35-.5*p),this.castK==="bolt"&&this.cast>.1){let w=Jt(1,.8,this.cast)*Jt(.1,.3,this.cast);m("armR",lt(-.42,-2.35,w),0,-.2*w),m("foreR",lt(-1.1,.35,w)),m("armL",-.3*w,0,.9*w),m("foreL",-.5),m("spine",-.16*w,-.1*w,0),m("head",-.3*w)}if(this.castK==="fire"&&this.cast>.25){let w=Jt(1,.85,this.cast)*Jt(.25,.5,this.cast);m("armR",lt(-.42,-1.35,w),.15*w,-.1),m("foreR",lt(-1.1,.55,w)),m("spine",.16*w,.35*w,0),m("armL",.5*w,0,.35*w),m("foreL",-.7)}if(this.shielding&&(m("armR",-1.55,.1,-.15),m("foreR",.05),m("armL",-1.45,-.1,.25),m("foreL",-.25),m("spine",.1,0,0),m("head",.02),m("legL",-.28-u*d*.5),m("legR",.25+u*d*.5),m("shinL",.2),m("shinR",.12)),this.sw>=0){let w=this.swN===2?.62:.4;this.sw+=t/w;let R=this.sw,T=this.swN===2?.46:.4,S=Jt(.12,.62,R);if(this.swN===0)m("armR",lt(-2.05,-.78,S),lt(-1.5,1.55,S),0),m("foreR",.45),m("spine",.16,lt(-.75,.75,S),0);else if(this.swN===1)m("armR",lt(-.8,-1.85,S),lt(1.6,-1.5,S),0),m("foreR",.45),m("spine",.18,lt(.75,-.75,S),0);else{let b=Jt(.36,.52,R);m("armR",lt(-2.7,-.75,b),0,0),m("foreR",lt(-.35,.75,b)),m("spine",lt(-.32,.52,b),0,0),m("armL",lt(-2.4,-.8,b),0,.1),m("foreL",-.4)}if(m("legL",-.55),m("legR",.5),m("shinL",.45),m("shinR",.25),this.trail=R>.1&&R<.66?1:0,!this.swH&&R>T){this.swH=!0;let b=this.swN===2,D=this.dir(oe(),this.cy,0),O=i.army.strike(this.pos,this.cy,b?5:4.1,b?1:1.35,b?12:8.5,b?1.4:.62);if(i.credit(O.n),b){let k=this.pos.clone().addScaledVector(D,2.6);k.y=Bt(k.x,k.z),i.credit(i.army.blast(k,4.2,9,{})),i.magic.ring(k,7,[1.2,2.2,5.5],.45),i.P.burst(5,k,40,9,.6,.2,.03,[.8,1.8,5],{flat:.3,up:3}),i.P.burst(2,k,12,6,1.4,.6,2.4,[.11,.1,.08],{flat:.2}),i.shake(.42,k),i.audio.boom(k,.45),Fe.burst(k.clone().add(oe(0,1.4,0)),oe(10,20,42),16,.35)}O.hit&&(i.audio.hit(b?1:.6),i.shake(b?.2:.13,this.pos),i.hitStop=b?.07:.045),i.siege.splash(this.pos.clone().addScaledVector(D,3),1.2,b?16:8)}R>=1&&(this.sw=-1,this.trail=0)}else this.trail=0;(this.mode==="ride"||this.mode==="mount")&&(m("legL",-1.25*1,0,.62),m("legR",-1.25*1,0,-.62),m("shinL",1.35),m("shinR",1.35),this.cast<.15&&!this.shielding&&(m("spine",.3,0,0),m("head",-.22),m("armL",-.95,0,.05),m("foreL",-.45),m("armR",-.75,0,-.25),m("foreR",-.72))),this.hp<=0&&(m("spine",.9),m("head",.5),m("legL",-1.1),m("legR",.1),m("shinL",1.6),m("shinR",1.4),m("armR",-.6),m("foreR",-.4));let y=this.lastV.copy(this.pos).sub(l).divideScalar(Math.max(t,.001)),_=y.x*Math.sin(this.yaw)+y.z*Math.cos(this.yaw),M=this.mode==="ride"?1:at(_*.075,-.3,.75)+.12+.09*Math.sin(e*2.3)+(this.mode==="tower"?.12:0);m("robeB",M+.1*Math.sin(e*4.1)*Math.min(1,M*2),.05*Math.sin(e*1.9),.06*Math.sin(e*2.7)),m("robeF",at(_*.03,-.1,.25)+.03*Math.sin(e*3)),m("beard",.05*Math.sin(e*2.1)+at(_*.02,-.1,.3),0,.05*Math.sin(e*1.7));let I=1-Math.exp(-t*(this.sw>=0?34:14));for(let w in v){let R=this.pose[w]||(this.pose[w]=[0,0,0]);for(let T=0;T<3;T++)R[T]+=(v[w][T]-R[T])*I;o[w].rotation.set(R[0],R[1],R[2])}if(o.hips.position.y=this.rest.hips.y+Math.abs(f)*.05*p-.03*p-(this.sw>=0?.07:0)-(this.hp<=0?.42:0),this.U.uCast.value=Tt(this.U.uCast.value,Math.max(this.cast,this.shielding?.7:0,this.sw>=0?.5:0),14,t),this.U.uHurtK.value=i.e.grade.hurt,this.g.updateMatrixWorld(!0),Ct()<t*(10+this.cast*120)){let w=this.tipWorld(oe());i.P.emit(5,w.x+L(-.07,.07),w.y+L(-.07,.07),w.z+L(-.07,.07),L(-.4,.4),L(.2,1),L(-.4,.4),L(.5,1.1),.13+.25*this.cast,.02,.5,1.3,3.6)}}camera(t,e){let n=this.W,i=n.e.camera,r=this.dir(oe()),o=oe(-Math.cos(this.cy),0,Math.sin(this.cy)),a=oe(),c=58;if(this.mode==="ride"){let u=n.ilmar,f=oe().crossVectors(o,r).normalize();a.copy(u.pos).addScaledVector(r,-31).addScaledVector(f,f.y<0?-14.5:14.5).addScaledVector(o,3.5),c=lt(62,76,at((u.speed-24)/34)),a.y=Math.max(a.y,Ke(a.x,a.z)+3)}else this.mode==="mount"?a.copy(this.pos).addScaledVector(r,-14).add(oe(0,4,0)):this.mode==="tower"?(a.copy(this.pos).addScaledVector(r,-4.3).addScaledVector(o,.95).add(oe(0,2.25,0)),a.y=Math.max(a.y,Ae.y+.7),c=60):(a.copy(this.pos).addScaledVector(r,-4.4).addScaledVector(o,.85).add(oe(0,1.95,0)),a.y=Math.max(a.y,Bt(a.x,a.z)+.45),a.z>-4.6&&(a.z=-4.6),c=60+(this.dodge>0?8:0)+(Math.hypot(this.vel.x,this.vel.z)>7?4:0));let l=new De().setFromEuler(new Oe(this.cp,this.cy+Math.PI,this.mode==="ride"?n.ilmar.roll*-.22:0,"YXZ"));if(this.mode==="ride"||this.mode==="mount"?(this.camInit||this.camP.copy(a),this.camP.lerp(a,1-Math.exp(-t*9))):this.camP.copy(a),this.camInit=!0,this.bl<1){this.bl=Math.min(1,this.bl+t/(this.mode==="mount"?.9:.75));let u=Jt(0,1,this.bl);i.position.lerpVectors(this.bp,this.camP,u),i.quaternion.slerpQuaternions(this.bq,l,u)}else i.position.copy(this.camP),i.quaternion.copy(l);this.fov=Tt(this.fov,c,5,t),Math.abs(i.fov-this.fov)>.01&&(i.fov=this.fov,i.updateProjectionMatrix())}};var _o=class{constructor(t){this.W=t,this.on=!1,this.vol=.9,this.int=0,this.muted=!1,this.count={}}start(){if(this.on){this.c.resume();return}let t=this.c=new(window.AudioContext||window.webkitAudioContext);this.on=!0;let e=this.master=t.createGain();e.gain.value=this.muted?0:this.vol;let n=t.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=5,n.attack.value=.004,n.release.value=.22,e.connect(n),n.connect(t.destination);let i=3.6*t.sampleRate|0,r=t.createBuffer(2,i,t.sampleRate);for(let m=0;m<2;m++){let d=r.getChannelData(m),y=0;for(let _=0;_<i;_++){let M=_/i;y+=(Math.random()*2-1-y)*(.75-.62*M),d[_]=y*Math.pow(1-M,2.6)*(_<900?_/900:1)}}this.rev=t.createConvolver(),this.rev.buffer=r;let o=t.createGain();o.gain.value=1.5,this.rev.connect(o),o.connect(e),this.sfx=t.createGain(),this.sfx.gain.value=1,this.sfx.connect(e);let a=t.createGain();a.gain.value=.35,this.sfx.connect(a),a.connect(this.rev),this.mus=t.createGain(),this.mus.gain.value=.62,this.mus.connect(e);let c=t.createGain();c.gain.value=.55,this.mus.connect(c),c.connect(this.rev);let l=t.sampleRate*4,u=this.nb=t.createBuffer(1,l,t.sampleRate),f=this.bb=t.createBuffer(1,l,t.sampleRate),p=u.getChannelData(0),h=f.getChannelData(0),g=0;for(let m=0;m<l;m++){let d=Math.random()*2-1;p[m]=d,g=(g+.02*d)/1.02,h[m]=g*3.4}let v=(m,d,y,_,M)=>{let I=t.createBufferSource();I.buffer=m,I.loop=!0;let w=t.createBiquadFilter();w.type=d,w.frequency.value=y,w.Q.value=_;let R=t.createGain();return R.gain.value=M,I.connect(w),w.connect(R),R.connect(this.sfx),I.start(0,Math.random()*3),{g:R.gain,f:w.frequency}};this.wind=v(f,"bandpass",260,.7,.16),this.rain=v(u,"highpass",2600,.4,0),this.rain2=v(f,"lowpass",900,.3,0),this.crowd=v(f,"bandpass",420,1.1,0),this.crowd2=v(u,"bandpass",900,2.2,0),this.fl1=v(f,"lowpass",620,.6,0),this.fl2=v(u,"bandpass",1500,.6,0),this.rush=v(u,"bandpass",700,.5,0),this.next=t.currentTime+.1,this.beat=0,this.pads=[],this.bar=-1}mute(){return this.muted=!this.muted,this.on&&this.master.gain.setTargetAtTime(this.muted?0:this.vol,this.c.currentTime,.05),this.muted}at(t,e=45,n=0){let i=this.c,r=this.W.e.camera,o=1,a=0,c=0;if(t){let p=new z().copy(t).sub(r.position);c=p.length(),o=1/(1+Math.pow(c/e,1.35)),p.applyQuaternion(r.quaternion.clone().invert()),a=at(p.x/(c+8),-.85,.85)}let l=i.createGain(),u=i.createStereoPanner(),f=i.createBiquadFilter();return f.type="lowpass",f.frequency.value=at(19e3/(1+c/90),700,19e3),u.pan.value=a,l.connect(f),f.connect(u),u.connect(this.sfx),{o:l,g:o,d:c,t:i.currentTime+Math.min(c/900,.35)}}ok(t,e=0){if(this.count[t]=(this.count[t]||0)+1,!this.on)return!1;if(e){this.lt=this.lt||{};let n=this.c.currentTime;if(n-(this.lt[t]||-9)<e)return!1;this.lt[t]=n}return!0}noise(t,e,n,i,r,o,a,c=.7,l=this.nb,u=.004){let f=this.c,p=f.createBufferSource();p.buffer=l,p.loop=!0;let h=f.createBiquadFilter();h.type=r,h.Q.value=c,h.frequency.setValueAtTime(o,e),h.frequency.exponentialRampToValueAtTime(Math.max(20,a),e+n);let g=f.createGain();return g.gain.setValueAtTime(0,e),g.gain.linearRampToValueAtTime(i,e+u),g.gain.exponentialRampToValueAtTime(8e-4,e+n),p.connect(h),h.connect(g),g.connect(t),p.start(e,Math.random()*3),p.stop(e+n+.05),g}tone(t,e,n,i,r,o,a="sine",c=.004){let l=this.c,u=l.createOscillator(),f=l.createGain();return u.type=a,u.frequency.setValueAtTime(r,e),u.frequency.exponentialRampToValueAtTime(Math.max(12,o),e+n),f.gain.setValueAtTime(0,e),f.gain.linearRampToValueAtTime(i,e+c),f.gain.exponentialRampToValueAtTime(8e-4,e+n),u.connect(f),f.connect(t),u.start(e),u.stop(e+n+.05),u}thunder(t,e=1,n=0){if(!this.ok("thunder"))return;let{o:i,g:r,t:o}=this.at(t,150),a=o+n,c=r*e;if(e>.5){this.noise(i,a,.22,1.5*c,"highpass",2600,900,.4);for(let l=0;l<7;l++)this.noise(i,a+.03+L(0,.35),L(.05,.16),L(.4,1)*c,"bandpass",L(900,3200),L(300,800),.8)}this.noise(i,a+.04,3.8,2.6*c,"lowpass",e>.5?520:190,55,.5,this.bb,.03);for(let l=0;l<5;l++)this.noise(i,a+.3+l*.38+L(0,.25),L(.7,1.5),L(.8,1.8)*c,"lowpass",L(120,260),50,.8,this.bb,.09);this.tone(i,a,1.4,.9*c,72,26)}boom(t,e=1){if(!this.ok("boom"))return;let{o:n,g:i,t:r}=this.at(t,70),o=i*e;this.tone(n,r,1.1,1.5*o,118,28),this.noise(n,r,1.5,1.9*o,"lowpass",2400,70,.5,this.nb,.006),this.noise(n,r+.05,2.4,1.5*o,"lowpass",420,50,.6,this.bb,.03);for(let a=0;a<5;a++)this.noise(n,r+L(.1,.9),.06,.25*o,"bandpass",L(900,3e3),700,3)}crash(t,e=1){if(!this.ok("crash"))return;let{o:n,g:i,t:r}=this.at(t,80),o=i*e;this.tone(n,r,1.6,1.3*o,80,22),this.noise(n,r,2.2,1.6*o,"lowpass",900,60,.5,this.bb,.01);for(let a=0;a<16;a++){let c=r+Math.pow(Ct(),1.5)*1.5;this.noise(n,c,L(.05,.16),L(.25,.8)*o,"bandpass",L(260,1500),L(120,500),5)}}thud(t){if(!this.ok("thud"))return;let{o:e,g:n,t:i}=this.at(t,45);this.tone(e,i,.7,1.4*n,75,26),this.noise(e,i,.6,1.1*n,"lowpass",500,60,.5,this.bb)}step(t){if(!this.ok("step",.09))return;let{o:e,g:n,t:i}=this.at(t,26);n<.05||(this.tone(e,i,.4,.8*n,58,26),this.noise(e,i,.3,.6*n,"lowpass",300,60,.5,this.bb))}growl(t,e,n,i,r){let{o,g:a,t:c}=this.at(t,r),l=this.c,u=a*e,f=l.createGain();f.gain.setValueAtTime(0,c),f.gain.linearRampToValueAtTime(u,c+i*.1),f.gain.setValueAtTime(u,c+i*.45),f.gain.exponentialRampToValueAtTime(.001,c+i);let p=l.createWaveShaper(),h=new Float32Array(257);for(let y=0;y<257;y++){let _=y/128-1;h[y]=Math.tanh(_*3.6)}p.curve=h,f.connect(p),p.connect(o);let g=[[310,480,230,3,1],[820,1240,560,4,.75],[1900,2500,1300,4,.35]].map(([y,_,M,I,w])=>{let R=l.createBiquadFilter();R.type="bandpass",R.Q.value=I,R.frequency.setValueAtTime(y*n,c),R.frequency.linearRampToValueAtTime(_*n,c+i*.25),R.frequency.linearRampToValueAtTime(M*n,c+i);let T=l.createGain();return T.gain.value=w*2.2,R.connect(T),T.connect(f),R}),v=l.createBiquadFilter();v.type="lowpass",v.frequency.value=230*n,v.connect(f);for(let[y,_]of[[1,"sawtooth"],[1.017,"sawtooth"],[.502,"square"],[1.49,"sawtooth"]]){let M=l.createOscillator();M.type=_;let I=62*n*y;M.frequency.setValueAtTime(I*.8,c),M.frequency.linearRampToValueAtTime(I*1.75,c+i*.18),M.frequency.linearRampToValueAtTime(I*1.35,c+i*.5),M.frequency.exponentialRampToValueAtTime(I*.55,c+i);let w=l.createOscillator(),R=l.createGain();w.frequency.value=L(23,34)*n,R.gain.value=I*.55,w.connect(R),R.connect(M.frequency);let T=l.createGain();T.gain.value=.3,M.connect(T),g.forEach(S=>T.connect(S)),T.connect(v),M.start(c),w.start(c),M.stop(c+i+.1),w.stop(c+i+.1)}let m=l.createBufferSource();m.buffer=this.nb,m.loop=!0;let d=l.createGain();d.gain.value=.55,m.connect(d),g.forEach(y=>d.connect(y)),m.start(c,Ct()*3),m.stop(c+i+.1)}roar(t,e=1,n=1){this.ok("roar",.6)&&(this.growl(t,e*.95,n,2.9/n**.3,170),this.growl(t,e*.4,n*1.9,2.2,170))}beast(t,e=1){if(!this.ok("beast",.5))return;this.growl(t,e*.8,.62,2.1,80);let{o:n,g:i,t:r}=this.at(t,80),o=this.tone(n,r+.1,1.8,.35*i*e,170,95,"sawtooth",.2)}inhale(t){if(!this.ok("inhale"))return;let{o:e,g:n,t:i}=this.at(t,120);this.noise(e,i,1.35,1.2*n,"bandpass",260,2300,1.1,this.nb,1.05),this.tone(e,i,1.3,.5*n,48,120,"sawtooth",1)}flame(){this.flT=.16,this.count.flame=(this.count.flame||0)+1}whoosh(t,e=1){if(!this.ok("whoosh",.2))return;let{o:n,g:i,t:r}=this.at(t,60);this.noise(n,r,.95,1.9*i*e,"lowpass",160,420,.8,this.bb,.34),this.noise(n,r+.12,.6,.3*i*e,"bandpass",420,240,.8,this.nb,.2)}cast(t,e){if(!this.ok("cast_"+t))return;let{o:n,g:i,t:r}=this.at(e,60);if(t==="fire")this.noise(n,r,.65,1.1*i,"bandpass",380,1700,.8,this.nb,.03),this.tone(n,r,.5,.6*i,210,75,"sawtooth"),this.noise(n,r,.8,.9*i,"lowpass",900,160,.5,this.bb);else if(t==="bolt"){for(let o=0;o<5;o++)this.tone(n,r+o*.03,.5,.13*i,[587,880,1174,1760,2349][o],[587,880,1174,1760,2349][o]*1.5,"triangle",.05);this.noise(n,r,.3,.35*i,"highpass",3e3,8e3,.5,this.nb,.18)}else this.noise(n,r,.35,.7*i,"bandpass",1400,350,.8,this.nb,.02),this.tone(n,r,.3,.16*i,880,330,"triangle")}ward(t=1){if(!this.ok("ward",.12))return;let{o:e,g:n,t:i}=this.at(null);for(let[r,o]of[146.8,220,293.7,440,587.3].entries())this.tone(e,i+r*.015,1.6*t,.15*t,o,o*1.005,"sine",.08);this.noise(e,i,.7*t,.16*t,"bandpass",900,3400,2,this.nb,.15)}swing(t){if(!this.ok("swing"))return;let{o:e,t:n}=this.at(null);this.noise(e,n+.06,.28,.85,"bandpass",t===2?320:520,t===2?1100:1500,1.1,this.nb,.12),this.tone(e,n+.05,.22,.1,440,880,"triangle",.08)}hit(t){if(!this.ok("hit",.04))return;let{o:e,t:n}=this.at(null);this.tone(e,n,.18,.9*t,170,52),this.noise(e,n,.12,.7*t,"bandpass",1900,500,1.2);for(let i of[1240,2170,3310])this.tone(e,n,.28,.07*t,i*L(.94,1.06),i*.97,"triangle")}hurt(){if(!this.ok("hurt",.25))return;let{o:t,t:e}=this.at(null);this.tone(t,e,.28,.8,120,44),this.noise(t,e,.16,.5,"lowpass",900,200,.6)}foot(t){if(!this.ok("foot"))return;let{o:e,t:n}=this.at(null);this.noise(e,n,.1,.14,"bandpass",t?1500:480,t?700:180,1,this.nb)}horn(t=1){if(!this.ok("horn"))return;let e=this.c,n=e.currentTime+.05;for(let[i,r,o]of[[73.4,0,2.6],[110,0,2.6],[146.8,.9,2.4]])for(let a of[1,1.004,.997]){let c=e.createOscillator();c.type="sawtooth",c.frequency.setValueAtTime(i*a*.97,n+r),c.frequency.linearRampToValueAtTime(i*a,n+r+.15);let l=e.createBiquadFilter();l.type="lowpass",l.Q.value=1.4,l.frequency.setValueAtTime(180,n+r),l.frequency.linearRampToValueAtTime(1150,n+r+.7),l.frequency.linearRampToValueAtTime(300,n+r+o);let u=e.createGain();u.gain.setValueAtTime(0,n+r),u.gain.linearRampToValueAtTime(.17*t,n+r+.16),u.gain.setValueAtTime(.17*t,n+r+o*.6),u.gain.linearRampToValueAtTime(0,n+r+o),c.connect(l),l.connect(u),u.connect(this.mus),c.start(n+r),c.stop(n+r+o+.1)}}taiko(t,e,n=1){let i=this.c,r=this.mus;this.tone(r,t,.62*n,1.25*e,98/n,40/n),this.tone(r,t,.13,.5*e,205/n,85),this.noise(r,t,.09,.5*e,"lowpass",2100,300,.5),this.noise(r,t,.4,.35*e,"lowpass",240,60,.6,this.bb)}choir(t,e,n,i){let r=this.c,o=r.createGain();o.gain.setValueAtTime(0,t),o.gain.linearRampToValueAtTime(i,t+e*.32),o.gain.setValueAtTime(i,t+e*.72),o.gain.linearRampToValueAtTime(0,t+e*1.18),o.connect(this.mus);let a=[[650,7,1],[1080,9,.55],[2650,10,.18]].map(([u,f,p])=>{let h=r.createBiquadFilter();h.type="bandpass",h.frequency.setValueAtTime(u*.82,t),h.frequency.linearRampToValueAtTime(u,t+e*.5),h.Q.value=f*.55;let g=r.createGain();return g.gain.value=p*1.5,h.connect(g),g.connect(o),h}),c=r.createBiquadFilter();c.type="lowpass",c.frequency.value=420;let l=r.createGain();l.gain.value=.5,c.connect(l),l.connect(o);for(let u of n)for(let f=0;f<3;f++){let p=r.createOscillator();p.type="sawtooth",p.frequency.value=u,p.detune.value=L(-13,13);let h=r.createOscillator(),g=r.createGain();h.frequency.value=L(4.3,5.8),g.gain.value=L(5,10),h.connect(g),g.connect(p.detune);let v=r.createGain();v.gain.value=.055,p.connect(v),a.forEach(m=>v.connect(m)),v.connect(c),p.start(t),h.start(t),p.stop(t+e*1.2+.1),h.stop(t+e*1.2+.1)}}low(t,e,n,i){let r=this.c;for(let o of[1,1.006,2.003]){let a=r.createOscillator();a.type="sawtooth",a.frequency.value=n*o;let c=r.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(140,t),c.frequency.linearRampToValueAtTime(o>1.5?380:300,t+e*.4);let l=r.createGain();l.gain.setValueAtTime(0,t),l.gain.linearRampToValueAtTime(i*(o>1.5?.35:1),t+.18),l.gain.linearRampToValueAtTime(0,t+e),a.connect(c),c.connect(l),l.connect(this.mus),a.start(t),a.stop(t+e+.05)}}update(t,e){if(!this.on||this.c.state!=="running")return;let n=this.c,i=n.currentTime,r=(p,h,g=.3)=>p.setTargetAtTime(h,i,g);r(this.wind.g,.12+.1*e.high+.05*Math.sin(e.time*.7)),r(this.wind.f,240+140*Math.sin(e.time*.31)+e.speed*9),r(this.rain.g,.085*e.rain),r(this.rain2.g,.1*e.rain),r(this.crowd.g,.3*e.crowd),r(this.crowd.f,400+90*Math.sin(e.time*1.7)),r(this.crowd2.g,.028*e.crowd*(.7+.3*Math.sin(e.time*2.3))),r(this.rush.g,Math.max(0,e.speed-22)*.006),this.flT=(this.flT||0)-t;let o=this.flT>0?1:0;r(this.fl1.g,o*2+e.fire*.16,.08),r(this.fl2.g,o*.35+e.fire*.02,.08);let a=this.int,c=a>=3?104:a>=2?96:a>=1?88:66,l=60/c,u=[[73.42,[146.8,220,293.7,349.2]],[58.27,[146.8,233.1,293.7,349.2]],[49,[146.8,196,233.1,392]],[55,[138.6,220,277.2,329.6]]],f=[[73.42,[220,293.7,370,440]],[49,[196,293.7,392,493.9]],[61.74,[185,246.9,293.7,493.9]],[55,[220,277.2,329.6,440]]];for(;this.next<i+.22;){let p=this.next,h=this.beat%16,g=this.beat/16|0,v=(a<0?f:u)[g%4];h===0&&(this.choir(p,l*4,a>=3?[...v[1],v[1][0]*4]:v[1],a<0?.55:.34+.1*Math.min(3,a)),this.low(p,l*4.1,v[0],a<0?.1:.12+.02*a),a>=1&&g%4===0&&this.taiko(p,.9,1.5));let m={0:[[0,.55],[10,.3]],1:[[0,.8],[3,.35],[6,.55],[8,.65],[11,.35],[14,.45]],2:[[0,.95],[2,.35],[3,.45],[6,.7],[8,.85],[10,.4],[11,.5],[12,.65],[14,.55],[15,.4]],3:[[0,1],[1,.35],[2,.45],[3,.6],[4,.75],[6,.8],[7,.4],[8,1],[9,.35],[10,.6],[11,.6],[12,.85],[13,.45],[14,.75],[15,.6]]}[Math.max(0,Math.min(3,a))]||[];if(a>=0)for(let[d,y]of m)d===h&&this.taiko(p+L(0,.008),y*.62,h%8===0?1.18:h%2?.78:1);a>=2&&h%2===0&&this.low(p,l*.22,v[0]*(h%8===6?1.5:2),.085),this.beat++,this.next+=l/4}}};var Oh=()=>window.__ASSETS,hg=s=>{let t=atob(s),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e.buffer},As={n:0,of:21,on:null};async function kh(s){let t=Oh(),e;if(t&&t[s])e=hg(t[s]);else{ae&&(s=s.replace("assets/","assets/lite/"));let n=await fetch(s);if(!n.ok)throw new Error("missing "+s);e=await n.arrayBuffer()}return As.n++,As.on?.(As.n/As.of),e}async function Ic(s,{srgb:t=!1,aniso:e=8}={}){let n=new Blob([await kh(s)],{type:"image/jpeg"});ae&&(e=Math.min(e,2));let i,r={imageOrientation:"flipY",colorSpaceConversion:"none"};ae&&Oh()&&Object.assign(r,{resizeWidth:1024,resizeHeight:1024});try{i=new Be(await createImageBitmap(n,r)),i.flipY=!1}catch{let o=new Image;o.src=URL.createObjectURL(n),await o.decode(),i=new Be(o)}return i.wrapS=i.wrapT=_n,i.anisotropy=e,t&&(i.colorSpace=rn),i.generateMipmaps=!0,i.minFilter=on,i.needsUpdate=!0,i}async function Rs(s,t=8){let[e,n,i]=await Promise.all([Ic(`assets/tex/${s}_diff.jpg`,{srgb:!0,aniso:t}),Ic(`assets/tex/${s}_nor_gl.jpg`,{aniso:t}),Ic(`assets/tex/${s}_arm.jpg`,{aniso:4})]);return{d:e,n,a:i}}async function Hh(s){let t=await kh(s),e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),i=4+e,r={};for(let[o,a]of Object.entries(n.meshes)){let c=new Pe,l=(u,[f,p])=>new u(t,i+f,p);c.setAttribute("position",new Kt(l(Float32Array,a.p),3)),c.setAttribute("normal",new Kt(l(Int8Array,a.n),3,!0)),c.setAttribute("uv",new Kt(l(Float32Array,a.uv),2)),c.setAttribute("aInfo",new Kt(l(Uint8Array,a.a),4,!0)),c.setAttribute("skinIndex",new Kt(l(Uint8Array,a.si),4)),c.setAttribute("skinWeight",new Kt(l(Uint8Array,a.sw),4,!0)),c.setIndex(new Kt(l(Uint32Array,a.i),1)),r[o]=c}return{head:n,geo:r}}var Vh=s=>document.querySelector(s),Mo=class{constructor(t,{pause:e,lookLimit:n}){this.W=t,this.on=!1,this.pt=new Map,this.rel=[],this.R=52,this.stick=Vh("#stick"),this.knob=Vh("#stick i");let i={passive:!1};addEventListener("pointerdown",r=>{r.pointerType==="touch"?this.mode(!0):r.pointerType==="mouse"&&this.mode(!1),r.pointerType==="touch"&&this.down(r)},i),addEventListener("pointermove",r=>{r.pointerType==="touch"&&this.move(r)},i);for(let r of["pointerup","pointercancel"])addEventListener(r,o=>{o.pointerType==="touch"&&this.up(o)},i);addEventListener("touchstart",r=>{t.state==="play"&&r.cancelable&&r.preventDefault()},i),addEventListener("touchmove",r=>{r.cancelable&&!r.target.closest?.(".scroll")&&r.preventDefault()},i);for(let r of["gesturestart","dblclick","selectstart"])addEventListener(r,o=>o.preventDefault(),i);this.pause=e,this.lim=n}mode(t){this.on!==t&&(this.on=t,this.W.touchOn=t,document.body.classList.toggle("touch",t),t||this.clear())}down(t){let e=this.W;if(e.state==="intro"){e.t>.6&&(e.t=20);return}if(e.state!=="play")return;let n=t.target.closest?.("[data-t]"),i=n?.dataset.t,r=e.hero;if(i==="pause"){this.tapPause=t.pointerId;return}let o={id:t.pointerId,x:t.clientX,y:t.clientY,k:i||"",b:n};if(!n&&t.clientX<innerWidth*(innerWidth>innerHeight?.42:.5)&&t.clientY>innerHeight*.28&&![...this.pt.values()].some(a=>a.k==="stick")){o.k="stick";let a=this.R,c=a+14;o.ox=at(o.x,c,innerWidth-c),o.oy=at(o.y,c,innerHeight-c),this.stick.style.transform=`translate(${o.ox}px,${o.oy}px)`,this.stick.classList.add("on"),this.pt.set(o.id,o),this.steer(o);return}this.pt.set(o.id,o),n&&(n.classList.add("press"),i==="main"?r.mb[0]=1:i==="fire"?r.mb[2]=1:i==="bolt"?r.keys.KeyQ=1:i==="ward"?r.keys.KeyF=1:i==="step"?r.step():i==="ride"?e.callRide():i==="roll"&&(r.keys.Space=1,r.roll()))}steer(t){let e=this.R,n=t.x-t.ox,i=t.y-t.oy,r=Math.hypot(n,i),o=this.W.hero.joy,a=r>e?e/r:1;this.knob.style.transform=`translate(${n*a}px,${i*a}px)`;let c=r<7?0:Math.min(1,(r-7)/(e*.72));o.x=r?n/r*c:0,o.y=r?-i/r*c:0,o.m=c,o.run=o.run?r>e*.92:r>e*1.12,this.stick.classList.toggle("run",o.run)}move(t){let e=this.pt.get(t.pointerId);if(!e)return;let n=this.W,i=t.clientX-e.x,r=t.clientY-e.y;if(e.x=t.clientX,e.y=t.clientY,n.state!=="play")return;if(e.k==="stick"){this.steer(e);return}let o=n.hero,a=.0056*(o.mode==="ride"?.8:1);o.cy-=at(i,-120,120)*a,o.cp=at(o.cp-at(r,-120,120)*a*.8,...this.lim())}up(t){if(t.pointerId===this.tapPause){this.tapPause=null,t.type==="pointerup"&&this.W.state==="play"&&this.pause(!0);return}let e=this.pt.get(t.pointerId);e&&(this.pt.delete(t.pointerId),e.k==="stick"?this.rest():(e.b?.classList.remove("press"),e.k&&this.rel.push(e.k)))}rest(){let t=this.W.hero.joy;t.x=t.y=t.m=0,t.run=!1,this.stick.classList.remove("on","run"),this.knob.style.transform=""}frame(){if(!this.rel.length)return;let t=this.W.hero,e=n=>[...this.pt.values()].some(i=>i.k===n);for(let n of this.rel)e(n)||(n==="main"?t.mb[0]=0:n==="fire"?t.mb[2]=0:n==="bolt"?t.keys.KeyQ=0:n==="ward"?t.keys.KeyF=0:n==="roll"&&(t.keys.Space=0));this.rel.length=0}clear(){for(let t of this.pt.values())t.b?.classList.remove("press");this.pt.clear(),this.rel.length=0,this.tapPause=null,this.W.hero&&(this.rest(),this.W.hero.keys={},this.W.hero.mb=[0,0,0])}};function Dc(){let s=document.documentElement;document.fullscreenElement||!s.requestFullscreen||s.requestFullscreen({navigationUI:"hide"}).then(()=>screen.orientation?.lock?.("landscape")).catch(()=>{})}var qt=s=>document.querySelector(s),Re=(s=0,t=0,e=0)=>new z(s,t,e),x=window.GAME={score:{kills:0,siege:0},blocked:0,breaching:0,queue:[],shk:0,state:"load",t:0,time:0,timeScale:1,hitStop:0,gate:100,storm:.2,stormT:.2,rain:0,rainT:0,sunT:1,wave:0,wk:0};x.later=(s,t)=>x.queue.push([x.time+s,t]);x.shake=(s,t,e)=>{let n=t?x.e.camera.position.distanceTo(t):0,i=e?s:s*1.15/(1+Math.pow(n/55,1.6));e?x.shk=Math.max(x.shk,i):x.shk=Math.min(1.6,x.shk+i)};x.credit=s=>{x.score.kills+=s};x.ram=()=>{x.gate-=2.2};var Dt=x.e=new ro(qt("#c"));async function fg(){let s=qt("#go");As.on=d=>{s.textContent=d<1?`Raising the fortress\u2026 ${Math.round(d*100)}%`:"Lighting the fires\u2026"},await new Promise(d=>setTimeout(d,30)),Ch(),Ih(),Ph();let[t,e,n,i,r,o,a,c,l,u,f]=await Promise.all([Rs("rock_face_03"),Rs("brown_mud_03"),Rs("white_sandstone_blocks_02"),Rs("roof_slates_02"),Rs("weathered_planks"),...["skarn","ilmar","soldier","knight","wizard","beast"].map(d=>Hh(`assets/mesh/${d}.bin`))]),p=Lh(ae?512:1024),h=Uh(),g={stone:n,slate:i,wood:r,scaleTex:p};x.sky=new oo(Dt),x.terrain=new ao(Dt,t,e),x.P=new lo(Dt),x.torches=new ho(Dt),x.rain_=new uo(Dt),x.fort=new co(Dt,g),x.army=new po(Dt,c,l,x.P,x.torches),x.arrows=new mo(Dt),x.siege=new go(x,g,f),x.magic=new vo(x);let v=new js(o,"skarn",{scale:p,vein:h},1.18),m=new js(a,"ilmar",{scale:p,vein:h},.8);Dt.scene.add(v.group,m.group),x.boss=new xo(x,v),x.ilmar=m,m.pos.set(-60,120,150),x.il={st:"roam",a:0},x.audio=new _o(x),v.onBeat=d=>x.audio.whoosh(d.pos,1.2),m.onBeat=d=>x.audio.whoosh(d.pos,.8),x.hero=new yo(x,u),x.army.hero=x.hero,x.dt0=performance.now(),Dt.scene.environmentIntensity=1.15,Dt.hemi.intensity=.75,x.sky.update(!0),x.sky.env(),Dt.resize(!0),x.siege.towers.forEach(d=>d.g.visible=!0),x.fort.ladder.visible=!0,x.magic.shield.visible=!0,x.magic.rings[0].m.visible=!0,x.magic.bolts[0].q.visible=!0,x.terrain.scorch(0,-9e3,1,0),await Dt.r.compileAsync(Dt.scene,Dt.camera),qh(0),Hc(1/60,!0),x.siege.towers.forEach(d=>d.g.visible=!1),x.fort.ladder.visible=!1,x.state="title",qt("#go").disabled=!1,qt("#go").textContent="Take the tower",requestAnimationFrame(Jh),window.READY=!0}x.release=()=>{x.il.st="leave",x.il.t=0,x.ilmar.U.uGlow.value=0,x.ilmar.glowT=0,x.ilmar.jawT=0,Fe.off(1)};x.callRide=()=>{let s=x.hero,t=x.il,e=x.ilmar;if(s.hp<=0)return!1;if(s.mode==="ride")return s.step("tower");if(t.st==="come"||s.mode==="mount")return!1;let n=s.dir(Re(),s.cy,0).negate();return e.pos.distanceTo(s.pos)>70&&(e.pos.copy(s.pos).addScaledVector(n,75).add(Re(-n.z*26,34,n.x*26)),e.yaw=Math.atan2(-n.x,-n.z),e.yh.length=0,e.ph.length=0),e.speed=38,t.st="come",t.t=0,x.audio.roar(e.pos,.6,1.7),x.audio.whoosh(e.pos,1.5),zn("Ilmaris answers the call.",2.6),!0};function Gh(s,t,e){let n=x.hero,i=x.il,r=x.ilmar;i.t+=s;let o=i.st;if(o==="roam"){i.a+=s*.16;let a=Re(Math.sin(i.a)*105,112+12*Math.sin(i.a*2.1),95+Math.cos(i.a)*80);a.y=Math.max(a.y,Ke(a.x,a.z)+28),r.steer(a,23,s,1.2),r.flapT=Math.sin(t*.4)>.3?.2:1,r.foldT=0,r.hoverT=0,r.look=null}else if(o==="come"){let a=n.pos.clone().add(Re(0,n.mode==="tower"?2.5:5,0)),c=r.pos.distanceTo(a);r.steer(a,lt(13,40,at(c/70)),s,3),r.flapT=1,r.hoverT=at(1-c/34),r.look=n.pos,r.pos.y<Bt(r.pos.x,r.pos.z)+6&&(r.pos.y=Bt(r.pos.x,r.pos.z)+6),(c<13||i.t>3.4)&&(i.st="mount",i.t=0,i.from=n.pos.clone(),n.blend(),n.mode="mount",n.stats.rides++)}else if(o==="mount"){r.hoverT=.6,r.flapT=1,r.steer(r.pos.clone().add(n.dir(Re(),n.cy,.25).multiplyScalar(40)),13,s,2),r.update(s,t);let a=at(i.t/.85),c=r.seat(Re());n.pos.lerpVectors(i.from,c,Jt(0,1,a)),n.pos.y+=Math.sin(a*Math.PI)*4.2,n.yaw=r.yaw,n.g.rotation.set(0,r.yaw,0),a>=1&&(i.st="ride",n.blend(),n.mode="ride",n.cp=.05,n.bl=.35);return}else if(o==="ride"){let a=n.keys;r.look=null,r.hoverT=0;let c=a.Space?.42:0,l=(a.KeyA||a.ArrowLeft?1:0)-(a.KeyD||a.ArrowRight?1:0)-n.joy.x;l&&e&&(n.cy+=l*s*.9);let u=r.pos.clone().add(n.dir(Re(),n.cy,at(n.cp+.05+c,-1,.85)).multiplyScalar(60)),f=n.joy,p=a.ShiftLeft||f.run&&f.y>.3,h=p?56:a.KeyW||a.ArrowUp?42:a.KeyS||a.ArrowDown?17:f.m?30+f.y*(f.y>0?12:13):30;r.steer(u,h,s,2.4),r.flapT=r.pitch<-.22&&h>=30?.1:h>50?.45:1,r.foldT=p&&r.pitch<-.1?.42:0,r.hoverT=h<20?.35:0;let g=r.pos,v=Ke(g.x,g.z)+7;Math.abs(g.z)<9&&Math.abs(g.x)<88&&(v=Math.max(v,46)),g.z>40&&g.z<98&&Math.abs(g.x)<50&&(v=Math.max(v,96)),g.y<v&&(g.y=Tt(g.y,v,7,s));let m=g.x-Ae.x,d=g.z-Ae.z,y=Math.hypot(m,d);if(y<27&&g.y<92&&(g.x=Ae.x+m/y*27,g.z=Ae.z+d/y*27),g.y=Math.min(g.y,260),g.z<-560&&(g.z=-560),g.z>210&&(g.z=210),g.x=at(g.x,-300,240),e&&n.mb[0]&&n.mana>3&&n.hp>0){n.mana-=s*24,r.jawT=1,r.glowT=1,r.look=n.aimP;let M=r.mouth(Re()),I=n.aimP.clone(),w=I.distanceTo(M);w>105&&I.sub(M).multiplyScalar(105/w).add(M);let R=x.magic.breath(r,I,s,{cold:!0,sp:85});if(x.audio.flame(),i.b=(i.b||0)-s,i.b<=0){i.b=.09;let T=Bt(R.p.x,R.p.z);R.p.y-T<8&&(x.credit(x.army.blast(R.p,5.2,8.5,{char:.4})),Ct()<.4&&x.terrain.scorch(R.p.x,R.p.z,4.5,.8)),x.siege.splash(R.p,2.5,5.5),x.boss.active&&!x.boss.dead&&(n.aimBoss||x.boss.test(R.p,7))&&w<125&&x.boss.damage(9.5,R.p),Ct()<.5&&x.magic.ring(R.p,7,[.4,1.4,3.4],.4)}}else r.jawT>0&&(r.jawT=0,r.glowT=0,Fe.off(1))}else o==="leave"&&(r.jawT=0,r.glowT=0,r.look=null,r.foldT=0,r.steer(Re(-90,130,120),36,s,1.4),r.flapT=1,i.t>6&&(i.st="roam",i.a=Math.atan2(r.pos.x,r.pos.z-95)));r.update(s,t),n.mode==="ride"&&(r.seat(n.pos),n.yaw=r.yaw,n.g.quaternion.copy(r.group.quaternion),(n.cast>.1||n.shielding)&&n.g.quaternion.multiply(new De().setFromAxisAngle(Re(0,1,0),at(Ze(r.yaw,n.cy),-1.2,1.2))),n.g.updateMatrixWorld(!0))}var Ti=[[0,-40,10.5,-352,-10,9,-230],[3.6,-24,7.4,-288,8,10,-170],[7.4,-3,8.2,-222,12,17,-130],[10.6,10,15,-165,2,36,-20],[13.6,14,38,-86,0,40,20],[16.2,-13,66,-34,0,73,34],[18.4,-13,78.5,20,0,75.6,30],[20,1.1,76.6,33.2,.7,71.2,0]];function dg(s){let t=0;for(;t<Ti.length-2&&Ti[t+1][0]<s;)t++;let e=Ti[Math.max(0,t-1)],n=Ti[t],i=Ti[t+1],r=Ti[Math.min(Ti.length-1,t+2)],o=i[0]-n[0],a=at((s-n[0])/o),c=[];for(let u=1;u<7;u++){let f=t?(i[u]-e[u])/(i[0]-e[0])*o:i[u]-n[u],p=t<Ti.length-2?(r[u]-n[u])/(r[0]-n[0])*o:0,h=a*a,g=h*a;c.push((2*g-3*h+1)*n[u]+(g-2*h+a)*f+(-2*g+3*h)*i[u]+(g-h)*p)}let l=Dt.camera;l.position.set(c[0],Math.max(c[1],Bt(c[0],c[2])+3.4),c[2]),l.lookAt(c[3],c[4],c[5]),l.fov=lt(46,56,Jt(12,20,s)),l.updateProjectionMatrix()}function qh(s){let t=Dt.camera,e=Math.sin(s*.05)*.1;t.position.set(-66+Math.sin(e)*50,17+Math.sin(s*.09)*1.5,-128),t.lookAt(4,40,18),t.fov=44,t.updateProjectionMatrix()}var tr=0;function zn(s,t=3.4){let e=qt("#say");e.textContent=s,e.style.opacity=1,tr=t}x.say=zn;var er=0;function Lc(s,t,e=4){qt("#big .a").textContent=s,qt("#big .b").textContent=t,qt("#big").style.opacity=1,er=e}x.warn=()=>zn(x.hero.mode==="ride"?"She is drawing breath. Raise your ward or break away.":x.touchOn?"She is drawing breath. Hold the ward.":"She is drawing breath. Hold F to raise your ward.",2.6);var Sn=(s,t)=>qt(s).classList.toggle("hide",!t),bo=[[.8,3.2,"The Harrowgate pass, at last light."],[4.3,3.4,"Five thousand of the Hollow Host march on Solvane."],[8.4,3.6,"Skarnveth, the Cinder Queen, flies with them."],[12.6,3,"On the walls, the knights light their fires."],[16.2,3.4,"On the Lantern Spire, the Stormwarden waits."]];x.begin=()=>{x.state==="title"&&(document.activeElement&&document.activeElement.blur(),x.audio.start(),x.touchOn&&Dc(),qt("#skip").textContent=x.touchOn?"Tap to skip":"Press Enter to skip",x.audio.int=0,Sn("#title",!1),Sn("#hud",!1),Sn("#end",!1),x.state="intro",x.t=0,x.li=0,Dt.grade.bars=1,Dt.grade.fade=1,Sn("#skip",!0),x.army.reset(),x.boss.d.pos.set(70,95,-560),x.boss.d.yaw=0,x.boss.st="script",Oc())};function pg(){x.state="play",x.t=0,Sn("#skip",!1),Sn("#hud",!0),x.hero.mode="tower",x.hero.cy=Math.PI,x.hero.cp=-.2,x.hero.blend(),x.boss.st="circle",x.boss.t=0,x.boss.a=2.4,qt("#say").style.opacity=0,Fc(1)}function Fc(s){x.wave=s,x.wt=0,x.wk=x.army.killed,x.audio.int=s,x.audio.horn(1),s===1&&(Lc("The Ground Attack","Break the charge before it reaches the gate"),x.stormT=.42,x.sunT=.95,x.rainT=.12,x.fort.ladder.visible=!0,x.army.ladderOn=!0,[0,1,2,3].forEach(t=>x.later(1+t*.5,()=>x.army.charge(t)))),s===2&&(Lc("The Siege Towers","Burn the towers and bring down the beasts"),x.stormT=.75,x.sunT=.62,x.rainT=.65,x.siege.launch("tower"),x.later(6,()=>x.siege.launch("beast")),x.gate=Math.min(100,x.gate+25)),s===3&&(Lc("The Cinder Queen","Face Skarnveth from the tower, the field or the air"),x.stormT=1,x.sunT=.42,x.rainT=1,x.gate=Math.min(100,x.gate+30),x.boss.begin(),x.hero.hp=100,qt("#boss").style.opacity=1,x.audio.roar(x.boss.d.pos,1.3,.85),x.later(5,()=>zn(x.touchOn?"Call Ilmaris and meet her in the sky.":"Press R to call Ilmaris and meet her in the sky.",5))),x.later(3,()=>x.sky.env())}var mg=[[4,()=>x.touchOn?"Drag to aim. Hold a button and keep dragging to aim while you cast.":"Aim with the mouse. Right click throws fire. Q calls lightning."],[11,()=>x.hero.mode==="tower"?x.touchOn?"Tap Field to go down and fight.":"Press G to descend and fight on the field.":x.hero.mode==="ground"?x.touchOn?"Push the stick past its rim to run. Hold Staff to keep swinging.":"Left click swings your staff. Space dodges. G returns you to the spire.":""],[19,()=>x.hero.stats.rides?"":x.touchOn?"Tap Ilmaris to call your dragon.":"Press R to call your dragon, Ilmaris."]];function gg(s){x.wt+=s;let t=x.army,e=t.killed-x.wk;if(x.wave===1){for(let[n,i]of mg)if(x.wt-s<n&&x.wt>=n){let r=i();r&&zn(r,5)}x.wt-s<26&&x.wt>=26&&[4,5].forEach(n=>t.charge(n)),x.wt-s<55&&x.wt>=55&&[6,7].forEach(n=>t.charge(n)),x.goal=[`Fell the attackers: ${Math.min(e,1e3).toLocaleString("en")} of 1,000`],e>=1e3&&!x.next&&(x.next=1,zn("The first charge is broken.",3),x.later(4.5,()=>{x.next=0,Fc(2)}))}else if(x.wave===2){if(Math.floor(x.wt/24)!==Math.floor((x.wt-s)/24)){let r=6+Math.floor(x.wt/24);r<14&&t.charge(r)}let n=x.siege.live("tower"),i=x.siege.live("beast");x.goal=[`Siege towers: ${n}   Gorhulks: ${i}`],n+i===0&&!x.next&&(x.next=1,zn("The towers burn. Something screams above the clouds.",4),x.audio.roar(Re(0,200,-200),1.2,.8),x.later(6,()=>{x.next=0,Fc(3)}))}else if(x.wave===3){if(x.wt-s<6&&x.wt>=6)for(let n=0;n<20;n++)x.later(L(0,30)+n*1.5,()=>t.charge(n));x.goal=[x.boss.dead?"She falls":"Slay Skarnveth"]}x.gate-=s*(t.atWall*42e-5+Math.min(x.breaching,5)*.42)+t.breach*.16,t.breach=0,x.gate<=0&&x.state==="play"&&(x.gate=0,vg())}x.fallen=()=>{zn("You fall. The storm carries you back to the spire.",3.4),x.gate-=6,x.audio.boom(x.hero.pos,.6),x.hero.mode==="ride"&&(x.release(),x.hero.mode="ground",x.hero.pos.y=Math.max(x.hero.pos.y,0)),x.later(2.6,()=>{x.state==="play"&&(x.hero.hp=100,x.hero.mana=100,x.hero.cds.step=0,x.hero.mode=x.hero.mode==="tower"?"fallen":x.hero.mode,x.hero.step("tower"))})};x.onBossDown=()=>{x.state="over",Sn("#hud",!1),x.hero.keys={},x.hero.mb=[0,0,0];let s=x.boss.land;x.cine={a:0,h:0,c:x.boss.d.pos.clone()},x.cine.p=Re(s.x*.4+(s.x>0?-46:46),Math.max(Bt(0,-60)+9,20),at(s.z*.5-10,-120,-34)),x.timeScale=.4,x.later(1.3,()=>{x.timeScale=1}),zn("Skarnveth is broken.",4),x.audio.int=0};x.onBossLanded=()=>{for(let s=0;s<5e3;s++)x.army.hp[s]>0&&x.army.st[s]<=2&&(x.army.sx[s]=x.army.x[s]+L(-20,20),x.army.sz[s]=-420-L(0,60),x.army.st[s]=gt.MARCH);x.army.ladderOn=!1,x.rout=!0,x.stormT=.1,x.rainT=0,x.sunT=1.25,x.later(3,()=>{x.audio.int=-1,x.audio.horn(1),x.later(4,()=>x.sky.env())}),x.later(11,()=>{Xh("Solvane stands",`The Host breaks and runs. You felled ${x.score.kills.toLocaleString("en")} of its soldiers, threw back ${x.score.siege} siege engines and beasts, and turned aside ${x.blocked.toFixed(0)} seconds of dragon fire.`)})};function vg(){x.audio.crash(Re(0,10,-4),1.5),x.shake(1.4),x.audio.int=0;for(let s=0;s<5;s++)x.later(s*.25,()=>x.magic.explode(Re(L(-8,8),L(8,22),-6),{r:9,scorch:0}));x.later(3,()=>Xh("The gate is broken",`Solvane falls to the Hollow Host. You felled ${x.score.kills.toLocaleString("en")} before the end.`)),x.state="over"}function Xh(s,t){x.state="end",qt("#end h2").textContent=s,qt("#end p").textContent=t,Sn("#end",!0),Sn("#hud",!1),document.exitPointerLock?.()}var zc=!1,Oc=()=>{if(!x.touchOn)try{qt("#c").requestPointerLock?.()?.catch?.(()=>{})}catch{}};document.addEventListener("pointerlockchange",()=>{let s=document.pointerLockElement===qt("#c");zc&&!s&&x.state==="play"&&Ai(!0),zc=s});function Ai(s){s&&(x.state==="play"||x.state==="intro")?(x.was=x.state,x.state="pause",Sn("#pause",!0),x.hero.keys={},x.hero.mb=[0,0,0],x.touch.clear(),x.audio.on&&x.audio.c.suspend(),document.exitPointerLock?.()):!s&&x.state==="pause"&&(x.state=x.was,Sn("#pause",!1),x.audio.on&&x.audio.c.resume(),Oc(),x.touchOn&&Dc(),qt("#c").focus())}x.pause=Ai;x.touch=new Mo(x,{pause:Ai,lookLimit:()=>[-1.35,x.hero.mode==="ground"?.85:1.1]});x.touch.mode(qn.has("touch")||ae);document.addEventListener("fullscreenchange",()=>{setTimeout(()=>Dt.resize(),250),!document.fullscreenElement&&x.touchOn&&x.state==="play"&&!qn.has("test")&&Ai(!0)});qt("#c").addEventListener("webglcontextlost",s=>{s.preventDefault(),x.manual=!0,x.state="lost",qt("#end h2").textContent="The picture was lost",qt("#end p").textContent="Your device ran short of graphics memory. Close other apps or tabs, then start again.",qt("#again").textContent="Start again",Sn("#end",!0)});addEventListener("mousemove",s=>{if(x.state!=="play"||x.touchOn)return;let t=x.hero,e=.0021*(t.mode==="ride"?.8:1);t.cy-=at(s.movementX,-160,160)*e,t.cp=at(t.cp-at(s.movementY,-160,160)*e,-1.35,t.mode==="ground"?.85:1.1)});addEventListener("mousedown",s=>{x.state==="play"&&(x.touchOn||s.target.closest("button")||(zc||Oc(),x.hero.mb[s.button]=1))});addEventListener("mouseup",s=>{x.hero&&(x.hero.mb[s.button]=0)});addEventListener("contextmenu",s=>s.preventDefault());var Yh=()=>{let s=x.audio.mute();zn(s?"Sound off":"Sound on",1.2),qt("#mute").textContent=s?"Sound: off":"Sound: on"};qt("#mute").onclick=Yh;addEventListener("blur",()=>{x.hero&&(x.touch.clear(),x.hero.keys={},x.hero.mb=[0,0,0])});addEventListener("keydown",s=>{if(!x.hero)return;let t=s.code;if(/^(Space|Arrow|Tab)/.test(t)&&x.state==="play"&&s.preventDefault(),t==="KeyM"&&!s.repeat&&Yh(),(t==="F3"||t==="KeyP")&&(s.repeat||(x.fpsOn=!x.fpsOn,qt("#fps").style.display=x.fpsOn?"block":"none"),s.preventDefault()),t==="Escape"&&!s.repeat){x.state==="pause"?Ai(!1):Ai(!0);return}if(x.state==="intro"&&(t==="Enter"||t==="Space")){x.t=20;return}x.state==="play"&&(x.hero.keys[t]=1,!s.repeat&&(t==="KeyG"&&x.hero.step(),t==="KeyR"&&x.callRide(),t==="Space"&&x.hero.roll()))});addEventListener("keyup",s=>{x.hero&&(x.hero.keys[s.code]=0)});addEventListener("resize",()=>Dt.resize());addEventListener("orientationchange",()=>setTimeout(()=>Dt.resize(),350));document.addEventListener("visibilitychange",()=>{document.hidden&&x.state==="play"&&!qn.has("test")&&Ai(!0)});qt("#go").onclick=()=>x.begin();qt("#resume").onclick=()=>Ai(!1);qt("#restart").onclick=qt("#again").onclick=()=>location.reload();qt("#pause .keys").innerHTML=qt("#title .keys").innerHTML;qt("#pause .tips").innerHTML=qt("#title .tips").innerHTML;var xg=ae?{"-1":"Fastest",0:"Sharper",1:"Best"}:{0:"Performance",1:"High",2:"Ultra"},Zh=ae?"solvaneQphone":"solvaneQ",Kh=ae?-1:0,$h=ae?1:2;function kc(s){x.qual=s,Dt.setQ(s),qt("#qual").textContent="Quality: "+xg[s];try{localStorage[Zh]=s}catch{}}x.setQ=kc;qt("#qual").onclick=()=>kc(x.qual>=$h?Kh:x.qual+1);var Eo={},bn=(s,t,e)=>{if(Eo[s]===e)return;Eo[s]=e;let n=qt(t);s[0]==="_"?n.style.transform=e:n.textContent=e};function yg(){let s=x.hero;bn("w","#wave .n",["","The Ground Attack","The Siege Towers","The Cinder Queen"][x.wave]||""),bn("o","#wave .o",x.goal?.[0]||""),bn("n","#host .n",x.army.alive.toLocaleString("en"));let t=o=>`scaleX(${at(o).toFixed(3)})`;bn("_g","#gate i",t(x.gate/100)),bn("_h","#hp i",t(s.hp/100)),bn("_m","#mp i",t(s.mana/100)),bn("_b","#boss i",t(x.boss.hp/x.boss.max));let e={roll:s.mode==="ground"?s.cds.dodge/1.1:0,melee:s.mode==="ground"?s.cds.melee/.5:0,fire:s.cds.fire/.42,bolt:s.cds.bolt/.85,step:s.cds.step/1.6,ride:x.il.st==="come"?1:0,ward:0},n={fire:s.mana<12,bolt:s.mana<20,ward:s.mana<3};for(let o of document.querySelectorAll(".sp")){let a=o.dataset.s,c=at(e[a]).toFixed(2);o._y!==c&&(o._y=c,o.lastElementChild.style.transform=`scaleY(${c})`),o.classList.toggle("on",a==="ward"&&s.shielding),o.classList.toggle("low",!!n[a])}let i=x.touchOn;bn("s1","[data-s=step] span",s.mode==="ground"?i?"Tower":"Ascend":i?"Field":"Descend"),bn("s2","[data-s=ride] span",s.mode==="ride"?i?"Tower":"Dismount":"Ilmaris"),bn("s5","[data-s=bolt] span",i?"Bolt":"Lightning");let r=s.mode==="ground"?"Staff":s.mode==="ride"?"Starfire":"Fireball";bn("s3","[data-s=melee] span",r),bn("s4","[data-s=roll] span",s.mode==="ride"?"Climb":"Dodge"),Eo.mode!==s.mode&&(Eo.mode=s.mode,qt("#spells").dataset.m=s.mode),qt("#cross").classList.toggle("lock",s.aimBoss)}var Wh=Re(),mn=Re();function Hc(s,t){let e=x.state==="play",n=x.hero,i=Dt.camera,r=s*x.timeScale;x.hitStop>0&&(x.hitStop-=s,r*=.08),x.time+=r,Pt.uTime.value=x.time;let o=x.time;for(let u=x.queue.length-1;u>=0;u--)if(x.queue[u][0]<=o){let f=x.queue[u][1];x.queue.splice(u,1),f()}x.storm=Tt(x.storm,x.stormT,.22,r),x.rain=Tt(x.rain,x.rainT,.25,r),Pt.uStorm.value=x.storm,Pt.uWet.value=Tt(Pt.uWet.value,at(x.rain*1.4),.12,r),Pt.uSunI.value=Tt(Pt.uSunI.value,x.sunT,.25,r),Pt.uAmb.value.setRGB(lt(.17,.1,x.storm),lt(.205,.135,x.storm),lt(.31,.205,x.storm)),Dt.scene.environmentIntensity=lt(1.7,1.9,x.storm),x.state!=="title"&&x.state!=="load"&&Ct()<r*.13*x.storm&&x.magic.strikeDistant(),x.torches.begin(),x.breaching=0,(e||x.state==="over"||x.state==="end")&&gg(e?r:0),x.siege.update(r,o),x.army.update(r,o);for(let u=0;u<x.fort.fires.length;u++){let[f,p,h,g]=x.fort.fires[u];x.torches.add(f,p-.1,h,1.9*g,u*.137%1),Ct()<r*2&&x.P.emit(4,f,p+.7*g,h,L(-.4,.4),L(1,3),L(-.4,.4),L(1,2.4),.03,.015,5,1.7,.3,.5)}if(e&&(x.av=(x.av||2)-r,x.av<0)){x.av=L(3.2,5);for(let u=0;u<34;u++)x.later(L(0,.7),()=>{let f=Ct()*5e3|0,p=f;for(let m=0;m<400&&(p=(f+m*13)%5e3,!(x.army.hp[p]>0&&x.army.st[p]<=2&&x.army.z[p]>-105&&x.army.z[p]<-9));m++);if(x.army.st[p]>2||x.army.z[p]<-120)return;let h=at(x.army.x[p]+L(-22,22),-82,82),g=x.army.x[p]+L(-.8,.8),v=x.army.z[p]+L(-.8,.8);x.arrows.shoot(h,27,-3.4,g,Bt(g,v),v,()=>{let m=x.army.nearest(g,v,2.2);m>=0&&x.army.st[m]<=2&&Ct()<.55&&x.army.kill(m)&&(x.army.st[m]=gt.DEAD,x.army.t[m]=0,x.army.tb[m]=-1.5,x.army.vy[m]=0)})})}if(x.arrows.update(),x.boss.st==="script"){let u=x.t,f=x.boss.d;u<4.6?(f.pos.set(-14,44,-470),f.yaw=.06,f.speed=58):(f.steer(u<11.6?Re(10,u<9.5?27:58,-40):Re(-150,125,-130),u<9.6?58:40,r,1.25),f.flapT=u<7.6||u>10.4?1:.3,f.jawT=u>8.6&&u<10.8?1:0,f.glowT=f.jawT,u>8.4&&!x.sr&&(x.sr=1,x.audio.roar(f.pos,1.3,.9),x.later(.25,()=>x.shake(.35)))),f.update(r,o)}else x.boss.update(r,o);if((n.mode==="ride"||n.mode==="mount")&&Gh(r,o,e),n.update(r,o,e),n.mode!=="ride"&&n.mode!=="mount"&&Gh(r,o,e),x.state==="title"||x.state==="load")qh(x.time),x.boss.a+=0;else if(x.state==="intro"){for(x.t+=s,dg(x.t),Dt.grade.fade=Math.max(0,1-x.t/1.4);x.li<bo.length&&x.t>bo[x.li][0];)zn(bo[x.li][2],bo[x.li][1]),x.li++;x.t>=20&&(Dt.grade.fade=0,pg())}else if(x.cine){let u=x.boss.d.pos,f=x.cine;if(f.c.lerp(u,1-Math.exp(-s*7)),x.boss.down){f.r||(f.r=1,f.o=f.p.clone().sub(u)),f.a=(f.a2=(f.a2||0)+s)*-.055*Math.sign(f.o.x);let h=f.o,g=Math.cos(f.a),v=Math.sin(f.a);f.p.set(u.x+h.x*g-h.z*v,f.p.y,u.z+h.x*v+h.z*g),f.p.y=Tt(f.p.y,Bt(f.p.x,f.p.z)+11,.5,s)}i.position.copy(f.p),i.lookAt(f.c.x,f.c.y+2,f.c.z);let p=at(2*Math.atan(24/f.p.distanceTo(f.c))*57.3,26,62);Math.abs(i.fov-p)>.05&&(i.fov=Tt(i.fov,p,4,s),i.updateProjectionMatrix())}else x.state!=="pause"&&n.camera(s,o);if(x.camHook&&x.camHook(i),Wh.copy(i.position),x.shk>.001){let u=x.shk*x.shk*.8+x.shk*.1,f=performance.now()*.001,p=(h,g)=>Math.sin(f*h+g)*.6+Math.sin(f*h*2.3+g*3)*.4;i.position.x+=p(41,0)*u*.55,i.position.y+=p(47,2)*u*.55,i.rotateZ(p(37,4)*u*.03),i.rotateX(p(43,1)*u*.022),i.rotateY(p(39,5)*u*.018),x.shk*=Math.exp(-s*3.6)}Dt.grade.bars=Tt(Dt.grade.bars,x.state==="intro"||x.cine&&x.state!=="end"?1:0,3.5,s);let a=Dt.dof;x.state==="intro"?(a.strength=Tt(a.strength,x.t<16?.24:.2,2,s),a.focus=x.t<8?24:x.t<16?60:lt(26,12,Jt(16,20,x.t))):x.state==="title"?(a.strength=.1,a.focus=150):x.cine?(a.strength=.05,a.focus=60):n.mode==="ground"?(a.strength=Tt(a.strength,.19,2,s),a.focus=6.5):(a.strength=Tt(a.strength,.13,2,s),a.focus=n.mode==="tower"?7:36),a.cur=Tt(a.cur,a.focus,4,s),n.mode==="ground"&&e?(Dt.shadowSize=Tt(Dt.shadowSize,62,3,s),mn.copy(n.pos).addScaledVector(n.dir(Re(),n.cy,0),24)):n.mode==="ride"&&e?(Dt.shadowSize=Tt(Dt.shadowSize,120,3,s),mn.copy(n.pos).addScaledVector(n.dir(Re(),n.cy,0),40),mn.y=lt(mn.y,20,.4)):x.state==="intro"?(Dt.shadowSize=x.t<11?95:135,i.getWorldDirection(mn).multiplyScalar(62).add(i.position),mn.y=Math.min(mn.y,30)):x.cine?(Dt.shadowSize=Tt(Dt.shadowSize,110,3,s),mn.copy(x.boss.d.pos),mn.y=Math.min(mn.y,30)):(Dt.shadowSize=Tt(Dt.shadowSize,135,3,s),mn.set(0,18,-46)),t?Dt.shadowFocus.copy(mn):Dt.shadowFocus.lerp(mn,1-Math.exp(-s*6)),x.magic.update(r,o),Fe.update(r),x.terrain.flush(),x.P.flush(),x.torches.end(),x.rain_.set(x.rain,n.mode==="ride"?x.ilmar.vel:n.vel),x.sky.update(!1);let c=0;for(let u of x.magic.fires)c+=1/(1+Math.pow(i.position.distanceTo(Re(u.x,u.y,u.z))/14,2));let l=at(1-(i.position.y-8)/90);x.audio.update(s,{time:o,rain:x.rain,high:at(i.position.y/120),speed:n.mode==="ride"?x.ilmar.speed:0,crowd:x.state==="title"?.25:at(x.army.alive/5e3)*lt(.35,1,l),fire:at(c)}),tr-=s,tr<=0&&tr>-1&&(qt("#say").style.opacity=0,tr=-2),er-=s,er<=0&&er>-1&&(qt("#big").style.opacity=0,er=-2),e&&yg(),x.touch.frame(),Dt.expo=lt(1.12,1.3,x.storm),Dt.render(),i.position.copy(Wh)}x.frame=Hc;var Uc=0,Nc=0,So=0,wo=0;function Jh(s){if(requestAnimationFrame(Jh),ae&&s-Uc<10)return;let t=Math.min(.05,(s-Uc)/1e3||.016);if(Uc=s,x.manual||x.state==="pause")return;let e=performance.now();Hc(t),wo=wo*.95+(performance.now()-e)*.05,x.cpu=wo,Dt.frame((s-x.lt||16)/1e3),x.lt=s,So+=t,Nc++,So>.5&&(x.fps=Nc/So,So=0,Nc=0,x.fpsOn&&(qt("#fps").textContent=`${x.fps.toFixed(0)} fps
cpu ${wo.toFixed(1)} ms
gpu ${Dt.gpu.toFixed(1)} ms
${Dt.w}x${Dt.h}
${(Dt.r.info.render.triangles/1e6).toFixed(2)}M tris
${Dt.r.info.render.calls} calls`))}var Bc=ae?-1:1;try{Bc=+(qn.get("q")??localStorage[Zh]??Bc)}catch{}kc(at(Bc|0,Kh,$h));Dt.adaptive=!qn.has("noadapt");fg().catch(s=>{console.error(s.stack||s),qt("#go").textContent="The fortress could not be raised. Reload to try again."});})();
