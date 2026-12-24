var L0=Object.defineProperty;var zs=(s,t)=>{for(var e in t)L0(s,e,{get:t[e],enumerable:!0})};var U0=/assets\/(combat|titans|castle|people)\/.*\.(glb|bin)(\?|$)/,N0="a packed body could not be read";async function F0(s){let t=await s.arrayBuffer(),[e,n]=new Uint8Array(t,0,Math.min(2,t.byteLength)),{status:i,statusText:r}=s;if(e!==31||n!==139)return new Response(t,{status:i,statusText:r});try{let o=await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();return new Response(o,{status:i,statusText:r})}catch(o){throw new Error(`${N0}: ${s.url}`,{cause:o})}}if(!globalThis.fetch.unpacks){let s=globalThis.fetch.bind(globalThis);globalThis.fetch=async(t,e)=>{let n=await s(t,e);return n.ok&&U0.test(t?.url??String(t))?F0(n):n},globalThis.fetch.unpacks=!0}var mn={};zs(mn,{ACESFilmicToneMapping:()=>vm,AddEquation:()=>rn,AddOperation:()=>fm,AdditiveAnimationBlendMode:()=>Td,AdditiveBlending:()=>ps,AgXToneMapping:()=>_m,AlphaFormat:()=>Md,AlwaysCompare:()=>Lm,AlwaysDepth:()=>qa,AlwaysStencilFunc:()=>$h,AmbientLight:()=>xc,AnimationAction:()=>Ac,AnimationClip:()=>Is,AnimationLoader:()=>Eu,AnimationMixer:()=>Vu,AnimationObjectGroup:()=>Hu,AnimationUtils:()=>_M,ArcCurve:()=>Hl,ArrayCamera:()=>Rl,ArrowHelper:()=>hd,AttachedBindMode:()=>Zh,Audio:()=>Ec,AudioAnalyser:()=>zu,AudioContext:()=>Bo,AudioListener:()=>Ou,AudioLoader:()=>Nu,AxesHelper:()=>ud,BackSide:()=>Be,BasicDepthPacking:()=>Em,BasicShadowMap:()=>md,BatchedMesh:()=>Fl,Bone:()=>Mo,BooleanKeyframeTrack:()=>gi,Box2:()=>Ku,Box3:()=>ze,Box3Helper:()=>ld,BoxGeometry:()=>_s,BoxHelper:()=>ad,BufferAttribute:()=>ae,BufferGeometry:()=>kt,BufferGeometryLoader:()=>wc,ByteType:()=>xd,Cache:()=>hi,Camera:()=>mr,CameraHelper:()=>od,CanvasTexture:()=>yu,CapsuleGeometry:()=>_r,CatmullRomCurve3:()=>Vl,CineonToneMapping:()=>gm,CircleGeometry:()=>yr,ClampToEdgeWrapping:()=>_n,Clock:()=>Sc,Color:()=>ut,ColorKeyframeTrack:()=>Uo,ColorManagement:()=>jt,CompressedArrayTexture:()=>xu,CompressedCubeTexture:()=>_u,CompressedTexture:()=>vr,CompressedTextureLoader:()=>Tu,ConeGeometry:()=>Yl,ConstantAlphaFactor:()=>hm,ConstantColorFactor:()=>lm,Controls:()=>fd,CubeCamera:()=>Tl,CubeReflectionMapping:()=>pi,CubeRefractionMapping:()=>Di,CubeTexture:()=>ys,CubeTextureLoader:()=>Au,CubeUVReflectionMapping:()=>wr,CubicBezierCurve:()=>wo,CubicBezierCurve3:()=>Gl,CubicInterpolant:()=>fc,CullFaceBack:()=>qh,CullFaceFront:()=>$p,CullFaceFrontBack:()=>k0,CullFaceNone:()=>Zp,Curve:()=>fn,CurvePath:()=>Xl,CustomBlending:()=>ki,CustomToneMapping:()=>xm,CylinderGeometry:()=>Yn,Cylindrical:()=>$u,Data3DTexture:()=>xs,DataArrayTexture:()=>dr,DataTexture:()=>Le,DataTextureLoader:()=>Ru,DataUtils:()=>Oc,DecrementStencilOp:()=>tg,DecrementWrapStencilOp:()=>ng,DefaultLoadingManager:()=>Km,DepthFormat:()=>ds,DepthStencilFormat:()=>vs,DepthTexture:()=>bs,DetachedBindMode:()=>Mm,DirectionalLight:()=>br,DirectionalLightHelper:()=>rd,DiscreteInterpolant:()=>pc,DodecahedronGeometry:()=>Zl,DoubleSide:()=>Xe,DstAlphaFactor:()=>im,DstColorFactor:()=>rm,DynamicCopyUsage:()=>gg,DynamicDrawUsage:()=>_i,DynamicReadUsage:()=>fg,EdgesGeometry:()=>$l,EllipseCurve:()=>xr,EqualCompare:()=>Cm,EqualDepth:()=>Ya,EqualStencilFunc:()=>og,EquirectangularReflectionMapping:()=>oo,EquirectangularRefractionMapping:()=>ao,Euler:()=>Ye,EventDispatcher:()=>Mn,ExtrudeGeometry:()=>Jl,FileLoader:()=>Un,Float16BufferAttribute:()=>su,Float32BufferAttribute:()=>pt,FloatType:()=>on,Fog:()=>Pl,FogExp2:()=>Cl,FramebufferTexture:()=>vu,FrontSide:()=>fi,Frustum:()=>Ms,GLBufferAttribute:()=>qu,GLSL1:()=>xg,GLSL3:()=>Jh,GreaterCompare:()=>Pm,GreaterDepth:()=>$a,GreaterEqualCompare:()=>Dm,GreaterEqualDepth:()=>Za,GreaterEqualStencilFunc:()=>hg,GreaterStencilFunc:()=>lg,GridHelper:()=>id,Group:()=>Vn,HalfFloatType:()=>Fn,HemisphereLight:()=>Mr,HemisphereLightHelper:()=>nd,IcosahedronGeometry:()=>zi,ImageBitmapLoader:()=>Uu,ImageLoader:()=>Ds,ImageUtils:()=>Sl,IncrementStencilOp:()=>j0,IncrementWrapStencilOp:()=>eg,InstancedBufferAttribute:()=>Oi,InstancedBufferGeometry:()=>wn,InstancedInterleavedBuffer:()=>Nn,InstancedMesh:()=>Nl,Int16BufferAttribute:()=>nu,Int32BufferAttribute:()=>iu,Int8BufferAttribute:()=>jh,IntType:()=>Pc,InterleavedBuffer:()=>gr,InterleavedBufferAttribute:()=>je,Interpolant:()=>As,InterpolateDiscrete:()=>co,InterpolateLinear:()=>wl,InterpolateSmooth:()=>Va,InvertStencilOp:()=>ig,KeepStencilOp:()=>rs,KeyframeTrack:()=>pn,LOD:()=>Dl,LatheGeometry:()=>Ro,Layers:()=>fr,LessCompare:()=>Rm,LessDepth:()=>Xa,LessEqualCompare:()=>Ad,LessEqualDepth:()=>ms,LessEqualStencilFunc:()=>ag,LessStencilFunc:()=>rg,Light:()=>Zn,LightProbe:()=>Mc,Line:()=>Xn,Line3:()=>Qu,LineBasicMaterial:()=>ke,LineCurve:()=>So,LineCurve3:()=>Wl,LineDashedMaterial:()=>dc,LineLoop:()=>zl,LineSegments:()=>bn,LinearFilter:()=>ge,LinearInterpolant:()=>Lo,LinearMipMapLinearFilter:()=>W0,LinearMipMapNearestFilter:()=>G0,LinearMipmapLinearFilter:()=>yn,LinearMipmapNearestFilter:()=>Jr,LinearSRGBColorSpace:()=>xi,LinearToneMapping:()=>pm,LinearTransfer:()=>Vo,Loader:()=>Ze,LoaderUtils:()=>Oo,LoadingManager:()=>No,LoopOnce:()=>bm,LoopPingPong:()=>Sm,LoopRepeat:()=>wm,LuminanceAlphaFormat:()=>Sd,LuminanceFormat:()=>wd,MOUSE:()=>B0,Material:()=>Ue,MaterialLoader:()=>bc,MathUtils:()=>Ng,Matrix2:()=>Ju,Matrix3:()=>Gt,Matrix4:()=>Ut,MaxEquation:()=>jp,Mesh:()=>$t,MeshBasicMaterial:()=>qn,MeshDepthMaterial:()=>ws,MeshDistanceMaterial:()=>xo,MeshLambertMaterial:()=>hc,MeshMatcapMaterial:()=>uc,MeshNormalMaterial:()=>cc,MeshPhongMaterial:()=>ac,MeshPhysicalMaterial:()=>oc,MeshStandardMaterial:()=>mi,MeshToonMaterial:()=>lc,MinEquation:()=>Qp,MirroredRepeatWrapping:()=>lo,MixOperation:()=>dm,MultiplyBlending:()=>Yh,MultiplyOperation:()=>zo,NearestFilter:()=>Re,NearestMipMapLinearFilter:()=>V0,NearestMipMapNearestFilter:()=>H0,NearestMipmapLinearFilter:()=>sr,NearestMipmapNearestFilter:()=>vd,NeutralToneMapping:()=>ym,NeverCompare:()=>Am,NeverDepth:()=>Wa,NeverStencilFunc:()=>sg,NoBlending:()=>Pn,NoColorSpace:()=>ai,NoToneMapping:()=>In,NormalAnimationBlendMode:()=>Nc,NormalBlending:()=>us,NotEqualCompare:()=>Im,NotEqualDepth:()=>Ja,NotEqualStencilFunc:()=>cg,NumberKeyframeTrack:()=>Rs,Object3D:()=>ie,ObjectLoader:()=>Lu,ObjectSpaceNormalMap:()=>Tm,OctahedronGeometry:()=>Do,OneFactor:()=>Hi,OneMinusConstantAlphaFactor:()=>um,OneMinusConstantColorFactor:()=>cm,OneMinusDstAlphaFactor:()=>sm,OneMinusDstColorFactor:()=>om,OneMinusSrcAlphaFactor:()=>Wn,OneMinusSrcColorFactor:()=>nm,OrthographicCamera:()=>Ni,PCFShadowMap:()=>gd,PCFSoftShadowMap:()=>Rc,PMREMGenerator:()=>vo,Path:()=>Ss,PerspectiveCamera:()=>Ee,Plane:()=>zn,PlaneGeometry:()=>Ln,PlaneHelper:()=>cd,PointLight:()=>vc,PointLightHelper:()=>ed,Points:()=>kl,PointsMaterial:()=>bo,PolarGridHelper:()=>sd,PolyhedronGeometry:()=>Bi,PositionalAudio:()=>Bu,PropertyBinding:()=>he,PropertyMixer:()=>Tc,QuadraticBezierCurve:()=>Eo,QuadraticBezierCurve3:()=>To,Quaternion:()=>xe,QuaternionKeyframeTrack:()=>Cs,QuaternionLinearInterpolant:()=>mc,RED_GREEN_RGTC2_Format:()=>Ml,RED_RGTC1_Format:()=>Ed,REVISION:()=>O0,RGBADepthPacking:()=>Fc,RGBAFormat:()=>Oe,RGBAIntegerFormat:()=>Uc,RGBA_ASTC_10x10_Format:()=>ml,RGBA_ASTC_10x5_Format:()=>dl,RGBA_ASTC_10x6_Format:()=>fl,RGBA_ASTC_10x8_Format:()=>pl,RGBA_ASTC_12x10_Format:()=>gl,RGBA_ASTC_12x12_Format:()=>vl,RGBA_ASTC_4x4_Format:()=>sl,RGBA_ASTC_5x4_Format:()=>rl,RGBA_ASTC_5x5_Format:()=>ol,RGBA_ASTC_6x5_Format:()=>al,RGBA_ASTC_6x6_Format:()=>ll,RGBA_ASTC_8x5_Format:()=>cl,RGBA_ASTC_8x6_Format:()=>hl,RGBA_ASTC_8x8_Format:()=>ul,RGBA_BPTC_Format:()=>eo,RGBA_ETC2_EAC_Format:()=>il,RGBA_PVRTC_2BPPV1_Format:()=>tl,RGBA_PVRTC_4BPPV1_Format:()=>ja,RGBA_S3TC_DXT1_Format:()=>Qr,RGBA_S3TC_DXT3_Format:()=>jr,RGBA_S3TC_DXT5_Format:()=>to,RGBDepthPacking:()=>$0,RGBFormat:()=>bd,RGBIntegerFormat:()=>q0,RGB_BPTC_SIGNED_Format:()=>xl,RGB_BPTC_UNSIGNED_Format:()=>_l,RGB_ETC1_Format:()=>el,RGB_ETC2_Format:()=>nl,RGB_PVRTC_2BPPV1_Format:()=>Qa,RGB_PVRTC_4BPPV1_Format:()=>Ka,RGB_S3TC_DXT1_Format:()=>Kr,RGDepthPacking:()=>J0,RGFormat:()=>Ho,RGIntegerFormat:()=>Lc,RawShaderMaterial:()=>rc,Ray:()=>Ui,Raycaster:()=>Xu,RectAreaLight:()=>_c,RedFormat:()=>Ls,RedIntegerFormat:()=>ko,ReinhardToneMapping:()=>mm,RenderTarget:()=>El,RepeatWrapping:()=>Li,ReplaceStencilOp:()=>Q0,ReverseSubtractEquation:()=>Kp,RingGeometry:()=>Kl,SIGNED_RED_GREEN_RGTC2_Format:()=>bl,SIGNED_RED_RGTC1_Format:()=>yl,SRGBColorSpace:()=>sn,SRGBTransfer:()=>ce,Scene:()=>Fi,ShaderChunk:()=>Bt,ShaderLib:()=>Cn,ShaderMaterial:()=>fe,ShadowMaterial:()=>sc,Shape:()=>di,ShapeGeometry:()=>Ql,ShapePath:()=>dd,ShapeUtils:()=>Gn,ShortType:()=>_d,Skeleton:()=>Ul,SkeletonHelper:()=>td,SkinnedMesh:()=>Ll,Source:()=>ci,Sphere:()=>De,SphereGeometry:()=>Ts,Spherical:()=>Zu,SphericalHarmonics3:()=>yc,SplineCurve:()=>Ao,SpotLight:()=>gc,SpotLightHelper:()=>ju,Sprite:()=>Il,SpriteMaterial:()=>yo,SrcAlphaFactor:()=>Ga,SrcAlphaSaturateFactor:()=>am,SrcColorFactor:()=>em,StaticCopyUsage:()=>mg,StaticDrawUsage:()=>uo,StaticReadUsage:()=>dg,StereoCamera:()=>Fu,StreamCopyUsage:()=>vg,StreamDrawUsage:()=>ug,StreamReadUsage:()=>pg,StringKeyframeTrack:()=>vi,SubtractEquation:()=>Jp,SubtractiveBlending:()=>Xh,TOUCH:()=>z0,TangentSpaceNormalMap:()=>Vi,TetrahedronGeometry:()=>jl,Texture:()=>Ae,TextureLoader:()=>Cu,TextureUtils:()=>R1,TorusGeometry:()=>tc,TorusKnotGeometry:()=>ec,Triangle:()=>kn,TriangleFanDrawMode:()=>Z0,TriangleStripDrawMode:()=>Y0,TrianglesDrawMode:()=>X0,TubeGeometry:()=>nc,UVMapping:()=>Cc,Uint16BufferAttribute:()=>mo,Uint32BufferAttribute:()=>go,Uint8BufferAttribute:()=>tu,Uint8ClampedBufferAttribute:()=>eu,Uniform:()=>Gu,UniformsGroup:()=>Wu,UniformsLib:()=>ht,UniformsUtils:()=>Bm,UnsignedByteType:()=>dn,UnsignedInt248Type:()=>gs,UnsignedInt5999Type:()=>yd,UnsignedIntType:()=>Dn,UnsignedShort4444Type:()=>Ic,UnsignedShort5551Type:()=>Dc,UnsignedShortType:()=>hr,VSMShadowMap:()=>Bn,Vector2:()=>q,Vector3:()=>A,Vector4:()=>Jt,VectorKeyframeTrack:()=>Ps,VideoTexture:()=>gu,WebGL3DRenderTarget:()=>Qh,WebGLArrayRenderTarget:()=>Kh,WebGLCoordinateSystem:()=>Hn,WebGLCubeRenderTarget:()=>Al,WebGLMultipleRenderTargets:()=>pd,WebGLRenderTarget:()=>Qe,WebGLRenderer:()=>_o,WebGLUtils:()=>Wm,WebGPUCoordinateSystem:()=>fo,WireframeGeometry:()=>ic,WrapAroundEnding:()=>ho,ZeroCurvatureEnding:()=>ls,ZeroFactor:()=>tm,ZeroSlopeEnding:()=>cs,ZeroStencilOp:()=>K0,createCanvasElement:()=>Nm});/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var O0="170",B0={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},z0={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Zp=0,qh=1,$p=2,k0=3,md=0,gd=1,Rc=2,Bn=3,fi=0,Be=1,Xe=2,Pn=0,us=1,ps=2,Xh=3,Yh=4,ki=5,rn=100,Jp=101,Kp=102,Qp=103,jp=104,tm=200,Hi=201,em=202,nm=203,Ga=204,Wn=205,im=206,sm=207,rm=208,om=209,am=210,lm=211,cm=212,hm=213,um=214,Wa=0,qa=1,Xa=2,ms=3,Ya=4,Za=5,$a=6,Ja=7,zo=0,dm=1,fm=2,In=0,pm=1,mm=2,gm=3,vm=4,xm=5,_m=6,ym=7,Zh="attached",Mm="detached",Cc=300,pi=301,Di=302,oo=303,ao=304,wr=306,Li=1e3,_n=1001,lo=1002,Re=1003,vd=1004,H0=1004,sr=1005,V0=1005,ge=1006,Jr=1007,G0=1007,yn=1008,W0=1008,dn=1009,xd=1010,_d=1011,hr=1012,Pc=1013,Dn=1014,on=1015,Fn=1016,Ic=1017,Dc=1018,gs=1020,yd=35902,Md=1021,bd=1022,Oe=1023,wd=1024,Sd=1025,ds=1026,vs=1027,Ls=1028,ko=1029,Ho=1030,Lc=1031,q0=1032,Uc=1033,Kr=33776,Qr=33777,jr=33778,to=33779,Ka=35840,Qa=35841,ja=35842,tl=35843,el=36196,nl=37492,il=37496,sl=37808,rl=37809,ol=37810,al=37811,ll=37812,cl=37813,hl=37814,ul=37815,dl=37816,fl=37817,pl=37818,ml=37819,gl=37820,vl=37821,eo=36492,xl=36494,_l=36495,Ed=36283,yl=36284,Ml=36285,bl=36286,bm=2200,wm=2201,Sm=2202,co=2300,wl=2301,Va=2302,ls=2400,cs=2401,ho=2402,Nc=2500,Td=2501,X0=0,Y0=1,Z0=2,Em=3200,Fc=3201,$0=3202,J0=3203,Vi=0,Tm=1,ai="",sn="srgb",xi="srgb-linear",Vo="linear",ce="srgb",K0=0,rs=7680,Q0=7681,j0=7682,tg=7683,eg=34055,ng=34056,ig=5386,sg=512,rg=513,og=514,ag=515,lg=516,cg=517,hg=518,$h=519,Am=512,Rm=513,Cm=514,Ad=515,Pm=516,Im=517,Dm=518,Lm=519,uo=35044,_i=35048,ug=35040,dg=35045,fg=35049,pg=35041,mg=35046,gg=35050,vg=35042,xg="100",Jh="300 es",Hn=2e3,fo=2001,Mn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pf=1234567,fs=Math.PI/180,ur=180/Math.PI;function un(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ge[s&255]+Ge[s>>8&255]+Ge[s>>16&255]+Ge[s>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]).toLowerCase()}function we(s,t,e){return Math.max(t,Math.min(e,s))}function Rd(s,t){return(s%t+t)%t}function _g(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function yg(s,t,e){return s!==t?(e-s)/(t-s):0}function no(s,t,e){return(1-e)*s+e*t}function Mg(s,t,e,n){return no(s,t,1-Math.exp(-e*n))}function bg(s,t=1){return t-Math.abs(Rd(s,t*2)-t)}function wg(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Sg(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Eg(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Tg(s,t){return s+Math.random()*(t-s)}function Ag(s){return s*(.5-Math.random())}function Rg(s){s!==void 0&&(pf=s);let t=pf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Cg(s){return s*fs}function Pg(s){return s*ur}function Ig(s){return(s&s-1)===0&&s!==0}function Dg(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Lg(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ug(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),m=o((n-t)/2);switch(i){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*m,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*m,a*c);break;case"ZYZ":s.set(l*m,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ke(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function qt(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Ng={DEG2RAD:fs,RAD2DEG:ur,generateUUID:un,clamp:we,euclideanModulo:Rd,mapLinear:_g,inverseLerp:yg,lerp:no,damp:Mg,pingpong:bg,smoothstep:wg,smootherstep:Sg,randInt:Eg,randFloat:Tg,randFloatSpread:Ag,seededRandom:Rg,degToRad:Cg,radToDeg:Pg,isPowerOfTwo:Ig,ceilPowerOfTwo:Dg,floorPowerOfTwo:Lg,setQuaternionFromProperEuler:Ug,normalize:qt,denormalize:Ke},q=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gt=class s{constructor(t,e,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],v=i[0],g=i[3],p=i[6],y=i[1],x=i[4],_=i[7],P=i[2],S=i[5],T=i[8];return r[0]=o*v+a*y+l*P,r[3]=o*g+a*x+l*S,r[6]=o*p+a*_+l*T,r[1]=c*v+h*y+u*P,r[4]=c*g+h*x+u*S,r[7]=c*p+h*_+u*T,r[2]=d*v+f*y+m*P,r[5]=d*g+f*x+m*S,r[8]=d*p+f*_+m*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,m=e*u+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=u*v,t[1]=(i*c-h*n)*v,t[2]=(a*n-i*o)*v,t[3]=d*v,t[4]=(h*e-i*l)*v,t[5]=(i*r-a*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(sh.makeScale(t,e)),this}rotate(t){return this.premultiply(sh.makeRotation(-t)),this}translate(t,e){return this.premultiply(sh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},sh=new Gt;function Um(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Fg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function rr(s,t){return new Fg[s](t)}function po(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Nm(){let s=po("canvas");return s.style.display="block",s}var mf={};function Yr(s){s in mf||(mf[s]=!0,console.warn(s))}function Og(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Bg(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function zg(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var jt={enabled:!0,workingColorSpace:xi,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ce&&(s.r=ui(s.r),s.g=ui(s.g),s.b=ui(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ce&&(s.r=lr(s.r),s.g=lr(s.g),s.b=lr(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ai?Vo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function ui(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function lr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var gf=[.64,.33,.3,.6,.15,.06],vf=[.2126,.7152,.0722],xf=[.3127,.329],_f=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yf=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);jt.define({[xi]:{primaries:gf,whitePoint:xf,transfer:Vo,toXYZ:_f,fromXYZ:yf,luminanceCoefficients:vf,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:gf,whitePoint:xf,transfer:ce,toXYZ:_f,fromXYZ:yf,luminanceCoefficients:vf,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}});var ks,Sl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ks===void 0&&(ks=po("canvas")),ks.width=t.width,ks.height=t.height;let n=ks.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ks}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=po("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ui(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ui(e[n]/255)*255):e[n]=ui(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},kg=0,ci=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=un(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(rh(i[o].image)):r.push(rh(i[o]))}else r=rh(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function rh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Sl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Hg=0,Ae=class s extends Mn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=_n,i=_n,r=ge,o=yn,a=Oe,l=dn,c=s.DEFAULT_ANISOTROPY,h=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=un(),this.name="",this.source=new ci(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new q(0,0),this.repeat=new q(1,1),this.center=new q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Li:t.x=t.x-Math.floor(t.x);break;case _n:t.x=t.x<0?0:1;break;case lo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Li:t.y=t.y-Math.floor(t.y);break;case _n:t.y=t.y<0?0:1;break;case lo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ae.DEFAULT_IMAGE=null;Ae.DEFAULT_MAPPING=Cc;Ae.DEFAULT_ANISOTROPY=1;var Jt=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,_=(f+1)/2,P=(p+1)/2,S=(h+d)/4,T=(u+v)/4,C=(m+g)/4;return x>_&&x>P?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=S/n,r=T/n):_>P?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=S/i,r=C/i):P<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(P),n=T/r,i=C/r),this.set(n,i,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(u-v)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},El=class extends Mn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Jt(0,0,t,e),this.scissorTest=!1,this.viewport=new Jt(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ge,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ae(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ci(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qe=class extends El{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},dr=class extends Ae{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Re,this.minFilter=Re,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Kh=class extends Qe{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new dr(null,t,e,n),this.texture.isRenderTargetTexture=!0}},xs=class extends Ae{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Re,this.minFilter=Re,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Qh=class extends Qe{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new xs(null,t,e,n),this.texture.isRenderTargetTexture=!0}},xe=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],m=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=v;return}if(u!==v||l!==d||c!==f||h!==m){let g=1-a,p=l*d+c*f+h*m+u*v,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let P=Math.sqrt(x),S=Math.atan2(P,p*y);g=Math.sin(g*S)/P,a=Math.sin(a*S)/P}let _=a*y;if(l=l*g+d*_,c=c*g+f*_,h=h*g+m*_,u=u*g+v*_,g===1-a){let P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-a*f,t[e+2]=c*m+h*f+a*d-l*u,t[e+3]=h*m-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),f=l(i/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(we(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return oh.copy(this).projectOnVector(t),this.sub(oh)}reflect(t){return this.sub(oh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oh=new A,Mf=new xe,ze=class{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Tn):Tn.fromBufferAttribute(r,o),Tn.applyMatrix4(t.matrixWorld),this.expandByPoint(Tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ko.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ko.copy(n.boundingBox)),Ko.applyMatrix4(t.matrixWorld),this.union(Ko)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Tn),Tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Nr),Qo.subVectors(this.max,Nr),Hs.subVectors(t.a,Nr),Vs.subVectors(t.b,Nr),Gs.subVectors(t.c,Nr),Ei.subVectors(Vs,Hs),Ti.subVectors(Gs,Vs),Xi.subVectors(Hs,Gs);let e=[0,-Ei.z,Ei.y,0,-Ti.z,Ti.y,0,-Xi.z,Xi.y,Ei.z,0,-Ei.x,Ti.z,0,-Ti.x,Xi.z,0,-Xi.x,-Ei.y,Ei.x,0,-Ti.y,Ti.x,0,-Xi.y,Xi.x,0];return!ah(e,Hs,Vs,Gs,Qo)||(e=[1,0,0,0,1,0,0,0,1],!ah(e,Hs,Vs,Gs,Qo))?!1:(jo.crossVectors(Ei,Ti),e=[jo.x,jo.y,jo.z],ah(e,Hs,Vs,Gs,Qo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ei),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ei=[new A,new A,new A,new A,new A,new A,new A,new A],Tn=new A,Ko=new ze,Hs=new A,Vs=new A,Gs=new A,Ei=new A,Ti=new A,Xi=new A,Nr=new A,Qo=new A,jo=new A,Yi=new A;function ah(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Yi.fromArray(s,r);let a=i.x*Math.abs(Yi.x)+i.y*Math.abs(Yi.y)+i.z*Math.abs(Yi.z),l=t.dot(Yi),c=e.dot(Yi),h=n.dot(Yi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Vg=new ze,Fr=new A,lh=new A,De=class{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Vg.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fr.subVectors(t,this.center);let e=Fr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Fr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(lh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fr.copy(t.center).add(lh)),this.expandByPoint(Fr.copy(t.center).sub(lh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ni=new A,ch=new A,ta=new A,Ai=new A,hh=new A,ea=new A,uh=new A,Ui=class{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ni)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ni.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ni.copy(this.origin).addScaledVector(this.direction,e),ni.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ch.copy(t).add(e).multiplyScalar(.5),ta.copy(e).sub(t).normalize(),Ai.copy(this.origin).sub(ch);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ta),a=Ai.dot(this.direction),l=-Ai.dot(ta),c=Ai.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ch).addScaledVector(ta,d),f}intersectSphere(t,e){ni.subVectors(t.center,this.origin);let n=ni.dot(this.direction),i=ni.dot(ni)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ni)!==null}intersectTriangle(t,e,n,i,r){hh.subVectors(e,t),ea.subVectors(n,t),uh.crossVectors(hh,ea);let o=this.direction.dot(uh),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ai.subVectors(this.origin,t);let l=a*this.direction.dot(ea.crossVectors(Ai,ea));if(l<0)return null;let c=a*this.direction.dot(hh.cross(Ai));if(c<0||l+c>o)return null;let h=-a*Ai.dot(uh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ut=class s{constructor(t,e,n,i,r,o,a,l,c,h,u,d,f,m,v,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,d,f,m,v,g)}set(t,e,n,i,r,o,a,l,c,h,u,d,f,m,v,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Ws.setFromMatrixColumn(t,0).length(),r=1/Ws.setFromMatrixColumn(t,1).length(),o=1/Ws.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,m=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-v*c,e[9]=-a*l,e[2]=v-d*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,m=c*h,v=c*u;e[0]=d+v*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=v+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,m=c*h,v=c*u;e[0]=d-v*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=v-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,m=a*h,v=a*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,m=a*l,v=a*c;e[0]=l*h,e[4]=v-d*u,e[8]=m*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-v*u}else if(t.order==="XZY"){let d=o*l,f=o*c,m=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=o*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gg,t,Wg)}lookAt(t,e,n){let i=this.elements;return cn.subVectors(t,e),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),Ri.crossVectors(n,cn),Ri.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),Ri.crossVectors(n,cn)),Ri.normalize(),na.crossVectors(cn,Ri),i[0]=Ri.x,i[4]=na.x,i[8]=cn.x,i[1]=Ri.y,i[5]=na.y,i[9]=cn.y,i[2]=Ri.z,i[6]=na.z,i[10]=cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],v=n[6],g=n[10],p=n[14],y=n[3],x=n[7],_=n[11],P=n[15],S=i[0],T=i[4],C=i[8],w=i[12],M=i[1],D=i[5],F=i[9],O=i[13],H=i[2],J=i[6],V=i[10],it=i[14],G=i[3],ct=i[7],xt=i[11],St=i[15];return r[0]=o*S+a*M+l*H+c*G,r[4]=o*T+a*D+l*J+c*ct,r[8]=o*C+a*F+l*V+c*xt,r[12]=o*w+a*O+l*it+c*St,r[1]=h*S+u*M+d*H+f*G,r[5]=h*T+u*D+d*J+f*ct,r[9]=h*C+u*F+d*V+f*xt,r[13]=h*w+u*O+d*it+f*St,r[2]=m*S+v*M+g*H+p*G,r[6]=m*T+v*D+g*J+p*ct,r[10]=m*C+v*F+g*V+p*xt,r[14]=m*w+v*O+g*it+p*St,r[3]=y*S+x*M+_*H+P*G,r[7]=y*T+x*D+_*J+P*ct,r[11]=y*C+x*F+_*V+P*xt,r[15]=y*w+x*O+_*it+P*St,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],v=t[7],g=t[11],p=t[15];return m*(+r*l*u-i*c*u-r*a*d+n*c*d+i*a*f-n*l*f)+v*(+e*l*f-e*c*d+r*o*d-i*o*f+i*c*h-r*l*h)+g*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-i*a*h-e*l*u+e*a*d+i*o*u-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],v=t[13],g=t[14],p=t[15],y=u*g*c-v*d*c+v*l*f-a*g*f-u*l*p+a*d*p,x=m*d*c-h*g*c-m*l*f+o*g*f+h*l*p-o*d*p,_=h*v*c-m*u*c+m*a*f-o*v*f-h*a*p+o*u*p,P=m*u*l-h*v*l-m*a*d+o*v*d+h*a*g-o*u*g,S=e*y+n*x+i*_+r*P;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return t[0]=y*T,t[1]=(v*d*r-u*g*r-v*i*f+n*g*f+u*i*p-n*d*p)*T,t[2]=(a*g*r-v*l*r+v*i*c-n*g*c-a*i*p+n*l*p)*T,t[3]=(u*l*r-a*d*r-u*i*c+n*d*c+a*i*f-n*l*f)*T,t[4]=x*T,t[5]=(h*g*r-m*d*r+m*i*f-e*g*f-h*i*p+e*d*p)*T,t[6]=(m*l*r-o*g*r-m*i*c+e*g*c+o*i*p-e*l*p)*T,t[7]=(o*d*r-h*l*r+h*i*c-e*d*c-o*i*f+e*l*f)*T,t[8]=_*T,t[9]=(m*u*r-h*v*r-m*n*f+e*v*f+h*n*p-e*u*p)*T,t[10]=(o*v*r-m*a*r+m*n*c-e*v*c-o*n*p+e*a*p)*T,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*T,t[12]=P*T,t[13]=(h*v*i-m*u*i+m*n*d-e*v*d-h*n*g+e*u*g)*T,t[14]=(m*a*i-o*v*i-m*n*l+e*v*l+o*n*g-e*a*g)*T,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*d+e*a*d)*T,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,m=r*u,v=o*h,g=o*u,p=a*u,y=l*c,x=l*h,_=l*u,P=n.x,S=n.y,T=n.z;return i[0]=(1-(v+p))*P,i[1]=(f+_)*P,i[2]=(m-x)*P,i[3]=0,i[4]=(f-_)*S,i[5]=(1-(d+p))*S,i[6]=(g+y)*S,i[7]=0,i[8]=(m+x)*T,i[9]=(g-y)*T,i[10]=(1-(d+v))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=Ws.set(i[0],i[1],i[2]).length(),o=Ws.set(i[4],i[5],i[6]).length(),a=Ws.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],An.copy(this);let c=1/r,h=1/o,u=1/a;return An.elements[0]*=c,An.elements[1]*=c,An.elements[2]*=c,An.elements[4]*=h,An.elements[5]*=h,An.elements[6]*=h,An.elements[8]*=u,An.elements[9]*=u,An.elements[10]*=u,e.setFromRotationMatrix(An),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Hn){let l=this.elements,c=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),f,m;if(a===Hn)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===fo)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Hn){let l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(o-r),d=(e+t)*c,f=(n+i)*h,m,v;if(a===Hn)m=(o+r)*u,v=-2*u;else if(a===fo)m=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ws=new A,An=new Ut,Gg=new A(0,0,0),Wg=new A(1,1,1),Ri=new A,na=new A,cn=new A,bf=new Ut,wf=new xe,Ye=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(we(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-we(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(we(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-we(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(we(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-we(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return bf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wf.setFromEuler(this),this.setFromQuaternion(wf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ye.DEFAULT_ORDER="XYZ";var fr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},qg=0,Sf=new A,qs=new xe,ii=new Ut,ia=new A,Or=new A,Xg=new A,Yg=new xe,Ef=new A(1,0,0),Tf=new A(0,1,0),Af=new A(0,0,1),Rf={type:"added"},Zg={type:"removed"},Xs={type:"childadded",child:null},dh={type:"childremoved",child:null},ie=class s extends Mn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=un(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new A,e=new Ye,n=new xe,i=new A(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ut},normalMatrix:{value:new Gt}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.multiply(qs),this}rotateOnWorldAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.premultiply(qs),this}rotateX(t){return this.rotateOnAxis(Ef,t)}rotateY(t){return this.rotateOnAxis(Tf,t)}rotateZ(t){return this.rotateOnAxis(Af,t)}translateOnAxis(t,e){return Sf.copy(t).applyQuaternion(this.quaternion),this.position.add(Sf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ef,t)}translateY(t){return this.translateOnAxis(Tf,t)}translateZ(t){return this.translateOnAxis(Af,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ia.copy(t):ia.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(Or,ia,this.up):ii.lookAt(ia,Or,this.up),this.quaternion.setFromRotationMatrix(ii),i&&(ii.extractRotation(i.matrixWorld),qs.setFromRotationMatrix(ii),this.quaternion.premultiply(qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rf),Xs.child=t,this.dispatchEvent(Xs),Xs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zg),dh.child=t,this.dispatchEvent(dh),dh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ii.multiply(t.parent.matrixWorld)),t.applyMatrix4(ii),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rf),Xs.child=t,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,t,Xg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,Yg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};ie.DEFAULT_UP=new A(0,1,0);ie.DEFAULT_MATRIX_AUTO_UPDATE=!0;ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=new A,si=new A,fh=new A,ri=new A,Ys=new A,Zs=new A,Cf=new A,ph=new A,mh=new A,gh=new A,vh=new Jt,xh=new Jt,_h=new Jt,kn=class s{constructor(t=new A,e=new A,n=new A){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Rn.subVectors(t,e),i.cross(Rn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Rn.subVectors(i,e),si.subVectors(n,e),fh.subVectors(t,e);let o=Rn.dot(Rn),a=Rn.dot(si),l=Rn.dot(fh),c=si.dot(si),h=si.dot(fh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ri.x),l.addScaledVector(o,ri.y),l.addScaledVector(a,ri.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return vh.setScalar(0),xh.setScalar(0),_h.setScalar(0),vh.fromBufferAttribute(t,e),xh.fromBufferAttribute(t,n),_h.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(vh,r.x),o.addScaledVector(xh,r.y),o.addScaledVector(_h,r.z),o}static isFrontFacing(t,e,n,i){return Rn.subVectors(n,e),si.subVectors(t,e),Rn.cross(si).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Rn.subVectors(this.c,this.b),si.subVectors(this.a,this.b),Rn.cross(si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Ys.subVectors(i,n),Zs.subVectors(r,n),ph.subVectors(t,n);let l=Ys.dot(ph),c=Zs.dot(ph);if(l<=0&&c<=0)return e.copy(n);mh.subVectors(t,i);let h=Ys.dot(mh),u=Zs.dot(mh);if(h>=0&&u<=h)return e.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Ys,o);gh.subVectors(t,r);let f=Ys.dot(gh),m=Zs.dot(gh);if(m>=0&&f<=m)return e.copy(r);let v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Zs,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Cf.subVectors(r,i),a=(u-h)/(u-h+(f-m)),e.copy(i).addScaledVector(Cf,a);let p=1/(g+v+d);return o=v*p,a=d*p,e.copy(n).addScaledVector(Ys,o).addScaledVector(Zs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},sa={h:0,s:0,l:0};function yh(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var ut=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,jt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=jt.workingColorSpace){if(t=Rd(t,1),e=we(e,0,1),n=we(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=yh(o,r,t+1/3),this.g=yh(o,r,t),this.b=yh(o,r,t-1/3)}return jt.toWorkingColorSpace(this,i),this}setStyle(t,e=sn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=sn){let n=Fm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ui(t.r),this.g=ui(t.g),this.b=ui(t.b),this}copyLinearToSRGB(t){return this.r=lr(t.r),this.g=lr(t.g),this.b=lr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return jt.fromWorkingColorSpace(We.copy(this),t),Math.round(we(We.r*255,0,255))*65536+Math.round(we(We.g*255,0,255))*256+Math.round(we(We.b*255,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.fromWorkingColorSpace(We.copy(this),e);let n=We.r,i=We.g,r=We.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=jt.workingColorSpace){return jt.fromWorkingColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=sn){jt.fromWorkingColorSpace(We.copy(this),t);let e=We.r,n=We.g,i=We.b;return t!==sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ci),this.setHSL(Ci.h+t,Ci.s+e,Ci.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ci),t.getHSL(sa);let n=no(Ci.h,sa.h,e),i=no(Ci.s,sa.s,e),r=no(Ci.l,sa.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},We=new ut;ut.NAMES=Fm;var $g=0,Ue=class extends Mn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$g++}),this.uuid=un(),this.name="",this.blending=us,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ga,this.blendDst=Wn,this.blendEquation=rn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ut(0,0,0),this.blendAlpha=0,this.depthFunc=ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$h,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rs,this.stencilZFail=rs,this.stencilZPass=rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==us&&(n.blending=this.blending),this.side!==fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ga&&(n.blendSrc=this.blendSrc),this.blendDst!==Wn&&(n.blendDst=this.blendDst),this.blendEquation!==rn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ms&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$h&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==rs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==rs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},qn=class extends Ue{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.combine=zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},li=Jg();function Jg(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function nn(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=we(s,-65504,65504),li.floatView[0]=s;let t=li.uint32View[0],e=t>>23&511;return li.baseTable[e]+((t&8388607)>>li.shiftTable[e])}function Zr(s){let t=s>>10;return li.uint32View[0]=li.mantissaTable[li.offsetTable[t]+(s&1023)]+li.exponentTable[t],li.floatView[0]}var Oc={toHalfFloat:nn,fromHalfFloat:Zr},Te=new A,ra=new q,ae=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=uo,this.updateRanges=[],this.gpuType=on,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ra.fromBufferAttribute(this,e),ra.applyMatrix3(t),this.setXY(e,ra.x,ra.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ke(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=qt(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ke(e,this.array)),e}setX(t,e){return this.normalized&&(e=qt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ke(e,this.array)),e}setY(t,e){return this.normalized&&(e=qt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ke(e,this.array)),e}setZ(t,e){return this.normalized&&(e=qt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ke(e,this.array)),e}setW(t,e){return this.normalized&&(e=qt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=qt(e,this.array),n=qt(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=qt(e,this.array),n=qt(n,this.array),i=qt(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=qt(e,this.array),n=qt(n,this.array),i=qt(i,this.array),r=qt(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==uo&&(t.usage=this.usage),t}},jh=class extends ae{constructor(t,e,n){super(new Int8Array(t),e,n)}},tu=class extends ae{constructor(t,e,n){super(new Uint8Array(t),e,n)}},eu=class extends ae{constructor(t,e,n){super(new Uint8ClampedArray(t),e,n)}},nu=class extends ae{constructor(t,e,n){super(new Int16Array(t),e,n)}},mo=class extends ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}},iu=class extends ae{constructor(t,e,n){super(new Int32Array(t),e,n)}},go=class extends ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}},su=class extends ae{constructor(t,e,n){super(new Uint16Array(t),e,n),this.isFloat16BufferAttribute=!0}getX(t){let e=Zr(this.array[t*this.itemSize]);return this.normalized&&(e=Ke(e,this.array)),e}setX(t,e){return this.normalized&&(e=qt(e,this.array)),this.array[t*this.itemSize]=nn(e),this}getY(t){let e=Zr(this.array[t*this.itemSize+1]);return this.normalized&&(e=Ke(e,this.array)),e}setY(t,e){return this.normalized&&(e=qt(e,this.array)),this.array[t*this.itemSize+1]=nn(e),this}getZ(t){let e=Zr(this.array[t*this.itemSize+2]);return this.normalized&&(e=Ke(e,this.array)),e}setZ(t,e){return this.normalized&&(e=qt(e,this.array)),this.array[t*this.itemSize+2]=nn(e),this}getW(t){let e=Zr(this.array[t*this.itemSize+3]);return this.normalized&&(e=Ke(e,this.array)),e}setW(t,e){return this.normalized&&(e=qt(e,this.array)),this.array[t*this.itemSize+3]=nn(e),this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=qt(e,this.array),n=qt(n,this.array)),this.array[t+0]=nn(e),this.array[t+1]=nn(n),this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=qt(e,this.array),n=qt(n,this.array),i=qt(i,this.array)),this.array[t+0]=nn(e),this.array[t+1]=nn(n),this.array[t+2]=nn(i),this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=qt(e,this.array),n=qt(n,this.array),i=qt(i,this.array),r=qt(r,this.array)),this.array[t+0]=nn(e),this.array[t+1]=nn(n),this.array[t+2]=nn(i),this.array[t+3]=nn(r),this}},pt=class extends ae{constructor(t,e,n){super(new Float32Array(t),e,n)}},Kg=0,xn=new Ut,Mh=new ie,$s=new A,hn=new ze,Br=new ze,Ie=new A,kt=class s extends Mn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=un(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Um(t)?go:mo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Gt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,n){return xn.makeTranslation(t,e,n),this.applyMatrix4(xn),this}scale(t,e,n){return xn.makeScale(t,e,n),this.applyMatrix4(xn),this}lookAt(t){return Mh.lookAt(t),Mh.updateMatrix(),this.applyMatrix4(Mh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pt(n,3))}else{for(let n=0,i=e.count;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ze);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new De);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){let n=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Br.setFromBufferAttribute(a),this.morphTargetsRelative?(Ie.addVectors(hn.min,Br.min),hn.expandByPoint(Ie),Ie.addVectors(hn.max,Br.max),hn.expandByPoint(Ie)):(hn.expandByPoint(Br.min),hn.expandByPoint(Br.max))}hn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Ie.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ie));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ie.fromBufferAttribute(a,c),l&&($s.fromBufferAttribute(t,c),Ie.add($s)),i=Math.max(i,n.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ae(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new A,l[C]=new A;let c=new A,h=new A,u=new A,d=new q,f=new q,m=new q,v=new A,g=new A;function p(C,w,M){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,w),m.fromBufferAttribute(r,M),h.sub(c),u.sub(c),f.sub(d),m.sub(d);let D=1/(f.x*m.y-m.x*f.y);isFinite(D)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(D),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(D),a[C].add(v),a[w].add(v),a[M].add(v),l[C].add(g),l[w].add(g),l[M].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,w=y.length;C<w;++C){let M=y[C],D=M.start,F=M.count;for(let O=D,H=D+F;O<H;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let x=new A,_=new A,P=new A,S=new A;function T(C){P.fromBufferAttribute(i,C),S.copy(P);let w=a[C];x.copy(w),x.sub(P.multiplyScalar(P.dot(w))).normalize(),_.crossVectors(S,w);let D=_.dot(l[C])<0?-1:1;o.setXYZW(C,x.x,x.y,x.z,D)}for(let C=0,w=y.length;C<w;++C){let M=y[C],D=M.start,F=M.count;for(let O=D,H=D+F;O<H;O+=3)T(t.getX(O+0)),T(t.getX(O+1)),T(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new A,r=new A,o=new A,a=new A,l=new A,c=new A,h=new A,u=new A;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new ae(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pf=new Ut,Zi=new Ui,oa=new De,If=new A,aa=new A,la=new A,ca=new A,bh=new A,ha=new A,Df=new A,ua=new A,$t=class extends ie{constructor(t=new kt,e=new qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){ha.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(bh.fromBufferAttribute(u,t),o?ha.addScaledVector(bh,h):ha.addScaledVector(bh.sub(e),h))}e.add(ha)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(r),Zi.copy(t.ray).recast(t.near),!(oa.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(oa,If)===null||Zi.origin.distanceToSquared(If)>(t.far-t.near)**2))&&(Pf.copy(r).invert(),Zi.copy(t.ray).applyMatrix4(Pf),!(n.boundingBox!==null&&Zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Zi)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=d.length;m<v;m++){let g=d[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),x=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let _=y,P=x;_<P;_+=3){let S=a.getX(_),T=a.getX(_+1),C=a.getX(_+2);i=da(this,p,t,n,c,h,u,S,T,C),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){let y=a.getX(g),x=a.getX(g+1),_=a.getX(g+2);i=da(this,o,t,n,c,h,u,y,x,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=d.length;m<v;m++){let g=d[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),x=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let _=y,P=x;_<P;_+=3){let S=_,T=_+1,C=_+2;i=da(this,p,t,n,c,h,u,S,T,C),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){let y=g,x=g+1,_=g+2;i=da(this,o,t,n,c,h,u,y,x,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function Qg(s,t,e,n,i,r,o,a){let l;if(t.side===Be?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===fi,a),l===null)return null;ua.copy(a),ua.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(ua);return c<e.near||c>e.far?null:{distance:c,point:ua.clone(),object:s}}function da(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,aa),s.getVertexPosition(l,la),s.getVertexPosition(c,ca);let h=Qg(s,t,e,n,aa,la,ca,Df);if(h){let u=new A;kn.getBarycoord(Df,aa,la,ca,u),i&&(h.uv=kn.getInterpolatedAttribute(i,a,l,c,u,new q)),r&&(h.uv1=kn.getInterpolatedAttribute(r,a,l,c,u,new q)),o&&(h.normal=kn.getInterpolatedAttribute(o,a,l,c,u,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new A,materialIndex:0};kn.getNormal(aa,la,ca,d.normal),h.face=d,h.barycoord=u}return h}var _s=class s extends kt{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,i,o,2),m("x","z","y",1,-1,t,n,-e,i,o,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(u,2));function m(v,g,p,y,x,_,P,S,T,C,w){let M=_/T,D=P/C,F=_/2,O=P/2,H=S/2,J=T+1,V=C+1,it=0,G=0,ct=new A;for(let xt=0;xt<V;xt++){let St=xt*D-O;for(let Wt=0;Wt<J;Wt++){let se=Wt*M-F;ct[v]=se*y,ct[g]=St*x,ct[p]=H,c.push(ct.x,ct.y,ct.z),ct[v]=0,ct[g]=0,ct[p]=S>0?1:-1,h.push(ct.x,ct.y,ct.z),u.push(Wt/T),u.push(1-xt/C),it+=1}}for(let xt=0;xt<C;xt++)for(let St=0;St<T;St++){let Wt=d+St+J*xt,se=d+St+J*(xt+1),Z=d+(St+1)+J*(xt+1),rt=d+(St+1)+J*xt;l.push(Wt,se,rt),l.push(se,Z,rt),G+=6}a.addGroup(f,G,w),f+=G,d+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function pr(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Je(s){let t={};for(let e=0;e<s.length;e++){let n=pr(s[e]);for(let i in n)t[i]=n[i]}return t}function jg(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Om(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}var Bm={clone:pr,merge:Je},tv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ev=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fe=class extends Ue{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tv,this.fragmentShader=ev,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=pr(t.uniforms),this.uniformsGroups=jg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},mr=class extends ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=Hn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Pi=new A,Lf=new q,Uf=new q,Ee=class extends mr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ur*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(fs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ur*2*Math.atan(Math.tan(fs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z)}getViewSize(t,e){return this.getViewBounds(t,Lf,Uf),e.subVectors(Uf,Lf)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(fs*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Js=-90,Ks=1,Tl=class extends ie{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ee(Js,Ks,t,e);i.layers=this.layers,this.add(i);let r=new Ee(Js,Ks,t,e);r.layers=this.layers,this.add(r);let o=new Ee(Js,Ks,t,e);o.layers=this.layers,this.add(o);let a=new Ee(Js,Ks,t,e);a.layers=this.layers,this.add(a);let l=new Ee(Js,Ks,t,e);l.layers=this.layers,this.add(l);let c=new Ee(Js,Ks,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===fo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ys=class extends Ae{constructor(t,e,n,i,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:pi,super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Al=class extends Qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ys(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ge}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new _s(5,5,5),r=new fe({name:"CubemapFromEquirect",uniforms:pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Be,blending:Pn});r.uniforms.tEquirect.value=e;let o=new $t(i,r),a=e.minFilter;return e.minFilter===yn&&(e.minFilter=ge),new Tl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},wh=new A,nv=new A,iv=new Gt,zn=class{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=wh.subVectors(n,e).cross(nv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(wh),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||iv.getNormalMatrix(t),i=this.coplanarPoint(wh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},$i=new De,fa=new A,Ms=class{constructor(t=new zn,e=new zn,n=new zn,i=new zn,r=new zn,o=new zn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Hn){let n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],m=i[9],v=i[10],g=i[11],p=i[12],y=i[13],x=i[14],_=i[15];if(n[0].setComponents(l-r,d-c,g-f,_-p).normalize(),n[1].setComponents(l+r,d+c,g+f,_+p).normalize(),n[2].setComponents(l+o,d+h,g+m,_+y).normalize(),n[3].setComponents(l-o,d-h,g-m,_-y).normalize(),n[4].setComponents(l-a,d-u,g-v,_-x).normalize(),e===Hn)n[5].setComponents(l+a,d+u,g+v,_+x).normalize();else if(e===fo)n[5].setComponents(a,u,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(t){return $i.center.set(0,0,0),$i.radius=.7071067811865476,$i.applyMatrix4(t.matrixWorld),this.intersectsSphere($i)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(fa.x=i.normal.x>0?t.max.x:t.min.x,fa.y=i.normal.y>0?t.max.y:t.min.y,fa.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(fa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function zm(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function sv(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],v=u[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let v=u[f];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Ln=class s extends kt{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,f=[],m=[],v=[],g=[];for(let p=0;p<h;p++){let y=p*d-o;for(let x=0;x<c;x++){let _=x*u-r;m.push(_,-y,0),v.push(0,0,1),g.push(x/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let x=y+c*p,_=y+c*(p+1),P=y+1+c*(p+1),S=y+1+c*p;f.push(x,_,S),f.push(_,P,S)}this.setIndex(f),this.setAttribute("position",new pt(m,3)),this.setAttribute("normal",new pt(v,3)),this.setAttribute("uv",new pt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},rv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ov=`#ifdef USE_ALPHAHASH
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
#endif`,av=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,uv=`#ifdef USE_AOMAP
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
#endif`,dv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fv=`#ifdef USE_BATCHING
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
#endif`,pv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xv=`#ifdef USE_IRIDESCENCE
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
#endif`,_v=`#ifdef USE_BUMPMAP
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
#endif`,yv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ev=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Av=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Rv=`#define PI 3.141592653589793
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
} // validated`,Cv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Pv=`vec3 transformedNormal = objectNormal;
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
#endif`,Iv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Uv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ov=`#ifdef USE_ENVMAP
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
#endif`,Bv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zv=`#ifdef USE_ENVMAP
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
#endif`,kv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hv=`#ifdef USE_ENVMAP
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
#endif`,Vv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xv=`#ifdef USE_GRADIENTMAP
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
}`,Yv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$v=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jv=`uniform bool receiveShadow;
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
#endif`,Kv=`#ifdef USE_ENVMAP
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
#endif`,Qv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nx=`PhysicalMaterial material;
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
#endif`,ix=`struct PhysicalMaterial {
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
}`,sx=`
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
#endif`,rx=`#if defined( RE_IndirectDiffuse )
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
#endif`,ox=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ax=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ux=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,px=`#if defined( USE_POINTS_UV )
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
#endif`,mx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_x=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yx=`#ifdef USE_MORPHTARGETS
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
#endif`,Mx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ax=`#ifdef USE_NORMALMAP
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
#endif`,Rx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Px=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ix=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ux=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ox=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gx=`float getShadowMask() {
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
}`,Wx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qx=`#ifdef USE_SKINNING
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
#endif`,Xx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yx=`#ifdef USE_SKINNING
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
#endif`,Zx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$x=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qx=`#ifdef USE_TRANSMISSION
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
#endif`,jx=`#ifdef USE_TRANSMISSION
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
#endif`,t_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,s_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,r_=`uniform sampler2D t2D;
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
}`,o_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,l_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h_=`#include <common>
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
}`,u_=`#if DEPTH_PACKING == 3200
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
}`,d_=`#define DISTANCE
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
}`,f_=`#define DISTANCE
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
}`,p_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,m_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g_=`uniform float scale;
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
}`,v_=`uniform vec3 diffuse;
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
}`,x_=`#include <common>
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
}`,__=`uniform vec3 diffuse;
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
}`,y_=`#define LAMBERT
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
}`,M_=`#define LAMBERT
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
}`,b_=`#define MATCAP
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
}`,w_=`#define MATCAP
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
}`,S_=`#define NORMAL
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
}`,E_=`#define NORMAL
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
}`,T_=`#define PHONG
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
}`,A_=`#define PHONG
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
}`,R_=`#define STANDARD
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
}`,C_=`#define STANDARD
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
}`,P_=`#define TOON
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
}`,I_=`#define TOON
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
}`,D_=`uniform float size;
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
}`,L_=`uniform vec3 diffuse;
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
}`,U_=`#include <common>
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
}`,N_=`uniform vec3 color;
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
}`,F_=`uniform float rotation;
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
}`,O_=`uniform vec3 diffuse;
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
}`,Bt={alphahash_fragment:rv,alphahash_pars_fragment:ov,alphamap_fragment:av,alphamap_pars_fragment:lv,alphatest_fragment:cv,alphatest_pars_fragment:hv,aomap_fragment:uv,aomap_pars_fragment:dv,batching_pars_vertex:fv,batching_vertex:pv,begin_vertex:mv,beginnormal_vertex:gv,bsdfs:vv,iridescence_fragment:xv,bumpmap_pars_fragment:_v,clipping_planes_fragment:yv,clipping_planes_pars_fragment:Mv,clipping_planes_pars_vertex:bv,clipping_planes_vertex:wv,color_fragment:Sv,color_pars_fragment:Ev,color_pars_vertex:Tv,color_vertex:Av,common:Rv,cube_uv_reflection_fragment:Cv,defaultnormal_vertex:Pv,displacementmap_pars_vertex:Iv,displacementmap_vertex:Dv,emissivemap_fragment:Lv,emissivemap_pars_fragment:Uv,colorspace_fragment:Nv,colorspace_pars_fragment:Fv,envmap_fragment:Ov,envmap_common_pars_fragment:Bv,envmap_pars_fragment:zv,envmap_pars_vertex:kv,envmap_physical_pars_fragment:Kv,envmap_vertex:Hv,fog_vertex:Vv,fog_pars_vertex:Gv,fog_fragment:Wv,fog_pars_fragment:qv,gradientmap_pars_fragment:Xv,lightmap_pars_fragment:Yv,lights_lambert_fragment:Zv,lights_lambert_pars_fragment:$v,lights_pars_begin:Jv,lights_toon_fragment:Qv,lights_toon_pars_fragment:jv,lights_phong_fragment:tx,lights_phong_pars_fragment:ex,lights_physical_fragment:nx,lights_physical_pars_fragment:ix,lights_fragment_begin:sx,lights_fragment_maps:rx,lights_fragment_end:ox,logdepthbuf_fragment:ax,logdepthbuf_pars_fragment:lx,logdepthbuf_pars_vertex:cx,logdepthbuf_vertex:hx,map_fragment:ux,map_pars_fragment:dx,map_particle_fragment:fx,map_particle_pars_fragment:px,metalnessmap_fragment:mx,metalnessmap_pars_fragment:gx,morphinstance_vertex:vx,morphcolor_vertex:xx,morphnormal_vertex:_x,morphtarget_pars_vertex:yx,morphtarget_vertex:Mx,normal_fragment_begin:bx,normal_fragment_maps:wx,normal_pars_fragment:Sx,normal_pars_vertex:Ex,normal_vertex:Tx,normalmap_pars_fragment:Ax,clearcoat_normal_fragment_begin:Rx,clearcoat_normal_fragment_maps:Cx,clearcoat_pars_fragment:Px,iridescence_pars_fragment:Ix,opaque_fragment:Dx,packing:Lx,premultiplied_alpha_fragment:Ux,project_vertex:Nx,dithering_fragment:Fx,dithering_pars_fragment:Ox,roughnessmap_fragment:Bx,roughnessmap_pars_fragment:zx,shadowmap_pars_fragment:kx,shadowmap_pars_vertex:Hx,shadowmap_vertex:Vx,shadowmask_pars_fragment:Gx,skinbase_vertex:Wx,skinning_pars_vertex:qx,skinning_vertex:Xx,skinnormal_vertex:Yx,specularmap_fragment:Zx,specularmap_pars_fragment:$x,tonemapping_fragment:Jx,tonemapping_pars_fragment:Kx,transmission_fragment:Qx,transmission_pars_fragment:jx,uv_pars_fragment:t_,uv_pars_vertex:e_,uv_vertex:n_,worldpos_vertex:i_,background_vert:s_,background_frag:r_,backgroundCube_vert:o_,backgroundCube_frag:a_,cube_vert:l_,cube_frag:c_,depth_vert:h_,depth_frag:u_,distanceRGBA_vert:d_,distanceRGBA_frag:f_,equirect_vert:p_,equirect_frag:m_,linedashed_vert:g_,linedashed_frag:v_,meshbasic_vert:x_,meshbasic_frag:__,meshlambert_vert:y_,meshlambert_frag:M_,meshmatcap_vert:b_,meshmatcap_frag:w_,meshnormal_vert:S_,meshnormal_frag:E_,meshphong_vert:T_,meshphong_frag:A_,meshphysical_vert:R_,meshphysical_frag:C_,meshtoon_vert:P_,meshtoon_frag:I_,points_vert:D_,points_frag:L_,shadow_vert:U_,shadow_frag:N_,sprite_vert:F_,sprite_frag:O_},ht={common:{diffuse:{value:new ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new ut(16777215)},opacity:{value:1},center:{value:new q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},Cn={basic:{uniforms:Je([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:Je([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new ut(0)}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:Je([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new ut(0)},specular:{value:new ut(1118481)},shininess:{value:30}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:Je([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:Je([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new ut(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:Je([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:Je([ht.points,ht.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:Je([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:Je([ht.common,ht.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:Je([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:Je([ht.sprite,ht.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distanceRGBA:{uniforms:Je([ht.common,ht.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distanceRGBA_vert,fragmentShader:Bt.distanceRGBA_frag},shadow:{uniforms:Je([ht.lights,ht.fog,{color:{value:new ut(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};Cn.physical={uniforms:Je([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new ut(0)},specularColor:{value:new ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};var pa={r:0,b:0,g:0},Ji=new Ye,B_=new Ut;function z_(s,t,e,n,i,r,o){let a=new ut(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function m(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function v(y){let x=!1,_=m(y);_===null?p(a,l):_&&_.isColor&&(p(_,1),x=!0);let P=s.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(y,x){let _=m(x);_&&(_.isCubeTexture||_.mapping===wr)?(h===void 0&&(h=new $t(new _s(1,1,1),new fe({name:"BackgroundCubeMaterial",uniforms:pr(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:Be,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ji.copy(x.backgroundRotation),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(B_.makeRotationFromEuler(Ji)),h.material.toneMapped=jt.getTransfer(_.colorSpace)!==ce,(u!==_||d!==_.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new $t(new Ln(2,2),new fe({name:"BackgroundMaterial",uniforms:pr(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=jt.getTransfer(_.colorSpace)!==ce,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,x){y.getRGB(pa,Om(s)),n.buffers.color.setClear(pa.r,pa.g,pa.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:v,addToRenderList:g}}function k_(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(M,D,F,O,H){let J=!1,V=u(O,F,D);r!==V&&(r=V,c(r.object)),J=f(M,O,F,H),J&&m(M,O,F,H),H!==null&&t.update(H,s.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,_(M,D,F,O),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,D,F){let O=F.wireframe===!0,H=n[M.id];H===void 0&&(H={},n[M.id]=H);let J=H[D.id];J===void 0&&(J={},H[D.id]=J);let V=J[O];return V===void 0&&(V=d(l()),J[O]=V),V}function d(M){let D=[],F=[],O=[];for(let H=0;H<e;H++)D[H]=0,F[H]=0,O[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:F,attributeDivisors:O,object:M,attributes:{},index:null}}function f(M,D,F,O){let H=r.attributes,J=D.attributes,V=0,it=F.getAttributes();for(let G in it)if(it[G].location>=0){let xt=H[G],St=J[G];if(St===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(St=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(St=M.instanceColor)),xt===void 0||xt.attribute!==St||St&&xt.data!==St.data)return!0;V++}return r.attributesNum!==V||r.index!==O}function m(M,D,F,O){let H={},J=D.attributes,V=0,it=F.getAttributes();for(let G in it)if(it[G].location>=0){let xt=J[G];xt===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(xt=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(xt=M.instanceColor));let St={};St.attribute=xt,xt&&xt.data&&(St.data=xt.data),H[G]=St,V++}r.attributes=H,r.attributesNum=V,r.index=O}function v(){let M=r.newAttributes;for(let D=0,F=M.length;D<F;D++)M[D]=0}function g(M){p(M,0)}function p(M,D){let F=r.newAttributes,O=r.enabledAttributes,H=r.attributeDivisors;F[M]=1,O[M]===0&&(s.enableVertexAttribArray(M),O[M]=1),H[M]!==D&&(s.vertexAttribDivisor(M,D),H[M]=D)}function y(){let M=r.newAttributes,D=r.enabledAttributes;for(let F=0,O=D.length;F<O;F++)D[F]!==M[F]&&(s.disableVertexAttribArray(F),D[F]=0)}function x(M,D,F,O,H,J,V){V===!0?s.vertexAttribIPointer(M,D,F,H,J):s.vertexAttribPointer(M,D,F,O,H,J)}function _(M,D,F,O){v();let H=O.attributes,J=F.getAttributes(),V=D.defaultAttributeValues;for(let it in J){let G=J[it];if(G.location>=0){let ct=H[it];if(ct===void 0&&(it==="instanceMatrix"&&M.instanceMatrix&&(ct=M.instanceMatrix),it==="instanceColor"&&M.instanceColor&&(ct=M.instanceColor)),ct!==void 0){let xt=ct.normalized,St=ct.itemSize,Wt=t.get(ct);if(Wt===void 0)continue;let se=Wt.buffer,Z=Wt.type,rt=Wt.bytesPerElement,Et=Z===s.INT||Z===s.UNSIGNED_INT||ct.gpuType===Pc;if(ct.isInterleavedBufferAttribute){let at=ct.data,Lt=at.stride,Ht=ct.offset;if(at.isInstancedInterleavedBuffer){for(let Ot=0;Ot<G.locationSize;Ot++)p(G.location+Ot,at.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Ot=0;Ot<G.locationSize;Ot++)g(G.location+Ot);s.bindBuffer(s.ARRAY_BUFFER,se);for(let Ot=0;Ot<G.locationSize;Ot++)x(G.location+Ot,St/G.locationSize,Z,xt,Lt*rt,(Ht+St/G.locationSize*Ot)*rt,Et)}else{if(ct.isInstancedBufferAttribute){for(let at=0;at<G.locationSize;at++)p(G.location+at,ct.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let at=0;at<G.locationSize;at++)g(G.location+at);s.bindBuffer(s.ARRAY_BUFFER,se);for(let at=0;at<G.locationSize;at++)x(G.location+at,St/G.locationSize,Z,xt,St*rt,St/G.locationSize*at*rt,Et)}}else if(V!==void 0){let xt=V[it];if(xt!==void 0)switch(xt.length){case 2:s.vertexAttrib2fv(G.location,xt);break;case 3:s.vertexAttrib3fv(G.location,xt);break;case 4:s.vertexAttrib4fv(G.location,xt);break;default:s.vertexAttrib1fv(G.location,xt)}}}}y()}function P(){C();for(let M in n){let D=n[M];for(let F in D){let O=D[F];for(let H in O)h(O[H].object),delete O[H];delete D[F]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;let D=n[M.id];for(let F in D){let O=D[F];for(let H in O)h(O[H].object),delete O[H];delete D[F]}delete n[M.id]}function T(M){for(let D in n){let F=n[D];if(F[M.id]===void 0)continue;let O=F[M.id];for(let H in O)h(O[H].object),delete O[H];delete F[M.id]}}function C(){w(),o=!0,r!==i&&(r=i,c(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:w,dispose:P,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function H_(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let m=0;for(let v=0;v<u;v++)m+=h[v]*d[v];e.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function V_(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==Oe&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let C=T===Fn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==dn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==on&&!C)}function l(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),P=m>0,S=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:P,maxSamples:S}}function G_(s){let t=this,e=null,n=0,i=!1,r=!1,o=new zn,a=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):c();else{let y=r?0:n,x=y*4,_=p.clippingState||null;l.value=_,_=h(m,d,x,f);for(let P=0;P!==x;++P)_[P]=e[P];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let p=f+v*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,_=f;x!==v;++x,_+=4)o.copy(u[x]).applyMatrix4(y,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function W_(s){let t=new WeakMap;function e(o,a){return a===oo?o.mapping=pi:a===ao&&(o.mapping=Di),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===oo||a===ao)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Al(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ni=class extends mr{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},or=4,Nf=[.125,.215,.35,.446,.526,.582],as=20,Sh=new Ni,Ff=new ut,Eh=null,Th=0,Ah=0,Rh=!1,os=(1+Math.sqrt(5))/2,Qs=1/os,Of=[new A(-os,Qs,0),new A(os,Qs,0),new A(-Qs,0,os),new A(Qs,0,os),new A(0,os,-Qs),new A(0,os,Qs),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],vo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Eh=this._renderer.getRenderTarget(),Th=this._renderer.getActiveCubeFace(),Ah=this._renderer.getActiveMipmapLevel(),Rh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Eh,Th,Ah),this._renderer.xr.enabled=Rh,t.scissorTest=!1,ma(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===pi||t.mapping===Di?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Eh=this._renderer.getRenderTarget(),Th=this._renderer.getActiveCubeFace(),Ah=this._renderer.getActiveMipmapLevel(),Rh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ge,minFilter:ge,generateMipmaps:!1,type:Fn,format:Oe,colorSpace:xi,depthBuffer:!1},i=Bf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=q_(r)),this._blurMaterial=X_(r,t,e)}return i}_compileMaterial(t){let e=new $t(this._lodPlanes[0],t);this._renderer.compile(e,Sh)}_sceneToCubeUV(t,e,n,i){let a=new Ee(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Ff),h.toneMapping=In,h.autoClear=!1;let f=new qn({name:"PMREM.Background",side:Be,depthWrite:!1,depthTest:!1}),m=new $t(new _s,f),v=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,v=!0):(f.color.copy(Ff),v=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):y===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let x=this._cubeSize;ma(i,y*x,p>2?x:0,x,x),h.setRenderTarget(i),v&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===pi||t.mapping===Di;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=kf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zf());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new $t(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;ma(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Sh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Of[(i-r-1)%Of.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new $t(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*as-1),v=r/m,g=isFinite(r)?1+Math.floor(h*v):as;g>as&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${as}`);let p=[],y=0;for(let T=0;T<as;++T){let C=T/v,w=Math.exp(-C*C/2);p.push(w),T===0?y+=w:T<g&&(y+=2*w)}for(let T=0;T<p.length;T++)p[T]=p[T]/y;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:x}=this;d.dTheta.value=m,d.mipInt.value=x-n;let _=this._sizeLods[i],P=3*_*(i>x-or?i-x+or:0),S=4*(this._cubeSize-_);ma(e,P,S,3*_,2*_),l.setRenderTarget(e),l.render(u,Sh)}};function q_(s){let t=[],e=[],n=[],i=s,r=s-or+1+Nf.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>s-or?l=Nf[o-s+or-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,v=3,g=2,p=1,y=new Float32Array(v*m*f),x=new Float32Array(g*m*f),_=new Float32Array(p*m*f);for(let S=0;S<f;S++){let T=S%3*2/3-1,C=S>2?0:-1,w=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];y.set(w,v*m*S),x.set(d,g*m*S);let M=[S,S,S,S,S,S];_.set(M,p*m*S)}let P=new kt;P.setAttribute("position",new ae(y,v)),P.setAttribute("uv",new ae(x,g)),P.setAttribute("faceIndex",new ae(_,p)),t.push(P),i>or&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Bf(s,t,e){let n=new Qe(s,t,e);return n.texture.mapping=wr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ma(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function X_(s,t,e){let n=new Float32Array(as),i=new A(0,1,0);return new fe({name:"SphericalGaussianBlur",defines:{n:as,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Cd(),fragmentShader:`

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
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function zf(){return new fe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cd(),fragmentShader:`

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
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function kf(){return new fe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function Cd(){return`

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
	`}function Y_(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===oo||l===ao,h=l===pi||l===Di;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new vo(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new vo(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Z_(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Yr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function $_(s,t,e,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);for(let m in d.morphAttributes){let v=d.morphAttributes[m];for(let g=0,p=v.length;g<p;g++)t.remove(v[g])}d.removeEventListener("dispose",o),delete i[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let m in d)t.update(d[m],s.ARRAY_BUFFER);let f=u.morphAttributes;for(let m in f){let v=f[m];for(let g=0,p=v.length;g<p;g++)t.update(v[g],s.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,m=u.attributes.position,v=0;if(f!==null){let y=f.array;v=f.version;for(let x=0,_=y.length;x<_;x+=3){let P=y[x+0],S=y[x+1],T=y[x+2];d.push(P,S,S,T,T,P)}}else if(m!==void 0){let y=m.array;v=m.version;for(let x=0,_=y.length/3-1;x<_;x+=3){let P=x+0,S=x+1,T=x+2;d.push(P,S,S,T,T,P)}}else return;let g=new(Um(d)?go:mo)(d,1);g.version=v;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function J_(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,m){m!==0&&(s.drawElementsInstanced(n,f,r,d*o,m),e.update(f,n,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function u(d,f,m,v){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,m);let p=0;for(let y=0;y<m;y++)p+=f[y]*v[y];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function K_(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Q_(s,t,e){let n=new WeakMap,i=new Jt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let w=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],x=0;f===!0&&(x=1),m===!0&&(x=2),v===!0&&(x=3);let _=a.attributes.position.count*x,P=1;_>t.maxTextureSize&&(P=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let S=new Float32Array(_*P*4*u),T=new dr(S,_,P,u);T.type=on,T.needsUpdate=!0;let C=x*4;for(let M=0;M<u;M++){let D=g[M],F=p[M],O=y[M],H=_*P*4*M;for(let J=0;J<D.count;J++){let V=J*C;f===!0&&(i.fromBufferAttribute(D,J),S[H+V+0]=i.x,S[H+V+1]=i.y,S[H+V+2]=i.z,S[H+V+3]=0),m===!0&&(i.fromBufferAttribute(F,J),S[H+V+4]=i.x,S[H+V+5]=i.y,S[H+V+6]=i.z,S[H+V+7]=0),v===!0&&(i.fromBufferAttribute(O,J),S[H+V+8]=i.x,S[H+V+9]=i.y,S[H+V+10]=i.z,S[H+V+11]=O.itemSize===4?i.w:1)}}d={count:u,texture:T,size:new q(_,P)},n.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function j_(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var bs=class extends Ae{constructor(t,e,n,i,r,o,a,l,c,h=ds){if(h!==ds&&h!==vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ds&&(n=Dn),n===void 0&&h===vs&&(n=gs),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Re,this.minFilter=l!==void 0?l:Re,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},km=new Ae,Hf=new bs(1,1),Hm=new dr,Vm=new xs,Gm=new ys,Vf=[],Gf=[],Wf=new Float32Array(16),qf=new Float32Array(9),Xf=new Float32Array(4);function Sr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Vf[i];if(r===void 0&&(r=new Float32Array(i),Vf[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ce(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Pe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Bc(s,t){let e=Gf[t];e===void 0&&(e=new Int32Array(t),Gf[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function ty(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function ey(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;s.uniform2fv(this.addr,t),Pe(e,t)}}function ny(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;s.uniform3fv(this.addr,t),Pe(e,t)}}function iy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;s.uniform4fv(this.addr,t),Pe(e,t)}}function sy(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;Xf.set(n),s.uniformMatrix2fv(this.addr,!1,Xf),Pe(e,n)}}function ry(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;qf.set(n),s.uniformMatrix3fv(this.addr,!1,qf),Pe(e,n)}}function oy(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;Wf.set(n),s.uniformMatrix4fv(this.addr,!1,Wf),Pe(e,n)}}function ay(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function ly(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;s.uniform2iv(this.addr,t),Pe(e,t)}}function cy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;s.uniform3iv(this.addr,t),Pe(e,t)}}function hy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;s.uniform4iv(this.addr,t),Pe(e,t)}}function uy(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function dy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;s.uniform2uiv(this.addr,t),Pe(e,t)}}function fy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;s.uniform3uiv(this.addr,t),Pe(e,t)}}function py(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;s.uniform4uiv(this.addr,t),Pe(e,t)}}function my(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Hf.compareFunction=Ad,r=Hf):r=km,e.setTexture2D(t||r,i)}function gy(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Vm,i)}function vy(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Gm,i)}function xy(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Hm,i)}function _y(s){switch(s){case 5126:return ty;case 35664:return ey;case 35665:return ny;case 35666:return iy;case 35674:return sy;case 35675:return ry;case 35676:return oy;case 5124:case 35670:return ay;case 35667:case 35671:return ly;case 35668:case 35672:return cy;case 35669:case 35673:return hy;case 5125:return uy;case 36294:return dy;case 36295:return fy;case 36296:return py;case 35678:case 36198:case 36298:case 36306:case 35682:return my;case 35679:case 36299:case 36307:return gy;case 35680:case 36300:case 36308:case 36293:return vy;case 36289:case 36303:case 36311:case 36292:return xy}}function yy(s,t){s.uniform1fv(this.addr,t)}function My(s,t){let e=Sr(t,this.size,2);s.uniform2fv(this.addr,e)}function by(s,t){let e=Sr(t,this.size,3);s.uniform3fv(this.addr,e)}function wy(s,t){let e=Sr(t,this.size,4);s.uniform4fv(this.addr,e)}function Sy(s,t){let e=Sr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Ey(s,t){let e=Sr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Ty(s,t){let e=Sr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Ay(s,t){s.uniform1iv(this.addr,t)}function Ry(s,t){s.uniform2iv(this.addr,t)}function Cy(s,t){s.uniform3iv(this.addr,t)}function Py(s,t){s.uniform4iv(this.addr,t)}function Iy(s,t){s.uniform1uiv(this.addr,t)}function Dy(s,t){s.uniform2uiv(this.addr,t)}function Ly(s,t){s.uniform3uiv(this.addr,t)}function Uy(s,t){s.uniform4uiv(this.addr,t)}function Ny(s,t,e){let n=this.cache,i=t.length,r=Bc(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||km,r[o])}function Fy(s,t,e){let n=this.cache,i=t.length,r=Bc(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Vm,r[o])}function Oy(s,t,e){let n=this.cache,i=t.length,r=Bc(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Gm,r[o])}function By(s,t,e){let n=this.cache,i=t.length,r=Bc(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Hm,r[o])}function zy(s){switch(s){case 5126:return yy;case 35664:return My;case 35665:return by;case 35666:return wy;case 35674:return Sy;case 35675:return Ey;case 35676:return Ty;case 5124:case 35670:return Ay;case 35667:case 35671:return Ry;case 35668:case 35672:return Cy;case 35669:case 35673:return Py;case 5125:return Iy;case 36294:return Dy;case 36295:return Ly;case 36296:return Uy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ny;case 35679:case 36299:case 36307:return Fy;case 35680:case 36300:case 36308:case 36293:return Oy;case 36289:case 36303:case 36311:case 36292:return By}}var ru=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=_y(e.type)}},ou=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=zy(e.type)}},au=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Ch=/(\w+)(\])?(\[|\.)?/g;function Yf(s,t){s.seq.push(t),s.map[t.id]=t}function ky(s,t,e){let n=s.name,i=n.length;for(Ch.lastIndex=0;;){let r=Ch.exec(n),o=Ch.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Yf(e,c===void 0?new ru(a,s,t):new ou(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new au(a),Yf(e,u)),e=u}}}var cr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);ky(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Zf(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Hy=37297,Vy=0;function Gy(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var $f=new Gt;function Wy(s){jt._getMatrix($f,jt.workingColorSpace,s);let t=`mat3( ${$f.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(s)){case Vo:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Jf(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Gy(s.getShaderSource(t),o)}else return i}function qy(s,t){let e=Wy(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Xy(s,t){let e;switch(t){case pm:e="Linear";break;case mm:e="Reinhard";break;case gm:e="Cineon";break;case vm:e="ACESFilmic";break;case _m:e="AgX";break;case ym:e="Neutral";break;case xm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ga=new A;function Yy(){jt.getLuminanceCoefficients(ga);let s=ga.x.toFixed(4),t=ga.y.toFixed(4),e=ga.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zy(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($r).join(`
`)}function $y(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Jy(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function $r(s){return s!==""}function Kf(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Qf(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ky=/^[ \t]*#include +<([\w\d./]+)>/gm;function lu(s){return s.replace(Ky,jy)}var Qy=new Map;function jy(s,t){let e=Bt[t];if(e===void 0){let n=Qy.get(t);if(n!==void 0)e=Bt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return lu(e)}var t1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jf(s){return s.replace(t1,e1)}function e1(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function tp(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function n1(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===gd?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Rc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Bn&&(t="SHADOWMAP_TYPE_VSM"),t}function i1(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case pi:case Di:t="ENVMAP_TYPE_CUBE";break;case wr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function s1(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Di&&(t="ENVMAP_MODE_REFRACTION"),t}function r1(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case zo:t="ENVMAP_BLENDING_MULTIPLY";break;case dm:t="ENVMAP_BLENDING_MIX";break;case fm:t="ENVMAP_BLENDING_ADD";break}return t}function o1(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function a1(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=n1(e),c=i1(e),h=s1(e),u=r1(e),d=o1(e),f=Zy(e),m=$y(r),v=i.createProgram(),g,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter($r).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter($r).join(`
`),p.length>0&&(p+=`
`)):(g=[tp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($r).join(`
`),p=[tp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==In?"#define TONE_MAPPING":"",e.toneMapping!==In?Bt.tonemapping_pars_fragment:"",e.toneMapping!==In?Xy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Bt.colorspace_pars_fragment,qy("linearToOutputTexel",e.outputColorSpace),Yy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($r).join(`
`)),o=lu(o),o=Kf(o,e),o=Qf(o,e),a=lu(a),a=Kf(a,e),a=Qf(a,e),o=jf(o),a=jf(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=y+g+o,_=y+p+a,P=Zf(i,i.VERTEX_SHADER,x),S=Zf(i,i.FRAGMENT_SHADER,_);i.attachShader(v,P),i.attachShader(v,S),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function T(D){if(s.debug.checkShaderErrors){let F=i.getProgramInfoLog(v).trim(),O=i.getShaderInfoLog(P).trim(),H=i.getShaderInfoLog(S).trim(),J=!0,V=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(J=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,P,S);else{let it=Jf(i,P,"vertex"),G=Jf(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+F+`
`+it+`
`+G)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(O===""||H==="")&&(V=!1);V&&(D.diagnostics={runnable:J,programLog:F,vertexShader:{log:O,prefix:g},fragmentShader:{log:H,prefix:p}})}i.deleteShader(P),i.deleteShader(S),C=new cr(i,v),w=Jy(i,v)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(v,Hy)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Vy++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=S,this}var l1=0,cu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new hu(t),e.set(t,n)),n}},hu=class{constructor(t){this.id=l1++,this.code=t,this.usedTimes=0}};function c1(s,t,e,n,i,r,o){let a=new fr,l=new cu,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,M,D,F,O){let H=F.fog,J=O.geometry,V=w.isMeshStandardMaterial?F.environment:null,it=(w.isMeshStandardMaterial?e:t).get(w.envMap||V),G=it&&it.mapping===wr?it.image.height:null,ct=m[w.type];w.precision!==null&&(f=i.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let xt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,St=xt!==void 0?xt.length:0,Wt=0;J.morphAttributes.position!==void 0&&(Wt=1),J.morphAttributes.normal!==void 0&&(Wt=2),J.morphAttributes.color!==void 0&&(Wt=3);let se,Z,rt,Et;if(ct){let le=Cn[ct];se=le.vertexShader,Z=le.fragmentShader}else se=w.vertexShader,Z=w.fragmentShader,l.update(w),rt=l.getVertexShaderID(w),Et=l.getFragmentShaderID(w);let at=s.getRenderTarget(),Lt=s.state.buffers.depth.getReversed(),Ht=O.isInstancedMesh===!0,Ot=O.isBatchedMesh===!0,ee=!!w.map,Q=!!w.matcap,st=!!it,I=!!w.aoMap,Pt=!!w.lightMap,et=!!w.bumpMap,Mt=!!w.normalMap,lt=!!w.displacementMap,Nt=!!w.emissiveMap,_t=!!w.metalnessMap,R=!!w.roughnessMap,b=w.anisotropy>0,B=w.clearcoat>0,X=w.dispersion>0,j=w.iridescence>0,Y=w.sheen>0,Tt=w.transmission>0,dt=b&&!!w.anisotropyMap,yt=B&&!!w.clearcoatMap,Qt=B&&!!w.clearcoatNormalMap,nt=B&&!!w.clearcoatRoughnessMap,bt=j&&!!w.iridescenceMap,Ft=j&&!!w.iridescenceThicknessMap,zt=Y&&!!w.sheenColorMap,wt=Y&&!!w.sheenRoughnessMap,te=!!w.specularMap,Zt=!!w.specularColorMap,ue=!!w.specularIntensityMap,L=Tt&&!!w.transmissionMap,ft=Tt&&!!w.thicknessMap,W=!!w.gradientMap,K=!!w.alphaMap,vt=w.alphaTest>0,mt=!!w.alphaHash,Xt=!!w.extensions,Me=In;w.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(Me=s.toneMapping);let Ve={shaderID:ct,shaderType:w.type,shaderName:w.name,vertexShader:se,fragmentShader:Z,defines:w.defines,customVertexShaderID:rt,customFragmentShaderID:Et,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Ot,batchingColor:Ot&&O._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&O.instanceColor!==null,instancingMorph:Ht&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:at===null?s.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:xi,alphaToCoverage:!!w.alphaToCoverage,map:ee,matcap:Q,envMap:st,envMapMode:st&&it.mapping,envMapCubeUVHeight:G,aoMap:I,lightMap:Pt,bumpMap:et,normalMap:Mt,displacementMap:d&&lt,emissiveMap:Nt,normalMapObjectSpace:Mt&&w.normalMapType===Tm,normalMapTangentSpace:Mt&&w.normalMapType===Vi,metalnessMap:_t,roughnessMap:R,anisotropy:b,anisotropyMap:dt,clearcoat:B,clearcoatMap:yt,clearcoatNormalMap:Qt,clearcoatRoughnessMap:nt,dispersion:X,iridescence:j,iridescenceMap:bt,iridescenceThicknessMap:Ft,sheen:Y,sheenColorMap:zt,sheenRoughnessMap:wt,specularMap:te,specularColorMap:Zt,specularIntensityMap:ue,transmission:Tt,transmissionMap:L,thicknessMap:ft,gradientMap:W,opaque:w.transparent===!1&&w.blending===us&&w.alphaToCoverage===!1,alphaMap:K,alphaTest:vt,alphaHash:mt,combine:w.combine,mapUv:ee&&v(w.map.channel),aoMapUv:I&&v(w.aoMap.channel),lightMapUv:Pt&&v(w.lightMap.channel),bumpMapUv:et&&v(w.bumpMap.channel),normalMapUv:Mt&&v(w.normalMap.channel),displacementMapUv:lt&&v(w.displacementMap.channel),emissiveMapUv:Nt&&v(w.emissiveMap.channel),metalnessMapUv:_t&&v(w.metalnessMap.channel),roughnessMapUv:R&&v(w.roughnessMap.channel),anisotropyMapUv:dt&&v(w.anisotropyMap.channel),clearcoatMapUv:yt&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:Qt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ft&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:wt&&v(w.sheenRoughnessMap.channel),specularMapUv:te&&v(w.specularMap.channel),specularColorMapUv:Zt&&v(w.specularColorMap.channel),specularIntensityMapUv:ue&&v(w.specularIntensityMap.channel),transmissionMapUv:L&&v(w.transmissionMap.channel),thicknessMapUv:ft&&v(w.thicknessMap.channel),alphaMapUv:K&&v(w.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(Mt||b),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!J.attributes.uv&&(ee||K),fog:!!H,useFog:w.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Lt,skinning:O.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:Wt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:Me,decodeVideoTexture:ee&&w.map.isVideoTexture===!0&&jt.getTransfer(w.map.colorSpace)===ce,decodeVideoTextureEmissive:Nt&&w.emissiveMap.isVideoTexture===!0&&jt.getTransfer(w.emissiveMap.colorSpace)===ce,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Xe,flipSided:w.side===Be,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Xt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&w.extensions.multiDraw===!0||Ot)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ve.vertexUv1s=c.has(1),Ve.vertexUv2s=c.has(2),Ve.vertexUv3s=c.has(3),c.clear(),Ve}function p(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let D in w.defines)M.push(D),M.push(w.defines[D]);return w.isRawShaderMaterial===!1&&(y(M,w),x(M,w),M.push(s.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function y(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function x(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function _(w){let M=m[w.type],D;if(M){let F=Cn[M];D=Bm.clone(F.uniforms)}else D=w.uniforms;return D}function P(w,M){let D;for(let F=0,O=h.length;F<O;F++){let H=h[F];if(H.cacheKey===M){D=H,++D.usedTimes;break}}return D===void 0&&(D=new a1(s,M,w,r),h.push(D)),D}function S(w){if(--w.usedTimes===0){let M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function T(w){l.remove(w)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:P,releaseProgram:S,releaseShaderCache:T,programs:h,dispose:C}}function h1(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function u1(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function ep(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function np(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,f,m,v,g){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:v,group:g},s[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=v,p.group=g),t++,p}function a(u,d,f,m,v,g){let p=o(u,d,f,m,v,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(u,d,f,m,v,g){let p=o(u,d,f,m,v,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||u1),n.length>1&&n.sort(d||ep),i.length>1&&i.sort(d||ep)}function h(){for(let u=t,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function d1(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new np,s.set(n,[o])):i>=r.length?(o=new np,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function f1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new A,color:new ut};break;case"SpotLight":e={position:new A,direction:new A,color:new ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new ut,groundColor:new ut};break;case"RectAreaLight":e={color:new ut,position:new A,halfWidth:new A,halfHeight:new A};break}return s[t.id]=e,e}}}function p1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var m1=0;function g1(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function v1(s){let t=new f1,e=p1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new A);let i=new A,r=new Ut,o=new Ut;function a(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,m=0,v=0,g=0,p=0,y=0,x=0,_=0,P=0,S=0,T=0;c.sort(g1);for(let w=0,M=c.length;w<M;w++){let D=c[w],F=D.color,O=D.intensity,H=D.distance,J=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=F.r*O,u+=F.g*O,d+=F.b*O;else if(D.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(D.sh.coefficients[V],O);T++}else if(D.isDirectionalLight){let V=t.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let it=D.shadow,G=e.get(D);G.shadowIntensity=it.intensity,G.shadowBias=it.bias,G.shadowNormalBias=it.normalBias,G.shadowRadius=it.radius,G.shadowMapSize=it.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=J,n.directionalShadowMatrix[f]=D.shadow.matrix,y++}n.directional[f]=V,f++}else if(D.isSpotLight){let V=t.get(D);V.position.setFromMatrixPosition(D.matrixWorld),V.color.copy(F).multiplyScalar(O),V.distance=H,V.coneCos=Math.cos(D.angle),V.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),V.decay=D.decay,n.spot[v]=V;let it=D.shadow;if(D.map&&(n.spotLightMap[P]=D.map,P++,it.updateMatrices(D),D.castShadow&&S++),n.spotLightMatrix[v]=it.matrix,D.castShadow){let G=e.get(D);G.shadowIntensity=it.intensity,G.shadowBias=it.bias,G.shadowNormalBias=it.normalBias,G.shadowRadius=it.radius,G.shadowMapSize=it.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=J,_++}v++}else if(D.isRectAreaLight){let V=t.get(D);V.color.copy(F).multiplyScalar(O),V.halfWidth.set(D.width*.5,0,0),V.halfHeight.set(0,D.height*.5,0),n.rectArea[g]=V,g++}else if(D.isPointLight){let V=t.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),V.distance=D.distance,V.decay=D.decay,D.castShadow){let it=D.shadow,G=e.get(D);G.shadowIntensity=it.intensity,G.shadowBias=it.bias,G.shadowNormalBias=it.normalBias,G.shadowRadius=it.radius,G.shadowMapSize=it.mapSize,G.shadowCameraNear=it.camera.near,G.shadowCameraFar=it.camera.far,n.pointShadow[m]=G,n.pointShadowMap[m]=J,n.pointShadowMatrix[m]=D.shadow.matrix,x++}n.point[m]=V,m++}else if(D.isHemisphereLight){let V=t.get(D);V.skyColor.copy(D.color).multiplyScalar(O),V.groundColor.copy(D.groundColor).multiplyScalar(O),n.hemi[p]=V,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ht.LTC_FLOAT_1,n.rectAreaLTC2=ht.LTC_FLOAT_2):(n.rectAreaLTC1=ht.LTC_HALF_1,n.rectAreaLTC2=ht.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.directionalLength!==f||C.pointLength!==m||C.spotLength!==v||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==y||C.numPointShadows!==x||C.numSpotShadows!==_||C.numSpotMaps!==P||C.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+P-S,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=T,C.directionalLength=f,C.pointLength=m,C.spotLength=v,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=y,C.numPointShadows=x,C.numSpotShadows=_,C.numSpotMaps=P,C.numLightProbes=T,n.version=m1++)}function l(c,h){let u=0,d=0,f=0,m=0,v=0,g=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let x=c[p];if(x.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),u++}else if(x.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),f++}else if(x.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(x.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),d++}else if(x.isHemisphereLight){let _=n.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:n}}function ip(s){let t=new v1(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function x1(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new ip(s),t.set(i,[a])):r>=o.length?(a=new ip(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var ws=class extends Ue{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Em,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},xo=class extends Ue{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},_1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y1=`uniform sampler2D shadow_pass;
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
}`;function M1(s,t,e){let n=new Ms,i=new q,r=new q,o=new Jt,a=new ws({depthPacking:Fc}),l=new xo,c={},h=e.maxTextureSize,u={[fi]:Be,[Be]:fi,[Xe]:Xe},d=new fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new q},radius:{value:4}},vertexShader:_1,fragmentShader:y1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new kt;m.setAttribute("position",new ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new $t(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gd;let p=this.type;this.render=function(S,T,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let w=s.getRenderTarget(),M=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),F=s.state;F.setBlending(Pn),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let O=p!==Bn&&this.type===Bn,H=p===Bn&&this.type!==Bn;for(let J=0,V=S.length;J<V;J++){let it=S[J],G=it.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let ct=G.getFrameExtents();if(i.multiply(ct),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ct.x),i.x=r.x*ct.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ct.y),i.y=r.y*ct.y,G.mapSize.y=r.y)),G.map===null||O===!0||H===!0){let St=this.type!==Bn?{minFilter:Re,magFilter:Re}:{};G.map!==null&&G.map.dispose(),G.map=new Qe(i.x,i.y,St),G.map.texture.name=it.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();let xt=G.getViewportCount();for(let St=0;St<xt;St++){let Wt=G.getViewport(St);o.set(r.x*Wt.x,r.y*Wt.y,r.x*Wt.z,r.y*Wt.w),F.viewport(o),G.updateMatrices(it,St),n=G.getFrustum(),_(T,C,G.camera,it,this.type)}G.isPointLightShadow!==!0&&this.type===Bn&&y(G,C),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(w,M,D)};function y(S,T){let C=t.update(v);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Qe(i.x,i.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(T,null,C,d,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(T,null,C,f,v,null)}function x(S,T,C,w){let M=null,D=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)M=D;else if(M=C.isPointLight===!0?l:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let F=M.uuid,O=T.uuid,H=c[F];H===void 0&&(H={},c[F]=H);let J=H[O];J===void 0&&(J=M.clone(),H[O]=J,T.addEventListener("dispose",P)),M=J}if(M.visible=T.visible,M.wireframe=T.wireframe,w===Bn?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:u[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let F=s.properties.get(M);F.light=C}return M}function _(S,T,C,w,M){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===Bn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);let O=t.update(S),H=S.material;if(Array.isArray(H)){let J=O.groups;for(let V=0,it=J.length;V<it;V++){let G=J[V],ct=H[G.materialIndex];if(ct&&ct.visible){let xt=x(S,ct,w,M);S.onBeforeShadow(s,S,T,C,O,xt,G),s.renderBufferDirect(C,null,O,xt,S,G),S.onAfterShadow(s,S,T,C,O,xt,G)}}}else if(H.visible){let J=x(S,H,w,M);S.onBeforeShadow(s,S,T,C,O,J,null),s.renderBufferDirect(C,null,O,J,S,null),S.onAfterShadow(s,S,T,C,O,J,null)}}let F=S.children;for(let O=0,H=F.length;O<H;O++)_(F[O],T,C,w,M)}function P(S){S.target.removeEventListener("dispose",P);for(let C in c){let w=c[C],M=S.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var b1={[Wa]:qa,[Xa]:$a,[Ya]:Ja,[ms]:Za,[qa]:Wa,[$a]:Xa,[Ja]:Ya,[Za]:ms};function w1(s,t){function e(){let L=!1,ft=new Jt,W=null,K=new Jt(0,0,0,0);return{setMask:function(vt){W!==vt&&!L&&(s.colorMask(vt,vt,vt,vt),W=vt)},setLocked:function(vt){L=vt},setClear:function(vt,mt,Xt,Me,Ve){Ve===!0&&(vt*=Me,mt*=Me,Xt*=Me),ft.set(vt,mt,Xt,Me),K.equals(ft)===!1&&(s.clearColor(vt,mt,Xt,Me),K.copy(ft))},reset:function(){L=!1,W=null,K.set(-1,0,0,0)}}}function n(){let L=!1,ft=!1,W=null,K=null,vt=null;return{setReversed:function(mt){if(ft!==mt){let Xt=t.get("EXT_clip_control");ft?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT);let Me=vt;vt=null,this.setClear(Me)}ft=mt},getReversed:function(){return ft},setTest:function(mt){mt?at(s.DEPTH_TEST):Lt(s.DEPTH_TEST)},setMask:function(mt){W!==mt&&!L&&(s.depthMask(mt),W=mt)},setFunc:function(mt){if(ft&&(mt=b1[mt]),K!==mt){switch(mt){case Wa:s.depthFunc(s.NEVER);break;case qa:s.depthFunc(s.ALWAYS);break;case Xa:s.depthFunc(s.LESS);break;case ms:s.depthFunc(s.LEQUAL);break;case Ya:s.depthFunc(s.EQUAL);break;case Za:s.depthFunc(s.GEQUAL);break;case $a:s.depthFunc(s.GREATER);break;case Ja:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}K=mt}},setLocked:function(mt){L=mt},setClear:function(mt){vt!==mt&&(ft&&(mt=1-mt),s.clearDepth(mt),vt=mt)},reset:function(){L=!1,W=null,K=null,vt=null,ft=!1}}}function i(){let L=!1,ft=null,W=null,K=null,vt=null,mt=null,Xt=null,Me=null,Ve=null;return{setTest:function(le){L||(le?at(s.STENCIL_TEST):Lt(s.STENCIL_TEST))},setMask:function(le){ft!==le&&!L&&(s.stencilMask(le),ft=le)},setFunc:function(le,Sn,jn){(W!==le||K!==Sn||vt!==jn)&&(s.stencilFunc(le,Sn,jn),W=le,K=Sn,vt=jn)},setOp:function(le,Sn,jn){(mt!==le||Xt!==Sn||Me!==jn)&&(s.stencilOp(le,Sn,jn),mt=le,Xt=Sn,Me=jn)},setLocked:function(le){L=le},setClear:function(le){Ve!==le&&(s.clearStencil(le),Ve=le)},reset:function(){L=!1,ft=null,W=null,K=null,vt=null,mt=null,Xt=null,Me=null,Ve=null}}}let r=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,v=!1,g=null,p=null,y=null,x=null,_=null,P=null,S=null,T=new ut(0,0,0),C=0,w=!1,M=null,D=null,F=null,O=null,H=null,J=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,it=0,G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(G)[1]),V=it>=1):G.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),V=it>=2);let ct=null,xt={},St=s.getParameter(s.SCISSOR_BOX),Wt=s.getParameter(s.VIEWPORT),se=new Jt().fromArray(St),Z=new Jt().fromArray(Wt);function rt(L,ft,W,K){let vt=new Uint8Array(4),mt=s.createTexture();s.bindTexture(L,mt),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Xt=0;Xt<W;Xt++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(ft,0,s.RGBA,1,1,K,0,s.RGBA,s.UNSIGNED_BYTE,vt):s.texImage2D(ft+Xt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,vt);return mt}let Et={};Et[s.TEXTURE_2D]=rt(s.TEXTURE_2D,s.TEXTURE_2D,1),Et[s.TEXTURE_CUBE_MAP]=rt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[s.TEXTURE_2D_ARRAY]=rt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Et[s.TEXTURE_3D]=rt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),at(s.DEPTH_TEST),o.setFunc(ms),et(!1),Mt(qh),at(s.CULL_FACE),I(Pn);function at(L){h[L]!==!0&&(s.enable(L),h[L]=!0)}function Lt(L){h[L]!==!1&&(s.disable(L),h[L]=!1)}function Ht(L,ft){return u[L]!==ft?(s.bindFramebuffer(L,ft),u[L]=ft,L===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ft),L===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ft),!0):!1}function Ot(L,ft){let W=f,K=!1;if(L){W=d.get(ft),W===void 0&&(W=[],d.set(ft,W));let vt=L.textures;if(W.length!==vt.length||W[0]!==s.COLOR_ATTACHMENT0){for(let mt=0,Xt=vt.length;mt<Xt;mt++)W[mt]=s.COLOR_ATTACHMENT0+mt;W.length=vt.length,K=!0}}else W[0]!==s.BACK&&(W[0]=s.BACK,K=!0);K&&s.drawBuffers(W)}function ee(L){return m!==L?(s.useProgram(L),m=L,!0):!1}let Q={[rn]:s.FUNC_ADD,[Jp]:s.FUNC_SUBTRACT,[Kp]:s.FUNC_REVERSE_SUBTRACT};Q[Qp]=s.MIN,Q[jp]=s.MAX;let st={[tm]:s.ZERO,[Hi]:s.ONE,[em]:s.SRC_COLOR,[Ga]:s.SRC_ALPHA,[am]:s.SRC_ALPHA_SATURATE,[rm]:s.DST_COLOR,[im]:s.DST_ALPHA,[nm]:s.ONE_MINUS_SRC_COLOR,[Wn]:s.ONE_MINUS_SRC_ALPHA,[om]:s.ONE_MINUS_DST_COLOR,[sm]:s.ONE_MINUS_DST_ALPHA,[lm]:s.CONSTANT_COLOR,[cm]:s.ONE_MINUS_CONSTANT_COLOR,[hm]:s.CONSTANT_ALPHA,[um]:s.ONE_MINUS_CONSTANT_ALPHA};function I(L,ft,W,K,vt,mt,Xt,Me,Ve,le){if(L===Pn){v===!0&&(Lt(s.BLEND),v=!1);return}if(v===!1&&(at(s.BLEND),v=!0),L!==ki){if(L!==g||le!==w){if((p!==rn||_!==rn)&&(s.blendEquation(s.FUNC_ADD),p=rn,_=rn),le)switch(L){case us:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ps:s.blendFunc(s.ONE,s.ONE);break;case Xh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Yh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case us:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ps:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Xh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Yh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}y=null,x=null,P=null,S=null,T.set(0,0,0),C=0,g=L,w=le}return}vt=vt||ft,mt=mt||W,Xt=Xt||K,(ft!==p||vt!==_)&&(s.blendEquationSeparate(Q[ft],Q[vt]),p=ft,_=vt),(W!==y||K!==x||mt!==P||Xt!==S)&&(s.blendFuncSeparate(st[W],st[K],st[mt],st[Xt]),y=W,x=K,P=mt,S=Xt),(Me.equals(T)===!1||Ve!==C)&&(s.blendColor(Me.r,Me.g,Me.b,Ve),T.copy(Me),C=Ve),g=L,w=!1}function Pt(L,ft){L.side===Xe?Lt(s.CULL_FACE):at(s.CULL_FACE);let W=L.side===Be;ft&&(W=!W),et(W),L.blending===us&&L.transparent===!1?I(Pn):I(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let K=L.stencilWrite;a.setTest(K),K&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Nt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?at(s.SAMPLE_ALPHA_TO_COVERAGE):Lt(s.SAMPLE_ALPHA_TO_COVERAGE)}function et(L){M!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),M=L)}function Mt(L){L!==Zp?(at(s.CULL_FACE),L!==D&&(L===qh?s.cullFace(s.BACK):L===$p?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Lt(s.CULL_FACE),D=L}function lt(L){L!==F&&(V&&s.lineWidth(L),F=L)}function Nt(L,ft,W){L?(at(s.POLYGON_OFFSET_FILL),(O!==ft||H!==W)&&(s.polygonOffset(ft,W),O=ft,H=W)):Lt(s.POLYGON_OFFSET_FILL)}function _t(L){L?at(s.SCISSOR_TEST):Lt(s.SCISSOR_TEST)}function R(L){L===void 0&&(L=s.TEXTURE0+J-1),ct!==L&&(s.activeTexture(L),ct=L)}function b(L,ft,W){W===void 0&&(ct===null?W=s.TEXTURE0+J-1:W=ct);let K=xt[W];K===void 0&&(K={type:void 0,texture:void 0},xt[W]=K),(K.type!==L||K.texture!==ft)&&(ct!==W&&(s.activeTexture(W),ct=W),s.bindTexture(L,ft||Et[L]),K.type=L,K.texture=ft)}function B(){let L=xt[ct];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function X(){try{s.compressedTexImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function j(){try{s.compressedTexImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Y(){try{s.texSubImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Tt(){try{s.texSubImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function dt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function yt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Qt(){try{s.texStorage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function nt(){try{s.texStorage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function bt(){try{s.texImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ft(){try{s.texImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function zt(L){se.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),se.copy(L))}function wt(L){Z.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),Z.copy(L))}function te(L,ft){let W=c.get(ft);W===void 0&&(W=new WeakMap,c.set(ft,W));let K=W.get(L);K===void 0&&(K=s.getUniformBlockIndex(ft,L.name),W.set(L,K))}function Zt(L,ft){let K=c.get(ft).get(L);l.get(ft)!==K&&(s.uniformBlockBinding(ft,K,L.__bindingPointIndex),l.set(ft,K))}function ue(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ct=null,xt={},u={},d=new WeakMap,f=[],m=null,v=!1,g=null,p=null,y=null,x=null,_=null,P=null,S=null,T=new ut(0,0,0),C=0,w=!1,M=null,D=null,F=null,O=null,H=null,se.set(0,0,s.canvas.width,s.canvas.height),Z.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:at,disable:Lt,bindFramebuffer:Ht,drawBuffers:Ot,useProgram:ee,setBlending:I,setMaterial:Pt,setFlipSided:et,setCullFace:Mt,setLineWidth:lt,setPolygonOffset:Nt,setScissorTest:_t,activeTexture:R,bindTexture:b,unbindTexture:B,compressedTexImage2D:X,compressedTexImage3D:j,texImage2D:bt,texImage3D:Ft,updateUBOMapping:te,uniformBlockBinding:Zt,texStorage2D:Qt,texStorage3D:nt,texSubImage2D:Y,texSubImage3D:Tt,compressedTexSubImage2D:dt,compressedTexSubImage3D:yt,scissor:zt,viewport:wt,reset:ue}}function S1(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function E1(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function T1(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function uu(s,t,e,n){let i=A1(n);switch(e){case Md:return s*t;case wd:return s*t;case Sd:return s*t*2;case Ls:return s*t/i.components*i.byteLength;case ko:return s*t/i.components*i.byteLength;case Ho:return s*t*2/i.components*i.byteLength;case Lc:return s*t*2/i.components*i.byteLength;case bd:return s*t*3/i.components*i.byteLength;case Oe:return s*t*4/i.components*i.byteLength;case Uc:return s*t*4/i.components*i.byteLength;case Kr:case Qr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case jr:case to:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Qa:case tl:return Math.max(s,16)*Math.max(t,8)/4;case Ka:case ja:return Math.max(s,8)*Math.max(t,8)/2;case el:case nl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case il:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case sl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case rl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case ol:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case al:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ll:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case cl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case hl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ul:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case dl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case fl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case pl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ml:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case gl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case vl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case eo:case xl:case _l:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Ed:case yl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ml:case bl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function A1(s){switch(s){case dn:case xd:return{byteLength:1,components:1};case hr:case _d:case Fn:return{byteLength:2,components:1};case Ic:case Dc:return{byteLength:2,components:4};case Dn:case Pc:case on:return{byteLength:4,components:1};case yd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}var R1={contain:S1,cover:E1,fill:T1,getByteLength:uu};function C1(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new q,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,b){return f?new OffscreenCanvas(R,b):po("canvas")}function v(R,b,B){let X=1,j=_t(R);if((j.width>B||j.height>B)&&(X=B/Math.max(j.width,j.height)),X<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Y=Math.floor(X*j.width),Tt=Math.floor(X*j.height);u===void 0&&(u=m(Y,Tt));let dt=b?m(Y,Tt):u;return dt.width=Y,dt.height=Tt,dt.getContext("2d").drawImage(R,0,0,Y,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+Y+"x"+Tt+")."),dt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){s.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(R,b,B,X,j=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Y=b;if(b===s.RED&&(B===s.FLOAT&&(Y=s.R32F),B===s.HALF_FLOAT&&(Y=s.R16F),B===s.UNSIGNED_BYTE&&(Y=s.R8)),b===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(Y=s.R8UI),B===s.UNSIGNED_SHORT&&(Y=s.R16UI),B===s.UNSIGNED_INT&&(Y=s.R32UI),B===s.BYTE&&(Y=s.R8I),B===s.SHORT&&(Y=s.R16I),B===s.INT&&(Y=s.R32I)),b===s.RG&&(B===s.FLOAT&&(Y=s.RG32F),B===s.HALF_FLOAT&&(Y=s.RG16F),B===s.UNSIGNED_BYTE&&(Y=s.RG8)),b===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&(Y=s.RG8UI),B===s.UNSIGNED_SHORT&&(Y=s.RG16UI),B===s.UNSIGNED_INT&&(Y=s.RG32UI),B===s.BYTE&&(Y=s.RG8I),B===s.SHORT&&(Y=s.RG16I),B===s.INT&&(Y=s.RG32I)),b===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),B===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),B===s.UNSIGNED_INT&&(Y=s.RGB32UI),B===s.BYTE&&(Y=s.RGB8I),B===s.SHORT&&(Y=s.RGB16I),B===s.INT&&(Y=s.RGB32I)),b===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),B===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),B===s.UNSIGNED_INT&&(Y=s.RGBA32UI),B===s.BYTE&&(Y=s.RGBA8I),B===s.SHORT&&(Y=s.RGBA16I),B===s.INT&&(Y=s.RGBA32I)),b===s.RGB&&B===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),b===s.RGBA){let Tt=j?Vo:jt.getTransfer(X);B===s.FLOAT&&(Y=s.RGBA32F),B===s.HALF_FLOAT&&(Y=s.RGBA16F),B===s.UNSIGNED_BYTE&&(Y=Tt===ce?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function _(R,b){let B;return R?b===null||b===Dn||b===gs?B=s.DEPTH24_STENCIL8:b===on?B=s.DEPTH32F_STENCIL8:b===hr&&(B=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Dn||b===gs?B=s.DEPTH_COMPONENT24:b===on?B=s.DEPTH_COMPONENT32F:b===hr&&(B=s.DEPTH_COMPONENT16),B}function P(R,b){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==Re&&R.minFilter!==ge?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function S(R){let b=R.target;b.removeEventListener("dispose",S),C(b),b.isVideoTexture&&h.delete(b)}function T(R){let b=R.target;b.removeEventListener("dispose",T),M(b)}function C(R){let b=n.get(R);if(b.__webglInit===void 0)return;let B=R.source,X=d.get(B);if(X){let j=X[b.__cacheKey];j.usedTimes--,j.usedTimes===0&&w(R),Object.keys(X).length===0&&d.delete(B)}n.remove(R)}function w(R){let b=n.get(R);s.deleteTexture(b.__webglTexture);let B=R.source,X=d.get(B);delete X[b.__cacheKey],o.memory.textures--}function M(R){let b=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(b.__webglFramebuffer[X]))for(let j=0;j<b.__webglFramebuffer[X].length;j++)s.deleteFramebuffer(b.__webglFramebuffer[X][j]);else s.deleteFramebuffer(b.__webglFramebuffer[X]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[X])}else{if(Array.isArray(b.__webglFramebuffer))for(let X=0;X<b.__webglFramebuffer.length;X++)s.deleteFramebuffer(b.__webglFramebuffer[X]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let X=0;X<b.__webglColorRenderbuffer.length;X++)b.__webglColorRenderbuffer[X]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[X]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let B=R.textures;for(let X=0,j=B.length;X<j;X++){let Y=n.get(B[X]);Y.__webglTexture&&(s.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(B[X])}n.remove(R)}let D=0;function F(){D=0}function O(){let R=D;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),D+=1,R}function H(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function J(R,b){let B=n.get(R);if(R.isVideoTexture&&lt(R),R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){let X=R.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(B,R,b);return}}e.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+b)}function V(R,b){let B=n.get(R);if(R.version>0&&B.__version!==R.version){Z(B,R,b);return}e.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+b)}function it(R,b){let B=n.get(R);if(R.version>0&&B.__version!==R.version){Z(B,R,b);return}e.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+b)}function G(R,b){let B=n.get(R);if(R.version>0&&B.__version!==R.version){rt(B,R,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+b)}let ct={[Li]:s.REPEAT,[_n]:s.CLAMP_TO_EDGE,[lo]:s.MIRRORED_REPEAT},xt={[Re]:s.NEAREST,[vd]:s.NEAREST_MIPMAP_NEAREST,[sr]:s.NEAREST_MIPMAP_LINEAR,[ge]:s.LINEAR,[Jr]:s.LINEAR_MIPMAP_NEAREST,[yn]:s.LINEAR_MIPMAP_LINEAR},St={[Am]:s.NEVER,[Lm]:s.ALWAYS,[Rm]:s.LESS,[Ad]:s.LEQUAL,[Cm]:s.EQUAL,[Dm]:s.GEQUAL,[Pm]:s.GREATER,[Im]:s.NOTEQUAL};function Wt(R,b){if(b.type===on&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===ge||b.magFilter===Jr||b.magFilter===sr||b.magFilter===yn||b.minFilter===ge||b.minFilter===Jr||b.minFilter===sr||b.minFilter===yn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,ct[b.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,ct[b.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,ct[b.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,xt[b.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,xt[b.minFilter]),b.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,St[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Re||b.minFilter!==sr&&b.minFilter!==yn||b.type===on&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function se(R,b){let B=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",S));let X=b.source,j=d.get(X);j===void 0&&(j={},d.set(X,j));let Y=H(b);if(Y!==R.__cacheKey){j[Y]===void 0&&(j[Y]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,B=!0),j[Y].usedTimes++;let Tt=j[R.__cacheKey];Tt!==void 0&&(j[R.__cacheKey].usedTimes--,Tt.usedTimes===0&&w(b)),R.__cacheKey=Y,R.__webglTexture=j[Y].texture}return B}function Z(R,b,B){let X=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(X=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(X=s.TEXTURE_3D);let j=se(R,b),Y=b.source;e.bindTexture(X,R.__webglTexture,s.TEXTURE0+B);let Tt=n.get(Y);if(Y.version!==Tt.__version||j===!0){e.activeTexture(s.TEXTURE0+B);let dt=jt.getPrimaries(jt.workingColorSpace),yt=b.colorSpace===ai?null:jt.getPrimaries(b.colorSpace),Qt=b.colorSpace===ai||dt===yt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let nt=v(b.image,!1,i.maxTextureSize);nt=Nt(b,nt);let bt=r.convert(b.format,b.colorSpace),Ft=r.convert(b.type),zt=x(b.internalFormat,bt,Ft,b.colorSpace,b.isVideoTexture);Wt(X,b);let wt,te=b.mipmaps,Zt=b.isVideoTexture!==!0,ue=Tt.__version===void 0||j===!0,L=Y.dataReady,ft=P(b,nt);if(b.isDepthTexture)zt=_(b.format===vs,b.type),ue&&(Zt?e.texStorage2D(s.TEXTURE_2D,1,zt,nt.width,nt.height):e.texImage2D(s.TEXTURE_2D,0,zt,nt.width,nt.height,0,bt,Ft,null));else if(b.isDataTexture)if(te.length>0){Zt&&ue&&e.texStorage2D(s.TEXTURE_2D,ft,zt,te[0].width,te[0].height);for(let W=0,K=te.length;W<K;W++)wt=te[W],Zt?L&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,wt.width,wt.height,bt,Ft,wt.data):e.texImage2D(s.TEXTURE_2D,W,zt,wt.width,wt.height,0,bt,Ft,wt.data);b.generateMipmaps=!1}else Zt?(ue&&e.texStorage2D(s.TEXTURE_2D,ft,zt,nt.width,nt.height),L&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,nt.width,nt.height,bt,Ft,nt.data)):e.texImage2D(s.TEXTURE_2D,0,zt,nt.width,nt.height,0,bt,Ft,nt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Zt&&ue&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ft,zt,te[0].width,te[0].height,nt.depth);for(let W=0,K=te.length;W<K;W++)if(wt=te[W],b.format!==Oe)if(bt!==null)if(Zt){if(L)if(b.layerUpdates.size>0){let vt=uu(wt.width,wt.height,b.format,b.type);for(let mt of b.layerUpdates){let Xt=wt.data.subarray(mt*vt/wt.data.BYTES_PER_ELEMENT,(mt+1)*vt/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,mt,wt.width,wt.height,1,bt,Xt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,wt.width,wt.height,nt.depth,bt,wt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,W,zt,wt.width,wt.height,nt.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Zt?L&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,wt.width,wt.height,nt.depth,bt,Ft,wt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,W,zt,wt.width,wt.height,nt.depth,0,bt,Ft,wt.data)}else{Zt&&ue&&e.texStorage2D(s.TEXTURE_2D,ft,zt,te[0].width,te[0].height);for(let W=0,K=te.length;W<K;W++)wt=te[W],b.format!==Oe?bt!==null?Zt?L&&e.compressedTexSubImage2D(s.TEXTURE_2D,W,0,0,wt.width,wt.height,bt,wt.data):e.compressedTexImage2D(s.TEXTURE_2D,W,zt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?L&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,wt.width,wt.height,bt,Ft,wt.data):e.texImage2D(s.TEXTURE_2D,W,zt,wt.width,wt.height,0,bt,Ft,wt.data)}else if(b.isDataArrayTexture)if(Zt){if(ue&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ft,zt,nt.width,nt.height,nt.depth),L)if(b.layerUpdates.size>0){let W=uu(nt.width,nt.height,b.format,b.type);for(let K of b.layerUpdates){let vt=nt.data.subarray(K*W/nt.data.BYTES_PER_ELEMENT,(K+1)*W/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,K,nt.width,nt.height,1,bt,Ft,vt)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,bt,Ft,nt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,zt,nt.width,nt.height,nt.depth,0,bt,Ft,nt.data);else if(b.isData3DTexture)Zt?(ue&&e.texStorage3D(s.TEXTURE_3D,ft,zt,nt.width,nt.height,nt.depth),L&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,bt,Ft,nt.data)):e.texImage3D(s.TEXTURE_3D,0,zt,nt.width,nt.height,nt.depth,0,bt,Ft,nt.data);else if(b.isFramebufferTexture){if(ue)if(Zt)e.texStorage2D(s.TEXTURE_2D,ft,zt,nt.width,nt.height);else{let W=nt.width,K=nt.height;for(let vt=0;vt<ft;vt++)e.texImage2D(s.TEXTURE_2D,vt,zt,W,K,0,bt,Ft,null),W>>=1,K>>=1}}else if(te.length>0){if(Zt&&ue){let W=_t(te[0]);e.texStorage2D(s.TEXTURE_2D,ft,zt,W.width,W.height)}for(let W=0,K=te.length;W<K;W++)wt=te[W],Zt?L&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,bt,Ft,wt):e.texImage2D(s.TEXTURE_2D,W,zt,bt,Ft,wt);b.generateMipmaps=!1}else if(Zt){if(ue){let W=_t(nt);e.texStorage2D(s.TEXTURE_2D,ft,zt,W.width,W.height)}L&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,bt,Ft,nt)}else e.texImage2D(s.TEXTURE_2D,0,zt,bt,Ft,nt);g(b)&&p(X),Tt.__version=Y.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function rt(R,b,B){if(b.image.length!==6)return;let X=se(R,b),j=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+B);let Y=n.get(j);if(j.version!==Y.__version||X===!0){e.activeTexture(s.TEXTURE0+B);let Tt=jt.getPrimaries(jt.workingColorSpace),dt=b.colorSpace===ai?null:jt.getPrimaries(b.colorSpace),yt=b.colorSpace===ai||Tt===dt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let Qt=b.isCompressedTexture||b.image[0].isCompressedTexture,nt=b.image[0]&&b.image[0].isDataTexture,bt=[];for(let K=0;K<6;K++)!Qt&&!nt?bt[K]=v(b.image[K],!0,i.maxCubemapSize):bt[K]=nt?b.image[K].image:b.image[K],bt[K]=Nt(b,bt[K]);let Ft=bt[0],zt=r.convert(b.format,b.colorSpace),wt=r.convert(b.type),te=x(b.internalFormat,zt,wt,b.colorSpace),Zt=b.isVideoTexture!==!0,ue=Y.__version===void 0||X===!0,L=j.dataReady,ft=P(b,Ft);Wt(s.TEXTURE_CUBE_MAP,b);let W;if(Qt){Zt&&ue&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ft,te,Ft.width,Ft.height);for(let K=0;K<6;K++){W=bt[K].mipmaps;for(let vt=0;vt<W.length;vt++){let mt=W[vt];b.format!==Oe?zt!==null?Zt?L&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,vt,0,0,mt.width,mt.height,zt,mt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,vt,te,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,vt,0,0,mt.width,mt.height,zt,wt,mt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,vt,te,mt.width,mt.height,0,zt,wt,mt.data)}}}else{if(W=b.mipmaps,Zt&&ue){W.length>0&&ft++;let K=_t(bt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ft,te,K.width,K.height)}for(let K=0;K<6;K++)if(nt){Zt?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,bt[K].width,bt[K].height,zt,wt,bt[K].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,te,bt[K].width,bt[K].height,0,zt,wt,bt[K].data);for(let vt=0;vt<W.length;vt++){let Xt=W[vt].image[K].image;Zt?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,vt+1,0,0,Xt.width,Xt.height,zt,wt,Xt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,vt+1,te,Xt.width,Xt.height,0,zt,wt,Xt.data)}}else{Zt?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,zt,wt,bt[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,te,zt,wt,bt[K]);for(let vt=0;vt<W.length;vt++){let mt=W[vt];Zt?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,vt+1,0,0,zt,wt,mt.image[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,vt+1,te,zt,wt,mt.image[K])}}}g(b)&&p(s.TEXTURE_CUBE_MAP),Y.__version=j.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Et(R,b,B,X,j,Y){let Tt=r.convert(B.format,B.colorSpace),dt=r.convert(B.type),yt=x(B.internalFormat,Tt,dt,B.colorSpace),Qt=n.get(b),nt=n.get(B);if(nt.__renderTarget=b,!Qt.__hasExternalTextures){let bt=Math.max(1,b.width>>Y),Ft=Math.max(1,b.height>>Y);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?e.texImage3D(j,Y,yt,bt,Ft,b.depth,0,Tt,dt,null):e.texImage2D(j,Y,yt,bt,Ft,0,Tt,dt,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),Mt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,X,j,nt.__webglTexture,0,et(b)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,X,j,nt.__webglTexture,Y),e.bindFramebuffer(s.FRAMEBUFFER,null)}function at(R,b,B){if(s.bindRenderbuffer(s.RENDERBUFFER,R),b.depthBuffer){let X=b.depthTexture,j=X&&X.isDepthTexture?X.type:null,Y=_(b.stencilBuffer,j),Tt=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=et(b);Mt(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,dt,Y,b.width,b.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,dt,Y,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,Y,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Tt,s.RENDERBUFFER,R)}else{let X=b.textures;for(let j=0;j<X.length;j++){let Y=X[j],Tt=r.convert(Y.format,Y.colorSpace),dt=r.convert(Y.type),yt=x(Y.internalFormat,Tt,dt,Y.colorSpace),Qt=et(b);B&&Mt(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Qt,yt,b.width,b.height):Mt(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Qt,yt,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,yt,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Lt(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=n.get(b.depthTexture);X.__renderTarget=b,(!X.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),J(b.depthTexture,0);let j=X.__webglTexture,Y=et(b);if(b.depthTexture.format===ds)Mt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,j,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,j,0);else if(b.depthTexture.format===vs)Mt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,j,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Ht(R){let b=n.get(R),B=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let X=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),X){let j=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,X.removeEventListener("dispose",j)};X.addEventListener("dispose",j),b.__depthDisposeCallback=j}b.__boundDepthTexture=X}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Lt(b.__webglFramebuffer,R)}else if(B){b.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[X]),b.__webglDepthbuffer[X]===void 0)b.__webglDepthbuffer[X]=s.createRenderbuffer(),at(b.__webglDepthbuffer[X],R,!1);else{let j=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=b.__webglDepthbuffer[X];s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),at(b.__webglDepthbuffer,R,!1);else{let X=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,X,s.RENDERBUFFER,j)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ot(R,b,B){let X=n.get(R);b!==void 0&&Et(X.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&Ht(R)}function ee(R){let b=R.texture,B=n.get(R),X=n.get(b);R.addEventListener("dispose",T);let j=R.textures,Y=R.isWebGLCubeRenderTarget===!0,Tt=j.length>1;if(Tt||(X.__webglTexture===void 0&&(X.__webglTexture=s.createTexture()),X.__version=b.version,o.memory.textures++),Y){B.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer[dt]=[];for(let yt=0;yt<b.mipmaps.length;yt++)B.__webglFramebuffer[dt][yt]=s.createFramebuffer()}else B.__webglFramebuffer[dt]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer=[];for(let dt=0;dt<b.mipmaps.length;dt++)B.__webglFramebuffer[dt]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(Tt)for(let dt=0,yt=j.length;dt<yt;dt++){let Qt=n.get(j[dt]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=s.createTexture(),o.memory.textures++)}if(R.samples>0&&Mt(R)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let dt=0;dt<j.length;dt++){let yt=j[dt];B.__webglColorRenderbuffer[dt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[dt]);let Qt=r.convert(yt.format,yt.colorSpace),nt=r.convert(yt.type),bt=x(yt.internalFormat,Qt,nt,yt.colorSpace,R.isXRRenderTarget===!0),Ft=et(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ft,bt,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,B.__webglColorRenderbuffer[dt])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),at(B.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Y){e.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture),Wt(s.TEXTURE_CUBE_MAP,b);for(let dt=0;dt<6;dt++)if(b.mipmaps&&b.mipmaps.length>0)for(let yt=0;yt<b.mipmaps.length;yt++)Et(B.__webglFramebuffer[dt][yt],R,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,yt);else Et(B.__webglFramebuffer[dt],R,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);g(b)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let dt=0,yt=j.length;dt<yt;dt++){let Qt=j[dt],nt=n.get(Qt);e.bindTexture(s.TEXTURE_2D,nt.__webglTexture),Wt(s.TEXTURE_2D,Qt),Et(B.__webglFramebuffer,R,Qt,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,0),g(Qt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let dt=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(dt=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(dt,X.__webglTexture),Wt(dt,b),b.mipmaps&&b.mipmaps.length>0)for(let yt=0;yt<b.mipmaps.length;yt++)Et(B.__webglFramebuffer[yt],R,b,s.COLOR_ATTACHMENT0,dt,yt);else Et(B.__webglFramebuffer,R,b,s.COLOR_ATTACHMENT0,dt,0);g(b)&&p(dt),e.unbindTexture()}R.depthBuffer&&Ht(R)}function Q(R){let b=R.textures;for(let B=0,X=b.length;B<X;B++){let j=b[B];if(g(j)){let Y=y(R),Tt=n.get(j).__webglTexture;e.bindTexture(Y,Tt),p(Y),e.unbindTexture()}}}let st=[],I=[];function Pt(R){if(R.samples>0){if(Mt(R)===!1){let b=R.textures,B=R.width,X=R.height,j=s.COLOR_BUFFER_BIT,Y=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Tt=n.get(R),dt=b.length>1;if(dt)for(let yt=0;yt<b.length;yt++)e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let yt=0;yt<b.length;yt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),dt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Tt.__webglColorRenderbuffer[yt]);let Qt=n.get(b[yt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Qt,0)}s.blitFramebuffer(0,0,B,X,0,0,B,X,j,s.NEAREST),l===!0&&(st.length=0,I.length=0,st.push(s.COLOR_ATTACHMENT0+yt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(st.push(Y),I.push(Y),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,I)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,st))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),dt)for(let yt=0;yt<b.length;yt++){e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,Tt.__webglColorRenderbuffer[yt]);let Qt=n.get(b[yt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.TEXTURE_2D,Qt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let b=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function et(R){return Math.min(i.maxSamples,R.samples)}function Mt(R){let b=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function lt(R){let b=o.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function Nt(R,b){let B=R.colorSpace,X=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||B!==xi&&B!==ai&&(jt.getTransfer(B)===ce?(X!==Oe||j!==dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),b}function _t(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=F,this.setTexture2D=J,this.setTexture2DArray=V,this.setTexture3D=it,this.setTextureCube=G,this.rebindTextures=Ot,this.setupRenderTarget=ee,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=Mt}function Wm(s,t){function e(n,i=ai){let r,o=jt.getTransfer(i);if(n===dn)return s.UNSIGNED_BYTE;if(n===Ic)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Dc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===yd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===xd)return s.BYTE;if(n===_d)return s.SHORT;if(n===hr)return s.UNSIGNED_SHORT;if(n===Pc)return s.INT;if(n===Dn)return s.UNSIGNED_INT;if(n===on)return s.FLOAT;if(n===Fn)return s.HALF_FLOAT;if(n===Md)return s.ALPHA;if(n===bd)return s.RGB;if(n===Oe)return s.RGBA;if(n===wd)return s.LUMINANCE;if(n===Sd)return s.LUMINANCE_ALPHA;if(n===ds)return s.DEPTH_COMPONENT;if(n===vs)return s.DEPTH_STENCIL;if(n===Ls)return s.RED;if(n===ko)return s.RED_INTEGER;if(n===Ho)return s.RG;if(n===Lc)return s.RG_INTEGER;if(n===Uc)return s.RGBA_INTEGER;if(n===Kr||n===Qr||n===jr||n===to)if(o===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ka||n===Qa||n===ja||n===tl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ka)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ja)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===el||n===nl||n===il)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===el||n===nl)return o===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===il)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===sl||n===rl||n===ol||n===al||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===vl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ol)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===al)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ll)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===cl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ul)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===dl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ml)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===eo||n===xl||n===_l)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===eo)return o===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ed||n===yl||n===Ml||n===bl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===eo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===yl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ml)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Rl=class extends Ee{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Vn=class extends ie{constructor(){super(),this.isGroup=!0,this.type="Group"}},P1={type:"move"},io=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(P1)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Vn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},I1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,D1=`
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

}`,du=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new Ae,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new fe({vertexShader:I1,fragmentShader:D1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new Ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fu=class extends Mn{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,v=new du,g=e.getContextAttributes(),p=null,y=null,x=[],_=[],P=new q,S=null,T=new Ee;T.viewport=new Jt;let C=new Ee;C.viewport=new Jt;let w=[T,C],M=new Rl,D=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let rt=x[Z];return rt===void 0&&(rt=new io,x[Z]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(Z){let rt=x[Z];return rt===void 0&&(rt=new io,x[Z]=rt),rt.getGripSpace()},this.getHand=function(Z){let rt=x[Z];return rt===void 0&&(rt=new io,x[Z]=rt),rt.getHandSpace()};function O(Z){let rt=_.indexOf(Z.inputSource);if(rt===-1)return;let Et=x[rt];Et!==void 0&&(Et.update(Z.inputSource,Z.frame,c||o),Et.dispatchEvent({type:Z.type,data:Z.inputSource}))}function H(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",J);for(let Z=0;Z<x.length;Z++){let rt=_[Z];rt!==null&&(_[Z]=null,x[Z].disconnect(rt))}D=null,F=null,v.reset(),t.setRenderTarget(p),f=null,d=null,u=null,i=null,y=null,se.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",H),i.addEventListener("inputsourceschange",J),g.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(P),i.renderState.layers===void 0){let rt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,rt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Qe(f.framebufferWidth,f.framebufferHeight,{format:Oe,type:dn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let rt=null,Et=null,at=null;g.depth&&(at=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=g.stencil?vs:ds,Et=g.stencil?gs:Dn);let Lt={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(Lt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Qe(d.textureWidth,d.textureHeight,{format:Oe,type:dn,depthTexture:new bs(d.textureWidth,d.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),se.setContext(i),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function J(Z){for(let rt=0;rt<Z.removed.length;rt++){let Et=Z.removed[rt],at=_.indexOf(Et);at>=0&&(_[at]=null,x[at].disconnect(Et))}for(let rt=0;rt<Z.added.length;rt++){let Et=Z.added[rt],at=_.indexOf(Et);if(at===-1){for(let Ht=0;Ht<x.length;Ht++)if(Ht>=_.length){_.push(Et),at=Ht;break}else if(_[Ht]===null){_[Ht]=Et,at=Ht;break}if(at===-1)break}let Lt=x[at];Lt&&Lt.connect(Et)}}let V=new A,it=new A;function G(Z,rt,Et){V.setFromMatrixPosition(rt.matrixWorld),it.setFromMatrixPosition(Et.matrixWorld);let at=V.distanceTo(it),Lt=rt.projectionMatrix.elements,Ht=Et.projectionMatrix.elements,Ot=Lt[14]/(Lt[10]-1),ee=Lt[14]/(Lt[10]+1),Q=(Lt[9]+1)/Lt[5],st=(Lt[9]-1)/Lt[5],I=(Lt[8]-1)/Lt[0],Pt=(Ht[8]+1)/Ht[0],et=Ot*I,Mt=Ot*Pt,lt=at/(-I+Pt),Nt=lt*-I;if(rt.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Nt),Z.translateZ(lt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Lt[10]===-1)Z.projectionMatrix.copy(rt.projectionMatrix),Z.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{let _t=Ot+lt,R=ee+lt,b=et-Nt,B=Mt+(at-Nt),X=Q*ee/R*_t,j=st*ee/R*_t;Z.projectionMatrix.makePerspective(b,B,X,j,_t,R),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ct(Z,rt){rt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(rt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let rt=Z.near,Et=Z.far;v.texture!==null&&(v.depthNear>0&&(rt=v.depthNear),v.depthFar>0&&(Et=v.depthFar)),M.near=C.near=T.near=rt,M.far=C.far=T.far=Et,(D!==M.near||F!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),D=M.near,F=M.far),T.layers.mask=Z.layers.mask|2,C.layers.mask=Z.layers.mask|4,M.layers.mask=T.layers.mask|C.layers.mask;let at=Z.parent,Lt=M.cameras;ct(M,at);for(let Ht=0;Ht<Lt.length;Ht++)ct(Lt[Ht],at);Lt.length===2?G(M,T,C):M.projectionMatrix.copy(T.projectionMatrix),xt(Z,M,at)};function xt(Z,rt,Et){Et===null?Z.matrix.copy(rt.matrixWorld):(Z.matrix.copy(Et.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(rt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(rt.projectionMatrix),Z.projectionMatrixInverse.copy(rt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ur*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let St=null;function Wt(Z,rt){if(h=rt.getViewerPose(c||o),m=rt,h!==null){let Et=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let at=!1;Et.length!==M.cameras.length&&(M.cameras.length=0,at=!0);for(let Ht=0;Ht<Et.length;Ht++){let Ot=Et[Ht],ee=null;if(f!==null)ee=f.getViewport(Ot);else{let st=u.getViewSubImage(d,Ot);ee=st.viewport,Ht===0&&(t.setRenderTargetTextures(y,st.colorTexture,d.ignoreDepthValues?void 0:st.depthStencilTexture),t.setRenderTarget(y))}let Q=w[Ht];Q===void 0&&(Q=new Ee,Q.layers.enable(Ht),Q.viewport=new Jt,w[Ht]=Q),Q.matrix.fromArray(Ot.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Ot.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(ee.x,ee.y,ee.width,ee.height),Ht===0&&(M.matrix.copy(Q.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),at===!0&&M.cameras.push(Q)}let Lt=i.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")){let Ht=u.getDepthInformation(Et[0]);Ht&&Ht.isValid&&Ht.texture&&v.init(t,Ht,i.renderState)}}for(let Et=0;Et<x.length;Et++){let at=_[Et],Lt=x[Et];at!==null&&Lt!==void 0&&Lt.update(at,rt,c||o)}St&&St(Z,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),m=null}let se=new zm;se.setAnimationLoop(Wt),this.setAnimationLoop=function(Z){St=Z},this.dispose=function(){}}},Ki=new Ye,L1=new Ut;function U1(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Om(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,y,x,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,y,x):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Be&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Be&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=t.get(p),x=y.envMap,_=y.envMapRotation;x&&(g.envMap.value=x,Ki.copy(_),Ki.x*=-1,Ki.y*=-1,Ki.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ki.y*=-1,Ki.z*=-1),g.envMapRotation.value.setFromMatrix4(L1.makeRotationFromEuler(Ki)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=x*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Be&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function N1(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,x){let _=x.program;n.uniformBlockBinding(y,_)}function c(y,x){let _=i[y.id];_===void 0&&(m(y),_=h(y),i[y.id]=_,y.addEventListener("dispose",g));let P=x.program;n.updateUBOMapping(y,P);let S=t.render.frame;r[y.id]!==S&&(d(y),r[y.id]=S)}function h(y){let x=u();y.__bindingPointIndex=x;let _=s.createBuffer(),P=y.__size,S=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,P,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,_),_}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let x=i[y.id],_=y.uniforms,P=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let S=0,T=_.length;S<T;S++){let C=Array.isArray(_[S])?_[S]:[_[S]];for(let w=0,M=C.length;w<M;w++){let D=C[w];if(f(D,S,w,P)===!0){let F=D.__offset,O=Array.isArray(D.value)?D.value:[D.value],H=0;for(let J=0;J<O.length;J++){let V=O[J],it=v(V);typeof V=="number"||typeof V=="boolean"?(D.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,F+H,D.__data)):V.isMatrix3?(D.__data[0]=V.elements[0],D.__data[1]=V.elements[1],D.__data[2]=V.elements[2],D.__data[3]=0,D.__data[4]=V.elements[3],D.__data[5]=V.elements[4],D.__data[6]=V.elements[5],D.__data[7]=0,D.__data[8]=V.elements[6],D.__data[9]=V.elements[7],D.__data[10]=V.elements[8],D.__data[11]=0):(V.toArray(D.__data,H),H+=it.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,F,D.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,x,_,P){let S=y.value,T=x+"_"+_;if(P[T]===void 0)return typeof S=="number"||typeof S=="boolean"?P[T]=S:P[T]=S.clone(),!0;{let C=P[T];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return P[T]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function m(y){let x=y.uniforms,_=0,P=16;for(let T=0,C=x.length;T<C;T++){let w=Array.isArray(x[T])?x[T]:[x[T]];for(let M=0,D=w.length;M<D;M++){let F=w[M],O=Array.isArray(F.value)?F.value:[F.value];for(let H=0,J=O.length;H<J;H++){let V=O[H],it=v(V),G=_%P,ct=G%it.boundary,xt=G+ct;_+=ct,xt!==0&&P-xt<it.storage&&(_+=P-xt),F.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=_,_+=it.storage}}}let S=_%P;return S>0&&(_+=P-S),y.__size=_,y.__cache={},this}function v(y){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function g(y){let x=y.target;x.removeEventListener("dispose",g);let _=o.indexOf(x.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function p(){for(let y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}var _o=class{constructor(t={}){let{canvas:e=Nm(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),v=new Int32Array(4),g=null,p=null,y=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=sn,this.toneMapping=In,this.toneMappingExposure=1;let _=this,P=!1,S=0,T=0,C=null,w=-1,M=null,D=new Jt,F=new Jt,O=null,H=new ut(0),J=0,V=e.width,it=e.height,G=1,ct=null,xt=null,St=new Jt(0,0,V,it),Wt=new Jt(0,0,V,it),se=!1,Z=new Ms,rt=!1,Et=!1,at=new Ut,Lt=new Ut,Ht=new A,Ot=new Jt,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Q=!1;function st(){return C===null?G:1}let I=n;function Pt(E,U){return e.getContext(E,U)}try{let E={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),I===null){let U="webgl2";if(I=Pt(U,E),I===null)throw Pt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let et,Mt,lt,Nt,_t,R,b,B,X,j,Y,Tt,dt,yt,Qt,nt,bt,Ft,zt,wt,te,Zt,ue,L;function ft(){et=new Z_(I),et.init(),Zt=new Wm(I,et),Mt=new V_(I,et,t,Zt),lt=new w1(I,et),Mt.reverseDepthBuffer&&d&&lt.buffers.depth.setReversed(!0),Nt=new K_(I),_t=new h1,R=new C1(I,et,lt,_t,Mt,Zt,Nt),b=new W_(_),B=new Y_(_),X=new sv(I),ue=new k_(I,X),j=new $_(I,X,Nt,ue),Y=new j_(I,j,X,Nt),zt=new Q_(I,Mt,R),nt=new G_(_t),Tt=new c1(_,b,B,et,Mt,ue,nt),dt=new U1(_,_t),yt=new d1,Qt=new x1(et),Ft=new z_(_,b,B,lt,Y,f,l),bt=new M1(_,Y,Mt),L=new N1(I,Nt,Mt,lt),wt=new H_(I,et,Nt),te=new J_(I,et,Nt),Nt.programs=Tt.programs,_.capabilities=Mt,_.extensions=et,_.properties=_t,_.renderLists=yt,_.shadowMap=bt,_.state=lt,_.info=Nt}ft();let W=new fu(_,I);this.xr=W,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let E=et.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=et.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(E){E!==void 0&&(G=E,this.setSize(V,it,!1))},this.getSize=function(E){return E.set(V,it)},this.setSize=function(E,U,z=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=E,it=U,e.width=Math.floor(E*G),e.height=Math.floor(U*G),z===!0&&(e.style.width=E+"px",e.style.height=U+"px"),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(V*G,it*G).floor()},this.setDrawingBufferSize=function(E,U,z){V=E,it=U,G=z,e.width=Math.floor(E*z),e.height=Math.floor(U*z),this.setViewport(0,0,E,U)},this.getCurrentViewport=function(E){return E.copy(D)},this.getViewport=function(E){return E.copy(St)},this.setViewport=function(E,U,z,k){E.isVector4?St.set(E.x,E.y,E.z,E.w):St.set(E,U,z,k),lt.viewport(D.copy(St).multiplyScalar(G).round())},this.getScissor=function(E){return E.copy(Wt)},this.setScissor=function(E,U,z,k){E.isVector4?Wt.set(E.x,E.y,E.z,E.w):Wt.set(E,U,z,k),lt.scissor(F.copy(Wt).multiplyScalar(G).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(E){lt.setScissorTest(se=E)},this.setOpaqueSort=function(E){ct=E},this.setTransparentSort=function(E){xt=E},this.getClearColor=function(E){return E.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor.apply(Ft,arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha.apply(Ft,arguments)},this.clear=function(E=!0,U=!0,z=!0){let k=0;if(E){let N=!1;if(C!==null){let ot=C.texture.format;N=ot===Uc||ot===Lc||ot===ko}if(N){let ot=C.texture.type,gt=ot===dn||ot===Dn||ot===hr||ot===gs||ot===Ic||ot===Dc,At=Ft.getClearColor(),Rt=Ft.getClearAlpha(),Vt=At.r,Yt=At.g,Ct=At.b;gt?(m[0]=Vt,m[1]=Yt,m[2]=Ct,m[3]=Rt,I.clearBufferuiv(I.COLOR,0,m)):(v[0]=Vt,v[1]=Yt,v[2]=Ct,v[3]=Rt,I.clearBufferiv(I.COLOR,0,v))}else k|=I.COLOR_BUFFER_BIT}U&&(k|=I.DEPTH_BUFFER_BIT),z&&(k|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),yt.dispose(),Qt.dispose(),_t.dispose(),b.dispose(),B.dispose(),Y.dispose(),ue.dispose(),L.dispose(),Tt.dispose(),W.dispose(),W.removeEventListener("sessionstart",of),W.removeEventListener("sessionend",af),qi.stop()};function K(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let E=Nt.autoReset,U=bt.enabled,z=bt.autoUpdate,k=bt.needsUpdate,N=bt.type;ft(),Nt.autoReset=E,bt.enabled=U,bt.autoUpdate=z,bt.needsUpdate=k,bt.type=N}function mt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Xt(E){let U=E.target;U.removeEventListener("dispose",Xt),Me(U)}function Me(E){Ve(E),_t.remove(E)}function Ve(E){let U=_t.get(E).programs;U!==void 0&&(U.forEach(function(z){Tt.releaseProgram(z)}),E.isShaderMaterial&&Tt.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,z,k,N,ot){U===null&&(U=ee);let gt=N.isMesh&&N.matrixWorld.determinant()<0,At=P0(E,U,z,k,N);lt.setMaterial(k,gt);let Rt=z.index,Vt=1;if(k.wireframe===!0){if(Rt=j.getWireframeAttribute(z),Rt===void 0)return;Vt=2}let Yt=z.drawRange,Ct=z.attributes.position,ne=Yt.start*Vt,de=(Yt.start+Yt.count)*Vt;ot!==null&&(ne=Math.max(ne,ot.start*Vt),de=Math.min(de,(ot.start+ot.count)*Vt)),Rt!==null?(ne=Math.max(ne,0),de=Math.min(de,Rt.count)):Ct!=null&&(ne=Math.max(ne,0),de=Math.min(de,Ct.count));let pe=de-ne;if(pe<0||pe===1/0)return;ue.setup(N,k,At,z,Rt);let tn,re=wt;if(Rt!==null&&(tn=X.get(Rt),re=te,re.setIndex(tn)),N.isMesh)k.wireframe===!0?(lt.setLineWidth(k.wireframeLinewidth*st()),re.setMode(I.LINES)):re.setMode(I.TRIANGLES);else if(N.isLine){let It=k.linewidth;It===void 0&&(It=1),lt.setLineWidth(It*st()),N.isLineSegments?re.setMode(I.LINES):N.isLineLoop?re.setMode(I.LINE_LOOP):re.setMode(I.LINE_STRIP)}else N.isPoints?re.setMode(I.POINTS):N.isSprite&&re.setMode(I.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)re.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))re.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let It=N._multiDrawStarts,ti=N._multiDrawCounts,oe=N._multiDrawCount,En=Rt?X.get(Rt).bytesPerElement:1,Bs=_t.get(k).currentProgram.getUniforms();for(let ln=0;ln<oe;ln++)Bs.setValue(I,"_gl_DrawID",ln),re.render(It[ln]/En,ti[ln])}else if(N.isInstancedMesh)re.renderInstances(ne,pe,N.count);else if(z.isInstancedBufferGeometry){let It=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,ti=Math.min(z.instanceCount,It);re.renderInstances(ne,pe,ti)}else re.render(ne,pe)};function le(E,U,z){E.transparent===!0&&E.side===Xe&&E.forceSinglePass===!1?(E.side=Be,E.needsUpdate=!0,Jo(E,U,z),E.side=fi,E.needsUpdate=!0,Jo(E,U,z),E.side=Xe):Jo(E,U,z)}this.compile=function(E,U,z=null){z===null&&(z=E),p=Qt.get(z),p.init(U),x.push(p),z.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),E!==z&&E.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();let k=new Set;return E.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let ot=N.material;if(ot)if(Array.isArray(ot))for(let gt=0;gt<ot.length;gt++){let At=ot[gt];le(At,z,N),k.add(At)}else le(ot,z,N),k.add(ot)}),x.pop(),p=null,k},this.compileAsync=function(E,U,z=null){let k=this.compile(E,U,z);return new Promise(N=>{function ot(){if(k.forEach(function(gt){_t.get(gt).currentProgram.isReady()&&k.delete(gt)}),k.size===0){N(E);return}setTimeout(ot,10)}et.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let Sn=null;function jn(E){Sn&&Sn(E)}function of(){qi.stop()}function af(){qi.start()}let qi=new zm;qi.setAnimationLoop(jn),typeof self<"u"&&qi.setContext(self),this.setAnimationLoop=function(E){Sn=E,W.setAnimationLoop(E),E===null?qi.stop():qi.start()},W.addEventListener("sessionstart",of),W.addEventListener("sessionend",af),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(U),U=W.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,U,C),p=Qt.get(E,x.length),p.init(U),x.push(p),Lt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Z.setFromProjectionMatrix(Lt),Et=this.localClippingEnabled,rt=nt.init(this.clippingPlanes,Et),g=yt.get(E,y.length),g.init(),y.push(g),W.enabled===!0&&W.isPresenting===!0){let ot=_.xr.getDepthSensingMesh();ot!==null&&ih(ot,U,-1/0,_.sortObjects)}ih(E,U,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(ct,xt),Q=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,Q&&Ft.addToRenderList(g,E),this.info.render.frame++,rt===!0&&nt.beginShadows();let z=p.state.shadowsArray;bt.render(z,E,U),rt===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();let k=g.opaque,N=g.transmissive;if(p.setupLights(),U.isArrayCamera){let ot=U.cameras;if(N.length>0)for(let gt=0,At=ot.length;gt<At;gt++){let Rt=ot[gt];cf(k,N,E,Rt)}Q&&Ft.render(E);for(let gt=0,At=ot.length;gt<At;gt++){let Rt=ot[gt];lf(g,E,Rt,Rt.viewport)}}else N.length>0&&cf(k,N,E,U),Q&&Ft.render(E),lf(g,E,U);C!==null&&(R.updateMultisampleRenderTarget(C),R.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(_,E,U),ue.resetDefaultState(),w=-1,M=null,x.pop(),x.length>0?(p=x[x.length-1],rt===!0&&nt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function ih(E,U,z,k){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Z.intersectsSprite(E)){k&&Ot.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Lt);let gt=Y.update(E),At=E.material;At.visible&&g.push(E,gt,At,z,Ot.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Z.intersectsObject(E))){let gt=Y.update(E),At=E.material;if(k&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ot.copy(E.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Ot.copy(gt.boundingSphere.center)),Ot.applyMatrix4(E.matrixWorld).applyMatrix4(Lt)),Array.isArray(At)){let Rt=gt.groups;for(let Vt=0,Yt=Rt.length;Vt<Yt;Vt++){let Ct=Rt[Vt],ne=At[Ct.materialIndex];ne&&ne.visible&&g.push(E,gt,ne,z,Ot.z,Ct)}}else At.visible&&g.push(E,gt,At,z,Ot.z,null)}}let ot=E.children;for(let gt=0,At=ot.length;gt<At;gt++)ih(ot[gt],U,z,k)}function lf(E,U,z,k){let N=E.opaque,ot=E.transmissive,gt=E.transparent;p.setupLightsView(z),rt===!0&&nt.setGlobalState(_.clippingPlanes,z),k&&lt.viewport(D.copy(k)),N.length>0&&$o(N,U,z),ot.length>0&&$o(ot,U,z),gt.length>0&&$o(gt,U,z),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function cf(E,U,z,k){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[k.id]===void 0&&(p.state.transmissionRenderTarget[k.id]=new Qe(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?Fn:dn,minFilter:yn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:jt.workingColorSpace}));let ot=p.state.transmissionRenderTarget[k.id],gt=k.viewport||D;ot.setSize(gt.z,gt.w);let At=_.getRenderTarget();_.setRenderTarget(ot),_.getClearColor(H),J=_.getClearAlpha(),J<1&&_.setClearColor(16777215,.5),_.clear(),Q&&Ft.render(z);let Rt=_.toneMapping;_.toneMapping=In;let Vt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),p.setupLightsView(k),rt===!0&&nt.setGlobalState(_.clippingPlanes,k),$o(E,z,k),R.updateMultisampleRenderTarget(ot),R.updateRenderTargetMipmap(ot),et.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let Ct=0,ne=U.length;Ct<ne;Ct++){let de=U[Ct],pe=de.object,tn=de.geometry,re=de.material,It=de.group;if(re.side===Xe&&pe.layers.test(k.layers)){let ti=re.side;re.side=Be,re.needsUpdate=!0,hf(pe,z,k,tn,re,It),re.side=ti,re.needsUpdate=!0,Yt=!0}}Yt===!0&&(R.updateMultisampleRenderTarget(ot),R.updateRenderTargetMipmap(ot))}_.setRenderTarget(At),_.setClearColor(H,J),Vt!==void 0&&(k.viewport=Vt),_.toneMapping=Rt}function $o(E,U,z){let k=U.isScene===!0?U.overrideMaterial:null;for(let N=0,ot=E.length;N<ot;N++){let gt=E[N],At=gt.object,Rt=gt.geometry,Vt=k===null?gt.material:k,Yt=gt.group;At.layers.test(z.layers)&&hf(At,U,z,Rt,Vt,Yt)}}function hf(E,U,z,k,N,ot){E.onBeforeRender(_,U,z,k,N,ot),E.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),N.onBeforeRender(_,U,z,k,E,ot),N.transparent===!0&&N.side===Xe&&N.forceSinglePass===!1?(N.side=Be,N.needsUpdate=!0,_.renderBufferDirect(z,U,k,N,E,ot),N.side=fi,N.needsUpdate=!0,_.renderBufferDirect(z,U,k,N,E,ot),N.side=Xe):_.renderBufferDirect(z,U,k,N,E,ot),E.onAfterRender(_,U,z,k,N,ot)}function Jo(E,U,z){U.isScene!==!0&&(U=ee);let k=_t.get(E),N=p.state.lights,ot=p.state.shadowsArray,gt=N.state.version,At=Tt.getParameters(E,N.state,ot,U,z),Rt=Tt.getProgramCacheKey(At),Vt=k.programs;k.environment=E.isMeshStandardMaterial?U.environment:null,k.fog=U.fog,k.envMap=(E.isMeshStandardMaterial?B:b).get(E.envMap||k.environment),k.envMapRotation=k.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,Vt===void 0&&(E.addEventListener("dispose",Xt),Vt=new Map,k.programs=Vt);let Yt=Vt.get(Rt);if(Yt!==void 0){if(k.currentProgram===Yt&&k.lightsStateVersion===gt)return df(E,At),Yt}else At.uniforms=Tt.getUniforms(E),E.onBeforeCompile(At,_),Yt=Tt.acquireProgram(At,Rt),Vt.set(Rt,Yt),k.uniforms=At.uniforms;let Ct=k.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ct.clippingPlanes=nt.uniform),df(E,At),k.needsLights=D0(E),k.lightsStateVersion=gt,k.needsLights&&(Ct.ambientLightColor.value=N.state.ambient,Ct.lightProbe.value=N.state.probe,Ct.directionalLights.value=N.state.directional,Ct.directionalLightShadows.value=N.state.directionalShadow,Ct.spotLights.value=N.state.spot,Ct.spotLightShadows.value=N.state.spotShadow,Ct.rectAreaLights.value=N.state.rectArea,Ct.ltc_1.value=N.state.rectAreaLTC1,Ct.ltc_2.value=N.state.rectAreaLTC2,Ct.pointLights.value=N.state.point,Ct.pointLightShadows.value=N.state.pointShadow,Ct.hemisphereLights.value=N.state.hemi,Ct.directionalShadowMap.value=N.state.directionalShadowMap,Ct.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Ct.spotShadowMap.value=N.state.spotShadowMap,Ct.spotLightMatrix.value=N.state.spotLightMatrix,Ct.spotLightMap.value=N.state.spotLightMap,Ct.pointShadowMap.value=N.state.pointShadowMap,Ct.pointShadowMatrix.value=N.state.pointShadowMatrix),k.currentProgram=Yt,k.uniformsList=null,Yt}function uf(E){if(E.uniformsList===null){let U=E.currentProgram.getUniforms();E.uniformsList=cr.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function df(E,U){let z=_t.get(E);z.outputColorSpace=U.outputColorSpace,z.batching=U.batching,z.batchingColor=U.batchingColor,z.instancing=U.instancing,z.instancingColor=U.instancingColor,z.instancingMorph=U.instancingMorph,z.skinning=U.skinning,z.morphTargets=U.morphTargets,z.morphNormals=U.morphNormals,z.morphColors=U.morphColors,z.morphTargetsCount=U.morphTargetsCount,z.numClippingPlanes=U.numClippingPlanes,z.numIntersection=U.numClipIntersection,z.vertexAlphas=U.vertexAlphas,z.vertexTangents=U.vertexTangents,z.toneMapping=U.toneMapping}function P0(E,U,z,k,N){U.isScene!==!0&&(U=ee),R.resetTextureUnits();let ot=U.fog,gt=k.isMeshStandardMaterial?U.environment:null,At=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:xi,Rt=(k.isMeshStandardMaterial?B:b).get(k.envMap||gt),Vt=k.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Yt=!!z.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Ct=!!z.morphAttributes.position,ne=!!z.morphAttributes.normal,de=!!z.morphAttributes.color,pe=In;k.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(pe=_.toneMapping);let tn=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,re=tn!==void 0?tn.length:0,It=_t.get(k),ti=p.state.lights;if(rt===!0&&(Et===!0||E!==M)){let vn=E===M&&k.id===w;nt.setState(k,E,vn)}let oe=!1;k.version===It.__version?(It.needsLights&&It.lightsStateVersion!==ti.state.version||It.outputColorSpace!==At||N.isBatchedMesh&&It.batching===!1||!N.isBatchedMesh&&It.batching===!0||N.isBatchedMesh&&It.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&It.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&It.instancing===!1||!N.isInstancedMesh&&It.instancing===!0||N.isSkinnedMesh&&It.skinning===!1||!N.isSkinnedMesh&&It.skinning===!0||N.isInstancedMesh&&It.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&It.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&It.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&It.instancingMorph===!1&&N.morphTexture!==null||It.envMap!==Rt||k.fog===!0&&It.fog!==ot||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==nt.numPlanes||It.numIntersection!==nt.numIntersection)||It.vertexAlphas!==Vt||It.vertexTangents!==Yt||It.morphTargets!==Ct||It.morphNormals!==ne||It.morphColors!==de||It.toneMapping!==pe||It.morphTargetsCount!==re)&&(oe=!0):(oe=!0,It.__version=k.version);let En=It.currentProgram;oe===!0&&(En=Jo(k,U,N));let Bs=!1,ln=!1,Lr=!1,me=En.getUniforms(),On=It.uniforms;if(lt.useProgram(En.program)&&(Bs=!0,ln=!0,Lr=!0),k.id!==w&&(w=k.id,ln=!0),Bs||M!==E){lt.buffers.depth.getReversed()?(at.copy(E.projectionMatrix),Bg(at),zg(at),me.setValue(I,"projectionMatrix",at)):me.setValue(I,"projectionMatrix",E.projectionMatrix),me.setValue(I,"viewMatrix",E.matrixWorldInverse);let wi=me.map.cameraPosition;wi!==void 0&&wi.setValue(I,Ht.setFromMatrixPosition(E.matrixWorld)),Mt.logarithmicDepthBuffer&&me.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&me.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,ln=!0,Lr=!0)}if(N.isSkinnedMesh){me.setOptional(I,N,"bindMatrix"),me.setOptional(I,N,"bindMatrixInverse");let vn=N.skeleton;vn&&(vn.boneTexture===null&&vn.computeBoneTexture(),me.setValue(I,"boneTexture",vn.boneTexture,R))}N.isBatchedMesh&&(me.setOptional(I,N,"batchingTexture"),me.setValue(I,"batchingTexture",N._matricesTexture,R),me.setOptional(I,N,"batchingIdTexture"),me.setValue(I,"batchingIdTexture",N._indirectTexture,R),me.setOptional(I,N,"batchingColorTexture"),N._colorsTexture!==null&&me.setValue(I,"batchingColorTexture",N._colorsTexture,R));let Ur=z.morphAttributes;if((Ur.position!==void 0||Ur.normal!==void 0||Ur.color!==void 0)&&zt.update(N,z,En),(ln||It.receiveShadow!==N.receiveShadow)&&(It.receiveShadow=N.receiveShadow,me.setValue(I,"receiveShadow",N.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(On.envMap.value=Rt,On.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&U.environment!==null&&(On.envMapIntensity.value=U.environmentIntensity),ln&&(me.setValue(I,"toneMappingExposure",_.toneMappingExposure),It.needsLights&&I0(On,Lr),ot&&k.fog===!0&&dt.refreshFogUniforms(On,ot),dt.refreshMaterialUniforms(On,k,G,it,p.state.transmissionRenderTarget[E.id]),cr.upload(I,uf(It),On,R)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(cr.upload(I,uf(It),On,R),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&me.setValue(I,"center",N.center),me.setValue(I,"modelViewMatrix",N.modelViewMatrix),me.setValue(I,"normalMatrix",N.normalMatrix),me.setValue(I,"modelMatrix",N.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){let vn=k.uniformsGroups;for(let wi=0,Si=vn.length;wi<Si;wi++){let ff=vn[wi];L.update(ff,En),L.bind(ff,En)}}return En}function I0(E,U){E.ambientLightColor.needsUpdate=U,E.lightProbe.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function D0(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,U,z){_t.get(E.texture).__webglTexture=U,_t.get(E.depthTexture).__webglTexture=z;let k=_t.get(E);k.__hasExternalTextures=!0,k.__autoAllocateDepthBuffer=z===void 0,k.__autoAllocateDepthBuffer||et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),k.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,U){let z=_t.get(E);z.__webglFramebuffer=U,z.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,z=0){C=E,S=U,T=z;let k=!0,N=null,ot=!1,gt=!1;if(E){let Rt=_t.get(E);if(Rt.__useDefaultFramebuffer!==void 0)lt.bindFramebuffer(I.FRAMEBUFFER,null),k=!1;else if(Rt.__webglFramebuffer===void 0)R.setupRenderTarget(E);else if(Rt.__hasExternalTextures)R.rebindTextures(E,_t.get(E.texture).__webglTexture,_t.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ct=E.depthTexture;if(Rt.__boundDepthTexture!==Ct){if(Ct!==null&&_t.has(Ct)&&(E.width!==Ct.image.width||E.height!==Ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(E)}}let Vt=E.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(gt=!0);let Yt=_t.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Yt[U])?N=Yt[U][z]:N=Yt[U],ot=!0):E.samples>0&&R.useMultisampledRTT(E)===!1?N=_t.get(E).__webglMultisampledFramebuffer:Array.isArray(Yt)?N=Yt[z]:N=Yt,D.copy(E.viewport),F.copy(E.scissor),O=E.scissorTest}else D.copy(St).multiplyScalar(G).floor(),F.copy(Wt).multiplyScalar(G).floor(),O=se;if(lt.bindFramebuffer(I.FRAMEBUFFER,N)&&k&&lt.drawBuffers(E,N),lt.viewport(D),lt.scissor(F),lt.setScissorTest(O),ot){let Rt=_t.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+U,Rt.__webglTexture,z)}else if(gt){let Rt=_t.get(E.texture),Vt=U||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Rt.__webglTexture,z||0,Vt)}w=-1},this.readRenderTargetPixels=function(E,U,z,k,N,ot,gt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=_t.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&gt!==void 0&&(At=At[gt]),At){lt.bindFramebuffer(I.FRAMEBUFFER,At);try{let Rt=E.texture,Vt=Rt.format,Yt=Rt.type;if(!Mt.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Mt.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-k&&z>=0&&z<=E.height-N&&I.readPixels(U,z,k,N,Zt.convert(Vt),Zt.convert(Yt),ot)}finally{let Rt=C!==null?_t.get(C).__webglFramebuffer:null;lt.bindFramebuffer(I.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(E,U,z,k,N,ot,gt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=_t.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&gt!==void 0&&(At=At[gt]),At){let Rt=E.texture,Vt=Rt.format,Yt=Rt.type;if(!Mt.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Mt.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=E.width-k&&z>=0&&z<=E.height-N){lt.bindFramebuffer(I.FRAMEBUFFER,At);let Ct=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ct),I.bufferData(I.PIXEL_PACK_BUFFER,ot.byteLength,I.STREAM_READ),I.readPixels(U,z,k,N,Zt.convert(Vt),Zt.convert(Yt),0);let ne=C!==null?_t.get(C).__webglFramebuffer:null;lt.bindFramebuffer(I.FRAMEBUFFER,ne);let de=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Og(I,de,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ct),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ot),I.deleteBuffer(Ct),I.deleteSync(de),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,U=null,z=0){E.isTexture!==!0&&(Yr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,E=arguments[1]);let k=Math.pow(2,-z),N=Math.floor(E.image.width*k),ot=Math.floor(E.image.height*k),gt=U!==null?U.x:0,At=U!==null?U.y:0;R.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,z,0,0,gt,At,N,ot),lt.unbindTexture()},this.copyTextureToTexture=function(E,U,z=null,k=null,N=0){E.isTexture!==!0&&(Yr("WebGLRenderer: copyTextureToTexture function signature has changed."),k=arguments[0]||null,E=arguments[1],U=arguments[2],N=arguments[3]||0,z=null);let ot,gt,At,Rt,Vt,Yt,Ct,ne,de,pe=E.isCompressedTexture?E.mipmaps[N]:E.image;z!==null?(ot=z.max.x-z.min.x,gt=z.max.y-z.min.y,At=z.isBox3?z.max.z-z.min.z:1,Rt=z.min.x,Vt=z.min.y,Yt=z.isBox3?z.min.z:0):(ot=pe.width,gt=pe.height,At=pe.depth||1,Rt=0,Vt=0,Yt=0),k!==null?(Ct=k.x,ne=k.y,de=k.z):(Ct=0,ne=0,de=0);let tn=Zt.convert(U.format),re=Zt.convert(U.type),It;U.isData3DTexture?(R.setTexture3D(U,0),It=I.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(R.setTexture2DArray(U,0),It=I.TEXTURE_2D_ARRAY):(R.setTexture2D(U,0),It=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,U.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,U.unpackAlignment);let ti=I.getParameter(I.UNPACK_ROW_LENGTH),oe=I.getParameter(I.UNPACK_IMAGE_HEIGHT),En=I.getParameter(I.UNPACK_SKIP_PIXELS),Bs=I.getParameter(I.UNPACK_SKIP_ROWS),ln=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,pe.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,pe.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Rt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Vt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Yt);let Lr=E.isDataArrayTexture||E.isData3DTexture,me=U.isDataArrayTexture||U.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let On=_t.get(E),Ur=_t.get(U),vn=_t.get(On.__renderTarget),wi=_t.get(Ur.__renderTarget);lt.bindFramebuffer(I.READ_FRAMEBUFFER,vn.__webglFramebuffer),lt.bindFramebuffer(I.DRAW_FRAMEBUFFER,wi.__webglFramebuffer);for(let Si=0;Si<At;Si++)Lr&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,_t.get(E).__webglTexture,N,Yt+Si),E.isDepthTexture?(me&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,_t.get(U).__webglTexture,N,de+Si),I.blitFramebuffer(Rt,Vt,ot,gt,Ct,ne,ot,gt,I.DEPTH_BUFFER_BIT,I.NEAREST)):me?I.copyTexSubImage3D(It,N,Ct,ne,de+Si,Rt,Vt,ot,gt):I.copyTexSubImage2D(It,N,Ct,ne,de+Si,Rt,Vt,ot,gt);lt.bindFramebuffer(I.READ_FRAMEBUFFER,null),lt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else me?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(It,N,Ct,ne,de,ot,gt,At,tn,re,pe.data):U.isCompressedArrayTexture?I.compressedTexSubImage3D(It,N,Ct,ne,de,ot,gt,At,tn,pe.data):I.texSubImage3D(It,N,Ct,ne,de,ot,gt,At,tn,re,pe):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,N,Ct,ne,ot,gt,tn,re,pe.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,N,Ct,ne,pe.width,pe.height,tn,pe.data):I.texSubImage2D(I.TEXTURE_2D,N,Ct,ne,ot,gt,tn,re,pe);I.pixelStorei(I.UNPACK_ROW_LENGTH,ti),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,oe),I.pixelStorei(I.UNPACK_SKIP_PIXELS,En),I.pixelStorei(I.UNPACK_SKIP_ROWS,Bs),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ln),N===0&&U.generateMipmaps&&I.generateMipmap(It),lt.unbindTexture()},this.copyTextureToTexture3D=function(E,U,z=null,k=null,N=0){return E.isTexture!==!0&&(Yr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,k=arguments[1]||null,E=arguments[2],U=arguments[3],N=arguments[4]||0),Yr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,U,z,k,N)},this.initRenderTarget=function(E){_t.get(E).__webglFramebuffer===void 0&&R.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?R.setTextureCube(E,0):E.isData3DTexture?R.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?R.setTexture2DArray(E,0):R.setTexture2D(E,0),lt.unbindTexture()},this.resetState=function(){S=0,T=0,C=null,lt.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}},Cl=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ut(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Pl=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ut(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Fi=class extends ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ye,this.environmentIntensity=1,this.environmentRotation=new Ye,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},gr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=uo,this.updateRanges=[],this.version=0,this.uuid=un()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=un()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=un()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},$e=new A,je=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ke(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=qt(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=qt(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=qt(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=qt(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=qt(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ke(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ke(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ke(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ke(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=qt(e,this.array),n=qt(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=qt(e,this.array),n=qt(n,this.array),i=qt(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=qt(e,this.array),n=qt(n,this.array),i=qt(i,this.array),r=qt(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new ae(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},yo=class extends Ue{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},js,zr=new A,tr=new A,er=new A,nr=new q,kr=new q,qm=new Ut,va=new A,Hr=new A,xa=new A,sp=new q,Ph=new q,rp=new q,Il=class extends ie{constructor(t=new yo){if(super(),this.isSprite=!0,this.type="Sprite",js===void 0){js=new kt;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new gr(e,5);js.setIndex([0,1,2,0,2,3]),js.setAttribute("position",new je(n,3,0,!1)),js.setAttribute("uv",new je(n,2,3,!1))}this.geometry=js,this.material=t,this.center=new q(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),tr.setFromMatrixScale(this.matrixWorld),qm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),er.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&tr.multiplyScalar(-er.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;_a(va.set(-.5,-.5,0),er,o,tr,i,r),_a(Hr.set(.5,-.5,0),er,o,tr,i,r),_a(xa.set(.5,.5,0),er,o,tr,i,r),sp.set(0,0),Ph.set(1,0),rp.set(1,1);let a=t.ray.intersectTriangle(va,Hr,xa,!1,zr);if(a===null&&(_a(Hr.set(-.5,.5,0),er,o,tr,i,r),Ph.set(0,1),a=t.ray.intersectTriangle(va,xa,Hr,!1,zr),a===null))return;let l=t.ray.origin.distanceTo(zr);l<t.near||l>t.far||e.push({distance:l,point:zr.clone(),uv:kn.getInterpolation(zr,va,Hr,xa,sp,Ph,rp,new q),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function _a(s,t,e,n,i,r){nr.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(kr.x=r*nr.x-i*nr.y,kr.y=i*nr.x+r*nr.y):kr.copy(nr),s.copy(t),s.x+=kr.x,s.y+=kr.y,s.applyMatrix4(qm)}var ya=new A,op=new A,Dl=class extends ie{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,i=e.length;n<i;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);let i=this.levels,r;for(r=0;r<i.length&&!(e<i[r].distance);r++);return i.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let i=e.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,i;for(n=1,i=e.length;n<i;n++){let r=e[n].distance;if(e[n].object.visible&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){ya.setFromMatrixPosition(this.matrixWorld);let i=t.ray.origin.distanceTo(ya);this.getObjectForDistance(i).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){ya.setFromMatrixPosition(t.matrixWorld),op.setFromMatrixPosition(this.matrixWorld);let n=ya.distanceTo(op)/t.zoom;e[0].object.visible=!0;let i,r;for(i=1,r=e.length;i<r;i++){let o=e[i].distance;if(e[i].object.visible&&(o-=o*e[i].hysteresis),n>=o)e[i-1].object.visible=!1,e[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<r;i++)e[i].object.visible=!1}}toJSON(t){let e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let o=n[i];e.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return e}},ap=new A,lp=new Jt,cp=new Jt,F1=new A,hp=new Ut,Ma=new A,Ih=new De,up=new Ut,Dh=new Ui,Ll=class extends $t{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Zh,this.bindMatrix=new Ut,this.bindMatrixInverse=new Ut,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ze),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ma),this.boundingBox.expandByPoint(Ma)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new De),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ma),this.boundingSphere.expandByPoint(Ma)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ih.copy(this.boundingSphere),Ih.applyMatrix4(i),t.ray.intersectsSphere(Ih)!==!1&&(up.copy(i).invert(),Dh.copy(t.ray).applyMatrix4(up),!(this.boundingBox!==null&&Dh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Dh)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Jt,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Zh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Mm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;lp.fromBufferAttribute(i.attributes.skinIndex,t),cp.fromBufferAttribute(i.attributes.skinWeight,t),ap.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=cp.getComponent(r);if(o!==0){let a=lp.getComponent(r);hp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(F1.copy(ap).applyMatrix4(hp),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Mo=class extends ie{constructor(){super(),this.isBone=!0,this.type="Bone"}},Le=class extends Ae{constructor(t=null,e=1,n=1,i,r,o,a,l,c=Re,h=Re,u,d){super(null,o,a,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},dp=new Ut,O1=new Ut,Ul=class s{constructor(t=[],e=[]){this.uuid=un(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ut)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Ut;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:O1;dp.multiplyMatrices(a,e[r]),dp.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Le(e,t,t,Oe,on);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Mo),this.bones.push(o),this.boneInverses.push(new Ut().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},Oi=class extends ae{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ir=new Ut,fp=new Ut,ba=[],pp=new ze,B1=new Ut,Vr=new $t,Gr=new De,Nl=class extends $t{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Oi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,B1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ze),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ir),pp.copy(t.boundingBox).applyMatrix4(ir),this.boundingBox.union(pp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new De),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ir),Gr.copy(t.boundingSphere).applyMatrix4(ir),this.boundingSphere.union(Gr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Vr.geometry=this.geometry,Vr.material=this.material,Vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gr.copy(this.boundingSphere),Gr.applyMatrix4(n),t.ray.intersectsSphere(Gr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ir),fp.multiplyMatrices(n,ir),Vr.matrixWorld=fp,Vr.raycast(t,ba);for(let o=0,a=ba.length;o<a;o++){let l=ba[o];l.instanceId=r,l.object=this,e.push(l)}ba.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Oi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Le(new Float32Array(i*this.count),i,this.count,Ls,on));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};function Lh(s,t){return s-t}function z1(s,t){return s.z-t.z}function k1(s,t){return t.z-s.z}var pu=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,i){let r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];o.push(a),this.index++,a.start=t,a.count=e,a.z=n,a.index=i}reset(){this.list.length=0,this.index=0}},en=new Ut,H1=new ut(1,1,1),Uh=new Ms,wa=new ze,Qi=new De,Wr=new A,mp=new A,V1=new A,Nh=new pu,qe=new $t,Sa=[];function G1(s,t,e=0){let n=t.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==t.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let o=0;o<n;o++)t.setComponent(r+e,o,s.getComponent(r,o))}else t.array.set(s.array,e*n);t.needsUpdate=!0}function ji(s,t){if(s.constructor!==t.constructor){let e=Math.min(s.length,t.length);for(let n=0;n<e;n++)t[n]=s[n]}else{let e=Math.min(s.length,t.length);t.set(new s.constructor(s.buffer,0,e))}}var Fl=class extends $t{get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}constructor(t,e,n=e*2,i){super(new kt,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new Le(e,t,t,Oe,on);this._matricesTexture=n}_initIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t),n=new Le(e,t,t,ko,Dn);this._indirectTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),n=new Le(e,t,t,Oe,on);n.colorSpace=jt.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let o=t.getAttribute(r),{array:a,itemSize:l,normalized:c}=o,h=new a.constructor(n*l),u=new ae(h,l,c);e.setAttribute(r,u)}if(t.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);e.setIndex(new ae(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(!t.hasAttribute(n))throw new Error(`BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=t.getAttribute(n),r=e.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error("BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ze);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,en),this.getBoundingBoxAt(r,wa).applyMatrix4(en),t.union(wa)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new De);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,en),this.getBoundingSphereAt(r,Qi).applyMatrix4(en),t.union(Qi)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:t},i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Lh),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;en.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let o=this._colorsTexture;return o&&(H1.toArray(o.image.data,i*4),o.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let o=t.getIndex();if(o!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?o.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Lh),l=this._availableGeometryIds.shift(),r[l]=i):(l=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(l,t),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),o=e.getIndex(),a=this._geometryInfo[t];if(i&&o.count>a.reservedIndexCount||e.attributes.position.count>a.reservedVertexCount)throw new Error("BatchedMesh: Reserved space not large enough for provided geometry.");let l=a.vertexStart,c=a.reservedVertexCount;a.vertexCount=e.getAttribute("position").count;for(let h in n.attributes){let u=e.getAttribute(h),d=n.getAttribute(h);G1(u,d,l);let f=u.itemSize;for(let m=u.count,v=c;m<v;m++){let g=l+m;for(let p=0;p<f;p++)d.setComponent(g,p,0)}d.needsUpdate=!0,d.addUpdateRange(l*f,c*f)}if(i){let h=a.indexStart,u=a.reservedIndexCount;a.indexCount=e.getIndex().count;for(let d=0;d<o.count;d++)r.setX(h+d,l+o.getX(d));for(let d=o.count,f=u;d<f;d++)r.setX(h+d,l);r.needsUpdate=!0,r.addUpdateRange(h,a.reservedIndexCount)}return a.start=i?a.indexStart:a.vertexStart,a.count=i?a.indexCount:a.vertexCount,a.boundingBox=null,e.boundingBox!==null&&(a.boundingBox=e.boundingBox.clone()),a.boundingSphere=null,e.boundingSphere!==null&&(a.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].geometryIndex===t&&this.deleteInstance(i);return e[t].active=!1,this._availableGeometryIds.push(t),this._visibilityChanged=!0,this}deleteInstance(t){let e=this._instanceInfo;return t>=e.length||e[t].active===!1?this:(e[t].active=!1,this._availableInstanceIds.push(t),this._visibilityChanged=!0,this)}optimize(){let t=0,e=0,n=this._geometryInfo,i=n.map((o,a)=>a).sort((o,a)=>n[o].vertexStart-n[a].vertexStart),r=this.geometry;for(let o=0,a=n.length;o<a;o++){let l=i[o],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==e){let{indexStart:h,vertexStart:u,reservedIndexCount:d}=c,f=r.index,m=f.array,v=t-u;for(let g=h;g<h+d;g++)m[g]=m[g]+v;f.array.copyWithin(e,h,h+d),f.addUpdateRange(e,d),c.indexStart=e}e+=c.reservedIndexCount}if(c.vertexStart!==t){let{vertexStart:h,reservedVertexCount:u}=c,d=r.attributes;for(let f in d){let m=d[f],{array:v,itemSize:g}=m;v.copyWithin(t*g,h*g,(h+u)*g),m.addUpdateRange(t*g,u*g)}c.vertexStart=t}t+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart,this._nextIndexStart=r.index?c.indexStart+c.reservedIndexCount:0,this._nextVertexStart=c.vertexStart+c.reservedVertexCount}}return this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingBox===null){let r=new ze,o=n.index,a=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let h=l;o&&(h=o.getX(h)),r.expandByPoint(Wr.fromBufferAttribute(a,h))}i.boundingBox=r}return e.copy(i.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingSphere===null){let r=new De;this.getBoundingBoxAt(t,wa),wa.getCenter(r.center);let o=n.index,a=n.attributes.position,l=0;for(let c=i.start,h=i.start+i.count;c<h;c++){let u=c;o&&(u=o.getX(u)),Wr.fromBufferAttribute(a,u),l=Math.max(l,r.center.distanceToSquared(Wr))}r.radius=Math.sqrt(l),i.boundingSphere=r}return e.copy(i.boundingSphere),e}setMatrixAt(t,e){let n=this._instanceInfo,i=this._matricesTexture,r=this._matricesTexture.image.data;return t>=n.length||n[t].active===!1?this:(e.toArray(r,t*16),i.needsUpdate=!0,this)}getMatrixAt(t,e){let n=this._instanceInfo,i=this._matricesTexture.image.data;return t>=n.length||n[t].active===!1?null:e.fromArray(i,t*16)}setColorAt(t,e){this._colorsTexture===null&&this._initColorsTexture();let n=this._colorsTexture,i=this._colorsTexture.image.data,r=this._instanceInfo;return t>=r.length||r[t].active===!1?this:(e.toArray(i,t*4),n.needsUpdate=!0,this)}getColorAt(t,e){let n=this._colorsTexture.image.data,i=this._instanceInfo;return t>=i.length||i[t].active===!1?null:e.fromArray(n,t*4)}setVisibleAt(t,e){let n=this._instanceInfo;return t>=n.length||n[t].active===!1||n[t].visible===e?this:(n[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){let e=this._instanceInfo;return t>=e.length||e[t].active===!1?!1:e[t].visible}setGeometryIdAt(t,e){let n=this._instanceInfo,i=this._geometryInfo;return t>=n.length||n[t].active===!1||e>=i.length||i[e].active===!1?null:(n[t].geometryIndex=e,this)}getGeometryIdAt(t){let e=this._instanceInfo;return t>=e.length||e[t].active===!1?-1:e[t].geometryIndex}getGeometryRangeAt(t,e={}){if(t<0||t>=this._geometryCount)return null;let n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){let e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(Lh);e[e.length-1]===n.length;)n.pop(),e.pop();if(t<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let i=new Int32Array(t),r=new Int32Array(t);ji(this._multiDrawCounts,i),ji(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r,this._maxInstanceCount=t;let o=this._indirectTexture,a=this._matricesTexture,l=this._colorsTexture;o.dispose(),this._initIndirectTexture(),ji(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),ji(a.image.data,this._matricesTexture.image.data),l&&(l.dispose(),this._initColorsTexture(),ji(l.image.data,this._colorsTexture.image.data))}setGeometrySize(t,e){let n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>t)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>e)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new kt,this._initializeGeometry(r));let o=this.geometry;r.index&&ji(r.index.array,o.index.array);for(let a in r.attributes)ji(r.attributes[a].array,o.attributes[a].array)}raycast(t,e){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,o=this.geometry;qe.material=this.material,qe.geometry.index=o.index,qe.geometry.attributes=o.attributes,qe.geometry.boundingBox===null&&(qe.geometry.boundingBox=new ze),qe.geometry.boundingSphere===null&&(qe.geometry.boundingSphere=new De);for(let a=0,l=n.length;a<l;a++){if(!n[a].visible||!n[a].active)continue;let c=n[a].geometryIndex,h=i[c];qe.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(a,qe.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,qe.geometry.boundingBox),this.getBoundingSphereAt(c,qe.geometry.boundingSphere),qe.raycast(t,Sa);for(let u=0,d=Sa.length;u<d;u++){let f=Sa[u];f.object=this,f.batchId=a,e.push(f)}Sa.length=0}qe.material=null,qe.geometry.index=null,qe.geometry.attributes={},qe.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this._geometryInfo=t._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox!==null?e.boundingBox.clone():null,boundingSphere:e.boundingSphere!==null?e.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(e=>({...e})),this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._geometryCount=t._geometryCount,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){return this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this}onBeforeRender(t,e,n,i,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=i.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,l=this._instanceInfo,c=this._multiDrawStarts,h=this._multiDrawCounts,u=this._geometryInfo,d=this.perObjectFrustumCulled,f=this._indirectTexture,m=f.image.data;d&&(en.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),Uh.setFromProjectionMatrix(en,t.coordinateSystem));let v=0;if(this.sortObjects){en.copy(this.matrixWorld).invert(),Wr.setFromMatrixPosition(n.matrixWorld).applyMatrix4(en),mp.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(en);for(let y=0,x=l.length;y<x;y++)if(l[y].visible&&l[y].active){let _=l[y].geometryIndex;this.getMatrixAt(y,en),this.getBoundingSphereAt(_,Qi).applyMatrix4(en);let P=!1;if(d&&(P=!Uh.intersectsSphere(Qi)),!P){let S=u[_],T=V1.subVectors(Qi.center,Wr).dot(mp);Nh.push(S.start,S.count,T,y)}}let g=Nh.list,p=this.customSort;p===null?g.sort(r.transparent?k1:z1):p.call(this,g,n);for(let y=0,x=g.length;y<x;y++){let _=g[y];c[v]=_.start*a,h[v]=_.count,m[v]=_.index,v++}Nh.reset()}else for(let g=0,p=l.length;g<p;g++)if(l[g].visible&&l[g].active){let y=l[g].geometryIndex,x=!1;if(d&&(this.getMatrixAt(g,en),this.getBoundingSphereAt(y,Qi).applyMatrix4(en),x=!Uh.intersectsSphere(Qi)),!x){let _=u[y];c[v]=_.start*a,h[v]=_.count,m[v]=g,v++}}f.needsUpdate=!0,this._multiDrawCount=v,this._visibilityChanged=!1}onBeforeShadow(t,e,n,i,r,o){this.onBeforeRender(t,null,i,r,o)}},ke=class extends Ue{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ol=new A,Bl=new A,gp=new Ut,qr=new Ui,Ea=new De,Fh=new A,vp=new A,Xn=class extends ie{constructor(t=new kt,e=new ke){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Ol.fromBufferAttribute(e,i-1),Bl.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Ol.distanceTo(Bl);t.setAttribute("lineDistance",new pt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(i),Ea.radius+=r,t.ray.intersectsSphere(Ea)===!1)return;gp.copy(i).invert(),qr.copy(t.ray).applyMatrix4(gp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let v=f,g=m-1;v<g;v+=c){let p=h.getX(v),y=h.getX(v+1),x=Ta(this,t,qr,l,p,y);x&&e.push(x)}if(this.isLineLoop){let v=h.getX(m-1),g=h.getX(f),p=Ta(this,t,qr,l,v,g);p&&e.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let v=f,g=m-1;v<g;v+=c){let p=Ta(this,t,qr,l,v,v+1);p&&e.push(p)}if(this.isLineLoop){let v=Ta(this,t,qr,l,m-1,f);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ta(s,t,e,n,i,r){let o=s.geometry.attributes.position;if(Ol.fromBufferAttribute(o,i),Bl.fromBufferAttribute(o,r),e.distanceSqToSegment(Ol,Bl,Fh,vp)>n)return;Fh.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Fh);if(!(l<t.near||l>t.far))return{distance:l,point:vp.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var xp=new A,_p=new A,bn=class extends Xn{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)xp.fromBufferAttribute(e,i),_p.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+xp.distanceTo(_p);t.setAttribute("lineDistance",new pt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},zl=class extends Xn{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},bo=class extends Ue{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},yp=new Ut,mu=new Ui,Aa=new De,Ra=new A,kl=class extends ie{constructor(t=new kt,e=new bo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Aa.copy(n.boundingSphere),Aa.applyMatrix4(i),Aa.radius+=r,t.ray.intersectsSphere(Aa)===!1)return;yp.copy(i).invert(),mu.copy(t.ray).applyMatrix4(yp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=d,v=f;m<v;m++){let g=c.getX(m);Ra.fromBufferAttribute(u,g),Mp(Ra,g,l,i,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,v=f;m<v;m++)Ra.fromBufferAttribute(u,m),Mp(Ra,m,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Mp(s,t,e,n,i,r,o){let a=mu.distanceSqToPoint(s);if(a<e){let l=new A;mu.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var gu=class extends Ae{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isVideoTexture=!0,this.minFilter=o!==void 0?o:ge,this.magFilter=r!==void 0?r:ge,this.generateMipmaps=!1;let h=this;function u(){h.needsUpdate=!0,t.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in t&&t.requestVideoFrameCallback(u)}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}},vu=class extends Ae{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=Re,this.minFilter=Re,this.generateMipmaps=!1,this.needsUpdate=!0}},vr=class extends Ae{constructor(t,e,n,i,r,o,a,l,c,h,u,d){super(null,o,a,l,c,h,i,r,u,d),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},xu=class extends vr{constructor(t,e,n,i,r,o){super(t,e,n,r,o),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=_n,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},_u=class extends vr{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,pi),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},yu=class extends Ae{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new q:new A);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new A,i=[],r=[],o=[],a=new A,l=new Ut;for(let f=0;f<=t;f++){let m=f/t;i[f]=this.getTangentAt(m,new A)}r[0]=new A,o[0]=new A;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(we(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(we(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],f*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},xr=class extends fn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new q){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Hl=class extends xr{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Pd(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var Ca=new A,Oh=new Pd,Bh=new Pd,zh=new Pd,Vl=class extends fn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new A){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Ca.subVectors(i[0],i[1]).add(i[0]),c=Ca);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Ca.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Ca),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Oh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,v,g),Bh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,v,g),zh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(Oh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Bh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),zh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Oh.calc(l),Bh.calc(l),zh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new A().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function bp(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function W1(s,t){let e=1-s;return e*e*t}function q1(s,t){return 2*(1-s)*s*t}function X1(s,t){return s*s*t}function so(s,t,e,n){return W1(s,t)+q1(s,e)+X1(s,n)}function Y1(s,t){let e=1-s;return e*e*e*t}function Z1(s,t){let e=1-s;return 3*e*e*s*t}function $1(s,t){return 3*(1-s)*s*s*t}function J1(s,t){return s*s*s*t}function ro(s,t,e,n,i){return Y1(s,t)+Z1(s,e)+$1(s,n)+J1(s,i)}var wo=class extends fn{constructor(t=new q,e=new q,n=new q,i=new q){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new q){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ro(t,i.x,r.x,o.x,a.x),ro(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Gl=class extends fn{constructor(t=new A,e=new A,n=new A,i=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new A){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ro(t,i.x,r.x,o.x,a.x),ro(t,i.y,r.y,o.y,a.y),ro(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},So=class extends fn{constructor(t=new q,e=new q){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new q){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wl=class extends fn{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Eo=class extends fn{constructor(t=new q,e=new q,n=new q){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new q){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(so(t,i.x,r.x,o.x),so(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},To=class extends fn{constructor(t=new A,e=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new A){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(so(t,i.x,r.x,o.x),so(t,i.y,r.y,o.y),so(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ao=class extends fn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new q){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(bp(a,l.x,c.x,h.x,u.x),bp(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new q().fromArray(i))}return this}},ql=Object.freeze({__proto__:null,ArcCurve:Hl,CatmullRomCurve3:Vl,CubicBezierCurve:wo,CubicBezierCurve3:Gl,EllipseCurve:xr,LineCurve:So,LineCurve3:Wl,QuadraticBezierCurve:Eo,QuadraticBezierCurve3:To,SplineCurve:Ao}),Xl=class extends fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ql[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new ql[i.type]().fromJSON(i))}return this}},Ss=class extends Xl{constructor(t){super(),this.type="Path",this.currentPoint=new q,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new So(this.currentPoint.clone(),new q(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Eo(this.currentPoint.clone(),new q(t,e),new q(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new wo(this.currentPoint.clone(),new q(t,e),new q(n,i),new q(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ao(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let c=new xr(t,e,n,i,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ro=class s extends kt{constructor(t=[new q(0,-.5),new q(.5,0),new q(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=we(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new A,d=new q,f=new A,m=new A,v=new A,g=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-g,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(m)}for(let y=0;y<=e;y++){let x=n+y*h*i,_=Math.sin(x),P=Math.cos(x);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*_,u.y=t[S].y,u.z=t[S].x*P,o.push(u.x,u.y,u.z),d.x=y/e,d.y=S/(t.length-1),a.push(d.x,d.y);let T=l[3*S+0]*_,C=l[3*S+1],w=l[3*S+0]*P;c.push(T,C,w)}}for(let y=0;y<e;y++)for(let x=0;x<t.length-1;x++){let _=x+y*t.length,P=_,S=_+t.length,T=_+t.length+1,C=_+1;r.push(P,S,C),r.push(T,C,S)}this.setIndex(r),this.setAttribute("position",new pt(o,3)),this.setAttribute("uv",new pt(a,2)),this.setAttribute("normal",new pt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},_r=class s extends Ro{constructor(t=1,e=1,n=4,i=8){let r=new Ss;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new s(t.radius,t.length,t.capSegments,t.radialSegments)}},yr=class s extends kt{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new A,h=new q;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new pt(o,3)),this.setAttribute("normal",new pt(a,3)),this.setAttribute("uv",new pt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Yn=class s extends kt{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,v=[],g=n/2,p=0;y(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new pt(u,3)),this.setAttribute("normal",new pt(d,3)),this.setAttribute("uv",new pt(f,2));function y(){let _=new A,P=new A,S=0,T=(e-t)/n;for(let C=0;C<=r;C++){let w=[],M=C/r,D=M*(e-t)+t;for(let F=0;F<=i;F++){let O=F/i,H=O*l+a,J=Math.sin(H),V=Math.cos(H);P.x=D*J,P.y=-M*n+g,P.z=D*V,u.push(P.x,P.y,P.z),_.set(J,T,V).normalize(),d.push(_.x,_.y,_.z),f.push(O,1-M),w.push(m++)}v.push(w)}for(let C=0;C<i;C++)for(let w=0;w<r;w++){let M=v[w][C],D=v[w+1][C],F=v[w+1][C+1],O=v[w][C+1];(t>0||w!==0)&&(h.push(M,D,O),S+=3),(e>0||w!==r-1)&&(h.push(D,F,O),S+=3)}c.addGroup(p,S,0),p+=S}function x(_){let P=m,S=new q,T=new A,C=0,w=_===!0?t:e,M=_===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,g*M,0),d.push(0,M,0),f.push(.5,.5),m++;let D=m;for(let F=0;F<=i;F++){let H=F/i*l+a,J=Math.cos(H),V=Math.sin(H);T.x=w*V,T.y=g*M,T.z=w*J,u.push(T.x,T.y,T.z),d.push(0,M,0),S.x=J*.5+.5,S.y=V*.5*M+.5,f.push(S.x,S.y),m++}for(let F=0;F<i;F++){let O=P+F,H=D+F;_===!0?h.push(H,H+1,O):h.push(H+1,H,O),C+=3}c.addGroup(p,C,_===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Yl=class s extends Yn{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Bi=class s extends kt{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new pt(r,3)),this.setAttribute("normal",new pt(r.slice(),3)),this.setAttribute("uv",new pt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let x=new A,_=new A,P=new A;for(let S=0;S<e.length;S+=3)f(e[S+0],x),f(e[S+1],_),f(e[S+2],P),l(x,_,P,y)}function l(y,x,_,P){let S=P+1,T=[];for(let C=0;C<=S;C++){T[C]=[];let w=y.clone().lerp(_,C/S),M=x.clone().lerp(_,C/S),D=S-C;for(let F=0;F<=D;F++)F===0&&C===S?T[C][F]=w:T[C][F]=w.clone().lerp(M,F/D)}for(let C=0;C<S;C++)for(let w=0;w<2*(S-C)-1;w++){let M=Math.floor(w/2);w%2===0?(d(T[C][M+1]),d(T[C+1][M]),d(T[C][M])):(d(T[C][M+1]),d(T[C+1][M+1]),d(T[C+1][M]))}}function c(y){let x=new A;for(let _=0;_<r.length;_+=3)x.x=r[_+0],x.y=r[_+1],x.z=r[_+2],x.normalize().multiplyScalar(y),r[_+0]=x.x,r[_+1]=x.y,r[_+2]=x.z}function h(){let y=new A;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];let _=g(y)/2/Math.PI+.5,P=p(y)/Math.PI+.5;o.push(_,1-P)}m(),u()}function u(){for(let y=0;y<o.length;y+=6){let x=o[y+0],_=o[y+2],P=o[y+4],S=Math.max(x,_,P),T=Math.min(x,_,P);S>.9&&T<.1&&(x<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),P<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,x){let _=y*3;x.x=t[_+0],x.y=t[_+1],x.z=t[_+2]}function m(){let y=new A,x=new A,_=new A,P=new A,S=new q,T=new q,C=new q;for(let w=0,M=0;w<r.length;w+=9,M+=6){y.set(r[w+0],r[w+1],r[w+2]),x.set(r[w+3],r[w+4],r[w+5]),_.set(r[w+6],r[w+7],r[w+8]),S.set(o[M+0],o[M+1]),T.set(o[M+2],o[M+3]),C.set(o[M+4],o[M+5]),P.copy(y).add(x).add(_).divideScalar(3);let D=g(P);v(S,M+0,y,D),v(T,M+2,x,D),v(C,M+4,_,D)}}function v(y,x,_,P){P<0&&y.x===1&&(o[x]=y.x-1),_.x===0&&_.z===0&&(o[x]=P/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}},Zl=class s extends Bi{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Pa=new A,Ia=new A,kh=new A,Da=new kn,$l=class extends kt{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),r=Math.cos(fs*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let m=0;m<l;m+=3){o?(c[0]=o.getX(m),c[1]=o.getX(m+1),c[2]=o.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:v,b:g,c:p}=Da;if(v.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),Da.getNormal(kh),u[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,u[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let y=0;y<3;y++){let x=(y+1)%3,_=u[y],P=u[x],S=Da[h[y]],T=Da[h[x]],C=`${_}_${P}`,w=`${P}_${_}`;w in d&&d[w]?(kh.dot(d[w].normal)<=r&&(f.push(S.x,S.y,S.z),f.push(T.x,T.y,T.z)),d[w]=null):C in d||(d[C]={index0:c[y],index1:c[x],normal:kh.clone()})}}for(let m in d)if(d[m]){let{index0:v,index1:g}=d[m];Pa.fromBufferAttribute(a,v),Ia.fromBufferAttribute(a,g),f.push(Pa.x,Pa.y,Pa.z),f.push(Ia.x,Ia.y,Ia.z)}this.setAttribute("position",new pt(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},di=class extends Ss{constructor(t){super(t),this.uuid=un(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Ss().fromJSON(i))}return this}},K1={triangulate:function(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Xm(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,f;if(n&&(r=nM(s,t,r,e)),s.length>80*e){a=c=s[0],l=h=s[1];for(let m=e;m<i;m+=e)u=s[m],d=s[m+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return Co(r,o,e,a,l,f,0),o}};function Xm(s,t,e,n,i){let r,o;if(i===fM(s,t,e,n)>0)for(r=t;r<e;r+=n)o=wp(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=wp(r,s[r],s[r+1],o);return o&&zc(o,o.next)&&(Io(o),o=o.next),o}function Es(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(zc(e,e.next)||ve(e.prev,e,e.next)===0)){if(Io(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Co(s,t,e,n,i,r,o){if(!s)return;!o&&r&&aM(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?j1(s,n,i,r):Q1(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),Io(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=tM(Es(s),t,e),Co(s,t,e,n,i,r,2)):o===2&&eM(s,t,e,n,i,r):Co(Es(s),t,e,n,i,r,1);break}}}function Q1(s){let t=s.prev,e=s,n=s.next;if(ve(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=i>r?i>o?i:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&ar(i,a,r,l,o,c,m.x,m.y)&&ve(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function j1(s,t,e,n){let i=s.prev,r=s,o=s.next;if(ve(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,v=a>l?a>c?a:c:l>c?l:c,g=h>u?h>d?h:d:u>d?u:d,p=Mu(f,m,t,e,n),y=Mu(v,g,t,e,n),x=s.prevZ,_=s.nextZ;for(;x&&x.z>=p&&_&&_.z<=y;){if(x.x>=f&&x.x<=v&&x.y>=m&&x.y<=g&&x!==i&&x!==o&&ar(a,h,l,u,c,d,x.x,x.y)&&ve(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=f&&_.x<=v&&_.y>=m&&_.y<=g&&_!==i&&_!==o&&ar(a,h,l,u,c,d,_.x,_.y)&&ve(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=v&&x.y>=m&&x.y<=g&&x!==i&&x!==o&&ar(a,h,l,u,c,d,x.x,x.y)&&ve(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=v&&_.y>=m&&_.y<=g&&_!==i&&_!==o&&ar(a,h,l,u,c,d,_.x,_.y)&&ve(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function tM(s,t,e){let n=s;do{let i=n.prev,r=n.next.next;!zc(i,r)&&Ym(i,n,n.next,r)&&Po(i,r)&&Po(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Io(n),Io(n.next),n=s=r),n=n.next}while(n!==s);return Es(n)}function eM(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&hM(o,a)){let l=Zm(o,a);o=Es(o,o.next),l=Es(l,l.next),Co(o,t,e,n,i,r,0),Co(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function nM(s,t,e,n){let i=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=Xm(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(cM(c));for(i.sort(iM),r=0;r<i.length;r++)e=sM(i[r],e);return e}function iM(s,t){return s.x-t.x}function sM(s,t){let e=rM(s,t);if(!e)return t;let n=Zm(e,s);return Es(n,n.next),Es(e,e.next)}function rM(s,t){let e=t,n=-1/0,i,r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,i=e.x<e.next.x?e:e.next,d===r))return i}e=e.next}while(e!==t);if(!i)return null;let a=i,l=i.x,c=i.y,h=1/0,u;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&ar(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Po(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&oM(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function oM(s,t){return ve(s.prev,s,t.prev)<0&&ve(t.next,s,s.next)<0}function aM(s,t,e,n){let i=s;do i.z===0&&(i.z=Mu(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,lM(i)}function lM(s){let t,e,n,i,r,o,a,l,c=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,c*=2}while(o>1);return s}function Mu(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function cM(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function ar(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function hM(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!uM(s,t)&&(Po(s,t)&&Po(t,s)&&dM(s,t)&&(ve(s.prev,s,t.prev)||ve(s,t.prev,t))||zc(s,t)&&ve(s.prev,s,s.next)>0&&ve(t.prev,t,t.next)>0)}function ve(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function zc(s,t){return s.x===t.x&&s.y===t.y}function Ym(s,t,e,n){let i=Ua(ve(s,t,e)),r=Ua(ve(s,t,n)),o=Ua(ve(e,n,s)),a=Ua(ve(e,n,t));return!!(i!==r&&o!==a||i===0&&La(s,e,t)||r===0&&La(s,n,t)||o===0&&La(e,s,n)||a===0&&La(e,t,n))}function La(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Ua(s){return s>0?1:s<0?-1:0}function uM(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Ym(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Po(s,t){return ve(s.prev,s,s.next)<0?ve(s,t,s.next)>=0&&ve(s,s.prev,t)>=0:ve(s,t,s.prev)<0||ve(s,s.next,t)<0}function dM(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Zm(s,t){let e=new bu(s.i,s.x,s.y),n=new bu(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function wp(s,t,e,n){let i=new bu(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Io(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function bu(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function fM(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Gn=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Sp(t),Ep(n,t);let o=t.length;e.forEach(Sp);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Ep(n,e[l]);let a=K1.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Sp(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Ep(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Jl=class s extends kt{constructor(t=new di([new q(.5,.5),new q(-.5,.5),new q(-.5,-.5),new q(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new pt(i,3)),this.setAttribute("uv",new pt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:pM,x,_=!1,P,S,T,C;p&&(x=p.getSpacedPoints(h),_=!0,d=!1,P=p.computeFrenetFrames(h,!1),S=new A,T=new A,C=new A),d||(g=0,f=0,m=0,v=0);let w=a.extractPoints(c),M=w.shape,D=w.holes;if(!Gn.isClockWise(M)){M=M.reverse();for(let Q=0,st=D.length;Q<st;Q++){let I=D[Q];Gn.isClockWise(I)&&(D[Q]=I.reverse())}}let O=Gn.triangulateShape(M,D),H=M;for(let Q=0,st=D.length;Q<st;Q++){let I=D[Q];M=M.concat(I)}function J(Q,st,I){return st||console.error("THREE.ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(st,I)}let V=M.length,it=O.length;function G(Q,st,I){let Pt,et,Mt,lt=Q.x-st.x,Nt=Q.y-st.y,_t=I.x-Q.x,R=I.y-Q.y,b=lt*lt+Nt*Nt,B=lt*R-Nt*_t;if(Math.abs(B)>Number.EPSILON){let X=Math.sqrt(b),j=Math.sqrt(_t*_t+R*R),Y=st.x-Nt/X,Tt=st.y+lt/X,dt=I.x-R/j,yt=I.y+_t/j,Qt=((dt-Y)*R-(yt-Tt)*_t)/(lt*R-Nt*_t);Pt=Y+lt*Qt-Q.x,et=Tt+Nt*Qt-Q.y;let nt=Pt*Pt+et*et;if(nt<=2)return new q(Pt,et);Mt=Math.sqrt(nt/2)}else{let X=!1;lt>Number.EPSILON?_t>Number.EPSILON&&(X=!0):lt<-Number.EPSILON?_t<-Number.EPSILON&&(X=!0):Math.sign(Nt)===Math.sign(R)&&(X=!0),X?(Pt=-Nt,et=lt,Mt=Math.sqrt(b)):(Pt=lt,et=Nt,Mt=Math.sqrt(b/2))}return new q(Pt/Mt,et/Mt)}let ct=[];for(let Q=0,st=H.length,I=st-1,Pt=Q+1;Q<st;Q++,I++,Pt++)I===st&&(I=0),Pt===st&&(Pt=0),ct[Q]=G(H[Q],H[I],H[Pt]);let xt=[],St,Wt=ct.concat();for(let Q=0,st=D.length;Q<st;Q++){let I=D[Q];St=[];for(let Pt=0,et=I.length,Mt=et-1,lt=Pt+1;Pt<et;Pt++,Mt++,lt++)Mt===et&&(Mt=0),lt===et&&(lt=0),St[Pt]=G(I[Pt],I[Mt],I[lt]);xt.push(St),Wt=Wt.concat(St)}for(let Q=0;Q<g;Q++){let st=Q/g,I=f*Math.cos(st*Math.PI/2),Pt=m*Math.sin(st*Math.PI/2)+v;for(let et=0,Mt=H.length;et<Mt;et++){let lt=J(H[et],ct[et],Pt);at(lt.x,lt.y,-I)}for(let et=0,Mt=D.length;et<Mt;et++){let lt=D[et];St=xt[et];for(let Nt=0,_t=lt.length;Nt<_t;Nt++){let R=J(lt[Nt],St[Nt],Pt);at(R.x,R.y,-I)}}}let se=m+v;for(let Q=0;Q<V;Q++){let st=d?J(M[Q],Wt[Q],se):M[Q];_?(T.copy(P.normals[0]).multiplyScalar(st.x),S.copy(P.binormals[0]).multiplyScalar(st.y),C.copy(x[0]).add(T).add(S),at(C.x,C.y,C.z)):at(st.x,st.y,0)}for(let Q=1;Q<=h;Q++)for(let st=0;st<V;st++){let I=d?J(M[st],Wt[st],se):M[st];_?(T.copy(P.normals[Q]).multiplyScalar(I.x),S.copy(P.binormals[Q]).multiplyScalar(I.y),C.copy(x[Q]).add(T).add(S),at(C.x,C.y,C.z)):at(I.x,I.y,u/h*Q)}for(let Q=g-1;Q>=0;Q--){let st=Q/g,I=f*Math.cos(st*Math.PI/2),Pt=m*Math.sin(st*Math.PI/2)+v;for(let et=0,Mt=H.length;et<Mt;et++){let lt=J(H[et],ct[et],Pt);at(lt.x,lt.y,u+I)}for(let et=0,Mt=D.length;et<Mt;et++){let lt=D[et];St=xt[et];for(let Nt=0,_t=lt.length;Nt<_t;Nt++){let R=J(lt[Nt],St[Nt],Pt);_?at(R.x,R.y+x[h-1].y,x[h-1].x+I):at(R.x,R.y,u+I)}}}Z(),rt();function Z(){let Q=i.length/3;if(d){let st=0,I=V*st;for(let Pt=0;Pt<it;Pt++){let et=O[Pt];Lt(et[2]+I,et[1]+I,et[0]+I)}st=h+g*2,I=V*st;for(let Pt=0;Pt<it;Pt++){let et=O[Pt];Lt(et[0]+I,et[1]+I,et[2]+I)}}else{for(let st=0;st<it;st++){let I=O[st];Lt(I[2],I[1],I[0])}for(let st=0;st<it;st++){let I=O[st];Lt(I[0]+V*h,I[1]+V*h,I[2]+V*h)}}n.addGroup(Q,i.length/3-Q,0)}function rt(){let Q=i.length/3,st=0;Et(H,st),st+=H.length;for(let I=0,Pt=D.length;I<Pt;I++){let et=D[I];Et(et,st),st+=et.length}n.addGroup(Q,i.length/3-Q,1)}function Et(Q,st){let I=Q.length;for(;--I>=0;){let Pt=I,et=I-1;et<0&&(et=Q.length-1);for(let Mt=0,lt=h+g*2;Mt<lt;Mt++){let Nt=V*Mt,_t=V*(Mt+1),R=st+Pt+Nt,b=st+et+Nt,B=st+et+_t,X=st+Pt+_t;Ht(R,b,B,X)}}}function at(Q,st,I){l.push(Q),l.push(st),l.push(I)}function Lt(Q,st,I){Ot(Q),Ot(st),Ot(I);let Pt=i.length/3,et=y.generateTopUV(n,i,Pt-3,Pt-2,Pt-1);ee(et[0]),ee(et[1]),ee(et[2])}function Ht(Q,st,I,Pt){Ot(Q),Ot(st),Ot(Pt),Ot(st),Ot(I),Ot(Pt);let et=i.length/3,Mt=y.generateSideWallUV(n,i,et-6,et-3,et-2,et-1);ee(Mt[0]),ee(Mt[1]),ee(Mt[3]),ee(Mt[1]),ee(Mt[2]),ee(Mt[3])}function Ot(Q){i.push(l[Q*3+0]),i.push(l[Q*3+1]),i.push(l[Q*3+2])}function ee(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return mM(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ql[i.type]().fromJSON(i)),new s(n,t.options)}},pM={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new q(r,o),new q(a,l),new q(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],m=t[i*3+2],v=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new q(o,1-l),new q(c,1-u),new q(d,1-m),new q(v,1-p)]:[new q(a,1-l),new q(h,1-u),new q(f,1-m),new q(g,1-p)]}};function mM(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var zi=class s extends Bi{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Do=class s extends Bi{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Kl=class s extends kt{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/i,f=new A,m=new q;for(let v=0;v<=i;v++){for(let g=0;g<=n;g++){let p=r+g/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let v=0;v<i;v++){let g=v*(n+1);for(let p=0;p<n;p++){let y=p+g,x=y,_=y+n+1,P=y+n+2,S=y+1;a.push(x,_,S),a.push(_,P,S)}}this.setIndex(a),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(c,3)),this.setAttribute("uv",new pt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ql=class s extends kt{constructor(t=new di([new q(0,.5),new q(-.5,-.5),new q(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new pt(i,3)),this.setAttribute("normal",new pt(r,3)),this.setAttribute("uv",new pt(o,2));function c(h){let u=i.length/3,d=h.extractPoints(e),f=d.shape,m=d.holes;Gn.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,p=m.length;g<p;g++){let y=m[g];Gn.isClockWise(y)===!0&&(m[g]=y.reverse())}let v=Gn.triangulateShape(f,m);for(let g=0,p=m.length;g<p;g++){let y=m[g];f=f.concat(y)}for(let g=0,p=f.length;g<p;g++){let y=f[g];i.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let g=0,p=v.length;g<p;g++){let y=v[g],x=y[0]+u,_=y[1]+u,P=y[2]+u;n.push(x,_,P),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return gM(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let o=e[t.shapes[i]];n.push(o)}return new s(n,t.curveSegments)}};function gM(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var Ts=class s extends kt{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new A,d=new A,f=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){let y=[],x=p/n,_=0;p===0&&o===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let P=0;P<=e;P++){let S=P/e;u.x=-t*Math.cos(i+S*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(i+S*r)*Math.sin(o+x*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),g.push(S+_,1-x),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let x=h[p][y+1],_=h[p][y],P=h[p+1][y],S=h[p+1][y+1];(p!==0||o>0)&&f.push(x,_,S),(p!==n-1||l<Math.PI)&&f.push(_,P,S)}this.setIndex(f),this.setAttribute("position",new pt(m,3)),this.setAttribute("normal",new pt(v,3)),this.setAttribute("uv",new pt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},jl=class s extends Bi{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},tc=class s extends kt{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],h=new A,u=new A,d=new A;for(let f=0;f<=n;f++)for(let m=0;m<=i;m++){let v=m/i*r,g=f/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(v),u.y=(t+e*Math.cos(g))*Math.sin(v),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=i;m++){let v=(i+1)*f+m-1,g=(i+1)*(f-1)+m-1,p=(i+1)*(f-1)+m,y=(i+1)*f+m;o.push(v,g,y),o.push(g,p,y)}this.setIndex(o),this.setAttribute("position",new pt(a,3)),this.setAttribute("normal",new pt(l,3)),this.setAttribute("uv",new pt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},ec=class s extends kt{constructor(t=1,e=.4,n=64,i=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:i,p:r,q:o},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],c=[],h=[],u=new A,d=new A,f=new A,m=new A,v=new A,g=new A,p=new A;for(let x=0;x<=n;++x){let _=x/n*r*Math.PI*2;y(_,r,o,t,f),y(_+.01,r,o,t,m),g.subVectors(m,f),p.addVectors(m,f),v.crossVectors(g,p),p.crossVectors(v,g),v.normalize(),p.normalize();for(let P=0;P<=i;++P){let S=P/i*Math.PI*2,T=-e*Math.cos(S),C=e*Math.sin(S);u.x=f.x+(T*p.x+C*v.x),u.y=f.y+(T*p.y+C*v.y),u.z=f.z+(T*p.z+C*v.z),l.push(u.x,u.y,u.z),d.subVectors(u,f).normalize(),c.push(d.x,d.y,d.z),h.push(x/n),h.push(P/i)}}for(let x=1;x<=n;x++)for(let _=1;_<=i;_++){let P=(i+1)*(x-1)+(_-1),S=(i+1)*x+(_-1),T=(i+1)*x+_,C=(i+1)*(x-1)+_;a.push(P,S,C),a.push(S,T,C)}this.setIndex(a),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(c,3)),this.setAttribute("uv",new pt(h,2));function y(x,_,P,S,T){let C=Math.cos(x),w=Math.sin(x),M=P/_*x,D=Math.cos(M);T.x=S*(2+D)*.5*C,T.y=S*(2+D)*w*.5,T.z=S*Math.sin(M)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},nc=class s extends kt{constructor(t=new To(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new A,l=new A,c=new q,h=new A,u=[],d=[],f=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new pt(u,3)),this.setAttribute("normal",new pt(d,3)),this.setAttribute("uv",new pt(f,2));function v(){for(let x=0;x<e;x++)g(x);g(r===!1?e:0),y(),p()}function g(x){h=t.getPointAt(x/e,h);let _=o.normals[x],P=o.binormals[x];for(let S=0;S<=i;S++){let T=S/i*Math.PI*2,C=Math.sin(T),w=-Math.cos(T);l.x=w*_.x+C*P.x,l.y=w*_.y+C*P.y,l.z=w*_.z+C*P.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=e;x++)for(let _=1;_<=i;_++){let P=(i+1)*(x-1)+(_-1),S=(i+1)*x+(_-1),T=(i+1)*x+_,C=(i+1)*(x-1)+_;m.push(P,S,C),m.push(S,T,C)}}function y(){for(let x=0;x<=e;x++)for(let _=0;_<=i;_++)c.x=x/e,c.y=_/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new ql[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},ic=class extends kt{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,i=new A,r=new A;if(t.index!==null){let o=t.attributes.position,a=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start,f=u.count;for(let m=d,v=d+f;m<v;m+=3)for(let g=0;g<3;g++){let p=a.getX(m+g),y=a.getX(m+(g+1)%3);i.fromBufferAttribute(o,p),r.fromBufferAttribute(o,y),Tp(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}}else{let o=t.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let h=3*a+c,u=3*a+(c+1)%3;i.fromBufferAttribute(o,h),r.fromBufferAttribute(o,u),Tp(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new pt(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function Tp(s,t,e){let n=`${s.x},${s.y},${s.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${s.x},${s.y},${s.z}`;return e.has(n)===!0||e.has(i)===!0?!1:(e.add(n),e.add(i),!0)}var Ap=Object.freeze({__proto__:null,BoxGeometry:_s,CapsuleGeometry:_r,CircleGeometry:yr,ConeGeometry:Yl,CylinderGeometry:Yn,DodecahedronGeometry:Zl,EdgesGeometry:$l,ExtrudeGeometry:Jl,IcosahedronGeometry:zi,LatheGeometry:Ro,OctahedronGeometry:Do,PlaneGeometry:Ln,PolyhedronGeometry:Bi,RingGeometry:Kl,ShapeGeometry:Ql,SphereGeometry:Ts,TetrahedronGeometry:jl,TorusGeometry:tc,TorusKnotGeometry:ec,TubeGeometry:nc,WireframeGeometry:ic}),sc=class extends Ue{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new ut(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}},rc=class extends fe{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},mi=class extends Ue{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vi,this.normalScale=new q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},oc=class extends mi{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new q(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return we(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ut(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ut(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ut(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},ac=class extends Ue{static get type(){return"MeshPhongMaterial"}constructor(t){super(),this.isMeshPhongMaterial=!0,this.color=new ut(16777215),this.specular=new ut(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vi,this.normalScale=new q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.combine=zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},lc=class extends Ue{static get type(){return"MeshToonMaterial"}constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new ut(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vi,this.normalScale=new q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},cc=class extends Ue{static get type(){return"MeshNormalMaterial"}constructor(t){super(),this.isMeshNormalMaterial=!0,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vi,this.normalScale=new q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},hc=class extends Ue{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vi,this.normalScale=new q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.combine=zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},uc=class extends Ue{static get type(){return"MeshMatcapMaterial"}constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.color=new ut(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vi,this.normalScale=new q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.flatShading=t.flatShading,this.fog=t.fog,this}},dc=class extends ke{static get type(){return"LineDashedMaterial"}constructor(t){super(),this.isLineDashedMaterial=!0,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function hs(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function $m(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Jm(s){function t(i,r){return s[i]-s[r]}let e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function wu(s,t,e){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=e[r]*t;for(let l=0;l!==t;++l)i[o++]=s[a+l]}return i}function Id(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push.apply(e,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=s[i++];while(r!==void 0)}function vM(s,t,e,n,i=30){let r=s.clone();r.name=t;let o=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],h=c.getValueSize(),u=[],d=[];for(let f=0;f<c.times.length;++f){let m=c.times[f]*i;if(!(m<e||m>=n)){u.push(c.times[f]);for(let v=0;v<h;++v)d.push(c.values[f*h+v])}}u.length!==0&&(c.times=hs(u,c.times.constructor),c.values=hs(d,c.values.constructor),o.push(c))}r.tracks=o;let a=1/0;for(let l=0;l<r.tracks.length;++l)a>r.tracks[l].times[0]&&(a=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*a);return r.resetDuration(),r}function xM(s,t=0,e=s,n=30){n<=0&&(n=30);let i=e.tracks.length,r=t/n;for(let o=0;o<i;++o){let a=e.tracks[o],l=a.ValueTypeName;if(l==="bool"||l==="string")continue;let c=s.tracks.find(function(p){return p.name===a.name&&p.ValueTypeName===l});if(c===void 0)continue;let h=0,u=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let d=0,f=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(d=f/3);let m=a.times.length-1,v;if(r<=a.times[0]){let p=h,y=u-h;v=a.values.slice(p,y)}else if(r>=a.times[m]){let p=m*u+h,y=p+u-h;v=a.values.slice(p,y)}else{let p=a.createInterpolant(),y=h,x=u-h;p.evaluate(r),v=p.resultBuffer.slice(y,x)}l==="quaternion"&&new xe().fromArray(v).normalize().conjugate().toArray(v);let g=c.times.length;for(let p=0;p<g;++p){let y=p*f+d;if(l==="quaternion")xe.multiplyQuaternionsFlat(c.values,y,v,0,c.values,y);else{let x=f-d*2;for(let _=0;_<x;++_)c.values[y+_]-=v[_]}}}return s.blendMode=Td,s}var _M={convertArray:hs,isTypedArray:$m,getKeyframeOrder:Jm,sortedArray:wu,flattenJSON:Id,subclip:vM,makeClipAdditive:xM},As=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fc=class extends As{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ls,endingEnd:ls}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case cs:r=t,a=2*e-n;break;case ho:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case cs:o=t,l=2*n-e;break;case ho:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(i-e),v=m*m,g=v*m,p=-d*g+2*d*v-d*m,y=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*m+1,x=(-1-f)*g+(1.5+f)*v+.5*m,_=f*g-f*v;for(let P=0;P!==a;++P)r[P]=p*o[h+P]+y*o[c+P]+x*o[l+P]+_*o[u+P];return r}},Lo=class extends As{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},pc=class extends As{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},pn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=hs(e,this.TimeBufferType),this.values=hs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:hs(t.times,Array),values:hs(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Lo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case co:e=this.InterpolantFactoryMethodDiscrete;break;case wl:e=this.InterpolantFactoryMethodLinear;break;case Va:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return co;case this.InterpolantFactoryMethodLinear:return wl;case this.InterpolantFactoryMethodSmooth:return Va}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&$m(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Va,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let v=e[u+m];if(v!==e[d+m]||v!==e[f+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};pn.prototype.TimeBufferType=Float32Array;pn.prototype.ValueBufferType=Float32Array;pn.prototype.DefaultInterpolation=wl;var gi=class extends pn{constructor(t,e,n){super(t,e,n)}};gi.prototype.ValueTypeName="bool";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=co;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Uo=class extends pn{};Uo.prototype.ValueTypeName="color";var Rs=class extends pn{};Rs.prototype.ValueTypeName="number";var mc=class extends As{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)xe.slerpFlat(r,0,o,c-a,o,c,l);return r}},Cs=class extends pn{InterpolantFactoryMethodLinear(t){return new mc(this.times,this.values,this.getValueSize(),t)}};Cs.prototype.ValueTypeName="quaternion";Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var vi=class extends pn{constructor(t,e,n){super(t,e,n)}};vi.prototype.ValueTypeName="string";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=co;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ps=class extends pn{};Ps.prototype.ValueTypeName="vector";var Is=class{constructor(t="",e=-1,n=[],i=Nc){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=un(),this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(MM(n[o]).scale(i));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,o=n.length;r!==o;++r)e.push(pn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let r=e.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=Jm(l);l=wu(l,1,h),c=wu(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Rs(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){let c=t[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,m,v){if(f.length!==0){let g=[],p=[];Id(f,g,p,m),g.length!==0&&v.push(new u(d,g,p))}},i=[],r=t.name||"default",o=t.fps||30,a=t.blendMode,l=t.length||-1,c=t.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let v=0;v<d[m].morphTargets.length;v++)f[d[m].morphTargets[v]]=-1;for(let v in f){let g=[],p=[];for(let y=0;y!==d[m].morphTargets.length;++y){let x=d[m];g.push(x.time),p.push(x.morphTarget===v?1:0)}i.push(new Rs(".morphTargetInfluence["+v+"]",g,p))}l=f.length*o}else{let f=".bones["+e[u].name+"]";n(Ps,f+".position",d,"pos",i),n(Cs,f+".quaternion",d,"rot",i),n(Ps,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function yM(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Rs;case"vector":case"vector2":case"vector3":case"vector4":return Ps;case"color":return Uo;case"quaternion":return Cs;case"bool":case"boolean":return gi;case"string":return vi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function MM(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=yM(s.type);if(s.times===void 0){let e=[],n=[];Id(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}var hi={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},No=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},Km=new No,Ze=class{constructor(t){this.manager=t!==void 0?t:Km,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ze.DEFAULT_MATERIAL_NAME="__DEFAULT";var oi={},Su=class extends Error{constructor(t,e){super(t),this.response=e}},Un=class extends Ze{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=hi.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(oi[t]!==void 0){oi[t].push({onLoad:e,onProgress:n,onError:i});return}oi[t]=[],oi[t].push({onLoad:e,onProgress:n,onError:i});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=oi[t],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,v=0,g=new ReadableStream({start(p){y();function y(){u.read().then(({done:x,value:_})=>{if(x)p.close();else{v+=_.byteLength;let P=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:f});for(let S=0,T=h.length;S<T;S++){let C=h[S];C.onProgress&&C.onProgress(P)}p.enqueue(_),y()}},x=>{p.error(x)})}}});return new Response(g)}else throw new Su(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{hi.add(t,c);let h=oi[t];delete oi[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=oi[t];if(h===void 0)throw this.manager.itemError(t),c;delete oi[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}},Eu=class extends Ze{constructor(t){super(t)}load(t,e,n,i){let r=this,o=new Un(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(a){try{e(r.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),r.manager.itemError(t)}},n,i)}parse(t){let e=[];for(let n=0;n<t.length;n++){let i=Is.parse(t[n]);e.push(i)}return e}},Tu=class extends Ze{constructor(t){super(t)}load(t,e,n,i){let r=this,o=[],a=new vr,l=new Un(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function h(u){l.load(t[u],function(d){let f=r.parse(d,!0);o[u]={width:f.width,height:f.height,format:f.format,mipmaps:f.mipmaps},c+=1,c===6&&(f.mipmapCount===1&&(a.minFilter=ge),a.image=o,a.format=f.format,a.needsUpdate=!0,e&&e(a))},n,i)}if(Array.isArray(t))for(let u=0,d=t.length;u<d;++u)h(u);else l.load(t,function(u){let d=r.parse(u,!0);if(d.isCubemap){let f=d.mipmaps.length/d.mipmapCount;for(let m=0;m<f;m++){o[m]={mipmaps:[]};for(let v=0;v<d.mipmapCount;v++)o[m].mipmaps.push(d.mipmaps[m*d.mipmapCount+v]),o[m].format=d.format,o[m].width=d.width,o[m].height=d.height}a.image=o}else a.image.width=d.width,a.image.height=d.height,a.mipmaps=d.mipmaps;d.mipmapCount===1&&(a.minFilter=ge),a.format=d.format,a.needsUpdate=!0,e&&e(a)},n,i);return a}},Ds=class extends Ze{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=hi.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=po("img");function l(){h(),hi.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),i&&i(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}},Au=class extends Ze{constructor(t){super(t)}load(t,e,n,i){let r=new ys;r.colorSpace=sn;let o=new Ds(this.manager);o.setCrossOrigin(this.crossOrigin),o.setPath(this.path);let a=0;function l(c){o.load(t[c],function(h){r.images[c]=h,a++,a===6&&(r.needsUpdate=!0,e&&e(r))},void 0,i)}for(let c=0;c<t.length;++c)l(c);return r}},Ru=class extends Ze{constructor(t){super(t)}load(t,e,n,i){let r=this,o=new Le,a=new Un(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(t,function(l){let c;try{c=r.parse(l)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}c.image!==void 0?o.image=c.image:c.data!==void 0&&(o.image.width=c.width,o.image.height=c.height,o.image.data=c.data),o.wrapS=c.wrapS!==void 0?c.wrapS:_n,o.wrapT=c.wrapT!==void 0?c.wrapT:_n,o.magFilter=c.magFilter!==void 0?c.magFilter:ge,o.minFilter=c.minFilter!==void 0?c.minFilter:ge,o.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(o.colorSpace=c.colorSpace),c.flipY!==void 0&&(o.flipY=c.flipY),c.format!==void 0&&(o.format=c.format),c.type!==void 0&&(o.type=c.type),c.mipmaps!==void 0&&(o.mipmaps=c.mipmaps,o.minFilter=yn),c.mipmapCount===1&&(o.minFilter=ge),c.generateMipmaps!==void 0&&(o.generateMipmaps=c.generateMipmaps),o.needsUpdate=!0,e&&e(o,c)},n,i),o}},Cu=class extends Ze{constructor(t){super(t)}load(t,e,n,i){let r=new Ae,o=new Ds(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},Zn=class extends ie{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Mr=class extends Zn{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ie.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Hh=new Ut,Rp=new A,Cp=new A,Fo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new q(512,512),this.map=null,this.mapPass=null,this.matrix=new Ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ms,this._frameExtents=new q(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Rp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Rp),Cp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Cp),e.updateMatrixWorld(),Hh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Hh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Pu=class extends Fo{constructor(){super(new Ee(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=ur*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},gc=class extends Zn{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ie.DEFAULT_UP),this.updateMatrix(),this.target=new ie,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Pu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Pp=new Ut,Xr=new A,Vh=new A,Iu=class extends Fo{constructor(){super(new Ee(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new q(4,2),this._viewportCount=6,this._viewports=[new Jt(2,1,1,1),new Jt(0,1,1,1),new Jt(3,1,1,1),new Jt(1,1,1,1),new Jt(3,0,1,1),new Jt(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Xr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Xr),Vh.copy(n.position),Vh.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Vh),n.updateMatrixWorld(),i.makeTranslation(-Xr.x,-Xr.y,-Xr.z),Pp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pp)}},vc=class extends Zn{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Iu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Du=class extends Fo{constructor(){super(new Ni(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},br=class extends Zn{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ie.DEFAULT_UP),this.updateMatrix(),this.target=new ie,this.shadow=new Du}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},xc=class extends Zn{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}},_c=class extends Zn{constructor(t,e,n=10,i=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t){return super.copy(t),this.width=t.width,this.height=t.height,this}toJSON(t){let e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}},yc=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let t=0;t<9;t++)this.coefficients.push(new A)}set(t){for(let e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this}zero(){for(let t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this}getAt(t,e){let n=t.x,i=t.y,r=t.z,o=this.coefficients;return e.copy(o[0]).multiplyScalar(.282095),e.addScaledVector(o[1],.488603*i),e.addScaledVector(o[2],.488603*r),e.addScaledVector(o[3],.488603*n),e.addScaledVector(o[4],1.092548*(n*i)),e.addScaledVector(o[5],1.092548*(i*r)),e.addScaledVector(o[6],.315392*(3*r*r-1)),e.addScaledVector(o[7],1.092548*(n*r)),e.addScaledVector(o[8],.546274*(n*n-i*i)),e}getIrradianceAt(t,e){let n=t.x,i=t.y,r=t.z,o=this.coefficients;return e.copy(o[0]).multiplyScalar(.886227),e.addScaledVector(o[1],2*.511664*i),e.addScaledVector(o[2],2*.511664*r),e.addScaledVector(o[3],2*.511664*n),e.addScaledVector(o[4],2*.429043*n*i),e.addScaledVector(o[5],2*.429043*i*r),e.addScaledVector(o[6],.743125*r*r-.247708),e.addScaledVector(o[7],2*.429043*n*r),e.addScaledVector(o[8],.429043*(n*n-i*i)),e}add(t){for(let e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this}addScaledSH(t,e){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(t.coefficients[n],e);return this}scale(t){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this}lerp(t,e){for(let n=0;n<9;n++)this.coefficients[n].lerp(t.coefficients[n],e);return this}equals(t){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0}copy(t){return this.set(t.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(t,e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(t,e+i*3);return this}toArray(t=[],e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(t,e+i*3);return t}static getBasisAt(t,e){let n=t.x,i=t.y,r=t.z;e[0]=.282095,e[1]=.488603*i,e[2]=.488603*r,e[3]=.488603*n,e[4]=1.092548*n*i,e[5]=1.092548*i*r,e[6]=.315392*(3*r*r-1),e[7]=1.092548*n*r,e[8]=.546274*(n*n-i*i)}},Mc=class extends Zn{constructor(t=new yc,e=1){super(void 0,e),this.isLightProbe=!0,this.sh=t}copy(t){return super.copy(t),this.sh.copy(t.sh),this}fromJSON(t){return this.intensity=t.intensity,this.sh.fromArray(t.sh),this}toJSON(t){let e=super.toJSON(t);return e.object.sh=this.sh.toArray(),e}},bc=class s extends Ze{constructor(t){super(t),this.textures={}}load(t,e,n,i){let r=this,o=new Un(r.manager);o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(t,function(a){try{e(r.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),r.manager.itemError(t)}},n,i)}parse(t){let e=this.textures;function n(r){return e[r]===void 0&&console.warn("THREE.MaterialLoader: Undefined texture",r),e[r]}let i=this.createMaterialFromType(t.type);if(t.uuid!==void 0&&(i.uuid=t.uuid),t.name!==void 0&&(i.name=t.name),t.color!==void 0&&i.color!==void 0&&i.color.setHex(t.color),t.roughness!==void 0&&(i.roughness=t.roughness),t.metalness!==void 0&&(i.metalness=t.metalness),t.sheen!==void 0&&(i.sheen=t.sheen),t.sheenColor!==void 0&&(i.sheenColor=new ut().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(i.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&i.emissive!==void 0&&i.emissive.setHex(t.emissive),t.specular!==void 0&&i.specular!==void 0&&i.specular.setHex(t.specular),t.specularIntensity!==void 0&&(i.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&i.specularColor!==void 0&&i.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(i.shininess=t.shininess),t.clearcoat!==void 0&&(i.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(i.dispersion=t.dispersion),t.iridescence!==void 0&&(i.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(i.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(i.transmission=t.transmission),t.thickness!==void 0&&(i.thickness=t.thickness),t.attenuationDistance!==void 0&&(i.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&i.attenuationColor!==void 0&&i.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(i.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(i.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(i.fog=t.fog),t.flatShading!==void 0&&(i.flatShading=t.flatShading),t.blending!==void 0&&(i.blending=t.blending),t.combine!==void 0&&(i.combine=t.combine),t.side!==void 0&&(i.side=t.side),t.shadowSide!==void 0&&(i.shadowSide=t.shadowSide),t.opacity!==void 0&&(i.opacity=t.opacity),t.transparent!==void 0&&(i.transparent=t.transparent),t.alphaTest!==void 0&&(i.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(i.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(i.depthFunc=t.depthFunc),t.depthTest!==void 0&&(i.depthTest=t.depthTest),t.depthWrite!==void 0&&(i.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(i.colorWrite=t.colorWrite),t.blendSrc!==void 0&&(i.blendSrc=t.blendSrc),t.blendDst!==void 0&&(i.blendDst=t.blendDst),t.blendEquation!==void 0&&(i.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(i.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(i.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(i.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&i.blendColor!==void 0&&i.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(i.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(i.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(i.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(i.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(i.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(i.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(i.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(i.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(i.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(i.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(i.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(i.rotation=t.rotation),t.linewidth!==void 0&&(i.linewidth=t.linewidth),t.dashSize!==void 0&&(i.dashSize=t.dashSize),t.gapSize!==void 0&&(i.gapSize=t.gapSize),t.scale!==void 0&&(i.scale=t.scale),t.polygonOffset!==void 0&&(i.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(i.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(i.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(i.dithering=t.dithering),t.alphaToCoverage!==void 0&&(i.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(i.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(i.forceSinglePass=t.forceSinglePass),t.visible!==void 0&&(i.visible=t.visible),t.toneMapped!==void 0&&(i.toneMapped=t.toneMapped),t.userData!==void 0&&(i.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?i.vertexColors=t.vertexColors>0:i.vertexColors=t.vertexColors),t.uniforms!==void 0)for(let r in t.uniforms){let o=t.uniforms[r];switch(i.uniforms[r]={},o.type){case"t":i.uniforms[r].value=n(o.value);break;case"c":i.uniforms[r].value=new ut().setHex(o.value);break;case"v2":i.uniforms[r].value=new q().fromArray(o.value);break;case"v3":i.uniforms[r].value=new A().fromArray(o.value);break;case"v4":i.uniforms[r].value=new Jt().fromArray(o.value);break;case"m3":i.uniforms[r].value=new Gt().fromArray(o.value);break;case"m4":i.uniforms[r].value=new Ut().fromArray(o.value);break;default:i.uniforms[r].value=o.value}}if(t.defines!==void 0&&(i.defines=t.defines),t.vertexShader!==void 0&&(i.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(i.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(i.glslVersion=t.glslVersion),t.extensions!==void 0)for(let r in t.extensions)i.extensions[r]=t.extensions[r];if(t.lights!==void 0&&(i.lights=t.lights),t.clipping!==void 0&&(i.clipping=t.clipping),t.size!==void 0&&(i.size=t.size),t.sizeAttenuation!==void 0&&(i.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(i.map=n(t.map)),t.matcap!==void 0&&(i.matcap=n(t.matcap)),t.alphaMap!==void 0&&(i.alphaMap=n(t.alphaMap)),t.bumpMap!==void 0&&(i.bumpMap=n(t.bumpMap)),t.bumpScale!==void 0&&(i.bumpScale=t.bumpScale),t.normalMap!==void 0&&(i.normalMap=n(t.normalMap)),t.normalMapType!==void 0&&(i.normalMapType=t.normalMapType),t.normalScale!==void 0){let r=t.normalScale;Array.isArray(r)===!1&&(r=[r,r]),i.normalScale=new q().fromArray(r)}return t.displacementMap!==void 0&&(i.displacementMap=n(t.displacementMap)),t.displacementScale!==void 0&&(i.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(i.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(i.roughnessMap=n(t.roughnessMap)),t.metalnessMap!==void 0&&(i.metalnessMap=n(t.metalnessMap)),t.emissiveMap!==void 0&&(i.emissiveMap=n(t.emissiveMap)),t.emissiveIntensity!==void 0&&(i.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(i.specularMap=n(t.specularMap)),t.specularIntensityMap!==void 0&&(i.specularIntensityMap=n(t.specularIntensityMap)),t.specularColorMap!==void 0&&(i.specularColorMap=n(t.specularColorMap)),t.envMap!==void 0&&(i.envMap=n(t.envMap)),t.envMapRotation!==void 0&&i.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(i.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(i.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(i.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(i.lightMap=n(t.lightMap)),t.lightMapIntensity!==void 0&&(i.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(i.aoMap=n(t.aoMap)),t.aoMapIntensity!==void 0&&(i.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(i.gradientMap=n(t.gradientMap)),t.clearcoatMap!==void 0&&(i.clearcoatMap=n(t.clearcoatMap)),t.clearcoatRoughnessMap!==void 0&&(i.clearcoatRoughnessMap=n(t.clearcoatRoughnessMap)),t.clearcoatNormalMap!==void 0&&(i.clearcoatNormalMap=n(t.clearcoatNormalMap)),t.clearcoatNormalScale!==void 0&&(i.clearcoatNormalScale=new q().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(i.iridescenceMap=n(t.iridescenceMap)),t.iridescenceThicknessMap!==void 0&&(i.iridescenceThicknessMap=n(t.iridescenceThicknessMap)),t.transmissionMap!==void 0&&(i.transmissionMap=n(t.transmissionMap)),t.thicknessMap!==void 0&&(i.thicknessMap=n(t.thicknessMap)),t.anisotropyMap!==void 0&&(i.anisotropyMap=n(t.anisotropyMap)),t.sheenColorMap!==void 0&&(i.sheenColorMap=n(t.sheenColorMap)),t.sheenRoughnessMap!==void 0&&(i.sheenRoughnessMap=n(t.sheenRoughnessMap)),i}setTextures(t){return this.textures=t,this}createMaterialFromType(t){return s.createMaterialFromType(t)}static createMaterialFromType(t){let e={ShadowMaterial:sc,SpriteMaterial:yo,RawShaderMaterial:rc,ShaderMaterial:fe,PointsMaterial:bo,MeshPhysicalMaterial:oc,MeshStandardMaterial:mi,MeshPhongMaterial:ac,MeshToonMaterial:lc,MeshNormalMaterial:cc,MeshLambertMaterial:hc,MeshDepthMaterial:ws,MeshDistanceMaterial:xo,MeshBasicMaterial:qn,MeshMatcapMaterial:uc,LineDashedMaterial:dc,LineBasicMaterial:ke,Material:Ue};return new e[t]}},Oo=class{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},wn=class extends kt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},wc=class extends Ze{constructor(t){super(t)}load(t,e,n,i){let r=this,o=new Un(r.manager);o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(t,function(a){try{e(r.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),r.manager.itemError(t)}},n,i)}parse(t){let e={},n={};function i(f,m){if(e[m]!==void 0)return e[m];let g=f.interleavedBuffers[m],p=r(f,g.buffer),y=rr(g.type,p),x=new gr(y,g.stride);return x.uuid=g.uuid,e[m]=x,x}function r(f,m){if(n[m]!==void 0)return n[m];let g=f.arrayBuffers[m],p=new Uint32Array(g).buffer;return n[m]=p,p}let o=t.isInstancedBufferGeometry?new wn:new kt,a=t.data.index;if(a!==void 0){let f=rr(a.type,a.array);o.setIndex(new ae(f,1))}let l=t.data.attributes;for(let f in l){let m=l[f],v;if(m.isInterleavedBufferAttribute){let g=i(t.data,m.data);v=new je(g,m.itemSize,m.offset,m.normalized)}else{let g=rr(m.type,m.array),p=m.isInstancedBufferAttribute?Oi:ae;v=new p(g,m.itemSize,m.normalized)}m.name!==void 0&&(v.name=m.name),m.usage!==void 0&&v.setUsage(m.usage),o.setAttribute(f,v)}let c=t.data.morphAttributes;if(c)for(let f in c){let m=c[f],v=[];for(let g=0,p=m.length;g<p;g++){let y=m[g],x;if(y.isInterleavedBufferAttribute){let _=i(t.data,y.data);x=new je(_,y.itemSize,y.offset,y.normalized)}else{let _=rr(y.type,y.array);x=new ae(_,y.itemSize,y.normalized)}y.name!==void 0&&(x.name=y.name),v.push(x)}o.morphAttributes[f]=v}t.data.morphTargetsRelative&&(o.morphTargetsRelative=!0);let u=t.data.groups||t.data.drawcalls||t.data.offsets;if(u!==void 0)for(let f=0,m=u.length;f!==m;++f){let v=u[f];o.addGroup(v.start,v.count,v.materialIndex)}let d=t.data.boundingSphere;if(d!==void 0){let f=new A;d.center!==void 0&&f.fromArray(d.center),o.boundingSphere=new De(f,d.radius)}return t.name&&(o.name=t.name),t.userData&&(o.userData=t.userData),o}},Lu=class extends Ze{constructor(t){super(t)}load(t,e,n,i){let r=this,o=this.path===""?Oo.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||o;let a=new Un(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(l){let c=null;try{c=JSON.parse(l)}catch(u){i!==void 0&&i(u),console.error("THREE:ObjectLoader: Can't parse "+t+".",u.message);return}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+t)),console.error("THREE.ObjectLoader: Can't load "+t);return}r.parse(c,e)},n,i)}async loadAsync(t,e){let n=this,i=this.path===""?Oo.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||i;let r=new Un(this.manager);r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let o=await r.loadAsync(t,e),a=JSON.parse(o),l=a.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+t);return await n.parseAsync(a)}parse(t,e){let n=this.parseAnimations(t.animations),i=this.parseShapes(t.shapes),r=this.parseGeometries(t.geometries,i),o=this.parseImages(t.images,function(){e!==void 0&&e(c)}),a=this.parseTextures(t.textures,o),l=this.parseMaterials(t.materials,a),c=this.parseObject(t.object,r,l,a,n),h=this.parseSkeletons(t.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),e!==void 0){let u=!1;for(let d in o)if(o[d].data instanceof HTMLImageElement){u=!0;break}u===!1&&e(c)}return c}async parseAsync(t){let e=this.parseAnimations(t.animations),n=this.parseShapes(t.shapes),i=this.parseGeometries(t.geometries,n),r=await this.parseImagesAsync(t.images),o=this.parseTextures(t.textures,r),a=this.parseMaterials(t.materials,o),l=this.parseObject(t.object,i,a,o,e),c=this.parseSkeletons(t.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}parseShapes(t){let e={};if(t!==void 0)for(let n=0,i=t.length;n<i;n++){let r=new di().fromJSON(t[n]);e[r.uuid]=r}return e}parseSkeletons(t,e){let n={},i={};if(e.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),t!==void 0)for(let r=0,o=t.length;r<o;r++){let a=new Ul().fromJSON(t[r],i);n[a.uuid]=a}return n}parseGeometries(t,e){let n={};if(t!==void 0){let i=new wc;for(let r=0,o=t.length;r<o;r++){let a,l=t[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":a=i.parse(l);break;default:l.type in Ap?a=Ap[l.type].fromJSON(l,e):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${l.type}"`)}a.uuid=l.uuid,l.name!==void 0&&(a.name=l.name),l.userData!==void 0&&(a.userData=l.userData),n[l.uuid]=a}}return n}parseMaterials(t,e){let n={},i={};if(t!==void 0){let r=new bc;r.setTextures(e);for(let o=0,a=t.length;o<a;o++){let l=t[o];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(t){let e={};if(t!==void 0)for(let n=0;n<t.length;n++){let i=t[n],r=Is.parse(i);e[r.uuid]=r}return e}parseImages(t,e){let n=this,i={},r;function o(l){return n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function a(l){if(typeof l=="string"){let c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return o(h)}else return l.data?{data:rr(l.type,l.data),width:l.width,height:l.height}:null}if(t!==void 0&&t.length>0){let l=new No(e);r=new Ds(l),r.setCrossOrigin(this.crossOrigin);for(let c=0,h=t.length;c<h;c++){let u=t[c],d=u.url;if(Array.isArray(d)){let f=[];for(let m=0,v=d.length;m<v;m++){let g=d[m],p=a(g);p!==null&&(p instanceof HTMLImageElement?f.push(p):f.push(new Le(p.data,p.width,p.height)))}i[u.uuid]=new ci(f)}else{let f=a(u.url);i[u.uuid]=new ci(f)}}}return i}async parseImagesAsync(t){let e=this,n={},i;async function r(o){if(typeof o=="string"){let a=o,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(a)?a:e.resourcePath+a;return await i.loadAsync(l)}else return o.data?{data:rr(o.type,o.data),width:o.width,height:o.height}:null}if(t!==void 0&&t.length>0){i=new Ds(this.manager),i.setCrossOrigin(this.crossOrigin);for(let o=0,a=t.length;o<a;o++){let l=t[o],c=l.url;if(Array.isArray(c)){let h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u],m=await r(f);m!==null&&(m instanceof HTMLImageElement?h.push(m):h.push(new Le(m.data,m.width,m.height)))}n[l.uuid]=new ci(h)}else{let h=await r(l.url);n[l.uuid]=new ci(h)}}}return n}parseTextures(t,e){function n(r,o){return typeof r=="number"?r:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",r),o[r])}let i={};if(t!==void 0)for(let r=0,o=t.length;r<o;r++){let a=t[r];a.image===void 0&&console.warn('THREE.ObjectLoader: No "image" specified for',a.uuid),e[a.image]===void 0&&console.warn("THREE.ObjectLoader: Undefined image",a.image);let l=e[a.image],c=l.data,h;Array.isArray(c)?(h=new ys,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new Le:h=new Ae,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=a.uuid,a.name!==void 0&&(h.name=a.name),a.mapping!==void 0&&(h.mapping=n(a.mapping,bM)),a.channel!==void 0&&(h.channel=a.channel),a.offset!==void 0&&h.offset.fromArray(a.offset),a.repeat!==void 0&&h.repeat.fromArray(a.repeat),a.center!==void 0&&h.center.fromArray(a.center),a.rotation!==void 0&&(h.rotation=a.rotation),a.wrap!==void 0&&(h.wrapS=n(a.wrap[0],Ip),h.wrapT=n(a.wrap[1],Ip)),a.format!==void 0&&(h.format=a.format),a.internalFormat!==void 0&&(h.internalFormat=a.internalFormat),a.type!==void 0&&(h.type=a.type),a.colorSpace!==void 0&&(h.colorSpace=a.colorSpace),a.minFilter!==void 0&&(h.minFilter=n(a.minFilter,Dp)),a.magFilter!==void 0&&(h.magFilter=n(a.magFilter,Dp)),a.anisotropy!==void 0&&(h.anisotropy=a.anisotropy),a.flipY!==void 0&&(h.flipY=a.flipY),a.generateMipmaps!==void 0&&(h.generateMipmaps=a.generateMipmaps),a.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=a.premultiplyAlpha),a.unpackAlignment!==void 0&&(h.unpackAlignment=a.unpackAlignment),a.compareFunction!==void 0&&(h.compareFunction=a.compareFunction),a.userData!==void 0&&(h.userData=a.userData),i[a.uuid]=h}return i}parseObject(t,e,n,i,r){let o;function a(d){return e[d]===void 0&&console.warn("THREE.ObjectLoader: Undefined geometry",d),e[d]}function l(d){if(d!==void 0){if(Array.isArray(d)){let f=[];for(let m=0,v=d.length;m<v;m++){let g=d[m];n[g]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",g),f.push(n[g])}return f}return n[d]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",d),n[d]}}function c(d){return i[d]===void 0&&console.warn("THREE.ObjectLoader: Undefined texture",d),i[d]}let h,u;switch(t.type){case"Scene":o=new Fi,t.background!==void 0&&(Number.isInteger(t.background)?o.background=new ut(t.background):o.background=c(t.background)),t.environment!==void 0&&(o.environment=c(t.environment)),t.fog!==void 0&&(t.fog.type==="Fog"?o.fog=new Pl(t.fog.color,t.fog.near,t.fog.far):t.fog.type==="FogExp2"&&(o.fog=new Cl(t.fog.color,t.fog.density)),t.fog.name!==""&&(o.fog.name=t.fog.name)),t.backgroundBlurriness!==void 0&&(o.backgroundBlurriness=t.backgroundBlurriness),t.backgroundIntensity!==void 0&&(o.backgroundIntensity=t.backgroundIntensity),t.backgroundRotation!==void 0&&o.backgroundRotation.fromArray(t.backgroundRotation),t.environmentIntensity!==void 0&&(o.environmentIntensity=t.environmentIntensity),t.environmentRotation!==void 0&&o.environmentRotation.fromArray(t.environmentRotation);break;case"PerspectiveCamera":o=new Ee(t.fov,t.aspect,t.near,t.far),t.focus!==void 0&&(o.focus=t.focus),t.zoom!==void 0&&(o.zoom=t.zoom),t.filmGauge!==void 0&&(o.filmGauge=t.filmGauge),t.filmOffset!==void 0&&(o.filmOffset=t.filmOffset),t.view!==void 0&&(o.view=Object.assign({},t.view));break;case"OrthographicCamera":o=new Ni(t.left,t.right,t.top,t.bottom,t.near,t.far),t.zoom!==void 0&&(o.zoom=t.zoom),t.view!==void 0&&(o.view=Object.assign({},t.view));break;case"AmbientLight":o=new xc(t.color,t.intensity);break;case"DirectionalLight":o=new br(t.color,t.intensity),o.target=t.target||"";break;case"PointLight":o=new vc(t.color,t.intensity,t.distance,t.decay);break;case"RectAreaLight":o=new _c(t.color,t.intensity,t.width,t.height);break;case"SpotLight":o=new gc(t.color,t.intensity,t.distance,t.angle,t.penumbra,t.decay),o.target=t.target||"";break;case"HemisphereLight":o=new Mr(t.color,t.groundColor,t.intensity);break;case"LightProbe":o=new Mc().fromJSON(t);break;case"SkinnedMesh":h=a(t.geometry),u=l(t.material),o=new Ll(h,u),t.bindMode!==void 0&&(o.bindMode=t.bindMode),t.bindMatrix!==void 0&&o.bindMatrix.fromArray(t.bindMatrix),t.skeleton!==void 0&&(o.skeleton=t.skeleton);break;case"Mesh":h=a(t.geometry),u=l(t.material),o=new $t(h,u);break;case"InstancedMesh":h=a(t.geometry),u=l(t.material);let d=t.count,f=t.instanceMatrix,m=t.instanceColor;o=new Nl(h,u,d),o.instanceMatrix=new Oi(new Float32Array(f.array),16),m!==void 0&&(o.instanceColor=new Oi(new Float32Array(m.array),m.itemSize));break;case"BatchedMesh":h=a(t.geometry),u=l(t.material),o=new Fl(t.maxInstanceCount,t.maxVertexCount,t.maxIndexCount,u),o.geometry=h,o.perObjectFrustumCulled=t.perObjectFrustumCulled,o.sortObjects=t.sortObjects,o._drawRanges=t.drawRanges,o._reservedRanges=t.reservedRanges,o._visibility=t.visibility,o._active=t.active,o._bounds=t.bounds.map(v=>{let g=new ze;g.min.fromArray(v.boxMin),g.max.fromArray(v.boxMax);let p=new De;return p.radius=v.sphereRadius,p.center.fromArray(v.sphereCenter),{boxInitialized:v.boxInitialized,box:g,sphereInitialized:v.sphereInitialized,sphere:p}}),o._maxInstanceCount=t.maxInstanceCount,o._maxVertexCount=t.maxVertexCount,o._maxIndexCount=t.maxIndexCount,o._geometryInitialized=t.geometryInitialized,o._geometryCount=t.geometryCount,o._matricesTexture=c(t.matricesTexture.uuid),t.colorsTexture!==void 0&&(o._colorsTexture=c(t.colorsTexture.uuid));break;case"LOD":o=new Dl;break;case"Line":o=new Xn(a(t.geometry),l(t.material));break;case"LineLoop":o=new zl(a(t.geometry),l(t.material));break;case"LineSegments":o=new bn(a(t.geometry),l(t.material));break;case"PointCloud":case"Points":o=new kl(a(t.geometry),l(t.material));break;case"Sprite":o=new Il(l(t.material));break;case"Group":o=new Vn;break;case"Bone":o=new Mo;break;default:o=new ie}if(o.uuid=t.uuid,t.name!==void 0&&(o.name=t.name),t.matrix!==void 0?(o.matrix.fromArray(t.matrix),t.matrixAutoUpdate!==void 0&&(o.matrixAutoUpdate=t.matrixAutoUpdate),o.matrixAutoUpdate&&o.matrix.decompose(o.position,o.quaternion,o.scale)):(t.position!==void 0&&o.position.fromArray(t.position),t.rotation!==void 0&&o.rotation.fromArray(t.rotation),t.quaternion!==void 0&&o.quaternion.fromArray(t.quaternion),t.scale!==void 0&&o.scale.fromArray(t.scale)),t.up!==void 0&&o.up.fromArray(t.up),t.castShadow!==void 0&&(o.castShadow=t.castShadow),t.receiveShadow!==void 0&&(o.receiveShadow=t.receiveShadow),t.shadow&&(t.shadow.intensity!==void 0&&(o.shadow.intensity=t.shadow.intensity),t.shadow.bias!==void 0&&(o.shadow.bias=t.shadow.bias),t.shadow.normalBias!==void 0&&(o.shadow.normalBias=t.shadow.normalBias),t.shadow.radius!==void 0&&(o.shadow.radius=t.shadow.radius),t.shadow.mapSize!==void 0&&o.shadow.mapSize.fromArray(t.shadow.mapSize),t.shadow.camera!==void 0&&(o.shadow.camera=this.parseObject(t.shadow.camera))),t.visible!==void 0&&(o.visible=t.visible),t.frustumCulled!==void 0&&(o.frustumCulled=t.frustumCulled),t.renderOrder!==void 0&&(o.renderOrder=t.renderOrder),t.userData!==void 0&&(o.userData=t.userData),t.layers!==void 0&&(o.layers.mask=t.layers),t.children!==void 0){let d=t.children;for(let f=0;f<d.length;f++)o.add(this.parseObject(d[f],e,n,i,r))}if(t.animations!==void 0){let d=t.animations;for(let f=0;f<d.length;f++){let m=d[f];o.animations.push(r[m])}}if(t.type==="LOD"){t.autoUpdate!==void 0&&(o.autoUpdate=t.autoUpdate);let d=t.levels;for(let f=0;f<d.length;f++){let m=d[f],v=o.getObjectByProperty("uuid",m.object);v!==void 0&&o.addLevel(v,m.distance,m.hysteresis)}}return o}bindSkeletons(t,e){Object.keys(e).length!==0&&t.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=e[n.skeleton];i===void 0?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(t){t.traverse(function(e){if(e.isDirectionalLight||e.isSpotLight){let n=e.target,i=t.getObjectByProperty("uuid",n);i!==void 0?e.target=i:e.target=new ie}})}},bM={UVMapping:Cc,CubeReflectionMapping:pi,CubeRefractionMapping:Di,EquirectangularReflectionMapping:oo,EquirectangularRefractionMapping:ao,CubeUVReflectionMapping:wr},Ip={RepeatWrapping:Li,ClampToEdgeWrapping:_n,MirroredRepeatWrapping:lo},Dp={NearestFilter:Re,NearestMipmapNearestFilter:vd,NearestMipmapLinearFilter:sr,LinearFilter:ge,LinearMipmapNearestFilter:Jr,LinearMipmapLinearFilter:yn},Uu=class extends Ze{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=hi.get(t);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(c=>{e&&e(c),r.manager.itemEnd(t)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return hi.add(t,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){i&&i(c),hi.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});hi.add(t,l),r.manager.itemStart(t)}},Na,Bo=class{static getContext(){return Na===void 0&&(Na=new(window.AudioContext||window.webkitAudioContext)),Na}static setContext(t){Na=t}},Nu=class extends Ze{constructor(t){super(t)}load(t,e,n,i){let r=this,o=new Un(this.manager);o.setResponseType("arraybuffer"),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(l){try{let c=l.slice(0);Bo.getContext().decodeAudioData(c,function(u){e(u)}).catch(a)}catch(c){a(c)}},n,i);function a(l){i?i(l):console.error(l),r.manager.itemError(t)}}},Lp=new Ut,Up=new Ut,ts=new Ut,Fu=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Ee,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Ee,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(t){let e=this._cache;if(e.focus!==t.focus||e.fov!==t.fov||e.aspect!==t.aspect*this.aspect||e.near!==t.near||e.far!==t.far||e.zoom!==t.zoom||e.eyeSep!==this.eyeSep){e.focus=t.focus,e.fov=t.fov,e.aspect=t.aspect*this.aspect,e.near=t.near,e.far=t.far,e.zoom=t.zoom,e.eyeSep=this.eyeSep,ts.copy(t.projectionMatrix);let i=e.eyeSep/2,r=i*e.near/e.focus,o=e.near*Math.tan(fs*e.fov*.5)/e.zoom,a,l;Up.elements[12]=-i,Lp.elements[12]=i,a=-o*e.aspect+r,l=o*e.aspect+r,ts.elements[0]=2*e.near/(l-a),ts.elements[8]=(l+a)/(l-a),this.cameraL.projectionMatrix.copy(ts),a=-o*e.aspect-r,l=o*e.aspect-r,ts.elements[0]=2*e.near/(l-a),ts.elements[8]=(l+a)/(l-a),this.cameraR.projectionMatrix.copy(ts)}this.cameraL.matrixWorld.copy(t.matrixWorld).multiply(Up),this.cameraR.matrixWorld.copy(t.matrixWorld).multiply(Lp)}},Sc=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Np(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Np();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Np(){return performance.now()}var es=new A,Fp=new xe,wM=new A,ns=new A,Ou=class extends ie{constructor(){super(),this.type="AudioListener",this.context=Bo.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new Sc}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(t){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=t,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}updateMatrixWorld(t){super.updateMatrixWorld(t);let e=this.context.listener,n=this.up;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(es,Fp,wM),ns.set(0,0,-1).applyQuaternion(Fp),e.positionX){let i=this.context.currentTime+this.timeDelta;e.positionX.linearRampToValueAtTime(es.x,i),e.positionY.linearRampToValueAtTime(es.y,i),e.positionZ.linearRampToValueAtTime(es.z,i),e.forwardX.linearRampToValueAtTime(ns.x,i),e.forwardY.linearRampToValueAtTime(ns.y,i),e.forwardZ.linearRampToValueAtTime(ns.z,i),e.upX.linearRampToValueAtTime(n.x,i),e.upY.linearRampToValueAtTime(n.y,i),e.upZ.linearRampToValueAtTime(n.z,i)}else e.setPosition(es.x,es.y,es.z),e.setOrientation(ns.x,ns.y,ns.z,n.x,n.y,n.z)}},Ec=class extends ie{constructor(t){super(),this.type="Audio",this.listener=t,this.context=t.context,this.gain=this.context.createGain(),this.gain.connect(t.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(t){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=t,this.connect(),this}setMediaElementSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(t),this.connect(),this}setMediaStreamSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(t),this.connect(),this}setBuffer(t){return this.buffer=t,this.sourceType="buffer",this.autoplay&&this.play(),this}play(t=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+t;let e=this.context.createBufferSource();return e.buffer=this.buffer,e.loop=this.loop,e.loopStart=this.loopStart,e.loopEnd=this.loopEnd,e.onended=this.onEnded.bind(this),e.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=e,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(t=0){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+t),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].connect(this.filters[t]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].disconnect(this.filters[t]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(t){return t||(t=[]),this._connected===!0?(this.disconnect(),this.filters=t.slice(),this.connect()):this.filters=t.slice(),this}setDetune(t){return this.detune=t,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(t){return this.setFilters(t?[t]:[])}setPlaybackRate(t){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=t,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(t){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=t,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(t){return this.loopStart=t,this}setLoopEnd(t){return this.loopEnd=t,this}getVolume(){return this.gain.gain.value}setVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}},is=new A,Op=new xe,SM=new A,ss=new A,Bu=class extends Ec{constructor(t){super(t),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){super.connect(),this.panner.connect(this.gain)}disconnect(){super.disconnect(),this.panner.disconnect(this.gain)}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(t){return this.panner.refDistance=t,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(t){return this.panner.rolloffFactor=t,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(t){return this.panner.distanceModel=t,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(t){return this.panner.maxDistance=t,this}setDirectionalCone(t,e,n){return this.panner.coneInnerAngle=t,this.panner.coneOuterAngle=e,this.panner.coneOuterGain=n,this}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(is,Op,SM),ss.set(0,0,1).applyQuaternion(Op);let e=this.panner;if(e.positionX){let n=this.context.currentTime+this.listener.timeDelta;e.positionX.linearRampToValueAtTime(is.x,n),e.positionY.linearRampToValueAtTime(is.y,n),e.positionZ.linearRampToValueAtTime(is.z,n),e.orientationX.linearRampToValueAtTime(ss.x,n),e.orientationY.linearRampToValueAtTime(ss.y,n),e.orientationZ.linearRampToValueAtTime(ss.z,n)}else e.setPosition(is.x,is.y,is.z),e.setOrientation(ss.x,ss.y,ss.z)}},zu=class{constructor(t,e=2048){this.analyser=t.context.createAnalyser(),this.analyser.fftSize=e,this.data=new Uint8Array(this.analyser.frequencyBinCount),t.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let t=0,e=this.getFrequencyData();for(let n=0;n<e.length;n++)t+=e[n];return t/e.length}},Tc=class{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,r,o;switch(e){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let n=this.buffer,i=this.valueSize,r=t*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=e}else{o+=e;let a=e/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(t){let e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,n=this.buffer,i=t*e+e,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=e*this._origIndex;this._mixBufferRegion(n,i,l,1-r,e)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){a.setValue(n,i);break}}saveOriginalState(){let t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let r=n,o=i;r!==o;++r)e[r]=e[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)t[e+o]=t[n+o]}_slerp(t,e,n,i){xe.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,r){let o=this._workIndex*r;xe.multiplyQuaternionsFlat(t,o,t,e,t,n),xe.slerpFlat(t,e,t,e,t,o,i)}_lerp(t,e,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let l=e+a;t[l]=t[l]*o+t[n+a]*i}}_lerpAdditive(t,e,n,i,r){for(let o=0;o!==r;++o){let a=e+o;t[a]=t[a]+t[n+o]*i}}},Dd="\\[\\]\\.:\\/",EM=new RegExp("["+Dd+"]","g"),Ld="[^"+Dd+"]",TM="[^"+Dd.replace("\\.","")+"]",AM=/((?:WC+[\/:])*)/.source.replace("WC",Ld),RM=/(WCOD+)?/.source.replace("WCOD",TM),CM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ld),PM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ld),IM=new RegExp("^"+AM+RM+CM+PM+"$"),DM=["material","materials","bones","map"],ku=class{constructor(t,e,n){let i=n||he.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},he=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(EM,"")}static parseTrackName(t){let e=IM.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);DM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};he.Composite=ku;he.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};he.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};he.prototype.GetterByBindingType=[he.prototype._getValue_direct,he.prototype._getValue_array,he.prototype._getValue_arrayElement,he.prototype._getValue_toArray];he.prototype.SetterByBindingTypeAndVersioning=[[he.prototype._setValue_direct,he.prototype._setValue_direct_setNeedsUpdate,he.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[he.prototype._setValue_array,he.prototype._setValue_array_setNeedsUpdate,he.prototype._setValue_array_setMatrixWorldNeedsUpdate],[he.prototype._setValue_arrayElement,he.prototype._setValue_arrayElement_setNeedsUpdate,he.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[he.prototype._setValue_fromArray,he.prototype._setValue_fromArray_setNeedsUpdate,he.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Hu=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=un(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let t={};this._indicesByUUID=t;for(let n=0,i=arguments.length;n!==i;++n)t[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let e=this;this.stats={objects:{get total(){return e._objects.length},get inUse(){return this.total-e.nCachedObjects_}},get bindingsPerObject(){return e._bindings.length}}}add(){let t=this._objects,e=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,o=r.length,a,l=t.length,c=this.nCachedObjects_;for(let h=0,u=arguments.length;h!==u;++h){let d=arguments[h],f=d.uuid,m=e[f];if(m===void 0){m=l++,e[f]=m,t.push(d);for(let v=0,g=o;v!==g;++v)r[v].push(new he(d,n[v],i[v]))}else if(m<c){a=t[m];let v=--c,g=t[v];e[g.uuid]=m,t[m]=g,e[f]=v,t[v]=d;for(let p=0,y=o;p!==y;++p){let x=r[p],_=x[v],P=x[m];x[m]=_,P===void 0&&(P=new he(d,n[p],i[p])),x[v]=P}}else t[m]!==a&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_;for(let o=0,a=arguments.length;o!==a;++o){let l=arguments[o],c=l.uuid,h=e[c];if(h!==void 0&&h>=r){let u=r++,d=t[u];e[d.uuid]=h,t[h]=d,e[c]=u,t[u]=l;for(let f=0,m=i;f!==m;++f){let v=n[f],g=v[u],p=v[h];v[h]=g,v[u]=p}}}this.nCachedObjects_=r}uncache(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_,o=t.length;for(let a=0,l=arguments.length;a!==l;++a){let c=arguments[a],h=c.uuid,u=e[h];if(u!==void 0)if(delete e[h],u<r){let d=--r,f=t[d],m=--o,v=t[m];e[f.uuid]=u,t[u]=f,e[v.uuid]=d,t[d]=v,t.pop();for(let g=0,p=i;g!==p;++g){let y=n[g],x=y[d],_=y[m];y[u]=x,y[d]=_,y.pop()}}else{let d=--o,f=t[d];d>0&&(e[f.uuid]=u),t[u]=f,t.pop();for(let m=0,v=i;m!==v;++m){let g=n[m];g[u]=g[d],g.pop()}}}this.nCachedObjects_=r}subscribe_(t,e){let n=this._bindingsIndicesByPath,i=n[t],r=this._bindings;if(i!==void 0)return r[i];let o=this._paths,a=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,u=new Array(c);i=r.length,n[t]=i,o.push(t),a.push(e),r.push(u);for(let d=h,f=l.length;d!==f;++d){let m=l[d];u[d]=new he(m,t,e)}return u}unsubscribe_(t){let e=this._bindingsIndicesByPath,n=e[t];if(n!==void 0){let i=this._paths,r=this._parsedPaths,o=this._bindings,a=o.length-1,l=o[a],c=t[a];e[c]=n,o[n]=l,o.pop(),r[n]=r[a],r.pop(),i[n]=i[a],i.pop()}}},Ac=class{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;let r=e.tracks,o=r.length,a=new Array(o),l={endingStart:ls,endingEnd:ls};for(let c=0;c!==o;++c){let h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=wm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){let i=this._clip.duration,r=t._clip.duration,o=r/i,a=i/r;t.warp(1,o,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=t/o,c[1]=e/o,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}let r=this._startTime;if(r!==null){let l=(t-r)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);let o=this._updateTime(e),a=this._updateWeight(t);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Td:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case Nc:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(i,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,n=this.loop,i=this.time+t,r=this._loopCount,o=n===Sm;if(t===0)return r===-1?i:o&&(r&1)===1?e-i:i;if(n===bm){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=e||i<0){let a=Math.floor(i/e);i-=e*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){let c=t<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return e-i}return i}_setEndings(t,e,n){let i=this._interpolantSettings;n?(i.endingStart=cs,i.endingEnd=cs):(t?i.endingStart=this.zeroSlopeAtStart?cs:ls:i.endingStart=ho,e?i.endingEnd=this.zeroSlopeAtEnd?cs:ls:i.endingEnd=ho)}_scheduleFading(t,e,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=e,a[1]=r+t,l[1]=n,this}},LM=new Float32Array(1),Vu=class extends Mn{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){let n=t._localRoot||this._root,i=t._clip.tracks,r=i.length,o=t._propertyBindings,a=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){let d=i[u],f=d.name,m=h[f];if(m!==void 0)++m.referenceCount,o[u]=m;else{if(m=o[u],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,l,f));continue}let v=e&&e._propertyBindings[u].binding.parsedPath;m=new Tc(he.create(n,f,v),d.ValueTypeName,d.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,l,f),o[u]=m}a[u].resultBuffer=m.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let n=(t._localRoot||this._root).uuid,i=t._clip.uuid,r=this._actionsByClip[i];this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,i,n)}let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){let i=this._actions,r=this._actionsByClip,o=r[e];if(o===void 0)o={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=o;else{let a=o.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=i.length,i.push(t),o.actionByRoot[n]=t}_removeInactiveAction(t){let e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;let r=t._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;let u=a.actionByRoot,d=(t._localRoot||this._root).uuid;delete u[d],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){let e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){let e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i[e];o===void 0&&(o={},i[e]=o),o[n]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){let e=this._bindings,n=t.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(t){let e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){let e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=t[e];return n===void 0&&(n=new Lo(new Float32Array(2),new Float32Array(2),1,LM),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){let e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,r=e[i];t.__cacheIndex=i,e[i]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){let i=e||this._root,r=i.uuid,o=typeof t=="string"?Is.findByName(i,t):t,a=o!==null?o.uuid:t,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Nc),l!==void 0){let u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new Ac(this,o,e,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(t,e){let n=e||this._root,i=n.uuid,r=typeof t=="string"?Is.findByName(n,t):t,o=r?r.uuid:t,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;let e=this._actions,n=this._nActiveActions,i=this.time+=t,r=Math.sign(t),o=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(i,t,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,n=t.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,u=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(t){let e=t.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[e];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,r=i[e];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){let n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},Gu=class s{constructor(t){this.value=t}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},UM=0,Wu=class extends Mn{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:UM++}),this.name="",this.usage=uo,this.uniforms=[]}add(t){return this.uniforms.push(t),this}remove(t){let e=this.uniforms.indexOf(t);return e!==-1&&this.uniforms.splice(e,1),this}setName(t){return this.name=t,this}setUsage(t){return this.usage=t,this}dispose(){return this.dispatchEvent({type:"dispose"}),this}copy(t){this.name=t.name,this.usage=t.usage;let e=t.uniforms;this.uniforms.length=0;for(let n=0,i=e.length;n<i;n++){let r=Array.isArray(e[n])?e[n]:[e[n]];for(let o=0;o<r.length;o++)this.uniforms.push(r[o].clone())}return this}clone(){return new this.constructor().copy(this)}},Nn=class extends gr{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},qu=class{constructor(t,e,n,i,r){this.isGLBufferAttribute=!0,this.name="",this.buffer=t,this.type=e,this.itemSize=n,this.elementSize=i,this.count=r,this.version=0}set needsUpdate(t){t===!0&&this.version++}setBuffer(t){return this.buffer=t,this}setType(t,e){return this.type=t,this.elementSize=e,this}setItemSize(t){return this.itemSize=t,this}setCount(t){return this.count=t,this}},Bp=new Ut,Xu=class{constructor(t,e,n=0,i=1/0){this.ray=new Ui(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new fr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Bp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bp),this}intersectObject(t,e=!0,n=[]){return Yu(t,this,n,e),n.sort(zp),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Yu(t[i],this,n,e);return n.sort(zp),n}};function zp(s,t){return s.distance-t.distance}function Yu(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Yu(r[o],t,e,!0)}}var Zu=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(we(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},$u=class{constructor(t=1,e=0,n=0){return this.radius=t,this.theta=e,this.y=n,this}set(t,e,n){return this.radius=t,this.theta=e,this.y=n,this}copy(t){return this.radius=t.radius,this.theta=t.theta,this.y=t.y,this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+n*n),this.theta=Math.atan2(t,n),this.y=e,this}clone(){return new this.constructor().copy(this)}},Ju=class s{constructor(t,e,n,i){s.prototype.isMatrix2=!0,this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}},kp=new q,Ku=class{constructor(t=new q(1/0,1/0),e=new q(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=kp.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,kp).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Hp=new A,Fa=new A,Qu=class{constructor(t=new A,e=new A){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Hp.subVectors(t,this.start),Fa.subVectors(this.end,this.start);let n=Fa.dot(Fa),r=Fa.dot(Hp)/n;return e&&(r=we(r,0,1)),r}closestPointToPoint(t,e,n){let i=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(i).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},Vp=new A,ju=class extends ie{constructor(t,e){super(),this.light=t,this.matrixAutoUpdate=!1,this.color=e,this.type="SpotLightHelper";let n=new kt,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let o=0,a=1,l=32;o<l;o++,a++){let c=o/l*Math.PI*2,h=a/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new pt(i,3));let r=new ke({fog:!1,toneMapped:!1});this.cone=new bn(n,r),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorld.copy(this.light.matrixWorld);let t=this.light.distance?this.light.distance:1e3,e=t*Math.tan(this.light.angle);this.cone.scale.set(e,e,t),Vp.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(Vp),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},Ii=new A,Oa=new Ut,Gh=new Ut,td=class extends bn{constructor(t){let e=Qm(t),n=new kt,i=[],r=[],o=new ut(0,0,1),a=new ut(0,1,0);for(let c=0;c<e.length;c++){let h=e[c];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(o.r,o.g,o.b),r.push(a.r,a.g,a.b))}n.setAttribute("position",new pt(i,3)),n.setAttribute("color",new pt(r,3));let l=new ke({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,l),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=t,this.bones=e,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1}updateMatrixWorld(t){let e=this.bones,n=this.geometry,i=n.getAttribute("position");Gh.copy(this.root.matrixWorld).invert();for(let r=0,o=0;r<e.length;r++){let a=e[r];a.parent&&a.parent.isBone&&(Oa.multiplyMatrices(Gh,a.matrixWorld),Ii.setFromMatrixPosition(Oa),i.setXYZ(o,Ii.x,Ii.y,Ii.z),Oa.multiplyMatrices(Gh,a.parent.matrixWorld),Ii.setFromMatrixPosition(Oa),i.setXYZ(o+1,Ii.x,Ii.y,Ii.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(t)}dispose(){this.geometry.dispose(),this.material.dispose()}};function Qm(s){let t=[];s.isBone===!0&&t.push(s);for(let e=0;e<s.children.length;e++)t.push.apply(t,Qm(s.children[e]));return t}var ed=class extends $t{constructor(t,e,n){let i=new Ts(e,4,2),r=new qn({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=t,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},NM=new A,Gp=new ut,Wp=new ut,nd=class extends ie{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new Do(e);i.rotateY(Math.PI*.5),this.material=new qn({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=i.getAttribute("position"),o=new Float32Array(r.count*3);i.setAttribute("color",new ae(o,3)),this.add(new $t(i,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let t=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let e=t.geometry.getAttribute("color");Gp.copy(this.light.color),Wp.copy(this.light.groundColor);for(let n=0,i=e.count;n<i;n++){let r=n<i/2?Gp:Wp;e.setXYZ(n,r.r,r.g,r.b)}e.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),t.lookAt(NM.setFromMatrixPosition(this.light.matrixWorld).negate())}},id=class extends bn{constructor(t=10,e=10,n=4473924,i=8947848){n=new ut(n),i=new ut(i);let r=e/2,o=t/e,a=t/2,l=[],c=[];for(let d=0,f=0,m=-a;d<=e;d++,m+=o){l.push(-a,0,m,a,0,m),l.push(m,0,-a,m,0,a);let v=d===r?n:i;v.toArray(c,f),f+=3,v.toArray(c,f),f+=3,v.toArray(c,f),f+=3,v.toArray(c,f),f+=3}let h=new kt;h.setAttribute("position",new pt(l,3)),h.setAttribute("color",new pt(c,3));let u=new ke({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},sd=class extends bn{constructor(t=10,e=16,n=8,i=64,r=4473924,o=8947848){r=new ut(r),o=new ut(o);let a=[],l=[];if(e>1)for(let u=0;u<e;u++){let d=u/e*(Math.PI*2),f=Math.sin(d)*t,m=Math.cos(d)*t;a.push(0,0,0),a.push(f,0,m);let v=u&1?r:o;l.push(v.r,v.g,v.b),l.push(v.r,v.g,v.b)}for(let u=0;u<n;u++){let d=u&1?r:o,f=t-t/n*u;for(let m=0;m<i;m++){let v=m/i*(Math.PI*2),g=Math.sin(v)*f,p=Math.cos(v)*f;a.push(g,0,p),l.push(d.r,d.g,d.b),v=(m+1)/i*(Math.PI*2),g=Math.sin(v)*f,p=Math.cos(v)*f,a.push(g,0,p),l.push(d.r,d.g,d.b)}}let c=new kt;c.setAttribute("position",new pt(a,3)),c.setAttribute("color",new pt(l,3));let h=new ke({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},qp=new A,Ba=new A,Xp=new A,rd=class extends ie{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",e===void 0&&(e=1);let i=new kt;i.setAttribute("position",new pt([-e,e,0,e,e,0,e,-e,0,-e,-e,0,-e,e,0],3));let r=new ke({fog:!1,toneMapped:!1});this.lightPlane=new Xn(i,r),this.add(this.lightPlane),i=new kt,i.setAttribute("position",new pt([0,0,0,0,0,1],3)),this.targetLine=new Xn(i,r),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),qp.setFromMatrixPosition(this.light.matrixWorld),Ba.setFromMatrixPosition(this.light.target.matrixWorld),Xp.subVectors(Ba,qp),this.lightPlane.lookAt(Ba),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(Ba),this.targetLine.scale.z=Xp.length()}},za=new A,be=new mr,od=class extends bn{constructor(t){let e=new kt,n=new ke({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],o={};a("n1","n2"),a("n2","n4"),a("n4","n3"),a("n3","n1"),a("f1","f2"),a("f2","f4"),a("f4","f3"),a("f3","f1"),a("n1","f1"),a("n2","f2"),a("n3","f3"),a("n4","f4"),a("p","n1"),a("p","n2"),a("p","n3"),a("p","n4"),a("u1","u2"),a("u2","u3"),a("u3","u1"),a("c","t"),a("p","c"),a("cn1","cn2"),a("cn3","cn4"),a("cf1","cf2"),a("cf3","cf4");function a(m,v){l(m),l(v)}function l(m){i.push(0,0,0),r.push(0,0,0),o[m]===void 0&&(o[m]=[]),o[m].push(i.length/3-1)}e.setAttribute("position",new pt(i,3)),e.setAttribute("color",new pt(r,3)),super(e,n),this.type="CameraHelper",this.camera=t,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=o,this.update();let c=new ut(16755200),h=new ut(16711680),u=new ut(43775),d=new ut(16777215),f=new ut(3355443);this.setColors(c,h,u,d,f)}setColors(t,e,n,i,r){let a=this.geometry.getAttribute("color");a.setXYZ(0,t.r,t.g,t.b),a.setXYZ(1,t.r,t.g,t.b),a.setXYZ(2,t.r,t.g,t.b),a.setXYZ(3,t.r,t.g,t.b),a.setXYZ(4,t.r,t.g,t.b),a.setXYZ(5,t.r,t.g,t.b),a.setXYZ(6,t.r,t.g,t.b),a.setXYZ(7,t.r,t.g,t.b),a.setXYZ(8,t.r,t.g,t.b),a.setXYZ(9,t.r,t.g,t.b),a.setXYZ(10,t.r,t.g,t.b),a.setXYZ(11,t.r,t.g,t.b),a.setXYZ(12,t.r,t.g,t.b),a.setXYZ(13,t.r,t.g,t.b),a.setXYZ(14,t.r,t.g,t.b),a.setXYZ(15,t.r,t.g,t.b),a.setXYZ(16,t.r,t.g,t.b),a.setXYZ(17,t.r,t.g,t.b),a.setXYZ(18,t.r,t.g,t.b),a.setXYZ(19,t.r,t.g,t.b),a.setXYZ(20,t.r,t.g,t.b),a.setXYZ(21,t.r,t.g,t.b),a.setXYZ(22,t.r,t.g,t.b),a.setXYZ(23,t.r,t.g,t.b),a.setXYZ(24,e.r,e.g,e.b),a.setXYZ(25,e.r,e.g,e.b),a.setXYZ(26,e.r,e.g,e.b),a.setXYZ(27,e.r,e.g,e.b),a.setXYZ(28,e.r,e.g,e.b),a.setXYZ(29,e.r,e.g,e.b),a.setXYZ(30,e.r,e.g,e.b),a.setXYZ(31,e.r,e.g,e.b),a.setXYZ(32,n.r,n.g,n.b),a.setXYZ(33,n.r,n.g,n.b),a.setXYZ(34,n.r,n.g,n.b),a.setXYZ(35,n.r,n.g,n.b),a.setXYZ(36,n.r,n.g,n.b),a.setXYZ(37,n.r,n.g,n.b),a.setXYZ(38,i.r,i.g,i.b),a.setXYZ(39,i.r,i.g,i.b),a.setXYZ(40,r.r,r.g,r.b),a.setXYZ(41,r.r,r.g,r.b),a.setXYZ(42,r.r,r.g,r.b),a.setXYZ(43,r.r,r.g,r.b),a.setXYZ(44,r.r,r.g,r.b),a.setXYZ(45,r.r,r.g,r.b),a.setXYZ(46,r.r,r.g,r.b),a.setXYZ(47,r.r,r.g,r.b),a.setXYZ(48,r.r,r.g,r.b),a.setXYZ(49,r.r,r.g,r.b),a.needsUpdate=!0}update(){let t=this.geometry,e=this.pointMap,n=1,i=1;be.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),Se("c",e,t,be,0,0,-1),Se("t",e,t,be,0,0,1),Se("n1",e,t,be,-n,-i,-1),Se("n2",e,t,be,n,-i,-1),Se("n3",e,t,be,-n,i,-1),Se("n4",e,t,be,n,i,-1),Se("f1",e,t,be,-n,-i,1),Se("f2",e,t,be,n,-i,1),Se("f3",e,t,be,-n,i,1),Se("f4",e,t,be,n,i,1),Se("u1",e,t,be,n*.7,i*1.1,-1),Se("u2",e,t,be,-n*.7,i*1.1,-1),Se("u3",e,t,be,0,i*2,-1),Se("cf1",e,t,be,-n,0,1),Se("cf2",e,t,be,n,0,1),Se("cf3",e,t,be,0,-i,1),Se("cf4",e,t,be,0,i,1),Se("cn1",e,t,be,-n,0,-1),Se("cn2",e,t,be,n,0,-1),Se("cn3",e,t,be,0,-i,-1),Se("cn4",e,t,be,0,i,-1),t.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};function Se(s,t,e,n,i,r,o){za.set(i,r,o).unproject(n);let a=t[s];if(a!==void 0){let l=e.getAttribute("position");for(let c=0,h=a.length;c<h;c++)l.setXYZ(a[c],za.x,za.y,za.z)}}var ka=new ze,ad=class extends bn{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new kt;r.setIndex(new ae(n,1)),r.setAttribute("position",new ae(i,3)),super(r,new ke({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(t){if(t!==void 0&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),this.object!==void 0&&ka.setFromObject(this.object),ka.isEmpty())return;let e=ka.min,n=ka.max,i=this.geometry.attributes.position,r=i.array;r[0]=n.x,r[1]=n.y,r[2]=n.z,r[3]=e.x,r[4]=n.y,r[5]=n.z,r[6]=e.x,r[7]=e.y,r[8]=n.z,r[9]=n.x,r[10]=e.y,r[11]=n.z,r[12]=n.x,r[13]=n.y,r[14]=e.z,r[15]=e.x,r[16]=n.y,r[17]=e.z,r[18]=e.x,r[19]=e.y,r[20]=e.z,r[21]=n.x,r[22]=e.y,r[23]=e.z,i.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}},ld=class extends bn{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new kt;r.setIndex(new ae(n,1)),r.setAttribute("position",new pt(i,3)),super(r,new ke({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){let e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){this.geometry.dispose(),this.material.dispose()}},cd=class extends Xn{constructor(t,e=1,n=16776960){let i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],o=new kt;o.setAttribute("position",new pt(r,3)),o.computeBoundingSphere(),super(o,new ke({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=t,this.size=e;let a=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new kt;l.setAttribute("position",new pt(a,3)),l.computeBoundingSphere(),this.add(new $t(l,new qn({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(t){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(t)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},Yp=new A,Ha,Wh,hd=class extends ie{constructor(t=new A(0,0,1),e=new A(0,0,0),n=1,i=16776960,r=n*.2,o=r*.2){super(),this.type="ArrowHelper",Ha===void 0&&(Ha=new kt,Ha.setAttribute("position",new pt([0,0,0,0,1,0],3)),Wh=new Yn(0,.5,1,5,1),Wh.translate(0,-.5,0)),this.position.copy(e),this.line=new Xn(Ha,new ke({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new $t(Wh,new qn({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(n,r,o)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{Yp.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(Yp,e)}}setLength(t,e=t*.2,n=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(n,e,n),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},ud=class extends bn{constructor(t=1){let e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new kt;i.setAttribute("position",new pt(e,3)),i.setAttribute("color",new pt(n,3));let r=new ke({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(t,e,n){let i=new ut,r=this.geometry.attributes.color.array;return i.set(t),i.toArray(r,0),i.toArray(r,3),i.set(e),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}},dd=class{constructor(){this.type="ShapePath",this.color=new ut,this.subPaths=[],this.currentPath=null}moveTo(t,e){return this.currentPath=new Ss,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,i){return this.currentPath.quadraticCurveTo(t,e,n,i),this}bezierCurveTo(t,e,n,i,r,o){return this.currentPath.bezierCurveTo(t,e,n,i,r,o),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(t){function e(p){let y=[];for(let x=0,_=p.length;x<_;x++){let P=p[x],S=new di;S.curves=P.curves,y.push(S)}return y}function n(p,y){let x=y.length,_=!1;for(let P=x-1,S=0;S<x;P=S++){let T=y[P],C=y[S],w=C.x-T.x,M=C.y-T.y;if(Math.abs(M)>Number.EPSILON){if(M<0&&(T=y[S],w=-w,C=y[P],M=-M),p.y<T.y||p.y>C.y)continue;if(p.y===T.y){if(p.x===T.x)return!0}else{let D=M*(p.x-T.x)-w*(p.y-T.y);if(D===0)return!0;if(D<0)continue;_=!_}}else{if(p.y!==T.y)continue;if(C.x<=p.x&&p.x<=T.x||T.x<=p.x&&p.x<=C.x)return!0}}return _}let i=Gn.isClockWise,r=this.subPaths;if(r.length===0)return[];let o,a,l,c=[];if(r.length===1)return a=r[0],l=new di,l.curves=a.curves,c.push(l),c;let h=!i(r[0].getPoints());h=t?!h:h;let u=[],d=[],f=[],m=0,v;d[m]=void 0,f[m]=[];for(let p=0,y=r.length;p<y;p++)a=r[p],v=a.getPoints(),o=i(v),o=t?!o:o,o?(!h&&d[m]&&m++,d[m]={s:new di,p:v},d[m].s.curves=a.curves,h&&m++,f[m]=[]):f[m].push({h:a,p:v[0]});if(!d[0])return e(r);if(d.length>1){let p=!1,y=0;for(let x=0,_=d.length;x<_;x++)u[x]=[];for(let x=0,_=d.length;x<_;x++){let P=f[x];for(let S=0;S<P.length;S++){let T=P[S],C=!0;for(let w=0;w<d.length;w++)n(T.p,d[w].p)&&(x!==w&&y++,C?(C=!1,u[w].push(T)):p=!0);C&&u[x].push(T)}}y>0&&p===!1&&(f=u)}let g;for(let p=0,y=d.length;p<y;p++){l=d[p].s,c.push(l),g=f[p];for(let x=0,_=g.length;x<_;x++)l.holes.push(g[x].h)}return c}},fd=class extends Mn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}},pd=class extends Qe{constructor(t=1,e=1,n=1,i={}){console.warn('THREE.WebGLMultipleRenderTargets has been deprecated and will be removed in r172. Use THREE.WebGLRenderTarget and set the "count" parameter to enable MRT.'),super(t,e,{...i,count:n}),this.isWebGLMultipleRenderTargets=!0}get texture(){return this.textures}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var kc=new URLSearchParams(location.search),FM=matchMedia("(pointer:coarse)").matches&&navigator.maxTouchPoints>0,yi=kc.has("phone")?kc.get("phone")!=="0":FM;var Er=(s,t=0,e=1)=>s<t?t:s>e?e:s,Gi=(s,t,e)=>s+(t-s)*e;var jm=(s,t,e,n)=>s+(t-s)*(1-Math.exp(-e*n)),xb=Math.PI*2;function OM(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var _b=OM(1234);var BM=new A(-.4,.185,-1).normalize(),Ud={x0:-512,z0:-768,size:1024,n:256},Hc={x0:-160,z0:-330,sx:320,sz:400};var Kt={uTime:{value:0},uSunDir:{value:BM.clone()},uSunCol:{value:new ut(1,.56,.26)},uSunI:{value:1},uAmb:{value:new ut(.16,.2,.3)},uStorm:{value:0},uWet:{value:0},uFlash:{value:0},uFlashPos:{value:new A(0,300,-300)},tHorizon:{value:null},uHz:{value:new A(Ud.x0,Ud.z0,Ud.size)},tNoise3:{value:null},tNoise2:{value:null},tBurn:{value:null},uBurn:{value:new Jt(Hc.x0,Hc.z0,Hc.sx,Hc.sz)},uLPos:{value:[0,1,2,3,4,5].map(()=>new Jt(0,-999,0,1))},uLCol:{value:[0,1,2,3,4,5].map(()=>new A)}},Nd=`
uniform float uTime,uSunI,uStorm,uWet,uFlash;uniform vec3 uSunDir,uSunCol,uAmb,uFlashPos,uHz;uniform vec4 uBurn;
uniform sampler2D tHorizon,tNoise2,tBurn;uniform vec4 uLPos[6];uniform vec3 uLCol[6];
float sunHorizon(vec3 p){vec2 q=(p.xz-uHz.xy)/uHz.z;float h=texture2D(tHorizon,clamp(q,.002,.998)).r;return smoothstep(-5.,9.,p.y-h);}
float cloudGobo(vec3 p){vec2 q=p.xz-uSunDir.xz/uSunDir.y*p.y*.35;q=q*.0022+vec2(uTime*.0024,uTime*.0011);
  float n=texture2D(tNoise2,q).r*.65+texture2D(tNoise2,q*2.7+.3).r*.35;return mix(1.,smoothstep(.40,.62,n),.72+.2*uStorm);}
`;function t0(){let t=(d,f,m,v)=>{d=(d%m+m)%m,f=(f%m+m)%m;let g=Math.imul(d+v*131,374761393)+Math.imul(f+v*17,668265263);return g=Math.imul(g^g>>>13,1274126177),((g^g>>>16)>>>0)/4294967296},e=new Uint8Array(262144),n=d=>d*d*(3-2*d),i=(d,f,m,v)=>{let g=Math.floor(d),p=Math.floor(f),y=n(d-g),x=n(f-p);return Gi(Gi(t(g,p,m,v),t(g+1,p,m,v),y),Gi(t(g,p+1,m,v),t(g+1,p+1,m,v),y),x)};for(let d=0;d<256;d++)for(let f=0;f<256;f++){let m=(d*256+f)*4;for(let v=0;v<4;v++){let g=0,p=.5,y=v===3?32:v===1?16:6;for(let x=0;x<5;x++)g+=p*i(f/256*y,d/256*y,y,v*9+x),y*=2,p*=.5;e[m+v]=Er((g-.5)*1.5+.5)*255}}let r=new Le(e,256,256,Oe);r.wrapS=r.wrapT=Li,r.minFilter=yn,r.magFilter=ge,r.generateMipmaps=!0,r.needsUpdate=!0,Kt.tNoise2.value=r;let o=48,a=new Uint8Array(o*o*o*2),l=(d,f,m,v,g)=>{d=(d+v)%v,f=(f+v)%v,m=(m+v)%v;let p=Math.imul(d+g*31,374761393)+Math.imul(f,668265263)+Math.imul(m,1440662683);return p=Math.imul(p^p>>>13,1274126177),((p^p>>>16)>>>0)/4294967296},c=(d,f,m,v,g)=>{let p=Math.floor(d),y=Math.floor(f),x=Math.floor(m),_=n(d-p),P=n(f-y),S=n(m-x),T=C=>Gi(Gi(l(p,y,x+C,v,g),l(p+1,y,x+C,v,g),_),Gi(l(p,y+1,x+C,v,g),l(p+1,y+1,x+C,v,g),_),P);return Gi(T(0),T(1),S)},h=(d,f,m,v,g)=>{let p=Math.floor(d),y=Math.floor(f),x=Math.floor(m),_=9;for(let P=-1;P<2;P++)for(let S=-1;S<2;S++)for(let T=-1;T<2;T++){let C=p+P,w=y+S,M=x+T,D=C+l(C,w,M,v,g)-d,F=w+l(C,w,M,v,g+1)-f,O=M+l(C,w,M,v,g+2)-m;_=Math.min(_,D*D+F*F+O*O)}return 1-Math.sqrt(_)};for(let d=0;d<o;d++)for(let f=0;f<o;f++)for(let m=0;m<o;m++){let v=(d*o*o+f*o+m)*2,g=m/o,p=f/o,y=d/o,x=c(g*4,p*4,y*4,4,1)*.55+c(g*8,p*8,y*8,8,2)*.3+c(g*16,p*16,y*16,16,3)*.15,_=h(g*4,p*4,y*4,4,5)*.65+h(g*8,p*8,y*8,8,8)*.35;a[v]=Er(x*.5+_*.6)*255,a[v+1]=Er(h(g*12,p*12,y*12,12,11))*255}let u=new xs(a,o,o,o);u.format=Ho,u.wrapS=u.wrapT=u.wrapR=Li,u.minFilter=u.magFilter=ge,u.unpackAlignment=1,u.needsUpdate=!0,Kt.tNoise3.value=u}function Vc(s,t={}){return s.onBeforeCompile=e=>{Object.assign(e.uniforms,Kt,t.uniforms||{}),yi&&(e.fragmentShader=`#define LITE
`+e.fragmentShader),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;
`+(t.vPars||"")).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+(t.vNormal||"")).replace("#include <begin_vertex>",`#include <begin_vertex>
`+(t.vBegin||"")).replace("#include <project_vertex>",`#include <project_vertex>
`+(t.vEnd||"")),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
`+Nd+(t.fPars||"")).replace("#include <map_fragment>",`vec3 wPos=cameraPosition+transpose(mat3(viewMatrix))*(-vViewPosition);
#include <map_fragment>
`+(t.fMap||"")).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+(t.fRough||"")).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+(t.fNormal||"")).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+(t.fEmis||"")).replace("#include <lights_fragment_begin>",Bt.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );",`getDirectionalLightInfo( directionalLight, directLight );
 directLight.color*=sunHorizon(wPos)*cloudGobo(wPos);`)).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
       {vec3 dfc=diffuseColor.rgb*(1.-metalnessFactor*.6);vec3 wn=inverseTransformDirection(normal,viewMatrix);
        if(uFlash>.001){vec3 fl=normalize(uFlashPos-wPos);reflectedLight.directDiffuse+=dfc*vec3(.62,.75,1.)*uFlash*(max(dot(wn,fl),0.)*.9+.12);
          vec3 h=normalize(fl+normalize(cameraPosition-wPos));reflectedLight.directSpecular+=vec3(.6,.75,1.)*uFlash*pow(max(dot(wn,h),0.),mix(90.,8.,material.roughness))*(1.-material.roughness)*.9;}
        for(int i=0;i<6;i++){vec3 L=uLPos[i].xyz-wPos;float d2=dot(L,L);float r=uLPos[i].w;float at=clamp(1.-d2/(r*r),0.,1.);at*=at/(1.+d2*.018);
          if(at>0.){L*=inversesqrt(d2+.01);reflectedLight.directDiffuse+=dfc*uLCol[i]*at*(max(dot(wn,L),0.)*.85+.15);}}
        ${t.trans||""}}`).replace("#include <opaque_fragment>",(t.fEnd||"")+`
#include <opaque_fragment>`),t.after&&t.after(e)},s.customProgramCacheKey=()=>t.key||s.uuid,s}var $n=[];for(let s=0;s<6;s++)$n.push({t:0,life:0});var Gc={set(s,t,e,n){Kt.uLPos.value[s].set(t.x,t.y,t.z,n),Kt.uLCol.value[s].copy(e),$n[s].hold=!0},off(s){Kt.uLCol.value[s].set(0,0,0),$n[s].life=0},burst(s,t,e,n){let i=2;for(let r=2;r<6;r++)if($n[r].life<=0){i=r;break}else $n[r].life-$n[r].t<$n[i].life-$n[i].t&&(i=r);$n[i]={t:0,life:n,col:t.clone()},Kt.uLPos.value[i].set(s.x,s.y,s.z,e)},update(s){for(let t=2;t<6;t++){let e=$n[t];if(e.life>0){e.t+=s;let n=Math.max(0,1-e.t/e.life);Kt.uLCol.value[t].copy(e.col).multiplyScalar(n*n*(.85+.15*Math.sin(e.t*60))),n<=0&&(e.life=0,Kt.uLCol.value[t].set(0,0,0))}}}};var zM="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",kM=Fn;yi&&(Bt.shadowmap_pars_fragment=Bt.shadowmap_pars_fragment.replace("shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );",`{vec2 q=shadowCoord.xy*shadowMapSize-.5,f=fract(q),b=(floor(q)+.5)/shadowMapSize,e=1./shadowMapSize;float z=shadowCoord.z;
 shadow=mix(mix(texture2DCompare(shadowMap,b,z),texture2DCompare(shadowMap,b+vec2(e.x,0.),z),f.x),mix(texture2DCompare(shadowMap,b+vec2(0.,e.y),z),texture2DCompare(shadowMap,b+e,z),f.x),f.y);}`));var Wc=class{constructor(t){let e=this.r=new _o({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1,depth:!1,preserveDrawingBuffer:/shot/.test(location.search)});e.outputColorSpace=xi,e.toneMapping=In,e.autoClear=!1,e.shadowMap.enabled=!0,e.shadowMap.type=yi?md:Rc,e.info.autoReset=!1,this.scene=new Fi,this.fx=new Fi,this.camera=new Ee(55,1,.3,6e3);let n=this.sun=new br(16777215,1);n.castShadow=!0,n.shadow.mapSize.set(2048,2048),n.shadow.bias=-6e-4,n.shadow.normalBias=.35,n.shadow.radius=2.2,this.scene.add(n,n.target),this.hemi=new Mr(9413832,3813936,1),this.scene.add(this.hemi),this.shadowFocus=new A(0,10,-60),this.shadowSize=150,this.scale=1,this.maxPix=1920*1080,this.dof={on:!0,focus:60,strength:0,cur:60},this.expo=1,this.grade={sat:1,warm:0,vig:1,ca:1,fade:0,hurt:0,bars:0},this.adaptive=!0,this.ft=16,this.q=2,this.out=1.5;let i=this.quad=new $t(new Ln(2,2));i.frustumCulled=!1,this.qs=new Fi,this.qs.add(i),this.qc=new Ni(-1,1,1,-1,0,1);let r=this.white=new Le(new Uint8Array([255,255,255,255]),1,1);r.needsUpdate=!0,this.fc=0,this.mats(),this.makeRT(16,16),this.timer=yi&&!kc.has("test")?null:e.getContext().getExtension("EXT_disjoint_timer_query_webgl2"),this.gpu=0,this.qry=[]}mat(t,e,n){return new fe({vertexShader:zM,fragmentShader:t,uniforms:e,depthTest:!1,depthWrite:!1,defines:n||{},blending:Pn})}mats(){let t=`uniform sampler2D tDepth;uniform mat4 uInvP;uniform vec2 uNF;varying vec2 vUv;
      float lin(float d){return uNF.x*uNF.y/(uNF.y-d*(uNF.y-uNF.x));}
      vec3 vpos(vec2 uv,float d){vec4 q=uInvP*vec4(uv*2.-1.,d*2.-1.,1.);return q.xyz/q.w;}`;this.U={tDepth:{value:null},uInvP:{value:new Ut},uNF:{value:new q},uInvV:{value:new Ut},uRes:{value:new q},uFrame:{value:0}};let e=this.U;this.mAO=this.mat(t+`uniform vec2 uRes;uniform mat4 uP;
      float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
      void main(){float d=texture2D(tDepth,vUv).r;if(d>=.99999){gl_FragColor=vec4(1.);return;}vec3 p=vpos(vUv,d);
       vec2 e=1./uRes;vec3 dx1=vpos(vUv+vec2(e.x,0),texture2D(tDepth,vUv+vec2(e.x,0)).r)-p,dx2=p-vpos(vUv-vec2(e.x,0),texture2D(tDepth,vUv-vec2(e.x,0)).r);
       vec3 dy1=vpos(vUv+vec2(0,e.y),texture2D(tDepth,vUv+vec2(0,e.y)).r)-p,dy2=p-vpos(vUv-vec2(0,e.y),texture2D(tDepth,vUv-vec2(0,e.y)).r);
       vec3 n=normalize(cross(abs(dx1.z)<abs(dx2.z)?dx1:dx2,abs(dy1.z)<abs(dy2.z)?dy1:dy2));
       float R=clamp(-p.z*.03,.5,3.5);float rot=ign(gl_FragCoord.xy)*6.283;float o=0.;float pr=R/(-p.z)*uP[1][1]*.5;
       for(int i=0;i<9;i++){float a=rot+float(i)*2.4;float r=sqrt((float(i)+.5)/9.);vec2 q=vUv+vec2(cos(a)*uRes.y/uRes.x,sin(a))*r*pr;
         vec3 s=vpos(q,texture2D(tDepth,q).r)-p;float l=length(s);o+=max(dot(s,n)/l-.12,0.)*smoothstep(R*1.6,R*.4,l);}
       gl_FragColor=vec4(clamp(1.-o/9.*2.6,0.,1.),0,0,1);}`,{tDepth:e.tDepth,uInvP:e.uInvP,uNF:e.uNF,uRes:{value:new q},uP:{value:new Ut}}),this.mFog=this.mat(`precision highp sampler3D;
#include <packing>
`+t+Nd+`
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
        gl_FragColor=vec4(S,T);}`,{...Kt,tDepth:e.tDepth,uInvP:e.uInvP,uNF:e.uNF,uInvV:e.uInvV,uCam:{value:new A},tShadow:{value:null},uShM:{value:new Ut},uFogD:{value:.012},uFogH:{value:9},uHaze:{value:9e-4},uAniso:{value:.68}},{STEPS:20}),this.mBlur=this.mat(t+`uniform sampler2D tA;uniform vec2 uRes;void main(){float d0=lin(texture2D(tDepth,vUv).r);vec4 s=vec4(0.);float w=0.;
      for(int y=0;y<4;y++)for(int x=0;x<4;x++){vec2 q=vUv+(vec2(x,y)-1.5)/uRes;float d=lin(texture2D(tDepth,q).r);float k=exp(-abs(d-d0)/(d0*.06+.4)*2.)+.0005;s+=texture2D(tA,q)*k;w+=k;}gl_FragColor=s/w;}`,{tA:{value:null},tDepth:e.tDepth,uInvP:e.uInvP,uNF:e.uNF,uRes:{value:new q}}),this.mComp=this.mat(t+`uniform sampler2D tScene,tAO,tFog,tFx;uniform vec2 uHalf;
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
        c*=mix(ao,1.,smoothstep(.5,3.,lum)*.8);vec4 f=up(tFog,d0);c=c*f.a+f.rgb;vec4 p=texture2D(tFx,vUv);c=c*(1.-p.a)+p.rgb;gl_FragColor=vec4(c,d0);}`,{tScene:{value:null},tAO:{value:null},tFog:{value:null},tFx:{value:null},uHalf:{value:new q},tDepth:e.tDepth,uInvP:e.uInvP,uNF:e.uNF});let n="uniform float uFocus,uStr;float coc(float d){float c=(d-uFocus)/d;return clamp(c*uStr,-1.,1.);}";this.mDofP=this.mat(`varying vec2 vUv;uniform sampler2D tA;uniform vec2 uPx;${n}void main(){vec3 s=vec3(0.);float w=0.,m=0.;for(int i=0;i<4;i++){vec2 o=vec2(i&1,i>>1)-.5;vec4 c=texture2D(tA,vUv+o*uPx);float k=1./(1.+max(c.r,max(c.g,c.b)));s+=c.rgb*k;w+=k;m+=coc(c.a);}gl_FragColor=vec4(s/w,m*.25);}`,{tA:{value:null},uPx:{value:new q},uFocus:{value:50},uStr:{value:0}}),this.mDof=this.mat(`varying vec2 vUv;uniform sampler2D tA;uniform vec2 uPx;uniform float uRad;
      void main(){vec4 c0=texture2D(tA,vUv);vec3 s=c0.rgb;float w=1.;float mx=abs(c0.a);float rad=uRad;
       for(int i=1;i<30;i++){float r=sqrt(float(i)/30.);float a=float(i)*2.39996;vec4 c=texture2D(tA,vUv+vec2(cos(a),sin(a))*r*rad*uPx);float cc=c.a>c0.a?min(abs(c.a),abs(c0.a)*1.5):abs(c.a);float k=smoothstep(r-.12,r+.12,cc);s+=mix(s/w,c.rgb,k);w+=1.;mx=max(mx,k*abs(c.a)*step(c.a,0.));}
       gl_FragColor=vec4(s/w,mx);}`,{tA:{value:null},uPx:{value:new q},uRad:{value:9}}),this.mDown=this.mat(`varying vec2 vUv;uniform sampler2D tA;uniform vec2 uPx;uniform float uFirst;
      vec3 S(vec2 o){vec3 c=texture2D(tA,vUv+o*uPx).rgb;return c;}float K(vec3 c){return uFirst>.5?1./(1.+max(c.r,max(c.g,c.b))*.25):1.;}
      void main(){vec3 a=S(vec2(-2,2)),b=S(vec2(0,2)),c=S(vec2(2,2)),d=S(vec2(-2,0)),e=S(vec2(0)),f=S(vec2(2,0)),g=S(vec2(-2,-2)),h=S(vec2(0,-2)),i=S(vec2(2,-2)),j=S(vec2(-1,1)),k=S(vec2(1,1)),l=S(vec2(-1,-1)),m=S(vec2(1,-1));
       vec3 q0=(j+k+l+m)*.25,q1=(a+b+d+e)*.25,q2=(b+c+e+f)*.25,q3=(d+e+g+h)*.25,q4=(e+f+h+i)*.25;float w0=K(q0)*.5,w1=K(q1)*.125,w2=K(q2)*.125,w3=K(q3)*.125,w4=K(q4)*.125;
       vec3 o=(q0*w0+q1*w1+q2*w2+q3*w3+q4*w4)/(w0+w1+w2+w3+w4);if(uFirst>.5){float l0=max(o.r,max(o.g,o.b));o*=smoothstep(.35,1.8,l0);}gl_FragColor=vec4(min(o,vec3(60.)),1.);}`,{tA:{value:null},uPx:{value:new q},uFirst:{value:0}}),this.mUp=this.mat("varying vec2 vUv;uniform sampler2D tA;uniform vec2 uPx;uniform float uK;void main(){vec3 s=vec3(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++)s+=texture2D(tA,vUv+vec2(x,y)*uPx).rgb*float((2-abs(x))*(2-abs(y)));gl_FragColor=vec4(s/16.*uK,1.);}",{tA:{value:null},uPx:{value:new q},uK:{value:1}}),this.mUp.blending=ps,this.mUp.transparent=!0,this.mFinal=this.mat(`varying vec2 vUv;uniform sampler2D tA,tDof,tBloom;uniform vec2 uPx,uOut;uniform float uTime,uExpo,uDofOn,uSat,uWarm,uVig,uCA,uFade,uHurt,uBars,uFlash,uStorm,uRainLens;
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
       gl_FragColor=vec4(col*(1.-uFade),1.);}`,{tA:{value:null},tDof:{value:null},tBloom:{value:null},uPx:{value:new q},uOut:{value:new q(16,9)},uTime:Kt.uTime,uExpo:{value:1},uDofOn:{value:0},uSat:{value:1},uWarm:{value:0},uVig:{value:1},uCA:{value:1},uFade:{value:0},uHurt:{value:0},uBars:{value:0},uFlash:Kt.uFlash,uStorm:Kt.uStorm,uRainLens:{value:0}})}setQ(t){this.q=t;let e=t+1;this.maxPix=[72e4,1280*720,1920*1080,2560*1440][e],this.scaleMax=1,this.mFog.defines.STEPS=[9,12,20,28][e],this.mFog.needsUpdate=!0;for(let i of[this.mComp,this.mFinal])t<0?i.defines.LITE=1:delete i.defines.LITE,i.needsUpdate=!0;let n=this.sun.shadow;n.mapSize.setScalar([1024,1024,2048,3072][e]),n.map?.dispose(),n.map=null,this.r.shadowMap.autoUpdate=t>=0,this.fc=0,this.scale=t<0?.85:1,this.cap=0,this.capD=20,this.drops=0,this.cool=2,this.resize(!0)}makeRT(t,e){for(let c of["main","hdr","ao","ao2","fog","fog2","fxr","dA","dB"])this[c]?.dispose();this.bl?.forEach(c=>c.dispose());let n=(c,h,u={})=>{let d=new Qe(Math.max(1,c|0),Math.max(1,h|0),{type:kM,minFilter:ge,magFilter:ge,depthBuffer:!1,...u});return d.texture.generateMipmaps=!1,d};this.w=t,this.h=e;let i=new bs(t,e,Dn);i.minFilter=i.magFilter=Re,this.main=n(t,e,{depthBuffer:!0,depthTexture:i,samples:this.q>=1?4:0}),this.hdr=n(t,e);let r=Math.ceil(t/2),o=Math.ceil(e/2);this.ao=n(r,o,{type:dn}),this.ao2=n(r,o,{type:dn}),this.fog=n(r,o),this.fog2=n(r,o),this.fxr=n(r,o),this.dA=n(r,o),this.dB=n(r,o),this.bl=[];let a=r,l=o;for(let c=0;c<(this.q<0?5:6);c++)this.bl.push(n(a,l)),a=Math.max(2,a>>1),l=Math.max(2,l>>1);this.U.tDepth.value=i,this.U.uRes.value.set(t,e)}resize(t){let e=innerWidth,n=innerHeight,i=Math.min(devicePixelRatio||1,2),r=e*n*i*i,o=i*Math.min(1,Math.sqrt(this.maxPix/r))*this.scale,a=Math.max(320,Math.round(e*o/4)*4),l=Math.max(180,Math.round(n*o/4)*4),c=Math.round(e*Math.min(i,this.out)),h=Math.round(n*Math.min(i,this.out));(c!==this.ow||h!==this.oh)&&(this.r.setPixelRatio(1),this.r.setSize(c,h,!1),this.ow=c,this.oh=h),(t||a!==this.w||l!==this.h)&&this.makeRT(a,l),this.camera.aspect=e/n,this.camera.zoom=Er(this.camera.aspect/1.05,.55,1),this.camera.updateProjectionMatrix()}pass(t,e,n){this.quad.material=t,this.r.setRenderTarget(e),n&&(this.r.setClearColor(0,0),this.r.clear()),this.r.render(this.qs,this.qc)}frame(t){if(!this.adaptive)return;let e=this.ft=jm(this.ft,Math.min(t*1e3,60),1.2,t);if(this.cool=(this.cool||0)-t,this.capT=(this.capT||0)-t,this.cool>0)return;let n=(i,r)=>{this.scale=i,this.resize(),this.cool=r};if(e>18.6){if(this.drops||(this.ft0=e),this.drops>=4&&e>this.ft0-2){this.drops=0,this.cap=0,n(Math.min(1,this.scaleMax),30);return}this.scale>.55&&(this.drops++,this.cap=this.scale*.96,this.capT=this.capD=Math.min(240,(this.capD||20)*1.6),n(Math.max(.55,this.scale*.9),1.6))}else if(e<17.4){this.drops=0;let i=this.cap&&this.capT>0?Math.min(this.cap,this.scaleMax):this.scaleMax;this.scale<i-.01&&n(Math.min(i,this.scale*1.07),e<13.5?3:5)}}render(){let t=this.r,e=this.camera,n=this.U,i=t.getContext();t.info.reset();let r=null;this.timer&&this.qry.length<6&&(r=i.createQuery(),i.beginQuery(this.timer.TIME_ELAPSED_EXT,r)),e.updateMatrixWorld();let o=this.sun,a=this.shadowSize,l=o.shadow.camera;l.right!==a&&(l.left=-a,l.right=a,l.top=a*.8,l.bottom=-a*.8,l.near=10,l.far=900,l.updateProjectionMatrix());let c=this.shadowFocus,h=a*2/o.shadow.mapSize.x,u=new A(0,1,0).cross(Kt.uSunDir.value).normalize(),d=Kt.uSunDir.value.clone().cross(u),f=Math.round(c.dot(u)/h)*h,m=Math.round(c.dot(d)/h)*h,v=c.dot(Kt.uSunDir.value);o.target.position.copy(u).multiplyScalar(f).addScaledVector(d,m).addScaledVector(Kt.uSunDir.value,v),o.position.copy(o.target.position).addScaledVector(Kt.uSunDir.value,420),o.color.copy(Kt.uSunCol.value),o.intensity=Kt.uSunI.value*7.5;let g=this.q<0;g&&(this.fc++&1)===0&&(t.shadowMap.needsUpdate=!0),t.setRenderTarget(this.main),t.setClearColor(0,1),t.clear(),t.render(this.scene,e),n.uInvP.value.copy(e.projectionMatrixInverse),n.uInvV.value.copy(e.matrixWorld),n.uNF.value.set(e.near,e.far);let p=this.ao.width,y=this.ao.height;this.mBlur.uniforms.uRes.value.set(p,y),g||(this.mAO.uniforms.uRes.value.set(p,y),this.mAO.uniforms.uP.value.copy(e.projectionMatrix),this.pass(this.mAO,this.ao),this.mBlur.uniforms.tA.value=this.ao.texture,this.pass(this.mBlur,this.ao2));let x=this.mFog.uniforms;x.uCam.value.copy(e.position),x.tShadow.value=o.shadow.map?.texture,x.uShM.value.copy(o.shadow.matrix),this.pass(this.mFog,this.fog),this.mBlur.uniforms.tA.value=this.fog.texture,this.pass(this.mBlur,this.fog2),t.setRenderTarget(this.fxr),t.setClearColor(0,0),t.clear(),this.fx.children.length&&t.render(this.fx,e);let _=this.mComp.uniforms;_.tScene.value=this.main.texture,_.tAO.value=g?this.white:this.ao2.texture,_.tFog.value=this.fog2.texture,_.tFx.value=this.fxr.texture,_.uHalf.value.set(p,y),this.pass(this.mComp,this.hdr);let P=!g&&this.dof.on&&this.dof.strength>.02,S=this.mFinal.uniforms;if(P){let F=this.mDofP.uniforms;F.tA.value=this.hdr.texture,F.uPx.value.set(1/this.w,1/this.h),F.uFocus.value=this.dof.cur,F.uStr.value=this.dof.strength,this.pass(this.mDofP,this.dA);let O=this.mDof.uniforms;O.tA.value=this.dA.texture,O.uPx.value.set(1/p,1/y),O.uRad.value=y*.013,this.pass(this.mDof,this.dB)}let T=this.mDown.uniforms,C=this.bl.length,w=this.hdr;for(let F=0;F<C;F++)T.tA.value=w.texture,T.uPx.value.set(1/w.width,1/w.height),T.uFirst.value=F===0?1:0,this.pass(this.mDown,this.bl[F]),w=this.bl[F];let M=this.mUp.uniforms;for(let F=C-1;F>0;F--)M.tA.value=this.bl[F].texture,M.uPx.value.set(1/this.bl[F].width,1/this.bl[F].height),M.uK.value=.85,this.pass(this.mUp,this.bl[F-1]);S.tA.value=this.hdr.texture,S.tDof.value=this.dB.texture,S.tBloom.value=this.bl[0].texture,S.uPx.value.set(1/this.w,1/this.h),S.uOut.value.set(this.ow,this.oh),S.uDofOn.value=P?1:0,S.uExpo.value=this.expo;let D=this.grade;for(S.uSat.value=D.sat,S.uWarm.value=D.warm,S.uVig.value=D.vig,S.uCA.value=D.ca,S.uFade.value=D.fade,S.uHurt.value=D.hurt,S.uBars.value=D.bars,this.pass(this.mFinal,null),r&&(i.endQuery(this.timer.TIME_ELAPSED_EXT),this.qry.push(r));this.qry.length&&i.getQueryParameter(this.qry[0],i.QUERY_RESULT_AVAILABLE);){let F=i.getQueryParameter(this.qry[0],i.QUERY_RESULT)/1e6;i.deleteQuery(this.qry.shift()),F>0&&F<500&&(this.gpu=this.gpu?this.gpu*.95+F*.05:F)}}};function HM(s){return function(t,e,n,i,r,o,a){s.call(this,t,e,n,i,r,o,a),o.needsUpdate=!0}}function e0(s){let t=[],e=(n,i,r)=>{let o=n[i];o!==r&&(n[i]=r,t.push(()=>n[i]=o))};for(let n of[s.scene,s.fx])n.traverse(i=>{i.isLight||(e(i,"visible",!0),e(i,"frustumCulled",!1),i.isInstancedMesh&&!i.count&&e(i,"count",1),i.castShadow&&e(i,"onBeforeShadow",HM(i.onBeforeShadow)))});s.r.shadowMap.needsUpdate=!0,s.render();for(let n of t)n()}var tt={mage:{hot:[2.6,3.6,6.4],main:[.35,1.15,5.2],deep:[.05,.14,1.1]},fire:{hot:[6.5,3.9,1],main:[4.6,1,.1],deep:[.95,.06,.03]},ember:{hot:[6,3.2,.8],main:[4.2,1.1,.15],deep:[.6,.05,.02]},ice:{hot:[2.7,3.5,3.5],main:[.75,1.9,2],deep:[.13,.5,.62]},lightning:{hot:[4,3.4,6],main:[1.5,.7,4.4],deep:[.35,.12,1.1]},water:{hot:[2.4,3.1,3.1],main:[.28,1.05,1.15],deep:[.03,.25,.36]},earth:{hot:[2.4,1.8,1],main:[.62,.44,.28],deep:[.2,.14,.1]},light:{hot:[4.4,3.3,1.5],main:[2.5,1.35,.26],deep:[.7,.3,.05]},dark:{hot:[2.6,.9,3.2],main:[.85,.14,1.35],deep:[.05,.012,.1]},wind:{hot:[1.9,2.2,2.1],main:[.9,1.15,1.1],deep:[.3,.42,.42]},poison:{hot:[2.3,3.4,.8],main:[.65,1.5,.16],deep:[.08,.26,.05]},nature:{hot:[2.6,3.4,1.3],main:[.75,1.7,.4],deep:[.1,.36,.1]},blood:{hot:[3,.7,.6],main:[1.3,.1,.12],deep:[.25,.01,.03]},enemy:{hot:[6.2,3.1,.9],main:[5.2,1.5,.12],deep:[1.1,.16,.02]},steel:{hot:[4.8,4.2,3.2],main:[3,2.2,1.1],deep:[.6,.4,.2]}},Tr={common:{hot:[1.9,1.9,1.8],main:[.85,.85,.8],deep:[.2,.2,.2]},fine:{hot:[2,3.4,1.5],main:[.5,1.9,.45],deep:[.08,.4,.1]},rare:{hot:[2,3.6,3.3],main:[.25,2,1.8],deep:[.03,.42,.42]},epic:{hot:[3.8,2,4.8],main:[1.9,.45,3.4],deep:[.35,.05,.7]},legend:{hot:[4.8,3.1,.9],main:[3.3,1.45,.12],deep:[.8,.24,.02]}},Go={fire:tt.fire,frost:tt.ice,forest:tt.nature,desert:tt.light,caves:{hot:[4.2,2.3,3.4],main:[2.6,.75,1.7],deep:[.5,.1,.4]},fantasy:{hot:[4.6,3.3,2.9],main:[3.2,1.35,1.15],deep:[.7,.2,.2]},dark:{hot:[2.2,3.6,2.5],main:[.6,2,.95],deep:[.08,.4,.2]},castle:{hot:[3.6,2.9,1.9],main:[1.9,1.2,.5],deep:[.12,.13,.3]},random:tt.lightning};function Wo(s,t=tt.mage){return s?typeof s=="object"?s:tt[s]||Tr[s]||Go[s]||t:t}function n0(s,{colour:t="dark",size:e=1,upward:n=.35,tall:i=1.8}={}){let r=Wo(t,tt.dark),o={value:0},a=s.onBeforeCompile,l=s.customProgramCacheKey;return s.onBeforeCompile=function(c,h){a.call(this,c,h),Object.assign(c.uniforms,{uGone:o,uGoneHot:{value:new A(...r.hot)},uGoneMain:{value:new A(...r.main)},uGoneForm:{value:new A(1/e,n,1/i)},tGone:Kt.tNoise2}),c.vertexShader=c.vertexShader.replace("void main() {",`varying vec3 vGone;
void main() {
  vGone = position;`);let u=c.fragmentShader.split("void main() {"),d=u[1].lastIndexOf("}");c.fragmentShader=`${u[0]}
uniform float uGone;
uniform vec3 uGoneHot, uGoneMain, uGoneForm;
uniform sampler2D tGone;
varying vec3 vGone;
float goneAt() {
  vec3 p = vGone * uGoneForm.x;
  float n = texture2D(tGone, p.xy * .23 + p.z * .11).r * .6 + texture2D(tGone, p.zy * .61 + p.x * .27).g * .4;
  n = smoothstep(.28, .72, n);
  return mix(n, clamp(vGone.y * uGoneForm.z, 0., 1.), uGoneForm.y);
}
void main() {
  float gone_ = uGone > 0. ? goneAt() - uGone * 1.12 + .06 : 1.;
  if (gone_ < 0.) discard;
${u[1].slice(0,d)}
  if (uGone > 0.) {
    float edge_ = smoothstep(.10, .0, gone_);
    gl_FragColor.rgb = mix(gl_FragColor.rgb, uGoneMain * .9, smoothstep(.0, .6, edge_));
    gl_FragColor.rgb = mix(gl_FragColor.rgb, uGoneHot, smoothstep(.62, .85, edge_));
  }
}`},s.customProgramCacheKey=function(){return`${l.call(this)}|gone`},o}var He={wait:.75,rise:5.2,hold:2.6,high:430};function i0(s){let t=Math.min(1,Math.max(0,(s-He.wait)/He.rise));return t*t*(1.9-.9*t*t)}var Ar=2,s0=`
uniform vec4 uAt[${Ar}]; // place and start
uniform vec4 uHow[${Ar}]; // height, size, 0, strength
uniform float uNow;
uniform vec3 uHot, uMain;
attribute float slot;
varying vec2 q;
varying float vK, vAge, vRise, vSeed;
float way(float t) { // slow at first, then fast, slow again at the top
  float k = clamp((t - ${He.wait.toFixed(2)}) / ${He.rise.toFixed(2)}, 0., 1.);
  return k * k * (1.9 - .9 * k * k);
}
vec4 start(float s) { return s < .5 ? uAt[0] : uAt[1]; }
vec4 how(float s) { return s < .5 ? uHow[0] : uHow[1]; }`,Fd=He.wait+He.rise,VM=`${s0}
void main() {
  q = position.xy;
  vec4 a = start(slot), h = how(slot);
  vAge = uNow - a.w;
  vSeed = a.w;
  float up = way(vAge);
  vec4 v = viewMatrix * vec4(a.xyz + vec3(0., up * h.x + sin(min(vAge / ${He.wait.toFixed(2)}, 1.) * 1.57) * .5, 0.), 1.);
  float far = max(-v.z, .1);
  float born = smoothstep(0., .3, vAge), gone = smoothstep(${(Fd+He.hold).toFixed(2)}, ${Fd.toFixed(2)}, vAge);
  vK = born * mix(.0, 1., gone) * h.w;
  vRise = smoothstep(.0, .05, up) * smoothstep(1., .8, up);
  float size = max(2.1 * h.y, far * .055);
  v.xy += q * size * mix(.45, 1., born) * vec2(1. - .22 * vRise, 1. + .4 * vRise);
  gl_Position = projectionMatrix * v;
  if (vK < .003) gl_Position = vec4(9., 9., 9., 1.);
}`,GM=`
uniform vec3 uHot, uMain;
varying vec2 q;
varying float vK, vAge, vRise, vSeed;
void main() {
  float r = length(q), twinkle = 1. + .22 * sin(vAge * 17. + vSeed) * sin(vAge * 7.3);
  vec2 e = abs(q);
  float rays = max(0., 1. - e.x * 18. - e.y * 1.25) + max(0., 1. - e.y * 18. - e.x * 1.6);
  vec2 d = abs(mat2(.7071, .7071, -.7071, .7071) * q);
  rays += .4 * (max(0., 1. - d.x * 22. - d.y * 2.6) + max(0., 1. - d.y * 22. - d.x * 2.6));
  float core = smoothstep(.13, .05, r), rim = max(0., 1. - r);
  vec3 c = uHot * (core * 1.25 + rays * .75 * twinkle) + uMain * (exp(-r * r * 26.) * .8 + rim * rim * rim * .22 * twinkle);
  gl_FragColor = vec4(c * vK, 1.);
}`,WM=`${s0}
void main() {
  q = position.xy; // x: side -1..1, y: 0 low .. 1 at the star
  vec4 a = start(slot), h = how(slot);
  vAge = uNow - a.w;
  vSeed = a.w;
  float top = way(vAge), low = way(vAge - 1.5);
  vec3 p = a.xyz + vec3(0., mix(low, top, q.y) * h.x + .5, 0.);
  vec3 see = p - cameraPosition;
  float far = length(see);
  vec3 side = normalize(vec3(-see.z, 0., see.x) + vec3(1e-4, 0., 0.));
  p += side * q.x * max(.34 * h.y, far * .0042) * mix(.25, 1., q.y);
  vRise = (top - low) * h.x;
  vK = h.w * smoothstep(${He.wait.toFixed(2)}, ${(He.wait+.2).toFixed(2)}, vAge) * smoothstep(.2, 3., vRise);
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
  if (vK < .003) gl_Position = vec4(9., 9., 9., 1.);
}`,qM=`
uniform vec3 uHot, uMain;
varying vec2 q;
varying float vK, vAge, vRise, vSeed;
void main() {
  float x = abs(q.x + sin(q.y * vRise * .05 + vSeed) * .16 * (1. - q.y)), k = q.y * q.y;
  float line = smoothstep(.3, .05, x), wide = max(0., 1. - x);
  gl_FragColor = vec4((uHot * line * k * .8 + uMain * wide * wide * k * .75) * vK, 1.);
}`,qc=class{constructor(t,e){this.clock=e,this.next=0,this.u={uNow:e,uAt:{value:Array.from({length:Ar},()=>new Jt(0,0,0,-99))},uHow:{value:Array.from({length:Ar},()=>new Jt(He.high,1,0,0))},uHot:{value:new A},uMain:{value:new A}};let n=(i,r,o,a)=>{let l=[],c=[],h=[];for(let f=0;f<Ar;f++){let m=c.length;r.forEach((v,g)=>{l.push(-1,v,0,1,v,0),c.push(f,f);let p=m+g*2;g&&h.push(p-2,p-1,p+1,p-2,p+1,p)})}let u=new kt;u.setAttribute("position",new pt(l,3)),u.setAttribute("slot",new pt(c,1)),u.setIndex(h);let d=new $t(u,new fe({name:i,transparent:!0,depthWrite:!1,side:Xe,blending:ps,uniforms:this.u,vertexShader:o,fragmentShader:a}));return d.name=i,d.frustumCulled=!1,d.renderOrder=14,d.visible=!1,t.scene.add(d),d};this.meshes=[n("home star tail",Array.from({length:13},(i,r)=>r/12),WM,qM),n("home star",[-1,1],VM,GM)]}rise({x:t,y:e,z:n},{high:i=He.high,size:r=1,strength:o=1,palette:a}){let l=this.next;this.next=(l+1)%Ar,this.u.uAt.value[l].set(t,e,n,this.clock.value),this.u.uHow.value[l].set(i,r,0,o),this.u.uHot.value.set(...a.hot),this.u.uMain.value.set(...a.main);for(let c of this.meshes)c.visible=!0}flush(){if(!this.meshes[0].visible)return;let t=this.u.uAt.value.some(e=>this.clock.value-e.w<Fd+He.hold);for(let e of this.meshes)e.visible=t}clear(){for(let t of this.u.uAt.value)t.w=-99}dispose(){for(let t of this.meshes)t.removeFromParent(),t.geometry.dispose(),t.material.dispose()}};var gn={particles:[5e3,14e3,3e4],share:[.4,.75,1],surfaces:[40,90,160],strips:[1500,4e3,8e3],solids:[80,220,420],shadows:[!1,!0,!0],flash:{gap:.4,least:.25,most:6},sleep:90,gravity:9.8};var XM={flame:0,smoke:1,dust:2,fog:3,cloud:4,spark:10,ember:11,glow:12,star:13,shard:14,drop:15,leaf:16,rune:17,bubble:18,flake:19,coin:20,feather:21,petal:22,streak:23},o0=9.5,Jn=28,r0=s=>`
attribute vec4 a, b, c, d, e, f, g;
// a: place, birth   b: speed, life   c: size at the start, size at the end, shape, seed   d: colour, drag
// e: colour at the end, 1 light .. 0 paint   f: gravity, unrest, length along the way, spin   g: place on a circle x z, turns, circle at the end
uniform float uClock, uScale;
uniform vec3 uBlow;
varying vec2 q;
varying vec4 vM; // age 0..1, shape, seed, size
varying vec4 vC, vD;
varying float vZ;
void main() {
  float s = uClock - a.w;
  float t = s / b.w;
  bool mine = c.z ${s?"<":">"} ${o0};
  if (t < 0. || t >= 1. || !mine) { gl_Position = vec4(2., 2., 2., 1.); return; }
  float k = max(d.w, .01);
  float way = (1. - exp(-k * s)) / k;
  float seed = c.w * 37.;
  float turned = g.z * s;
  float ring = mix(1., g.w, t * t * (3. - 2. * t));
  mat2 turn = mat2(cos(turned), sin(turned), -sin(turned), cos(turned));
  vec3 p = a.xyz + b.xyz * way;
  p.xz += turn * g.xy * ring;
  p.y -= f.x * s * s * .5 / (1. + k * s * .35);
  vec3 rest = vec3(sin(s * 1.7 + seed), sin(s * 1.3 + seed * 1.7) * .5, cos(s * 1.5 + seed * 2.3)) - vec3(sin(seed), sin(seed * 1.7) * .5, cos(seed * 2.3));
  p += rest * f.y * min(s * 2., 1.);
  p += uBlow * s * min(s * .4, 1.) * f.y * .5;
  vec4 v = viewMatrix * vec4(p, 1.);
  float grow = 1. - pow(1. - t, 2.2);
  float size = mix(c.x, c.y, grow);
  q = position.xy;
  if (f.z > 0.) {
    vec3 go = b.xyz * exp(-k * s) - vec3(0., f.x * s / (1. + k * s * .35), 0.);
    vec2 round_ = turn * vec2(-g.y, g.x) * ring * g.z;
    go.xz += round_ * vec2(1., 1.);
    vec3 seen = (viewMatrix * vec4(go, 0.)).xyz;
    float l = length(seen.xy);
    vec2 up = l > .001 ? seen.xy / l : vec2(0., 1.);
    float thin = max(size, -v.z * .0011); // never thinner than about a pixel
    v.xy += up * q.y * (size + l * f.z) + vec2(-up.y, up.x) * q.x * thin;
  } else {
    float r = c.z < .5 ? sin(seed) * .7 : seed + s * f.w; // flames point upward
    vec2 flat_ = q;
    if (c.z > 13.5 && c.z < 14.5 || c.z > 15.5 && c.z < 16.5 || c.z > 18.5) flat_.x *= .25 + .75 * abs(cos(seed + s * f.w * 1.7)); // it tumbles
    v.xy += mat2(cos(r), sin(r), -sin(r), cos(r)) * flat_ * size;
  }
  vM = vec4(t, c.z, c.w, size);
  vC = vec4(d.rgb, 1.);
  vD = e;
  vZ = -v.z;
  gl_Position = projectionMatrix * v;
}`,YM=`
varying vec2 q; varying vec4 vM, vC, vD; varying float vZ;
uniform sampler2D tDepth, tNoise2;
uniform vec2 uNF, uHalf;
uniform float uSunI, uClock;
uniform vec3 uSunCol, uAmb, uSunDir;
void main() {
  float depth = texture2D(tDepth, gl_FragCoord.xy / uHalf).r;
  float z = uNF.x * uNF.y / (uNF.y - depth * (uNF.y - uNF.x));
  float t = vM.x, seed = vM.z, r = length(q);
  float near = clamp((z - vZ) / (vM.w * .4 + .05), 0., 1.) * smoothstep(.4, 2.2, vZ);
  if (near <= 0. || r > 1.) discard;
  vec2 u = q * .21 + vec2(seed * 7.3, seed * 3.1);
  float n = texture2D(tNoise2, u + vec2(0., -t * .18)).r * .62 + texture2D(tNoise2, u * 2.4 + vec2(t * .1, -t * .3)).g * .38;
  if (vM.y < .5) { // a flame: three clean tones that break up from the outside
    vec2 f_ = vec2(q.x * (1.15 + .75 * q.y), q.y * .92 + .1); f_.x += (n - .5) * .55 * (q.y + .6); float body = smoothstep(.98, .08, length(f_));
    float left = body * 1.25 + n * .9 - .55 - t * 1.05;
    float shown = smoothstep(.0, .07, left);
    vec3 col = mix(vD.rgb, vC.rgb, smoothstep(.10, .20, left));
    col = mix(col, vC.rgb * vec3(1.05, 1.5, 1.5) + .1, smoothstep(.55, .75, left));
    float soot = smoothstep(.55, 1., t);
    gl_FragColor = vec4(col * .62 * shown * near * (1. - soot * .6), shown * near * (.82 + .1 * soot));
    return;
  }
  vec3 bulge = normalize(vec3(q + (vec2(n, texture2D(tNoise2, u * 1.7 + .5).b) - .5) * 1.7, sqrt(max(0., 1. - r * r)) + .2));
  vec3 sun = normalize((viewMatrix * vec4(uSunDir, 0.)).xyz);
  float lit = dot(bulge, sun) * .5 + .5;
  float a;
  if (vM.y < 2.5) { // smoke and dust: round heaps with a light side and a dark side
    a = smoothstep(.0, .16, 1. - r + (n - .5) * 1.15 - .12 - t * .35);
    a *= smoothstep(0., .08, t) * pow(1. - t, .9) * (vM.y < 1.5 ? .62 : .5);
    lit = mix(.3, 1., smoothstep(.42, .62, lit));
  } else { // fog and clouds: no edges
    a = pow(max(1. - r, 0.), 1.4) * (.35 + n) * smoothstep(0., .25, t) * smoothstep(1., .6, t) * (vM.y < 3.5 ? .4 : .75);
    lit = .45 + .55 * lit;
  }
  vec3 col = mix(vC.rgb, vD.rgb, smoothstep(.0, .7, t));
  vec3 light = uAmb * 2.6 + uSunCol * uSunI * lit * 1.25;
  gl_FragColor = vec4(col * mix(light, vec3(1.), vD.a) * a * near, a * near * (1. - vD.a * .6));
}`,ZM=`
varying vec2 q; varying vec4 vM, vC, vD; varying float vZ;
uniform float uClock, uSunI;
uniform vec3 uSunCol, uAmb;
float box(vec2 p, vec2 b) { vec2 d = abs(p) - b; return max(d.x, d.y); }
void main() {
  float t = vM.x, seed = vM.z, r = length(q), kind = vM.y;
  float soft = clamp(fwidth(r) * 1.5, .01, .5);
  float a = 0., hot = 0., end = 1. - t;
  float facet = 0.;
  if (kind < 10.5) { // spark: a needle with a white middle
    float w = 1. - abs(q.y);
    a = smoothstep(0., .5, w - abs(q.x)); hot = smoothstep(.45, .9, w - abs(q.x) * .8); end = 1. - t * t;
  } else if (kind < 11.5) { // ember: a small ragged diamond that glows and dims
    a = smoothstep(1., .75, abs(q.x) + abs(q.y)); hot = .5 + .5 * sin(uClock * 9. + seed * 90.); end = min(1., (1. - t) * 2.) * smoothstep(0., .08, t);
  } else if (kind < 12.5) { // glow
    a = exp(-r * r * 5.) - .0067; hot = smoothstep(.3, .0, r); end = sin(3.1416 * min(t * 1.3 + .1, 1.)) * (.8 + .2 * sin(uClock * 6. + seed * 77.));
  } else if (kind < 13.5) { // star with four sharp ends
    float s = abs(q.x * q.y) * 14. + r * r * .7;
    a = smoothstep(.75, .1, s); hot = smoothstep(.35, .05, s); end = sin(3.1416 * min(t * 1.2 + .05, 1.));
  } else if (kind < 14.5) { // splinter: a sharp triangle with two sides
    float w = (1. - q.y) * .28; a = smoothstep(soft, 0., max(abs(q.x + q.y * .1) - w, -q.y - .9)); facet = q.x > -.02 ? 1. : .45; hot = facet; end = smoothstep(1., .75, t);
  } else if (kind < 15.5) { // drop
    float w = .62 * sqrt(max(0., 1. - q.y * q.y)) * (.55 - .45 * q.y); a = smoothstep(soft, 0., abs(q.x) - w); hot = smoothstep(.25, .1, length(q - vec2(-.14, -.45))); end = smoothstep(1., .8, t); facet = .6 + .4 * step(q.x, .05);
  } else if (kind < 16.5) { // leaf
    float w = .42 * (1. - q.y * q.y) * (1. - .25 * q.y); a = smoothstep(soft, 0., abs(q.x) - w); facet = q.x > 0. ? 1. : .72; facet *= 1. - .35 * smoothstep(.05, .0, abs(q.x)); end = smoothstep(1., .85, t) * smoothstep(0., .06, t);
  } else if (kind < 17.5) { // rune: a sign of straight lines
    vec2 g = vec2(abs(q.x), q.y); float h = fract(seed * 7.13), i = fract(seed * 31.7), j = fract(seed * 91.3);
    float l = abs(q.x) - .06; l = max(l, abs(q.y) - .8);
    l = min(l, max(abs(dot(g - vec2(0., .7 - h), normalize(vec2(.7, .8)))) - .06, max(g.x - .45, -g.x)));
    if (i > .4) l = min(l, max(abs(dot(g - vec2(0., -.6 + i * .5), normalize(vec2(-.7, .8)))) - .06, g.x - .4));
    if (j > .5) l = min(l, abs(abs(q.x) + abs(q.y + .1) - .34) - .06);
    a = smoothstep(.05, -.02, l) + .35 * exp(-max(l, 0.) * 9.) * step(r, 1.) * (1. - r); hot = smoothstep(.0, -.05, l); end = sin(3.1416 * min(t * 1.1, 1.));
  } else if (kind < 18.5) { // bubble
    a = smoothstep(.12, .0, abs(r - .84)) * .7 + smoothstep(.2, .08, length(q - vec2(-.35, .4))) + step(r, .84) * .1; hot = smoothstep(.2, .08, length(q - vec2(-.35, .4))); end = t > .93 ? 0. : 1.;
  } else if (kind < 19.5) { // snowflake: six arms
    float s = abs(fract(atan(q.x, q.y) / 1.0472 + .5) - .5) * 1.0472 * r; float twig = abs(s - (.55 - r) * .6);
    a = smoothstep(.09, .03, s) * step(r, .95) + smoothstep(.07, .02, twig) * step(.25, r) * step(r, .7); a = min(a, 1.); hot = .5; end = smoothstep(1., .8, t) * smoothstep(0., .1, t);
  } else if (kind < 20.5) { // coin
    a = smoothstep(soft, -soft, r - .9); facet = .65 + .5 * step(.62, r) + .5 * step(abs(q.x + q.y * .6 - .1), .12); hot = 0.; end = smoothstep(1., .9, t);
  } else if (kind < 21.5) { // feather
    float w = .3 * pow(max(1. - q.y * q.y, 0.), .6) * (1. - .3 * step(.75, fract(q.y * 5. + abs(q.x) * 4.))); a = smoothstep(soft, 0., abs(q.x) - w); facet = 1. - .4 * smoothstep(.04, .0, abs(q.x)); end = smoothstep(1., .8, t);
  } else if (kind < 22.5) { // petal
    vec2 p = q; float w = .62 * sqrt(max(1. - p.y * p.y, 0.)) * (.65 + .35 * p.y); a = smoothstep(soft, 0., abs(p.x) - w) * (1. - smoothstep(.62, .7, p.y - abs(p.x) * .9 + .0)); facet = .8 + .25 * p.y; end = smoothstep(1., .85, t);
  } else { // streak: a soft line of wind
    a = pow(max(1. - abs(q.x), 0.), 2.) * pow(max(1. - q.y * q.y, 0.), 2.) * .6; hot = a; end = sin(3.1416 * t);
  }
  if (a <= .003) discard;
  vec3 col = mix(vC.rgb, vD.rgb, smoothstep(.15, .9, t));
  float glow = vD.a;
  vec3 lit = col * (uAmb * 2.4 + uSunCol * uSunI * 1.5) * (facet > 0. ? facet : 1.);
  vec3 bright = col * (facet > 0. ? .5 + .5 * facet : 1.) + max(vC.r, max(vC.g, vC.b)) * .45 * hot * vec3(1.);
  float far = exp(-vZ * .0012);
  float strong = a * end;
  gl_FragColor = vec4(mix(lit, bright, glow) * strong * far, strong * (1. - glow));
}`,Xc=class{constructor(t,e,n){this.count=e,this.share=n,this.engine=t,this.head=0,this.from=0,this.fresh=0,this.last=[-1,-1],this.clock={value:0};let i=this.geometry=new wn;i.setAttribute("position",new pt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]),this.data=new Float32Array(e*Jn);for(let a=0;a<e;a++)this.data[a*Jn+3]=-1e4;this.buffer=new Nn(this.data,Jn,1),this.buffer.setUsage(_i),"abcdefg".split("").forEach((a,l)=>i.setAttribute(a,new je(this.buffer,4,l*4))),i.instanceCount=e;let o={uniforms:this.uniforms={...Kt,uClock:this.clock,uScale:{value:1},uBlow:{value:new A(1.2,0,.8)},tDepth:t.U.tDepth,uNF:t.U.uNF,uHalf:{value:new q(1,1)}},transparent:!0,depthWrite:!1,blending:ki,blendEquation:rn,blendSrc:Hi,blendDst:Wn};this.soft=new $t(i,new fe({...o,depthTest:!1,vertexShader:r0(!0),fragmentShader:YM})),this.sharp=new $t(i,new fe({...o,vertexShader:r0(!1),fragmentShader:ZM}));for(let a of[this.soft,this.sharp])a.frustumCulled=!1,a.visible=!1,a.name="effects-particles";this.sharp.renderOrder=22,t.fx.add(this.soft),t.scene.add(this.sharp)}add(t,e,n,i,{go:r=[0,0,0],life:o=1,size:a=.2,end:l=a,colour:c=[1,1,1],colour2:h=c,glow:u=1,drag:d=.8,fall:f=0,unrest:m=0,long:v=0,spin:g=0,ring:p=null,turns:y=0,ringEnd:x=1,late:_=0}={}){let P=XM[t],S=this.head*Jn,T=this.data;T[S]=e,T[S+1]=n,T[S+2]=i,T[S+3]=this.clock.value+_,T[S+4]=r[0],T[S+5]=r[1],T[S+6]=r[2],T[S+7]=o,T[S+8]=a,T[S+9]=l,T[S+10]=P,T[S+11]=Math.random(),T[S+12]=c[0],T[S+13]=c[1],T[S+14]=c[2],T[S+15]=d,T[S+16]=h[0],T[S+17]=h[1],T[S+18]=h[2],T[S+19]=u,T[S+20]=f,T[S+21]=m,T[S+22]=v,T[S+23]=g,T[S+24]=p?p[0]:0,T[S+25]=p?p[1]:0,T[S+26]=y,T[S+27]=x,this.head=(this.head+1)%this.count,this.fresh++;let C=P<o0?0:1;this.last[C]=Math.max(this.last[C],this.clock.value+_+o)}many(t){let e=t*this.share;return Math.floor(e)+(Math.random()<e%1?1:0)}flush(){if(this.uniforms.uHalf.value.set(this.engine.fxr.width,this.engine.fxr.height),this.soft.visible=this.last[0]>this.clock.value,this.sharp.visible=this.last[1]>this.clock.value,!this.fresh)return;let{buffer:t,head:e,from:n,count:i}=this;this.fresh<i&&(e>n?t.addUpdateRange(n*Jn,(e-n)*Jn):(t.addUpdateRange(n*Jn,(i-n)*Jn),e&&t.addUpdateRange(0,e*Jn))),t.needsUpdate=!0,this.from=e,this.fresh=0}clear(){for(let t=0;t<this.count;t++)this.data[t*Jn+3]=-1e4;this.fresh=this.count,this.last=[-1,-1]}dispose(){for(let t of[this.soft,this.sharp])t.removeFromParent(),t.material.dispose();this.geometry.dispose()}};var qo=24;function zd(s,t){let e=[];for(let i of t)for(let r=1;r<i.length-1;r++)e.push(...s[i[0]],...s[i[r]],...s[i[r+1]]);let n=new kt;return n.setAttribute("position",new pt(e,3)),n.computeVertexNormals(),n}function $M(){let s=(n,i,r,o=0)=>Array.from({length:6},(a,l)=>[Math.sin(l/6*6.283+r)*n*(l%2?1:.82)+o,i,Math.cos(l/6*6.283+r)*n]),t=[...s(.15,-.12,0),...s(.21,.52,.1,.02),[.05,1,.02]],e=[];for(let n=0;n<6;n++){let i=(n+1)%6;e.push([n,i,6+i,6+n],[6+n,6+i,12])}return zd(t,e)}function JM(){return zd([[-.26,-.12,-.2],[.24,-.12,-.24],[.28,-.12,.2],[-.2,-.12,.27],[-.17,.42,-.1],[.12,.38,-.17],[.19,.46,.1],[-.1,.5,.17],[.06,1,0],[-.05,.86,.05]],[[1,0,4,5],[2,1,5,6],[3,2,6,7],[0,3,7,4],[5,4,9,8],[6,5,8],[7,6,8,9],[4,7,9]])}function KM(){let s=new zi(.5,0),t=s.attributes.position;for(let e=0;e<t.count;e++){let n=Math.round(t.getX(e)*50)*7+Math.round(t.getY(e)*50)*13+Math.round(t.getZ(e)*50)*29,i=.72+.45*Math.abs(Math.sin(n*12.9));t.setXYZ(e,t.getX(e)*i*1.15,t.getY(e)*i*.8,t.getZ(e)*i)}return s.computeVertexNormals(),s}function QM(){return zd([[-.07,-.5,-.03],[.08,-.42,-.03],[.06,.3,-.03],[-.02,.5,-.02],[-.07,-.5,.03],[.08,-.42,.03],[.06,.3,.03],[-.02,.5,.02]],[[1,0,3,2],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]])}var Od={crystal:$M,tooth:JM,chunk:KM,splinter:QM},a0=`
attribute vec4 a, b, c, d, e, f;
// a: place, birth   b: speed (or the way that it leans), life   c: size x y z, kind 0 flies 1 grows   d: turn   e: colour, glow   f: spin, floor, seconds to grow, seconds to go
uniform float uClock;
varying vec4 vPaint; varying vec3 vAt; varying float vAge;
vec3 turned(vec4 t, vec3 v) { return v + 2. * cross(t.xyz, cross(t.xyz, v) + t.w * v); }
vec4 spun(vec4 q, vec3 axis, float angle) { vec4 r = vec4(axis * sin(angle * .5), cos(angle * .5)); return vec4(r.w * q.xyz + q.w * r.xyz + cross(r.xyz, q.xyz), r.w * q.w - dot(r.xyz, q.xyz)); }
void place(inout vec3 p, inout vec3 n) {
  float s = uClock - a.w, t = s / b.w;
  vAge = t; vPaint = e; vAt = p;
  if (s < 0. || t >= 1.) { p = vec3(0., -9999., 0.); return; }
  float gone = smoothstep(b.w, b.w - f.w, s);
  vec4 q = d;
  if (c.w > .5) { // it shoots out of the ground, a little too far, and settles
    float k = clamp(s / f.z, 0., 1.), out_ = 1. - pow(1. - k, 3.); out_ += sin(k * 3.1416) * .16;
    p *= c.xyz * vec3(.55 + .45 * out_, out_, .55 + .45 * out_) * vec3(1., mix(.0, 1., gone), 1.);
    p = turned(q, p) + a.xyz; n = turned(q, normalize(n / c.xyz));
  } else { // it flies, falls, jumps one time and lies
    float fall = ${(9.8*1.15).toFixed(2)}, v = b.y, h = a.y - f.y;
    float hit = (v + sqrt(max(v * v + 2. * fall * h, 0.))) / fall;
    float up = (fall * hit - v) * .32, second = 2. * up / fall;
    float y, along;
    if (s < hit) { y = h + v * s - .5 * fall * s * s; along = s; }
    else { float r = min(s - hit, second); y = up * r - .5 * fall * r * r; along = hit + r * .5; }
    float turn_ = f.x * min(along, hit + second * .5);
    q = spun(q, normalize(vec3(b.z, .3, -b.x) + 1e-4), turn_);
    p = turned(q, p * c.xyz * gone) + vec3(a.x + b.x * along, f.y + max(y, 0.) + c.y * .18, a.z + b.z * along); n = turned(q, normalize(n / c.xyz));
  }
}
`,Bd=class{constructor(t,e,n,i,r){this.clock=i,this.count=n,this.head=0,this.last=-1,this.data=new Float32Array(n*qo);for(let h=0;h<n;h++)this.data[h*qo+3]=-1e4;this.buffer=new Nn(this.data,qo,1),this.buffer.setUsage(_i);let o=Od[e](),a=this.geometry=new wn;a.setAttribute("position",o.attributes.position),a.setAttribute("normal",o.attributes.normal),"abcdef".split("").forEach((h,u)=>a.setAttribute(h,new je(this.buffer,4,u*4))),a.instanceCount=n;let l=e==="crystal",c=Vc(new mi({roughness:l?.12:.85,metalness:0}),{key:`effects-${e}`,uniforms:{uClock:i},vPars:a0,vNormal:"vec3 moved_ = position; place(moved_, objectNormal);",vBegin:"transformed = moved_;",fPars:"varying vec4 vPaint; varying vec3 vAt; varying float vAge;",fMap:l?"diffuseColor.rgb = vPaint.rgb * (.45 + .75 * smoothstep(-.1, 1., vAt.y));":"diffuseColor.rgb = vPaint.rgb * (.82 + .3 * texture2D(tNoise2, wPos.xz * .3 + wPos.y * .21).r);",fEmis:l?"{ float rim_ = 1. - abs(dot(normalize(normal), normalize(vViewPosition))); totalEmissiveRadiance += vPaint.rgb * vPaint.a * (.22 + .5 * pow(rim_, 2.) + .5 * smoothstep(.45, 1., vAt.y) + 1.6 * exp(-vAge * 14.)); }":"totalEmissiveRadiance += vPaint.rgb * vPaint.a * exp(-vAge * 6.);"});if(c.defines={...c.defines,GATE_PLACE:1},this.mesh=new $t(a,c),this.mesh.name=`effects-${e}`,this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.castShadow=r,this.mesh.receiveShadow=!0,r){let h=new ws({depthPacking:Fc});h.onBeforeCompile=u=>{u.uniforms.uClock=i,u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
${a0}`).replace("#include <begin_vertex>","vec3 transformed = position; vec3 way_ = vec3(0., 1., 0.); place(transformed, way_);")},h.customProgramCacheKey=()=>"effects-solid-shadow",this.mesh.customDepthMaterial=h}t.scene.add(this.mesh)}add(t,e,n,{go:i=[0,0,0],life:r=2,size:o=[1,1,1],grows:a=!1,turn:l,colour:c,glow:h=0,spin:u=6,floor:d=e,grow:f=.16,leave:m=.4,late:v=0}){let g=this.head*qo;this.data.set([t,e,n,this.clock.value+v,...i,r,...o,a?1:0,l.x,l.y,l.z,l.w,...c,h,u,d,f,m],g),this.head=(this.head+1)%this.count,this.last=Math.max(this.last,this.clock.value+v+r),this.fresh=!0}flush(){this.mesh.visible=this.last>this.clock.value,this.fresh&&(this.fresh=!1,this.buffer.needsUpdate=!0)}clear(){for(let t=0;t<this.count;t++)this.data[t*qo+3]=-1e4;this.last=-1,this.fresh=!0}},l0=new A(0,1,0),Kn=(s,t)=>s+(t-s)*Math.random(),Yc=class{constructor(t,e,n,i,r){this.share=i;for(let o of Object.keys(Od))this[o]=new Bd(t,o,e,n,r);this.all=Object.keys(Od).map(o=>this[o]),this.quat=new xe,this.way=new A,this.round=new xe}spike(t,e,n,i,{tall:r=1.4,wide:o=r*.8,lean:a=[0,0],life:l=1.6,late:c=0,colour:h,glow:u=.4,grow:d=.16,leave:f=.35}){this.way.set(a[0],1,a[1]).normalize(),this.quat.setFromUnitVectors(l0,this.way).multiply(this.round.setFromAxisAngle(l0,Math.random()*6.28)),this[t].add(e,n,i,{size:[o,r,o],grows:!0,turn:this.quat,colour:h,glow:u,life:l,late:c,grow:d,leave:f})}scatter(t,{x:e,y:n,z:i},r,{size:o=.2,out:a=4,up:l=5,dir:c=[0,0],life:h=1.8,floor:u=0,colour:d,colour2:f=d,glow:m=0,spread:v=.3}){for(let g=0;g<Math.max(1,Math.round(r*this.share));g++){let p=Math.random()*6.283,y=a*Kn(.3,1),x=o*Kn(.45,1.3);this.quat.set(Kn(-1,1),Kn(-1,1),Kn(-1,1),Kn(-1,1)).normalize();let _=Math.random();this[t].add(e+Math.sin(p)*v,n,i+Math.cos(p)*v,{go:[Math.sin(p)*y+c[0],l*Kn(.4,1.1),Math.cos(p)*y+c[1]],size:[x,x*Kn(.8,1.5),x],turn:this.quat,colour:d.map((P,S)=>P+(f[S]-P)*_),glow:m,life:h*Kn(.75,1.15),spin:Kn(4,14),floor:u})}}flush(){for(let t of this.all)t.flush()}clear(){for(let t of this.all)t.clear()}dispose(){for(let{mesh:t,geometry:e}of this.all)t.removeFromParent(),t.material.dispose(),t.customDepthMaterial?.dispose(),e.dispose()}};var Zc=24,Rr=(s,t)=>s+(t-s)*Math.random(),c0={bolt:0,fire:1,soft:2,water:3,smoke:4},jM=`
attribute vec4 a, b, c, d, e, f;
// a, b: the two ends and their half width   c, d: direction at each end, place along the whole strip   e: colour, strength   f: bright colour, look
varying vec2 vS; varying vec4 vE, vF;
void main() {
  bool last = position.y > 0.;
  vec4 p = last ? b : a, way = last ? d : c;
  vec3 see = cameraPosition - p.xyz;
  float far = length(see);
  vec3 across = normalize(cross(way.xyz, see) + vec3(1e-5));
  float w = clamp(p.w, p.w > 0. ? far * .0013 : 0., far * .05);
  vS = vec2(position.x, way.w); vE = e; vF = f;
  gl_Position = projectionMatrix * viewMatrix * vec4(p.xyz + across * position.x * w, 1.);
  gl_Position.z -= .0008 * gl_Position.w;
}`,tb=`
varying vec2 vS; varying vec4 vE, vF;
uniform float uClock; uniform sampler2D tNoise2;
void main() {
  float x = abs(vS.x), k = vS.y, look = vF.w; // k: 1 at the head, 0 at the end
  vec3 col; float al = 0.;
  if (look < .5) { // lightning: a white line in a coloured glow
    float core = smoothstep(.3, .12, x), glow = exp(-x * x * 5.5) - .0041;
    col = vF.rgb * core * 1.25 + vE.rgb * glow * .6;
  } else if (look < 1.5) { // fire
    float n = texture2D(tNoise2, vec2(k * 1.4 - uClock * .9, vS.x * .22)).g;
    float left = k * 1.25 - x * .8 + (n - .5) * 1.1 - .12, shown = smoothstep(0., .06, left);
    col = mix(vE.rgb * vec3(.7, .3, .3), vE.rgb, smoothstep(.12, .24, left)); col = mix(col, vF.rgb, smoothstep(.55, .7, left)) * shown; al = shown * .4;
  } else if (look < 2.5) { // light
    float w = pow(max(1. - x, 0.), 1.5) * k * k; col = mix(vE.rgb, vF.rgb, smoothstep(.55, .9, w)) * w;
  } else if (look < 3.5) { // water
    float n = texture2D(tNoise2, vec2(k * 1.1 - uClock * .6, vS.x * .3)).r, left = k * 1.1 - x * .7 + (n - .5) * .7, shown = smoothstep(0., .05, left);
    float rim = smoothstep(.16, .03, left) + smoothstep(.55, .65, n) * .5; col = (vE.rgb * .35 + vF.rgb * rim * .4) * shown; al = shown * .55;
  } else { // dust or smoke
    float n = texture2D(tNoise2, vec2(k * .9 - uClock * .3, vS.x * .3)).r; float a = smoothstep(.0, .3, k * 1.1 - x * .7 + (n - .5) * .9 - .1) * .5 * k; col = mix(vE.rgb, vF.rgb, smoothstep(.45, .6, n)) * a; al = a;
  }
  gl_FragColor = vec4(col * vE.w, al * clamp(vE.w, 0., 1.));
  if (gl_FragColor.a + max(col.r, max(col.g, col.b)) * vE.w < .003) discard;
}`,$c=class{constructor(t,e,n){this.count=e,this.clock=n,this.data=new Float32Array(e*Zc),this.buffer=new Nn(this.data,Zc,1),this.buffer.setUsage(_i);let i=this.geometry=new wn;i.setAttribute("position",new pt([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]),"abcdef".split("").forEach((r,o)=>i.setAttribute(r,new je(this.buffer,4,o*4))),i.instanceCount=1,this.mesh=new $t(i,new fe({uniforms:{uClock:n,tNoise2:Kt.tNoise2},vertexShader:jM,fragmentShader:tb,transparent:!0,depthWrite:!1,side:Xe,blending:ki,blendEquation:rn,blendSrc:Hi,blendDst:Wn})),this.mesh.name="effects-strips",this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.renderOrder=30,t.scene.add(this.mesh),this.bolts=[],this.trails=[],this.n=0}bolt(t,e,{width:n=.1,life:i=.3,jag:r=.14,arms:o=2,palette:a,again:l=.07,run:c=0,strength:h=1,look:u="bolt",sag:d=0}={}){let f={a:t,b:e,width:n,life:i,jag:r,arms:o,palette:a,again:l,run:c,strength:h,look:c0[u],sag:d,born:this.clock.value,next:0,lines:[],stop:()=>f.gone=!0};return this.bolts.push(f),f}trail({width:t=.25,time:e=.35,palette:n,look:i="fire",strength:r=1,most:o=40}={}){let a={width:t,time:e,palette:n,look:c0[i],strength:r,most:o,points:[],done:!1,to:(l,c,h)=>a.points.push([l,c,h,this.clock.value]),end:()=>a.done=!0};return this.trails.push(a),a}way(t,e,n,i,r=0){let o=[t,e],a=Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2])*n;for(let l=0;l<i;l++){let c=[o[0]];for(let h=1;h<o.length;h++){let u=Rr(.4,.6);c.push(o[h-1].map((d,f)=>d+(o[h][f]-d)*u+Rr(-a,a)-(f===1?r/2**l:0)),o[h])}o=c,a*=.52}return o}shape(t){let e=[t.a.x,t.a.y,t.a.z],n=[t.b.x,t.b.y,t.b.z],i=Math.hypot(n[0]-e[0],n[1]-e[1],n[2]-e[2]),r=i>14?6:i>4?5:4,o=this.way(e,n,t.jag,r,t.sag);t.lines=[{points:o,w0:t.width,w1:t.width*.7}];for(let a=0;a<t.arms;a++){let l=o[Math.floor(o.length*Rr(.1,.85))],c=i*Rr(.1,.28),h=l.map((u,d)=>u+((n[d]-e[d])/(i||1)*Rr(.2,1)+Rr(-.8,.8))*c);t.lines.push({points:this.way(l,h,.2,3),w0:t.width*.45,w1:0})}}line(t,e,n,i,r,o){let a=t.length-1,l=this.data;for(let c=0;c<a&&this.n<this.count;c++){let h=t[c],u=t[c+1],d=t[c-1]||h,f=t[c+2]||u,m=this.n++*Zc,v=c/a,g=(c+1)/a;l[m]=h[0],l[m+1]=h[1],l[m+2]=h[2],l[m+3]=e(v),l[m+4]=u[0],l[m+5]=u[1],l[m+6]=u[2],l[m+7]=e(g),l[m+8]=u[0]-d[0],l[m+9]=u[1]-d[1],l[m+10]=u[2]-d[2],l[m+11]=n(v),l[m+12]=f[0]-h[0],l[m+13]=f[1]-h[1],l[m+14]=f[2]-h[2],l[m+15]=n(g),l.set(i.main,m+16),l[m+19]=r,l.set(i.hot,m+20),l[m+23]=o}}flush(){this.n=0;let t=this.clock.value;this.bolts=this.bolts.filter(e=>{let n=t-e.born,i=e.life>0?n/e.life:0;if(e.gone||i>=1)return!1;n>=e.next&&(this.shape(e),e.next=n+e.again);let r=e.strength*(1-i)**1.3*(.8+.2*Math.sin(n*60)),o=e.run?Math.min(1,n/e.run):1;for(let{points:a,w0:l,w1:c}of e.lines){let h=o<1?a.slice(0,Math.max(2,Math.ceil(a.length*o))):a;this.line(h,u=>l+(c-l)*u,()=>1,e.palette,r,e.look)}return!0}),this.trails=this.trails.filter(e=>{e.points=e.points.filter(a=>t-a[3]<e.time).slice(-e.most);let{points:n}=e;if(n.length<2)return!e.done;let i=n[0][3],r=Math.max(n.at(-1)[3],i+1e-4),o=a=>Math.max(0,1-(t-(i+(r-i)*a))/e.time);return this.line(n,a=>e.width*(.25+.75*o(a)),o,e.palette,e.strength,e.look),!0}),this.mesh.visible=this.n>0,this.geometry.instanceCount=Math.max(1,this.n),this.n&&(this.buffer.addUpdateRange(0,this.n*Zc),this.buffer.needsUpdate=!0)}clear(){this.bolts=[],this.trails=[]}dispose(){this.mesh.removeFromParent(),this.mesh.material.dispose(),this.geometry.dispose()}};var h0=`
precision highp float;
uniform float uClock;
uniform sampler2D tNoise2;
varying vec2 vQ;            // place on the surface
varying vec3 vW, vN;        // place and direction in the world
varying vec4 vA;            // age 0..1, seconds, look, seed
varying vec4 vB;            // number of its own, strength, fade, size in metres
varying vec3 vHot, vMain, vDeep;
varying float vTall;
const float PI = 3.14159265;
float n1(vec2 p) { return texture2D(tNoise2, p).r; }
float n2(vec2 p) { return texture2D(tNoise2, p).g; }
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
vec2 hash2(vec2 p) { return vec2(hash(p), hash(p + 17.31)); }
// Three clean tones, from the outside to the middle.
vec3 ramp(float x) { return mix(mix(vDeep, vMain, smoothstep(.18, .32, x)), vHot, smoothstep(.62, .76, x)); }
float line(float d, float w) { float e = fwidth(d) + 1e-5; return smoothstep(w + e, w - e, abs(d)); }
// Cells: x distance to the middle, y distance to the border, z number of the cell
vec3 cells(vec2 p) {
  vec2 i = floor(p), f = fract(p), best = vec2(0.), own = vec2(0.);
  float m = 9.;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = vec2(x, y), o = g + hash2(i + g) * .9 + .05 - f;
    float d = dot(o, o);
    if (d < m) { m = d; best = o; own = i + g; }
  }
  float b = 9.;
  for (int y = -2; y <= 2; y++) for (int x = -2; x <= 2; x++) {
    vec2 g = vec2(x, y), o = g + hash2(i + g) * .9 + .05 - f;
    vec2 e = o - best;
    if (dot(e, e) > .0001) b = min(b, dot(.5 * (o + best), normalize(e)));
  }
  return vec3(sqrt(m), b, hash(own + 3.7));
}
float shapeOf(vec2 p, float n, float turn) { // distance to a figure with n equal sides
  float a = atan(p.x, p.y) + turn, s = 2. * PI / n;
  return cos(floor(.5 + a / s) * s - a) * length(p);
}
float signOf(vec2 p, float id) { // a sign of straight lines, p from -1 to 1
  float h = fract(id * 7.13), i = fract(id * 31.7), j = fract(id * 91.3);
  float l = max(abs(p.x) - .1, abs(p.y) - .85);
  vec2 g = vec2(abs(p.x), p.y);
  l = min(l, max(abs(dot(g - vec2(0., .75 - h), vec2(.66, .75))) - .09, g.x - .6));
  if (i > .4) l = min(l, max(abs(dot(g - vec2(0., -.6 + i * .5), vec2(-.66, .75))) - .09, g.x - .55));
  if (j > .55) l = min(l, abs(abs(p.x) + abs(p.y) - .5) - .09);
  return l;
}
`,u0=`
varying vec2 vQ; varying vec3 vW, vN; varying vec4 vA, vB; varying vec3 vHot, vMain, vDeep; varying float vTall;
`;var d0={ring:`float R = (1. - pow(1. - t, 2.6)) * .97;
    float n = n2(vec2(a * .955, seed + t * .2)) * .6 + n1(vec2(a * .318, r * .6 - t + seed)) * .5;
    float w = mix(.30, .07, t);
    float x = smoothstep(R - w * (.35 + n), R, r) * smoothstep(.012, -.004, r - R);
    float left = pow(1. - t, 1.4);
    x *= smoothstep(1. - left - .25, 1. - left + .25, n + x * .5);
    col = ramp(x * x * (.35 + .6 * left)) * x * x * left * .85;`,circle:`float w = max(.022 / S, .0035);
    float grown = clamp(s / .55, 0., 1.), drawn = smoothstep(grown * 1.04, grown * 1.04 - .02, fract(a / (2. * PI) + .5));
    float turn = s * .35;
    float x = line(r - .965, w * 1.3) + line(r - .925, w * .6) + line(r - .735, w * .8) + line(r - .33, w * .8) + line(r - .29, w * .5);
    float many = 20., slot = (a + turn) / (2. * PI) * many, id = hash(vec2(floor(slot), seed));
    vec2 cell = vec2((fract(slot) - .5) * 2. * PI * .83 / many, r - .83) / .068;
    x += smoothstep(.08, -.04, signOf(cell, id)) * step(max(abs(cell.x), abs(cell.y)), 1.3) * (.6 + .4 * sin(s * 3. + id * 40.));
    float in_ = step(r, .735);
    x += line(shapeOf(q, 3., -turn * .8) - .3675, w) * in_ + line(shapeOf(q, 3., PI - turn * .8) - .3675, w) * in_;
    x += line(abs(sin((a - turn * 1.6) * 4.)) * r, w * 2.) * step(.33, r) * step(r, .735) * .35;
    float dots = length(vec2((fract((a - turn) / (2. * PI) * 6.) - .5) * 2. * PI / 6. * .735, r - .735)) - .035;
    x += smoothstep(w, -w, dots) * 1.2;
    float glow = exp(-abs(r - .85) * 12.) * .10 + exp(-abs(r - .3) * 14.) * .07 + (1. - smoothstep(0., .3, r)) * .05;
    float end = t > 0. ? smoothstep(1., .82, t) : 1.;
    col = (mix(vMain, vHot, min(x * .55, 1.)) * min(x, 1.4) * .8 + vMain * glow) * drawn * end; al = min(x, 1.) * .2 * drawn * end;`,crack:`vec3 c = cells(q * S * .85 + seed * 40.), f = cells(q * S * 2.6 + seed * 70.);
    float reach = clamp(t * 9., 0., 1.);
    float mask = smoothstep(reach, reach * .3, r + (c.z - .5) * .55);
    float e_ = fwidth(q.x * S) * 1.2; float deepLine = smoothstep(.075 * mask + e_, .0, c.y), fine = smoothstep(.05 * mask + e_ * 2., 0., f.y) * step(.45, f.z) * .6;
    float x = max(deepLine, fine) * mask;
    float heat = pow(1. - t, 1.8);
    col = ramp(x * (.25 + heat)) * x * heat * 1.3 + vMain * (1. - smoothstep(0., .5, r)) * pow(1. - t, 9.) * .6;
    al = x * .8 * smoothstep(1., .85, t);`,burning:`float n = n1(q * S * .06 + seed), m = n2(q * S * .11 - s * .02 + seed);
    float edge = 1. - r + (n - .5) * .5;
    float mask = smoothstep(.02, .06, edge - (1. - clamp(s * 2.5, 0., 1.)));
    vec3 c = cells(q * S * 1.1 + (m - .5) * .8 + seed * 20.);
    float beat = .75 + .25 * sin(s * 2.4 + c.z * 30.);
    float x = smoothstep(.2, .02, c.y) * beat + smoothstep(.16, .03, edge) * .8;
    x *= .55 + .75 * smoothstep(.35, .65, n2(q * S * .05 + vec2(0., s * .07)));
    float end = t > 0. ? smoothstep(1., .75, t) : 1.;
    col = (ramp(x) * smoothstep(.1, .3, x) + vDeep * .25) * mask * end; al = mask * .82 * end;`,frost:`float aa = a / (2. * PI) * floor(7. + S * 1.5), ring_ = r * S * .55;
    vec3 c = cells(vec2(aa, ring_ - fract(seed * 7.)) * vec2(1., .8));
    float R = 1. - pow(1. - clamp(s * 1.6, 0., 1.), 3.);
    float tip = R - c.z * .34;
    float mask = smoothstep(.012, -.012, r - tip);
    float rim = smoothstep(.06, .0, abs(r - tip + .03)) + smoothstep(.09, .015, c.y) * .8;
    float side = step(.5, fract(aa * .5 + c.x)) * .3;
    float end = t > 0. ? smoothstep(1., .8, t) : 1.;
    vec3 body = mix(vMain, vHot, .22 + .4 * c.z + side) * (.25 + .16 * c.x);
    float shine = pow(max(dot(normalize(cameraPosition - vW), normalize(vec3(c.z - .5, 1.6, fract(c.z * 7.) - .5))), 0.), 26.);
    col = (body + vHot * rim * .3 + vHot * shine * .5) * mask * end * .8; al = mask * (.62 + .3 * min(rim, 1.)) * end;`,puddle:`float n = n1(q * S * .05 + seed);
    float edge = 1. - r + (n - .5) * .7 - (1. - clamp(s * 1.8, 0., 1.)) * .8;
    float mask = smoothstep(.0, .03, edge);
    vec3 c = cells(q * S * .8 + vec2(s * .25, seed * 9.) + (n2(q * S * .1 + s * .03) - .5) * .9);
    float net = smoothstep(.07, .0, c.y) * smoothstep(.0, .3, edge);
    float rim = smoothstep(.07, .02, edge);
    vec3 see = normalize(cameraPosition - vW);
    float flat_ = pow(1. - max(see.y, 0.), 3.);
    float end = t > 0. ? smoothstep(1., .7, t) : 1.;
    col = (vDeep * .8 + vMain * (.12 + .3 * flat_) + vHot * (rim * .35 + net * .22)) * mask * end; al = mask * (.55 + .35 * flat_) * end;`,poison:`float n = n1(q * S * .05 + seed + s * .008);
    float edge = 1. - r + (n - .5) * .7 - (1. - clamp(s * 1.6, 0., 1.)) * .8, mask = smoothstep(.0, .03, edge);
    vec3 c = cells(q * S * 1.3 + vec2(0., seed * 9.));
    float life_ = fract(s * (.25 + c.z * .4) + c.z * 7.), bub = c.x - .34 * life_;
    float x = smoothstep(.05, .0, abs(bub)) * step(life_, .93) * .8 + smoothstep(.10, .02, edge) * .7 + step(bub, 0.) * .25;
    x += smoothstep(.5, .62, n2(q * S * .08 - s * .02)) * .25;
    float end = t > 0. ? smoothstep(1., .75, t) : 1.;
    col = ramp(x + .12) * (.2 + x) * mask * end * .8; al = mask * .8 * end;`,void_:`float spin = a + log(r + .05) * 2.6 + s * 1.6;
    float arms = n1(vec2(spin * .318, log(r + .05) * .35 + s * .12)) * .65 + n2(vec2(spin * .955, r * .4 + s * .25)) * .45;
    float open = 1. - pow(1. - clamp(s * 2., 0., 1.), 3.), R = r / max(open, .01);
    float mask = smoothstep(1., .82, R + (arms - .5) * .5);
    float x = smoothstep(.45, .85, arms) * smoothstep(.12, .7, R) + smoothstep(.12, .0, abs(R - .86 + (arms - .5) * .3)) * .5;
    float end = t > 0. ? smoothstep(1., .85, t) : 1.;
    col = ramp(x * 1.1) * x * mask * end * 1.2; al = mask * (1. - x * .5) * end * smoothstep(1., .6, R);`,seal:`float w = max(.025 / S, .004), turn = s * .22;
    float grown = 1. - pow(1. - clamp(s * 2., 0., 1.), 3.);
    float x = line(r - .52, w * 1.5) + line(r - .47, w * .7) + line(r - .97 * grown, w);
    float k = 12., slot = fract((a + turn) / (2. * PI) * k) - .5, long_ = mod(floor((a + turn) / (2. * PI) * k), 2.);
    float ray = abs(slot) * 2. * PI / k * r - .07 * (1. - (r - .56) / (.26 + .12 * long_)) ;
    x += smoothstep(w, -w, ray) * step(.56, r) * step(r, .56 + (.26 + .12 * long_) * grown);
    x += line(shapeOf(q, 4., turn) - .33, w) + line(shapeOf(q, 4., turn + PI * .25) - .33, w) + smoothstep(w, -w, r - .09);
    float glow = pow(max(1. - r, 0.), 1.6) * .3;
    float end = t > 0. ? smoothstep(1., .8, t) : 1.;
    col = (mix(vMain, vHot, min(x, 1.) * .6) * min(x, 1.2) + vMain * glow) * end; al = min(x, 1.) * .15 * end;`,slash:`float half_ = p * .5, along = (a + half_) / p; // 0..1
    if (along < 0. || along > 1.) discard;
    float head = 1. - pow(1. - clamp(t / .42, 0., 1.), 2.4), behind = head * 1.06 - along;
    if (behind < 0.) discard;
    float belly = pow(max(sin(PI * along), 0.), .6), in_ = 1. - .5 * belly;
    float across = clamp((r - in_) / (1. - in_), 0., 1.);
    float n = n2(vec2(along * .6 + seed - t * .3, across * .5 + seed)) * .7 + n1(vec2(along * .2 + seed, across * 1.2)) * .4;
    float gone = smoothstep(.3, 1., t);
    float body = smoothstep(gone * 1.15 - .12, gone * 1.15 + .06, n + (across - .5) * .45) * step(r, 1.) * step(in_, r);
    float edge = smoothstep(.78, .9, across), x = pow(across, 2.) * (.35 + n * .6) + edge * (.6 + exp(-behind * 6.));
    float fade = smoothstep(0., .12, along) * smoothstep(1., .92, along) * (.35 + .65 * exp(-behind * 1.4));
    col = ramp(x) * x * body * fade * (1. - t * .6) * 1.15; al = body * fade * .25 * (1. - gone);`,scorch:`float n = n1(q * .23 + seed) * .6 + n2(q * .31 + seed) * .4, edge = 1. - r + (n - .5) * 1.1;
    float mask = smoothstep(.12, .5, edge), rim = smoothstep(.12, .2, edge) * smoothstep(.36, .22, edge);
    float heat = pow(1. - clamp(s / 1.6, 0., 1.), 2.);
    al = mask * .72 * (t > 0. ? smoothstep(1., .6, t) : 1.); col = ramp(rim + .1) * rim * heat;`,dust:`float R = (1. - pow(1. - t, 2.2)) * .85;
    float n = n1(vec2(a * .955 + seed, r * 1.1 - t * 1.3)) * .6 + n2(vec2(a * 1.9, r * 2. - t * 2.)) * .4;
    float x = smoothstep(.26, .02, abs(r - R) - (n - .5) * .22);
    float left = smoothstep(t * .9 - .1, t * .9 + .25, n * x + .12);
    float lit = smoothstep(.42, .58, n);
    al = x * left * .55 * (1. - t); col = mix(vDeep, vMain, lit) * al;`,swirl:`float R = length(q), A = atan(q.x, q.y);
    float l = log(R + .05), twist = A + l * 1.5 - s * .35;
    float n = n1(vec2(twist * .318, l * .30 - s * .06)) * .6 + n2(vec2(twist * .637, l * .5 - s * .11)) * .4;
    float wave = (n2(vec2(A * .955, s * .12)) - .5) * .1, edge = 1. - R + wave - .04;
    float mask = smoothstep(.0, .015, edge), rim = smoothstep(.10, .0, edge) + smoothstep(.022, .008, abs(edge - .14)) * .35;
    float arms = smoothstep(.50, .64, n), thin = smoothstep(.66, .72, n);
    vec2 deep_ = q * (3.2 + .5 * sin(s * .1)) / (.35 + R); vec2 g = floor(deep_ * 7.), f_ = fract(deep_ * 7.) - .5; float h = hash(g);
    float star = smoothstep(.13, .02, length(f_ + (hash2(g) - .5) * .5)) * step(.86, h) * (.6 + .4 * sin(s * 3. + h * 90.)) * smoothstep(.05, .4, R);
    vec3 in_ = mix(vHot * .5, vDeep * .55, smoothstep(.0, .42, R));
    in_ = mix(in_, vMain * .55, arms * (.35 + .5 * R)) + vHot * (thin * .35 + star * .8);
    col = (in_ + ramp(.35 + rim * .5) * rim * 1.1) * mask; al = mask * .96;`,ripple:`float x = 0.;
    for (int i = 0; i < 3; i++) { float k = clamp(t * 1.5 - float(i) * .22, 0., 1.), R = 1. - pow(1. - k, 1.7); x += line(r - R * .97, .014 * (1. - k) + .002) * (1. - k) * step(.001, k); }
    col = vHot * x * .55; al = x * .3;`,warn:`float side = p > 3.1 ? 1. : p - abs(a), d = min(1. - r, p > 3.1 ? 9. : side * r);
    if (d < 0.) discard;
    float w = max(.035 / S, .006);
    float rim = smoothstep(w + fwidth(d), w, d) + exp(-d * 9. / max(w * 40., .3)) * .22;
    float fill = smoothstep(.01, -.01, r - t), front = smoothstep(.05, .0, abs(r - t)) * .5;
    float bars = smoothstep(.42, .5, abs(fract((q.x + q.y) * S * 1.1 - s * .6) - .5)) * .12;
    float in_ = smoothstep(0., .08, t);
    col = (vMain * (rim + front + fill * .10 + bars) + vHot * rim * .25) * in_ * .8; al = (.26 + fill * .16) * in_;`,halo:`float turn = a + s * .4;
    float n = n1(vec2(turn * .318 + seed, r * .3 - s * .05));
    float x = pow(max(1. - r, 0.), 2.) * .8 + smoothstep(.09, .0, abs(r - .62 - .03 * sin(s * 2.))) * smoothstep(.35, .7, n) * .7;
    float end = t > 0. ? smoothstep(1., .7, t) * smoothstep(0., .1, t) : 1.;
    col = mix(vMain, vHot, x * .4) * x * end * .7;`,growth:`float grown = clamp(s * 1.3, 0., 1.), k = 9., slot = (a + sin(r * 5. + seed * 6.) * .35) / (2. * PI) * k, id = hash(vec2(floor(slot), seed));
    float f = (fract(slot) - .5) * 2. * PI / k * r, reach = grown * (.6 + .38 * id);
    float stem = smoothstep(.016, .004, abs(f)) * step(r, reach);
    float leaf = fract(r * 7. + id), l = (r * 7. + id - leaf) / 7.;
    vec2 u = vec2(abs(f), (leaf - .5) / 7.); float blade = u.x - .085 * sin(PI * leaf) * smoothstep(0., .15, reach - r) * smoothstep(.05, .2, r);
    float x = max(stem, smoothstep(.006, -.004, blade) * step(.003, u.x));
    float end = t > 0. ? smoothstep(1., .8, t) : 1.;
    vec3 c_ = mix(vDeep * 1.6, vMain, step(0., f) * .5 + .3 * leaf);
    col = (c_ * x * .7 + vMain * pow(max(1. - r, 0.), 2.) * .15) * end; al = x * .9 * end;`},f0={flame:`vec2 u = q; float y = u.y * .5 + .5;
    float wild = .5 + p;
    float n = n1(vec2(u.x * .22 + seed, y * .34 - s * .55 + seed)) - .5, m = n2(vec2(u.x * .35 - seed, y * .5 - s * .95)) - .5;
    u.x += (n * 1.5 + m * .5) * y * wild;
    float w = .72 * pow(max(1. - y, 0.), .75) * smoothstep(-.02, .2, y);
    float tongues = (n2(vec2(u.x * .55 + seed * 3., y * .22 - s * .7)) - .45) * 1.5 * y;
    float left = (w - abs(u.x)) * 1.7 + tongues * .55 - y * .22;
    float shown = smoothstep(.0, .05, left), mid = smoothstep(.2, .27, left), core = smoothstep(.46, .56, left - y * .2);
    col = (mix(mix(vDeep * 2.2, vMain, mid), vHot, core) * shown + vMain * exp(-dot(q * vec2(1.1, 1.) + vec2(0., .3), q * vec2(1.1, 1.) + vec2(0., .3)) * 4.) * .10) ;
    al = shown * .55;`,beam:`float y = q.y * .5 + .5, w = abs(q.x);
    float flick = .9 + .1 * sin(s * 2.3 + seed * 20.);
    float core = smoothstep(.10 * (1. - y * .6), .0, w), body = pow(max(1. - w, 0.), 2.5);
    float n = n1(vec2(q.x * .12 + seed, y * .5 - s * .16)), x = body * (.25 + .6 * smoothstep(.4, .7, n)) * .55 + core * .8;
    x *= pow(max(1. - y, 0.), 1.1) * smoothstep(0., .03, y) * flick;
    float grown = smoothstep(clamp(s * 2.5, 0., 1.), clamp(s * 2.5, 0., 1.) - .2, y);
    col = mix(vMain, vHot, core) * x * grown;`,plume:`float y = q.y * .5 + .5; vec2 u = vec2(q.x + p * .7 * y * y, y);
    float w = mix(.12, .75, pow(y, .8));
    float n = n1(vec2(u.x * .3 + seed, y * .55 - s * .05)) * .6 + n2(vec2(u.x * .8 + seed, y * 1.1 - s * .11)) * .4;
    float left = 1. - abs(u.x) / w + (n - .5) * 1.7 - y * .5;
    float mask = smoothstep(.05, .22, left) * smoothstep(0., .06, y) * smoothstep(1., .55, y);
    float n_ = n1(vec2(u.x * .3 + seed + .03, y * .55 - s * .05 + .03)) * .6 + n2(vec2(u.x * .8 + seed + .05, y * 1.1 - s * .11 + .04)) * .4;
    float lit = smoothstep(-.09, .10, n - n_ + u.x * .05);
    al = mask * .8; col = mix(vDeep, vMain, lit) * al + vHot * smoothstep(.16, .0, y) * mask * .4;`,ray:`float y = q.y * .5 + .5, x_ = q.x + p * (y - .5);
    float n = n2(vec2(x_ * .35 + seed + s * .006, .3)) * .6 + n1(vec2(x_ * .9 - s * .008, seed)) * .4;
    float dust = n1(vec2(x_ * .2, y * .5 + s * .015) + seed);
    float x = smoothstep(.42, .75, n) * pow(max(1. - abs(q.x), 0.), .8) * smoothstep(0., .35, y) * smoothstep(1., .8, y) * (.6 + .6 * dust);
    col = mix(vMain, vHot, x) * x * .45;`,flare:`float turn = seed * 6.28, k = p < 1. ? 4. : p;
    float A = a + turn, slot = abs(fract(A / (2. * PI) * k) - .5) * 2., id = hash(vec2(floor(A / (2. * PI) * k), seed));
    float open = 1. - pow(1. - clamp(t * 3., 0., 1.), 2.), reach = (.45 + .55 * id) * open;
    float w = (1. - r / max(reach, .01)) * .34, ray = w - (1. - slot) * r * PI / k * 1.6;
    float x = smoothstep(.0, .05, ray) * step(r, reach), core = exp(-r * r * 60. / max(open, .1)) * 1.2 + exp(-r * 6.) * .35;
    float end = pow(1. - t, 1.5);
    col = ramp((x + core) * (.45 + end * .6)) * (x * .9 + core) * end;`,orb:`float n = n1(vec2(a * .318 + s * .3, r * .5 - s * .9) + seed) * .6 + n2(q * .3 + s * .2) * .4;
    float x, body = smoothstep(.62, .5, r + (n - .5) * .45);
    if (p < .5) { x = body * (1.15 - r * .9 + (n - .5) * .8); }
    else if (p < 1.5) { vec3 c = cells(q * 2.2 + seed * 9.); body = smoothstep(.02, -.02, shapeOf(q, 6., s * 1.5) - .5); x = body * (.4 + .5 * c.z) + body * smoothstep(.1, .0, c.y) * .6; }
    else if (p < 2.5) { float z_ = abs(fract(n * 4. + s * 2.) - .5); x = smoothstep(.3, .1, r) + smoothstep(.10, .02, z_) * smoothstep(.95, .3, r) * .9; }
    else if (p < 3.5) { x = body * (.35 + .5 * smoothstep(.45, .6, n)) + smoothstep(.1, .02, abs(r - .5)) * body * .5; }
    else if (p < 4.5) { x = smoothstep(.16, .02, abs(r - .5 - (n - .5) * .4)) * .8; al = body * .95; }
    else { x = smoothstep(.34, .1, r) + smoothstep(.05, .0, abs(q.x * q.y)) * smoothstep(1., .1, r) * .5; }
    float glow = exp(-r * r * 5.) * .35 - .0024;
    float end = t > 0. ? smoothstep(1., .8, t) : 1.;
    col = (ramp(x) * smoothstep(.02, .3, x) + vMain * max(glow, 0.)) * end; if (p < 4.) al = body * .45; al *= end;`,rays:`float k = p < 1. ? 14. : p, A = a + s * .25, i = floor(A / (2. * PI) * k), f = abs(fract(A / (2. * PI) * k) - .5) * 2., id = hash(vec2(i, seed));
    float B = a - s * .14, f2 = abs(fract(B / (2. * PI) * (k * .6)) - .5) * 2.;
    float x = smoothstep(.45 + .3 * id, .1, f) * .7 + smoothstep(.5, .1, f2) * .45;
    x *= pow(max(1. - r, 0.), 1.5) * smoothstep(.02, .18, r);
    float end = t > 0. ? smoothstep(0., .15, t) * smoothstep(1., .5, t) : 1.;
    col = mix(vMain, vHot, x) * x * end * .8 + vHot * exp(-r * r * 40.) * end * .5;`,glow:`float x = exp(-r * r * 4.5) - .0111; float end = t > 0. ? 1. - t : 1.;
    col = mix(vMain, vHot, x * x) * max(x, 0.) * end * (.93 + .07 * sin(s * 7. + seed * 40.) * sin(s * 11.3));`},p0=4,m0={shield:`vec3 d = normalize(vN); vec2 u = vec2(atan(d.x, d.z) * 2.6, d.y * 3.4);
    vec2 h = vec2(1., 1.732), m = mod(u, h) - h * .5, o = mod(u - h * .5, h) - h * .5, g = dot(m, m) < dot(o, o) ? m : o;
    vec2 id = u - g; float hex = .5 - max(abs(g.x), dot(abs(g), vec2(.5, .866)));
    float x = smoothstep(.05, .01, hex) * .5, on = n1(id * .07 + s * .06 + seed);
    x += smoothstep(.52, .66, on) * .22 * smoothstep(.0, .3, hex);
    float hit = smoothstep(.3, .0, abs(d.y * .5 + .5 - fract(s * .5) * 1.4 + .2)) * .25;
    float grown = smoothstep(clamp(s * 3., 0., 1.) * 2.2 - 1.1, clamp(s * 3., 0., 1.) * 2.2 - 1.2, d.y) , gone = step(p, hash(id + seed) + .001);
    float end = t > 0. ? smoothstep(1., .8, t) : 1.;
    float y_ = (x * (.35 + f) + pow(f, 3.) * .8 + hit * .5 * f) * grown * gone * end;
    col = mix(vMain, vHot, x * .6) * y_ * .75; al = .06 * gone * end;`,bubble:`vec3 d = normalize(vN); float n = n1(d.xy * .3 + s * .05) * .5 + n2(d.zy * .4 - s * .06) * .5;
    float x = pow(f, 2.5) + smoothstep(.55, .7, n) * .25 * (.3 + f); float shine = smoothstep(.93, .97, dot(d, normalize(vec3(-.5, .7, .5))));
    float end = t > 0. ? smoothstep(1., .92, t) : 1.;
    col = (mix(vDeep, vMain, x) * (.35 + x) + vHot * shine * .5) * end * .8; al = (.18 + .5 * x) * end;`,blast:`vec3 d = normalize(vN); vec2 u = vec2(atan(d.x, d.z) * .318, d.y * .5);
    float n = n1(u * vec2(1., .9) + vec2(seed, -s * .35)) * .6 + n2(u * 2.2 + vec2(seed, -s * .6)) * .4;
    float left = n * 1.5 - .15 - t * 1.25 + (1. - f) * .25;
    float shown = smoothstep(.0, .06, left);
    col = ramp(left * 1.15 + .25 * (1. - t)) * shown * (1. - t * .5) * .85; al = shown * .5;`,gloom:`vec3 d = normalize(vN); float n = n1(vec2(atan(d.x, d.z) * .318 + s * .05, d.y * .4 - s * .12)) * .6 + n2(d.xy * .4 + s * .07) * .4;
    float end = t > 0. ? smoothstep(1., .85, t) * smoothstep(0., .08, t) : smoothstep(0., .3, s);
    float x = pow(f, 2.) * .7 * smoothstep(.35, .6, n) + pow(f, 6.);
    col = ramp(x) * x * end; al = (.55 + .4 * smoothstep(.4, .6, n)) * smoothstep(1., .7, f) * end;`,ice:`vec3 d = normalize(vN); vec3 c = cells(vec2(atan(d.x, d.z) * 2., d.y * 2.6) + seed * 9.);
    float end = t > 0. ? smoothstep(1., .93, t) : 1.;
    float shine = smoothstep(.75, .95, fract(c.z * 5. + dot(normalize(cameraPosition - vW), vec3(1.3, 2.1, .7))));
    col = (mix(vMain, vHot, c.z * .5) * (.22 + .4 * f) + vHot * (smoothstep(.06, .0, c.y) * .4 + shine * .25)) * end; al = (.45 + .4 * f) * end;`},g0={pillar:`float y = q.y, open = clamp(s * 4., 0., 1.);
    float n = n1(vec2(q.x * 2. + seed, y * .5 - s * .5)) * .6 + n2(vec2(q.x * 5., y * .9 - s * .9)) * .4;
    float lines = smoothstep(.55, .75, n);
    float end = t > 0. ? smoothstep(1., .55, t) : 1.;
    float x = (.22 + .6 * lines + .6 * pow(1. - y, 4.)) * pow(e, 1.3) * smoothstep(1., .7, y) * step(1. - open, y + .001);
    col = ramp(.25 + x * .8) * x * end;`,tornado:`float y = q.y, n = n1(vec2(q.x * 2. + s * .7 + y * 1.2, y * .8 - s * .25)) * .6 + n2(vec2(q.x * 3. + s * 1.3 + y * 2., y * 1.6 - s * .3)) * .4;
    float band = smoothstep(.42, .56, n), end = t > 0. ? smoothstep(0., .12, t) * smoothstep(1., .8, t) : smoothstep(0., .5, s);
    float mask = smoothstep(0., .06, y) * smoothstep(1., .75, y) * end;
    col = mix(vDeep, vMain, smoothstep(.56, .66, n)) * band * mask * .7 + vHot * smoothstep(.7, .78, n) * mask * .3; al = band * mask * .6;`,aura:`float y = q.y, k = q.x * 3.;
    float n = n1(vec2(k + seed, y * .45 - s * .8)) * .6 + n2(vec2(k * 2. + seed, y * .8 - s * 1.35)) * .5;
    float left = n * 1.25 - y * 1.05 - .12, shown = smoothstep(.0, .06, left);
    float end = t > 0. ? smoothstep(0., .15, t) * smoothstep(1., .7, t) : smoothstep(0., .4, s);
    col = ramp(left * 1.6) * shown * (.25 + .75 * (1. - e)) * end * .8; al = shown * .12 * end;`,signs:`float k = floor(p < 1. ? 14. : p), slot = q.x * k + s * .5, id = hash(vec2(floor(slot), seed));
    float rise = t > 0. ? t : .35 + .04 * sin(s * 2. + id * 30.);
    vec2 c = vec2(fract(slot) - .5, (q.y - rise * .75 - .12 - id * .08) * vTall * k * .16) / .34;
    float d = signOf(c, id), x = smoothstep(.09, -.04, d) + exp(-max(d, 0.) * 5.) * .25 * step(abs(c.y), 1.5) * step(abs(c.x), 1.4);
    float end = t > 0. ? sin(PI * min(t * 1.05, 1.)) : 1.;
    col = mix(vMain, vHot, .5) * x * end * .9 + vMain * .12 * smoothstep(.12, .0, q.y) * end;`,spout:`float y = q.y, up = t > 0. ? sin(PI * pow(t, .6)) : 1., n = n1(vec2(q.x * 3. + seed, y * .5 - s * 1.1)) * .6 + n2(vec2(q.x * 7., y - s * 1.9)) * .4;
    float left = up - y + (n - .5) * .35, shown = smoothstep(.0, .05, left);
    float x = smoothstep(.45, .62, n) * .55 + smoothstep(.2, .02, left) * .6 + pow(1. - e, 2.) * .3;
    col = ramp(x + .1) * shown * (.3 + .4 * x); al = shown * (.5 + .35 * x);`,helix:`float turn = fract(q.x * 2. + q.y * 1.4 - s * .9), w = abs(turn - .5) * 2., y = q.y;
    float head = t > 0. ? t * 1.5 : 1., in_ = smoothstep(head, head - .12, y) * smoothstep(head - .75, head - .35, y + .02);
    float x = smoothstep(.62, 1., w) * in_;
    col = ramp(x) * x * (t > 0. ? smoothstep(1., .85, t) : smoothstep(1., .6, y) * .7);`,wall:`float y = q.y, k = q.x * p;
    float n = n1(vec2(k * .22 + seed, y * .3 - s * .5)) * .55 + n2(vec2(k * .5 + seed, y * .55 - s * .95)) * .5;
    float left = n * 1.35 - y * 1.05 - .1, shown = smoothstep(.0, .05, left);
    float end = t > 0. ? smoothstep(0., .1, t) * smoothstep(1., .8, t) : smoothstep(0., .4, s);
    left *= end; shown *= smoothstep(.0, .1, end);
    col = ramp(left * 1.5) * shown * end; al = shown * .55 * end;`};var Mi=28,kd=1e9,eb=`
attribute vec4 a, b, c, d, e, f, g;
// a: place, birth   b: size x y z, look   c: colour, life (0: until it is stopped)   d: dark colour, seed   e: bright colour, when it stops   f: turn   g: its own number, spin, seconds to fade, strength
uniform float uClock;
${u0}
vec3 turned(vec4 t, vec3 v) { return v + 2. * cross(t.xyz, cross(t.xyz, v) + t.w * v); }
bool begin() {
  float s = uClock - a.w;
  float life = c.w;
  float t = life > 0. ? s / life : 0.;
  float left = clamp((e.w + g.z - uClock) / g.z, 0., 1.);
  if (s < 0. || t >= 1. || left <= 0. || b.w < 0.) return false;
  vA = vec4(t, s, b.w, d.w);
  vB = vec4(g.x, g.w * left, left, max(b.x, b.y));
  vMain = c.rgb; vDeep = d.rgb; vHot = e.rgb; vTall = b.y;
  return true;
}
const vec4 AWAY = vec4(2., 2., 2., 1.);
`,Hd={disc:{looks:d0,geometry:()=>new Ln(2,2).rotateX(-Math.PI/2),vertex:`vB.w = b.x;
      vQ = vec2(position.x, position.z);
      float r_ = g.y * (uClock - a.w), cs = cos(r_), sn = sin(r_);
      vec3 p = vec3(position.x * cs - position.z * sn, 0., position.x * sn + position.z * cs) * vec3(b.x, 1., b.z);
      vW = a.xyz + turned(f, p); vN = turned(f, vec3(0., 1., 0.));
      gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.);
      gl_Position.z -= .0025 * gl_Position.w;`,before:"vec2 q = vQ; float r = length(q), a = atan(q.x, q.y); if (r > 1.) discard;"},card:{looks:f0,geometry:()=>new Ln(2,2),vertex:`vQ = position.xy;
      vec3 see = cameraPosition - a.xyz;
      vec3 right, up;
      if (b.w < ${p0-.5}) { up = turned(f, vec3(0., 1., 0.)); right = normalize(cross(up, see) + vec3(1e-5)); vW = a.xyz + right * position.x * b.x + up * (position.y + 1.) * .5 * b.y; }
      else { right = vec3(viewMatrix[0].x, viewMatrix[1].x, viewMatrix[2].x); up = vec3(viewMatrix[0].y, viewMatrix[1].y, viewMatrix[2].y); vW = a.xyz + (right * position.x + up * position.y) * b.x; }
      vN = normalize(see);
      gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.);
      gl_Position.z -= .0012 * gl_Position.w;`,before:"vec2 q = vQ; float r = length(q), a = atan(q.x, q.y);"},shell:{looks:m0,geometry:()=>new zi(1,12),vertex:`vQ = uv;
      float grow_ = g.y > 0. ? mix(g.y, 1., 1. - pow(1. - clamp(vA.x * 1.6 + (c.w > 0. ? 0. : 1.), 0., 1.), 3.)) : 1.;
      vN = turned(f, position / b.xyz); vN = normalize(vN);
      vW = a.xyz + turned(f, position * b.xyz * grow_);
      gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.);`,before:"vec2 q = vQ; float f = 1. - abs(dot(normalize(vN), normalize(cameraPosition - vW)));"},column:{looks:g0,geometry:()=>new Yn(1,1,1,48,14,!0).translate(0,.5,0),vertex:`vQ = vec2(uv.x, position.y);
      float y = position.y, wide_ = 1.;
      if (b.w > .5 && b.w < 1.5) { wide_ = mix(.22, 1., pow(y, 1.5)); }
      if (b.w > 1.5 && b.w < 2.5) wide_ = 1. + .18 * sin(y * 3.) - .35 * y;
      if (b.w > 3.5 && b.w < 4.5) wide_ = .62 + .2 * y * y + .55 * pow(1. - y, 6.) + .1 * sin(y * 9. - uClock * 14. + uv.x * 19.);
      vec3 p = vec3(position.x * wide_, y, position.z * wide_) * vec3(b.x, b.y, b.z);
      if (b.w > .5 && b.w < 1.5) p.xz += b.x * .3 * vec2(sin(y * 4. - uClock * 2.6), cos(y * 3.3 - uClock * 2.1)) * y;
      vN = turned(f, normalize(vec3(position.x, 0., position.z)));
      vW = a.xyz + turned(f, p);
      gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.);`,before:"vec2 q = vQ; vec3 out_ = cameraPosition - vW; out_.y = 0.; float e = abs(dot(normalize(vN.xz), normalize(out_.xz)));"}},Vd=class{constructor(t,e,n,i){let{looks:r,geometry:o,vertex:a,before:l}=Hd[e];this.names=Object.keys(r),this.clock=i,this.count=n,this.data=new Float32Array(n*Mi),this.until=new Float64Array(n).fill(-1),this.ticket=new Uint32Array(n);let c=o(),h=this.geometry=new wn;h.index=c.index,h.setAttribute("position",c.attributes.position),c.attributes.uv&&h.setAttribute("uv",c.attributes.uv);for(let f=0;f<n;f++)this.data[f*Mi+7]=-1;this.buffer=new Nn(this.data,Mi,1),this.buffer.setUsage(_i),"abcdefg".split("").forEach((f,m)=>h.setAttribute(f,new je(this.buffer,4,m*4))),h.instanceCount=1;let u=Object.values(r).map((f,m)=>`${m?"else ":""}if (look < ${m}.5) { ${f} }`).join(`
`),d=new fe({uniforms:{uClock:i,tNoise2:Kt.tNoise2},vertexShader:`${eb}void main() { if (!begin()) { gl_Position = AWAY; return; } ${a} }`,fragmentShader:`${h0}void main() { ${l}
        float t = vA.x, s = vA.y, look = vA.z, seed = vA.w, p = vB.x, S = vB.w, al = 0.; vec3 col = vec3(0.);
        ${u}
        float far = exp(-length(cameraPosition - vW) * .0009);
        gl_FragColor = vec4(max(col, 0.) * vB.y * far, clamp(al, 0., 1.) * vB.z);
        if (gl_FragColor.a + max(gl_FragColor.r, max(gl_FragColor.g, gl_FragColor.b)) < .002) discard; }`,transparent:!0,depthWrite:!1,side:Xe,blending:ki,blendEquation:rn,blendSrc:Hi,blendDst:Wn});this.mesh=new $t(h,d),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.name=`effects-${e}`,this.mesh.renderOrder={disc:11,card:21,shell:19,column:18}[e],t.scene.add(this.mesh),this.low=n,this.high=-1}add(t,{x:e,y:n,z:i},{size:r=1,tall:o=null,deep:a=null,life:l=0,palette:c,turn:h=null,own:u=0,spin:d=0,fade:f=.4,strength:m=1,late:v=0,seed:g=Math.random()}={}){let p=this.names.indexOf(t);if(p<0)throw new Error(`effects: no surface "${t}"`);let y=this.clock.value,x=this.until.findIndex(w=>w<=y);if(x<0){x=0;for(let w=1;w<this.count;w++)this.until[w]<this.until[x]&&(x=w);if(this.until[x]>=kd)return null}let _=this.data,P=x*Mi,{hot:S,main:T,deep:C}=c;return _.set([e,n,i,y+v,r,o??r,a??r,p,...T,l,...C,g,...S,kd,0,0,0,1,u,d,f,m],P),h&&_.set([h.x,h.y,h.z,h.w],P+20),this.until[x]=l>0?y+v+l:kd,this.touch(x),new Gd(this,x,++this.ticket[x])}touch(t){this.low=Math.min(this.low,t),this.high=Math.max(this.high,t)}flush(){let t=this.clock.value,e=0;for(let n=this.count-1;n>=0;n--)if(this.until[n]>t){e=n+1;break}this.geometry.instanceCount=Math.max(1,e),this.mesh.visible=e>0,!(this.high<0)&&(this.buffer.addUpdateRange(this.low*Mi,(this.high-this.low+1)*Mi),this.buffer.needsUpdate=!0,this.low=this.count,this.high=-1)}clear(){this.until.fill(-1);for(let t=0;t<this.count;t++)this.data[t*Mi+7]=-1,this.ticket[t]++;this.low=0,this.high=this.count-1}},Gd=class{constructor(t,e,n){Object.assign(this,{form:t,i:e,ticket:n})}get mine(){return this.form.ticket[this.i]===this.ticket&&this.form.until[this.i]>this.form.clock.value}write(t,e){this.mine&&(this.form.data.set(e,this.i*Mi+t),this.form.touch(this.i))}move(t,e,n){this.write(0,[t,e,n])}size(t,e=t,n=t){this.write(4,[t,e,n])}turn(t){this.write(20,[t.x,t.y,t.z,t.w])}own(t){this.write(24,[t])}strength(t){this.write(27,[t])}stop(t=null){if(!this.mine)return;let{form:e,i:n}=this,i=n*Mi,r=e.clock.value;t!==null&&(e.data[i+26]=t),e.data[i+19]=r,e.until[n]=Math.min(e.until[n],r+e.data[i+26]),e.touch(n)}},Jc=class{constructor(t,e,n){for(let i of Object.keys(Hd))this[i]=new Vd(t,i,e,n);this.all=Object.keys(Hd).map(i=>this[i])}flush(){for(let t of this.all)t.flush()}clear(){for(let t of this.all)t.clear()}dispose(){for(let{mesh:t,geometry:e}of this.all)t.removeFromParent(),t.material.dispose(),e.dispose()}};var Xd={};zs(Xd,{lasting:()=>ib,once:()=>Ir});var Dt=(s,t)=>s+(t-s)*Math.random(),_e=Math.PI*2,Ne=(s,t)=>s.map(e=>e*t),Us=(s,t,e)=>s.map((n,i)=>n+(t[i]-n)*e),nb=new A(0,1,0);function Wd(s=0,t=0){return new xe().setFromAxisAngle(nb,s).multiply(new xe().setFromEuler(new Ye(Math.PI/2,0,t,"XZY")))}function Qn(s=0,t=0,e=0){return new xe().setFromEuler(new Ye(-e,s,t,"YXZ"))}function Cr(s,t,e){return{x:s.x+(t.x-s.x)*e,y:s.y+(t.y-s.y)*e,z:s.z+(t.z-s.z)*e}}var Kc=(s,t)=>Math.atan2(t.x-s.x,t.z-s.z);function Pr(s,t,e){for(let n=0;n<s;n++){let i=n/s*_e+Math.random()*.4;e(Math.sin(i)*t,Math.cos(i)*t,i,n)}}var $={smoke:[.16,.15,.17],smokeOld:[.3,.29,.32],ash:[.4,.37,.36],steam:[.75,.78,.8],steamOld:[.5,.54,.58],dust:[.52,.44,.34],dustOld:[.4,.35,.29],stone:[.36,.34,.36],stone2:[.22,.21,.24],wood:[.36,.2,.1],wood2:[.52,.32,.17],steel:[.42,.44,.5],ice:[.5,.86,.9],snow:[.86,.9,.95],gold:[.95,.66,.18],sand:[.85,.66,.38],leaf:[.36,.55,.16],leaf2:[.7,.62,.18],autumn:[.78,.36,.1],autumn2:[.62,.16,.08],petal:[.98,.62,.66],petal2:[1,.86,.84]};function qd(s,t,{to:e,speed:n=26,palette:i,size:r,arc:o=0},{kind:a,trail:l,along:c,land:h,wide:u=.42,time:d=.3}){let f=Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z),m=s.card("orb",t,{size:r*.62,palette:i,own:a,fade:.06}),v=s.strips.trail({width:u*r,time:d,palette:i,look:l}),g={...t};s.during(Math.max(.05,f/n),(p,y)=>{Object.assign(g,Cr(t,e,p)),g.y+=Math.sin(p*Math.PI)*o,m?.move(g.x,g.y,g.z),v.to(g.x,g.y,g.z),c?.(g,y)},()=>{m?.stop(),v.end(),h(g)})}var Ir={fireBurst:{group:"Fire",words:"A hit of fire",palette:tt.fire,make(s,t,{size:e,palette:n,dir:i}){s.shell("blast",t,{size:e*.95,spin:.25,life:.42,palette:n}),s.card("flare",t,{size:e*1.5,life:.2,palette:n,own:9}),s.burst("flame",t,16*e,{out:3.6*e,up:1.8,dir:i,life:.62,size:.3*e,end:.75*e,colour:n.main,colour2:n.deep,drag:2.6,fall:-2.5,spin:1.5,unrest:.3}),s.burst("smoke",{...t,y:t.y+.3*e},7*e,{out:1.5*e,up:1.6,life:1.7,size:.4*e,end:1.25*e,colour:$.smoke,colour2:$.smokeOld,glow:0,drag:1.6,fall:-.7,spin:.5,unrest:.3,late:.12}),s.burst("spark",t,26*e,{out:9*e,up:3,dir:i,life:.55,size:.035,colour:n.hot,colour2:n.main,drag:1.6,fall:9,long:.03}),s.burst("ember",t,18*e,{out:3*e,up:2.5,life:1.6,size:.05,end:.02,colour:n.hot,colour2:n.main,drag:1.2,fall:-.8,spin:5,unrest:.7});let r=s.ground(t.x,t.z);t.y-r<1.6*e&&(s.disc("ring",{x:t.x,y:r+.05,z:t.z},{size:e*2,life:.4,palette:n}),s.disc("scorch",{x:t.x,y:r+.03,z:t.z},{size:e*1.3,life:6,palette:n})),s.flash(t,n.main,{reach:9*e,life:.35})}},fireball:{group:"Fire",words:"Flies to `to` and bursts",palette:tt.fire,make(s,t,e){qd(s,t,e,{kind:0,trail:"fire",wide:.46,time:.34,along:n=>{s.burst("flame",n,1.4,{out:.7,life:.4,size:.28*e.size,end:.1,colour:e.palette.main,colour2:e.palette.deep,spin:2,fall:-2}),s.burst("ember",n,1,{out:1.4,life:.9,size:.04,end:.01,colour:e.palette.hot,colour2:e.palette.main,unrest:.6,spin:5})},land:n=>Ir.fireBurst.make(s,n,{...e,size:e.size*1.25})})}},fireRing:{group:"Fire",words:"A wall of flames runs outward",palette:tt.fire,make(s,t,{size:e,palette:n}){let i=s.column("wall",t,{size:.5,tall:2.2*e,life:1.1,own:14,palette:n});s.during(1.1,r=>i?.size(.5+4.2*e*(1-(1-r)**2.2),2.4*e*(1-r*.4))),s.disc("ring",{...t,y:t.y+.05},{size:5*e,life:.9,palette:n}),s.disc("burning",{...t,y:t.y+.03},{size:3.4*e,life:2.6,palette:n}),Pr(Math.round(18*e),1.4*e,(r,o)=>s.burst("ember",{x:t.x+r,y:t.y+.3,z:t.z+o},2,{out:1,up:3,dir:{x:r*3,y:0,z:o*3},life:1.4,size:.05,end:.01,colour:n.hot,colour2:n.main,unrest:.7,spin:5})),s.flash({...t,y:t.y+1},n.main,{reach:13*e,life:.6})}},meteor:{group:"Fire",words:"A burning stone falls from the sky",palette:tt.fire,make(s,t,e){let n={x:t.x-9,y:t.y+24,z:t.z-7};s.disc("warn",{...t,y:t.y+.06},{size:3*e.size,life:.8,own:Math.PI,palette:e.palette}),qd(s,n,{...e,to:t,speed:36,size:e.size*2.4},{kind:0,trail:"fire",wide:.5,time:.45,along:i=>{s.burst("flame",i,2.4,{out:1.4,life:.6,size:.8*e.size,end:.3,colour:e.palette.main,colour2:e.palette.deep,spin:2}),s.burst("smoke",i,1,{out:.8,life:2,size:.7*e.size,end:1.7*e.size,colour:$.smoke,colour2:$.smokeOld,glow:0,spin:.5,unrest:.3})},land:()=>{Ir.fireBurst.make(s,{...t,y:t.y+.6},{...e,size:e.size*2.2}),s.disc("crack",{...t,y:t.y+.04},{size:4*e.size,life:4,palette:e.palette}),s.disc("dust",{...t,y:t.y+.09},{size:7*e.size,life:1.3,palette:{hot:$.dust,main:$.dust,deep:$.dustOld}}),s.solids.scatter("chunk",{...t,y:t.y+.5},24*e.size,{size:.42*e.size,out:7,up:9,floor:t.y,colour:$.stone,colour2:$.stone2,glow:3,life:2.4})}})}},flameJet:{group:"Fire",words:"A breath of fire to `to`",palette:tt.fire,make(s,t,{size:e,palette:n,to:i,time:r=.9}){let o=Math.hypot(i.x-t.x,i.y-t.y,i.z-t.z),a={x:(i.x-t.x)/o,y:(i.y-t.y)/o,z:(i.z-t.z)/o},l=o*2.3;s.during(r,()=>{s.burst("flame",t,5,{out:o*.2,dir:{x:a.x*l,y:a.y*l,z:a.z*l},spread:.08,life:.62,size:.16*e,end:1.15*e,colour:n.hot,colour2:n.main,drag:1.3,fall:-2,spin:1.5}),s.burst("ember",t,1.5,{out:2.4,dir:{x:a.x*l*1.2,y:a.y*l+1,z:a.z*l*1.2},life:1,size:.05,end:.01,colour:n.hot,colour2:n.main,drag:1.3,unrest:.6,spin:5})}),s.flash(Cr(t,i,.5),n.main,{reach:10*e,life:r,strength:.8})}},iceBurst:{group:"Ice",words:"A hit of ice",palette:tt.ice,make(s,t,{size:e,palette:n,dir:i}){s.card("flare",t,{size:e*1.5,life:.28,palette:n,own:6}),s.burst("shard",t,22*e,{out:7*e,up:2,dir:i,life:.7,size:.16*e,colour:n.main,colour2:n.main,glow:.7,drag:2.2,fall:9,spin:9}),s.burst("fog",t,9*e,{out:2.4*e,life:1.2,size:.5*e,end:1.5*e,colour:Ne(n.hot,.24),glow:.4,drag:2.4,spin:.4}),s.burst("flake",t,14*e,{out:2.6*e,up:.8,life:1.5,size:.07,colour:n.hot,drag:1.7,fall:.7,spin:2,unrest:.5}),s.solids.scatter("crystal",t,7*e,{size:.34*e,out:4.5,up:4.5,floor:s.ground(t.x,t.z),colour:$.ice,glow:.7,life:1.6}),s.disc("frost",{x:t.x,y:s.ground(t.x,t.z)+.04,z:t.z},{size:1.8*e,life:2.6,palette:n}),s.flash(t,n.main,{reach:8*e,strength:.7})}},iceSpikes:{group:"Ice",words:"Crystals shoot out of the ground in a ring",palette:tt.ice,make(s,t,{size:e,palette:n,life:i=1.7}){for(let[r,o,a]of[[1,0,2.7],[6,.85,1.9],[10,1.7,1.25]])Pr(r,o*e,(l,c,h,u)=>{let d=s.ground(t.x+l,t.z+c),f=o*.05+u*.006;s.solids.spike("crystal",t.x+l,d,t.z+c,{tall:a*e*Dt(.8,1.2),wide:a*e*.75,lean:[l/(e||1)*.38,c/(e||1)*.38],life:i+Dt(0,.3),late:f,colour:Us($.ice,[.7,.96,.98],Math.random()),glow:.55}),s.burst("shard",{x:t.x+l,y:d+.2,z:t.z+c},2,{out:2.5,up:4,life:.6,size:.12,colour:n.main,glow:.7,fall:9,spin:9,late:f})});s.disc("frost",{...t,y:t.y+.04},{size:3*e,life:i+.8,palette:n}),s.burst("fog",t,14*e,{out:3*e,flat:.15,life:1.6,size:.7*e,end:1.7*e,colour:Ne(n.hot,.22),glow:.4,drag:2,spin:.3}),s.burst("flake",{...t,y:t.y+1},24*e,{out:2.4*e,up:1.5,spread:e,life:2,size:.06,colour:n.hot,drag:1.4,fall:.6,spin:2,unrest:.5}),s.flash({...t,y:t.y+1},n.main,{reach:10*e,strength:.7}),s.wait(i,()=>s.burst("shard",{...t,y:t.y+.8},40*e,{out:3.6*e,up:2.5,spread:1.3*e,life:.8,size:.14,colour:n.main,glow:.7,fall:9,spin:9}))}},iceBolt:{group:"Ice",words:"Flies to `to` and freezes",palette:tt.ice,make(s,t,e){qd(s,t,e,{kind:1,trail:"soft",wide:.3,time:.28,along:n=>{s.burst("flake",n,1,{out:.8,life:.9,size:.06,colour:e.palette.hot,fall:.8,spin:3,unrest:.4}),s.burst("fog",n,.7,{out:.4,life:.7,size:.2,end:.6,colour:Ne(e.palette.hot,.2),glow:.4})},land:n=>Ir.iceBurst.make(s,n,e)})}},frostBreath:{group:"Ice",words:"Cold air to `to`",palette:tt.ice,make(s,t,{size:e,palette:n,to:i,time:r=.9}){let o=Math.hypot(i.x-t.x,i.y-t.y,i.z-t.z),a={x:(i.x-t.x)/o*o*2.2,y:(i.y-t.y)/o*o*2.2,z:(i.z-t.z)/o*o*2.2};s.during(r,()=>{s.burst("fog",t,3,{out:o*.18,dir:a,spread:.08,life:.75,size:.2*e,end:1.4*e,colour:Ne(n.hot,.3),colour2:Ne(n.main,.25),glow:.5,drag:1.3,spin:.6}),s.burst("flake",t,2.5,{out:o*.24,dir:a,spread:.08,life:.9,size:.06,colour:n.hot,drag:1.2,spin:4,unrest:.4}),s.burst("streak",t,1,{out:o*.12,dir:a,spread:.1,life:.45,size:.05,colour:n.hot,drag:1,long:.09})});let l=s.ground(i.x,i.z);s.wait(r*.4,()=>s.disc("frost",{x:i.x,y:l+.04,z:i.z},{size:2.2*e,life:3,palette:n}))}},freeze:{group:"Ice",words:"A coat of ice round a body, then it breaks",palette:tt.ice,make(s,t,{size:e,palette:n,life:i=1.6,tall:r=1.9}){s.shell("ice",{...t,y:t.y+r*.5},{size:.62*e,tall:r*.58,spin:.7,life:i,palette:n}),Pr(5,.5*e,(o,a)=>s.solids.spike("crystal",t.x+o,t.y,t.z+a,{tall:Dt(.6,1.1)*e,wide:.7*e,lean:[o,a],life:i,colour:$.ice,glow:.5})),s.wait(i,()=>{s.solids.scatter("crystal",{...t,y:t.y+1},12*e,{size:.36*e,out:4,up:4,floor:t.y,colour:$.ice,glow:.8,life:1.4,spread:.4}),s.burst("shard",{...t,y:t.y+1},28*e,{out:6,up:1.5,spread:.5,life:.7,size:.15,colour:n.main,glow:.7,drag:2,fall:9,spin:9}),s.burst("fog",{...t,y:t.y+1},8,{out:2,life:1.1,size:.5,end:1.4,colour:Ne(n.hot,.24),glow:.4,drag:2.4})})}},boltStrike:{group:"Lightning",words:"A bolt from the sky",palette:tt.lightning,make(s,t,{size:e,palette:n,from:i=null}){let r=i||{x:t.x+Dt(-5,5),y:t.y+26,z:t.z+Dt(-5,5)};s.strips.bolt(r,{...t},{width:.26*e,life:.34,jag:.1,arms:6,palette:n,again:.09}),s.strips.bolt(r,{...t},{width:.1*e,life:.44,jag:.15,arms:3,palette:n,again:.06}),s.card("flare",{...t,y:t.y+.3},{size:2.6*e,life:.26,palette:n,own:9}),s.disc("ring",{...t,y:t.y+.05},{size:3*e,life:.42,palette:n}),s.disc("crack",{...t,y:t.y+.04},{size:2.2*e,life:1.8,palette:n}),s.burst("spark",{...t,y:t.y+.2},40*e,{out:9*e,up:5,flat:.5,life:.5,size:.035,colour:n.hot,colour2:n.main,drag:1.8,fall:11,long:.03}),s.burst("smoke",t,7*e,{out:2,up:1,flat:.2,life:1.3,size:.4*e,end:1.1*e,colour:$.ash,colour2:$.smokeOld,glow:0,drag:2});for(let o=0;o<4;o++){let a=Math.random()*_e;s.strips.bolt({...t,y:t.y+.1},{x:t.x+Math.sin(a)*2.4*e,y:t.y+.05,z:t.z+Math.cos(a)*2.4*e},{width:.05,life:.4,jag:.2,arms:1,palette:n})}s.flash({...t,y:t.y+2},n.main,{reach:20*e,life:.3,strength:1.4})}},chainArc:{group:"Lightning",words:"Lightning from its place to `to`",palette:tt.lightning,make(s,t,{size:e,palette:n,to:i,life:r=.36}){s.strips.bolt(t,i,{width:.13*e,life:r,jag:.13,arms:4,palette:n,run:.04}),s.strips.bolt(t,i,{width:.05*e,life:r*1.2,jag:.2,arms:2,palette:n}),s.card("flare",i,{size:1.1*e,life:.22,palette:n,own:7}),s.card("glow",t,{size:.7*e,life:.2,palette:n}),s.burst("spark",i,16*e,{out:6,up:1,life:.4,size:.03,colour:n.hot,colour2:n.main,drag:2,fall:9,long:.03}),s.flash(i,n.main,{reach:8*e,life:.22,strength:.8})}},shock:{group:"Lightning",words:"Small arcs run over a body",palette:tt.lightning,make(s,t,{size:e,palette:n,time:i=.8,tall:r=1.8}){let o=0;s.during(i,(a,l)=>{if(o-=l,o>0)return;o=.09;let[c,h]=[Math.random()*_e,Math.random()*_e],[u,d]=[.42*e,.42*e];s.strips.bolt({x:t.x+Math.sin(c)*u,y:t.y+Math.random()*r,z:t.z+Math.cos(c)*u},{x:t.x+Math.sin(h)*d,y:t.y+Math.random()*r,z:t.z+Math.cos(h)*d},{width:.035,life:.16,jag:.25,arms:1,palette:n}),s.burst("spark",{...t,y:t.y+r*.6},2,{out:4,spread:.4,life:.3,size:.025,colour:n.hot,colour2:n.main,fall:9,long:.03})})}},waterBurst:{group:"Water",words:"A splash",palette:tt.water,make(s,t,{size:e,palette:n,dir:i}){let r=s.ground(t.x,t.z);s.column("spout",{...t,y:r},{size:.55*e,tall:1.9*e,life:.55,palette:n}),s.burst("drop",t,40*e,{out:3.6*e,up:4.2,flat:.4,dir:i,life:.9,size:.055,colour:n.main,colour2:n.main,glow:.6,drag:.5,fall:10,long:.02}),s.burst("fog",t,7*e,{out:2,up:1,life:.9,size:.4*e,end:1.2*e,colour:$.steam,glow:0,drag:2.2}),s.disc("puddle",{x:t.x,y:r+.035,z:t.z},{size:1.7*e,life:3.4,palette:n}),s.disc("ripple",{x:t.x,y:r+.06,z:t.z},{size:2.4*e,life:1.1,palette:n})}},waterWave:{group:"Water",words:"A wave runs to `to`",palette:tt.water,make(s,t,{size:e,palette:n,to:i}){let r=Kc(t,i),o=Math.hypot(i.x-t.x,i.z-t.z),a={x:Math.cos(r),z:-Math.sin(r)},l=[-1.5,-1.1,-.7,-.35,0,.35,.7,1.1,1.5].map(c=>({d:c,trail:s.strips.trail({width:(1-Math.abs(c)*.3)*e,time:.3+.12*Math.cos(c),palette:n,look:"water"})}));s.during(o/14,c=>{let h=Cr(t,i,c);for(let{d:u,trail:d}of l){let f=h.x+a.x*u*e,m=h.z+a.z*u*e,v=s.ground(f,m)+(1-u*u*.3)*e*Math.sin(Math.min(1,c*3)*1.57);d.to(f,v,m),s.burst("drop",{x:f,y:v+.2,z:m},1.4,{out:1.4,up:2.6,dir:{x:Math.sin(r)*6,y:0,z:Math.cos(r)*6},life:.7,size:.05,colour:n.main,glow:.6,fall:10,long:.02}),s.burst("fog",{x:f,y:v*.6,z:m},.5,{out:.8,life:.8,size:.5,end:1.3,colour:$.steam,glow:0})}},()=>{for(let{trail:c}of l)c.end();Ir.waterBurst.make(s,{...i,y:i.y+.4},{size:e*1.3,palette:n})})}},geyser:{group:"Water",words:"Water shoots high out of the ground",palette:tt.water,make(s,t,{size:e,palette:n,life:i=1.5}){s.column("spout",t,{size:.7*e,tall:6.5*e,life:i,palette:n}),s.column("spout",t,{size:1.3*e,tall:2.6*e,life:i*.8,palette:n}),s.during(i*.7,()=>{s.burst("drop",{...t,y:t.y+5*e},5,{out:2.4,up:1.6,spread:.6,life:1.3,size:.06,colour:n.main,glow:.6,fall:9,long:.02}),s.burst("fog",{...t,y:t.y+.4},1,{out:2.6,flat:.3,life:1.2,size:.6*e,end:1.7*e,colour:$.steam,glow:0,drag:1.6})}),s.disc("puddle",{...t,y:t.y+.035},{size:2.8*e,life:i+3,palette:n});for(let r=0;r<3;r++)s.disc("ripple",{...t,y:t.y+.06},{size:3.4*e,life:1.1,late:r*.4,palette:n})}},bubbleTrap:{group:"Water",words:"A bubble round a body, then it bursts",palette:tt.water,make(s,t,{size:e,palette:n,life:i=1.8}){let r=t.y+1*e;s.shell("bubble",{...t,y:r},{size:1.25*e,spin:.3,life:i,palette:n}),s.burst("bubble",{...t,y:r},16,{out:.5,up:.9,spread:.7,life:1.5,size:.07,end:.1,colour:n.main,unrest:.3,late:.2}),s.wait(i*.97,()=>s.burst("drop",{...t,y:r},36*e,{out:5,spread:1.1*e,life:.8,size:.06,colour:n.main,glow:.6,fall:10,long:.02}))}},rockBurst:{group:"Earth",words:"Stones and dust",palette:tt.earth,make(s,t,{size:e,palette:n,dir:i}){let r=s.ground(t.x,t.z);s.solids.scatter("chunk",t,18*e,{size:.3*e,out:5,up:6,dir:i?[i.x,i.z]:[0,0],floor:r,colour:$.stone,colour2:$.stone2}),s.burst("dust",t,14*e,{out:3.2*e,up:1.4,flat:.5,life:1.5,size:.4*e,end:1.4*e,colour:$.dust,colour2:$.dustOld,glow:0,drag:2.2,spin:.5}),s.burst("shard",t,16*e,{out:6,up:3,life:.7,size:.08,colour:$.stone,glow:0,fall:10,spin:10}),s.disc("dust",{x:t.x,y:r+.09,z:t.z},{size:3.4*e,life:.9,palette:{hot:$.dust,main:$.dust,deep:$.dustOld}}),s.disc("crack",{x:t.x,y:r+.04,z:t.z},{size:2*e,life:2.4,palette:n})}},stoneTeeth:{group:"Earth",words:"A line of stone teeth to `to`",palette:tt.earth,make(s,t,{size:e,to:n,palette:i,life:r=1.5}){let o=Math.hypot(n.x-t.x,n.z-t.z),a=Kc(t,n),l=Math.max(3,Math.round(o/(.85*e)));for(let c=0;c<=l;c++){let h=Cr(t,n,c/l),u=c*.035,d=.75+.6*(c/l);for(let f of[-1,0,1]){let m=h.x+Math.cos(a)*f*.55*e+Dt(-.15,.15),v=h.z-Math.sin(a)*f*.55*e+Dt(-.15,.15),g=s.ground(m,v);s.solids.spike("tooth",m,g,v,{tall:(f?.9:1.75)*d*e*Dt(.85,1.15),wide:(f?1:1.35)*e,lean:[Math.cos(a)*f*.35+Math.sin(a)*.25,-Math.sin(a)*f*.35+Math.cos(a)*.25],life:r,late:u,colour:Us($.stone,$.stone2,Math.random()),glow:0})}s.wait(u,()=>{s.burst("dust",{...h,y:s.ground(h.x,h.z)+.2},3,{out:1.6,up:1.6,life:1.2,size:.4*e,end:1.1*e,colour:$.dust,colour2:$.dustOld,glow:0,drag:2}),s.solids.scatter("chunk",{...h,y:h.y+.3},2,{size:.18*e,out:2.4,up:4.5,floor:s.ground(h.x,h.z),colour:$.stone,colour2:$.stone2})})}s.disc("crack",{...n,y:s.ground(n.x,n.z)+.04},{size:2*e,life:r+1,late:l*.035,palette:i})}},quake:{group:"Earth",words:"The ground breaks round a heavy blow",palette:tt.earth,make(s,t,{size:e,palette:n}){s.disc("crack",{...t,y:t.y+.04},{size:4.6*e,life:3.4,palette:n}),s.disc("dust",{...t,y:t.y+.1},{size:7*e,life:1.2,palette:{hot:$.dust,main:$.dust,deep:$.dustOld}}),s.disc("ring",{...t,y:t.y+.06},{size:5.4*e,life:.5,palette:n}),Pr(Math.round(9*e),1.6*e,(i,r)=>s.solids.spike("tooth",t.x+i,s.ground(t.x+i,t.z+r)-.1,t.z+r,{tall:Dt(.5,1)*e,wide:1.3*e,lean:[i*.6,r*.6],life:1.6,colour:Us($.stone,$.stone2,Math.random()),glow:0})),s.solids.scatter("chunk",{...t,y:t.y+.3},26*e,{size:.32*e,out:5.5,up:7,floor:t.y,colour:$.stone,colour2:$.stone2,spread:1}),s.burst("dust",{...t,y:t.y+.3},20*e,{out:5*e,up:1,flat:.2,life:1.8,size:.6*e,end:1.8*e,colour:$.dust,colour2:$.dustOld,glow:0,drag:2,spin:.4})}},lightBurst:{group:"Light",words:"A hit of light",palette:tt.light,make(s,t,{size:e,palette:n}){s.card("rays",t,{size:2.3*e,life:.6,palette:n,own:12}),s.card("flare",t,{size:1.6*e,life:.3,palette:n,own:8}),s.burst("star",t,16*e,{out:3.4*e,up:.8,life:1,size:.13,end:.03,colour:n.hot,colour2:n.main,drag:2.4,spin:1.5}),s.burst("glow",t,14*e,{out:2*e,up:1.2,life:1.3,size:.09,colour:n.main,drag:1.6,fall:-.6,unrest:.4}),s.disc("ring",{x:t.x,y:s.ground(t.x,t.z)+.05,z:t.z},{size:2.4*e,life:.5,palette:n}),s.flash(t,n.main,{reach:10*e,strength:.8,life:.4})}},lightPillar:{group:"Light",words:"A pillar of light falls",palette:tt.light,make(s,t,{size:e,palette:n,life:i=1.2}){s.disc("seal",{...t,y:t.y+.05},{size:2.7*e,life:i+.7,palette:n}),s.wait(.18,()=>{s.column("pillar",t,{size:1.25*e,tall:17*e,life:i,palette:n}),s.column("pillar",t,{size:.6*e,tall:17*e,life:i*.8,palette:n}),s.disc("ring",{...t,y:t.y+.07},{size:4.2*e,life:.6,palette:n}),s.burst("glow",{...t,y:t.y+.4},46*e,{out:1.2,up:3.8,spread:1.2*e,life:1.5,size:.08,colour:n.hot,colour2:n.main,drag:.9,fall:-1,unrest:.4}),s.burst("feather",{...t,y:t.y+3},10*e,{out:1.4,spread:1.4*e,life:3,size:.16,colour:Ne(n.hot,.45),glow:.6,drag:1.5,fall:1.1,spin:.9,unrest:.7}),s.flash({...t,y:t.y+2},n.main,{reach:15*e,life:.8})})}},darkBurst:{group:"Dark",words:"A hit of darkness",palette:tt.dark,make(s,t,{size:e,palette:n}){s.shell("gloom",t,{size:1.1*e,spin:.2,life:.5,palette:n}),s.burst("smoke",t,12*e,{out:2.6*e,up:.8,life:1.2,size:.35*e,end:1*e,colour:[.045,.02,.07],colour2:[.12,.05,.17],glow:0,drag:2.2,spin:.9}),s.burst("streak",t,16*e,{out:6*e,life:.45,size:.06,colour:n.main,colour2:n.main,drag:2.4,long:.07}),s.burst("ember",t,18*e,{out:3*e,up:.6,life:1.2,size:.05,end:.01,colour:n.hot,colour2:n.main,drag:1.6,fall:-.7,spin:5,unrest:.8}),s.disc("ring",{x:t.x,y:s.ground(t.x,t.z)+.05,z:t.z},{size:2.6*e,life:.5,palette:n}),s.flash(t,n.main,{reach:8*e,strength:.6})}},darkPull:{group:"Dark",words:"All is drawn into one place, then it bursts",palette:tt.dark,make(s,t,{size:e,palette:n,life:i=1.8}){let r={...t,y:t.y+.05};s.disc("void_",r,{size:3*e,life:i,palette:n});let o=t.y+1.3*e,a=s.card("orb",{...t,y:o},{size:.3*e,own:4,life:i,palette:n});s.during(i*.92,l=>{a?.size((.5+1.1*l)*e);for(let c=0;c<2;c++){let h=Math.random()*_e,u=Dt(2,3.6)*e;s.pool.add("streak",t.x,o+Dt(-1,1.4)*e*.6,t.z,{ring:[Math.sin(h)*u,Math.cos(h)*u],ringEnd:.03,turns:1.8,life:.8,size:.05,colour:n.main,colour2:n.hot,long:.08}),Math.random()<.5&&s.pool.add("smoke",t.x,t.y+.3,t.z,{ring:[Math.sin(h)*u,Math.cos(h)*u],ringEnd:.1,turns:1.6,go:[0,.9,0],life:.9,size:.5*e,end:.2,colour:[.045,.02,.07],glow:0})}},()=>Ir.darkBurst.make(s,{...t,y:o},{size:e*1.7,palette:n}))}},shadowHands:{group:"Dark",words:"Ropes of darkness rise and hold",palette:tt.dark,make(s,t,{size:e,palette:n,life:i=1.8}){s.disc("void_",{...t,y:t.y+.04},{size:1.9*e,life:i,palette:n}),Pr(7,1.1*e,(r,o,a)=>{let l=s.strips.trail({width:.17*e,time:i,palette:{main:Ne(n.main,.45),hot:n.hot},look:"smoke",most:60,strength:1.5}),c=s.strips.trail({width:.07*e,time:.7,palette:n,look:"soft",most:40});s.during(i*.8,h=>{let u=1.1*e*(1-h*.72),d=a+h*4.4;for(let f of[l,c])f.to(t.x+Math.sin(d)*u,t.y+2*e*Math.sin(Math.min(1,h*1.3)*1.57),t.z+Math.cos(d)*u)},()=>{l.end(),c.end()})})}},gust:{group:"Wind",words:"A push of air to `to`",palette:tt.wind,make(s,t,{size:e,palette:n,to:i}){let r=Kc(t,i),o=Math.hypot(i.x-t.x,i.z-t.z),a={x:Math.sin(r)*o*2.4,y:0,z:Math.cos(r)*o*2.4};for(let l=0;l<3;l++)s.wait(l*.07,()=>s.disc("slash",{...Cr(t,i,l*.22),y:t.y},{size:(1.7+l*.7)*e,own:1.7,life:.4,turn:Qn(r,Dt(-.3,.3)),palette:n}));s.burst("streak",t,30*e,{out:2.4,flat:.5,dir:a,spread:.7*e,life:.55,size:.06,colour:n.hot,colour2:n.main,drag:1.2,long:.09}),s.burst("dust",{...t,y:s.ground(t.x,t.z)+.2},12*e,{out:1.6,flat:.2,dir:{x:a.x*.6,y:.4,z:a.z*.6},spread:.6,life:1.1,size:.35,end:1.1,colour:$.dust,colour2:$.dustOld,glow:0,drag:2}),s.burst("leaf",t,9*e,{out:2.4,up:1,dir:a,spread:.6,life:1.6,size:.09,colour:$.leaf,colour2:$.leaf2,glow:0,drag:1.3,fall:1.6,spin:7,unrest:.5})}},poisonBurst:{group:"Poison",words:"A green cloud and a pool",palette:tt.poison,make(s,t,{size:e,palette:n}){s.burst("smoke",t,16*e,{out:2.6*e,up:.8,flat:.5,life:2,size:.5*e,end:1.6*e,colour:[.24,.4,.09],colour2:[.33,.45,.16],glow:.25,drag:2.2,spin:.6}),s.burst("bubble",t,20*e,{out:1.8,up:1.6,spread:.6,life:1.4,size:.06,end:.1,colour:n.main,drag:1.6,fall:-.5,unrest:.4}),s.burst("drop",t,24*e,{out:4,up:3.6,life:.8,size:.06,colour:n.main,glow:.7,fall:10,long:.02}),s.disc("poison",{x:t.x,y:s.ground(t.x,t.z)+.04,z:t.z},{size:2.2*e,life:4,palette:n})}},growth:{group:"Plants",words:"Leaves grow in a circle",palette:tt.nature,make(s,t,{size:e,palette:n,life:i=2.6}){s.disc("growth",{...t,y:t.y+.05},{size:2.6*e,life:i,palette:n}),s.disc("growth",{...t,y:t.y+.07},{size:1.7*e,life:i,palette:n}),s.column("helix",t,{size:.9*e,tall:2.6*e,life:1.3,palette:n}),s.burst("leaf",{...t,y:t.y+.4},24*e,{out:1.6,up:3,spread:e,life:2.2,size:.1,colour:$.leaf,colour2:$.leaf2,glow:.15,drag:1.4,fall:1.1,spin:4,unrest:.6}),s.burst("glow",{...t,y:t.y+.4},20*e,{out:1,up:1.6,spread:e,life:1.6,size:.07,colour:n.hot,drag:1,fall:-.5,unrest:.5})}}},Ns=(s,t,e,n,i)=>({group:s,words:t,palette:e,make(r,o,{size:a,palette:l}){o.part(r.disc(n,{...o.at,y:o.at.y+.04},{size:2.6*a,palette:l,fade:.8}),0,.04),i(r,o,a,l)}}),an=(s,t)=>{let e=Math.random()*_e,n=Math.sqrt(Math.random())*t;return{x:s.x+Math.sin(e)*n,y:s.y,z:s.z+Math.cos(e)*n}},ib={fireGround:Ns("Fire","Burning ground",tt.fire,"burning",(s,t,e,n)=>{t.each(13*e,i=>s.burst("flame",{...an(i,2.1*e),y:i.y+.2},1.5,{out:.2,up:1.6,life:.8,size:.34,end:.16,colour:n.main,colour2:n.deep,fall:-2,spin:1})),t.each(9*e,i=>s.burst("ember",an(i,2.2*e),1.5,{out:.3,up:1.8,life:1.8,size:.045,end:.01,colour:n.hot,colour2:n.main,fall:-.5,spin:5,unrest:.8})),t.each(2*e,i=>s.burst("smoke",{...an(i,1.6*e),y:i.y+.7},1,{out:.2,up:1.2,life:2.4,size:.4,end:1.2,colour:$.smoke,colour2:$.smokeOld,glow:0,spin:.4}))}),iceGround:Ns("Ice","Frozen ground",tt.ice,"frost",(s,t,e,n)=>{t.each(4*e,i=>s.burst("fog",{...an(i,2*e),y:i.y+.2},1,{out:.5,flat:.1,life:2.2,size:.6,end:1.3,colour:Ne(n.hot,.17),glow:.4,spin:.2})),t.each(6*e,i=>s.burst("star",{...an(i,2.2*e),y:i.y+.1},1,{out:.1,up:.2,life:.9,size:.12,colour:n.hot,spin:.5}))}),shockGround:Ns("Lightning","Ground under current",tt.lightning,"halo",(s,t,e,n)=>{t.each(9*e,i=>{let r=an(i,2.2*e),o=an(i,2.2*e);s.strips.bolt({...r,y:i.y+.08},{...o,y:i.y+Dt(.05,.5)},{width:.045,life:.24,jag:.22,arms:1,palette:n})}),t.each(8*e,i=>s.burst("spark",an(i,2.2*e),2,{out:1.6,up:2.4,life:.4,size:.025,colour:n.hot,colour2:n.main,fall:9,long:.03}))}),poisonGround:Ns("Poison","A pool of poison",tt.poison,"poison",(s,t,e,n)=>{t.each(7*e,i=>s.burst("bubble",an(i,2*e),1,{out:.1,up:.7,life:1.4,size:.06,end:.11,colour:n.main,unrest:.3})),t.each(2.6*e,i=>s.burst("smoke",{...an(i,1.8*e),y:i.y+.3},1,{out:.3,up:.6,life:2.6,size:.5,end:1.2,colour:[.2,.34,.08],colour2:[.3,.42,.15],glow:.2,spin:.3}))}),waterGround:Ns("Water","A pool of water",tt.water,"puddle",(s,t,e,n)=>{t.each(2.4*e,i=>s.disc("ripple",{...an(i,1.7*e),y:i.y+.055},{size:Dt(.4,.9),life:1.2,palette:n}))}),darkGround:Ns("Dark","A hole of darkness",tt.dark,"void_",(s,t,e,n)=>{t.each(8*e,i=>s.burst("ember",an(i,2.2*e),1,{out:.2,up:1.2,life:1.5,size:.05,end:.01,colour:n.hot,colour2:n.main,fall:-.6,spin:5,unrest:.8})),t.each(4*e,i=>s.burst("smoke",an(i,2*e),1,{out:.3,up:.9,life:1.6,size:.4,end:.9,colour:[.04,.02,.06],colour2:[.12,.05,.17],glow:0,spin:.7}))}),lightGround:Ns("Light","Ground that heals",tt.light,"seal",(s,t,e,n)=>{t.each(12*e,i=>s.burst("glow",an(i,2.2*e),1,{out:.1,up:1.1,life:1.8,size:.07,colour:n.hot,colour2:n.main,unrest:.35}))}),tornado:{group:"Wind",words:"Wind that turns",palette:tt.wind,make(s,t,{size:e,palette:n}){t.part(s.column("tornado",t.at,{size:1.9*e,tall:7*e,palette:n,fade:.8})),t.part(s.column("tornado",t.at,{size:1.2*e,tall:6*e,palette:n,fade:.8})),t.each(26,i=>{let r=Math.random()*_e,o=Dt(.5,1.6)*e;s.pool.add("streak",i.x,i.y+.2,i.z,{ring:[Math.sin(r)*o,Math.cos(r)*o],turns:-7,ringEnd:1.5,go:[0,Dt(2,5)*e,0],life:1.1,size:.06,colour:n.hot,colour2:n.main,long:.05})}),t.each(12,i=>{let r=Math.random()*_e,o=Dt(.6,1.8)*e;s.pool.add("dust",i.x,i.y+.3,i.z,{ring:[Math.sin(r)*o,Math.cos(r)*o],turns:-4,ringEnd:1.3,go:[0,.9,0],life:1.3,size:.45,end:1.1,colour:$.dust,colour2:$.dustOld,glow:0}),Math.random()<.6&&s.pool.add("leaf",i.x,i.y+.3,i.z,{ring:[Math.sin(r)*o,Math.cos(r)*o],turns:-6,ringEnd:1.6,go:[0,Dt(2,4)*e,0],life:1.6,size:.1,colour:$.leaf,colour2:$.leaf2,glow:0,spin:8})})}},ballLightning:{group:"Lightning",words:"A ball that throws arcs",palette:tt.lightning,make(s,t,{size:e,palette:n}){t.part(s.card("orb",t.at,{size:1.15*e,own:2,palette:n})),t.each(11,i=>{let r=Math.random()*_e,o=Dt(-.8,.8),a=Dt(1,1.9)*e;s.strips.bolt({...i},{x:i.x+Math.sin(r)*a,y:i.y+o*a,z:i.z+Math.cos(r)*a},{width:.05,life:.2,jag:.22,arms:1,palette:n})})}}};var $d={};zs($d,{lasting:()=>sb,once:()=>v0});var Yd={body:(s,t,e,n)=>{s.burst("dust",t,5*e,{out:1.8,dir:n,life:.6,size:.2*e,end:.6*e,colour:$.dust,colour2:$.dustOld,glow:0,drag:2.6}),s.burst("shard",t,5*e,{out:4,up:1,dir:n,life:.5,size:.07,colour:$.steel,glow:0,fall:10,spin:11})},metal:(s,t,e,n)=>s.burst("spark",t,16*e,{out:6,up:2,dir:n,life:.45,size:.028,colour:tt.steel.hot,colour2:tt.steel.main,drag:1.4,fall:11,long:.035}),stone:(s,t,e,n)=>{s.solids.scatter("chunk",t,7*e,{size:.15*e,out:3.4,up:3.4,dir:n?[n.x*.5,n.z*.5]:[0,0],floor:s.ground(t.x,t.z),colour:$.stone,colour2:$.stone2,life:1.3}),s.burst("dust",t,7*e,{out:2,dir:n,life:.9,size:.22*e,end:.8*e,colour:$.ash,colour2:$.dustOld,glow:0,drag:2.4})},wood:(s,t,e,n)=>s.solids.scatter("splinter",t,9*e,{size:.32*e,out:3.6,up:3.6,dir:n?[n.x*.5,n.z*.5]:[0,0],floor:s.ground(t.x,t.z),colour:$.wood,colour2:$.wood2,life:1.4}),ice:(s,t,e,n)=>s.burst("shard",t,14*e,{out:5,up:1.4,dir:n,life:.6,size:.11,colour:tt.ice.main,glow:.7,fall:9,spin:9})},Zd=(s,t)=>s===void 0?null:{x:Math.sin(s)*t,y:0,z:Math.cos(s)*t},v0={hit:{group:"Fights",words:"A quick blow lands. `on`: body, metal, stone, wood, ice. `yaw`: where the blow goes",palette:tt.mage,make(s,t,{size:e,palette:n,yaw:i,on:r="body"}){let o=Zd(i,4);s.card("flare",t,{size:1.15*e,life:.2,palette:n,own:6}),s.burst("spark",t,14*e,{out:5,dir:o,life:.34,size:.04,colour:n.hot,colour2:n.main,drag:2.6,long:.035}),Yd[r](s,t,e,o)}},heavyHit:{group:"Fights",words:"A strong blow lands",palette:tt.mage,make(s,t,{size:e,palette:n,yaw:i=0,on:r="body",roll:o=0}){let a=Zd(i,7);s.card("flare",t,{size:1.7*e,life:.26,palette:n,own:9}),s.shell("blast",t,{size:.6*e,spin:.3,life:.22,palette:n}),s.disc("ring",t,{size:1.5*e,life:.3,turn:Qn(i,o,Math.PI/2),palette:n}),s.burst("spark",t,26*e,{out:7,dir:a,life:.42,size:.036,colour:n.hot,colour2:n.main,drag:2.2,fall:4,long:.035}),s.burst("glow",t,7*e,{out:2,dir:a,life:.6,size:.1,colour:n.main,drag:2}),Yd[r](s,t,1.7*e,a),s.flash(t,n.main,{reach:6*e,strength:.6,life:.18})}},critical:{group:"Fights",words:"The best blow: a cross of light",palette:tt.mage,make(s,t,{size:e,palette:n,yaw:i=0,on:r="body"}){v0.heavyHit.make(s,t,{size:e*1.15,palette:n,yaw:i,on:r}),s.card("flare",t,{size:2.7*e,life:.34,palette:n,own:4,seed:.125});for(let o of[.8,-.8])s.disc("slash",t,{size:2*e,own:2.6,life:.3,turn:Qn(i,o),palette:n});s.burst("star",t,9*e,{out:4,up:1,life:.7,size:.16,end:.04,colour:n.hot,colour2:n.main,drag:2.4,spin:2})}},slash:{group:"Fights",words:"The path of a blade. `yaw`, `roll`, `pitch`, `angle` (radians), `from`: 1 or -1",palette:tt.mage,make(s,t,{size:e,palette:n,yaw:i=0,roll:r=0,pitch:o=0,angle:a=2.4,life:l=.32,from:c=1}){s.disc("slash",t,{size:2.6*e,own:a,life:l,turn:Qn(i,c>0?r:r+Math.PI,o),palette:n})}},block:{group:"Fights",words:"A blow stops at a guard. `yaw`: where the guard looks",palette:tt.steel,make(s,t,{size:e,palette:n,yaw:i=0}){s.disc("ring",t,{size:.9*e,life:.26,turn:Qn(i,0,Math.PI/2),palette:n}),s.card("flare",t,{size:.8*e,life:.18,palette:n,own:5}),s.burst("spark",t,20*e,{out:4.6,up:1.6,dir:Zd(i,2.4),life:.45,size:.028,colour:n.hot,colour2:n.main,drag:1.3,fall:11,long:.035})}},parry:{group:"Fights",words:"The right moment: a clear star and a ring",palette:tt.mage,make(s,t,{size:e,palette:n,yaw:i=0}){s.card("flare",t,{size:2.3*e,life:.36,palette:n,own:4,seed:0}),s.card("flare",t,{size:1.3*e,life:.26,palette:n,own:4,seed:.125}),s.disc("ring",t,{size:2*e,life:.36,turn:Qn(i,0,Math.PI/2),palette:n}),s.disc("ring",t,{size:1.2*e,life:.28,late:.05,turn:Qn(i,0,Math.PI/2),palette:n}),s.burst("spark",t,40*e,{out:8,up:1.5,life:.5,size:.034,colour:n.hot,colour2:tt.steel.main,drag:1.7,fall:8,long:.035}),s.burst("glow",t,10*e,{out:2.4,up:.6,life:.8,size:.09,colour:n.main,drag:2,unrest:.4}),s.flash(t,n.main,{reach:9*e,life:.26})}},guardBreak:{group:"Fights",words:"A guard breaks: plates of light fly apart",palette:tt.enemy,make(s,t,{size:e,palette:n}){let i=s.shell("shield",t,{size:1.15*e,life:.55,palette:n});s.during(.45,r=>i?.own(r*1.05)),s.burst("shard",t,44*e,{out:6,up:1,spread:.9*e,life:.8,size:.17,colour:n.main,colour2:n.deep,glow:.9,drag:1.7,fall:7,spin:8}),s.card("flare",t,{size:2.2*e,life:.3,palette:n,own:11}),s.disc("ring",{x:t.x,y:s.ground(t.x,t.z)+.05,z:t.z},{size:3*e,life:.45,palette:n}),s.flash(t,n.main,{reach:9*e})}},groundSlam:{group:"Fights",words:"A heavy enemy strikes the ground",palette:tt.enemy,make(s,t,{size:e,palette:n}){s.disc("crack",{...t,y:t.y+.04},{size:3.4*e,life:2.6,palette:n}),s.disc("ring",{...t,y:t.y+.06},{size:4*e,life:.45,palette:n}),s.disc("dust",{...t,y:t.y+.1},{size:5.6*e,life:1,palette:{hot:$.dust,main:$.dust,deep:$.dustOld}}),s.solids.scatter("chunk",{...t,y:t.y+.3},18*e,{size:.26*e,out:5,up:6.4,floor:t.y,colour:$.stone,colour2:$.stone2,spread:.6}),s.burst("dust",{...t,y:t.y+.2},14*e,{out:5,up:.8,flat:.2,life:1.3,size:.4*e,end:1.3*e,colour:$.dust,colour2:$.dustOld,glow:0,drag:2.2}),s.burst("spark",{...t,y:t.y+.2},24*e,{out:7,up:5,flat:.4,life:.6,size:.035,colour:n.hot,colour2:n.main,fall:11,drag:1.4,long:.03})}},warnCircle:{group:"Fights",words:"Shows where a blow of an enemy will land. `life`: seconds until then",palette:tt.enemy,make:(s,t,{size:e,palette:n,life:i=1})=>s.disc("warn",{...t,y:t.y+.06},{size:3*e,own:Math.PI,life:i,palette:n})},warnArc:{group:"Fights",words:"The same for a wide blow. `yaw`, `angle`: the whole angle",palette:tt.enemy,make:(s,t,{size:e,palette:n,life:i=1,yaw:r=0,angle:o=1.6})=>s.disc("warn",{...t,y:t.y+.06},{size:4*e,own:o/2,life:i,turn:Qn(r),palette:n})},fallAsh:{group:"Fights",words:"A beaten enemy becomes ash and embers",palette:tt.ember,make(s,t,{size:e,palette:n,tall:i=1.8,time:r=1.1}){s.during(r,o=>{let a=t.y+i*e*(.05+o*.95);s.burst("flake",{...t,y:a},2,{out:.4,up:.9,spread:.35*e,life:1.9,size:.05,colour:$.ash,colour2:$.smoke,glow:0,drag:1,fall:-.4,spin:4,unrest:.8}),s.burst("ember",{...t,y:a},2.6,{out:.5,up:1.1,spread:.35*e,life:1.4,size:.045,end:.01,colour:n.hot,colour2:n.main,drag:1,fall:-.5,spin:5,unrest:.8}),s.burst("smoke",{...t,y:a},.35,{out:.3,up:.8,life:1.6,size:.3,end:.9,colour:$.smoke,colour2:$.ash,glow:0,spin:.4})})}},fallShadow:{group:"Fights",words:"A beaten enemy sinks into shadow",palette:tt.dark,make(s,t,{size:e,palette:n,tall:i=1.8,time:r=1.1}){s.disc("void_",{...t,y:t.y+.04},{size:1.3*e,life:r+.5,palette:n}),s.during(r,()=>{let o=Math.random()*_e;s.pool.add("smoke",t.x,t.y+i*e*Math.random(),t.z,{ring:[Math.sin(o)*.7,Math.cos(o)*.7],ringEnd:.1,turns:3,go:[0,-1,0],life:.8,size:.4,end:.15,colour:[.04,.02,.06],glow:0}),s.burst("ember",{...t,y:t.y+i*e*Math.random()},1.4,{out:.4,up:.6,spread:.3,life:1.1,size:.04,end:.01,colour:n.hot,colour2:n.main,unrest:.8,spin:5})})}},fallLight:{group:"Fights",words:"A guardian is freed: light goes up",palette:tt.light,make(s,t,{size:e,palette:n,tall:i=1.8,time:r=1.8}){s.column("helix",t,{size:.9*e,tall:i*2.2*e,life:r,palette:n}),s.during(r,()=>{s.burst("glow",{...t,y:t.y+i*e*Math.random()},1.6,{out:.4,up:1.8,spread:.45*e,life:1.8,size:.08,colour:n.hot,colour2:n.main,fall:-.7,unrest:.5}),s.burst("star",{...t,y:t.y+i*e*Math.random()},.5,{out:.6,up:1.1,spread:.5*e,life:1.2,size:.13,colour:n.hot,spin:1}),s.burst("feather",{...t,y:t.y+i*e},.12,{out:.7,up:1,life:3,size:.17,colour:Ne(n.hot,.4),glow:.5,fall:.8,spin:.8,unrest:.7})})}},breakWood:{group:"Fights",words:"A crate or a barrel breaks",palette:tt.earth,make(s,t,{size:e}){Yd.wood(s,{...t,y:t.y+.5},1.7*e),s.burst("dust",{...t,y:t.y+.4},9*e,{out:1.8,up:.6,life:.9,size:.3,end:.9,colour:$.dust,colour2:$.dustOld,glow:0,drag:2.4})}},breakPot:{group:"Fights",words:"A pot or a vase breaks",palette:tt.earth,make(s,t,{size:e,paint:n=[.6,.3,.17]}){s.burst("shard",{...t,y:t.y+.4},26*e,{out:3.4,up:2.6,life:.8,size:.13,colour:n,colour2:n,glow:0,fall:10,spin:10}),s.solids.scatter("chunk",{...t,y:t.y+.3},7*e,{size:.16,out:2.6,up:2.6,floor:t.y,colour:n,life:1.5}),s.burst("dust",{...t,y:t.y+.3},6*e,{out:1.3,life:.8,size:.25,end:.7,colour:$.dust,glow:0,drag:2.4})}},step:{group:"Fights",words:"Dust of a foot, a landing or a dodge",palette:tt.earth,make:(s,t,{size:e,paint:n=$.dust,dir:i})=>s.burst("dust",{...t,y:t.y+.08},4*e,{out:1.1*e,up:.3,flat:.15,dir:i,life:.7,size:.16*e,end:.5*e,colour:n,colour2:$.dustOld,glow:0,drag:2.8})}},sb={shield:{group:"Fights",words:"A guard of plates round a body. broken(0..1)",palette:tt.mage,make(s,t,{size:e,palette:n}){let i=t.part(s.shell("shield",{...t.at,y:t.at.y+1*e},{size:1.25*e,palette:n,fade:.3}),0,e);t.broken=r=>i?.own(r)}}};var Kd={};zs(Kd,{lasting:()=>rb,once:()=>Jd});var Jd={portalOpen:{group:"Doors",words:"A door to another place opens. `colour`: a world. `yaw`: where it looks",palette:Go.castle,make(s,t,{size:e,palette:n,yaw:i=0}){let r=t.y+2.1*e,o={...t,y:r},a=Wd(i);s.disc("ring",o,{size:3.6*e,life:.7,turn:a,palette:n}),s.disc("ring",o,{size:2.6*e,life:.6,late:.12,turn:a,palette:n}),s.card("rays",o,{size:3.6*e,life:1.1,palette:n,own:16}),s.burst("streak",o,34*e,{out:6,life:.7,size:.06,colour:n.hot,colour2:n.main,drag:2.2,long:.08}),s.burst("star",o,14*e,{out:3,life:1.1,size:.15,end:.03,colour:n.hot,colour2:n.main,drag:2,spin:1.5}),s.disc("circle",{...t,y:t.y+.05},{size:3*e,life:2,palette:n}),s.flash(o,n.main,{reach:12*e,life:.7})}},leave:{group:"Doors",words:"A body becomes light and goes",palette:tt.mage,make(s,t,{size:e,palette:n}){s.disc("circle",{...t,y:t.y+.05},{size:1.7*e,life:1.3,palette:n}),s.column("signs",t,{size:1.1*e,tall:3*e,life:1.1,palette:n}),s.wait(.45,()=>{s.column("pillar",t,{size:.65*e,tall:12*e,life:.7,palette:n}),s.burst("streak",{...t,y:t.y+.9},34*e,{out:.4,up:9,spread:.5,life:.7,size:.05,colour:n.hot,colour2:n.main,drag:.6,long:.05}),s.disc("ring",{...t,y:t.y+.06},{size:2.6*e,life:.5,palette:n}),s.flash({...t,y:t.y+1},n.main,{reach:9*e,life:.5})})}},arrive:{group:"Doors",words:"A body comes out of light",palette:tt.mage,make(s,t,{size:e,palette:n}){s.column("pillar",t,{size:.8*e,tall:14*e,life:.8,palette:n}),s.disc("ring",{...t,y:t.y+.06},{size:3.4*e,life:.55,palette:n}),s.disc("circle",{...t,y:t.y+.05},{size:1.7*e,life:1.5,palette:n}),s.burst("glow",{...t,y:t.y+.6},34*e,{out:2.2,up:1.8,spread:.5,life:1.5,size:.08,colour:n.hot,colour2:n.main,drag:1.6,fall:.5,unrest:.5}),s.burst("dust",{...t,y:t.y+.15},9*e,{out:3,flat:.15,life:1,size:.3,end:.9,colour:$.dust,colour2:$.dustOld,glow:0,drag:2.4}),s.flash({...t,y:t.y+1},n.main,{reach:11*e,life:.6})}},summon:{group:"Doors",words:"An enemy comes out of the ground",palette:tt.enemy,make(s,t,{size:e,palette:n}){s.disc("circle",{...t,y:t.y+.05},{size:2.1*e,life:1.7,palette:n}),s.column("signs",t,{size:1.6*e,tall:2.6*e,life:1.4,palette:n}),s.wait(.7,()=>{s.disc("crack",{...t,y:t.y+.04},{size:2.2*e,life:1.8,palette:n}),s.burst("smoke",{...t,y:t.y+.2},14*e,{out:2,up:2.2,life:1.4,size:.5*e,end:1.4*e,colour:$.smoke,colour2:$.smokeOld,glow:0,drag:1.8,spin:.5}),s.burst("ember",{...t,y:t.y+.2},34*e,{out:1.6,up:4,spread:.7,life:1.5,size:.05,end:.01,colour:n.hot,colour2:n.main,drag:1.2,spin:5,unrest:.7}),s.flash({...t,y:t.y+1},n.main,{reach:9*e,strength:.8})})}},levelUp:{group:"Growth",words:"The hero becomes stronger",palette:tt.light,make(s,t,{size:e,palette:n}){let i=t.y+1.1*e;s.card("rays",{...t,y:i},{size:4.4*e,life:1.9,palette:n,own:18}),s.disc("seal",{...t,y:t.y+.05},{size:2.4*e,life:2.2,palette:n}),s.column("helix",t,{size:.95*e,tall:3.6*e,life:1.7,palette:n}),s.column("pillar",t,{size:.9*e,tall:9*e,life:1.1,palette:n});for(let r=0;r<3;r++)s.disc("ring",{...t,y:t.y+.06+r*.01},{size:(2.6+r)*e,life:.7,late:r*.16,palette:n});s.burst("star",{...t,y:i},26*e,{out:2.8,up:2,spread:.6,life:1.7,size:.18,end:.04,colour:n.hot,colour2:n.main,drag:1.7,fall:.6,spin:1.5}),s.burst("glow",{...t,y:t.y+.3},50*e,{out:1,up:3,spread:1,life:1.9,size:.075,colour:n.hot,colour2:n.main,drag:.8,fall:-.6,unrest:.5}),s.flash({...t,y:i},n.main,{reach:14*e,life:1})}},learnSkill:{group:"Growth",words:"A new skill: signs fly to the hero",palette:tt.mage,make(s,t,{size:e,palette:n}){let i=t.y+1.2*e;s.disc("circle",{...t,y:t.y+.05},{size:2.3*e,life:2,palette:n});for(let r=0;r<26;r++){let o=Math.random()*_e,a=Dt(1.6,2.8)*e;s.pool.add("rune",t.x,i+Dt(-.9,1.1)*e,t.z,{ring:[Math.sin(o)*a,Math.cos(o)*a],ringEnd:.05,turns:1.7,life:1.25,size:.17*e,end:.07,colour:n.main,colour2:n.hot,late:Math.random()*.35})}s.wait(1.25,()=>{s.card("flare",{...t,y:i},{size:2.2*e,life:.4,palette:n,own:8}),s.disc("ring",{...t,y:t.y+.06},{size:3.2*e,life:.6,palette:n}),s.burst("glow",{...t,y:i},30*e,{out:2.6,up:.8,life:1.2,size:.08,colour:n.hot,colour2:n.main,drag:2,unrest:.4}),s.flash({...t,y:i},n.main,{reach:10*e,life:.6})})}},heal:{group:"Growth",words:"Health comes back",palette:tt.nature,make(s,t,{size:e,palette:n}){s.column("helix",t,{size:.75*e,tall:2.5*e,life:1.3,palette:n}),s.disc("growth",{...t,y:t.y+.05},{size:1.5*e,life:1.6,palette:n}),s.burst("glow",{...t,y:t.y+.3},34*e,{out:.5,up:1.7,spread:.6,life:1.5,size:.075,colour:n.hot,colour2:n.main,drag:.7,unrest:.4}),s.burst("leaf",{...t,y:t.y+.5},9*e,{out:.8,up:1.7,spread:.6,life:1.7,size:.08,colour:$.leaf,colour2:$.leaf2,glow:.25,drag:1,fall:.5,spin:4,unrest:.5})}},found:{group:"Finds",words:"Something is found. `colour`: common, fine, rare, epic, legend. The better, the more",palette:Tr.rare,make(s,t,{size:e,palette:n,colour:i}){let r=Math.max(0,["common","fine","rare","epic","legend"].indexOf(i)),o=t.y+.7*e;if(s.card("flare",{...t,y:o},{size:(.9+r*.45)*e,life:.4+r*.05,palette:n,own:4+r*2,seed:0}),s.disc("ring",{...t,y:t.y+.05},{size:(1.2+r*.6)*e,life:.5,palette:n}),s.burst("star",{...t,y:o},(5+r*6)*e,{out:1.8+r*.5,up:1.6,life:1.2,size:.12+r*.015,end:.03,colour:n.hot,colour2:n.main,drag:1.8,fall:1.4,spin:1.5}),s.burst("glow",{...t,y:o},(6+r*8)*e,{out:1.4,up:1.6,life:1.5,size:.07,colour:n.main,drag:1.4,fall:-.4,unrest:.4}),r>=2&&s.card("rays",{...t,y:o},{size:(1.2+r*.6)*e,life:1.3+r*.3,palette:n,own:8+r*3}),r>=3&&(s.column("pillar",t,{size:.5*e,tall:(5+r*2)*e,life:1.3,palette:n}),s.disc("circle",{...t,y:t.y+.05},{size:(.6+r*.4)*e,life:1.8,palette:n})),r>=4){for(let a=1;a<3;a++)s.disc("ring",{...t,y:t.y+.06},{size:(3+a)*e,life:.8,late:a*.22,palette:n});s.burst("petal",{...t,y:t.y+2.4*e},16*e,{out:1.5,up:1,spread:.8,life:3,size:.1,colour:n.main,colour2:n.hot,glow:.6,drag:1.3,fall:1,spin:2,unrest:.7}),s.flash({...t,y:o},n.main,{reach:12*e,life:.9})}}},coins:{group:"Finds",words:"Gold pieces fly out. `count`",palette:Tr.legend,make(s,t,{size:e,palette:n,count:i=24}){s.burst("coin",{...t,y:t.y+.3},i,{out:2.3,up:5,flat:.3,life:1.1,size:.085*e,colour:$.gold,glow:.25,drag:.4,fall:11,spin:9}),s.burst("star",{...t,y:t.y+.5},i*.35,{out:2,up:2.6,life:.8,size:.12,end:.02,colour:n.hot,colour2:n.main,drag:1,fall:5,spin:1}),s.card("glow",{...t,y:t.y+.4},{size:1.2*e,life:.6,palette:n})}},pickUp:{group:"Finds",words:"Light flies from its place to `to`: gold, life or power that is collected",palette:tt.light,make(s,t,{size:e,palette:n,to:i,count:r=9}){for(let o=0;o<r;o++){let a=s.strips.trail({width:.07*e,time:.25,palette:n,look:"soft"}),l=[Dt(-1.6,1.6),Dt(.6,2.2),Dt(-1.6,1.6)];s.wait(o*.035,()=>s.during(Dt(.45,.65),c=>{let h=c*c*(3-2*c),u=Math.sin(c*Math.PI);a.to(t.x+(i.x-t.x)*h+l[0]*u,t.y+(i.y-t.y)*h+l[1]*u,t.z+(i.z-t.z)*h+l[2]*u)},()=>{a.end(),o%3===0&&s.card("flare",i,{size:.5*e,life:.18,palette:n,own:4})}))}}},chestOpen:{group:"Finds",words:"A chest opens: light, gold, dust",palette:Tr.legend,make(s,t,{size:e,palette:n}){let i=t.y+.6*e;s.card("rays",{...t,y:i+.3},{size:2.6*e,life:1.7,palette:n,own:13}),s.card("beam",{...t,y:i},{size:.8*e,tall:3.4*e,life:1.6,palette:n}),s.wait(.12,()=>Jd.coins.make(s,{...t,y:i},{size:e,palette:n,count:30})),s.burst("glow",{...t,y:i},34*e,{out:.8,up:2.2,spread:.4,life:1.8,size:.065,colour:n.hot,colour2:n.main,drag:.9,unrest:.5}),s.burst("dust",{...t,y:t.y+.2},6*e,{out:1.2,flat:.2,life:1,size:.3,end:.8,colour:$.dust,glow:0,drag:2}),s.flash({...t,y:i+.5},n.main,{reach:8*e,life:.9,strength:.8})}},victory:{group:"Growth",words:"A fight or a run is won",palette:tt.light,make(s,t,{size:e,palette:n}){Jd.levelUp.make(s,t,{size:e*1.15,palette:n});for(let i=0;i<5;i++)s.wait(.35+i*.28,()=>{let r=i/5*_e+.6,o={x:t.x+Math.sin(r)*4*e,y:t.y+Dt(3.6,5.4)*e,z:t.z+Math.cos(r)*4*e};s.burst("petal",o,24,{out:3,up:1,life:3,size:.11,colour:i%2?$.petal:Ne(n.main,.4),colour2:$.petal2,glow:.35,drag:1.6,fall:1.2,spin:2.5,unrest:.7}),s.burst("star",o,14,{out:4,life:1.1,size:.15,end:.03,colour:n.hot,colour2:n.main,drag:2.2,fall:1,spin:1})})}}},rb={portal:{group:"Doors",words:"An open door to another place. `colour`: a world. `yaw`: where it looks. `wide`: 1 is a circle",palette:Go.castle,make(s,t,{size:e,palette:n,yaw:i=0,wide:r=.72}){let o=2.1*e,a=2*e;t.part(s.disc("swirl",{...t.at,y:t.at.y+o},{size:a*r,deep:a,turn:Wd(i),palette:n,fade:.6}),0,o),t.part(s.disc("halo",{...t.at,y:t.at.y+.05},{size:2.4*e,palette:n,fade:.6}),0,.05);let l={x:Math.cos(i),z:-Math.sin(i)},c={x:Math.sin(i),z:Math.cos(i)};t.each(26,h=>{let u=Math.random()*_e,[d,f]=[Math.sin(u)*a*r,Math.cos(u)*a],m=Math.random()<.5?1:-1;s.pool.add(Math.random()<.35?"star":"glow",h.x+l.x*d,h.y+o+f,h.z+l.z*d,{go:[c.x*m*Dt(.3,1.2)-l.x*f*.35,d*.35,c.z*m*Dt(.3,1.2)-l.z*f*.35],life:Dt(.8,1.6),size:.07,end:.02,colour:n.hot,colour2:n.main,unrest:.3})})}},aura:{group:"Auras",words:"Power round a body. `colour`: any name",palette:tt.mage,make(s,t,{size:e,palette:n}){t.part(s.column("aura",t.at,{size:.72*e,tall:2.5*e,palette:n,fade:.5})),t.part(s.disc("halo",{...t.at,y:t.at.y+.05},{size:1.3*e,palette:n,fade:.5}),0,.05),t.each(16,i=>{let r=Math.random()*_e;s.pool.add("ember",i.x,i.y+Dt(0,.8),i.z,{ring:[Math.sin(r)*.6*e,Math.cos(r)*.6*e],turns:1.2,go:[0,Dt(1.2,2.6),0],life:1,size:.05,end:.01,colour:n.hot,colour2:n.main,spin:5,unrest:.3,drag:.4})})}},circle:{group:"Auras",words:"A great circle of signs on the ground",palette:tt.mage,make(s,t,{size:e,palette:n,signs:i=!0}){t.part(s.disc("circle",{...t.at,y:t.at.y+.05},{size:2.6*e,palette:n,fade:.6}),0,.05),i&&t.part(s.column("signs",t.at,{size:2.4*e,tall:2*e,own:18,palette:n,fade:.6})),t.each(14,r=>{let o=Math.random()*_e,a=Math.sqrt(Math.random())*2.5*e;s.burst("glow",{x:r.x+Math.sin(o)*a,y:r.y+.1,z:r.z+Math.cos(o)*a},1.5,{out:.1,up:1,life:1.4,size:.055,colour:n.hot,colour2:n.main,unrest:.3})})}},loot:{group:"Finds",words:"The light over a thing that lies there. `colour`: how rare",palette:Tr.rare,make(s,t,{size:e,palette:n,colour:i}){let r=Math.max(0,["common","fine","rare","epic","legend"].indexOf(i));t.part(s.disc("halo",{...t.at,y:t.at.y+.05},{size:(.7+r*.16)*e,palette:n}),0,.05),r>0&&t.part(s.card("beam",t.at,{size:(.34+r*.09)*e,tall:(1.2+r*1.15)*e,palette:n})),r>3&&t.part(s.card("rays",{...t.at,y:t.at.y+.5*e},{size:1.3*e,palette:n,own:11,strength:.7}),0,.5*e),t.each(1.5+r*2.5,o=>s.burst(r>1&&Math.random()<.4?"star":"glow",{...o,y:o.y+.15},1.5,{out:.15,up:.9,spread:.35*e,life:1.4,size:.06,colour:n.hot,colour2:n.main,unrest:.3}))}},waystone:{group:"Doors",words:"A place to rest or to save, that is awake",palette:Go.castle,make(s,t,{size:e,palette:n}){t.part(s.disc("seal",{...t.at,y:t.at.y+.05},{size:1.9*e,palette:n}),0,.05),t.part(s.card("beam",t.at,{size:.55*e,tall:6*e,palette:n,strength:.8})),t.each(9,i=>s.burst("glow",{...i,y:i.y+.2},1.5,{out:.2,up:1.1,spread:1.2*e,life:2.2,size:.07,colour:n.hot,colour2:n.main,unrest:.4}))}}};var Qd={};zs(Qd,{lasting:()=>ab,once:()=>ob});var Xo=(s,{wide:t,tall:e,y:n=0,flames:i=1,sparks:r,smoke:o,glow:a,wild:l=.5})=>({group:"Places",words:s,palette:tt.fire,make(c,h,{size:u,palette:d}){for(let m=0;m<i;m++){let v=m/i*_e,g=i>1?t*.34*u:0;h.part(c.card("flame",{...h.at,y:h.at.y+n},{size:t*u*(m?.7:1),tall:e*u*(m?Dt(.55,.8):1),own:l,palette:d,fade:.5}),m?Math.sin(v)*g:0,n,m?Math.cos(v)*g:0)}h.move(h.at.x,h.at.y,h.at.z),a&&h.part(c.card("glow",h.at,{size:a*u,palette:d,strength:.13}),0,n+e*.35*u),h.move(h.at.x,h.at.y,h.at.z);let f=n+e*.45*u;r&&h.each(r,m=>c.burst("ember",{...m,y:m.y+f},1.4,{out:.35,up:1.4+e*.6,spread:t*.4*u,life:1.7,size:.035,end:.01,colour:d.hot,colour2:d.main,drag:.7,fall:-.4,spin:5,unrest:.7})),o&&h.each(o,m=>c.burst("smoke",{...m,y:m.y+n+e*.95*u},1.4,{out:.15,up:1.1,spread:.1,life:2.8,size:.25*t*u,end:1.5*t*u,colour:$.smoke,colour2:$.smokeOld,glow:0,drag:.4,spin:.4,unrest:.3}))}}),Yo=(s,t,{rate:e,radius:n,tall:i,add:r})=>({group:s,words:t,palette:tt.nature,make(o,a,{size:l,palette:c}){a.each(e*l,h=>{let u=Math.random()*_e,d=Math.sqrt(Math.random())*n*l;r(o,{x:h.x+Math.sin(u)*d,y:h.y+Dt(i[0],i[1]),z:h.z+Math.cos(u)*d},c)})}}),ob={rainRing:{group:"Water",words:"Rings where something falls into water",palette:tt.water,make(s,t,{size:e,palette:n}){s.disc("ripple",{...t,y:t.y+.03},{size:e,life:1.2,palette:n}),s.burst("drop",t,5*e,{out:.7,up:2,flat:.3,life:.5,size:.03,colour:n.main,glow:.6,fall:10,long:.02})}},forgeBlow:{group:"Places",words:"A hammer strikes hot metal",palette:tt.fire,make(s,t,{size:e,palette:n}){s.card("flare",t,{size:.7*e,life:.16,palette:n,own:7}),s.burst("spark",t,30*e,{out:4,up:2.4,flat:.5,life:.7,size:.025,colour:n.hot,colour2:n.main,drag:.8,fall:11,long:.035})}},leaves:{group:"Places",words:"Leaves fly up. `season`: green or autumn",palette:tt.nature,make(s,t,{size:e,season:n="green"}){let[i,r]=n==="autumn"?[$.autumn,$.autumn2]:[$.leaf,$.leaf2];s.burst("leaf",t,22*e,{out:2.4,up:2.6,flat:.5,spread:.5*e,life:2.2,size:.1,colour:i,colour2:r,glow:0,drag:1.6,fall:1.6,spin:5,unrest:.6})}}},ab={torch:Xo("A torch on a wall or in a hand",{wide:.26,tall:.85,sparks:2.5,glow:1.1,wild:.5}),candle:Xo("A candle",{wide:.05,tall:.17,glow:.35,wild:.1}),brazier:Xo("A fire in a bowl",{wide:.62,tall:1.55,flames:4,sparks:7,smoke:1,glow:2.4,wild:.55}),campfire:Xo("A fire on the ground",{wide:.55,tall:1.25,flames:4,y:.08,sparks:6,smoke:1.6,glow:2.2,wild:.5}),bonfire:Xo("A very large fire",{wide:1.8,tall:4.6,flames:7,sparks:22,smoke:2.6,glow:6,wild:.6}),smokeColumn:{group:"Places",words:"Smoke that stands high over a burning place. `lean`: the wind",palette:{hot:[.5,.12,.02],main:[.36,.33,.36],deep:[.1,.09,.12]},make(s,t,{size:e,palette:n,lean:i=.5}){t.far=9,t.part(s.card("plume",t.at,{size:7*e,tall:26*e,own:i,palette:n,fade:3}))}},chimney:{group:"Places",words:"Smoke of a warm house",palette:tt.earth,make(s,t,{size:e}){t.each(2.4,n=>s.burst("smoke",n,1.4,{out:.1,up:1.1,spread:.08,life:4,size:.22*e,end:1.4*e,colour:$.steam,colour2:$.steamOld,glow:0,drag:.25,spin:.3,unrest:.35}))}},steam:{group:"Places",words:"Steam from a crack or a pot",palette:tt.water,make(s,t,{size:e}){t.each(9,n=>s.burst("fog",n,1.4,{out:.25,up:2.2,spread:.12*e,life:1.5,size:.2*e,end:.95*e,colour:$.steam,colour2:$.steamOld,glow:0,drag:.8,spin:.5,unrest:.2}))}},fountain:{group:"Water",words:"The water of a fountain",palette:tt.water,make(s,t,{size:e,palette:n}){t.part(s.column("spout",t.at,{size:.42*e,tall:1.5*e,palette:n})),t.part(s.disc("puddle",{...t.at,y:t.at.y+.03},{size:1.8*e,palette:n})),t.each(110,i=>{let r=Math.random()*_e,o=Dt(1.1,1.5)*e;s.pool.add("drop",i.x,i.y,i.z,{go:[Math.sin(r)*o,Dt(4.6,5.4)*Math.sqrt(e),Math.cos(r)*o],life:1.05,size:.075,colour:n.hot,colour2:n.main,glow:.8,drag:.05,fall:9.8,long:.035})}),t.each(5,i=>{let r=Math.random()*_e,o=Dt(.8,1.5)*e;s.disc("ripple",{x:i.x+Math.sin(r)*o,y:i.y+.02,z:i.z+Math.cos(r)*o},{size:.35,life:.9,palette:n})})}},spray:{group:"Water",words:"The foot of a waterfall. `wide`: metres",palette:tt.water,make(s,t,{size:e,palette:n,wide:i=3}){t.each(16*e,r=>s.burst("fog",{x:r.x+Dt(-.5,.5)*i,y:r.y,z:r.z+Dt(-.5,.5)},1.4,{out:1,up:1.4,flat:.3,life:1.9,size:.5*e,end:1.8*e,colour:$.steam,glow:0,drag:1,spin:.4})),t.each(40*e,r=>s.burst("drop",{x:r.x+Dt(-.5,.5)*i,y:r.y,z:r.z},1.4,{out:1.4,up:3,life:.9,size:.035,colour:n.main,glow:.65,fall:9.8,long:.03}))}},lavaBubbles:{group:"Places",words:"Lava that throws drops",palette:tt.fire,make(s,t,{size:e,palette:n}){t.each(1.6,i=>{let r={x:i.x+Dt(-2,2)*e,y:i.y,z:i.z+Dt(-2,2)*e};s.disc("ring",{...r,y:r.y+.05},{size:.7*e,life:.6,palette:n}),s.burst("drop",r,9,{out:1,up:4,flat:.2,life:1,size:.09*e,colour:n.hot,colour2:n.main,fall:9.8,drag:.3,long:.02}),s.burst("smoke",r,1.5,{out:.2,up:1.4,life:1.8,size:.3,end:1,colour:$.smoke,colour2:$.smokeOld,glow:0})}),t.each(8,i=>s.burst("ember",{x:i.x+Dt(-2.4,2.4)*e,y:i.y,z:i.z+Dt(-2.4,2.4)*e},1.4,{out:.2,up:1.6,life:2,size:.045,end:.01,colour:n.hot,colour2:n.main,unrest:.8,spin:5,fall:-.4}))}},ray:{group:"Places",words:"A wide line of light from a window or a hole in a roof. `lean`, `tall`",palette:tt.light,make:(s,t,{size:e,palette:n,lean:i=.5,tall:r=7})=>{t.part(s.card("ray",t.at,{size:1.7*e,tall:r*e,own:i,palette:{...n,main:Ne(n.main,.4),hot:Ne(n.hot,.4)}})),t.each(5,o=>s.burst("glow",{...o,y:o.y+Dt(.3,r*.7)*e},1.4,{out:.1,spread:1.1*e,life:4,size:.022,colour:Ne(n.hot,.4),unrest:.35,drag:1}))}},fireflies:Yo("Places","Small lights that wander in the evening",{rate:5,radius:5,tall:[.3,2.2],add:(s,t,e)=>s.pool.add("glow",t.x,t.y,t.z,{go:[Dt(-.3,.3),Dt(-.1,.3),Dt(-.3,.3)],life:Dt(3,6),size:.075,colour:e.hot,colour2:e.main,unrest:.9,drag:.1})}),motes:Yo("Places","Dust in the light",{rate:9,radius:5,tall:[.2,4],add:(s,t)=>s.pool.add("glow",t.x,t.y,t.z,{go:[Dt(-.1,.1),Dt(-.05,.1),0],life:Dt(4,7),size:.02,colour:[1.3,1.1,.8],unrest:.4,drag:.1})}),petals:Yo("Places","Petals that fall from a tree",{rate:5,radius:4,tall:[3,5],add:(s,t)=>s.pool.add("petal",t.x,t.y,t.z,{go:[.3,-.5,.2],life:6,size:.08,colour:Us($.petal,$.petal2,Math.random()),glow:.1,unrest:.8,spin:2,drag:.05})}),leafFall:Yo("Places","Leaves that fall from a tree",{rate:4,radius:4,tall:[3,5.5],add:(s,t)=>s.pool.add("leaf",t.x,t.y,t.z,{go:[.3,-.6,.2],life:6,size:.1,colour:Us($.autumn,$.leaf2,Math.random()),glow:0,unrest:.9,spin:3,drag:.05})}),groundFog:Yo("Places","Low fog",{rate:2.4,radius:7,tall:[.1,.5],add:(s,t)=>s.pool.add("fog",t.x,t.y,t.z,{go:[.25,0,.12],life:8,size:1.4,end:3.2,colour:[.62,.65,.72],glow:0,spin:.08,unrest:.2,drag:.01})})};var jd={};zs(jd,{once:()=>lb});var lb={homeStar:{group:"Story",words:"The Warden goes home as a blue star",palette:tt.mage,make(s,t,{size:e,palette:n,high:i}){s.star.rise(t,{high:i,size:e,palette:n});let r={x:t.x,y:s.ground(t.x,t.z)+.05,z:t.z};s.burst("glow",{...t,y:t.y-.5},40*e,{out:.5,up:1.7,spread:.7*e,life:.9,size:.09,end:.02,colour:n.hot,colour2:n.main,drag:1.2,fall:-2,unrest:.8}),s.disc("ring",r,{size:1.6*e,life:.7,palette:n}),s.wait(He.wait,()=>{s.flash(t,n.main,{reach:14*e,strength:.9,life:.7}),s.disc("ring",r,{size:5*e,life:.7,palette:n}),s.burst("streak",t,14*e,{out:1,up:13,spread:.4*e,life:.7,size:.09,end:.02,colour:n.hot,colour2:n.main,drag:.6}),s.burst("glow",t,34*e,{out:1.6,up:5,spread:.6*e,life:2.4,size:.07,end:.02,colour:n.main,drag:1.4,fall:.35,unrest:.7})})}},homeStarFar:{group:"Story",words:"The same star, seen from the city",palette:tt.mage,make(s,t,{size:e,palette:n,high:i}){s.star.rise(t,{high:i,size:e,palette:n})}}};var x0=[Xd,$d,Kd,Qd,jd],Fs=Object.assign({},...x0.map(s=>s.once||{})),Wi=Object.assign({},...x0.map(s=>s.lasting||{}));var Qc=class{constructor(t,{level:e=2,ground:n=()=>0,flash:i=null}={}){this.engine=t,this.level=e,this.ground=n,this.pool=new Xc(t,gn.particles[e],gn.share[e]),this.clock=this.pool.clock,this.surfaces=new Jc(t,gn.surfaces[e],this.clock),this.strips=new $c(t,gn.strips[e],this.clock),this.solids=new Yc(t,gn.solids[e],this.clock,gn.share[e],gn.shadows[e]),this.star=new qc(t,this.clock),this.waiting=[],this.running=[],this.lastFlash=-9,this.light=i||((r,o,a,l)=>Gc.burst(r,o,a,l)),this.colour=new A}get now(){return this.clock.value}play(t,e,n={}){let i=Fs[t];if(!i)throw new Error(`effects: there is no "${t}"`);return i.make(this,{x:e.x,y:e.y??0,z:e.z},{size:1,...n,palette:Wo(n.colour,i.palette)})}start(t,e,n={}){let i=Wi[t];if(!i)throw new Error(`effects: there is no lasting "${t}"`);let r=new tf(this,e,n.strength??1);return i.make(this,r,{size:1,...n,palette:Wo(n.colour,i.palette)}),this.running.push(r),r}disc(t,e,n){return this.surfaces.disc.add(t,e,n)}card(t,e,n){return this.surfaces.card.add(t,e,n)}shell(t,e,n){return this.surfaces.shell.add(t,e,n)}column(t,e,n){return this.surfaces.column.add(t,e,n)}burst(t,{x:e,y:n,z:i},r,{out:o=3,up:a=0,flat:l=1,spread:c=.2,dir:h=null,vary:u=.5,life:d=.6,size:f=.2,end:m=f,late:v=0,...g}={}){let p=this.pool.many(r);for(let y=0;y<p;y++){let x=Math.random()*6.2832,_=Math.random()*2-1,P=Math.sqrt(1-_*_),[S,T,C]=[Math.cos(x)*P,_*l,Math.sin(x)*P],w=o*(1-u+u*2*Math.random()),M=.6+.8*Math.random(),D=[S*w+(h?h.x:0),T*w+a*(.6+.8*Math.random())+(h&&h.y||0),C*w+(h?h.z:0)];this.pool.add(t,e+S*c,n+Math.abs(T)*c,i+C*c,{...g,go:D,life:d*(.6+.7*Math.random()),size:f*M,end:m*M,late:v+Math.random()*.03})}}flash({x:t,y:e,z:n},i,{strength:r=1,reach:o=12,life:a=.3}={}){let l=this.now-this.lastFlash,c=Math.min(1,gn.flash.least+(1-gn.flash.least)*(l/gn.flash.gap));r>.5&&(this.lastFlash=this.now);let h=Math.max(...i)||1;this.colour.set(...i).multiplyScalar(Math.min(gn.flash.most,2.4*r*c)/h),this.light({x:t,y:e,z:n},this.colour,o,a)}wait(t,e){this.waiting.push({at:this.now+t,fn:e})}during(t,e,n=null){let i=this.now;this.running.push({step:r=>{let o=Math.min(1,(this.now-i)/t);return e(o,r),o<1?!0:(n?.(),!1)},stop(){}})}update(t){this.clock.value+=t;let e=this.waiting.filter(r=>r.at<=this.now);if(e.length){this.waiting=this.waiting.filter(r=>r.at>this.now);for(let r of e)r.fn()}let n=this.running;this.running=[];let i=n.filter(r=>r.step(t));this.running=[...i,...this.running],this.pool.flush(),this.surfaces.flush(),this.strips.flush(),this.solids.flush(),this.star.flush()}clear(){this.waiting=[],this.running=[];for(let t of[this.pool,this.surfaces,this.strips,this.solids,this.star])t.clear()}dispose(){for(let t of[this.pool,this.surfaces,this.strips,this.solids,this.star])t.dispose()}},tf=class{constructor(t,{x:e,y:n=0,z:i},r){this.fx=t,this.at={x:e,y:n,z:i},this.k=r,this.parts=[],this.births=[],this.steps=[],this.ends=[],this.alive=!0}part(t,e=0,n=0,i=0){return t&&this.parts.push({surface:t,dx:e,dy:n,dz:i}),t}each(t,e){this.births.push({rate:t*this.fx.pool.share,fn:e,due:Math.random()})}every(t){this.steps.push(t)}atEnd(t){this.ends.push(t)}move(t,e,n){Object.assign(this.at,{x:t,y:e,z:n});for(let{surface:i,dx:r,dy:o,dz:a}of this.parts)i.move(t+r,e+o,n+a)}strength(t){this.k=t;for(let{surface:e}of this.parts)e.strength(t)}step(t){if(!this.alive)return!1;let{at:e,fx:n}=this,i=n.engine.camera.position,r=Math.hypot(i.x-e.x,i.y-e.y,i.z-e.z)<gn.sleep*(this.far||1);for(let o of this.steps)o(t,e);if(r)for(let o of this.births){o.due+=o.rate*this.k*t;for(let a=0;a<12&&o.due>=1;a++)o.due-=1,o.fn(e);o.due=Math.min(o.due,1)}return!0}stop(t=null){if(this.alive){this.alive=!1;for(let{surface:e}of this.parts)e.stop(t);for(let e of this.ends)e()}}},Vw={once:Object.keys(Fs),lasting:Object.keys(Wi)};var Dr=new URLSearchParams(location.search),ef=Dr.has("level")?Number(Dr.get("level")):yi?0:2,ye=new Wc(document.querySelector("#c"));Dr.has("noadapt")&&(ye.adaptive=!1);t0();ye.setQ(ef===2?2:ef===1?1:yi?-1:0);var b0=new Le(new Uint16Array([Oc.toHalfFloat(-900)]),1,1,Ls,Fn);b0.needsUpdate=!0;Kt.tHorizon.value=b0;Kt.uStorm.value=-2.4;var sf=(s,t=.85)=>Vc(new mi({color:s,roughness:t}),{key:"effects-stage",fMap:"float n_ = texture2D(tNoise2, wPos.xz * .06 + wPos.y * .05).r; diffuseColor.rgb *= .8 + .4 * n_; { vec2 s_ = abs(fract(vec2(wPos.x + step(1., mod(wPos.z / 1.5, 2.)) * .8, wPos.z) / vec2(1.6, 1.5)) - .5); if (wPos.y < .02) diffuseColor.rgb *= 1. - .45 * smoothstep(.475, .492, max(s_.x, s_.y)); }"}),w0=new $t(new yr(60,64).rotateX(-Math.PI/2),sf(10722475));w0.receiveShadow=!0;ye.scene.add(w0);for(let s=0;s<9;s++){let t=-1.9+s*.475,e=new $t(new Yn(.75,.95,5+s%3*1.6,6),sf(9077910));e.position.set(Math.sin(t)*15,e.geometry.parameters.height/2,-Math.cos(t)*15),e.castShadow=e.receiveShadow=!0,ye.scene.add(e)}var nh=new Vn,S0=sf(5659512),cb=n0(S0,{colour:"fire"}),jc=!1;for(let[s,t,e]of[[.26,.85,.9],[.15,.12,1.63]]){let n=new $t(new _r(s,t,6,14),S0);n.position.y=e,n.castShadow=!0,nh.add(n)}ye.scene.add(nh);var E0=new $t(new Ts(500,24,12),new fe({side:Be,depthWrite:!1,vertexShader:"varying vec3 v;void main(){v=position;gl_Position=(projectionMatrix*modelViewMatrix*vec4(position,1.)).xyww;}",fragmentShader:"varying vec3 v;void main(){float y=normalize(v).y;gl_FragColor=vec4(mix(vec3(.30,.27,.42),vec3(.06,.07,.16),smoothstep(-.05,.6,y)),1.);}"}));E0.renderOrder=-9;ye.scene.add(E0);Kt.uSunDir.value.set(-.5,.75,.45).normalize();Kt.uSunCol.value.setRGB(.9,.82,.78);Kt.uSunI.value=.42;Kt.uAmb.value.setRGB(.1,.1,.17);ye.hemi.color.setRGB(.55,.56,.85);ye.hemi.groundColor.setRGB(.3,.26,.3);ye.hemi.intensity=1.25;ye.mFog.uniforms.uFogD.value=0;ye.mFog.uniforms.uHaze.value=0;ye.grade.vig=.35;ye.grade.ca=.2;ye.shadowFocus.set(0,0,0);ye.shadowSize=22;var bi=new Qc(ye,{level:ef}),_0={x:0,y:1.1,z:-7},y0={x:0,y:1.2,z:2.5},hb=new Set(["fireball","iceBolt","flameJet","frostBreath","chainArc","pickUp","waterWave","stoneTeeth","gust"]),ub={hit:1.2,heavyHit:1.2,critical:1.2,slash:1.1,block:1.2,parry:1.3,guardBreak:1.1,fireBurst:1,iceBurst:1,waterBurst:.6,rockBurst:.5,homeStar:1.2,lightBurst:1.2,darkBurst:1.2,poisonBurst:.6,ballLightning:1.5,chimney:1.5,forgeBlow:1,leaves:.5,torch:1.4,candle:1.2,gust:1.1},db={slash:{roll:.3,yaw:Math.PI},warnArc:{yaw:0},found:{colour:"legend"},loot:{colour:"epic"},spray:{wide:3}},fb=s=>{if(s==="homeStarFar")return{at:{x:-1e3,y:0,z:-1900},options:{}};if(!hb.has(s))return{at:{x:0,y:ub[s]??0,z:0},options:{}};if(s==="pickUp")return{at:{x:2,y:.4,z:-4},options:{to:{x:0,y:1.2,z:0}}};let t=s==="waterWave"||s==="stoneTeeth";return{at:t?{...y0,y:0}:y0,options:{to:t?{..._0,y:0}:_0}}},Os=null,th=null,T0=0;function Zo(s,t=null){th?.stop(),th=null,Os={name:s,colour:t};let e=Fs[s]||Wi[s];document.querySelector("#words").textContent=`${e.group}: ${s}. ${e.words}`;for(let o of document.querySelectorAll("[data-effect]"))o.setAttribute("aria-pressed",String(o.dataset.effect===s));let{at:n,options:i}=fb(s),r={...db[s],...i,...t&&{colour:t}};nh.visible=!["torch","candle","brazier","campfire","bonfire","fountain","spray","portal","loot","waystone","chimney","steam","lavaBubbles","smokeColumn","found","coins","chestOpen","breakWood","breakPot","ballLightning","tornado"].includes(s),Wi[s]?th=bi.start(s,n,r):bi.play(s,n,r),T0=bi.now+(s.startsWith("homeStar")?9.5:3.2),jc=(s.startsWith("fall")||s==="homeStar")&&bi.now}var A0=document.querySelector("#panel"),R0={};for(let[s,t]of[...Object.entries(Fs),...Object.entries(Wi)])(R0[t.group]||=[]).push(s);A0.innerHTML=`<h1>Effects</h1><p>Choose one. It repeats. Drag to turn the view, turn the wheel to come closer.</p>
<select id="colour" aria-label="Colour"><option value="">Its usual colour</option>${["mage","enemy","fire","ice","lightning","water","earth","light","dark","poison","nature","common","fine","rare","epic","legend","frost","forest","desert","caves","fantasy","castle"].map(s=>`<option>${s}</option>`).join("")}</select>
${Object.entries(R0).map(([s,t])=>`<h2>${s}</h2><div class="row">${t.map(e=>`<button type="button" data-effect="${e}" aria-pressed="false">${e}</button>`).join("")}</div>`).join("")}`;var nf=document.querySelector("#colour");A0.addEventListener("click",s=>{let{effect:t}=s.target.dataset;t&&Zo(t,nf.value||null)});nf.addEventListener("change",()=>Os&&Zo(Os.name,nf.value||null));document.querySelector("#fold").addEventListener("click",s=>{s.target.textContent=document.body.classList.toggle("folded")?"Show list":"Hide list"});var Fe={yaw:.35,pitch:.2,far:7,y:1.3},eh=document.querySelector("#c");eh.addEventListener("pointerdown",s=>eh.setPointerCapture(s.pointerId));eh.addEventListener("pointermove",s=>{s.buttons&&(Fe.yaw-=s.movementX*.006,Fe.pitch=Math.min(1.4,Math.max(-.1,Fe.pitch+s.movementY*.005)))});eh.addEventListener("wheel",s=>Fe.far=Math.min(40,Math.max(2.5,Fe.far*(1+Math.sign(s.deltaY)*.1))),{passive:!0});addEventListener("resize",()=>ye.resize());function rf(s){Kt.uTime.value+=s;let t=ye.camera;t.position.set(Math.sin(Fe.yaw)*Math.cos(Fe.pitch)*Fe.far,Fe.y+Math.sin(Fe.pitch)*Fe.far,Math.cos(Fe.yaw)*Math.cos(Fe.pitch)*Fe.far),t.position.y=Math.max(.3,t.position.y);let e=Os?.name==="homeStar"?i0(bi.now-jc)*He.high:0,n=Math.atan2(e,Fe.far)*.8;t.lookAt(0,Fe.y+Math.tan(Math.min(1.25,n))*Fe.far,0),Gc.update(s),cb.value=jc===!1?0:Math.min(1,(bi.now-jc)/1.1),Os&&!th&&bi.now>T0&&Zo(Os.name,Os.colour),bi.update(s)}ye.resize(!0);rf(1/60);e0(ye);window.FX={fx:bi,engine:ye,view:Fe,frame:rf,show:Zo,G:Kt,THREE:mn,body:nh,manual:!1,names:{once:Object.keys(Fs),lasting:Object.keys(Wi)}};Dr.has("effect")&&Zo(Dr.get("effect"),Dr.get("colour"));var M0=performance.now(),C0=s=>{requestAnimationFrame(C0);let t=Math.min(.05,(s-M0)/1e3);M0=s,!FX.manual&&(ye.frame(t),rf(t),ye.render())};requestAnimationFrame(C0);window.READY=!0;
