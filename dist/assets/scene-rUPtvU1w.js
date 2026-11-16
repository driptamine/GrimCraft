const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/three.webgpu-DvP5ccWe.js","assets/model-source-D2gk1nPz.js"])))=>i.map(i=>d[i]);
var wu=Object.defineProperty;var Cu=(e,t,n)=>t in e?wu(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var jt=(e,t,n)=>Cu(e,typeof t!="symbol"?t+"":t,n);import{_ as wa}from"./main-BSotSOtf.js";import{a7 as An,aQ as Pu,N as Rn,j as vt,au as ye,p as je,aO as Lu,t as _t,w as rt,E as Rt,de as Go,q as no,W as Ho,eN as _n,x as Je,aV as Un,H as Fn,D as $t,I as Ht,J as Ti,V as xe,eT as Iu,bD as Vo,bb as Du,bc as Uu,az as Bi,bd as Nu,be as ku,bf as Fu,bg as Ou,bh as zu,bi as Bu,bj as Gu,bk as Hu,bl as Vu,bm as Wu,bn as Xu,bo as $u,bp as qu,bq as Ku,aA as Yu,aS as Dl,aT as Ai,aU as yi,aW as Mr,L as It,aX as $i,aY as Ul,aZ as Nn,a_ as ju,a$ as Zu,b0 as io,b1 as Qu,b2 as ro,b3 as Ju,b4 as ef,b5 as tf,eg as nf,eh as rf,S as Cn,u as Pt,cx as kt,dd as Kn,f as ft,k as Tr,n as Nl,bv as kn,K as qi,ai as Ri,at as zr,ac as qn,ag as wi,c$ as af,ab as oi,cy as Mn,eu as of,aM as ao,aJ as dt,ar as sf,av as ri,aw as lf,aD as na,z as fn,ah as hi,ao as tr,cr as cf,h as df,r as uf,b7 as mi,aK as Ye,aL as ff,bH as kl,aj as Fl,af as Ol,a9 as Br,am as zl,an as Bl,bz as pf,bA as _f,bB as mf,bC as hf,bE as gf,bF as vf,bG as bf,br as xf,bs as Wo,bt as Sf,by as Ar,ay as Ef,bw as Xo,bx as $o,A as qo,eU as Mf,aG as qr,d8 as Ko,db as Tf,cY as Kr,eV as Ca,P as dr,eW as Gl,cs as Hl,cZ as Af,dO as Vl,ap as yf,aq as Rf,a6 as wf,a8 as Cf,aa as Wl,ad as Pf,ak as Lf,ae as If,bI as yr,bJ as ia,bK as Rr,bL as wr,bM as Yo,bN as jo,bO as Zo,bP as Qo,bQ as Pa,bR as Jo,bS as es,bT as ts,bU as ns,bV as La,bW as is,bX as rs,bY as as,bZ as os,b_ as ss,b$ as ls,c0 as cs,c1 as ds,c2 as us,c3 as fs,c4 as ps,c5 as _s,c6 as ms,c7 as hs,c8 as gs,c9 as vs,ca as Ia,cb as Da,cc as bs,cd as xs,ce as Ua,cf as Ss,cV as Xl,b8 as Es,b6 as $l,dR as Ms,eX as Ut,e1 as Df,dE as ql,a5 as Kl,a4 as Yl,a3 as jl,a2 as Zl,a1 as Ql,a0 as Jl,aE as Cr,aF as ra,cv as Uf,cw as ec,dc as mn,d6 as nr,d7 as Ci,ax as pn,eY as Nf,cR as kf,cS as Ff,cT as Of,dF as zf,ct as ir,cP as Bf,ba as Gf,b9 as Hf,eK as Vf,eI as Na,eJ as tc,ea as Gr,eb as xi,dP as oo,ci as Ln,Y as nc,Q as ka,U as ji,dW as Wf,aC as Bt,cW as Ts,ek as gi,eE as so,dT as Xf,d4 as $f,cp as qf,aN as aa,cn as Yr,ch as rr,eo as si,ez as lo,e8 as ic,e4 as co,e7 as Kf,em as Yf,G as Si,cU as ht,ey as rc,dh as ac,dp as Fa,dZ as jf,d_ as oc,d3 as Zf,eM as Oa,ej as za,es as Ba,dX as Qf,B as sc,d5 as lc,dD as Jf,cg as gr,ck as ep,Z as tp,ex as np,dN as Xn,ef as As,ed as oa,di as ip,dG as rp,dy as ap,C as op,aB as sp,aI as lp,eG as cp,dv as dp,eL as up,eD as fp,el as pp,dK as _p,dS as mp,o as hp,dQ as gp,_ as vp,eZ as sa,e_ as ys,eR as bp,e$ as cc,e as xp,ew as Sp}from"./model-source-D2gk1nPz.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function dc(){let e=null,t=!1,n=null,i=null;function r(a,o){i=e.requestAnimationFrame(r),n(a,o)}return{start:function(){t!==!0&&n!==null&&e!==null&&(i=e.requestAnimationFrame(r),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){n=a},setContext:function(a){e=a}}}function Ep(e){const t=new WeakMap;function n(s,l){const d=s.array,f=s.usage,c=d.byteLength,u=e.createBuffer();e.bindBuffer(l,u),e.bufferData(l,d,f),s.onUploadCallback();let p;if(d instanceof Float32Array)p=e.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)p=e.HALF_FLOAT;else if(d instanceof Uint16Array)s.isFloat16BufferAttribute?p=e.HALF_FLOAT:p=e.UNSIGNED_SHORT;else if(d instanceof Int16Array)p=e.SHORT;else if(d instanceof Uint32Array)p=e.UNSIGNED_INT;else if(d instanceof Int32Array)p=e.INT;else if(d instanceof Int8Array)p=e.BYTE;else if(d instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:u,type:p,bytesPerElement:d.BYTES_PER_ELEMENT,version:s.version,size:c}}function i(s,l,d){const f=l.array,c=l.updateRanges;if(e.bindBuffer(d,s),c.length===0)e.bufferSubData(d,0,f);else{c.sort((p,b)=>p.start-b.start);let u=0;for(let p=1;p<c.length;p++){const b=c[u],A=c[p];A.start<=b.start+b.count+1?b.count=Math.max(b.count,A.start+A.count-b.start):(++u,c[u]=A)}c.length=u+1;for(let p=0,b=c.length;p<b;p++){const A=c[p];e.bufferSubData(d,A.start*f.BYTES_PER_ELEMENT,f,A.start,A.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(s){return s.isInterleavedBufferAttribute&&(s=s.data),t.get(s)}function a(s){s.isInterleavedBufferAttribute&&(s=s.data);const l=t.get(s);l&&(e.deleteBuffer(l.buffer),t.delete(s))}function o(s,l){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){const f=t.get(s);(!f||f.version<s.version)&&t.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}const d=t.get(s);if(d===void 0)t.set(s,n(s,l));else if(d.version<s.version){if(d.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,s,l),d.version=s.version}}return{get:r,remove:a,update:o}}var Mp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tp=`#ifdef USE_ALPHAHASH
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
#endif`,Ap=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cp=`#ifdef USE_AOMAP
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
#endif`,Pp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lp=`#ifdef USE_BATCHING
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
#endif`,Ip=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Up=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Np=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kp=`#ifdef USE_IRIDESCENCE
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
#endif`,Fp=`#ifdef USE_BUMPMAP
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
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$p=`#define PI 3.141592653589793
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
} // validated`,qp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Kp=`vec3 transformedNormal = objectNormal;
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
#endif`,Yp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jp="gl_FragColor = linearToOutputTexel( gl_FragColor );",e_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,t_=`#ifdef USE_ENVMAP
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
#endif`,n_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,i_=`#ifdef USE_ENVMAP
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
#endif`,r_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,a_=`#ifdef USE_ENVMAP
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
#endif`,o_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,s_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,l_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,c_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,d_=`#ifdef USE_GRADIENTMAP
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
}`,u_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,f_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,p_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,__=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,m_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,h_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,g_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,v_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,b_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,x_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,S_=`uniform sampler2D dfgLUT;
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
	vec3 f0 = material.specularColorBlended;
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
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
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,E_=`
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,M_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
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
#endif`,T_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,A_=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,y_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,R_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,P_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,L_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,I_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,D_=`#if defined( USE_POINTS_UV )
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
#endif`,U_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,N_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,k_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,F_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,O_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z_=`#ifdef USE_MORPHTARGETS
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
#endif`,B_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,H_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,V_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$_=`#ifdef USE_NORMALMAP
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
#endif`,q_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,K_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Y_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,j_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Z_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Q_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,J_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,em=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,im=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lm=`float getShadowMask() {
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
}`,cm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dm=`#ifdef USE_SKINNING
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
#endif`,um=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fm=`#ifdef USE_SKINNING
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
#endif`,pm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_m=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gm=`#ifdef USE_TRANSMISSION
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
#endif`,vm=`#ifdef USE_TRANSMISSION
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
#endif`,bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Em=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Mm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tm=`uniform sampler2D t2D;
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
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ym=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cm=`#include <common>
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
}`,Pm=`#if DEPTH_PACKING == 3200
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
}`,Lm=`#define DISTANCE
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
}`,Im=`#define DISTANCE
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
}`,Dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Um=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nm=`uniform float scale;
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
}`,km=`uniform vec3 diffuse;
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
}`,Fm=`#include <common>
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
}`,Om=`uniform vec3 diffuse;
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
}`,zm=`#define LAMBERT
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
}`,Bm=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,Gm=`#define MATCAP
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
}`,Hm=`#define MATCAP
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
}`,Vm=`#define NORMAL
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
}`,Wm=`#define NORMAL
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
}`,Xm=`#define PHONG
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
}`,$m=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,qm=`#define STANDARD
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
}`,Km=`#define STANDARD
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
}`,Ym=`#define TOON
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
}`,jm=`#define TOON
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
}`,Zm=`uniform float size;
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
}`,Qm=`uniform vec3 diffuse;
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
}`,Jm=`#include <common>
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
}`,eh=`uniform vec3 color;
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
}`,th=`uniform float rotation;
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
}`,nh=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:Mp,alphahash_pars_fragment:Tp,alphamap_fragment:Ap,alphamap_pars_fragment:yp,alphatest_fragment:Rp,alphatest_pars_fragment:wp,aomap_fragment:Cp,aomap_pars_fragment:Pp,batching_pars_vertex:Lp,batching_vertex:Ip,begin_vertex:Dp,beginnormal_vertex:Up,bsdfs:Np,iridescence_fragment:kp,bumpmap_pars_fragment:Fp,clipping_planes_fragment:Op,clipping_planes_pars_fragment:zp,clipping_planes_pars_vertex:Bp,clipping_planes_vertex:Gp,color_fragment:Hp,color_pars_fragment:Vp,color_pars_vertex:Wp,color_vertex:Xp,common:$p,cube_uv_reflection_fragment:qp,defaultnormal_vertex:Kp,displacementmap_pars_vertex:Yp,displacementmap_vertex:jp,emissivemap_fragment:Zp,emissivemap_pars_fragment:Qp,colorspace_fragment:Jp,colorspace_pars_fragment:e_,envmap_fragment:t_,envmap_common_pars_fragment:n_,envmap_pars_fragment:i_,envmap_pars_vertex:r_,envmap_physical_pars_fragment:m_,envmap_vertex:a_,fog_vertex:o_,fog_pars_vertex:s_,fog_fragment:l_,fog_pars_fragment:c_,gradientmap_pars_fragment:d_,lightmap_pars_fragment:u_,lights_lambert_fragment:f_,lights_lambert_pars_fragment:p_,lights_pars_begin:__,lights_toon_fragment:h_,lights_toon_pars_fragment:g_,lights_phong_fragment:v_,lights_phong_pars_fragment:b_,lights_physical_fragment:x_,lights_physical_pars_fragment:S_,lights_fragment_begin:E_,lights_fragment_maps:M_,lights_fragment_end:T_,lightprobes_pars_fragment:A_,logdepthbuf_fragment:y_,logdepthbuf_pars_fragment:R_,logdepthbuf_pars_vertex:w_,logdepthbuf_vertex:C_,map_fragment:P_,map_pars_fragment:L_,map_particle_fragment:I_,map_particle_pars_fragment:D_,metalnessmap_fragment:U_,metalnessmap_pars_fragment:N_,morphinstance_vertex:k_,morphcolor_vertex:F_,morphnormal_vertex:O_,morphtarget_pars_vertex:z_,morphtarget_vertex:B_,normal_fragment_begin:G_,normal_fragment_maps:H_,normal_pars_fragment:V_,normal_pars_vertex:W_,normal_vertex:X_,normalmap_pars_fragment:$_,clearcoat_normal_fragment_begin:q_,clearcoat_normal_fragment_maps:K_,clearcoat_pars_fragment:Y_,iridescence_pars_fragment:j_,opaque_fragment:Z_,packing:Q_,premultiplied_alpha_fragment:J_,project_vertex:em,dithering_fragment:tm,dithering_pars_fragment:nm,roughnessmap_fragment:im,roughnessmap_pars_fragment:rm,shadowmap_pars_fragment:am,shadowmap_pars_vertex:om,shadowmap_vertex:sm,shadowmask_pars_fragment:lm,skinbase_vertex:cm,skinning_pars_vertex:dm,skinning_vertex:um,skinnormal_vertex:fm,specularmap_fragment:pm,specularmap_pars_fragment:_m,tonemapping_fragment:mm,tonemapping_pars_fragment:hm,transmission_fragment:gm,transmission_pars_fragment:vm,uv_pars_fragment:bm,uv_pars_vertex:xm,uv_vertex:Sm,worldpos_vertex:Em,background_vert:Mm,background_frag:Tm,backgroundCube_vert:Am,backgroundCube_frag:ym,cube_vert:Rm,cube_frag:wm,depth_vert:Cm,depth_frag:Pm,distance_vert:Lm,distance_frag:Im,equirect_vert:Dm,equirect_frag:Um,linedashed_vert:Nm,linedashed_frag:km,meshbasic_vert:Fm,meshbasic_frag:Om,meshlambert_vert:zm,meshlambert_frag:Bm,meshmatcap_vert:Gm,meshmatcap_frag:Hm,meshnormal_vert:Vm,meshnormal_frag:Wm,meshphong_vert:Xm,meshphong_frag:$m,meshphysical_vert:qm,meshphysical_frag:Km,meshtoon_vert:Ym,meshtoon_frag:jm,points_vert:Zm,points_frag:Qm,shadow_vert:Jm,shadow_frag:eh,sprite_vert:th,sprite_frag:nh},he={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new xe},probesMax:{value:new xe},probesResolution:{value:new xe}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Tn={basic:{uniforms:Ut([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:Ut([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new ye(0)},envMapIntensity:{value:1}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:Ut([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:Ut([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:Ut([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new ye(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:Ut([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:Ut([he.points,he.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:Ut([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:Ut([he.common,he.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:Ut([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:Ut([he.sprite,he.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distance:{uniforms:Ut([he.common,he.displacementmap,{referencePosition:{value:new xe},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distance_vert,fragmentShader:He.distance_frag},shadow:{uniforms:Ut([he.lights,he.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};Tn.physical={uniforms:Ut([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};const vr={r:0,b:0,g:0},ih=new je,uc=new Ye;uc.set(-1,0,0,0,1,0,0,0,1);function rh(e,t,n,i,r,a){const o=new ye(0);let s=r===!0?0:1,l,d,f=null,c=0,u=null;function p(R){let w=R.isScene===!0?R.background:null;if(w&&w.isTexture){const x=R.backgroundBlurriness>0;w=t.get(w,x)}return w}function b(R){let w=!1;const x=p(R);x===null?m(o,s):x&&x.isColor&&(m(x,1),w=!0);const M=e.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function A(R,w){const x=p(w);x&&(x.isCubeTexture||x.mapping===qr)?(d===void 0&&(d=new ft(new Kr(1,1,1),new Cn({name:"BackgroundCubeMaterial",uniforms:Ca(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(M,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),d.material.uniforms.envMap.value=x,d.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(ih.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&d.material.uniforms.backgroundRotation.value.premultiply(uc),d.material.toneMapped=Je.getTransfer(x.colorSpace)!==dt,(f!==x||c!==x.version||u!==e.toneMapping)&&(d.material.needsUpdate=!0,f=x,c=x.version,u=e.toneMapping),d.layers.enableAll(),R.unshift(d,d.geometry,d.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ft(new dr(2,2),new Cn({name:"BackgroundMaterial",uniforms:Ca(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Je.getTransfer(x.colorSpace)!==dt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||c!==x.version||u!==e.toneMapping)&&(l.material.needsUpdate=!0,f=x,c=x.version,u=e.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function m(R,w){R.getRGB(vr,Gl(e)),n.buffers.color.setClear(vr.r,vr.g,vr.b,w,a)}function _(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(R,w=1){o.set(R),s=w,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(R){s=R,m(o,s)},render:b,addToRenderList:A,dispose:_}}function ah(e,t){const n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=u(null);let a=r,o=!1;function s(L,O,K,U,Z){let k=!1;const W=c(L,U,K,O);a!==W&&(a=W,d(a.object)),k=p(L,U,K,Z),k&&b(L,U,K,Z),Z!==null&&t.update(Z,e.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,x(L,O,K,U),Z!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function l(){return e.createVertexArray()}function d(L){return e.bindVertexArray(L)}function f(L){return e.deleteVertexArray(L)}function c(L,O,K,U){const Z=U.wireframe===!0;let k=i[O.id];k===void 0&&(k={},i[O.id]=k);const W=L.isInstancedMesh===!0?L.id:0;let ee=k[W];ee===void 0&&(ee={},k[W]=ee);let H=ee[K.id];H===void 0&&(H={},ee[K.id]=H);let J=H[Z];return J===void 0&&(J=u(l()),H[Z]=J),J}function u(L){const O=[],K=[],U=[];for(let Z=0;Z<n;Z++)O[Z]=0,K[Z]=0,U[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:K,attributeDivisors:U,object:L,attributes:{},index:null}}function p(L,O,K,U){const Z=a.attributes,k=O.attributes;let W=0;const ee=K.getAttributes();for(const H in ee)if(ee[H].location>=0){const Y=Z[H];let _e=k[H];if(_e===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(_e=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(_e=L.instanceColor)),Y===void 0||Y.attribute!==_e||_e&&Y.data!==_e.data)return!0;W++}return a.attributesNum!==W||a.index!==U}function b(L,O,K,U){const Z={},k=O.attributes;let W=0;const ee=K.getAttributes();for(const H in ee)if(ee[H].location>=0){let Y=k[H];Y===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(Y=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(Y=L.instanceColor));const _e={};_e.attribute=Y,Y&&Y.data&&(_e.data=Y.data),Z[H]=_e,W++}a.attributes=Z,a.attributesNum=W,a.index=U}function A(){const L=a.newAttributes;for(let O=0,K=L.length;O<K;O++)L[O]=0}function m(L){_(L,0)}function _(L,O){const K=a.newAttributes,U=a.enabledAttributes,Z=a.attributeDivisors;K[L]=1,U[L]===0&&(e.enableVertexAttribArray(L),U[L]=1),Z[L]!==O&&(e.vertexAttribDivisor(L,O),Z[L]=O)}function R(){const L=a.newAttributes,O=a.enabledAttributes;for(let K=0,U=O.length;K<U;K++)O[K]!==L[K]&&(e.disableVertexAttribArray(K),O[K]=0)}function w(L,O,K,U,Z,k,W){W===!0?e.vertexAttribIPointer(L,O,K,Z,k):e.vertexAttribPointer(L,O,K,U,Z,k)}function x(L,O,K,U){A();const Z=U.attributes,k=K.getAttributes(),W=O.defaultAttributeValues;for(const ee in k){const H=k[ee];if(H.location>=0){let J=Z[ee];if(J===void 0&&(ee==="instanceMatrix"&&L.instanceMatrix&&(J=L.instanceMatrix),ee==="instanceColor"&&L.instanceColor&&(J=L.instanceColor)),J!==void 0){const Y=J.normalized,_e=J.itemSize,ie=t.get(J);if(ie===void 0)continue;const oe=ie.buffer,re=ie.type,ne=ie.bytesPerElement,N=re===e.INT||re===e.UNSIGNED_INT||J.gpuType===Wl;if(J.isInterleavedBufferAttribute){const X=J.data,le=X.stride,De=J.offset;if(X.isInstancedInterleavedBuffer){for(let Se=0;Se<H.locationSize;Se++)_(H.location+Se,X.meshPerAttribute);L.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let Se=0;Se<H.locationSize;Se++)m(H.location+Se);e.bindBuffer(e.ARRAY_BUFFER,oe);for(let Se=0;Se<H.locationSize;Se++)w(H.location+Se,_e/H.locationSize,re,Y,le*ne,(De+_e/H.locationSize*Se)*ne,N)}else{if(J.isInstancedBufferAttribute){for(let X=0;X<H.locationSize;X++)_(H.location+X,J.meshPerAttribute);L.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let X=0;X<H.locationSize;X++)m(H.location+X);e.bindBuffer(e.ARRAY_BUFFER,oe);for(let X=0;X<H.locationSize;X++)w(H.location+X,_e/H.locationSize,re,Y,_e*ne,_e/H.locationSize*X*ne,N)}}else if(W!==void 0){const Y=W[ee];if(Y!==void 0)switch(Y.length){case 2:e.vertexAttrib2fv(H.location,Y);break;case 3:e.vertexAttrib3fv(H.location,Y);break;case 4:e.vertexAttrib4fv(H.location,Y);break;default:e.vertexAttrib1fv(H.location,Y)}}}}R()}function M(){S();for(const L in i){const O=i[L];for(const K in O){const U=O[K];for(const Z in U){const k=U[Z];for(const W in k)f(k[W].object),delete k[W];delete U[Z]}}delete i[L]}}function E(L){if(i[L.id]===void 0)return;const O=i[L.id];for(const K in O){const U=O[K];for(const Z in U){const k=U[Z];for(const W in k)f(k[W].object),delete k[W];delete U[Z]}}delete i[L.id]}function C(L){for(const O in i){const K=i[O];for(const U in K){const Z=K[U];if(Z[L.id]===void 0)continue;const k=Z[L.id];for(const W in k)f(k[W].object),delete k[W];delete Z[L.id]}}}function g(L){for(const O in i){const K=i[O],U=L.isInstancedMesh===!0?L.id:0,Z=K[U];if(Z!==void 0){for(const k in Z){const W=Z[k];for(const ee in W)f(W[ee].object),delete W[ee];delete Z[k]}delete K[U],Object.keys(K).length===0&&delete i[O]}}}function S(){y(),o=!0,a!==r&&(a=r,d(a.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:s,reset:S,resetDefaultState:y,dispose:M,releaseStatesOfGeometry:E,releaseStatesOfObject:g,releaseStatesOfProgram:C,initAttributes:A,enableAttribute:m,disableUnusedAttributes:R}}function oh(e,t,n){let i;function r(l){i=l}function a(l,d){e.drawArrays(i,l,d),n.update(d,i,1)}function o(l,d,f){f!==0&&(e.drawArraysInstanced(i,l,d,f),n.update(d,i,f))}function s(l,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,d,0,f);let u=0;for(let p=0;p<f;p++)u+=d[p];n.update(u,i,1)}this.setMode=r,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function sh(e,t,n,i){let r;function a(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");r=e.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(C){return!(C!==fn&&i.convert(C)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(C){const g=C===Fn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==An&&C!==qn&&!g&&i.convert(C)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(C){if(C==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=n.precision!==void 0?n.precision:"highp";const f=l(d);f!==d&&(rt("WebGLRenderer:",d,"not supported, using",f,"instead."),d=f);const c=n.logarithmicDepthBuffer===!0,u=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control");n.reversedDepthBuffer===!0&&u===!1&&rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),b=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),R=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),w=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),M=e.getParameter(e.MAX_SAMPLES),E=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:s,precision:d,logarithmicDepthBuffer:c,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:b,maxTextureSize:A,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:R,maxVaryings:w,maxFragmentUniforms:x,maxSamples:M,samples:E}}function lh(e){const t=this;let n=null,i=0,r=!1,a=!1;const o=new ff,s=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,u){const p=c.length!==0||u||i!==0||r;return r=u,i=c.length,p},this.beginShadows=function(){a=!0,f(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(c,u){n=f(c,u,0)},this.setState=function(c,u,p){const b=c.clippingPlanes,A=c.clipIntersection,m=c.clipShadows,_=e.get(c);if(!r||b===null||b.length===0||a&&!m)a?f(null):d();else{const R=a?0:i,w=R*4;let x=_.clippingState||null;l.value=x,x=f(b,u,w,p);for(let M=0;M!==w;++M)x[M]=n[M];_.clippingState=x,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=R}};function d(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(c,u,p,b){const A=c!==null?c.length:0;let m=null;if(A!==0){if(m=l.value,b!==!0||m===null){const _=p+A*4,R=u.matrixWorldInverse;s.getNormalMatrix(R),(m===null||m.length<_)&&(m=new Float32Array(_));for(let w=0,x=p;w!==A;++w,x+=4)o.copy(c[w]).applyMatrix4(R,s),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=A,t.numIntersection=0,m}}const vi=4,ch=6,dh=20,uh=256,Gi=new ao,Rs=new ye;let la=null,ca=0,da=0,ua=!1;const fh=new xe,Jn=new xe;class ws{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,n=0,i=.1,r=100,a={}){const{size:o=256,position:s=fh}=a;la=this._renderer.getRenderTarget(),ca=this._renderer.getActiveCubeFace(),da=this._renderer.getActiveMipmapLevel(),ua=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,r,l,s),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ls(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ps(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(la,ca,da),this._renderer.xr.enabled=ua,t.scissorTest=!1,pi(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===nr||t.mapping===Ci?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),la=this._renderer.getRenderTarget(),ca=this._renderer.getActiveCubeFace(),da=this._renderer.getActiveMipmapLevel(),ua=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:It,minFilter:It,generateMipmaps:!1,type:Fn,format:fn,colorSpace:mn,depthBuffer:!1},r=Cs(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cs(t,n,i);const{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=ph(a)),this._blurMaterial=mh(a,t,n),this._ggxMaterial=_h(a,t,n)}return r}_compileMaterial(t){const n=new ft(new kt,t);this._renderer.compile(n,Gi)}_sceneToCubeUV(t,n,i,r,a){const l=new ri(90,1,n,i),d=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],c=this._renderer,u=c.autoClear,p=c.toneMapping;c.getClearColor(Rs),c.toneMapping=Rn,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ft(new Kr,new pn({name:"PMREM.Background",side:Ht,depthWrite:!1,depthTest:!1})));const A=this._backgroundBox,m=A.material;let _=!1;const R=t.background;R?R.isColor&&(m.color.copy(R),t.background=null,_=!0):(m.color.copy(Rs),_=!0);for(let w=0;w<6;w++){const x=w%3;x===0?(l.up.set(0,d[w],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+f[w],a.y,a.z)):x===1?(l.up.set(0,0,d[w]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+f[w],a.z)):(l.up.set(0,d[w],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+f[w]));const M=this._cubeSize;pi(r,x*M,w>2?M:0,M,M),c.setRenderTarget(r),_&&c.render(A,l),c.render(t,l)}c.toneMapping=p,c.autoClear=u,t.background=R}_textureToCubeUV(t,n){const i=this._renderer,r=t.mapping===nr||t.mapping===Ci;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ls()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ps());const a=r?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=a;const s=a.uniforms;s.envMap.value=t;const l=this._cubeSize;pi(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(o,Gi)}_applyPMREM(t){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const r=this._lodMeshes.length;for(let a=1;a<r;a++)this._applyGGXFilter(t,a-1,a);n.autoClear=i}_applyGGXFilter(t,n,i){const r=this._renderer,a=this._pingPongRenderTarget,o=this._ggxMaterial,s=this._lodMeshes[i];s.material=o;const l=o.uniforms,d=i/(this._lodMeshes.length-1),f=n/(this._lodMeshes.length-1),c=Math.sqrt(d*d-f*f),u=d*1.25,p=c*u,{_lodMax:b}=this,A=this._sizeLods[i],m=3*A*(i>b-vi?i-b+vi:0),_=4*(this._cubeSize-A);l.envMap.value=t.texture,l.roughness.value=p,l.mipInt.value=b-n,pi(a,m,_,3*A,2*A),r.setRenderTarget(a),r.render(s,Gi),l.envMap.value=a.texture,l.roughness.value=0,l.mipInt.value=b-i,pi(t,m,_,3*A,2*A),r.setRenderTarget(t),r.render(s,Gi)}_blur(t,n,i,r){const a=this._pingPongRenderTarget,o=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(t,a,n,i,o),this._blurPass(a,t,i,i,o)}_blurPass(t,n,i,r,a){const o=this._renderer,s=this._blurMaterial,l=this._lodMeshes[r];l.material=s;const d=s.uniforms;d.envMap.value=t.texture,d.sigma.value=a,d.mipInt.value=this._lodMax-i;const f=this._sizeLods[r],c=3*f*(r>this._lodMax-vi?r-this._lodMax+vi:0),u=4*(this._cubeSize-f);pi(n,c,u,3*f,2*f),o.setRenderTarget(n),o.render(l,Gi)}}function ph(e){const t=[],n=[];let i=e;const r=e-vi+1+ch;for(let a=0;a<r;a++){const o=Math.pow(2,i);t.push(o);const s=1/(o-2),l=-s,d=1+s,f=[l,l,d,l,d,d,l,l,d,d,l,d],c=6,u=6,p=3,b=new Float32Array(p*u*c),A=new Float32Array(p*u*c);for(let _=0;_<c;_++){const R=_%3*2/3-1,w=_>2?0:-1,x=[R,w,0,R+2/3,w,0,R+2/3,w+1,0,R,w,0,R+2/3,w+1,0,R,w+1,0];b.set(x,p*u*_);for(let M=0;M<u;M++){const E=f[M*2]*2-1,C=f[M*2+1]*2-1;_===0?Jn.set(1,C,E):_===1?Jn.set(-E,1,-C):_===2?Jn.set(-E,C,1):_===3?Jn.set(-1,C,-E):_===4?Jn.set(-E,-1,C):Jn.set(E,C,-1),Jn.toArray(A,(_*u+M)*p)}}const m=new kt;m.setAttribute("position",new Kn(b,p)),m.setAttribute("outputDirection",new Kn(A,p)),n.push(new ft(m,null)),i>vi&&i--}return{lodMeshes:n,sizeLods:t}}function Cs(e,t,n){const i=new _n(e,t,n);return i.texture.mapping=qr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function pi(e,t,n,i,r){e.viewport.set(t,n,i,r),e.scissor.set(t,n,i,r)}function _h(e,t,n){return new Cn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:uh,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:jr(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:kn,depthTest:!1,depthWrite:!1})}function mh(e,t,n){return new Cn({name:"SphericalGaussianBlur",defines:{SAMPLES:dh,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:jr(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:kn,depthTest:!1,depthWrite:!1})}function Ps(){return new Cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jr(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function Ls(){return new Cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:kn,depthTest:!1,depthWrite:!1})}function jr(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class fc extends _n{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new Hl(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Kr(5,5,5),a=new Cn({name:"CubemapFromEquirect",uniforms:Ca(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ht,blending:kn});a.uniforms.tEquirect.value=n;const o=new ft(r,a),s=n.minFilter;return n.minFilter===Un&&(n.minFilter=It),new Af(1,10,this).update(t,o),n.minFilter=s,o.geometry.dispose(),o.material.dispose(),this}clear(t,n=!0,i=!0,r=!0){const a=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(n,i,r);t.setRenderTarget(a)}}function hh(e){let t=new WeakMap,n=new WeakMap,i=null;function r(u,p=!1){return u==null?null:p?o(u):a(u)}function a(u){if(u&&u.isTexture){const p=u.mapping;if(p===Cr||p===ra)if(t.has(u)){const b=t.get(u).texture;return s(b,u.mapping)}else{const b=u.image;if(b&&b.height>0){const A=new fc(b.height);return A.fromEquirectangularTexture(e,u),t.set(u,A),u.addEventListener("dispose",d),s(A.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture){const p=u.mapping,b=p===Cr||p===ra,A=p===nr||p===Ci;if(b||A){let m=n.get(u);const _=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==_)return i===null&&(i=new ws(e)),m=b?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,n.set(u,m),m.texture;if(m!==void 0)return m.texture;{const R=u.image;return b&&R&&R.height>0||A&&R&&l(R)?(i===null&&(i=new ws(e)),m=b?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,n.set(u,m),u.addEventListener("dispose",f),m.texture):null}}}return u}function s(u,p){return p===Cr?u.mapping=nr:p===ra&&(u.mapping=Ci),u}function l(u){let p=0;const b=6;for(let A=0;A<b;A++)u[A]!==void 0&&p++;return p===b}function d(u){const p=u.target;p.removeEventListener("dispose",d);const b=t.get(p);b!==void 0&&(t.delete(p),b.dispose())}function f(u){const p=u.target;p.removeEventListener("dispose",f);const b=n.get(p);b!==void 0&&(n.delete(p),b.dispose())}function c(){t=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:c}}function gh(e){const t={};function n(i){if(t[i]!==void 0)return t[i];const r=e.getExtension(i);return t[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&uf("WebGLRenderer: "+i+" extension not supported."),r}}}function vh(e,t,n,i){const r={},a=new WeakMap;function o(c){const u=c.target;u.index!==null&&t.remove(u.index);for(const b in u.attributes)t.remove(u.attributes[b]);u.removeEventListener("dispose",o),delete r[u.id];const p=a.get(u);p&&(t.remove(p),a.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,n.memory.geometries--}function s(c,u){return r[u.id]===!0||(u.addEventListener("dispose",o),r[u.id]=!0,n.memory.geometries++),u}function l(c){const u=c.attributes;for(const p in u)t.update(u[p],e.ARRAY_BUFFER)}function d(c){const u=[],p=c.index,b=c.attributes.position;let A=0;if(b===void 0)return;if(p!==null){const R=p.array;A=p.version;for(let w=0,x=R.length;w<x;w+=3){const M=R[w+0],E=R[w+1],C=R[w+2];u.push(M,E,E,C,C,M)}}else{const R=b.array;A=b.version;for(let w=0,x=R.length/3-1;w<x;w+=3){const M=w+0,E=w+1,C=w+2;u.push(M,E,E,C,C,M)}}const m=new(b.count>=65535?Uf:ec)(u,1);m.version=A;const _=a.get(c);_&&t.remove(_),a.set(c,m)}function f(c){const u=a.get(c);if(u){const p=c.index;p!==null&&u.version<p.version&&d(c)}else d(c);return a.get(c)}return{get:s,update:l,getWireframeAttribute:f}}function bh(e,t,n){let i;function r(c){i=c}let a,o;function s(c){a=c.type,o=c.bytesPerElement}function l(c,u){e.drawElements(i,u,a,c*o),n.update(u,i,1)}function d(c,u,p){p!==0&&(e.drawElementsInstanced(i,u,a,c*o,p),n.update(u,i,p))}function f(c,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,a,c,0,p);let A=0;for(let m=0;m<p;m++)A+=u[m];n.update(A,i,1)}this.setMode=r,this.setIndex=s,this.render=l,this.renderInstances=d,this.renderMultiDraw=f}function xh(e){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,o,s){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=s*(a/3);break;case e.LINES:n.lines+=s*(a/2);break;case e.LINE_STRIP:n.lines+=s*(a-1);break;case e.LINE_LOOP:n.lines+=s*a;break;case e.POINTS:n.points+=s*a;break;default:_t("WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:r,update:i}}function Sh(e,t,n){const i=new WeakMap,r=new Rt;function a(o,s,l){const d=o.morphTargetInfluences,f=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,c=f!==void 0?f.length:0;let u=i.get(s);if(u===void 0||u.count!==c){let S=function(){C.dispose(),i.delete(s),s.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();const p=s.morphAttributes.position!==void 0,b=s.morphAttributes.normal!==void 0,A=s.morphAttributes.color!==void 0,m=s.morphAttributes.position||[],_=s.morphAttributes.normal||[],R=s.morphAttributes.color||[];let w=0;p===!0&&(w=1),b===!0&&(w=2),A===!0&&(w=3);let x=s.attributes.position.count*w,M=1;x>t.maxTextureSize&&(M=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const E=new Float32Array(x*M*4*c),C=new Xl(E,x,M,c);C.type=qn,C.needsUpdate=!0;const g=w*4;for(let y=0;y<c;y++){const L=m[y],O=_[y],K=R[y],U=x*M*4*y;for(let Z=0;Z<L.count;Z++){const k=Z*g;p===!0&&(r.fromBufferAttribute(L,Z),E[U+k+0]=r.x,E[U+k+1]=r.y,E[U+k+2]=r.z,E[U+k+3]=0),b===!0&&(r.fromBufferAttribute(O,Z),E[U+k+4]=r.x,E[U+k+5]=r.y,E[U+k+6]=r.z,E[U+k+7]=0),A===!0&&(r.fromBufferAttribute(K,Z),E[U+k+8]=r.x,E[U+k+9]=r.y,E[U+k+10]=r.z,E[U+k+11]=K.itemSize===4?r.w:1)}}u={count:c,texture:C,size:new Pt(x,M)},i.set(s,u),s.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",o.morphTexture,n);else{let p=0;for(let A=0;A<d.length;A++)p+=d[A];const b=s.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",b),l.getUniforms().setValue(e,"morphTargetInfluences",d)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:a}}function Eh(e,t,n,i,r){let a=new WeakMap;function o(d){const f=r.render.frame,c=d.geometry,u=t.get(d,c);if(a.get(u)!==f&&(t.update(u),a.set(u,f)),d.isInstancedMesh&&(d.hasEventListener("dispose",l)===!1&&d.addEventListener("dispose",l),a.get(d)!==f&&(n.update(d.instanceMatrix,e.ARRAY_BUFFER),d.instanceColor!==null&&n.update(d.instanceColor,e.ARRAY_BUFFER),a.set(d,f))),d.isSkinnedMesh){const p=d.skeleton;a.get(p)!==f&&(p.update(),a.set(p,f))}return u}function s(){a=new WeakMap}function l(d){const f=d.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),n.remove(f.instanceMatrix),f.instanceColor!==null&&n.remove(f.instanceColor)}return{update:o,dispose:s}}const Mh={[Jl]:"LINEAR_TONE_MAPPING",[Ql]:"REINHARD_TONE_MAPPING",[Zl]:"CINEON_TONE_MAPPING",[jl]:"ACES_FILMIC_TONE_MAPPING",[Yl]:"AGX_TONE_MAPPING",[Kl]:"NEUTRAL_TONE_MAPPING",[ql]:"CUSTOM_TONE_MAPPING"};function Th(e,t,n,i,r,a){const o=new _n(t,n,{type:e,depthBuffer:r,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let s=null,l=null;const d=new kt;d.setAttribute("position",new Mn([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Mn([0,2,0,0,2,0],2));const f=new of({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new ft(d,f),u=new ao(-1,1,1,-1,0,1);let p=null,b=null,A=!1,m,_=null,R=[],w=!1;this.setSize=function(x,M){o.setSize(x,M),s!==null&&s.setSize(x,M),l!==null&&l.setSize(x,M);for(let E=0;E<R.length;E++){const C=R[E];C.setSize&&C.setSize(x,M)}},this.setEffects=function(x){R=x,w=R.length>0&&R[0].isRenderPass===!0;const M=o.width,E=o.height;R.length>0&&s===null&&(s=new _n(M,E,{type:Fn,depthBuffer:!1,stencilBuffer:!1}),l=new _n(M,E,{type:Fn,depthBuffer:!1,stencilBuffer:!1}));for(let C=0;C<R.length;C++){const g=R[C];g.setSize&&g.setSize(M,E)}},this.begin=function(x,M){if(A||x.toneMapping===Rn&&R.length===0)return!1;if(_=M,M!==null){const E=M.width,C=M.height;(o.width!==E||o.height!==C)&&this.setSize(E,C)}return w===!1&&x.setRenderTarget(o),m=x.toneMapping,x.toneMapping=Rn,!0},this.hasRenderPass=function(){return w},this.end=function(x,M){x.toneMapping=m,A=!0;let E=o,C=s;for(let g=0;g<R.length;g++){const S=R[g];S.enabled!==!1&&(S.render(x,C,E,M),S.needsSwap!==!1&&(E=C,C=C===s?l:s))}if(p!==x.outputColorSpace||b!==x.toneMapping){p=x.outputColorSpace,b=x.toneMapping,f.defines={},Je.getTransfer(p)===dt&&(f.defines.SRGB_TRANSFER="");const g=Mh[b];g&&(f.defines[g]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=E.texture,x.setRenderTarget(_),x.render(c,u),_=null,A=!1},this.isCompositing=function(){return A},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),l!==null&&l.dispose(),d.dispose(),f.dispose()}}const pc=new ir,Ga=new zr(1,1),_c=new Xl,mc=new zf,hc=new Hl,Is=[],Ds=[],Us=new Float32Array(16),Ns=new Float32Array(9),ks=new Float32Array(4);function ki(e,t,n){const i=e[0];if(i<=0||i>0)return e;const r=t*n;let a=Is[r];if(a===void 0&&(a=new Float32Array(r),Is[r]=a),t!==0){i.toArray(a,0);for(let o=1,s=0;o!==t;++o)s+=n,e[o].toArray(a,s)}return a}function wt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Ct(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Zr(e,t){let n=Ds[t];n===void 0&&(n=new Int32Array(t),Ds[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function Ah(e,t){const n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function yh(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(wt(n,t))return;e.uniform2fv(this.addr,t),Ct(n,t)}}function Rh(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(wt(n,t))return;e.uniform3fv(this.addr,t),Ct(n,t)}}function wh(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(wt(n,t))return;e.uniform4fv(this.addr,t),Ct(n,t)}}function Ch(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(wt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ct(n,t)}else{if(wt(n,i))return;ks.set(i),e.uniformMatrix2fv(this.addr,!1,ks),Ct(n,i)}}function Ph(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(wt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ct(n,t)}else{if(wt(n,i))return;Ns.set(i),e.uniformMatrix3fv(this.addr,!1,Ns),Ct(n,i)}}function Lh(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(wt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ct(n,t)}else{if(wt(n,i))return;Us.set(i),e.uniformMatrix4fv(this.addr,!1,Us),Ct(n,i)}}function Ih(e,t){const n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Dh(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(wt(n,t))return;e.uniform2iv(this.addr,t),Ct(n,t)}}function Uh(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(wt(n,t))return;e.uniform3iv(this.addr,t),Ct(n,t)}}function Nh(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(wt(n,t))return;e.uniform4iv(this.addr,t),Ct(n,t)}}function kh(e,t){const n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Fh(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(wt(n,t))return;e.uniform2uiv(this.addr,t),Ct(n,t)}}function Oh(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(wt(n,t))return;e.uniform3uiv(this.addr,t),Ct(n,t)}}function zh(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(wt(n,t))return;e.uniform4uiv(this.addr,t),Ct(n,t)}}function Bh(e,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let a;this.type===e.SAMPLER_2D_SHADOW?(Ga.compareFunction=n.isReversedDepthBuffer()?io:ro,a=Ga):a=pc,n.setTexture2D(t||a,r)}function Gh(e,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(t||mc,r)}function Hh(e,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(t||hc,r)}function Vh(e,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(t||_c,r)}function Wh(e){switch(e){case 5126:return Ah;case 35664:return yh;case 35665:return Rh;case 35666:return wh;case 35674:return Ch;case 35675:return Ph;case 35676:return Lh;case 5124:case 35670:return Ih;case 35667:case 35671:return Dh;case 35668:case 35672:return Uh;case 35669:case 35673:return Nh;case 5125:return kh;case 36294:return Fh;case 36295:return Oh;case 36296:return zh;case 35678:case 36198:case 36298:case 36306:case 35682:return Bh;case 35679:case 36299:case 36307:return Gh;case 35680:case 36300:case 36308:case 36293:return Hh;case 36289:case 36303:case 36311:case 36292:return Vh}}function Xh(e,t){e.uniform1fv(this.addr,t)}function $h(e,t){const n=ki(t,this.size,2);e.uniform2fv(this.addr,n)}function qh(e,t){const n=ki(t,this.size,3);e.uniform3fv(this.addr,n)}function Kh(e,t){const n=ki(t,this.size,4);e.uniform4fv(this.addr,n)}function Yh(e,t){const n=ki(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function jh(e,t){const n=ki(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Zh(e,t){const n=ki(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Qh(e,t){e.uniform1iv(this.addr,t)}function Jh(e,t){e.uniform2iv(this.addr,t)}function eg(e,t){e.uniform3iv(this.addr,t)}function tg(e,t){e.uniform4iv(this.addr,t)}function ng(e,t){e.uniform1uiv(this.addr,t)}function ig(e,t){e.uniform2uiv(this.addr,t)}function rg(e,t){e.uniform3uiv(this.addr,t)}function ag(e,t){e.uniform4uiv(this.addr,t)}function og(e,t,n){const i=this.cache,r=t.length,a=Zr(n,r);wt(i,a)||(e.uniform1iv(this.addr,a),Ct(i,a));let o;this.type===e.SAMPLER_2D_SHADOW?o=Ga:o=pc;for(let s=0;s!==r;++s)n.setTexture2D(t[s]||o,a[s])}function sg(e,t,n){const i=this.cache,r=t.length,a=Zr(n,r);wt(i,a)||(e.uniform1iv(this.addr,a),Ct(i,a));for(let o=0;o!==r;++o)n.setTexture3D(t[o]||mc,a[o])}function lg(e,t,n){const i=this.cache,r=t.length,a=Zr(n,r);wt(i,a)||(e.uniform1iv(this.addr,a),Ct(i,a));for(let o=0;o!==r;++o)n.setTextureCube(t[o]||hc,a[o])}function cg(e,t,n){const i=this.cache,r=t.length,a=Zr(n,r);wt(i,a)||(e.uniform1iv(this.addr,a),Ct(i,a));for(let o=0;o!==r;++o)n.setTexture2DArray(t[o]||_c,a[o])}function dg(e){switch(e){case 5126:return Xh;case 35664:return $h;case 35665:return qh;case 35666:return Kh;case 35674:return Yh;case 35675:return jh;case 35676:return Zh;case 5124:case 35670:return Qh;case 35667:case 35671:return Jh;case 35668:case 35672:return eg;case 35669:case 35673:return tg;case 5125:return ng;case 36294:return ig;case 36295:return rg;case 36296:return ag;case 35678:case 36198:case 36298:case 36306:case 35682:return og;case 35679:case 36299:case 36307:return sg;case 35680:case 36300:case 36308:case 36293:return lg;case 36289:case 36303:case 36311:case 36292:return cg}}class ug{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=Wh(n.type)}}class fg{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=dg(n.type)}}class pg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){const r=this.seq;for(let a=0,o=r.length;a!==o;++a){const s=r[a];s.setValue(t,n[s.id],i)}}}const fa=/(\w+)(\])?(\[|\.)?/g;function Fs(e,t){e.seq.push(t),e.map[t.id]=t}function _g(e,t,n){const i=e.name,r=i.length;for(fa.lastIndex=0;;){const a=fa.exec(i),o=fa.lastIndex;let s=a[1];const l=a[2]==="]",d=a[3];if(l&&(s=s|0),d===void 0||d==="["&&o+2===r){Fs(n,d===void 0?new ug(s,e,t):new fg(s,e,t));break}else{let c=n.map[s];c===void 0&&(c=new pg(s),Fs(n,c)),n=c}}}class Pr{constructor(t,n){this.seq=[],this.map={};const i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const s=t.getActiveUniform(n,o),l=t.getUniformLocation(n,s.name);_g(s,l,this)}const r=[],a=[];for(const o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(o):a.push(o);r.length>0&&(this.seq=r.concat(a))}setValue(t,n,i,r){const a=this.map[n];a!==void 0&&a.setValue(t,i,r)}setOptional(t,n,i){const r=n[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,n,i,r){for(let a=0,o=n.length;a!==o;++a){const s=n[a],l=i[s.id];l.needsUpdate!==!1&&s.setValue(t,l.value,r)}}static seqWithValue(t,n){const i=[];for(let r=0,a=t.length;r!==a;++r){const o=t[r];o.id in n&&i.push(o)}return i}}function Os(e,t,n){const i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}const mg=37297;let hg=0;function gg(e,t){const n=e.split(`
`),i=[],r=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let o=r;o<a;o++){const s=o+1;i.push(`${s===t?">":" "} ${s}: ${n[o]}`)}return i.join(`
`)}const zs=new Ye;function vg(e){Je._getMatrix(zs,Je.workingColorSpace,e);const t=`mat3( ${zs.elements.map(n=>n.toFixed(4))} )`;switch(Je.getTransfer(e)){case $l:return[t,"LinearTransferOETF"];case dt:return[t,"sRGBTransferOETF"];default:return rt("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Bs(e,t,n){const i=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";const o=/ERROR: 0:(\d+)/.exec(a);if(o){const s=parseInt(o[1]);return n.toUpperCase()+`

`+a+`

`+gg(e.getShaderSource(t),s)}else return a}function bg(e,t){const n=vg(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}const xg={[Jl]:"Linear",[Ql]:"Reinhard",[Zl]:"Cineon",[jl]:"ACESFilmic",[Yl]:"AgX",[Kl]:"Neutral",[ql]:"Custom"};function Sg(e,t){const n=xg[t];return n===void 0?(rt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const br=new xe;function Eg(){Je.getLuminanceCoefficients(br);const e=br.x.toFixed(4),t=br.y.toFixed(4),n=br.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mg(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ki).join(`
`)}function Tg(e){const t=[];for(const n in e){const i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function Ag(e,t){const n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const a=e.getActiveAttrib(t,r),o=a.name;let s=1;a.type===e.FLOAT_MAT2&&(s=2),a.type===e.FLOAT_MAT3&&(s=3),a.type===e.FLOAT_MAT4&&(s=4),n[o]={type:a.type,location:e.getAttribLocation(t,o),locationSize:s}}return n}function Ki(e){return e!==""}function Gs(e,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Hs(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const yg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ha(e){return e.replace(yg,wg)}const Rg=new Map;function wg(e,t){let n=He[t];if(n===void 0){const i=Rg.get(t);if(i!==void 0)n=He[i],rt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Ha(n)}const Cg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vs(e){return e.replace(Cg,Pg)}function Pg(e,t,n,i){let r="";for(let a=parseInt(t);a<parseInt(n);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Ws(e){let t=`precision ${e.precision} float;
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
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const Lg={[Tr]:"SHADOWMAP_TYPE_PCF",[qi]:"SHADOWMAP_TYPE_VSM"};function Ig(e){return Lg[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Dg={[nr]:"ENVMAP_TYPE_CUBE",[Ci]:"ENVMAP_TYPE_CUBE",[qr]:"ENVMAP_TYPE_CUBE_UV"};function Ug(e){return e.envMap===!1?"ENVMAP_TYPE_CUBE":Dg[e.envMapMode]||"ENVMAP_TYPE_CUBE"}const Ng={[Ci]:"ENVMAP_MODE_REFRACTION"};function kg(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Ng[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Fg={[Of]:"ENVMAP_BLENDING_MULTIPLY",[Ff]:"ENVMAP_BLENDING_MIX",[kf]:"ENVMAP_BLENDING_ADD"};function Og(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Fg[e.combine]||"ENVMAP_BLENDING_NONE"}function zg(e){const t=e.envMapCubeUVHeight;if(t===null)return null;const n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function Bg(e,t,n,i){const r=e.getContext(),a=n.defines;let o=n.vertexShader,s=n.fragmentShader;const l=Ig(n),d=Ug(n),f=kg(n),c=Og(n),u=zg(n),p=Mg(n),b=Tg(a),A=r.createProgram();let m,_,R=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b].filter(Ki).join(`
`),m.length>0&&(m+=`
`),_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b].filter(Ki).join(`
`),_.length>0&&(_+=`
`)):(m=[Ws(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ki).join(`
`),_=[Ws(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.envMap?"#define "+f:"",n.envMap?"#define "+c:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Rn?"#define TONE_MAPPING":"",n.toneMapping!==Rn?He.tonemapping_pars_fragment:"",n.toneMapping!==Rn?Sg("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,bg("linearToOutputTexel",n.outputColorSpace),Eg(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ki).join(`
`)),o=Ha(o),o=Gs(o,n),o=Hs(o,n),s=Ha(s),s=Gs(s,n),s=Hs(s,n),o=Vs(o),s=Vs(s),n.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,_=["#define varying in",n.glslVersion===Ms?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Ms?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const w=R+m+o,x=R+_+s,M=Os(r,r.VERTEX_SHADER,w),E=Os(r,r.FRAGMENT_SHADER,x);r.attachShader(A,M),r.attachShader(A,E),n.index0AttributeName!==void 0?r.bindAttribLocation(A,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(A,0,"position"),r.linkProgram(A);function C(L){if(e.debug.checkShaderErrors){const O=r.getProgramInfoLog(A)||"",K=r.getShaderInfoLog(M)||"",U=r.getShaderInfoLog(E)||"",Z=O.trim(),k=K.trim(),W=U.trim();let ee=!0,H=!0;if(r.getProgramParameter(A,r.LINK_STATUS)===!1)if(ee=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,A,M,E);else{const J=Bs(r,M,"vertex"),Y=Bs(r,E,"fragment");_t("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(A,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+Z+`
`+J+`
`+Y)}else Z!==""?rt("WebGLProgram: Program Info Log:",Z):(k===""||W==="")&&(H=!1);H&&(L.diagnostics={runnable:ee,programLog:Z,vertexShader:{log:k,prefix:m},fragmentShader:{log:W,prefix:_}})}r.deleteShader(M),r.deleteShader(E),g=new Pr(r,A),S=Ag(r,A)}let g;this.getUniforms=function(){return g===void 0&&C(this),g};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let y=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(A,mg)),y},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(A),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=hg++,this.cacheKey=t,this.usedTimes=1,this.program=A,this.vertexShader=M,this.fragmentShader=E,this}let Gg=0;class Hg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,n,i){const r=this._getShaderCacheForMaterial(t);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){const n=this.shaderCache;let i=n.get(t);return i===void 0&&(i=new Vg(t),n.set(t,i)),i}}class Vg{constructor(t){this.id=Gg++,this.code=t,this.usedTimes=0}}function Wg(e){return e===Ri||e===La||e===Ua}function Xg(e,t,n,i,r,a){const o=new Df,s=new Hg,l=new Set,d=[],f=new Map,c=i.logarithmicDepthBuffer;let u=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(g){return l.add(g),g===0?"uv":`uv${g}`}function A(g,S,y,L,O,K){const U=L.fog,Z=O.geometry,k=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?L.environment:null,W=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,ee=t.get(g.envMap||k,W),H=ee&&ee.mapping===qr?ee.image.height:null,J=p[g.type];g.precision!==null&&(u=i.getMaxPrecision(g.precision),u!==g.precision&&rt("WebGLProgram.getParameters:",g.precision,"not supported, using",u,"instead."));const Y=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,_e=Y!==void 0?Y.length:0;let ie=0;Z.morphAttributes.position!==void 0&&(ie=1),Z.morphAttributes.normal!==void 0&&(ie=2),Z.morphAttributes.color!==void 0&&(ie=3);let oe,re,ne,N;if(J){const lt=Tn[J];oe=lt.vertexShader,re=lt.fragmentShader}else{oe=g.vertexShader,re=g.fragmentShader;const lt=s.getVertexShaderStage(g),tt=s.getFragmentShaderStage(g);s.update(g,lt,tt),ne=lt.id,N=tt.id}const X=e.getRenderTarget(),le=e.state.buffers.depth.getReversed(),De=O.isInstancedMesh===!0,Se=O.isBatchedMesh===!0,Ie=!!g.map,Xe=!!g.matcap,Ue=!!ee,Oe=!!g.aoMap,$e=!!g.lightMap,Ne=!!g.bumpMap&&g.wireframe===!1,Ve=!!g.normalMap,Ke=!!g.displacementMap,et=!!g.emissiveMap,it=!!g.metalnessMap,st=!!g.roughnessMap,I=g.anisotropy>0,Et=g.clearcoat>0,Ze=g.dispersion>0,T=g.retroreflectivity>0,h=g.iridescence>0,F=g.sheen>0,G=g.transmission>0,$=I&&!!g.anisotropyMap,se=Et&&!!g.clearcoatMap,ce=Et&&!!g.clearcoatNormalMap,q=Et&&!!g.clearcoatRoughnessMap,Q=h&&!!g.iridescenceMap,de=h&&!!g.iridescenceThicknessMap,Ce=F&&!!g.sheenColorMap,me=F&&!!g.sheenRoughnessMap,ue=!!g.specularMap,Pe=!!g.specularColorMap,ke=!!g.specularIntensityMap,ze=G&&!!g.transmissionMap,D=G&&!!g.thicknessMap,fe=!!g.gradientMap,j=!!g.alphaMap,pe=g.alphaTest>0,be=!!g.alphaHash,te=!!g.extensions;let Le=Rn;g.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Le=e.toneMapping);const Re={shaderID:J,shaderType:g.type,shaderName:g.name,vertexShader:oe,fragmentShader:re,defines:g.defines,customVertexShaderID:ne,customFragmentShaderID:N,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:u,batching:Se,batchingColor:Se&&O._colorsTexture!==null,instancing:De,instancingColor:De&&O.instanceColor!==null,instancingMorph:De&&O.morphTexture!==null,outputColorSpace:X===null?e.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Je.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ie,matcap:Xe,envMap:Ue,envMapMode:Ue&&ee.mapping,envMapCubeUVHeight:H,aoMap:Oe,lightMap:$e,bumpMap:Ne,normalMap:Ve,displacementMap:Ke,emissiveMap:et,normalMapObjectSpace:Ve&&g.normalMapType===Tf,normalMapTangentSpace:Ve&&g.normalMapType===Ko,packedNormalMap:Ve&&g.normalMapType===Ko&&Wg(g.normalMap.format),metalnessMap:it,roughnessMap:st,anisotropy:I,anisotropyMap:$,clearcoat:Et,clearcoatMap:se,clearcoatNormalMap:ce,clearcoatRoughnessMap:q,dispersion:Ze,retroreflection:T,iridescence:h,iridescenceMap:Q,iridescenceThicknessMap:de,sheen:F,sheenColorMap:Ce,sheenRoughnessMap:me,specularMap:ue,specularColorMap:Pe,specularIntensityMap:ke,transmission:G,transmissionMap:ze,thicknessMap:D,gradientMap:fe,opaque:g.transparent===!1&&g.blending===Ar&&g.alphaToCoverage===!1,alphaMap:j,alphaTest:pe,alphaHash:be,combine:g.combine,mapUv:Ie&&b(g.map.channel),aoMapUv:Oe&&b(g.aoMap.channel),lightMapUv:$e&&b(g.lightMap.channel),bumpMapUv:Ne&&b(g.bumpMap.channel),normalMapUv:Ve&&b(g.normalMap.channel),displacementMapUv:Ke&&b(g.displacementMap.channel),emissiveMapUv:et&&b(g.emissiveMap.channel),metalnessMapUv:it&&b(g.metalnessMap.channel),roughnessMapUv:st&&b(g.roughnessMap.channel),anisotropyMapUv:$&&b(g.anisotropyMap.channel),clearcoatMapUv:se&&b(g.clearcoatMap.channel),clearcoatNormalMapUv:ce&&b(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&b(g.clearcoatRoughnessMap.channel),iridescenceMapUv:Q&&b(g.iridescenceMap.channel),iridescenceThicknessMapUv:de&&b(g.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&b(g.sheenColorMap.channel),sheenRoughnessMapUv:me&&b(g.sheenRoughnessMap.channel),specularMapUv:ue&&b(g.specularMap.channel),specularColorMapUv:Pe&&b(g.specularColorMap.channel),specularIntensityMapUv:ke&&b(g.specularIntensityMap.channel),transmissionMapUv:ze&&b(g.transmissionMap.channel),thicknessMapUv:D&&b(g.thicknessMap.channel),alphaMapUv:j&&b(g.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Ve||I),vertexNormals:!!Z.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!Z.attributes.uv&&(Ie||j),fog:!!U,useFog:g.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||Z.attributes.normal===void 0&&Ve===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:le,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:Z.attributes.position!==void 0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:ie,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:K.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:g.dithering,shadowMapEnabled:e.shadowMap.enabled&&y.length>0,shadowMapType:e.shadowMap.type,toneMapping:Le,decodeVideoTexture:Ie&&g.map.isVideoTexture===!0&&Je.getTransfer(g.map.colorSpace)===dt,decodeVideoTextureEmissive:et&&g.emissiveMap.isVideoTexture===!0&&Je.getTransfer(g.emissiveMap.colorSpace)===dt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===$t,flipSided:g.side===Ht,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:te&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&g.extensions.multiDraw===!0||Se)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Re.vertexUv1s=l.has(1),Re.vertexUv2s=l.has(2),Re.vertexUv3s=l.has(3),l.clear(),Re}function m(g){const S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(const y in g.defines)S.push(y),S.push(g.defines[y]);return g.isRawShaderMaterial===!1&&(_(S,g),R(S,g),S.push(e.outputColorSpace)),S.push(g.customProgramCacheKey),S.join()}function _(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapCubeUVHeight),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.morphAttributeCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbes),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function R(g,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function w(g){const S=p[g.type];let y;if(S){const L=Tn[S];y=Mf.clone(L.uniforms)}else y=g.uniforms;return y}function x(g,S){let y=f.get(S);return y!==void 0?++y.usedTimes:(y=new Bg(e,S,g,r),d.push(y),f.set(S,y)),y}function M(g){if(--g.usedTimes===0){const S=d.indexOf(g);d[S]=d[d.length-1],d.pop(),f.delete(g.cacheKey),g.destroy()}}function E(g){s.remove(g)}function C(){s.dispose()}return{getParameters:A,getProgramCacheKey:m,getUniforms:w,acquireProgram:x,releaseProgram:M,releaseShaderCache:E,programs:d,dispose:C}}function $g(){let e=new WeakMap;function t(o){return e.has(o)}function n(o){let s=e.get(o);return s===void 0&&(s={},e.set(o,s)),s}function i(o){e.delete(o)}function r(o,s,l){e.get(o)[s]=l}function a(){e=new WeakMap}return{has:t,get:n,remove:i,update:r,dispose:a}}function qg(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function Xs(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function $s(){const e=[];let t=0;const n=[],i=[],r=[];function a(){t=0,n.length=0,i.length=0,r.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function s(u,p,b,A,m,_){let R=e[t];return R===void 0?(R={id:u.id,object:u,geometry:p,material:b,materialVariant:o(u),groupOrder:A,renderOrder:u.renderOrder,z:m,group:_},e[t]=R):(R.id=u.id,R.object=u,R.geometry=p,R.material=b,R.materialVariant=o(u),R.groupOrder=A,R.renderOrder=u.renderOrder,R.z=m,R.group=_),t++,R}function l(u,p,b,A,m,_,R){R.reversedDepth===!0&&(m=-m);const w=s(u,p,b,A,m,_);b.transmission>0?i.push(w):b.transparent===!0?r.push(w):n.push(w)}function d(u,p,b,A,m,_){const R=s(u,p,b,A,m,_);b.transmission>0?i.unshift(R):b.transparent===!0?r.unshift(R):n.unshift(R)}function f(u,p){n.length>1&&n.sort(u||qg),i.length>1&&i.sort(p||Xs),r.length>1&&r.sort(p||Xs)}function c(){for(let u=t,p=e.length;u<p;u++){const b=e[u];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:n,transmissive:i,transparent:r,init:a,push:l,unshift:d,finish:c,sort:f}}function Kg(){let e=new WeakMap;function t(i,r){const a=e.get(i);let o;return a===void 0?(o=new $s,e.set(i,[o])):r>=a.length?(o=new $s,a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function Yg(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new xe,color:new ye};break;case"SpotLight":n={position:new xe,direction:new xe,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new xe,color:new ye,distance:0,decay:0};break;case"HemisphereLight":n={direction:new xe,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":n={color:new ye,position:new xe,halfWidth:new xe,halfHeight:new xe};break}return e[t.id]=n,n}}}function jg(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}let Zg=0;function Qg(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Jg(e){const t=new Yg,n=jg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)i.probe.push(new xe);const r=new xe,a=new je,o=new je;function s(d){let f=0,c=0,u=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let p=0,b=0,A=0,m=0,_=0,R=0,w=0,x=0,M=0,E=0,C=0,g=0,S=0,y=0;d.sort(Qg);for(let O=0,K=d.length;O<K;O++){const U=d[O],Z=U.color,k=U.intensity,W=U.distance;let ee=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Ri?ee=U.shadow.map.texture:ee=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)f+=Z.r*k,c+=Z.g*k,u+=Z.b*k;else if(U.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(U.sh.coefficients[H],k);y++}else if(U.isSunLight){const H=t.get(U);if(H.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const J=U.shadow,Y=n.get(U);Y.shadowIntensity=J.intensity,Y.shadowBias=J.bias,Y.shadowNormalBias=J.normalBias,Y.shadowRadius=J.radius,Y.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),i.sunShadow[b]=Y,i.sunShadowMap[b]=ee;const _e=J.getViewportCount();for(let ie=0;ie<_e;ie++)i.sunShadowMatrix[A+ie]=J.getMatrix(ie),i.sunShadowCascade[A+ie]=J._cascadeData[ie];A+=_e,b++}i.sun[p]=H,p++}else if(U.isDirectionalLight){const H=t.get(U);if(H.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const J=U.shadow,Y=n.get(U);Y.shadowIntensity=J.intensity,Y.shadowBias=J.bias,Y.shadowNormalBias=J.normalBias,Y.shadowRadius=J.radius,Y.shadowMapSize=J.mapSize,i.directionalShadow[m]=Y,i.directionalShadowMap[m]=ee,i.directionalShadowMatrix[m]=U.shadow.matrix,M++}i.directional[m]=H,m++}else if(U.isSpotLight){const H=t.get(U);H.position.setFromMatrixPosition(U.matrixWorld),H.color.copy(Z).multiplyScalar(k),H.distance=W,H.coneCos=Math.cos(U.angle),H.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),H.decay=U.decay,i.spot[R]=H;const J=U.shadow;if(U.map&&(i.spotLightMap[g]=U.map,g++,J.updateMatrices(U),U.castShadow&&S++),i.spotLightMatrix[R]=J.matrix,U.castShadow){const Y=n.get(U);Y.shadowIntensity=J.intensity,Y.shadowBias=J.bias,Y.shadowNormalBias=J.normalBias,Y.shadowRadius=J.radius,Y.shadowMapSize=J.mapSize,i.spotShadow[R]=Y,i.spotShadowMap[R]=ee,C++}R++}else if(U.isRectAreaLight){const H=t.get(U);H.color.copy(Z).multiplyScalar(k),H.halfWidth.set(U.width*.5,0,0),H.halfHeight.set(0,U.height*.5,0),i.rectArea[w]=H,w++}else if(U.isPointLight){const H=t.get(U);if(H.color.copy(U.color).multiplyScalar(U.intensity),H.distance=U.distance,H.decay=U.decay,U.castShadow){const J=U.shadow,Y=n.get(U);Y.shadowIntensity=J.intensity,Y.shadowBias=J.bias,Y.shadowNormalBias=J.normalBias,Y.shadowRadius=J.radius,Y.shadowMapSize=J.mapSize,Y.shadowCameraNear=J.camera.near,Y.shadowCameraFar=J.camera.far,i.pointShadow[_]=Y,i.pointShadowMap[_]=ee,i.pointShadowMatrix[_]=U.shadow.matrix,E++}i.point[_]=H,_++}else if(U.isHemisphereLight){const H=t.get(U);H.skyColor.copy(U.color).multiplyScalar(k),H.groundColor.copy(U.groundColor).multiplyScalar(k),i.hemi[x]=H,x++}}w>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=he.LTC_FLOAT_1,i.rectAreaLTC2=he.LTC_FLOAT_2):(i.rectAreaLTC1=he.LTC_HALF_1,i.rectAreaLTC2=he.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=c,i.ambient[2]=u;const L=i.hash;(L.sunLength!==p||L.directionalLength!==m||L.pointLength!==_||L.spotLength!==R||L.rectAreaLength!==w||L.hemiLength!==x||L.numSunShadows!==b||L.numDirectionalShadows!==M||L.numPointShadows!==E||L.numSpotShadows!==C||L.numSpotMaps!==g||L.numLightProbes!==y)&&(i.sun.length=p,i.directional.length=m,i.spot.length=R,i.rectArea.length=w,i.point.length=_,i.hemi.length=x,i.sunShadow.length=b,i.sunShadowMap.length=b,i.sunShadowMatrix.length=A,i.sunShadowCascade.length=A,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=C,i.spotShadowMap.length=C,i.spotLightMatrix.length=C+g-S,i.spotLightMap.length=g,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=y,L.sunLength=p,L.directionalLength=m,L.pointLength=_,L.spotLength=R,L.rectAreaLength=w,L.hemiLength=x,L.numSunShadows=b,L.numDirectionalShadows=M,L.numPointShadows=E,L.numSpotShadows=C,L.numSpotMaps=g,L.numLightProbes=y,i.version=Zg++)}function l(d,f){let c=0,u=0,p=0,b=0,A=0,m=0;const _=f.matrixWorldInverse;for(let R=0,w=d.length;R<w;R++){const x=d[R];if(x.isSunLight){const M=i.sun[c];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(_),c++}else if(x.isDirectionalLight){const M=i.directional[u];M.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(_),u++}else if(x.isSpotLight){const M=i.spot[b];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(_),M.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(_),b++}else if(x.isRectAreaLight){const M=i.rectArea[A];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(_),o.identity(),a.copy(x.matrixWorld),a.premultiply(_),o.extractRotation(a),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),A++}else if(x.isPointLight){const M=i.point[p];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(_),p++}else if(x.isHemisphereLight){const M=i.hemi[m];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(_),m++}}}return{setup:s,setupView:l,state:i}}function qs(e){const t=new Jg(e),n=[],i=[],r=[];function a(u){c.camera=u,n.length=0,i.length=0,r.length=0}function o(u){n.push(u)}function s(u){i.push(u)}function l(u){r.push(u)}function d(){t.setup(n)}function f(u){t.setupView(n,u)}const c={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:c,setupLights:d,setupLightsView:f,pushLight:o,pushShadow:s,pushLightProbeGrid:l}}function e0(e){let t=new WeakMap;function n(r,a=0){const o=t.get(r);let s;return o===void 0?(s=new qs(e),t.set(r,[s])):a>=o.length?(s=new qs(e),o.push(s)):s=o[a],s}function i(){t=new WeakMap}return{get:n,dispose:i}}const t0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n0=`uniform sampler2D shadow_pass;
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
}`,i0=[new xe(1,0,0),new xe(-1,0,0),new xe(0,1,0),new xe(0,-1,0),new xe(0,0,1),new xe(0,0,-1)],r0=[new xe(0,-1,0),new xe(0,-1,0),new xe(0,0,1),new xe(0,0,-1),new xe(0,-1,0),new xe(0,-1,0)],Ks=new je,Hi=new xe,pa=new xe;function a0(e,t,n){let i=new no;const r=new Pt,a=new Pt,o=new Rt,s=new nf,l=new rf,d={},f=n.maxTextureSize,c={[Ti]:Ht,[Ht]:Ti,[$t]:$t},u=new Cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:t0,fragmentShader:n0}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const b=new kt;b.setAttribute("position",new Kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new ft(b,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tr;let _=this.type;this.render=function(E,C,g){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Nl&&(rt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Tr);const S=e.getRenderTarget(),y=e.getActiveCubeFace(),L=e.getActiveMipmapLevel(),O=e.state;O.setBlending(kn),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const K=_!==this.type;K&&C.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(Z=>Z.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,Z=E.length;U<Z;U++){const k=E[U],W=k.shadow;if(W===void 0){rt("WebGLShadowMap:",k,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);const ee=W.getFrameExtents();r.multiply(ee),a.copy(W.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(a.x=Math.floor(f/ee.x),r.x=a.x*ee.x,W.mapSize.x=a.x),r.y>f&&(a.y=Math.floor(f/ee.y),r.y=a.y*ee.y,W.mapSize.y=a.y));const H=e.state.buffers.depth.getReversed();if(W.camera._reversedDepth=H,W.map===null||K===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===qi){if(k.isPointLight){rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new _n(r.x,r.y,{format:Ri,type:Fn,minFilter:It,magFilter:It,generateMipmaps:!1}),W.map.texture.name=k.name+".shadowMap",W.map.depthTexture=new zr(r.x,r.y,qn),W.map.depthTexture.name=k.name+".shadowMapDepth",W.map.depthTexture.format=wi,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Nn,W.map.depthTexture.magFilter=Nn}else k.isPointLight?(W.map=new fc(r.x),W.map.depthTexture=new af(r.x,oi)):(W.map=new _n(r.x,r.y),W.map.depthTexture=new zr(r.x,r.y,oi)),W.map.depthTexture.name=k.name+".shadowMap",W.map.depthTexture.format=wi,this.type===Tr?(W.map.depthTexture.compareFunction=H?io:ro,W.map.depthTexture.minFilter=It,W.map.depthTexture.magFilter=It):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Nn,W.map.depthTexture.magFilter=Nn);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==r.x||W.map.height!==r.y)&&W.map.setSize(r.x,r.y);const J=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();k.isPointLight!==!0&&W.updateMatrices(k,g);for(let Y=0;Y<J;Y++){const _e=W.getCamera(Y);if(k.isPointLight){const ie=W.camera,oe=W.matrix,re=k.distance||ie.far;re!==ie.far&&(ie.far=re,ie.updateProjectionMatrix()),Hi.setFromMatrixPosition(k.matrixWorld),ie.position.copy(Hi),pa.copy(ie.position),pa.add(i0[Y]),ie.up.copy(r0[Y]),ie.lookAt(pa),ie.updateMatrixWorld(),oe.makeTranslation(-Hi.x,-Hi.y,-Hi.z),Ks.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Ks,ie.coordinateSystem,ie.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)e.setRenderTarget(W.map,Y),e.clear();else{Y===0&&(e.setRenderTarget(W.map),e.clear());const ie=W.getViewport(Y);o.set(a.x*ie.x,a.y*ie.y,a.x*ie.z,a.y*ie.w),O.viewport(o)}i=W.getFrustum(Y),x(C,g,_e,k,this.type)}W.isPointLightShadow!==!0&&this.type===qi&&R(W,g),W.needsUpdate=!1}_=this.type,m.needsUpdate=!1,e.setRenderTarget(S,y,L)};function R(E,C){const g=t.update(A);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new _n(r.x,r.y,{format:Ri,type:Fn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,e.setRenderTarget(E.mapPass),e.clear(),e.renderBufferDirect(C,null,g,u,A,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,e.setRenderTarget(E.map),e.clear(),e.renderBufferDirect(C,null,g,p,A,null)}function w(E,C,g,S){let y=null;const L=g.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)y=L;else if(y=g.isPointLight===!0?l:s,e.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const O=y.uuid,K=C.uuid;let U=d[O];U===void 0&&(U={},d[O]=U);let Z=U[K];Z===void 0&&(Z=y.clone(),U[K]=Z,C.addEventListener("dispose",M)),y=Z}if(y.visible=C.visible,y.wireframe=C.wireframe,S===qi?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:c[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,g.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const O=e.properties.get(y);O.light=g}return y}function x(E,C,g,S,y){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===qi)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(g.matrixWorldInverse,E.matrixWorld);const K=t.update(E),U=E.material;if(Array.isArray(U)){const Z=K.groups;for(let k=0,W=Z.length;k<W;k++){const ee=Z[k],H=U[ee.materialIndex];if(H&&H.visible){const J=w(E,H,S,y);E.onBeforeShadow(e,E,C,g,K,J,ee),e.renderBufferDirect(g,null,K,J,E,ee),E.onAfterShadow(e,E,C,g,K,J,ee)}}}else if(U.visible){const Z=w(E,U,S,y);E.onBeforeShadow(e,E,C,g,K,Z,null),e.renderBufferDirect(g,null,K,Z,E,null),E.onAfterShadow(e,E,C,g,K,Z,null)}}const O=E.children;for(let K=0,U=O.length;K<U;K++)x(O[K],C,g,S,y)}function M(E){E.target.removeEventListener("dispose",M);for(const g in d){const S=d[g],y=E.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}function o0(e,t){function n(){let D=!1;const fe=new Rt;let j=null;const pe=new Rt(0,0,0,0);return{setMask:function(be){j!==be&&!D&&(e.colorMask(be,be,be,be),j=be)},setLocked:function(be){D=be},setClear:function(be,te,Le,Re,lt){lt===!0&&(be*=Re,te*=Re,Le*=Re),fe.set(be,te,Le,Re),pe.equals(fe)===!1&&(e.clearColor(be,te,Le,Re),pe.copy(fe))},reset:function(){D=!1,j=null,pe.set(-1,0,0,0)}}}function i(){let D=!1,fe=!1,j=null,pe=null,be=null;return{setReversed:function(te){if(fe!==te){const Le=t.get("EXT_clip_control");te?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),fe=te;const Re=be;be=null,this.setClear(Re)}},getReversed:function(){return fe},setTest:function(te){te?X(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(te){j!==te&&!D&&(e.depthMask(te),j=te)},setFunc:function(te){if(fe&&(te=Bf[te]),pe!==te){switch(te){case bf:e.depthFunc(e.NEVER);break;case vf:e.depthFunc(e.ALWAYS);break;case gf:e.depthFunc(e.LESS);break;case Vo:e.depthFunc(e.LEQUAL);break;case hf:e.depthFunc(e.EQUAL);break;case mf:e.depthFunc(e.GEQUAL);break;case _f:e.depthFunc(e.GREATER);break;case pf:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}pe=te}},setLocked:function(te){D=te},setClear:function(te){be!==te&&(be=te,fe&&(te=1-te),e.clearDepth(te))},reset:function(){D=!1,j=null,pe=null,be=null,fe=!1}}}function r(){let D=!1,fe=null,j=null,pe=null,be=null,te=null,Le=null,Re=null,lt=null;return{setTest:function(tt){D||(tt?X(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(tt){fe!==tt&&!D&&(e.stencilMask(tt),fe=tt)},setFunc:function(tt,Yt,gn){(j!==tt||pe!==Yt||be!==gn)&&(e.stencilFunc(tt,Yt,gn),j=tt,pe=Yt,be=gn)},setOp:function(tt,Yt,gn){(te!==tt||Le!==Yt||Re!==gn)&&(e.stencilOp(tt,Yt,gn),te=tt,Le=Yt,Re=gn)},setLocked:function(tt){D=tt},setClear:function(tt){lt!==tt&&(e.clearStencil(tt),lt=tt)},reset:function(){D=!1,fe=null,j=null,pe=null,be=null,te=null,Le=null,Re=null,lt=null}}}const a=new n,o=new i,s=new r,l=new WeakMap,d=new WeakMap;let f={},c={},u={},p=new WeakMap,b=[],A=null,m=!1,_=null,R=null,w=null,x=null,M=null,E=null,C=null,g=new ye(0,0,0),S=0,y=!1,L=null,O=null,K=null,U=null,Z=null;const k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,ee=0;const H=e.getParameter(e.VERSION);H.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(H)[1]),W=ee>=1):H.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),W=ee>=2);let J=null,Y={};const _e=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),oe=new Rt().fromArray(_e),re=new Rt().fromArray(ie);function ne(D,fe,j,pe){const be=new Uint8Array(4),te=e.createTexture();e.bindTexture(D,te),e.texParameteri(D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(D,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Le=0;Le<j;Le++)D===e.TEXTURE_3D||D===e.TEXTURE_2D_ARRAY?e.texImage3D(fe,0,e.RGBA,1,1,pe,0,e.RGBA,e.UNSIGNED_BYTE,be):e.texImage2D(fe+Le,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,be);return te}const N={};N[e.TEXTURE_2D]=ne(e.TEXTURE_2D,e.TEXTURE_2D,1),N[e.TEXTURE_CUBE_MAP]=ne(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),N[e.TEXTURE_2D_ARRAY]=ne(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),N[e.TEXTURE_3D]=ne(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),X(e.DEPTH_TEST),o.setFunc(Vo),Ne(!1),Ve(Wo),X(e.CULL_FACE),Oe(kn);function X(D){f[D]!==!0&&(e.enable(D),f[D]=!0)}function le(D){f[D]!==!1&&(e.disable(D),f[D]=!1)}function De(D,fe){return u[D]!==fe?(e.bindFramebuffer(D,fe),u[D]=fe,D===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=fe),D===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=fe),!0):!1}function Se(D,fe){let j=b,pe=!1;if(D){j=p.get(fe),j===void 0&&(j=[],p.set(fe,j));const be=D.textures;if(j.length!==be.length||j[0]!==e.COLOR_ATTACHMENT0){for(let te=0,Le=be.length;te<Le;te++)j[te]=e.COLOR_ATTACHMENT0+te;j.length=be.length,pe=!0}}else j[0]!==e.BACK&&(j[0]=e.BACK,pe=!0);pe&&e.drawBuffers(j)}function Ie(D){return A!==D?(e.useProgram(D),A=D,!0):!1}const Xe={[Bi]:e.FUNC_ADD,[Uu]:e.FUNC_SUBTRACT,[Du]:e.FUNC_REVERSE_SUBTRACT};Xe[Gf]=e.MIN,Xe[Hf]=e.MAX;const Ue={[Yu]:e.ZERO,[Ku]:e.ONE,[qu]:e.SRC_COLOR,[$u]:e.SRC_ALPHA,[Xu]:e.SRC_ALPHA_SATURATE,[Wu]:e.DST_COLOR,[Vu]:e.DST_ALPHA,[Hu]:e.ONE_MINUS_SRC_COLOR,[Gu]:e.ONE_MINUS_SRC_ALPHA,[Bu]:e.ONE_MINUS_DST_COLOR,[zu]:e.ONE_MINUS_DST_ALPHA,[Ou]:e.CONSTANT_COLOR,[Fu]:e.ONE_MINUS_CONSTANT_COLOR,[ku]:e.CONSTANT_ALPHA,[Nu]:e.ONE_MINUS_CONSTANT_ALPHA};function Oe(D,fe,j,pe,be,te,Le,Re,lt,tt){if(D===kn){m===!0&&(le(e.BLEND),m=!1);return}if(m===!1&&(X(e.BLEND),m=!0),D!==Ef){if(D!==_||tt!==y){if((R!==Bi||M!==Bi)&&(e.blendEquation(e.FUNC_ADD),R=Bi,M=Bi),tt)switch(D){case Ar:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case qo:e.blendFunc(e.ONE,e.ONE);break;case $o:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Xo:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:_t("WebGLState: Invalid blending: ",D);break}else switch(D){case Ar:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case qo:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case $o:_t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xo:_t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_t("WebGLState: Invalid blending: ",D);break}w=null,x=null,E=null,C=null,g.set(0,0,0),S=0,_=D,y=tt}return}be=be||fe,te=te||j,Le=Le||pe,(fe!==R||be!==M)&&(e.blendEquationSeparate(Xe[fe],Xe[be]),R=fe,M=be),(j!==w||pe!==x||te!==E||Le!==C)&&(e.blendFuncSeparate(Ue[j],Ue[pe],Ue[te],Ue[Le]),w=j,x=pe,E=te,C=Le),(Re.equals(g)===!1||lt!==S)&&(e.blendColor(Re.r,Re.g,Re.b,lt),g.copy(Re),S=lt),_=D,y=!1}function $e(D,fe){D.side===$t?le(e.CULL_FACE):X(e.CULL_FACE);let j=D.side===Ht;fe&&(j=!j),Ne(j),D.blending===Ar&&D.transparent===!1?Oe(kn):Oe(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),a.setMask(D.colorWrite);const pe=D.stencilWrite;s.setTest(pe),pe&&(s.setMask(D.stencilWriteMask),s.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),s.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),et(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?X(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(D){L!==D&&(D?e.frontFace(e.CW):e.frontFace(e.CCW),L=D)}function Ve(D){D!==xf?(X(e.CULL_FACE),D!==O&&(D===Wo?e.cullFace(e.BACK):D===Sf?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):le(e.CULL_FACE),O=D}function Ke(D){D!==K&&(W&&e.lineWidth(D),K=D)}function et(D,fe,j){D?(X(e.POLYGON_OFFSET_FILL),(U!==fe||Z!==j)&&(U=fe,Z=j,o.getReversed()&&(fe=-fe),e.polygonOffset(fe,j))):le(e.POLYGON_OFFSET_FILL)}function it(D){D?X(e.SCISSOR_TEST):le(e.SCISSOR_TEST)}function st(D){D===void 0&&(D=e.TEXTURE0+k-1),J!==D&&(e.activeTexture(D),J=D)}function I(D,fe,j){j===void 0&&(J===null?j=e.TEXTURE0+k-1:j=J);let pe=Y[j];pe===void 0&&(pe={type:void 0,texture:void 0},Y[j]=pe),(pe.type!==D||pe.texture!==fe)&&(J!==j&&(e.activeTexture(j),J=j),e.bindTexture(D,fe||N[D]),pe.type=D,pe.texture=fe)}function Et(){const D=Y[J];D!==void 0&&D.type!==void 0&&(e.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Ze(){try{e.compressedTexImage2D(...arguments)}catch(D){_t("WebGLState:",D)}}function T(){try{e.compressedTexImage3D(...arguments)}catch(D){_t("WebGLState:",D)}}function h(){try{e.texSubImage2D(...arguments)}catch(D){_t("WebGLState:",D)}}function F(){try{e.texSubImage3D(...arguments)}catch(D){_t("WebGLState:",D)}}function G(){try{e.compressedTexSubImage2D(...arguments)}catch(D){_t("WebGLState:",D)}}function $(){try{e.compressedTexSubImage3D(...arguments)}catch(D){_t("WebGLState:",D)}}function se(){try{e.texStorage2D(...arguments)}catch(D){_t("WebGLState:",D)}}function ce(){try{e.texStorage3D(...arguments)}catch(D){_t("WebGLState:",D)}}function q(){try{e.texImage2D(...arguments)}catch(D){_t("WebGLState:",D)}}function Q(){try{e.texImage3D(...arguments)}catch(D){_t("WebGLState:",D)}}function de(D){return c[D]!==void 0?c[D]:e.getParameter(D)}function Ce(D,fe){c[D]!==fe&&(e.pixelStorei(D,fe),c[D]=fe)}function me(D){oe.equals(D)===!1&&(e.scissor(D.x,D.y,D.z,D.w),oe.copy(D))}function ue(D){re.equals(D)===!1&&(e.viewport(D.x,D.y,D.z,D.w),re.copy(D))}function Pe(D,fe){let j=d.get(fe);j===void 0&&(j=new WeakMap,d.set(fe,j));let pe=j.get(D);pe===void 0&&(pe=e.getUniformBlockIndex(fe,D.name),j.set(D,pe))}function ke(D,fe){const pe=d.get(fe).get(D);l.get(fe)!==pe&&(e.uniformBlockBinding(fe,pe,D.__bindingPointIndex),l.set(fe,pe))}function ze(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),f={},c={},J=null,Y={},u={},p=new WeakMap,b=[],A=null,m=!1,_=null,R=null,w=null,x=null,M=null,E=null,C=null,g=new ye(0,0,0),S=0,y=!1,L=null,O=null,K=null,U=null,Z=null,oe.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:X,disable:le,bindFramebuffer:De,drawBuffers:Se,useProgram:Ie,setBlending:Oe,setMaterial:$e,setFlipSided:Ne,setCullFace:Ve,setLineWidth:Ke,setPolygonOffset:et,setScissorTest:it,activeTexture:st,bindTexture:I,unbindTexture:Et,compressedTexImage2D:Ze,compressedTexImage3D:T,texImage2D:q,texImage3D:Q,pixelStorei:Ce,getParameter:de,updateUBOMapping:Pe,uniformBlockBinding:ke,texStorage2D:se,texStorage3D:ce,texSubImage2D:h,texSubImage3D:F,compressedTexSubImage2D:G,compressedTexSubImage3D:$,scissor:me,viewport:ue,reset:ze}}function s0(e,t,n,i,r,a,o){const s=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Pt,f=new WeakMap,c=new Set;let u;const p=new WeakMap;let b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(T,h){return b?new OffscreenCanvas(T,h):Nf("canvas")}function m(T,h,F){let G=1;const $=Ze(T);if(($.width>F||$.height>F)&&(G=F/Math.max($.width,$.height)),G<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const se=Math.floor(G*$.width),ce=Math.floor(G*$.height);u===void 0&&(u=A(se,ce));const q=h?A(se,ce):u;return q.width=se,q.height=ce,q.getContext("2d").drawImage(T,0,0,se,ce),rt("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+se+"x"+ce+")."),q}else return"data"in T&&rt("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),T;return T}function _(T){return T.generateMipmaps}function R(T){e.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?e.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function x(T,h,F,G,$,se=!1){if(T!==null){if(e[T]!==void 0)return e[T];rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ce;G&&(ce=t.get("EXT_texture_norm16"),ce||rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=h;if(h===e.RED&&(F===e.FLOAT&&(q=e.R32F),F===e.HALF_FLOAT&&(q=e.R16F),F===e.UNSIGNED_BYTE&&(q=e.R8),F===e.UNSIGNED_SHORT&&ce&&(q=ce.R16_EXT),F===e.SHORT&&ce&&(q=ce.R16_SNORM_EXT)),h===e.RED_INTEGER&&(F===e.UNSIGNED_BYTE&&(q=e.R8UI),F===e.UNSIGNED_SHORT&&(q=e.R16UI),F===e.UNSIGNED_INT&&(q=e.R32UI),F===e.BYTE&&(q=e.R8I),F===e.SHORT&&(q=e.R16I),F===e.INT&&(q=e.R32I)),h===e.RG&&(F===e.FLOAT&&(q=e.RG32F),F===e.HALF_FLOAT&&(q=e.RG16F),F===e.UNSIGNED_BYTE&&(q=e.RG8),F===e.UNSIGNED_SHORT&&ce&&(q=ce.RG16_EXT),F===e.SHORT&&ce&&(q=ce.RG16_SNORM_EXT)),h===e.RG_INTEGER&&(F===e.UNSIGNED_BYTE&&(q=e.RG8UI),F===e.UNSIGNED_SHORT&&(q=e.RG16UI),F===e.UNSIGNED_INT&&(q=e.RG32UI),F===e.BYTE&&(q=e.RG8I),F===e.SHORT&&(q=e.RG16I),F===e.INT&&(q=e.RG32I)),h===e.RGB_INTEGER&&(F===e.UNSIGNED_BYTE&&(q=e.RGB8UI),F===e.UNSIGNED_SHORT&&(q=e.RGB16UI),F===e.UNSIGNED_INT&&(q=e.RGB32UI),F===e.BYTE&&(q=e.RGB8I),F===e.SHORT&&(q=e.RGB16I),F===e.INT&&(q=e.RGB32I)),h===e.RGBA_INTEGER&&(F===e.UNSIGNED_BYTE&&(q=e.RGBA8UI),F===e.UNSIGNED_SHORT&&(q=e.RGBA16UI),F===e.UNSIGNED_INT&&(q=e.RGBA32UI),F===e.BYTE&&(q=e.RGBA8I),F===e.SHORT&&(q=e.RGBA16I),F===e.INT&&(q=e.RGBA32I)),h===e.RGB&&(F===e.UNSIGNED_SHORT&&ce&&(q=ce.RGB16_EXT),F===e.SHORT&&ce&&(q=ce.RGB16_SNORM_EXT),F===e.UNSIGNED_INT_5_9_9_9_REV&&(q=e.RGB9_E5),F===e.UNSIGNED_INT_10F_11F_11F_REV&&(q=e.R11F_G11F_B10F)),h===e.RGBA){const Q=se?$l:Je.getTransfer($);F===e.FLOAT&&(q=e.RGBA32F),F===e.HALF_FLOAT&&(q=e.RGBA16F),F===e.UNSIGNED_BYTE&&(q=Q===dt?e.SRGB8_ALPHA8:e.RGBA8),F===e.UNSIGNED_SHORT&&ce&&(q=ce.RGBA16_EXT),F===e.SHORT&&ce&&(q=ce.RGBA16_SNORM_EXT),F===e.UNSIGNED_SHORT_4_4_4_4&&(q=e.RGBA4),F===e.UNSIGNED_SHORT_5_5_5_1&&(q=e.RGB5_A1)}return(q===e.R16F||q===e.R32F||q===e.RG16F||q===e.RG32F||q===e.RGBA16F||q===e.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function M(T,h){let F;return T?h===null||h===oi||h===tr?F=e.DEPTH24_STENCIL8:h===qn?F=e.DEPTH32F_STENCIL8:h===Br&&(F=e.DEPTH24_STENCIL8,rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):h===null||h===oi||h===tr?F=e.DEPTH_COMPONENT24:h===qn?F=e.DEPTH_COMPONENT32F:h===Br&&(F=e.DEPTH_COMPONENT16),F}function E(T,h){return _(T)===!0||T.isFramebufferTexture&&T.minFilter!==Nn&&T.minFilter!==It?Math.log2(Math.max(h.width,h.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?h.mipmaps.length:1}function C(T){const h=T.target;h.removeEventListener("dispose",C),S(h),h.isVideoTexture&&f.delete(h),h.isHTMLTexture&&c.delete(h)}function g(T){const h=T.target;h.removeEventListener("dispose",g),L(h)}function S(T){const h=i.get(T);if(h.__webglInit===void 0)return;const F=T.source,G=p.get(F);if(G){const $=G[h.__cacheKey];$.usedTimes--,$.usedTimes===0&&y(T),Object.keys(G).length===0&&p.delete(F)}i.remove(T)}function y(T){const h=i.get(T);e.deleteTexture(h.__webglTexture);const F=T.source,G=p.get(F);delete G[h.__cacheKey],o.memory.textures--}function L(T){const h=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(h.__webglFramebuffer[G]))for(let $=0;$<h.__webglFramebuffer[G].length;$++)e.deleteFramebuffer(h.__webglFramebuffer[G][$]);else e.deleteFramebuffer(h.__webglFramebuffer[G]);h.__webglDepthbuffer&&e.deleteRenderbuffer(h.__webglDepthbuffer[G])}else{if(Array.isArray(h.__webglFramebuffer))for(let G=0;G<h.__webglFramebuffer.length;G++)e.deleteFramebuffer(h.__webglFramebuffer[G]);else e.deleteFramebuffer(h.__webglFramebuffer);if(h.__webglDepthbuffer&&e.deleteRenderbuffer(h.__webglDepthbuffer),h.__webglMultisampledFramebuffer&&e.deleteFramebuffer(h.__webglMultisampledFramebuffer),h.__webglColorRenderbuffer)for(let G=0;G<h.__webglColorRenderbuffer.length;G++)h.__webglColorRenderbuffer[G]&&e.deleteRenderbuffer(h.__webglColorRenderbuffer[G]);h.__webglDepthRenderbuffer&&e.deleteRenderbuffer(h.__webglDepthRenderbuffer)}const F=T.textures;for(let G=0,$=F.length;G<$;G++){const se=i.get(F[G]);se.__webglTexture&&(e.deleteTexture(se.__webglTexture),o.memory.textures--),i.remove(F[G])}i.remove(T)}let O=0;function K(){O=0}function U(){return O}function Z(T){O=T}function k(){const T=O;return T>=r.maxTextures&&rt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+r.maxTextures),O+=1,T}function W(T){const h=[];return h.push(T.wrapS),h.push(T.wrapT),h.push(T.wrapR||0),h.push(T.magFilter),h.push(T.minFilter),h.push(T.anisotropy),h.push(T.internalFormat),h.push(T.format),h.push(T.type),h.push(T.generateMipmaps),h.push(T.premultiplyAlpha),h.push(T.flipY),h.push(T.unpackAlignment),h.push(T.colorSpace),h.join()}function ee(T,h){const F=i.get(T);if(T.isVideoTexture&&I(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&F.__version!==T.version){const G=T.image;if(G===null)rt("WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)rt("WebGLRenderer: Texture marked for update but image is incomplete");else{le(F,T,h);return}}else T.isExternalTexture&&(F.__webglTexture=T.sourceTexture?T.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,F.__webglTexture,e.TEXTURE0+h)}function H(T,h){const F=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){le(F,T,h);return}else T.isExternalTexture&&(F.__webglTexture=T.sourceTexture?T.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,F.__webglTexture,e.TEXTURE0+h)}function J(T,h){const F=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){le(F,T,h);return}n.bindTexture(e.TEXTURE_3D,F.__webglTexture,e.TEXTURE0+h)}function Y(T,h){const F=i.get(T);if(T.isCubeDepthTexture!==!0&&T.version>0&&F.__version!==T.version){De(F,T,h);return}n.bindTexture(e.TEXTURE_CUBE_MAP,F.__webglTexture,e.TEXTURE0+h)}const _e={[yi]:e.REPEAT,[Ai]:e.CLAMP_TO_EDGE,[Dl]:e.MIRRORED_REPEAT},ie={[Nn]:e.NEAREST,[Ul]:e.NEAREST_MIPMAP_NEAREST,[$i]:e.NEAREST_MIPMAP_LINEAR,[It]:e.LINEAR,[Mr]:e.LINEAR_MIPMAP_NEAREST,[Un]:e.LINEAR_MIPMAP_LINEAR},oe={[tf]:e.NEVER,[ef]:e.ALWAYS,[Ju]:e.LESS,[ro]:e.LEQUAL,[Qu]:e.EQUAL,[io]:e.GEQUAL,[Zu]:e.GREATER,[ju]:e.NOTEQUAL};function re(T,h){if(h.type===qn&&t.has("OES_texture_float_linear")===!1&&(h.magFilter===It||h.magFilter===Mr||h.magFilter===$i||h.magFilter===Un||h.minFilter===It||h.minFilter===Mr||h.minFilter===$i||h.minFilter===Un)&&rt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(T,e.TEXTURE_WRAP_S,_e[h.wrapS]),e.texParameteri(T,e.TEXTURE_WRAP_T,_e[h.wrapT]),(T===e.TEXTURE_3D||T===e.TEXTURE_2D_ARRAY)&&e.texParameteri(T,e.TEXTURE_WRAP_R,_e[h.wrapR]),e.texParameteri(T,e.TEXTURE_MAG_FILTER,ie[h.magFilter]),e.texParameteri(T,e.TEXTURE_MIN_FILTER,ie[h.minFilter]),h.compareFunction&&(e.texParameteri(T,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(T,e.TEXTURE_COMPARE_FUNC,oe[h.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(h.magFilter===Nn||h.minFilter!==$i&&h.minFilter!==Un||h.type===qn&&t.has("OES_texture_float_linear")===!1)return;if(h.anisotropy>1||i.get(h).__currentAnisotropy){const F=t.get("EXT_texture_filter_anisotropic");e.texParameterf(T,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(h.anisotropy,r.getMaxAnisotropy())),i.get(h).__currentAnisotropy=h.anisotropy}}}function ne(T,h){let F=!1;T.__webglInit===void 0&&(T.__webglInit=!0,h.addEventListener("dispose",C));const G=h.source;let $=p.get(G);$===void 0&&($={},p.set(G,$));const se=W(h);if(se!==T.__cacheKey){$[se]===void 0&&($[se]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,F=!0),$[se].usedTimes++;const ce=$[T.__cacheKey];ce!==void 0&&($[T.__cacheKey].usedTimes--,ce.usedTimes===0&&y(h)),T.__cacheKey=se,T.__webglTexture=$[se].texture}return F}function N(T,h,F){return Math.floor(Math.floor(T/F)/h)}function X(T,h,F,G){const se=T.updateRanges;if(se.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,h.width,h.height,F,G,h.data);else{se.sort((Ce,me)=>Ce.start-me.start);let ce=0;for(let Ce=1;Ce<se.length;Ce++){const me=se[ce],ue=se[Ce],Pe=me.start+me.count,ke=N(ue.start,h.width,4),ze=N(me.start,h.width,4);ue.start<=Pe+1&&ke===ze&&N(ue.start+ue.count-1,h.width,4)===ke?me.count=Math.max(me.count,ue.start+ue.count-me.start):(++ce,se[ce]=ue)}se.length=ce+1;const q=n.getParameter(e.UNPACK_ROW_LENGTH),Q=n.getParameter(e.UNPACK_SKIP_PIXELS),de=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,h.width);for(let Ce=0,me=se.length;Ce<me;Ce++){const ue=se[Ce],Pe=Math.floor(ue.start/4),ke=Math.ceil(ue.count/4),ze=Pe%h.width,D=Math.floor(Pe/h.width),fe=ke,j=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,ze),n.pixelStorei(e.UNPACK_SKIP_ROWS,D),n.texSubImage2D(e.TEXTURE_2D,0,ze,D,fe,j,F,G,h.data)}T.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,q),n.pixelStorei(e.UNPACK_SKIP_PIXELS,Q),n.pixelStorei(e.UNPACK_SKIP_ROWS,de)}}function le(T,h,F){let G=e.TEXTURE_2D;(h.isDataArrayTexture||h.isCompressedArrayTexture)&&(G=e.TEXTURE_2D_ARRAY),h.isData3DTexture&&(G=e.TEXTURE_3D);const $=ne(T,h),se=h.source;n.bindTexture(G,T.__webglTexture,e.TEXTURE0+F);const ce=i.get(se);if(se.version!==ce.__version||$===!0){if(n.activeTexture(e.TEXTURE0+F),(typeof ImageBitmap<"u"&&h.image instanceof ImageBitmap)===!1){const j=Je.getPrimaries(Je.workingColorSpace),pe=h.colorSpace===mi?null:Je.getPrimaries(h.colorSpace),be=h.colorSpace===mi||j===pe?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,h.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,be)}n.pixelStorei(e.UNPACK_ALIGNMENT,h.unpackAlignment);let Q=m(h.image,!1,r.maxTextureSize);Q=Et(h,Q);const de=a.convert(h.format,h.colorSpace),Ce=a.convert(h.type);let me=x(h.internalFormat,de,Ce,h.normalized,h.colorSpace,h.isVideoTexture);re(G,h);let ue;const Pe=h.mipmaps,ke=h.isVideoTexture!==!0,ze=ce.__version===void 0||$===!0,D=se.dataReady,fe=E(h,Q);if(h.isDepthTexture)me=M(h.format===hi,h.type),ze&&(ke?n.texStorage2D(e.TEXTURE_2D,1,me,Q.width,Q.height):n.texImage2D(e.TEXTURE_2D,0,me,Q.width,Q.height,0,de,Ce,null));else if(h.isDataTexture)if(Pe.length>0){ke&&ze&&n.texStorage2D(e.TEXTURE_2D,fe,me,Pe[0].width,Pe[0].height);for(let j=0,pe=Pe.length;j<pe;j++)ue=Pe[j],ke?D&&n.texSubImage2D(e.TEXTURE_2D,j,0,0,ue.width,ue.height,de,Ce,ue.data):n.texImage2D(e.TEXTURE_2D,j,me,ue.width,ue.height,0,de,Ce,ue.data);h.generateMipmaps=!1}else ke?(ze&&n.texStorage2D(e.TEXTURE_2D,fe,me,Q.width,Q.height),D&&X(h,Q,de,Ce)):n.texImage2D(e.TEXTURE_2D,0,me,Q.width,Q.height,0,de,Ce,Q.data);else if(h.isCompressedTexture)if(h.isCompressedArrayTexture){ke&&ze&&n.texStorage3D(e.TEXTURE_2D_ARRAY,fe,me,Pe[0].width,Pe[0].height,Q.depth);for(let j=0,pe=Pe.length;j<pe;j++)if(ue=Pe[j],h.format!==fn)if(de!==null)if(ke){if(D)if(h.layerUpdates.size>0){const be=Es(ue.width,ue.height,h.format,h.type);for(const te of h.layerUpdates){const Le=ue.data.subarray(te*be/ue.data.BYTES_PER_ELEMENT,(te+1)*be/ue.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,j,0,0,te,ue.width,ue.height,1,de,Le)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,j,0,0,0,ue.width,ue.height,Q.depth,de,ue.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,j,me,ue.width,ue.height,Q.depth,0,ue.data,0,0);else rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ke?D&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,j,0,0,0,ue.width,ue.height,Q.depth,de,Ce,ue.data):n.texImage3D(e.TEXTURE_2D_ARRAY,j,me,ue.width,ue.height,Q.depth,0,de,Ce,ue.data);h.layerUpdates.size>0&&h.clearLayerUpdates()}else{ke&&ze&&n.texStorage2D(e.TEXTURE_2D,fe,me,Pe[0].width,Pe[0].height);for(let j=0,pe=Pe.length;j<pe;j++)ue=Pe[j],h.format!==fn?de!==null?ke?D&&n.compressedTexSubImage2D(e.TEXTURE_2D,j,0,0,ue.width,ue.height,de,ue.data):n.compressedTexImage2D(e.TEXTURE_2D,j,me,ue.width,ue.height,0,ue.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?D&&n.texSubImage2D(e.TEXTURE_2D,j,0,0,ue.width,ue.height,de,Ce,ue.data):n.texImage2D(e.TEXTURE_2D,j,me,ue.width,ue.height,0,de,Ce,ue.data)}else if(h.isDataArrayTexture)if(ke){if(ze&&n.texStorage3D(e.TEXTURE_2D_ARRAY,fe,me,Q.width,Q.height,Q.depth),D)if(h.layerUpdates.size>0){const j=Es(Q.width,Q.height,h.format,h.type);for(const pe of h.layerUpdates){const be=Q.data.subarray(pe*j/Q.data.BYTES_PER_ELEMENT,(pe+1)*j/Q.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,pe,Q.width,Q.height,1,de,Ce,be)}h.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,de,Ce,Q.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,me,Q.width,Q.height,Q.depth,0,de,Ce,Q.data);else if(h.isData3DTexture)ke?(ze&&n.texStorage3D(e.TEXTURE_3D,fe,me,Q.width,Q.height,Q.depth),D&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,de,Ce,Q.data)):n.texImage3D(e.TEXTURE_3D,0,me,Q.width,Q.height,Q.depth,0,de,Ce,Q.data);else if(h.isFramebufferTexture){if(ze)if(ke)n.texStorage2D(e.TEXTURE_2D,fe,me,Q.width,Q.height);else{let j=Q.width,pe=Q.height;for(let be=0;be<fe;be++)n.texImage2D(e.TEXTURE_2D,be,me,j,pe,0,de,Ce,null),j>>=1,pe>>=1}}else if(h.isHTMLTexture){if("texElementImage2D"in e){const j=e.canvas;if(j.hasAttribute("layoutsubtree")||j.setAttribute("layoutsubtree","true"),Q.parentNode!==j){j.appendChild(Q),c.add(h),j.onpaint=pe=>{const be=pe.changedElements;for(const te of c)be.includes(te.image)&&(te.needsUpdate=!0)},j.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,Q);else{const be=e.RGBA,te=e.RGBA,Le=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,be,te,Le,Q)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(Pe.length>0){if(ke&&ze){const j=Ze(Pe[0]);n.texStorage2D(e.TEXTURE_2D,fe,me,j.width,j.height)}for(let j=0,pe=Pe.length;j<pe;j++)ue=Pe[j],ke?D&&n.texSubImage2D(e.TEXTURE_2D,j,0,0,de,Ce,ue):n.texImage2D(e.TEXTURE_2D,j,me,de,Ce,ue);h.generateMipmaps=!1}else if(ke){if(ze){const j=Ze(Q);n.texStorage2D(e.TEXTURE_2D,fe,me,j.width,j.height)}D&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,de,Ce,Q)}else n.texImage2D(e.TEXTURE_2D,0,me,de,Ce,Q);_(h)&&R(G),ce.__version=se.version,h.onUpdate&&h.onUpdate(h)}T.__version=h.version}function De(T,h,F){if(h.image.length!==6)return;const G=ne(T,h),$=h.source;n.bindTexture(e.TEXTURE_CUBE_MAP,T.__webglTexture,e.TEXTURE0+F);const se=i.get($);if($.version!==se.__version||G===!0){n.activeTexture(e.TEXTURE0+F);const ce=Je.getPrimaries(Je.workingColorSpace),q=h.colorSpace===mi?null:Je.getPrimaries(h.colorSpace),Q=h.colorSpace===mi||ce===q?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,h.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,h.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);const de=h.isCompressedTexture||h.image[0].isCompressedTexture,Ce=h.image[0]&&h.image[0].isDataTexture,me=[];for(let te=0;te<6;te++)!de&&!Ce?me[te]=m(h.image[te],!0,r.maxCubemapSize):me[te]=Ce?h.image[te].image:h.image[te],me[te]=Et(h,me[te]);const ue=me[0],Pe=a.convert(h.format,h.colorSpace),ke=a.convert(h.type),ze=x(h.internalFormat,Pe,ke,h.normalized,h.colorSpace),D=h.isVideoTexture!==!0,fe=se.__version===void 0||G===!0,j=$.dataReady;let pe=E(h,ue);re(e.TEXTURE_CUBE_MAP,h);let be;if(de){D&&fe&&n.texStorage2D(e.TEXTURE_CUBE_MAP,pe,ze,ue.width,ue.height);for(let te=0;te<6;te++){be=me[te].mipmaps;for(let Le=0;Le<be.length;Le++){const Re=be[Le];h.format!==fn?Pe!==null?D?j&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,Le,0,0,Re.width,Re.height,Pe,Re.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,Le,ze,Re.width,Re.height,0,Re.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?j&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,Le,0,0,Re.width,Re.height,Pe,ke,Re.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,Le,ze,Re.width,Re.height,0,Pe,ke,Re.data)}}}else{if(be=h.mipmaps,D&&fe){be.length>0&&pe++;const te=Ze(me[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,pe,ze,te.width,te.height)}for(let te=0;te<6;te++)if(Ce){D?j&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,me[te].width,me[te].height,Pe,ke,me[te].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,ze,me[te].width,me[te].height,0,Pe,ke,me[te].data);for(let Le=0;Le<be.length;Le++){const lt=be[Le].image[te].image;D?j&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,Le+1,0,0,lt.width,lt.height,Pe,ke,lt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,Le+1,ze,lt.width,lt.height,0,Pe,ke,lt.data)}}else{D?j&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Pe,ke,me[te]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,ze,Pe,ke,me[te]);for(let Le=0;Le<be.length;Le++){const Re=be[Le];D?j&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,Le+1,0,0,Pe,ke,Re.image[te]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,Le+1,ze,Pe,ke,Re.image[te])}}}_(h)&&R(e.TEXTURE_CUBE_MAP),se.__version=$.version,h.onUpdate&&h.onUpdate(h)}T.__version=h.version}function Se(T,h,F,G,$,se){const ce=a.convert(F.format,F.colorSpace),q=a.convert(F.type),Q=x(F.internalFormat,ce,q,F.normalized,F.colorSpace),de=i.get(h),Ce=i.get(F);if(Ce.__renderTarget=h,!de.__hasExternalTextures){const me=Math.max(1,h.width>>se),ue=Math.max(1,h.height>>se);$===e.TEXTURE_3D||$===e.TEXTURE_2D_ARRAY?n.texImage3D($,se,Q,me,ue,h.depth,0,ce,q,null):n.texImage2D($,se,Q,me,ue,0,ce,q,null)}n.bindFramebuffer(e.FRAMEBUFFER,T),st(h)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,G,$,Ce.__webglTexture,0,it(h)):($===e.TEXTURE_2D||$>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,G,$,Ce.__webglTexture,se),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ie(T,h,F){if(e.bindRenderbuffer(e.RENDERBUFFER,T),h.depthBuffer){const G=h.depthTexture,$=G&&G.isDepthTexture?G.type:null,se=M(h.stencilBuffer,$),ce=h.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;st(h)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,it(h),se,h.width,h.height):F?e.renderbufferStorageMultisample(e.RENDERBUFFER,it(h),se,h.width,h.height):e.renderbufferStorage(e.RENDERBUFFER,se,h.width,h.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ce,e.RENDERBUFFER,T)}else{const G=h.textures;for(let $=0;$<G.length;$++){const se=G[$],ce=a.convert(se.format,se.colorSpace),q=a.convert(se.type),Q=x(se.internalFormat,ce,q,se.normalized,se.colorSpace);st(h)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,it(h),Q,h.width,h.height):F?e.renderbufferStorageMultisample(e.RENDERBUFFER,it(h),Q,h.width,h.height):e.renderbufferStorage(e.RENDERBUFFER,Q,h.width,h.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Xe(T,h,F){const G=h.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,T),!(h.depthTexture&&h.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const $=i.get(h.depthTexture);if($.__renderTarget=h,(!$.__webglTexture||h.depthTexture.image.width!==h.width||h.depthTexture.image.height!==h.height)&&(h.depthTexture.image.width=h.width,h.depthTexture.image.height=h.height,h.depthTexture.needsUpdate=!0),G){if($.__webglInit===void 0&&($.__webglInit=!0,h.depthTexture.addEventListener("dispose",C)),$.__webglTexture===void 0){$.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,$.__webglTexture),re(e.TEXTURE_CUBE_MAP,h.depthTexture);const de=a.convert(h.depthTexture.format),Ce=a.convert(h.depthTexture.type);let me;h.depthTexture.format===wi?me=e.DEPTH_COMPONENT24:h.depthTexture.format===hi&&(me=e.DEPTH24_STENCIL8);for(let ue=0;ue<6;ue++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,me,h.width,h.height,0,de,Ce,null)}}else ee(h.depthTexture,0);const se=$.__webglTexture,ce=it(h),q=G?e.TEXTURE_CUBE_MAP_POSITIVE_X+F:e.TEXTURE_2D,Q=h.depthTexture.format===hi?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(h.depthTexture.format===wi)st(h)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Q,q,se,0,ce):e.framebufferTexture2D(e.FRAMEBUFFER,Q,q,se,0);else if(h.depthTexture.format===hi)st(h)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Q,q,se,0,ce):e.framebufferTexture2D(e.FRAMEBUFFER,Q,q,se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ue(T){const h=i.get(T),F=T.isWebGLCubeRenderTarget===!0;if(h.__boundDepthTexture!==T.depthTexture){const G=T.depthTexture;if(h.__depthDisposeCallback&&h.__depthDisposeCallback(),G){const $=()=>{delete h.__boundDepthTexture,delete h.__depthDisposeCallback,G.removeEventListener("dispose",$)};G.addEventListener("dispose",$),h.__depthDisposeCallback=$}h.__boundDepthTexture=G}if(T.depthTexture&&!h.__autoAllocateDepthBuffer)if(F)for(let G=0;G<6;G++)Xe(h.__webglFramebuffer[G],T,G);else{const G=T.texture.mipmaps;G&&G.length>0?Xe(h.__webglFramebuffer[0],T,0):Xe(h.__webglFramebuffer,T,0)}else if(F){h.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(n.bindFramebuffer(e.FRAMEBUFFER,h.__webglFramebuffer[G]),h.__webglDepthbuffer[G]===void 0)h.__webglDepthbuffer[G]=e.createRenderbuffer(),Ie(h.__webglDepthbuffer[G],T,!1);else{const $=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,se=h.__webglDepthbuffer[G];e.bindRenderbuffer(e.RENDERBUFFER,se),e.framebufferRenderbuffer(e.FRAMEBUFFER,$,e.RENDERBUFFER,se)}}else{const G=T.texture.mipmaps;if(G&&G.length>0?n.bindFramebuffer(e.FRAMEBUFFER,h.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,h.__webglFramebuffer),h.__webglDepthbuffer===void 0)h.__webglDepthbuffer=e.createRenderbuffer(),Ie(h.__webglDepthbuffer,T,!1);else{const $=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,se=h.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,se),e.framebufferRenderbuffer(e.FRAMEBUFFER,$,e.RENDERBUFFER,se)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Oe(T,h,F){const G=i.get(T);h!==void 0&&Se(G.__webglFramebuffer,T,T.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),F!==void 0&&Ue(T)}function $e(T){const h=T.texture,F=i.get(T),G=i.get(h);T.addEventListener("dispose",g);const $=T.textures,se=T.isWebGLCubeRenderTarget===!0,ce=$.length>1;if(ce||(G.__webglTexture===void 0&&(G.__webglTexture=e.createTexture()),G.__version=h.version,o.memory.textures++),se){F.__webglFramebuffer=[];for(let q=0;q<6;q++)if(h.mipmaps&&h.mipmaps.length>0){F.__webglFramebuffer[q]=[];for(let Q=0;Q<h.mipmaps.length;Q++)F.__webglFramebuffer[q][Q]=e.createFramebuffer()}else F.__webglFramebuffer[q]=e.createFramebuffer()}else{if(h.mipmaps&&h.mipmaps.length>0){F.__webglFramebuffer=[];for(let q=0;q<h.mipmaps.length;q++)F.__webglFramebuffer[q]=e.createFramebuffer()}else F.__webglFramebuffer=e.createFramebuffer();if(ce)for(let q=0,Q=$.length;q<Q;q++){const de=i.get($[q]);de.__webglTexture===void 0&&(de.__webglTexture=e.createTexture(),o.memory.textures++)}if(T.samples>0&&st(T)===!1){F.__webglMultisampledFramebuffer=e.createFramebuffer(),F.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let q=0;q<$.length;q++){const Q=$[q];F.__webglColorRenderbuffer[q]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,F.__webglColorRenderbuffer[q]);const de=a.convert(Q.format,Q.colorSpace),Ce=a.convert(Q.type),me=x(Q.internalFormat,de,Ce,Q.normalized,Q.colorSpace,T.isXRRenderTarget===!0),ue=it(T);e.renderbufferStorageMultisample(e.RENDERBUFFER,ue,me,T.width,T.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+q,e.RENDERBUFFER,F.__webglColorRenderbuffer[q])}e.bindRenderbuffer(e.RENDERBUFFER,null),T.depthBuffer&&(F.__webglDepthRenderbuffer=e.createRenderbuffer(),Ie(F.__webglDepthRenderbuffer,T,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(se){n.bindTexture(e.TEXTURE_CUBE_MAP,G.__webglTexture),re(e.TEXTURE_CUBE_MAP,h);for(let q=0;q<6;q++)if(h.mipmaps&&h.mipmaps.length>0)for(let Q=0;Q<h.mipmaps.length;Q++)Se(F.__webglFramebuffer[q][Q],T,h,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+q,Q);else Se(F.__webglFramebuffer[q],T,h,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);_(h)&&R(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(ce){for(let q=0,Q=$.length;q<Q;q++){const de=$[q],Ce=i.get(de);let me=e.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(me=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(me,Ce.__webglTexture),re(me,de),Se(F.__webglFramebuffer,T,de,e.COLOR_ATTACHMENT0+q,me,0),_(de)&&R(me)}n.unbindTexture()}else{let q=e.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(q=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(q,G.__webglTexture),re(q,h),h.mipmaps&&h.mipmaps.length>0)for(let Q=0;Q<h.mipmaps.length;Q++)Se(F.__webglFramebuffer[Q],T,h,e.COLOR_ATTACHMENT0,q,Q);else Se(F.__webglFramebuffer,T,h,e.COLOR_ATTACHMENT0,q,0);_(h)&&R(q),n.unbindTexture()}T.depthBuffer&&Ue(T)}function Ne(T){const h=T.textures;for(let F=0,G=h.length;F<G;F++){const $=h[F];if(_($)){const se=w(T),ce=i.get($).__webglTexture;n.bindTexture(se,ce),R(se),n.unbindTexture()}}}const Ve=[],Ke=[];function et(T){if(T.samples>0){if(st(T)===!1){const h=T.textures,F=T.width,G=T.height;let $=e.COLOR_BUFFER_BIT;const se=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ce=i.get(T),q=h.length>1;if(q)for(let de=0;de<h.length;de++)n.bindFramebuffer(e.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,ce.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer);const Q=T.texture.mipmaps;Q&&Q.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let de=0;de<h.length;de++){if(T.resolveDepthBuffer&&(T.depthBuffer&&($|=e.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&($|=e.STENCIL_BUFFER_BIT)),q){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ce.__webglColorRenderbuffer[de]);const Ce=i.get(h[de]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Ce,0)}e.blitFramebuffer(0,0,F,G,0,0,F,G,$,e.NEAREST),l===!0&&(Ve.length=0,Ke.length=0,Ve.push(e.COLOR_ATTACHMENT0+de),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&(Ve.push(se),Ke.push(se),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Ke)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ve))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),q)for(let de=0;de<h.length;de++){n.bindFramebuffer(e.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.RENDERBUFFER,ce.__webglColorRenderbuffer[de]);const Ce=i.get(h[de]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,ce.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.TEXTURE_2D,Ce,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){const h=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[h])}}}function it(T){return Math.min(r.maxSamples,T.samples)}function st(T){const h=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&h.__useRenderToTexture!==!1}function I(T){const h=o.render.frame;f.get(T)!==h&&(f.set(T,h),T.update())}function Et(T,h){const F=T.colorSpace,G=T.format,$=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||F!==mn&&F!==mi&&(Je.getTransfer(F)===dt?(G!==fn||$!==An)&&rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):_t("WebGLTextures: Unsupported texture color space:",F)),h}function Ze(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(d.width=T.naturalWidth||T.width,d.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(d.width=T.displayWidth,d.height=T.displayHeight):(d.width=T.width,d.height=T.height),d}this.allocateTextureUnit=k,this.resetTextureUnits=K,this.getTextureUnits=U,this.setTextureUnits=Z,this.setTexture2D=ee,this.setTexture2DArray=H,this.setTexture3D=J,this.setTextureCube=Y,this.rebindTextures=Oe,this.setupRenderTarget=$e,this.updateRenderTargetMipmap=Ne,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=st,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function l0(e,t){function n(i,r=mi){let a;const o=Je.getTransfer(r);if(i===An)return e.UNSIGNED_BYTE;if(i===zl)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Bl)return e.UNSIGNED_SHORT_5_5_5_1;if(i===yf)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Rf)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===wf)return e.BYTE;if(i===Cf)return e.SHORT;if(i===Br)return e.UNSIGNED_SHORT;if(i===Wl)return e.INT;if(i===oi)return e.UNSIGNED_INT;if(i===qn)return e.FLOAT;if(i===Fn)return e.HALF_FLOAT;if(i===Pf)return e.ALPHA;if(i===Lf)return e.RGB;if(i===fn)return e.RGBA;if(i===wi)return e.DEPTH_COMPONENT;if(i===hi)return e.DEPTH_STENCIL;if(i===If)return e.RED;if(i===Ol)return e.RED_INTEGER;if(i===Ri)return e.RG;if(i===Fl)return e.RG_INTEGER;if(i===kl)return e.RGBA_INTEGER;if(i===yr||i===ia||i===Rr||i===wr)if(o===dt)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===yr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ia)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Rr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===yr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ia)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Rr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Yo||i===jo||i===Zo||i===Qo)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Yo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===jo)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Zo)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Qo)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Pa||i===Jo||i===es||i===ts||i===ns||i===La||i===is)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Pa||i===Jo)return o===dt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===es)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===ts)return a.COMPRESSED_R11_EAC;if(i===ns)return a.COMPRESSED_SIGNED_R11_EAC;if(i===La)return a.COMPRESSED_RG11_EAC;if(i===is)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===rs||i===as||i===os||i===ss||i===ls||i===cs||i===ds||i===us||i===fs||i===ps||i===_s||i===ms||i===hs||i===gs)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===rs)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===as)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===os)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ss)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ls)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===cs)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ds)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===us)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===fs)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ps)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===_s)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ms)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===hs)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===gs)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===vs||i===Ia||i===Da)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===vs)return o===dt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ia)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Da)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===bs||i===xs||i===Ua||i===Ss)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===bs)return a.COMPRESSED_RED_RGTC1_EXT;if(i===xs)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ua)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ss)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===tr?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}const c0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,d0=`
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

}`;class u0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){const i=new Vl(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,i=new Cn({vertexShader:c0,fragmentShader:d0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new ft(new dr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class f0 extends sf{constructor(t,n){super();const i=this;let r=null,a=1,o=null,s="local-floor",l=1,d=null,f=null,c=null,u=null,p=null,b=null;const A=typeof XRWebGLBinding<"u",m=new u0,_={},R=n.getContextAttributes();let w=null,x=null;const M=[],E=[],C=new Pt;let g=null,S=null;const y=new ri;y.viewport=new Rt;const L=new ri;L.viewport=new Rt;const O=[y,L],K=new lf;let U=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let X=M[N];return X===void 0&&(X=new na,M[N]=X),X.getTargetRaySpace()},this.getControllerGrip=function(N){let X=M[N];return X===void 0&&(X=new na,M[N]=X),X.getGripSpace()},this.getHand=function(N){let X=M[N];return X===void 0&&(X=new na,M[N]=X),X.getHandSpace()};function k(N){const X=E.indexOf(N.inputSource);if(X===-1)return;const le=M[X];le!==void 0&&(le.update(N.inputSource,N.frame,d||o),le.dispatchEvent({type:N.type,data:N.inputSource}))}function W(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",ee);for(let N=0;N<M.length;N++){const X=E[N];X!==null&&(E[N]=null,M[N].disconnect(X))}U=null,Z=null,m.reset();for(const N in _)delete _[N];if(t.setRenderTarget(w),p=null,u=null,c=null,r=null,x=null,ne.stop(),i.isPresenting=!1,t.setPixelRatio(g),t.setSize(C.width,C.height,!1),S!==null){const N=S.camera;N.fov=S.fov,N.zoom=S.zoom,N.updateProjectionMatrix(),S=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){a=N,i.isPresenting===!0&&rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){s=N,i.isPresenting===!0&&rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||o},this.setReferenceSpace=function(N){d=N},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return c===null&&A&&(c=new XRWebGLBinding(r,n)),c},this.getFrame=function(){return b},this.getSession=function(){return r},this.setSession=async function(N){if(r=N,r!==null){if(w=t.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",W),r.addEventListener("inputsourceschange",ee),R.xrCompatible!==!0&&await n.makeXRCompatible(),g=t.getPixelRatio(),t.getSize(C),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,De=null,Se=null;R.depth&&(Se=R.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,le=R.stencil?hi:wi,De=R.stencil?tr:oi);const Ie={colorFormat:n.RGBA8,depthFormat:Se,scaleFactor:a};c=this.getBinding(),u=c.createProjectionLayer(Ie),r.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new _n(u.textureWidth,u.textureHeight,{format:fn,type:An,depthTexture:new zr(u.textureWidth,u.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:R.stencil,colorSpace:t.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const le={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,n,le),r.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new _n(p.framebufferWidth,p.framebufferHeight,{format:fn,type:An,colorSpace:t.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),d=null,o=await r.requestReferenceSpace(s),ne.setContext(r),ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ee(N){for(let X=0;X<N.removed.length;X++){const le=N.removed[X],De=E.indexOf(le);De>=0&&(E[De]=null,M[De].disconnect(le))}for(let X=0;X<N.added.length;X++){const le=N.added[X];let De=E.indexOf(le);if(De===-1){for(let Ie=0;Ie<M.length;Ie++)if(Ie>=E.length){E.push(le),De=Ie;break}else if(E[Ie]===null){E[Ie]=le,De=Ie;break}if(De===-1)break}const Se=M[De];Se&&Se.connect(le)}}const H=new xe,J=new xe;function Y(N,X,le){H.setFromMatrixPosition(X.matrixWorld),J.setFromMatrixPosition(le.matrixWorld);const De=H.distanceTo(J),Se=X.projectionMatrix.elements,Ie=le.projectionMatrix.elements,Xe=Se[14]/(Se[10]-1),Ue=Se[14]/(Se[10]+1),Oe=(Se[9]+1)/Se[5],$e=(Se[9]-1)/Se[5],Ne=(Se[8]-1)/Se[0],Ve=(Ie[8]+1)/Ie[0],Ke=Xe*Ne,et=Xe*Ve,it=De/(-Ne+Ve),st=it*-Ne;if(X.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(st),N.translateZ(it),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),Se[10]===-1)N.projectionMatrix.copy(X.projectionMatrix),N.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{const I=Xe+it,Et=Ue+it,Ze=Ke-st,T=et+(De-st),h=Oe*Ue/Et*I,F=$e*Ue/Et*I;N.projectionMatrix.makePerspective(Ze,T,h,F,I,Et),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function _e(N,X){X===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(X.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(r===null)return;let X=N.near,le=N.far;m.texture!==null&&(m.depthNear>0&&(X=m.depthNear),m.depthFar>0&&(le=m.depthFar)),K.near=L.near=y.near=X,K.far=L.far=y.far=le,(U!==K.near||Z!==K.far)&&(r.updateRenderState({depthNear:K.near,depthFar:K.far}),U=K.near,Z=K.far),K.layers.mask=N.layers.mask|6,y.layers.mask=K.layers.mask&-5,L.layers.mask=K.layers.mask&-3;const De=N.parent,Se=K.cameras;_e(K,De);for(let Ie=0;Ie<Se.length;Ie++)_e(Se[Ie],De);Se.length===2?Y(K,y,L):K.projectionMatrix.copy(y.projectionMatrix),S===null&&N.isPerspectiveCamera&&(S={camera:N,fov:N.fov,zoom:N.zoom}),ie(N,K,De)};function ie(N,X,le){le===null?N.matrix.copy(X.matrixWorld):(N.matrix.copy(le.matrixWorld),N.matrix.invert(),N.matrix.multiply(X.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(X.projectionMatrix),N.projectionMatrixInverse.copy(X.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=cf*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return K},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(N){l=N,u!==null&&(u.fixedFoveation=N),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=N)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(K)},this.getCameraTexture=function(N){return _[N]};let oe=null;function re(N,X){if(f=X.getViewerPose(d||o),b=X,f!==null){const le=f.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let De=!1;le.length!==K.cameras.length&&(K.cameras.length=0,De=!0);for(let Ue=0;Ue<le.length;Ue++){const Oe=le[Ue];let $e=null;if(p!==null)$e=p.getViewport(Oe);else{const Ve=c.getViewSubImage(u,Oe);$e=Ve.viewport,Ue===0&&(t.setRenderTargetTextures(x,Ve.colorTexture,Ve.depthStencilTexture),t.setRenderTarget(x))}let Ne=O[Ue];Ne===void 0&&(Ne=new ri,Ne.layers.enable(Ue),Ne.viewport=new Rt,O[Ue]=Ne),Ne.matrix.fromArray(Oe.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(Oe.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set($e.x,$e.y,$e.width,$e.height),Ue===0&&(K.matrix.copy(Ne.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale)),De===!0&&K.cameras.push(Ne)}const Se=r.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&A){c=i.getBinding();const Ue=c.getDepthInformation(le[0]);Ue&&Ue.isValid&&Ue.texture&&m.init(Ue,r.renderState)}if(Se&&Se.includes("camera-access")&&A){t.state.unbindTexture(),c=i.getBinding();for(let Ue=0;Ue<le.length;Ue++){const Oe=le[Ue].camera;if(Oe){let $e=_[Oe];$e||($e=new Vl,_[Oe]=$e);const Ne=c.getCameraImage(Oe);$e.sourceTexture=Ne}}}}for(let le=0;le<M.length;le++){const De=E[le],Se=M[le];De!==null&&Se!==void 0&&Se.update(De,X,d||o)}oe&&oe(N,X),X.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:X}),b=null}const ne=new dc;ne.setAnimationLoop(re),this.setAnimationLoop=function(N){oe=N},this.dispose=function(){}}}const p0=new je,gc=new Ye;gc.set(-1,0,0,0,1,0,0,0,1);function _0(e,t){function n(m,_){m.matrixAutoUpdate===!0&&m.updateMatrix(),_.value.copy(m.matrix)}function i(m,_){_.color.getRGB(m.fogColor.value,Gl(e)),_.isFog?(m.fogNear.value=_.near,m.fogFar.value=_.far):_.isFogExp2&&(m.fogDensity.value=_.density)}function r(m,_,R,w,x){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?a(m,_):_.isMeshLambertMaterial?(a(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(a(m,_),c(m,_)):_.isMeshPhongMaterial?(a(m,_),f(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(a(m,_),u(m,_),_.isMeshPhysicalMaterial&&p(m,_,x)):_.isMeshMatcapMaterial?(a(m,_),b(m,_)):_.isMeshDepthMaterial?a(m,_):_.isMeshDistanceMaterial?(a(m,_),A(m,_)):_.isMeshNormalMaterial?a(m,_):_.isLineBasicMaterial?(o(m,_),_.isLineDashedMaterial&&s(m,_)):_.isPointsMaterial?l(m,_,R,w):_.isSpriteMaterial?d(m,_):_.isShadowMaterial?(m.color.value.copy(_.color),m.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function a(m,_){m.opacity.value=_.opacity,_.color&&m.diffuse.value.copy(_.color),_.emissive&&m.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(m.map.value=_.map,n(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,n(_.alphaMap,m.alphaMapTransform)),_.bumpMap&&(m.bumpMap.value=_.bumpMap,n(_.bumpMap,m.bumpMapTransform),m.bumpScale.value=_.bumpScale,_.side===Ht&&(m.bumpScale.value*=-1)),_.normalMap&&(m.normalMap.value=_.normalMap,n(_.normalMap,m.normalMapTransform),m.normalScale.value.copy(_.normalScale),_.side===Ht&&m.normalScale.value.negate()),_.displacementMap&&(m.displacementMap.value=_.displacementMap,n(_.displacementMap,m.displacementMapTransform),m.displacementScale.value=_.displacementScale,m.displacementBias.value=_.displacementBias),_.emissiveMap&&(m.emissiveMap.value=_.emissiveMap,n(_.emissiveMap,m.emissiveMapTransform)),_.specularMap&&(m.specularMap.value=_.specularMap,n(_.specularMap,m.specularMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest);const R=t.get(_),w=R.envMap,x=R.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(p0.makeRotationFromEuler(x)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(gc),m.reflectivity.value=_.reflectivity,m.ior.value=_.ior,m.refractionRatio.value=_.refractionRatio),_.lightMap&&(m.lightMap.value=_.lightMap,m.lightMapIntensity.value=_.lightMapIntensity,n(_.lightMap,m.lightMapTransform)),_.aoMap&&(m.aoMap.value=_.aoMap,m.aoMapIntensity.value=_.aoMapIntensity,n(_.aoMap,m.aoMapTransform))}function o(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,_.map&&(m.map.value=_.map,n(_.map,m.mapTransform))}function s(m,_){m.dashSize.value=_.dashSize,m.totalSize.value=_.dashSize+_.gapSize,m.scale.value=_.scale}function l(m,_,R,w){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.size.value=_.size*R,m.scale.value=w*.5,_.map&&(m.map.value=_.map,n(_.map,m.uvTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,n(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function d(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.rotation.value=_.rotation,_.map&&(m.map.value=_.map,n(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,n(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function f(m,_){m.specular.value.copy(_.specular),m.shininess.value=Math.max(_.shininess,1e-4)}function c(m,_){_.gradientMap&&(m.gradientMap.value=_.gradientMap)}function u(m,_){m.metalness.value=_.metalness,_.metalnessMap&&(m.metalnessMap.value=_.metalnessMap,n(_.metalnessMap,m.metalnessMapTransform)),m.roughness.value=_.roughness,_.roughnessMap&&(m.roughnessMap.value=_.roughnessMap,n(_.roughnessMap,m.roughnessMapTransform)),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)}function p(m,_,R){m.ior.value=_.ior,_.sheen>0&&(m.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),m.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(m.sheenColorMap.value=_.sheenColorMap,n(_.sheenColorMap,m.sheenColorMapTransform)),_.sheenRoughnessMap&&(m.sheenRoughnessMap.value=_.sheenRoughnessMap,n(_.sheenRoughnessMap,m.sheenRoughnessMapTransform))),_.clearcoat>0&&(m.clearcoat.value=_.clearcoat,m.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(m.clearcoatMap.value=_.clearcoatMap,n(_.clearcoatMap,m.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,n(_.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(m.clearcoatNormalMap.value=_.clearcoatNormalMap,n(_.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Ht&&m.clearcoatNormalScale.value.negate())),_.dispersion>0&&(m.dispersion.value=_.dispersion),_.retroreflectivity>0&&(m.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(m.iridescence.value=_.iridescence,m.iridescenceIOR.value=_.iridescenceIOR,m.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(m.iridescenceMap.value=_.iridescenceMap,n(_.iridescenceMap,m.iridescenceMapTransform)),_.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=_.iridescenceThicknessMap,n(_.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),_.transmission>0&&(m.transmission.value=_.transmission,m.transmissionSamplerMap.value=R.texture,m.transmissionSamplerSize.value.set(R.width,R.height),_.transmissionMap&&(m.transmissionMap.value=_.transmissionMap,n(_.transmissionMap,m.transmissionMapTransform)),m.thickness.value=_.thickness,_.thicknessMap&&(m.thicknessMap.value=_.thicknessMap,n(_.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=_.attenuationDistance,m.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(m.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(m.anisotropyMap.value=_.anisotropyMap,n(_.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=_.specularIntensity,m.specularColor.value.copy(_.specularColor),_.specularColorMap&&(m.specularColorMap.value=_.specularColorMap,n(_.specularColorMap,m.specularColorMapTransform)),_.specularIntensityMap&&(m.specularIntensityMap.value=_.specularIntensityMap,n(_.specularIntensityMap,m.specularIntensityMapTransform))}function b(m,_){_.matcap&&(m.matcap.value=_.matcap)}function A(m,_){const R=t.get(_).light;m.referencePosition.value.setFromMatrixPosition(R.matrixWorld),m.nearDistance.value=R.shadow.camera.near,m.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function m0(e,t,n,i){let r={},a={},o=[];const s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,M){const E=M.program;i.uniformBlockBinding(x,E)}function d(x,M){let E=r[x.id];E===void 0&&(m(x),E=f(x),r[x.id]=E,x.addEventListener("dispose",R));const C=M.program;i.updateUBOMapping(x,C);const g=t.render.frame;a[x.id]!==g&&(u(x),a[x.id]=g)}function f(x){const M=c();x.__bindingPointIndex=M;const E=e.createBuffer(),C=x.__size,g=x.usage;return e.bindBuffer(e.UNIFORM_BUFFER,E),e.bufferData(e.UNIFORM_BUFFER,C,g),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,M,E),E}function c(){for(let x=0;x<s;x++)if(o.indexOf(x)===-1)return o.push(x),x;return _t("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){const M=r[x.id],E=x.uniforms,C=x.__cache;e.bindBuffer(e.UNIFORM_BUFFER,M);for(let g=0,S=E.length;g<S;g++){const y=E[g];if(Array.isArray(y))for(let L=0,O=y.length;L<O;L++)p(y[L],g,L,C);else p(y,g,0,C)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(x,M,E,C){if(A(x,M,E,C)===!0){const g=x.__offset,S=x.value;if(Array.isArray(S)){let y=0;for(let L=0;L<S.length;L++){const O=S[L],K=_(O);b(O,x.__data,y),typeof O!="number"&&typeof O!="boolean"&&!O.isMatrix3&&!ArrayBuffer.isView(O)&&(y+=K.storage/Float32Array.BYTES_PER_ELEMENT)}}else b(S,x.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,g,x.__data)}}function b(x,M,E){typeof x=="number"||typeof x=="boolean"?M[0]=x:x.isMatrix3?(M[0]=x.elements[0],M[1]=x.elements[1],M[2]=x.elements[2],M[3]=0,M[4]=x.elements[3],M[5]=x.elements[4],M[6]=x.elements[5],M[7]=0,M[8]=x.elements[6],M[9]=x.elements[7],M[10]=x.elements[8],M[11]=0):ArrayBuffer.isView(x)?M.set(new x.constructor(x.buffer,x.byteOffset,M.length)):x.toArray(M,E)}function A(x,M,E,C){const g=x.value,S=M+"_"+E;if(C[S]===void 0)return typeof g=="number"||typeof g=="boolean"?C[S]=g:ArrayBuffer.isView(g)?C[S]=g.slice():C[S]=g.clone(),!0;{const y=C[S];if(typeof g=="number"||typeof g=="boolean"){if(y!==g)return C[S]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(y.equals(g)===!1)return y.copy(g),!0}}return!1}function m(x){const M=x.uniforms;let E=0;const C=16;for(let S=0,y=M.length;S<y;S++){const L=Array.isArray(M[S])?M[S]:[M[S]];for(let O=0,K=L.length;O<K;O++){const U=L[O],Z=Array.isArray(U.value)?U.value:[U.value];for(let k=0,W=Z.length;k<W;k++){const ee=Z[k],H=_(ee),J=E%C,Y=J%H.boundary,_e=J+Y;E+=Y,_e!==0&&C-_e<H.storage&&(E+=C-_e),U.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=E,E+=H.storage}}}const g=E%C;return g>0&&(E+=C-g),x.__size=E,x.__cache={},this}function _(x){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):rt("WebGLRenderer: Unsupported uniform value type.",x),M}function R(x){const M=x.target;M.removeEventListener("dispose",R);const E=o.indexOf(M.__bindingPointIndex);o.splice(E,1),e.deleteBuffer(r[M.id]),delete r[M.id],delete a[M.id]}function w(){for(const x in r)e.deleteBuffer(r[x]);o=[],r={},a={}}return{bind:l,update:d,dispose:w}}const h0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let bn=null;function g0(){return bn===null&&(bn=new df(h0,16,16,Ri,Fn),bn.name="DFG_LUT",bn.minFilter=It,bn.magFilter=It,bn.wrapS=Ai,bn.wrapT=Ai,bn.generateMipmaps=!1,bn.needsUpdate=!0),bn}class v0{constructor(t={}){const{canvas:n=Pu(),context:i=null,depth:r=!0,stencil:a=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:d=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:u=!1,outputBufferType:p=An}=t;this.isWebGLRenderer=!0;let b;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=i.getContextAttributes().alpha}else b=o;const A=p,m=new Set([kl,Fl,Ol]),_=new Set([An,oi,Br,tr,zl,Bl]),R=new Uint32Array(4),w=new Int32Array(4),x=new xe;let M=null,E=null;const C=[],g=[];let S=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Rn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let L=!1,O=null,K=null,U=null,Z=null;this._outputColorSpace=vt;let k=0,W=0,ee=null,H=-1,J=null;const Y=new Rt,_e=new Rt;let ie=null;const oe=new ye(0);let re=0,ne=n.width,N=n.height,X=1,le=null,De=null;const Se=new Rt(0,0,ne,N),Ie=new Rt(0,0,ne,N);let Xe=!1;const Ue=new no;let Oe=!1,$e=!1;const Ne=new je,Ve=new xe,Ke=new Rt,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let it=!1;function st(){return ee===null?X:1}let I=i;function Et(v,P){return n.getContext(v,P)}let Ze,T,h,F,G,$,se,ce,q,Q,de,Ce,me,ue,Pe,ke,ze,D,fe,j,pe,be,te;try{const v={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:l,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:c};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Lu}`),n.addEventListener("webglcontextlost",lt,!1),n.addEventListener("webglcontextrestored",tt,!1),n.addEventListener("webglcontextcreationerror",Yt,!1),I===null){const P="webgl2";if(I=Et(P,v),I===null)throw Et(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Le()}catch(v){throw n.removeEventListener("webglcontextlost",lt,!1),n.removeEventListener("webglcontextrestored",tt,!1),n.removeEventListener("webglcontextcreationerror",Yt,!1),_t("WebGLRenderer: "+v.message),v}function Le(){Ze=new gh(I),Ze.init(),pe=new l0(I,Ze),T=new sh(I,Ze,t,pe),h=new o0(I,Ze),T.reversedDepthBuffer&&u&&h.buffers.depth.setReversed(!0),K=I.createFramebuffer(),U=I.createFramebuffer(),Z=I.createFramebuffer(),F=new xh(I),G=new $g,$=new s0(I,Ze,h,G,T,pe,F),se=new hh(y),ce=new Ep(I),be=new ah(I,ce),q=new vh(I,ce,F,be),Q=new Eh(I,q,ce,be,F),D=new Sh(I,T,$),Pe=new lh(G),de=new Xg(y,se,Ze,T,be,Pe),Ce=new _0(y,G),me=new Kg,ue=new e0(Ze),ze=new rh(y,se,h,Q,b,l),ke=new a0(y,Q,T),te=new m0(I,F,T,h),fe=new oh(I,Ze,F),j=new bh(I,Ze,F),F.programs=de.programs,y.capabilities=T,y.extensions=Ze,y.properties=G,y.renderLists=me,y.shadowMap=ke,y.state=h,y.info=F}A!==An&&(S=new Th(A,n.width,n.height,s,r,a));const Re=new f0(y,I);this.xr=Re,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const v=Ze.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){const v=Ze.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(v){v!==void 0&&(X=v,this.setSize(ne,N,!1))},this.getSize=function(v){return v.set(ne,N)},this.setSize=function(v,P,V=!0){if(Re.isPresenting){rt("WebGLRenderer: Can't change size while VR device is presenting.");return}ne=v,N=P,n.width=Math.floor(v*X),n.height=Math.floor(P*X),V===!0&&(n.style.width=v+"px",n.style.height=P+"px"),S!==null&&S.setSize(n.width,n.height),this.setViewport(0,0,v,P)},this.getDrawingBufferSize=function(v){return v.set(ne*X,N*X).floor()},this.setDrawingBufferSize=function(v,P,V){ne=v,N=P,X=V,n.width=Math.floor(v*V),n.height=Math.floor(P*V),this.setViewport(0,0,v,P)},this.setEffects=function(v){if(A===An){_t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let P=0;P<v.length;P++)if(v[P].isOutputPass===!0){rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(Y)},this.getViewport=function(v){return v.copy(Se)},this.setViewport=function(v,P,V,z){v.isVector4?Se.set(v.x,v.y,v.z,v.w):Se.set(v,P,V,z),h.viewport(Y.copy(Se).multiplyScalar(X).round())},this.getScissor=function(v){return v.copy(Ie)},this.setScissor=function(v,P,V,z){v.isVector4?Ie.set(v.x,v.y,v.z,v.w):Ie.set(v,P,V,z),h.scissor(_e.copy(Ie).multiplyScalar(X).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(v){h.setScissorTest(Xe=v)},this.setOpaqueSort=function(v){le=v},this.setTransparentSort=function(v){De=v},this.getClearColor=function(v){return v.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(v=!0,P=!0,V=!0){let z=0;if(v){let B=!1;if(ee!==null){const ve=ee.texture.format;B=m.has(ve)}if(B){const ve=ee.texture.type,Me=_.has(ve),ge=ze.getClearColor(),Te=ze.getClearAlpha(),we=ge.r,Ge=ge.g,qe=ge.b;Me?(R[0]=we,R[1]=Ge,R[2]=qe,R[3]=Te,I.clearBufferuiv(I.COLOR,0,R)):(w[0]=we,w[1]=Ge,w[2]=qe,w[3]=Te,I.clearBufferiv(I.COLOR,0,w))}else z|=I.COLOR_BUFFER_BIT}P&&(z|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(z|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&I.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),O=v},this.dispose=function(){n.removeEventListener("webglcontextlost",lt,!1),n.removeEventListener("webglcontextrestored",tt,!1),n.removeEventListener("webglcontextcreationerror",Yt,!1),ze.dispose(),me.dispose(),ue.dispose(),G.dispose(),se.dispose(),Q.dispose(),be.dispose(),te.dispose(),de.dispose(),Re.dispose(),Re.removeEventListener("sessionstart",Io),Re.removeEventListener("sessionend",Do),Qn.stop()};function lt(v){v.preventDefault(),Go("WebGLRenderer: Context Lost."),L=!0}function tt(){Go("WebGLRenderer: Context Restored."),L=!1;const v=F.autoReset,P=ke.enabled,V=ke.autoUpdate,z=ke.needsUpdate,B=ke.type;Le(),F.autoReset=v,ke.enabled=P,ke.autoUpdate=V,ke.needsUpdate=z,ke.type=B}function Yt(v){_t("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function gn(v){const P=v.target;P.removeEventListener("dispose",gn),Su(P)}function Su(v){Eu(v),G.remove(v)}function Eu(v){const P=G.get(v).programs;P!==void 0&&(P.forEach(function(V){de.releaseProgram(V)}),v.isShaderMaterial&&de.releaseShaderCache(v))}this.renderBufferDirect=function(v,P,V,z,B,ve){P===null&&(P=et);const Me=B.isMesh&&B.matrixWorld.determinantAffine()<0,ge=Au(v,P,V,z,B);h.setMaterial(z,Me);let Te=V.index,we=1;if(z.wireframe===!0){if(Te=q.getWireframeAttribute(V),Te===void 0)return;we=2}const Ge=V.drawRange,qe=V.attributes.position;let Ae=Ge.start*we,nt=(Ge.start+Ge.count)*we;ve!==null&&(Ae=Math.max(Ae,ve.start*we),nt=Math.min(nt,(ve.start+ve.count)*we)),Te!==null?(Ae=Math.max(Ae,0),nt=Math.min(nt,Te.count)):qe!=null&&(Ae=Math.max(Ae,0),nt=Math.min(nt,qe.count));const Mt=nt-Ae;if(Mt<0||Mt===1/0)return;be.setup(B,z,ge,V,Te);let pt,ot=fe;if(Te!==null&&(pt=ce.get(Te),ot=j,ot.setIndex(pt)),B.isMesh)z.wireframe===!0?(h.setLineWidth(z.wireframeLinewidth*st()),ot.setMode(I.LINES)):ot.setMode(I.TRIANGLES);else if(B.isLine){let Lt=z.linewidth;Lt===void 0&&(Lt=1),h.setLineWidth(Lt*st()),B.isLineSegments?ot.setMode(I.LINES):B.isLineLoop?ot.setMode(I.LINE_LOOP):ot.setMode(I.LINE_STRIP)}else B.isPoints?ot.setMode(I.POINTS):B.isSprite&&ot.setMode(I.TRIANGLES);if(B.isBatchedMesh)if(Ze.get("WEBGL_multi_draw"))ot.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Lt=B._multiDrawStarts,Ee=B._multiDrawCounts,Dt=B._multiDrawCount,Qe=Te?ce.get(Te).bytesPerElement:1,Wt=G.get(z).currentProgram.getUniforms();for(let vn=0;vn<Dt;vn++)Wt.setValue(I,"_gl_DrawID",vn),ot.render(Lt[vn]/Qe,Ee[vn])}else if(B.isInstancedMesh)ot.renderInstances(Ae,Mt,B.count);else if(V.isInstancedBufferGeometry){const Lt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ee=Math.min(V.instanceCount,Lt);ot.renderInstances(Ae,Mt,Ee)}else ot.render(Ae,Mt)};function Lo(v,P,V,z){O!==null&&v.isNodeMaterial&&O.setObject(z,v),Oe===!0&&Pe.setState(v,V,!1),v.transparent===!0&&v.side===$t&&v.forceSinglePass===!1?(v.side=Ht,v.needsUpdate=!0,hr(v,P,z),v.side=Ti,v.needsUpdate=!0,hr(v,P,z),v.side=$t):hr(v,P,z)}this.compile=function(v,P,V=null){V===null&&(V=v),O!==null&&O.renderStart(v,P,V),E=ue.get(V),E.init(P),g.push(E),V.traverseVisible(function(B){B.isLight&&B.layers.test(P.layers)&&(E.pushLight(B),B.castShadow&&E.pushShadow(B))}),v!==V&&v.traverseVisible(function(B){B.isLight&&B.layers.test(P.layers)&&(E.pushLight(B),B.castShadow&&E.pushShadow(B))}),E.setupLights(),O!==null&&O.updateLights(E.state.lightsArray),$e=this.localClippingEnabled,Oe=Pe.init(this.clippingPlanes,$e),Oe===!0&&Pe.setGlobalState(this.clippingPlanes,P),O!==null&&ke.render(E.state.shadowsArray,V,P);const z=new Set;return v.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const ve=B.material;if(ve)if(Array.isArray(ve))for(let Me=0;Me<ve.length;Me++){const ge=ve[Me];Lo(ge,V,P,B),z.add(ge)}else Lo(ve,V,P,B),z.add(ve)}),E=g.pop(),O!==null&&O.renderEnd(),z},this.compileAsync=function(v,P,V=null){const z=this.compile(v,P,V);return new Promise(B=>{function ve(){if(z.forEach(function(Me){const Te=G.get(Me).currentProgram;(Te===void 0||Te.isReady())&&z.delete(Me)}),z.size===0){B(v);return}setTimeout(ve,10)}Ze.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let ea=null;function Mu(v){ea&&ea(v)}function Io(){Qn.stop()}function Do(){Qn.start()}const Qn=new dc;Qn.setAnimationLoop(Mu),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(v){ea=v,Re.setAnimationLoop(v),v===null?Qn.stop():Qn.start()},Re.addEventListener("sessionstart",Io),Re.addEventListener("sessionend",Do),this.render=function(v,P){if(P!==void 0&&P.isCamera!==!0){_t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;O!==null&&O.renderStart(v,P);const V=Re.enabled===!0&&Re.isPresenting===!0,z=S!==null&&(ee===null||V)&&S.begin(y,ee);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Re.enabled===!0&&Re.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(Re.cameraAutoUpdate===!0&&Re.updateCamera(P),P=Re.getCamera()),v.isScene===!0&&v.onBeforeRender(y,v,P,ee),E=ue.get(v,g.length),E.init(P),E.state.textureUnits=$.getTextureUnits(),g.push(E),Ne.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),Ue.setFromProjectionMatrix(Ne,Ho,P.reversedDepth),$e=this.localClippingEnabled,Oe=Pe.init(this.clippingPlanes,$e),M=me.get(v,C.length),M.init(),C.push(M),Re.enabled===!0&&Re.isPresenting===!0){const Me=y.xr.getDepthSensingMesh();Me!==null&&ta(Me,P,-1/0,y.sortObjects)}ta(v,P,0,y.sortObjects),M.finish(),O!==null&&O.updateLights(E.state.lightsArray),y.sortObjects===!0&&M.sort(le,De),it=Re.enabled===!1||Re.isPresenting===!1||Re.hasDepthSensing()===!1,it&&ze.addToRenderList(M,v),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Oe===!0&&Pe.beginShadows();const B=E.state.shadowsArray;if(ke.render(B,v,P),Oe===!0&&Pe.endShadows(),(z&&S.hasRenderPass())===!1){const Me=M.opaque,ge=M.transmissive;if(E.setupLights(),P.isArrayCamera){const Te=P.cameras;if(ge.length>0)for(let we=0,Ge=Te.length;we<Ge;we++){const qe=Te[we];No(Me,ge,v,qe)}it&&ze.render(v);for(let we=0,Ge=Te.length;we<Ge;we++){const qe=Te[we];Uo(M,v,qe,qe.viewport)}}else ge.length>0&&No(Me,ge,v,P),it&&ze.render(v),Uo(M,v,P)}ee!==null&&W===0&&($.updateMultisampleRenderTarget(ee),$.updateRenderTargetMipmap(ee)),z&&S.end(y),v.isScene===!0&&v.onAfterRender(y,v,P),be.resetDefaultState(),H=-1,J=null,g.pop(),g.length>0?(E=g[g.length-1],$.setTextureUnits(E.state.textureUnits),Oe===!0&&Pe.setGlobalState(y.clippingPlanes,E.state.camera)):E=null,C.pop(),C.length>0?M=C[C.length-1]:M=null,O!==null&&O.renderEnd()};function ta(v,P,V,z){if(v.visible===!1)return;if(v.layers.test(P.layers)){if(v.isGroup)V=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(P);else if(v.isLightProbeGrid)E.pushLightProbeGrid(v);else if(v.isLight)E.pushLight(v),v.castShadow&&E.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||v.intersectsFrustum(Ue)){z&&Ke.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Ne);const Me=Q.update(v),ge=v.material;ge.visible&&M.push(v,Me,ge,V,Ke.z,null,P)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||v.intersectsFrustum(Ue))){const Me=Q.update(v),ge=v.material;if(z&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Ke.copy(v.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Ke.copy(Me.boundingSphere.center)),Ke.applyMatrix4(v.matrixWorld).applyMatrix4(Ne)),Array.isArray(ge)){const Te=Me.groups;for(let we=0,Ge=Te.length;we<Ge;we++){const qe=Te[we],Ae=ge[qe.materialIndex];Ae&&Ae.visible&&M.push(v,Me,Ae,V,Ke.z,qe,P)}}else ge.visible&&M.push(v,Me,ge,V,Ke.z,null,P)}}const ve=v.children;for(let Me=0,ge=ve.length;Me<ge;Me++)ta(ve[Me],P,V,z)}function Uo(v,P,V,z){const{opaque:B,transmissive:ve,transparent:Me}=v;E.setupLightsView(V),Oe===!0&&Pe.setGlobalState(y.clippingPlanes,V),z&&h.viewport(Y.copy(z)),B.length>0&&mr(B,P,V),ve.length>0&&mr(ve,P,V),Me.length>0&&mr(Me,P,V),h.buffers.depth.setTest(!0),h.buffers.depth.setMask(!0),h.buffers.color.setMask(!0),h.setPolygonOffset(!1)}function No(v,P,V,z){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[z.id]===void 0){const Ae=Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[z.id]=new _n(1,1,{generateMipmaps:!0,type:Ae?Fn:An,minFilter:Un,samples:Math.max(4,T.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Je.workingColorSpace})}const ve=E.state.transmissionRenderTarget[z.id],Me=z.viewport||Y;ve.setSize(Me.z*y.transmissionResolutionScale,Me.w*y.transmissionResolutionScale);const ge=y.getRenderTarget(),Te=y.getActiveCubeFace(),we=y.getActiveMipmapLevel();y.setRenderTarget(ve),y.getClearColor(oe),re=y.getClearAlpha(),re<1&&y.setClearColor(16777215,.5),y.clear(),it&&ze.render(V);const Ge=y.toneMapping;y.toneMapping=Rn;const qe=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),E.setupLightsView(z),Oe===!0&&Pe.setGlobalState(y.clippingPlanes,z),mr(v,V,z),$.updateMultisampleRenderTarget(ve),$.updateRenderTargetMipmap(ve),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let nt=0,Mt=P.length;nt<Mt;nt++){const pt=P[nt],{object:ot,geometry:Lt,material:Ee,group:Dt}=pt;if(Ee.side===$t&&ot.layers.test(z.layers)){const Qe=Ee.side;Ee.side=Ht,Ee.needsUpdate=!0,ko(ot,V,z,Lt,Ee,Dt),Ee.side=Qe,Ee.needsUpdate=!0,Ae=!0}}Ae===!0&&($.updateMultisampleRenderTarget(ve),$.updateRenderTargetMipmap(ve))}y.setRenderTarget(ge,Te,we),y.setClearColor(oe,re),qe!==void 0&&(z.viewport=qe),y.toneMapping=Ge}function mr(v,P,V){const z=P.isScene===!0?P.overrideMaterial:null;for(let B=0,ve=v.length;B<ve;B++){const Me=v[B],{object:ge,geometry:Te,group:we}=Me;let Ge=Me.material;Ge.allowOverride===!0&&z!==null&&(Ge=z),ge.layers.test(V.layers)&&ko(ge,P,V,Te,Ge,we)}}function ko(v,P,V,z,B,ve){O!==null&&B.isNodeMaterial&&O.setObject(v,B),v.onBeforeRender(y,P,V,z,B,ve),v.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),B.onBeforeRender(y,P,V,z,v,ve),B.transparent===!0&&B.side===$t&&B.forceSinglePass===!1?(B.side=Ht,B.needsUpdate=!0,y.renderBufferDirect(V,P,z,B,v,ve),B.side=Ti,B.needsUpdate=!0,y.renderBufferDirect(V,P,z,B,v,ve),B.side=$t):y.renderBufferDirect(V,P,z,B,v,ve),v.onAfterRender(y,P,V,z,B,ve)}function hr(v,P,V){P.isScene!==!0&&(P=et);const z=G.get(v),B=E.state.lights,ve=E.state.shadowsArray,Me=B.state.version,ge=de.getParameters(v,B.state,ve,P,V,E.state.lightProbeGridArray),Te=de.getProgramCacheKey(ge);let we=z.programs;z.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,z.fog=P.fog;const Ge=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;z.envMap=se.get(v.envMap||z.environment,Ge),z.envMapRotation=z.environment!==null&&v.envMap===null?P.environmentRotation:v.envMapRotation,we===void 0&&(v.addEventListener("dispose",gn),we=new Map,z.programs=we);let qe=we.get(Te);if(qe!==void 0){if(z.currentProgram===qe&&z.lightsStateVersion===Me)return Oo(v,ge),qe}else ge.uniforms=de.getUniforms(v),O!==null&&v.isNodeMaterial&&O.build(v,V,ge),v.onBeforeCompile(ge,y),qe=de.acquireProgram(ge,Te),we.set(Te,qe),z.uniforms=ge.uniforms;const Ae=z.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Ae.clippingPlanes=Pe.uniform),Oo(v,ge),z.needsLights=Ru(v),z.lightsStateVersion=Me,z.needsLights&&(Ae.ambientLightColor.value=B.state.ambient,Ae.lightProbe.value=B.state.probe,Ae.sunLights.value=B.state.sun,Ae.sunLightShadows.value=B.state.sunShadow,Ae.directionalLights.value=B.state.directional,Ae.directionalLightShadows.value=B.state.directionalShadow,Ae.spotLights.value=B.state.spot,Ae.spotLightShadows.value=B.state.spotShadow,Ae.rectAreaLights.value=B.state.rectArea,Ae.ltc_1.value=B.state.rectAreaLTC1,Ae.ltc_2.value=B.state.rectAreaLTC2,Ae.pointLights.value=B.state.point,Ae.pointLightShadows.value=B.state.pointShadow,Ae.hemisphereLights.value=B.state.hemi,Ae.sunShadowMatrix.value=B.state.sunShadowMatrix,Ae.sunShadowCascade.value=B.state.sunShadowCascade,Ae.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ae.spotLightMatrix.value=B.state.spotLightMatrix,Ae.spotLightMap.value=B.state.spotLightMap,Ae.pointShadowMatrix.value=B.state.pointShadowMatrix),z.lightProbeGrid=E.state.lightProbeGridArray.length>0,z.currentProgram=qe,z.uniformsList=null,qe}function Fo(v){if(v.uniformsList===null){const P=v.currentProgram.getUniforms();v.uniformsList=Pr.seqWithValue(P.seq,v.uniforms)}return v.uniformsList}function Oo(v,P){const V=G.get(v);V.outputColorSpace=P.outputColorSpace,V.batching=P.batching,V.batchingColor=P.batchingColor,V.instancing=P.instancing,V.instancingColor=P.instancingColor,V.instancingMorph=P.instancingMorph,V.skinning=P.skinning,V.morphTargets=P.morphTargets,V.morphNormals=P.morphNormals,V.morphColors=P.morphColors,V.morphTargetsCount=P.morphTargetsCount,V.numClippingPlanes=P.numClippingPlanes,V.numIntersection=P.numClipIntersection,V.vertexAlphas=P.vertexAlphas,V.vertexTangents=P.vertexTangents,V.toneMapping=P.toneMapping}function Tu(v,P){if(v.length===0)return null;if(v.length===1)return v[0].texture!==null?v[0]:null;x.setFromMatrixPosition(P.matrixWorld);for(let V=0,z=v.length;V<z;V++){const B=v[V];if(B.texture!==null&&B.boundingBox.containsPoint(x))return B}return null}function Au(v,P,V,z,B){P.isScene!==!0&&(P=et),$.resetTextureUnits();const ve=P.fog,Me=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?P.environment:null,ge=ee===null?y.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Je.workingColorSpace,Te=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,we=se.get(z.envMap||Me,Te),Ge=z.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,qe=!!V.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ae=!!V.morphAttributes.position,nt=!!V.morphAttributes.normal,Mt=!!V.morphAttributes.color;let pt=Rn;z.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(pt=y.toneMapping);const ot=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Lt=ot!==void 0?ot.length:0,Ee=G.get(z),Dt=E.state.lights;if(Oe===!0&&($e===!0||v!==J)){const ct=v===J&&z.id===H;Pe.setState(z,v,ct)}let Qe=!1;z.version===Ee.__version?(Ee.needsLights&&Ee.lightsStateVersion!==Dt.state.version||Ee.outputColorSpace!==ge||B.isBatchedMesh&&Ee.batching===!1||!B.isBatchedMesh&&Ee.batching===!0||B.isBatchedMesh&&Ee.batchingColor===!0&&B._colorsTexture===null||B.isBatchedMesh&&Ee.batchingColor===!1&&B._colorsTexture!==null||B.isInstancedMesh&&Ee.instancing===!1||!B.isInstancedMesh&&Ee.instancing===!0||B.isSkinnedMesh&&Ee.skinning===!1||!B.isSkinnedMesh&&Ee.skinning===!0||B.isInstancedMesh&&Ee.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ee.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ee.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ee.instancingMorph===!1&&B.morphTexture!==null||Ee.envMap!==we||z.fog===!0&&Ee.fog!==ve||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==Pe.numPlanes||Ee.numIntersection!==Pe.numIntersection)||Ee.vertexAlphas!==Ge||Ee.vertexTangents!==qe||Ee.morphTargets!==Ae||Ee.morphNormals!==nt||Ee.morphColors!==Mt||Ee.toneMapping!==pt||Ee.morphTargetsCount!==Lt||!!Ee.lightProbeGrid!=E.state.lightProbeGridArray.length>0)&&(Qe=!0):(Qe=!0,Ee.__version=z.version);let Wt=Ee.currentProgram;Qe===!0&&(Wt=hr(z,P,B),O&&z.isNodeMaterial&&O.onUpdateProgram(z,Wt,Ee));let vn=!1,On=!1,ui=!1;const at=Wt.getUniforms(),gt=Ee.uniforms;if(h.useProgram(Wt.program)&&(vn=!0,On=!0,ui=!0),z.id!==H&&(H=z.id,On=!0),Ee.needsLights){const ct=Tu(E.state.lightProbeGridArray,B);Ee.lightProbeGrid!==ct&&(Ee.lightProbeGrid=ct,On=!0)}if(vn||J!==v){h.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),at.setValue(I,"projectionMatrix",v.projectionMatrix),at.setValue(I,"viewMatrix",v.matrixWorldInverse);const Bn=at.map.cameraPosition;Bn!==void 0&&Bn.setValue(I,Ve.setFromMatrixPosition(v.matrixWorld)),T.logarithmicDepthBuffer&&at.setValue(I,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&at.setValue(I,"isOrthographic",v.isOrthographicCamera===!0),J!==v&&(J=v,On=!0,ui=!0)}if(Ee.needsLights&&(Dt.state.sunShadowMap.length>0&&at.setValue(I,"sunShadowMap",Dt.state.sunShadowMap,$),Dt.state.directionalShadowMap.length>0&&at.setValue(I,"directionalShadowMap",Dt.state.directionalShadowMap,$),Dt.state.spotShadowMap.length>0&&at.setValue(I,"spotShadowMap",Dt.state.spotShadowMap,$),Dt.state.pointShadowMap.length>0&&at.setValue(I,"pointShadowMap",Dt.state.pointShadowMap,$)),B.isSkinnedMesh){at.setOptional(I,B,"bindMatrix"),at.setOptional(I,B,"bindMatrixInverse");const ct=B.skeleton;ct&&(ct.boneTexture===null&&ct.computeBoneTexture(),at.setValue(I,"boneTexture",ct.boneTexture,$))}B.isBatchedMesh&&(at.setOptional(I,B,"batchingTexture"),at.setValue(I,"batchingTexture",B._matricesTexture,$),at.setOptional(I,B,"batchingIdTexture"),at.setValue(I,"batchingIdTexture",B._indirectTexture,$),at.setOptional(I,B,"batchingColorTexture"),B._colorsTexture!==null&&at.setValue(I,"batchingColorTexture",B._colorsTexture,$));const zn=V.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&D.update(B,V,Wt),(On||Ee.receiveShadow!==B.receiveShadow)&&(Ee.receiveShadow=B.receiveShadow,at.setValue(I,"receiveShadow",B.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&P.environment!==null&&(gt.envMapIntensity.value=P.environmentIntensity),gt.dfgLUT!==void 0&&(gt.dfgLUT.value=g0()),On){if(at.setValue(I,"toneMappingExposure",y.toneMappingExposure),Ee.needsLights&&yu(gt,ui),ve&&z.fog===!0&&Ce.refreshFogUniforms(gt,ve),Ce.refreshMaterialUniforms(gt,z,X,N,E.state.transmissionRenderTarget[v.id]),Ee.needsLights&&Ee.lightProbeGrid){const ct=Ee.lightProbeGrid;gt.probesSH.value=ct.texture,gt.probesMin.value.copy(ct.boundingBox.min),gt.probesMax.value.copy(ct.boundingBox.max),gt.probesResolution.value.copy(ct.resolution)}Pr.upload(I,Fo(Ee),gt,$)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Pr.upload(I,Fo(Ee),gt,$),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&at.setValue(I,"center",B.center),at.setValue(I,"modelViewMatrix",B.modelViewMatrix),at.setValue(I,"normalMatrix",B.normalMatrix),at.setValue(I,"modelMatrix",B.matrixWorld),z.uniformsGroups!==void 0){const ct=z.uniformsGroups;for(let Bn=0,fi=ct.length;Bn<fi;Bn++){const Bo=ct[Bn];te.update(Bo,Wt),te.bind(Bo,Wt)}}return Wt}function yu(v,P){v.ambientLightColor.needsUpdate=P,v.lightProbe.needsUpdate=P,v.sunLights.needsUpdate=P,v.sunLightShadows.needsUpdate=P,v.directionalLights.needsUpdate=P,v.directionalLightShadows.needsUpdate=P,v.pointLights.needsUpdate=P,v.pointLightShadows.needsUpdate=P,v.spotLights.needsUpdate=P,v.spotLightShadows.needsUpdate=P,v.rectAreaLights.needsUpdate=P,v.hemisphereLights.needsUpdate=P}function Ru(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(v,P,V){const z=G.get(v);z.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),G.get(v.texture).__webglTexture=P,G.get(v.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:V,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,P){const V=G.get(v);V.__webglFramebuffer=P,V.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(v,P=0,V=0){ee=v,k=P,W=V;let z=null,B=!1,ve=!1;if(v){const ge=G.get(v);if(ge.__useDefaultFramebuffer!==void 0){h.bindFramebuffer(I.FRAMEBUFFER,ge.__webglFramebuffer),Y.copy(v.viewport),_e.copy(v.scissor),ie=v.scissorTest,h.viewport(Y),h.scissor(_e),h.setScissorTest(ie),H=-1;return}else if(ge.__webglFramebuffer===void 0)$.setupRenderTarget(v);else if(ge.__hasExternalTextures)$.rebindTextures(v,G.get(v.texture).__webglTexture,G.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){const Ge=v.depthTexture;if(ge.__boundDepthTexture!==Ge){if(Ge!==null&&G.has(Ge)&&(v.width!==Ge.image.width||v.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$.setupDepthRenderbuffer(v)}}const Te=v.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(ve=!0);const we=G.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(we[P])?z=we[P][V]:z=we[P],B=!0):v.samples>0&&$.useMultisampledRTT(v)===!1?z=G.get(v).__webglMultisampledFramebuffer:Array.isArray(we)?z=we[V]:z=we,Y.copy(v.viewport),_e.copy(v.scissor),ie=v.scissorTest}else Y.copy(Se).multiplyScalar(X).floor(),_e.copy(Ie).multiplyScalar(X).floor(),ie=Xe;if(V!==0&&(z=K),h.bindFramebuffer(I.FRAMEBUFFER,z)&&h.drawBuffers(v,z),h.viewport(Y),h.scissor(_e),h.setScissorTest(ie),B){const ge=G.get(v.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+P,ge.__webglTexture,V)}else if(ve){const ge=P;for(let Te=0;Te<v.textures.length;Te++){const we=G.get(v.textures[Te]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Te,we.__webglTexture,V,ge)}}else if(v!==null&&V!==0){const ge=G.get(v.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ge.__webglTexture,V)}H=-1};function zo(v){const P=G.get(v);return(P.__readFormat!==v.format||P.__readType!==v.type)&&(P.__readFormat=v.format,P.__readType=v.type,P.__formatReadable=T.textureFormatReadable(v.format),P.__typeReadable=T.textureTypeReadable(v.type)),P}this.readRenderTargetPixels=function(v,P,V,z,B,ve,Me,ge=0){if(!(v&&v.isWebGLRenderTarget)){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=G.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Me!==void 0&&(Te=Te[Me]),Te){h.bindFramebuffer(I.FRAMEBUFFER,Te);try{const we=v.textures[ge],Ge=we.format,qe=we.type;v.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+ge);const Ae=zo(we);if(Ae.__formatReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ae.__typeReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=v.width-z&&V>=0&&V<=v.height-B&&I.readPixels(P,V,z,B,pe.convert(Ge),pe.convert(qe),ve)}finally{const we=ee!==null?G.get(ee).__webglFramebuffer:null;h.bindFramebuffer(I.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(v,P,V,z,B,ve,Me,ge=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=G.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Me!==void 0&&(Te=Te[Me]),Te)if(P>=0&&P<=v.width-z&&V>=0&&V<=v.height-B){h.bindFramebuffer(I.FRAMEBUFFER,Te);const we=v.textures[ge],Ge=we.format,qe=we.type;v.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+ge);const Ae=zo(we);if(Ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const nt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,nt),I.bufferData(I.PIXEL_PACK_BUFFER,ve.byteLength,I.STREAM_READ),I.readPixels(P,V,z,B,pe.convert(Ge),pe.convert(qe),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);const Mt=ee!==null?G.get(ee).__webglFramebuffer:null;h.bindFramebuffer(I.FRAMEBUFFER,Mt);const pt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Iu(I,pt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,nt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ve),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(nt),I.deleteSync(pt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,P=null,V=0){const z=Math.pow(2,-V),B=Math.floor(v.image.width*z),ve=Math.floor(v.image.height*z),Me=P!==null?P.x:0,ge=P!==null?P.y:0;$.setTexture2D(v,0),I.copyTexSubImage2D(I.TEXTURE_2D,V,0,0,Me,ge,B,ve),h.unbindTexture()},this.copyTextureToTexture=function(v,P,V=null,z=null,B=0,ve=0){let Me,ge,Te,we,Ge,qe,Ae,nt,Mt;const pt=v.isCompressedTexture?v.mipmaps[ve]:v.image;if(V!==null)Me=V.max.x-V.min.x,ge=V.max.y-V.min.y,Te=V.isBox3?V.max.z-V.min.z:1,we=V.min.x,Ge=V.min.y,qe=V.isBox3?V.min.z:0;else{const gt=Math.pow(2,-B);Me=Math.floor(pt.width*gt),ge=Math.floor(pt.height*gt),v.isDataArrayTexture?Te=pt.depth:v.isData3DTexture?Te=Math.floor(pt.depth*gt):Te=1,we=0,Ge=0,qe=0}z!==null?(Ae=z.x,nt=z.y,Mt=z.z):(Ae=0,nt=0,Mt=0);const ot=pe.convert(P.format),Lt=pe.convert(P.type);let Ee;P.isData3DTexture?($.setTexture3D(P,0),Ee=I.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?($.setTexture2DArray(P,0),Ee=I.TEXTURE_2D_ARRAY):($.setTexture2D(P,0),Ee=I.TEXTURE_2D),h.activeTexture(I.TEXTURE0),h.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,P.flipY),h.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),h.pixelStorei(I.UNPACK_ALIGNMENT,P.unpackAlignment);const Dt=h.getParameter(I.UNPACK_ROW_LENGTH),Qe=h.getParameter(I.UNPACK_IMAGE_HEIGHT),Wt=h.getParameter(I.UNPACK_SKIP_PIXELS),vn=h.getParameter(I.UNPACK_SKIP_ROWS),On=h.getParameter(I.UNPACK_SKIP_IMAGES);h.pixelStorei(I.UNPACK_ROW_LENGTH,pt.width),h.pixelStorei(I.UNPACK_IMAGE_HEIGHT,pt.height),h.pixelStorei(I.UNPACK_SKIP_PIXELS,we),h.pixelStorei(I.UNPACK_SKIP_ROWS,Ge),h.pixelStorei(I.UNPACK_SKIP_IMAGES,qe);const ui=v.isDataArrayTexture||v.isData3DTexture,at=P.isDataArrayTexture||P.isData3DTexture;if(v.isDepthTexture){const gt=G.get(v),zn=G.get(P),ct=G.get(gt.__renderTarget),Bn=G.get(zn.__renderTarget);h.bindFramebuffer(I.READ_FRAMEBUFFER,ct.__webglFramebuffer),h.bindFramebuffer(I.DRAW_FRAMEBUFFER,Bn.__webglFramebuffer);for(let fi=0;fi<Te;fi++)ui&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,G.get(v).__webglTexture,B,qe+fi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,G.get(P).__webglTexture,ve,Mt+fi)),I.blitFramebuffer(we,Ge,Me,ge,Ae,nt,Me,ge,I.DEPTH_BUFFER_BIT,I.NEAREST);h.bindFramebuffer(I.READ_FRAMEBUFFER,null),h.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(B!==0||v.isRenderTargetTexture||G.has(v)){const gt=G.get(v),zn=G.get(P);h.bindFramebuffer(I.READ_FRAMEBUFFER,U),h.bindFramebuffer(I.DRAW_FRAMEBUFFER,Z);for(let ct=0;ct<Te;ct++)ui?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,gt.__webglTexture,B,qe+ct):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,gt.__webglTexture,B),at?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,zn.__webglTexture,ve,Mt+ct):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,zn.__webglTexture,ve),B!==0?I.blitFramebuffer(we,Ge,Me,ge,Ae,nt,Me,ge,I.COLOR_BUFFER_BIT,I.NEAREST):at?I.copyTexSubImage3D(Ee,ve,Ae,nt,Mt+ct,we,Ge,Me,ge):I.copyTexSubImage2D(Ee,ve,Ae,nt,we,Ge,Me,ge);h.bindFramebuffer(I.READ_FRAMEBUFFER,null),h.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else at?v.isDataTexture||v.isData3DTexture?I.texSubImage3D(Ee,ve,Ae,nt,Mt,Me,ge,Te,ot,Lt,pt.data):P.isCompressedArrayTexture?I.compressedTexSubImage3D(Ee,ve,Ae,nt,Mt,Me,ge,Te,ot,pt.data):I.texSubImage3D(Ee,ve,Ae,nt,Mt,Me,ge,Te,ot,Lt,pt):v.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ve,Ae,nt,Me,ge,ot,Lt,pt.data):v.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ve,Ae,nt,pt.width,pt.height,ot,pt.data):I.texSubImage2D(I.TEXTURE_2D,ve,Ae,nt,Me,ge,ot,Lt,pt);h.pixelStorei(I.UNPACK_ROW_LENGTH,Dt),h.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Qe),h.pixelStorei(I.UNPACK_SKIP_PIXELS,Wt),h.pixelStorei(I.UNPACK_SKIP_ROWS,vn),h.pixelStorei(I.UNPACK_SKIP_IMAGES,On),ve===0&&P.generateMipmaps&&I.generateMipmap(Ee),h.unbindTexture()},this.initRenderTarget=function(v){G.get(v).__webglFramebuffer===void 0&&$.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?$.setTextureCube(v,0):v.isData3DTexture?$.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?$.setTexture2DArray(v,0):$.setTexture2D(v,0),h.unbindTexture()},this.resetState=function(){k=0,W=0,ee=null,h.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ho}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(t),n.unpackColorSpace=Je._getUnpackColorSpace()}}const Va={hud:0,health:0,topbar:0,minimap:0,capture:0},Yi={hud:new Set,health:new Set,topbar:new Set,minimap:new Set,capture:new Set};function Fi(e){Va[e]=(Va[e]||0)+1;const t=Yi[e];t&&t.forEach(n=>n())}function j2(e){return Va[e]||0}function Z2(e,t){let n=Yi[e];return n||(n=Yi[e]=new Set),n.add(t),()=>{Yi[e]&&Yi[e].delete(t)}}let Ys=!1;function Q2(e){Ys!==e&&(Ys=e,Fi("hud"))}let js=!1;function J2(e){js!==e&&(js=e,Fi("topbar"))}function b0(e=500){const t=Math.max(1,e);let n=0,i=null,r=0;return{get fps(){return r},tick(a){i===null&&(i=a),n+=1;const o=a-i;return o>=t&&(r=Math.round(n*1e3/o),n=0,i=a),r}}}const vc=b0();function ew(e){return vc.tick(e)}function tw(){return vc.fps}function nw(e){return e%3===0}const iw=10,x0=20,bc=[6,12,18,24];function xc(e="ig"){return{requisition:e==="necrons"||e==="necron"?1500:1e3,energy:100}}function S0(e){const t=e.hasListeningPost?Math.max(1,e.lpTier||0):e.lpTier||0;return bc[Math.max(0,Math.min(3,t))]}const Zs="https://pub-049421362e9a4a6c993ec5803e976140.r2.dev".replace(/\/+$/,"");function Qr(e){if(!e)return e;if(Zs){const t=String(e).replace(/^\/+/,"");return`${Zs}/${t}`}return e}const Wa="https://pub-049421362e9a4a6c993ec5803e976140.r2.dev".replace(/\/+$/,"");function E0(){return Wa}function M0(e){if(!e||/^(https?:|data:|blob:)/.test(e))return e;if(Wa){const t=String(e).replace(/^\/+/,"");return`${Wa}/${t}`}return e}const Qs="https://pub-049421362e9a4a6c993ec5803e976140.r2.dev".replace(/\/+$/,"");function T0(e){return!e||typeof e!="string"||!e.includes("/")||/^(https?:|data:|blob:)/.test(e)||e.startsWith("/")||!Qs?e:`${Qs}/${e.replace(/^\/+/,"")}`}const A0=Object.freeze(Object.defineProperty({__proto__:null,assetUrl:T0,mapBase:E0,mapUrl:M0,modelUrl:Qr},Symbol.toStringTag,{value:"Module"}));function Sc(e,t=!1){const n=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),r=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,l=new kt;let d=0;for(let f=0;f<e.length;++f){const c=e[f];let u=0;if(n!==(c.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in c.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(c.attributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(s!==c.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in c.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(c.morphAttributes[p])}if(t){let p;if(n)p=c.index.count;else if(c.attributes.position!==void 0)p=c.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(d,p,f),d+=p}}if(n){let f=0;const c=[];for(let u=0;u<e.length;++u){const p=e[u].index;for(let b=0;b<p.count;++b)c.push(p.getX(b)+f);f+=e[u].attributes.position.count}l.setIndex(c)}for(const f in a){const c=Js(a[f]);if(!c)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,c)}for(const f in o){const c=o[f][0].length;if(c!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let u=0;u<c;++u){const p=[];for(let A=0;A<o[f].length;++A)p.push(o[f][A][u]);const b=Js(p);if(!b)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(b)}}}return l}function Js(e){let t,n,i,r=-1,a=0;for(let d=0;d<e.length;++d){const f=e[d];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=f.itemSize),n!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=f.gpuType),r!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=f.count*n}const o=new t(a),s=new Kn(o,n,i);let l=0;for(let d=0;d<e.length;++d){const f=e[d];if(f.isInterleavedBufferAttribute){const c=l/n;for(let u=0,p=f.count;u<p;u++)for(let b=0;b<n;b++){const A=f.getComponent(u,b);s.setComponent(u+c,b,A)}}else o.set(f.array,l);l+=f.count*n}return r!==void 0&&(s.gpuType=r),s}function el(e,t){if(t===Vf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(t===Na||t===tc){let n=e.getIndex();if(n===null){const a=[],o=e.getAttribute("position");if(o!==void 0){for(let s=0;s<o.count;s++)a.push(s);e.setIndex(a),n=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}const i=n.count-2,r=[];if(t===Na)for(let a=1;a<=i;a++)r.push(n.getX(0)),r.push(n.getX(a)),r.push(n.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(r.push(n.getX(a)),r.push(n.getX(a+1)),r.push(n.getX(a+2))):(r.push(n.getX(a+2)),r.push(n.getX(a+1)),r.push(n.getX(a)));return r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),e.setIndex(r),e.clearGroups(),e}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),e}function Ec(e){const t=new Map,n=new Map,i=e.clone();return Mc(e,i,function(r,a){t.set(a,r),n.set(r,a)}),i.traverse(function(r){if(!r.isSkinnedMesh)return;const a=r,o=t.get(r),s=o.skeleton.bones;a.skeleton=o.skeleton.clone(),a.bindMatrix.copy(o.bindMatrix),a.skeleton.bones=s.map(function(l){return n.get(l)}),a.bind(a.skeleton,a.bindMatrix)}),i}function Mc(e,t,n){n(e,t);for(let i=0;i<e.children.length;i++)Mc(e.children[i],t.children[i],n)}class y0 extends Gr{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(n){return new L0(n)}),this.register(function(n){return new I0(n)}),this.register(function(n){return new G0(n)}),this.register(function(n){return new H0(n)}),this.register(function(n){return new V0(n)}),this.register(function(n){return new U0(n)}),this.register(function(n){return new N0(n)}),this.register(function(n){return new k0(n)}),this.register(function(n){return new F0(n)}),this.register(function(n){return new P0(n)}),this.register(function(n){return new O0(n)}),this.register(function(n){return new D0(n)}),this.register(function(n){return new B0(n)}),this.register(function(n){return new z0(n)}),this.register(function(n){return new w0(n)}),this.register(function(n){return new tl(n,We.EXT_MESHOPT_COMPRESSION)}),this.register(function(n){return new tl(n,We.KHR_MESHOPT_COMPRESSION)}),this.register(function(n){return new W0(n)})}load(t,n,i,r){const a=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const d=xi.extractUrlBase(t);o=xi.resolveURL(d,this.path)}else o=xi.extractUrlBase(t);this.manager.itemStart(t);const s=function(d){r?r(d):console.error(d),a.manager.itemError(t),a.manager.itemEnd(t)},l=new oo(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(d){try{a.parse(d,o,function(f){n(f),a.manager.itemEnd(t)},s)}catch(f){s(f)}},i,s)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,n,i,r){let a;const o={},s={},l=new TextDecoder;if(typeof t=="string")a=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===Tc){try{o[We.KHR_BINARY_GLTF]=new X0(t)}catch(c){r&&r(c);return}a=JSON.parse(o[We.KHR_BINARY_GLTF].content)}else a=JSON.parse(l.decode(t));else a=t;if(a.asset===void 0||a.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const d=new rv(a,{path:n||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});d.fileLoader.setRequestHeader(this.requestHeader);for(let f=0;f<this.pluginCallbacks.length;f++){const c=this.pluginCallbacks[f](d);c.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),s[c.name]=c,o[c.name]=!0}if(a.extensionsUsed)for(let f=0;f<a.extensionsUsed.length;++f){const c=a.extensionsUsed[f],u=a.extensionsRequired||[];switch(c){case We.KHR_MATERIALS_UNLIT:o[c]=new C0;break;case We.KHR_DRACO_MESH_COMPRESSION:o[c]=new $0(a,this.dracoLoader);break;case We.KHR_TEXTURE_TRANSFORM:o[c]=new q0;break;case We.KHR_MESH_QUANTIZATION:o[c]=new K0;break;default:u.indexOf(c)>=0&&s[c]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+c+'".')}}d.setExtensions(o),d.setPlugins(s),d.parse(i,r)}parseAsync(t,n){const i=this;return new Promise(function(r,a){i.parse(t,n,r,a)})}}function R0(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function St(e,t,n){const i=e.json.materials[t];return i.extensions&&i.extensions[n]?i.extensions[n]:null}const We={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class w0{constructor(t){this.parser=t,this.name=We.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,n=this.parser.json.nodes||[];for(let i=0,r=n.length;i<r;i++){const a=n[i];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(t){const n=this.parser,i="light:"+t;let r=n.cache.get(i);if(r)return r;const a=n.json,l=((a.extensions&&a.extensions[this.name]||{}).lights||[])[t];let d;const f=new ye(16777215);l.color!==void 0&&f.setRGB(l.color[0],l.color[1],l.color[2],mn);const c=l.range!==void 0?l.range:0;switch(l.type){case"directional":d=new ji(f),d.target.position.set(0,0,-1),d.add(d.target);break;case"point":d=new ka(f),d.distance=c;break;case"spot":d=new nc(f),d.distance=c,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,d.angle=l.spot.outerConeAngle,d.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,d.target.position.set(0,0,-1),d.add(d.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return d.position.set(0,0,0),En(d,l),l.intensity!==void 0&&(d.intensity=l.intensity),d.name=n.createUniqueName(l.name||"light_"+t),r=Promise.resolve(d),n.cache.add(i,r),r}getDependency(t,n){if(t==="light")return this._loadLight(n)}createNodeAttachment(t){const n=this,i=this.parser,a=i.json.nodes[t],s=(a.extensions&&a.extensions[this.name]||{}).light;return s===void 0?null:this._loadLight(s).then(function(l){return i._getNodeRef(n.cache,s,l)})}}class C0{constructor(){this.name=We.KHR_MATERIALS_UNLIT}getMaterialType(){return pn}extendParams(t,n,i){const r=[];t.color=new ye(1,1,1),t.opacity=1;const a=n.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){const o=a.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],mn),t.opacity=o[3]}a.baseColorTexture!==void 0&&r.push(i.assignTexture(t,"map",a.baseColorTexture,vt))}return Promise.all(r)}}class P0{constructor(t){this.parser=t,this.name=We.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,n){const i=St(this.parser,t,this.name);return i===null||i.emissiveStrength!==void 0&&(n.emissiveIntensity=i.emissiveStrength),Promise.resolve()}}class L0{constructor(t){this.parser=t,this.name=We.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){return St(this.parser,t,this.name)!==null?Ln:null}extendMaterialParams(t,n){const i=St(this.parser,t,this.name);if(i===null)return Promise.resolve();const r=[];if(i.clearcoatFactor!==void 0&&(n.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(n,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(n.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(n,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(n,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){const a=i.clearcoatNormalTexture.scale;n.clearcoatNormalScale=new Pt(a,a)}return Promise.all(r)}}class I0{constructor(t){this.parser=t,this.name=We.KHR_MATERIALS_DISPERSION}getMaterialType(t){return St(this.parser,t,this.name)!==null?Ln:null}extendMaterialParams(t,n){const i=St(this.parser,t,this.name);return i===null||(n.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}}class D0{constructor(t){this.parser=t,this.name=We.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){return St(this.parser,t,this.name)!==null?Ln:null}extendMaterialParams(t,n){const i=St(this.parser,t,this.name);if(i===null)return Promise.resolve();const r=[];return i.iridescenceFactor!==void 0&&(n.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(n,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(n.iridescenceIOR=i.iridescenceIor),n.iridescenceThicknessRange===void 0&&(n.iridescenceThicknessRange=[100,400]),i.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessRange[0]=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessRange[1]=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(n,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(r)}}class U0{constructor(t){this.parser=t,this.name=We.KHR_MATERIALS_SHEEN}getMaterialType(t){return St(this.parser,t,this.name)!==null?Ln:null}extendMaterialParams(t,n){const i=St(this.parser,t,this.name);if(i===null)return Promise.resolve();const r=[];if(n.sheenColor=new ye(0,0,0),n.sheenRoughness=0,n.sheen=1,i.sheenColorFactor!==void 0){const a=i.sheenColorFactor;n.sheenColor.setRGB(a[0],a[1],a[2],mn)}return i.sheenRoughnessFactor!==void 0&&(n.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(n,"sheenColorMap",i.sheenColorTexture,vt)),i.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(n,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(r)}}class N0{constructor(t){this.parser=t,this.name=We.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){return St(this.parser,t,this.name)!==null?Ln:null}extendMaterialParams(t,n){const i=St(this.parser,t,this.name);if(i===null)return Promise.resolve();const r=[];return i.transmissionFactor!==void 0&&(n.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(n,"transmissionMap",i.transmissionTexture)),Promise.all(r)}}class k0{constructor(t){this.parser=t,this.name=We.KHR_MATERIALS_VOLUME}getMaterialType(t){return St(this.parser,t,this.name)!==null?Ln:null}extendMaterialParams(t,n){const i=St(this.parser,t,this.name);if(i===null)return Promise.resolve();const r=[];n.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(n,"thicknessMap",i.thicknessTexture)),n.attenuationDistance=i.attenuationDistance||1/0;const a=i.attenuationColor||[1,1,1];return n.attenuationColor=new ye().setRGB(a[0],a[1],a[2],mn),Promise.all(r)}}class F0{constructor(t){this.parser=t,this.name=We.KHR_MATERIALS_IOR}getMaterialType(t){return St(this.parser,t,this.name)!==null?Ln:null}extendMaterialParams(t,n){const i=St(this.parser,t,this.name);return i===null||(n.ior=i.ior!==void 0?i.ior:1.5,n.ior===0&&(n.ior=1e3)),Promise.resolve()}}class O0{constructor(t){this.parser=t,this.name=We.KHR_MATERIALS_SPECULAR}getMaterialType(t){return St(this.parser,t,this.name)!==null?Ln:null}extendMaterialParams(t,n){const i=St(this.parser,t,this.name);if(i===null)return Promise.resolve();const r=[];n.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&r.push(this.parser.assignTexture(n,"specularIntensityMap",i.specularTexture));const a=i.specularColorFactor||[1,1,1];return n.specularColor=new ye().setRGB(a[0],a[1],a[2],mn),i.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(n,"specularColorMap",i.specularColorTexture,vt)),Promise.all(r)}}class z0{constructor(t){this.parser=t,this.name=We.EXT_MATERIALS_BUMP}getMaterialType(t){return St(this.parser,t,this.name)!==null?Ln:null}extendMaterialParams(t,n){const i=St(this.parser,t,this.name);if(i===null)return Promise.resolve();const r=[];return n.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&r.push(this.parser.assignTexture(n,"bumpMap",i.bumpTexture)),Promise.all(r)}}class B0{constructor(t){this.parser=t,this.name=We.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){return St(this.parser,t,this.name)!==null?Ln:null}extendMaterialParams(t,n){const i=St(this.parser,t,this.name);if(i===null)return Promise.resolve();const r=[];return i.anisotropyStrength!==void 0&&(n.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(n.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(n,"anisotropyMap",i.anisotropyTexture)),Promise.all(r)}}class G0{constructor(t){this.parser=t,this.name=We.KHR_TEXTURE_BASISU}loadTexture(t){const n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[this.name])return null;const a=r.extensions[this.name],o=n.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return n.loadTextureImage(t,a.source,o)}}class H0{constructor(t){this.parser=t,this.name=We.EXT_TEXTURE_WEBP}loadTexture(t){const n=this.name,i=this.parser,r=i.json,a=r.textures[t];if(!a.extensions||!a.extensions[n])return null;const o=a.extensions[n],s=r.images[o.source];let l=i.textureLoader;if(s.uri){const d=i.options.manager.getHandler(s.uri);d!==null&&(l=d)}return i.loadTextureImage(t,o.source,l)}}class V0{constructor(t){this.parser=t,this.name=We.EXT_TEXTURE_AVIF}loadTexture(t){const n=this.name,i=this.parser,r=i.json,a=r.textures[t];if(!a.extensions||!a.extensions[n])return null;const o=a.extensions[n],s=r.images[o.source];let l=i.textureLoader;if(s.uri){const d=i.options.manager.getHandler(s.uri);d!==null&&(l=d)}return i.loadTextureImage(t,o.source,l)}}class tl{constructor(t,n){this.name=n,this.parser=t}loadBufferView(t){const n=this.parser.json,i=n.bufferViews[t];if(i.extensions&&i.extensions[this.name]){const r=i.extensions[this.name],a=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(s){const l=r.byteOffset||0,d=r.byteLength||0,f=r.count,c=r.byteStride,u=new Uint8Array(s,l,d);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(f,c,u,r.mode,r.filter).then(function(p){return p.buffer}):o.ready.then(function(){const p=new ArrayBuffer(f*c);return o.decodeGltfBuffer(new Uint8Array(p),f,c,u,r.mode,r.filter),p})})}else return null}}class W0{constructor(t){this.name=We.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const n=this.parser.json,i=n.nodes[t];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const r=n.meshes[i.mesh];for(const d of r.primitives)if(d.mode!==Xt.TRIANGLES&&d.mode!==Xt.TRIANGLE_STRIP&&d.mode!==Xt.TRIANGLE_FAN&&d.mode!==void 0)return null;const o=i.extensions[this.name].attributes,s=[],l={};for(const d in o)s.push(this.parser.getDependency("accessor",o[d]).then(f=>(l[d]=f,l[d])));return s.length<1?null:(s.push(this.parser.createNodeMesh(t)),Promise.all(s).then(d=>{const f=d.pop(),c=f.isGroup?f.children:[f],u=d[0].count,p=[];for(const b of c){const A=new je,m=new xe,_=new Bt,R=new xe(1,1,1),w=new Wf(b.geometry,b.material,u);for(let M=0;M<u;M++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&_.fromBufferAttribute(l.ROTATION,M),l.SCALE&&R.fromBufferAttribute(l.SCALE,M),w.setMatrixAt(M,A.compose(m,_,R));let x=null;for(const M in l)if(M==="_COLOR_0"){const E=l[M];w.instanceColor=new Ts(E.array,E.itemSize,E.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(x===null){const C=w.geometry;x=new kt,x.name=C.name;for(const g in C.attributes)x.setAttribute(g,C.attributes[g]);for(const g in C.morphAttributes)x.morphAttributes[g]=C.morphAttributes[g];C.index!==null&&x.setIndex(C.index),x.morphTargetsRelative=C.morphTargetsRelative;for(const g of C.groups)x.addGroup(g.start,g.count,g.materialIndex);C.boundingBox!==null&&(x.boundingBox=C.boundingBox.clone()),C.boundingSphere!==null&&(x.boundingSphere=C.boundingSphere.clone()),x.drawRange.start=C.drawRange.start,x.drawRange.count=C.drawRange.count,x.userData=Object.assign({},C.userData),w.geometry=x}const E=l[M];x.setAttribute(M,new Ts(E.array,E.itemSize,E.normalized))}gi.prototype.copy.call(w,b),this.parser.assignFinalMaterial(w),p.push(w)}return f.isGroup?(f.clear(),f.add(...p),f):p[0]}))}}const Tc="glTF",Vi=12,nl={JSON:1313821514,BIN:5130562};class X0{constructor(t){this.name=We.KHR_BINARY_GLTF,this.content=null,this.body=null;const n=new DataView(t,0,Vi),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(t.slice(0,4))),version:n.getUint32(4,!0),length:n.getUint32(8,!0)},this.header.magic!==Tc)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const r=this.header.length-Vi,a=new DataView(t,Vi);let o=0;for(;o<r;){const s=a.getUint32(o,!0);o+=4;const l=a.getUint32(o,!0);if(o+=4,l===nl.JSON){const d=new Uint8Array(t,Vi+o,s);this.content=i.decode(d)}else if(l===nl.BIN){const d=Vi+o;this.body=t.slice(d,d+s)}o+=s}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class $0{constructor(t,n){if(!n)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=We.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=n,this.dracoLoader.preload()}decodePrimitive(t,n){const i=this.json,r=this.dracoLoader,a=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,s={},l={},d={};for(const f in o){const c=Xa[f]||f.toLowerCase();s[c]=o[f]}for(const f in t.attributes){const c=Xa[f]||f.toLowerCase();if(o[f]!==void 0){const u=i.accessors[t.attributes[f]],p=Ei[u.componentType];d[c]=p.name,l[c]=u.normalized===!0}}return n.getDependency("bufferView",a).then(function(f){return new Promise(function(c,u){r.decodeDracoFile(f,function(p){for(const b in p.attributes){const A=p.attributes[b],m=l[b];m!==void 0&&(A.normalized=m)}c(p)},s,d,mn,u)})})}}class q0{constructor(){this.name=We.KHR_TEXTURE_TRANSFORM}extendTexture(t,n){if((n.texCoord===void 0||n.texCoord===t.channel)&&n.offset===void 0&&n.rotation===void 0&&n.scale===void 0)return t;if(t=t.clone(),n.texCoord!==void 0&&(t.channel=n.texCoord),n.offset!==void 0&&t.offset.fromArray(n.offset),n.rotation!==void 0&&(t.rotation=n.rotation),n.scale!==void 0&&t.repeat.fromArray(n.scale),n.rotation!==void 0){const i=Math.cos(t.rotation),r=Math.sin(t.rotation);t.matrix.set(t.repeat.x*i,t.repeat.y*r,t.offset.x,-t.repeat.x*r,t.repeat.y*i,t.offset.y,0,0,1),t.matrixAutoUpdate=!1}return t.needsUpdate=!0,t}}class K0{constructor(){this.name=We.KHR_MESH_QUANTIZATION}}class Ac extends Qf{constructor(t,n,i,r){super(t,n,i,r)}copySampleValue_(t){const n=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=t*r*3+r;for(let o=0;o!==r;o++)n[o]=i[a+o];return n}interpolate_(t,n,i,r){const a=this.resultBuffer,o=this.sampleValues,s=this.valueSize,l=s*2,d=s*3,f=r-n,c=(i-n)/f,u=c*c,p=u*c,b=t*d,A=b-d,m=-2*p+3*u,_=p-u,R=1-m,w=_-u+c;for(let x=0;x!==s;x++){const M=o[A+x+s],E=o[A+x+l]*f,C=o[b+x+s],g=o[b+x]*f;a[x]=R*M+w*E+m*C+_*g}return a}}const Y0=new Bt;class j0 extends Ac{interpolate_(t,n,i,r){const a=super.interpolate_(t,n,i,r);return Y0.fromArray(a).normalize().toArray(a),a}}const Xt={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ei={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},il={9728:Nn,9729:It,9984:Ul,9985:Mr,9986:$i,9987:Un},rl={33071:Ai,33648:Dl,10497:yi},_a={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Xa={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Gn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Z0={CUBICSPLINE:void 0,LINEAR:oc,STEP:jf},ma={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Q0(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new rr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ti})),e.DefaultMaterial}function ei(e,t,n){for(const i in n.extensions)e[i]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[i]=n.extensions[i])}function En(e,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(e.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function J0(e,t,n){let i=!1,r=!1,a=!1;for(let d=0,f=t.length;d<f;d++){const c=t[d];if(c.POSITION!==void 0&&(i=!0),c.NORMAL!==void 0&&(r=!0),c.COLOR_0!==void 0&&(a=!0),i&&r&&a)break}if(!i&&!r&&!a)return Promise.resolve(e);const o=[],s=[],l=[];for(let d=0,f=t.length;d<f;d++){const c=t[d];if(i){const u=c.POSITION!==void 0?n.getDependency("accessor",c.POSITION):e.attributes.position;o.push(u)}if(r){const u=c.NORMAL!==void 0?n.getDependency("accessor",c.NORMAL):e.attributes.normal;s.push(u)}if(a){const u=c.COLOR_0!==void 0?n.getDependency("accessor",c.COLOR_0):e.attributes.color;l.push(u)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(l)]).then(function(d){const f=d[0],c=d[1],u=d[2];return i&&(e.morphAttributes.position=f),r&&(e.morphAttributes.normal=c),a&&(e.morphAttributes.color=u),e.morphTargetsRelative=!0,e})}function ev(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,i=t.weights.length;n<i;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){const n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let i=0,r=n.length;i<r;i++)e.morphTargetDictionary[n[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function tv(e){let t;const n=e.extensions&&e.extensions[We.KHR_DRACO_MESH_COMPRESSION];if(n?t="draco:"+n.bufferView+":"+n.indices+":"+ha(n.attributes):t=e.indices+":"+ha(e.attributes)+":"+e.mode,e.targets!==void 0)for(let i=0,r=e.targets.length;i<r;i++)t+=":"+ha(e.targets[i]);return t}function ha(e){let t="";const n=Object.keys(e).sort();for(let i=0,r=n.length;i<r;i++)t+=n[i]+":"+e[n[i]]+";";return t}function $a(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function nv(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?"image/jpeg":e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?"image/webp":e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const iv=new je;class rv{constructor(t={},n={}){this.json=t,this.extensions={},this.plugins={},this.options=n,this.cache=new R0,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,r=-1,a=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const s=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(s)===!0;const l=s.match(/Version\/(\d+)/);r=i&&l?parseInt(l[1],10):-1,a=s.indexOf("Firefox")>-1,o=a?s.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&r<17||a&&o<98?this.textureLoader=new so(this.options.manager):this.textureLoader=new Xf(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new oo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,n){const i=this,r=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){const s={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:i,userData:{}};return ei(a,s,r),En(s,r),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(s)})).then(function(){for(const l of s.scenes)l.updateMatrixWorld();t(s)})}).catch(n)}_markDefs(){const t=this.json.nodes||[],n=this.json.skins||[],i=this.json.meshes||[];for(let r=0,a=n.length;r<a;r++){const o=n[r].joints;for(let s=0,l=o.length;s<l;s++)t[o[s]].isBone=!0}for(let r=0,a=t.length;r<a;r++){const o=t[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,n){n!==void 0&&(t.refs[n]===void 0&&(t.refs[n]=t.uses[n]=0),t.refs[n]++)}_getNodeRef(t,n,i){if(t.refs[n]<=1)return i;const r=i.clone(),a=(o,s)=>{const l=this.associations.get(o);l!=null&&this.associations.set(s,l);for(const[d,f]of o.children.entries())a(f,s.children[d])};return a(i,r),r.name+="_instance_"+t.uses[n]++,r}_invokeOne(t){const n=Object.values(this.plugins);n.push(this);for(let i=0;i<n.length;i++){const r=t(n[i]);if(r)return r}return null}_invokeAll(t){const n=Object.values(this.plugins);n.unshift(this);const i=[];for(let r=0;r<n.length;r++){const a=t(n[r]);a&&i.push(a)}return i}getDependency(t,n){const i=t+":"+n;let r=this.cache.get(i);if(!r){switch(t){case"scene":r=this.loadScene(n);break;case"node":r=this._invokeOne(function(a){return a.loadNode&&a.loadNode(n)});break;case"mesh":r=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(n)});break;case"accessor":r=this.loadAccessor(n);break;case"bufferView":r=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(n)});break;case"buffer":r=this.loadBuffer(n);break;case"material":r=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(n)});break;case"texture":r=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(n)});break;case"skin":r=this.loadSkin(n);break;case"animation":r=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(n)});break;case"camera":r=this.loadCamera(n);break;default:if(r=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(t,n)}),!r)throw new Error("Unknown type: "+t);break}this.cache.add(i,r)}return r}getDependencies(t){let n=this.cache.get(t);if(!n){const i=this,r=this.json[t+(t==="mesh"?"es":"s")]||[];n=Promise.all(r.map(function(a,o){return i.getDependency(t,o)})),this.cache.add(t,n)}return n}loadBuffer(t){const n=this.json.buffers[t],i=this.fileLoader;if(n.type&&n.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+n.type+" buffer type is not supported.");if(n.uri===void 0&&t===0)return Promise.resolve(this.extensions[We.KHR_BINARY_GLTF].body);const r=this.options;return new Promise(function(a,o){i.load(xi.resolveURL(n.uri,r.path),a,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+n.uri+'".'))})})}loadBufferView(t){const n=this.json.bufferViews[t];return this.getDependency("buffer",n.buffer).then(function(i){const r=n.byteLength||0,a=n.byteOffset||0;return i.slice(a,a+r)})}loadAccessor(t){const n=this,i=this.json,r=this.json.accessors[t];if(r.bufferView===void 0&&r.sparse===void 0){const o=_a[r.type],s=Ei[r.componentType],l=r.normalized===!0,d=new s(r.count*o);return Promise.resolve(new Kn(d,o,l))}const a=[];return r.bufferView!==void 0?a.push(this.getDependency("bufferView",r.bufferView)):a.push(null),r.sparse!==void 0&&(a.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(a).then(function(o){const s=o[0],l=_a[r.type],d=Ei[r.componentType],f=d.BYTES_PER_ELEMENT,c=f*l,u=r.byteOffset||0,p=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,b=r.normalized===!0;let A,m;if(p&&p!==c){const _=Math.floor(u/p),R="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+_+":"+r.count;let w=n.cache.get(R);w||(A=new d(s,_*p,r.count*p/f),w=new $f(A,p/f),n.cache.add(R,w)),m=new Zf(w,l,u%p/f,b)}else s===null?A=new d(r.count*l):A=new d(s,u,r.count*l),m=new Kn(A,l,b);if(r.sparse!==void 0){const _=_a.SCALAR,R=Ei[r.sparse.indices.componentType],w=r.sparse.indices.byteOffset||0,x=r.sparse.values.byteOffset||0,M=new R(o[1],w,r.sparse.count*_),E=new d(o[2],x,r.sparse.count*l);s!==null&&(m=new Kn(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let C=0,g=M.length;C<g;C++){const S=M[C];if(m.setX(S,E[C*l]),l>=2&&m.setY(S,E[C*l+1]),l>=3&&m.setZ(S,E[C*l+2]),l>=4&&m.setW(S,E[C*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=b}return m})}loadTexture(t){const n=this.json,i=this.options,a=n.textures[t].source,o=n.images[a];let s=this.textureLoader;if(o.uri){const l=i.manager.getHandler(o.uri);l!==null&&(s=l)}return this.loadTextureImage(t,a,s)}loadTextureImage(t,n,i){const r=this,a=this.json,o=a.textures[t],s=a.images[n],l=(s.uri||s.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const d=this.loadImageSource(n,i).then(function(f){f.flipY=!1,f.name=o.name||s.name||"",f.name===""&&typeof s.uri=="string"&&s.uri.startsWith("data:image/")===!1&&(f.name=s.uri);const u=(a.samplers||{})[o.sampler]||{};return f.magFilter=il[u.magFilter]||It,f.minFilter=il[u.minFilter]||Un,f.wrapS=rl[u.wrapS]||yi,f.wrapT=rl[u.wrapT]||yi,f.generateMipmaps=!f.isCompressedTexture&&f.minFilter!==Nn&&f.minFilter!==It,r.associations.set(f,{textures:t}),f}).catch(function(){return null});return this.textureCache[l]=d,d}loadImageSource(t,n){const i=this,r=this.json,a=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(c=>c.clone());const o=r.images[t],s=self.URL||self.webkitURL;let l=o.uri||"",d=!1;if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(c){d=!0;const u=new Blob([c],{type:o.mimeType});return l=s.createObjectURL(u),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const f=Promise.resolve(l).then(function(c){return new Promise(function(u,p){let b=u;n.isImageBitmapLoader===!0&&(b=function(A){const m=new ir(A);m.needsUpdate=!0,u(m)}),n.load(xi.resolveURL(c,a.path),b,void 0,p)})}).then(function(c){return d===!0&&s.revokeObjectURL(l),En(c,o),c.userData.mimeType=o.mimeType||nv(o.uri),c}).catch(function(c){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),c});return this.sourceCache[t]=f,f}assignTexture(t,n,i,r){const a=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),a.extensions[We.KHR_TEXTURE_TRANSFORM]){const s=i.extensions!==void 0?i.extensions[We.KHR_TEXTURE_TRANSFORM]:void 0;if(s){const l=a.associations.get(o);o=a.extensions[We.KHR_TEXTURE_TRANSFORM].extendTexture(o,s),a.associations.set(o,l)}}return r!==void 0&&(o.colorSpace=r),t[n]=o,o})}assignFinalMaterial(t){const n=t.geometry;let i=t.material;const r=n.attributes.tangent===void 0,a=n.attributes.color!==void 0,o=n.attributes.normal===void 0;if(t.isPoints){const s="PointsMaterial:"+i.uuid;let l=this.cache.get(s);l||(l=new qf,aa.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(s,l)),i=l}else if(t.isLine){const s="LineBasicMaterial:"+i.uuid;let l=this.cache.get(s);l||(l=new Yr,aa.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(s,l)),i=l}if(r||a||o){let s="ClonedMaterial:"+i.uuid+":";r&&(s+="derivative-tangents:"),a&&(s+="vertex-colors:"),o&&(s+="flat-shading:");let l=this.cache.get(s);l||(l=i.clone(),a&&(l.vertexColors=!0),o&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(s,l),this.associations.set(l,this.associations.get(i))),i=l}t.material=i}getMaterialType(){return rr}loadMaterial(t){const n=this,i=this.json,r=this.extensions,a=i.materials[t];let o;const s={},l=a.extensions||{},d=[];if(l[We.KHR_MATERIALS_UNLIT]){const c=r[We.KHR_MATERIALS_UNLIT];o=c.getMaterialType(),d.push(c.extendParams(s,a,n))}else{const c=a.pbrMetallicRoughness||{};if(s.color=new ye(1,1,1),s.opacity=1,Array.isArray(c.baseColorFactor)){const u=c.baseColorFactor;s.color.setRGB(u[0],u[1],u[2],mn),s.opacity=u[3]}c.baseColorTexture!==void 0&&d.push(n.assignTexture(s,"map",c.baseColorTexture,vt)),s.metalness=c.metallicFactor!==void 0?c.metallicFactor:1,s.roughness=c.roughnessFactor!==void 0?c.roughnessFactor:1,c.metallicRoughnessTexture!==void 0&&(d.push(n.assignTexture(s,"metalnessMap",c.metallicRoughnessTexture)),d.push(n.assignTexture(s,"roughnessMap",c.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(t)}),d.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(t,s)})))}a.doubleSided===!0&&(s.side=$t);const f=a.alphaMode||ma.OPAQUE;if(f===ma.BLEND?(s.transparent=!0,s.depthWrite=!1):(s.transparent=!1,f===ma.MASK&&(s.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&o!==pn&&(d.push(n.assignTexture(s,"normalMap",a.normalTexture)),s.normalScale=new Pt(1,1),a.normalTexture.scale!==void 0)){const c=a.normalTexture.scale;s.normalScale.set(c,c)}if(a.occlusionTexture!==void 0&&o!==pn&&(d.push(n.assignTexture(s,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(s.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&o!==pn){const c=a.emissiveFactor;s.emissive=new ye().setRGB(c[0],c[1],c[2],mn)}return a.emissiveTexture!==void 0&&o!==pn&&d.push(n.assignTexture(s,"emissiveMap",a.emissiveTexture,vt)),Promise.all(d).then(function(){const c=new o(s);return a.name&&(c.name=a.name),En(c,a),n.associations.set(c,{materials:t}),a.extensions&&ei(r,c,a),c})}createUniqueName(t){const n=si.sanitizeNodeName(t||"");return n in this.nodeNamesUsed?n+"_"+ ++this.nodeNamesUsed[n]:(this.nodeNamesUsed[n]=0,n)}loadGeometries(t){const n=this,i=this.extensions,r=this.primitiveCache;function a(s){return i[We.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(s,n).then(function(l){return al(l,s,n)})}const o=[];for(let s=0,l=t.length;s<l;s++){const d=t[s],f=tv(d),c=r[f];if(c)o.push(c.promise);else{let u;d.extensions&&d.extensions[We.KHR_DRACO_MESH_COMPRESSION]?u=a(d):u=al(new kt,d,n),d.mode===Xt.TRIANGLE_STRIP?u=u.then(p=>el(p,tc)):d.mode===Xt.TRIANGLE_FAN&&(u=u.then(p=>el(p,Na))),r[f]={primitive:d,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(t){const n=this,i=this.json,r=this.extensions,a=i.meshes[t],o=a.primitives,s=[];for(let l=0,d=o.length;l<d;l++){const f=o[l].material===void 0?Q0(this.cache):this.getDependency("material",o[l].material);s.push(f)}return s.push(n.loadGeometries(o)),Promise.all(s).then(async function(l){const d=l.slice(0,l.length-1),f=l[l.length-1],c=[];for(let p=0,b=f.length;p<b;p++){const A=f[p],m=o[p];let _;const R=d[p];if(m.mode===Xt.TRIANGLES||m.mode===Xt.TRIANGLE_STRIP||m.mode===Xt.TRIANGLE_FAN||m.mode===void 0){const w=a.isSkinnedMesh===!0,x=A.hasAttribute("skinIndex")&&A.hasAttribute("skinWeight");w&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),_=w&&x?new lo(A,R):new ft(A,R),_.isSkinnedMesh===!0&&_.normalizeSkinWeights()}else if(m.mode===Xt.LINES)_=new ic(A,R);else if(m.mode===Xt.LINE_STRIP)_=new co(A,R);else if(m.mode===Xt.LINE_LOOP)_=new Kf(A,R);else if(m.mode===Xt.POINTS)_=new Yf(A,R);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(_.geometry.morphAttributes).length>0&&ev(_,a),_.name=n.createUniqueName(a.name||"mesh_"+t),En(_,a),m.extensions&&ei(r,_,m),n.assignFinalMaterial(_),c.push(_)}for(let p=0,b=c.length;p<b;p++)n.associations.set(c[p],{meshes:t,primitives:p});if(c.length===1)return a.extensions&&ei(r,c[0],a),c[0];const u=new Si;a.extensions&&ei(r,u,a),n.associations.set(u,{meshes:t});for(let p=0,b=c.length;p<b;p++)u.add(c[p]);return u})}loadCamera(t){let n;const i=this.json.cameras[t],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?n=new ri(ht.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(n=new ao(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(n.name=this.createUniqueName(i.name)),En(n,i),Promise.resolve(n)}loadSkin(t){const n=this.json.skins[t],i=[];for(let r=0,a=n.joints.length;r<a;r++)i.push(this._loadNodeShallow(n.joints[r]));return n.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",n.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){const a=r.pop(),o=r,s=[],l=[];for(let d=0,f=o.length;d<f;d++){const c=o[d];if(c){s.push(c);const u=new je;a!==null&&u.fromArray(a.array,d*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',n.joints[d])}return new rc(s,l)})}loadAnimation(t){const n=this.json,i=this,r=n.animations[t],a=r.name?r.name:"animation_"+t,o=[],s=[],l=[],d=[],f=[];for(let c=0,u=r.channels.length;c<u;c++){const p=r.channels[c],b=r.samplers[p.sampler],A=p.target,m=A.node,_=r.parameters!==void 0?r.parameters[b.input]:b.input,R=r.parameters!==void 0?r.parameters[b.output]:b.output;A.node!==void 0&&(o.push(this.getDependency("node",m)),s.push(this.getDependency("accessor",_)),l.push(this.getDependency("accessor",R)),d.push(b),f.push(A))}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(l),Promise.all(d),Promise.all(f)]).then(function(c){const u=c[0],p=c[1],b=c[2],A=c[3],m=c[4],_=[];for(let w=0,x=u.length;w<x;w++){const M=u[w],E=p[w],C=b[w],g=A[w],S=m[w];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();const y=i._createAnimationTracks(M,E,C,g,S);if(y)for(let L=0;L<y.length;L++)_.push(y[L])}const R=new ac(a,void 0,_);return En(R,r),R})}createNodeMesh(t){const n=this.json,i=this,r=n.nodes[t];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(a){const o=i._getNodeRef(i.meshCache,r.mesh,a);return r.weights!==void 0&&o.traverse(function(s){if(s.isMesh)for(let l=0,d=r.weights.length;l<d;l++)s.morphTargetInfluences[l]=r.weights[l]}),o})}loadNode(t){const n=this.json,i=this,r=n.nodes[t],a=i._loadNodeShallow(t),o=[],s=r.children||[];for(let d=0,f=s.length;d<f;d++)o.push(i.getDependency("node",s[d]));const l=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([a,Promise.all(o),l]).then(function(d){const f=d[0],c=d[1],u=d[2];u!==null&&f.traverse(function(p){p.isSkinnedMesh&&p.bind(u,iv)});for(let p=0,b=c.length;p<b;p++)f.add(c[p]);if(f.userData.pivot!==void 0&&c.length>0){const p=f.userData.pivot,b=c[0];f.pivot=new xe().fromArray(p),f.position.x-=p[0],f.position.y-=p[1],f.position.z-=p[2],b.position.set(0,0,0),delete f.userData.pivot}return f})}_loadNodeShallow(t){const n=this.json,i=this.extensions,r=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const a=n.nodes[t],o=a.name?r.createUniqueName(a.name):"",s=[],l=r._invokeOne(function(d){return d.createNodeMesh&&d.createNodeMesh(t)});return l&&s.push(l),a.camera!==void 0&&s.push(r.getDependency("camera",a.camera).then(function(d){return r._getNodeRef(r.cameraCache,a.camera,d)})),r._invokeAll(function(d){return d.createNodeAttachment&&d.createNodeAttachment(t)}).forEach(function(d){s.push(d)}),this.nodeCache[t]=Promise.all(s).then(function(d){let f;if(a.isBone===!0?f=new Fa:d.length>1?f=new Si:d.length===1?f=d[0]:f=new gi,f!==d[0])for(let c=0,u=d.length;c<u;c++)f.add(d[c]);if(a.name&&(f.userData.name=a.name,f.name=o),En(f,a),a.extensions&&ei(i,f,a),a.matrix!==void 0){const c=new je;c.fromArray(a.matrix),f.applyMatrix4(c)}else a.translation!==void 0&&f.position.fromArray(a.translation),a.rotation!==void 0&&f.quaternion.fromArray(a.rotation),a.scale!==void 0&&f.scale.fromArray(a.scale);if(!r.associations.has(f))r.associations.set(f,{});else if(a.mesh!==void 0&&r.meshCache.refs[a.mesh]>1){const c=r.associations.get(f);r.associations.set(f,{...c})}return r.associations.get(f).nodes=t,f}),this.nodeCache[t]}loadScene(t){const n=this.extensions,i=this.json.scenes[t],r=this,a=new Si;i.name&&(a.name=r.createUniqueName(i.name)),En(a,i),i.extensions&&ei(n,a,i);const o=i.nodes||[],s=[];for(let l=0,d=o.length;l<d;l++)s.push(r.getDependency("node",o[l]));return Promise.all(s).then(function(l){for(let f=0,c=l.length;f<c;f++){const u=l[f];u.parent!==null?a.add(Ec(u)):a.add(u)}const d=f=>{const c=new Map;for(const[u,p]of r.associations)(u instanceof aa||u instanceof ir)&&c.set(u,p);return f.traverse(u=>{const p=r.associations.get(u);p!=null&&c.set(u,p)}),c};return r.associations=d(a),a})}_createAnimationTracks(t,n,i,r,a){const o=[],s=t.name?t.name:t.uuid,l=[];function d(p){p.morphTargetInfluences&&l.push(p.name?p.name:p.uuid)}Gn[a.path]===Gn.weights?(d(t),t.isGroup&&t.children.forEach(d)):l.push(s);let f;switch(Gn[a.path]){case Gn.weights:f=za;break;case Gn.rotation:f=Ba;break;case Gn.translation:case Gn.scale:f=Oa;break;default:switch(i.itemSize){case 1:f=za;break;case 2:case 3:default:f=Oa;break}break}const c=r.interpolation!==void 0?Z0[r.interpolation]:oc,u=this._getArrayFromAccessor(i);for(let p=0,b=l.length;p<b;p++){const A=new f(l[p]+"."+Gn[a.path],n.array,u,c);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(A),o.push(A)}return o}_getArrayFromAccessor(t){let n=t.array;if(t.normalized){const i=$a(n.constructor),r=new Float32Array(n.length);for(let a=0,o=n.length;a<o;a++)r[a]=n[a]*i;n=r}return n}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(i){const r=this instanceof Ba?j0:Ac;return new r(this.times,this.values,this.getValueSize()/3,i)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function av(e,t,n){const i=t.attributes,r=new sc;if(i.POSITION!==void 0){const s=n.json.accessors[i.POSITION],l=s.min,d=s.max;if(l!==void 0&&d!==void 0){if(r.set(new xe(l[0],l[1],l[2]),new xe(d[0],d[1],d[2])),s.normalized){const f=$a(Ei[s.componentType]);r.min.multiplyScalar(f),r.max.multiplyScalar(f)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const a=t.targets;if(a!==void 0){const s=new xe,l=new xe;for(let d=0,f=a.length;d<f;d++){const c=a[d];if(c.POSITION!==void 0){const u=n.json.accessors[c.POSITION],p=u.min,b=u.max;if(p!==void 0&&b!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(b[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(b[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(b[2]))),u.normalized){const A=$a(Ei[u.componentType]);l.multiplyScalar(A)}s.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(s)}e.boundingBox=r;const o=new lc;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,e.boundingSphere=o}function al(e,t,n){const i=t.attributes,r=[];function a(o,s){return n.getDependency("accessor",o).then(function(l){e.setAttribute(s,l)})}for(const o in i){const s=Xa[o]||o.toLowerCase();s in e.attributes||r.push(a(i[o],s))}if(t.indices!==void 0&&!e.index){const o=n.getDependency("accessor",t.indices).then(function(s){e.setIndex(s)});r.push(o)}return Je.workingColorSpace!==mn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Je.workingColorSpace}" not supported.`),En(e,t),av(e,t,n),Promise.all(r).then(function(){return t.targets!==void 0?J0(e,t.targets,n):e})}/*!
fflate - fast JavaScript compression/decompression
<https://101arrowz.github.io/fflate>
Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
version 0.8.2
*/var qt=Uint8Array,bi=Uint16Array,ov=Int32Array,yc=new qt([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Rc=new qt([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),sv=new qt([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),wc=function(e,t){for(var n=new bi(31),i=0;i<31;++i)n[i]=t+=1<<e[i-1];for(var r=new ov(n[30]),i=1;i<30;++i)for(var a=n[i];a<n[i+1];++a)r[a]=a-n[i]<<5|i;return{b:n,r}},Cc=wc(yc,2),Pc=Cc.b,lv=Cc.r;Pc[28]=258,lv[258]=28;var cv=wc(Rc,0),dv=cv.b,qa=new bi(32768);for(var mt=0;mt<32768;++mt){var Hn=(mt&43690)>>1|(mt&21845)<<1;Hn=(Hn&52428)>>2|(Hn&13107)<<2,Hn=(Hn&61680)>>4|(Hn&3855)<<4,qa[mt]=((Hn&65280)>>8|(Hn&255)<<8)>>1}var Zi=(function(e,t,n){for(var i=e.length,r=0,a=new bi(t);r<i;++r)e[r]&&++a[e[r]-1];var o=new bi(t);for(r=1;r<t;++r)o[r]=o[r-1]+a[r-1]<<1;var s;if(n){s=new bi(1<<t);var l=15-t;for(r=0;r<i;++r)if(e[r])for(var d=r<<4|e[r],f=t-e[r],c=o[e[r]-1]++<<f,u=c|(1<<f)-1;c<=u;++c)s[qa[c]>>l]=d}else for(s=new bi(i),r=0;r<i;++r)e[r]&&(s[r]=qa[o[e[r]-1]++]>>15-e[r]);return s}),ur=new qt(288);for(var mt=0;mt<144;++mt)ur[mt]=8;for(var mt=144;mt<256;++mt)ur[mt]=9;for(var mt=256;mt<280;++mt)ur[mt]=7;for(var mt=280;mt<288;++mt)ur[mt]=8;var Lc=new qt(32);for(var mt=0;mt<32;++mt)Lc[mt]=5;var uv=Zi(ur,9,1),fv=Zi(Lc,5,1),ga=function(e){for(var t=e[0],n=1;n<e.length;++n)e[n]>t&&(t=e[n]);return t},Zt=function(e,t,n){var i=t/8|0;return(e[i]|e[i+1]<<8)>>(t&7)&n},va=function(e,t){var n=t/8|0;return(e[n]|e[n+1]<<8|e[n+2]<<16)>>(t&7)},pv=function(e){return(e+7)/8|0},_v=function(e,t,n){return(n==null||n>e.length)&&(n=e.length),new qt(e.subarray(t,n))},mv=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],cn=function(e,t,n){var i=new Error(t||mv[e]);if(i.code=e,Error.captureStackTrace&&Error.captureStackTrace(i,cn),!n)throw i;return i},hv=function(e,t,n,i){var r=e.length,a=0;if(!r||t.f&&!t.l)return n||new qt(0);var o=!n,s=o||t.i!=2,l=t.i;o&&(n=new qt(r*3));var d=function(Se){var Ie=n.length;if(Se>Ie){var Xe=new qt(Math.max(Ie*2,Se));Xe.set(n),n=Xe}},f=t.f||0,c=t.p||0,u=t.b||0,p=t.l,b=t.d,A=t.m,m=t.n,_=r*8;do{if(!p){f=Zt(e,c,1);var R=Zt(e,c+1,3);if(c+=3,R)if(R==1)p=uv,b=fv,A=9,m=5;else if(R==2){var E=Zt(e,c,31)+257,C=Zt(e,c+10,15)+4,g=E+Zt(e,c+5,31)+1;c+=14;for(var S=new qt(g),y=new qt(19),L=0;L<C;++L)y[sv[L]]=Zt(e,c+L*3,7);c+=C*3;for(var O=ga(y),K=(1<<O)-1,U=Zi(y,O,1),L=0;L<g;){var Z=U[Zt(e,c,K)];c+=Z&15;var w=Z>>4;if(w<16)S[L++]=w;else{var k=0,W=0;for(w==16?(W=3+Zt(e,c,3),c+=2,k=S[L-1]):w==17?(W=3+Zt(e,c,7),c+=3):w==18&&(W=11+Zt(e,c,127),c+=7);W--;)S[L++]=k}}var ee=S.subarray(0,E),H=S.subarray(E);A=ga(ee),m=ga(H),p=Zi(ee,A,1),b=Zi(H,m,1)}else cn(1);else{var w=pv(c)+4,x=e[w-4]|e[w-3]<<8,M=w+x;if(M>r){l&&cn(0);break}s&&d(u+x),n.set(e.subarray(w,M),u),t.b=u+=x,t.p=c=M*8,t.f=f;continue}if(c>_){l&&cn(0);break}}s&&d(u+131072);for(var J=(1<<A)-1,Y=(1<<m)-1,_e=c;;_e=c){var k=p[va(e,c)&J],ie=k>>4;if(c+=k&15,c>_){l&&cn(0);break}if(k||cn(2),ie<256)n[u++]=ie;else if(ie==256){_e=c,p=null;break}else{var oe=ie-254;if(ie>264){var L=ie-257,re=yc[L];oe=Zt(e,c,(1<<re)-1)+Pc[L],c+=re}var ne=b[va(e,c)&Y],N=ne>>4;ne||cn(3),c+=ne&15;var H=dv[N];if(N>3){var re=Rc[N];H+=va(e,c)&(1<<re)-1,c+=re}if(c>_){l&&cn(0);break}s&&d(u+131072);var X=u+oe;if(u<H){var le=a-H,De=Math.min(H,X);for(le+u<0&&cn(3);u<De;++u)n[u]=i[le+u]}for(;u<X;++u)n[u]=n[u-H]}}t.l=p,t.p=_e,t.b=u,t.f=f,p&&(f=1,t.m=A,t.d=b,t.n=m)}while(!f);return u!=n.length&&o?_v(n,0,u):n.subarray(0,u)},gv=new qt(0),vv=function(e,t){return((e[0]&15)!=8||e[0]>>4>7||(e[0]<<8|e[1])%31)&&cn(6,"invalid zlib data"),(e[1]>>5&1)==1&&cn(6,"invalid zlib data: "+(e[1]&32?"need":"unexpected")+" dictionary"),(e[1]>>3&4)+2};function bv(e,t){return hv(e.subarray(vv(e),-4),{i:2},t,t)}var xv=typeof TextDecoder<"u"&&new TextDecoder,Sv=0;try{xv.decode(gv,{stream:!0}),Sv=1}catch{}function Ic(e,t,n){const i=n.length-e-1;if(t>=n[i])return i-1;if(t<=n[e])return e;let r=e,a=i,o=Math.floor((r+a)/2);for(;t<n[o]||t>=n[o+1];)t<n[o]?a=o:r=o,o=Math.floor((r+a)/2);return o}function Ev(e,t,n,i){const r=[],a=[],o=[];r[0]=1;for(let s=1;s<=n;++s){a[s]=t-i[e+1-s],o[s]=i[e+s]-t;let l=0;for(let d=0;d<s;++d){const f=o[d+1],c=a[s-d],u=r[d]/(f+c);r[d]=l+f*u,l=c*u}r[s]=l}return r}function Mv(e,t,n,i){const r=Ic(e,i,t),a=Ev(r,i,e,t),o=new Rt(0,0,0,0);for(let s=0;s<=e;++s){const l=n[r-e+s],d=a[s],f=l.w*d;o.x+=l.x*f,o.y+=l.y*f,o.z+=l.z*f,o.w+=l.w*d}return o}function Tv(e,t,n,i,r){const a=[];for(let c=0;c<=n;++c)a[c]=0;const o=[];for(let c=0;c<=i;++c)o[c]=a.slice(0);const s=[];for(let c=0;c<=n;++c)s[c]=a.slice(0);s[0][0]=1;const l=a.slice(0),d=a.slice(0);for(let c=1;c<=n;++c){l[c]=t-r[e+1-c],d[c]=r[e+c]-t;let u=0;for(let p=0;p<c;++p){const b=d[p+1],A=l[c-p];s[c][p]=b+A;const m=s[p][c-1]/s[c][p];s[p][c]=u+b*m,u=A*m}s[c][c]=u}for(let c=0;c<=n;++c)o[0][c]=s[c][n];for(let c=0;c<=n;++c){let u=0,p=1;const b=[];for(let A=0;A<=n;++A)b[A]=a.slice(0);b[0][0]=1;for(let A=1;A<=i;++A){let m=0;const _=c-A,R=n-A;c>=A&&(b[p][0]=b[u][0]/s[R+1][_],m=b[p][0]*s[_][R]);const w=_>=-1?1:-_,x=c-1<=R?A-1:n-c;for(let E=w;E<=x;++E)b[p][E]=(b[u][E]-b[u][E-1])/s[R+1][_+E],m+=b[p][E]*s[_+E][R];c<=R&&(b[p][A]=-b[u][A-1]/s[R+1][c],m+=b[p][A]*s[c][R]),o[A][c]=m;const M=u;u=p,p=M}}let f=n;for(let c=1;c<=i;++c){for(let u=0;u<=n;++u)o[c][u]*=f;f*=n-c}return o}function Av(e,t,n,i,r){const a=r<e?r:e,o=[],s=Ic(e,i,t),l=Tv(s,i,e,a,t),d=[];for(let f=0;f<n.length;++f){const c=n[f].clone(),u=c.w;c.x*=u,c.y*=u,c.z*=u,d[f]=c}for(let f=0;f<=a;++f){const c=d[s-e].clone().multiplyScalar(l[f][0]);for(let u=1;u<=e;++u)c.add(d[s-e+u].clone().multiplyScalar(l[f][u]));o[f]=c}for(let f=a+1;f<=r+1;++f)o[f]=new Rt(0,0,0);return o}function yv(e,t){let n=1;for(let r=2;r<=e;++r)n*=r;let i=1;for(let r=2;r<=t;++r)i*=r;for(let r=2;r<=e-t;++r)i*=r;return n/i}function Rv(e){const t=e.length,n=[],i=[];for(let a=0;a<t;++a){const o=e[a];n[a]=new xe(o.x,o.y,o.z),i[a]=o.w}const r=[];for(let a=0;a<t;++a){const o=n[a].clone();for(let s=1;s<=a;++s)o.sub(r[a-s].clone().multiplyScalar(yv(a,s)*i[s]));r[a]=o.divideScalar(i[0])}return r}function wv(e,t,n,i,r){const a=Av(e,t,n,i,r);return Rv(a)}class Cv extends Jf{constructor(t,n,i,r,a){super();const o=n?n.length-1:0,s=i?i.length:0;this.degree=t,this.knots=n,this.controlPoints=[],this.startKnot=r||0,this.endKnot=a||o;for(let l=0;l<s;++l){const d=i[l];this.controlPoints[l]=new Rt(d.x,d.y,d.z,d.w)}}getPoint(t,n=new xe){const i=n,r=this.knots[this.startKnot]+t*(this.knots[this.endKnot]-this.knots[this.startKnot]),a=Mv(this.degree,this.knots,this.controlPoints,r);return a.w!==1&&a.divideScalar(a.w),i.set(a.x,a.y,a.z)}getTangent(t,n=new xe){const i=n,r=this.knots[0]+t*(this.knots[this.knots.length-1]-this.knots[0]),a=wv(this.degree,this.knots,this.controlPoints,r,1);return i.copy(a[1]).normalize(),i}toJSON(){const t=super.toJSON();return t.degree=this.degree,t.knots=[...this.knots],t.controlPoints=this.controlPoints.map(n=>n.toArray()),t.startKnot=this.startKnot,t.endKnot=this.endKnot,t}fromJSON(t){return super.fromJSON(t),this.degree=t.degree,this.knots=[...t.knots],this.controlPoints=t.controlPoints.map(n=>new Rt(n[0],n[1],n[2],n[3])),this.startKnot=t.startKnot,this.endKnot=t.endKnot,this}}let Be,bt,Tt;class Pv extends Gr{constructor(t){super(t),this.trimAnimationClips=!1}load(t,n,i,r){const a=this,o=a.path===""?xi.extractUrlBase(t):a.path,s=new oo(this.manager);s.setPath(a.path),s.setResponseType("arraybuffer"),s.setRequestHeader(a.requestHeader),s.setWithCredentials(a.withCredentials),s.load(t,function(l){try{n(a.parse(l,o))}catch(d){r?r(d):console.error(d),a.manager.itemError(t)}},i,r)}parse(t,n){if(kv(t))Be=new Nv().parse(t);else{const r=Nc(t);if(!Fv(r))throw new Error("THREE.FBXLoader: Unknown format.");if(sl(r)<7e3)throw new Error("THREE.FBXLoader: FBX version not supported, FileVersion: "+sl(r));Be=new Uv().parse(r)}const i=new so(this.manager).setPath(this.resourcePath||n).setCrossOrigin(this.crossOrigin);return new Lv(i,this.manager,this.trimAnimationClips).parse(Be)}}class Lv{constructor(t,n,i){this.textureLoader=t,this.manager=n,this.trimAnimationClips=i}parse(){bt=this.parseConnections();const t=this.parseImages(),n=this.parseTextures(t),i=this.parseMaterials(n),r=this.parseDeformers(),a=new Iv().parse(r);return this.parseScene(r,a,i),Tt}parseConnections(){const t=new Map;return"Connections"in Be&&Be.Connections.connections.forEach(function(i){const r=i[0],a=i[1],o=i[2];t.has(r)||t.set(r,{parents:[],children:[]});const s={ID:a,relationship:o};t.get(r).parents.push(s),t.has(a)||t.set(a,{parents:[],children:[]});const l={ID:r,relationship:o};t.get(a).children.push(l)}),t}parseImages(){const t={},n={};if("Video"in Be.Objects){const i=Be.Objects.Video;for(const r in i){const a=i[r],o=parseInt(r);if(t[o]=a.RelativeFilename||a.Filename,"Content"in a){const s=a.Content instanceof ArrayBuffer&&a.Content.byteLength>0,l=typeof a.Content=="string"&&a.Content!=="";if(s||l){const d=this.parseImage(i[r]);n[a.RelativeFilename||a.Filename]=d}}}}for(const i in t){const r=t[i];n[r]!==void 0?t[i]=n[r]:t[i]=t[i].split("\\").pop()}return t}parseImage(t){const n=t.Content,i=t.RelativeFilename||t.Filename,r=i.slice(i.lastIndexOf(".")+1).toLowerCase();let a;switch(r){case"bmp":a="image/bmp";break;case"jpg":case"jpeg":a="image/jpeg";break;case"png":a="image/png";break;case"tif":a="image/tiff";break;case"tga":this.manager.getHandler(".tga")===null&&console.warn("FBXLoader: TGA loader not found, skipping ",i),a="image/tga";break;case"webp":a="image/webp";break;default:console.warn('FBXLoader: Image type "'+r+'" is not supported.');return}if(typeof n=="string")return"data:"+a+";base64,"+n;{const o=new Uint8Array(n);return URL.createObjectURL(new Blob([o],{type:a}))}}parseTextures(t){const n=new Map;if("Texture"in Be.Objects){const i=Be.Objects.Texture;for(const r in i){const a=this.parseTexture(i[r],t);n.set(parseInt(r),a)}}return n}parseTexture(t,n){const i=this.loadTexture(t,n);i.ID=t.id,i.name=t.attrName;const r=t.WrapModeU,a=t.WrapModeV,o=r!==void 0?r.value:0,s=a!==void 0?a.value:0;if(i.wrapS=o===0?yi:Ai,i.wrapT=s===0?yi:Ai,"Scaling"in t){const l=t.Scaling.value;i.repeat.x=l[0],i.repeat.y=l[1]}if("Translation"in t){const l=t.Translation.value;i.offset.x=l[0],i.offset.y=l[1]}return i}loadTexture(t,n){const i=t.FileName.split(".").pop().toLowerCase();let r=this.manager.getHandler(`.${i}`);r===null&&(r=this.textureLoader);const a=r.path;a||r.setPath(this.textureLoader.path);const o=bt.get(t.id).children;let s;if(o!==void 0&&o.length>0&&n[o[0].ID]!==void 0&&(s=n[o[0].ID],(s.indexOf("blob:")===0||s.indexOf("data:")===0)&&r.setPath(void 0)),s===void 0)return console.warn("FBXLoader: Undefined filename, creating placeholder texture."),new ir;const l=r.load(s);return r.setPath(a),l}parseMaterials(t){const n=new Map;if("Material"in Be.Objects){const i=Be.Objects.Material;for(const r in i){const a=this.parseMaterial(i[r],t);a!==null&&n.set(parseInt(r),a)}}return n}parseMaterial(t,n){const i=t.id,r=t.attrName;let a=t.ShadingModel;if(typeof a=="object"&&(a=a.value),!bt.has(i))return null;const o=this.parseParameters(t,n,i);let s;switch(a.toLowerCase()){case"phong":s=new gr;break;case"lambert":s=new ep;break;default:console.warn('THREE.FBXLoader: unknown material type "%s". Defaulting to MeshPhongMaterial.',a),s=new gr;break}return s.setValues(o),s.name=r,s}parseParameters(t,n,i){const r={};t.BumpFactor&&(r.bumpScale=t.BumpFactor.value),t.Diffuse?r.color=Je.colorSpaceToWorking(new ye().fromArray(t.Diffuse.value),vt):t.DiffuseColor&&(t.DiffuseColor.type==="Color"||t.DiffuseColor.type==="ColorRGB")&&(r.color=Je.colorSpaceToWorking(new ye().fromArray(t.DiffuseColor.value),vt)),t.DisplacementFactor&&(r.displacementScale=t.DisplacementFactor.value),t.Emissive?r.emissive=Je.colorSpaceToWorking(new ye().fromArray(t.Emissive.value),vt):t.EmissiveColor&&(t.EmissiveColor.type==="Color"||t.EmissiveColor.type==="ColorRGB")&&(r.emissive=Je.colorSpaceToWorking(new ye().fromArray(t.EmissiveColor.value),vt)),t.EmissiveFactor&&(r.emissiveIntensity=parseFloat(t.EmissiveFactor.value)),r.opacity=1-(t.TransparencyFactor?parseFloat(t.TransparencyFactor.value):0),(r.opacity===1||r.opacity===0)&&(r.opacity=t.Opacity?parseFloat(t.Opacity.value):null,r.opacity===null&&(r.opacity=1)),r.opacity<1&&(r.transparent=!0),t.ReflectionFactor&&(r.reflectivity=t.ReflectionFactor.value),t.Shininess&&(r.shininess=t.Shininess.value),t.Specular?r.specular=Je.colorSpaceToWorking(new ye().fromArray(t.Specular.value),vt):t.SpecularColor&&t.SpecularColor.type==="Color"&&(r.specular=Je.colorSpaceToWorking(new ye().fromArray(t.SpecularColor.value),vt));const a=this;return bt.get(i).children.forEach(function(o){const s=o.relationship;switch(s){case"Bump":r.bumpMap=a.getTexture(n,o.ID);break;case"Maya|TEX_ao_map":r.aoMap=a.getTexture(n,o.ID);break;case"DiffuseColor":case"Maya|TEX_color_map":r.map=a.getTexture(n,o.ID),r.map!==void 0&&(r.map.colorSpace=vt);break;case"DisplacementColor":r.displacementMap=a.getTexture(n,o.ID);break;case"EmissiveColor":r.emissiveMap=a.getTexture(n,o.ID),r.emissiveMap!==void 0&&(r.emissiveMap.colorSpace=vt);break;case"NormalMap":case"Maya|TEX_normal_map":r.normalMap=a.getTexture(n,o.ID);break;case"ReflectionColor":r.envMap=a.getTexture(n,o.ID),r.envMap!==void 0&&(r.envMap.mapping=Cr,r.envMap.colorSpace=vt);break;case"SpecularColor":r.specularMap=a.getTexture(n,o.ID),r.specularMap!==void 0&&(r.specularMap.colorSpace=vt);break;case"TransparentColor":case"TransparencyFactor":r.alphaMap=a.getTexture(n,o.ID),r.transparent=!0;break;case"AmbientColor":case"ShininessExponent":case"SpecularFactor":case"VectorDisplacementColor":default:console.warn("THREE.FBXLoader: %s map is not supported in three.js, skipping texture.",s);break}}),r}getTexture(t,n){return"LayeredTexture"in Be.Objects&&n in Be.Objects.LayeredTexture&&(console.warn("THREE.FBXLoader: layered textures are not supported in three.js. Discarding all but first layer."),n=bt.get(n).children[0].ID),t.get(n)}parseDeformers(){const t={},n={};if("Deformer"in Be.Objects){const i=Be.Objects.Deformer;for(const r in i){const a=i[r],o=bt.get(parseInt(r));if(a.attrType==="Skin"){const s=this.parseSkeleton(o,i);s.ID=r,o.parents.length>1&&console.warn("THREE.FBXLoader: skeleton attached to more than one geometry is not supported."),s.geometryID=o.parents[0].ID,t[r]=s}else if(a.attrType==="BlendShape"){const s={id:r};s.rawTargets=this.parseMorphTargets(o,i),s.id=r,o.parents.length>1&&console.warn("THREE.FBXLoader: morph target attached to more than one geometry is not supported."),n[r]=s}}}return{skeletons:t,morphTargets:n}}parseSkeleton(t,n){const i=[];return t.children.forEach(function(r){const a=n[r.ID];if(a.attrType!=="Cluster")return;const o={ID:r.ID,indices:[],weights:[],transformLink:new je().fromArray(a.TransformLink.a)};"Indexes"in a&&(o.indices=a.Indexes.a,o.weights=a.Weights.a),i.push(o)}),{rawBones:i,bones:[]}}parseMorphTargets(t,n){const i=[];for(let r=0;r<t.children.length;r++){const a=t.children[r],o=n[a.ID],s={name:o.attrName,initialWeight:o.DeformPercent,id:o.id,fullWeights:o.FullWeights.a};if(o.attrType!=="BlendShapeChannel")return;s.geoID=bt.get(parseInt(a.ID)).children.filter(function(l){return l.relationship===void 0})[0].ID,i.push(s)}return i}parseScene(t,n,i){Tt=new Si;const r=this.parseModels(t.skeletons,n,i),a=Be.Objects.Model,o=this;r.forEach(function(c){const u=a[c.ID];o.setLookAtProperties(c,u),bt.get(c.ID).parents.forEach(function(b){const A=r.get(b.ID);A!==void 0&&A.add(c)}),c.parent===null&&Tt.add(c)}),this.addGlobalSceneSettings(),Tt.traverse(function(c){if(c.userData.transformData){c.parent&&(c.userData.transformData.parentMatrix=c.parent.matrix,c.userData.transformData.parentMatrixWorld=c.parent.matrixWorld);const u=Uc(c.userData.transformData);c.applyMatrix4(u),c.updateWorldMatrix()}});const s=this.parsePoseNodes(),l=new Set;for(const c in t.skeletons)t.skeletons[c].rawBones.forEach(function(u,p){const b=t.skeletons[c].bones[p];b&&l.add(b.ID)});const d=new je;Tt.traverse(function(c){if(c.isBone&&c.ID!==void 0&&!l.has(c.ID)){const u=s[c.ID];u!==void 0&&(c.parent?(d.copy(c.parent.matrixWorld).invert(),d.multiply(u)):d.copy(u),d.decompose(c.position,c.quaternion,c.scale),c.updateMatrix(),c.matrixWorld.copy(u))}}),this.bindSkeleton(t.skeletons,n,r);const f=new Dv(this.trimAnimationClips).parse();Tt.children.length===1&&Tt.children[0].isGroup&&(Tt.children[0].animations=f,Object.assign(Tt.children[0].userData,Tt.userData),Tt=Tt.children[0]),Tt.animations=f,"GlobalSettings"in Be&&"UpAxis"in Be.GlobalSettings&&Be.GlobalSettings.UpAxis.value===2&&(console.warn("THREE.FBXLoader: You are loading an asset with a Z-UP coordinate system. The loader just rotates the asset to transform it into Y-UP. The vertex data are not converted."),Tt.rotation.set(-Math.PI/2,0,0))}parseModels(t,n,i){const r=new Map,a=Be.Objects.Model;for(const o in a){const s=parseInt(o),l=a[o],d=bt.get(s);let f=this.buildSkeleton(d,t,s,l.attrName);if(!f){switch(l.attrType){case"Camera":f=this.createCamera(d);break;case"Light":f=this.createLight(d);break;case"Mesh":f=this.createMesh(d,n,i);break;case"NurbsCurve":f=this.createCurve(d,n);break;case"LimbNode":case"Root":f=new Fa;break;case"Null":default:f=new Si;break}f.name=l.attrName?si.sanitizeNodeName(l.attrName):"",f.userData.originalName=l.attrName,f.ID=s}this.getTransformData(f,l),r.set(s,f)}return r}buildSkeleton(t,n,i,r){let a=null;return t.parents.forEach(function(o){for(const s in n){const l=n[s];l.rawBones.forEach(function(d,f){if(d.ID===o.ID){const c=a;a=new Fa,a.matrixWorld.copy(d.transformLink),a.name=r?si.sanitizeNodeName(r):"",a.userData.originalName=r,a.ID=i,l.bones[f]=a,c!==null&&a.add(c)}})}}),a}createCamera(t){let n,i;if(t.children.forEach(function(r){const a=Be.Objects.NodeAttribute[r.ID];a!==void 0&&(i=a)}),i===void 0)n=new gi;else{let r=0;i.CameraProjectionType!==void 0&&i.CameraProjectionType.value===1&&(r=1);let a=1;i.NearPlane!==void 0&&(a=i.NearPlane.value/1e3);let o=1e3;i.FarPlane!==void 0&&(o=i.FarPlane.value/1e3);let s=window.innerWidth,l=window.innerHeight;i.AspectWidth!==void 0&&i.AspectHeight!==void 0&&(s=i.AspectWidth.value,l=i.AspectHeight.value);const d=s/l;let f=45;i.FieldOfView!==void 0&&(f=i.FieldOfView.value);const c=i.FocalLength?i.FocalLength.value:null;switch(r){case 0:n=new ri(f,d,a,o),c!==null&&n.setFocalLength(c);break;case 1:console.warn("THREE.FBXLoader: Orthographic cameras not supported yet."),n=new gi;break;default:console.warn("THREE.FBXLoader: Unknown camera type "+r+"."),n=new gi;break}}return n}createLight(t){let n,i;if(t.children.forEach(function(r){const a=Be.Objects.NodeAttribute[r.ID];a!==void 0&&(i=a)}),i===void 0)n=new gi;else{let r;i.LightType===void 0?r=0:r=i.LightType.value;let a=16777215;i.Color!==void 0&&(a=Je.colorSpaceToWorking(new ye().fromArray(i.Color.value),vt));let o=i.Intensity===void 0?1:i.Intensity.value/100;i.CastLightOnObject!==void 0&&i.CastLightOnObject.value===0&&(o=0);let s=0;i.FarAttenuationEnd!==void 0&&(i.EnableFarAttenuation!==void 0&&i.EnableFarAttenuation.value===0?s=0:s=i.FarAttenuationEnd.value);const l=1;switch(r){case 0:n=new ka(a,o,s,l);break;case 1:n=new ji(a,o);break;case 2:let d=Math.PI/3,f=0;i.OuterAngle!==void 0?(d=ht.degToRad(i.OuterAngle.value),i.InnerAngle!==void 0&&(f=1-i.InnerAngle.value/i.OuterAngle.value,f=Math.max(0,f))):i.InnerAngle!==void 0&&(d=ht.degToRad(i.InnerAngle.value)),n=new nc(a,o,s,d,f,l);break;default:console.warn("THREE.FBXLoader: Unknown light type "+i.LightType.value+", defaulting to a PointLight."),n=new ka(a,o);break}i.CastShadows!==void 0&&i.CastShadows.value===1&&(n.castShadow=!0)}return n}createMesh(t,n,i){let r,a=null,o=null;const s=[];if(t.children.forEach(function(l){n.has(l.ID)&&(a=n.get(l.ID)),i.has(l.ID)&&s.push(i.get(l.ID))}),s.length>1?o=s:s.length>0?o=s[0]:(o=new gr({name:Gr.DEFAULT_MATERIAL_NAME,color:13421772}),s.push(o)),"color"in a.attributes&&s.forEach(function(l){l.vertexColors=!0}),a.groups.length>0){let l=!1;for(let d=0,f=a.groups.length;d<f;d++){const c=a.groups[d];(c.materialIndex<0||c.materialIndex>=s.length)&&(c.materialIndex=s.length,l=!0)}if(l){const d=new gr;s.push(d)}}return a.FBX_Deformer?(r=new lo(a,o),r.normalizeSkinWeights()):r=new ft(a,o),r}createCurve(t,n){const i=t.children.reduce(function(a,o){return n.has(o.ID)&&(a=n.get(o.ID)),a},null),r=new Yr({name:Gr.DEFAULT_MATERIAL_NAME,color:3342591,linewidth:1});return new co(i,r)}getTransformData(t,n){const i={};"InheritType"in n&&(i.inheritType=parseInt(n.InheritType.value)),"RotationOrder"in n?i.eulerOrder=ar(n.RotationOrder.value):i.eulerOrder=ar(0),"Lcl_Translation"in n&&(i.translation=n.Lcl_Translation.value),"PreRotation"in n&&(i.preRotation=n.PreRotation.value),"Lcl_Rotation"in n&&(i.rotation=n.Lcl_Rotation.value),"PostRotation"in n&&(i.postRotation=n.PostRotation.value),"Lcl_Scaling"in n&&(i.scale=n.Lcl_Scaling.value),"ScalingOffset"in n&&(i.scalingOffset=n.ScalingOffset.value),"ScalingPivot"in n&&(i.scalingPivot=n.ScalingPivot.value),"RotationOffset"in n&&(i.rotationOffset=n.RotationOffset.value),"RotationPivot"in n&&(i.rotationPivot=n.RotationPivot.value),t.userData.transformData=i}setLookAtProperties(t,n){"LookAtProperty"in n&&bt.get(t.ID).children.forEach(function(r){if(r.relationship==="LookAtProperty"){const a=Be.Objects.Model[r.ID];if("Lcl_Translation"in a){const o=a.Lcl_Translation.value;t.target!==void 0?(t.target.position.fromArray(o),Tt.add(t.target)):t.lookAt(new xe().fromArray(o))}}})}bindSkeleton(t,n,i){for(const r in t){const a=t[r],o=[];for(let l=0,d=a.bones.length;l<d;l++){const f=new je;a.bones[l]&&a.rawBones[l]&&f.copy(a.rawBones[l].transformLink).invert(),o.push(f)}bt.get(parseInt(a.ID)).parents.forEach(function(l){if(n.has(l.ID)){const d=l.ID;bt.get(d).parents.forEach(function(c){if(i.has(c.ID)){const u=i.get(c.ID);u.updateMatrixWorld(!0),u.bind(new rc(a.bones,o),u.matrixWorld)}})}})}}parsePoseNodes(){const t={};if("Pose"in Be.Objects){const n=Be.Objects.Pose;for(const i in n)if(n[i].attrType==="BindPose"&&n[i].NbPoseNodes>0){const r=n[i].PoseNode;Array.isArray(r)?r.forEach(function(a){t[a.Node]=new je().fromArray(a.Matrix.a)}):t[r.Node]=new je().fromArray(r.Matrix.a)}}return t}addGlobalSceneSettings(){if("GlobalSettings"in Be){if("AmbientColor"in Be.GlobalSettings){const t=Be.GlobalSettings.AmbientColor.value,n=t[0],i=t[1],r=t[2];if(n!==0||i!==0||r!==0){const a=new ye().setRGB(n,i,r,vt);Tt.add(new tp(a,1))}}"UnitScaleFactor"in Be.GlobalSettings&&(Tt.userData.unitScaleFactor=Be.GlobalSettings.UnitScaleFactor.value)}}}class Iv{constructor(){this.negativeMaterialIndices=!1}parse(t){const n=new Map;if("Geometry"in Be.Objects){const i=Be.Objects.Geometry;for(const r in i){const a=bt.get(parseInt(r)),o=this.parseGeometry(a,i[r],t);n.set(parseInt(r),o)}}return this.negativeMaterialIndices===!0&&console.warn("THREE.FBXLoader: The FBX file contains invalid (negative) material indices. The asset might not render as expected."),n}parseGeometry(t,n,i){switch(n.attrType){case"Mesh":return this.parseMeshGeometry(t,n,i);case"NurbsCurve":return this.parseNurbsGeometry(n)}}parseMeshGeometry(t,n,i){const r=i.skeletons,a=[],o=t.parents.map(function(c){return Be.Objects.Model[c.ID]});if(o.length===0)return;const s=t.children.reduce(function(c,u){return r[u.ID]!==void 0&&(c=r[u.ID]),c},null);t.children.forEach(function(c){i.morphTargets[c.ID]!==void 0&&a.push(i.morphTargets[c.ID])});const l=o[0],d={};"RotationOrder"in l&&(d.eulerOrder=ar(l.RotationOrder.value)),"InheritType"in l&&(d.inheritType=parseInt(l.InheritType.value)),"GeometricTranslation"in l&&(d.translation=l.GeometricTranslation.value),"GeometricRotation"in l&&(d.rotation=l.GeometricRotation.value),"GeometricScaling"in l&&(d.scale=l.GeometricScaling.value);const f=Uc(d);return this.genGeometry(n,s,a,f)}genGeometry(t,n,i,r){const a=new kt;t.attrName&&(a.name=t.attrName);const o=this.parseGeoNode(t,n),s=this.genBuffers(o),l=new Mn(s.vertex,3);if(l.applyMatrix4(r),a.setAttribute("position",l),s.colors.length>0&&a.setAttribute("color",new Mn(s.colors,3)),n&&(a.setAttribute("skinIndex",new ec(s.weightsIndices,4)),a.setAttribute("skinWeight",new Mn(s.vertexWeights,4)),a.FBX_Deformer=n),s.normal.length>0){const d=new Ye().getNormalMatrix(r),f=new Mn(s.normal,3);f.applyNormalMatrix(d),a.setAttribute("normal",f)}if(s.uvs.forEach(function(d,f){const c=f===0?"uv":`uv${f}`;a.setAttribute(c,new Mn(s.uvs[f],2))}),o.material&&o.material.mappingType!=="AllSame"){let d=s.materialIndex[0],f=0;if(s.materialIndex.forEach(function(c,u){c!==d&&(a.addGroup(f,u-f,d),d=c,f=u)}),a.groups.length>0){const c=a.groups[a.groups.length-1],u=c.start+c.count;u!==s.materialIndex.length&&a.addGroup(u,s.materialIndex.length-u,d)}a.groups.length===0&&a.addGroup(0,s.materialIndex.length,s.materialIndex[0])}return this.addMorphTargets(a,t,i,r),a}parseGeoNode(t,n){const i={};if(i.vertexPositions=t.Vertices!==void 0?t.Vertices.a:[],i.vertexIndices=t.PolygonVertexIndex!==void 0?t.PolygonVertexIndex.a:[],t.LayerElementColor&&t.LayerElementColor[0].Colors&&(i.color=this.parseVertexColors(t.LayerElementColor[0])),t.LayerElementMaterial&&(i.material=this.parseMaterialIndices(t.LayerElementMaterial[0])),t.LayerElementNormal&&(i.normal=this.parseNormals(t.LayerElementNormal[0])),t.LayerElementUV){i.uv=[];let r=0;for(;t.LayerElementUV[r];)t.LayerElementUV[r].UV&&i.uv.push(this.parseUVs(t.LayerElementUV[r])),r++}return i.weightTable={},n!==null&&(i.skeleton=n,n.rawBones.forEach(function(r,a){r.indices.forEach(function(o,s){i.weightTable[o]===void 0&&(i.weightTable[o]=[]),i.weightTable[o].push({id:a,weight:r.weights[s]})})})),i}genBuffers(t){const n={vertex:[],normal:[],colors:[],uvs:[],materialIndex:[],vertexWeights:[],weightsIndices:[]};let i=0,r=0,a=!1,o=[],s=[],l=[],d=[],f=[],c=[];const u=this;return t.vertexIndices.forEach(function(p,b){let A,m=!1;p<0&&(p=p^-1,m=!0);let _=[],R=[];if(o.push(p*3,p*3+1,p*3+2),t.color){const w=xr(b,i,p,t.color);l.push(w[0],w[1],w[2])}if(t.skeleton){if(t.weightTable[p]!==void 0&&t.weightTable[p].forEach(function(w){R.push(w.weight),_.push(w.id)}),R.length>4){a||(console.warn("THREE.FBXLoader: Vertex has more than 4 skinning weights assigned to vertex. Deleting additional weights."),a=!0);const w=[0,0,0,0],x=[0,0,0,0];R.forEach(function(M,E){let C=M,g=_[E];x.forEach(function(S,y,L){if(C>S){L[y]=C,C=S;const O=w[y];w[y]=g,g=O}})}),_=w,R=x}for(;R.length<4;)R.push(0),_.push(0);for(let w=0;w<4;++w)f.push(R[w]),c.push(_[w])}if(t.normal){const w=xr(b,i,p,t.normal);s.push(w[0],w[1],w[2])}t.material&&t.material.mappingType!=="AllSame"&&(A=xr(b,i,p,t.material)[0],A<0&&(u.negativeMaterialIndices=!0,A=0)),t.uv&&t.uv.forEach(function(w,x){const M=xr(b,i,p,w);d[x]===void 0&&(d[x]=[]),d[x].push(M[0]),d[x].push(M[1])}),r++,m&&(u.genFace(n,t,o,A,s,l,d,f,c,r),i++,r=0,o=[],s=[],l=[],d=[],f=[],c=[])}),n}getNormalNewell(t){const n=new xe(0,0,0);for(let i=0;i<t.length;i++){const r=t[i],a=t[(i+1)%t.length];n.x+=(r.y-a.y)*(r.z+a.z),n.y+=(r.z-a.z)*(r.x+a.x),n.z+=(r.x-a.x)*(r.y+a.y)}return n.normalize(),n}getNormalTangentAndBitangent(t){const n=this.getNormalNewell(t),r=(Math.abs(n.z)>.5?new xe(0,1,0):new xe(0,0,1)).cross(n).normalize(),a=n.clone().cross(r).normalize();return{normal:n,tangent:r,bitangent:a}}flattenVertex(t,n,i){return new Pt(t.dot(n),t.dot(i))}genFace(t,n,i,r,a,o,s,l,d,f){let c;if(f>3){const u=[],p=n.baseVertexPositions||n.vertexPositions;for(let _=0;_<i.length;_+=3)u.push(new xe(p[i[_]],p[i[_+1]],p[i[_+2]]));const{tangent:b,bitangent:A}=this.getNormalTangentAndBitangent(u),m=[];for(const _ of u)m.push(this.flattenVertex(_,b,A));c=np.triangulateShape(m,[])}else c=[[0,1,2]];for(const[u,p,b]of c)t.vertex.push(n.vertexPositions[i[u*3]]),t.vertex.push(n.vertexPositions[i[u*3+1]]),t.vertex.push(n.vertexPositions[i[u*3+2]]),t.vertex.push(n.vertexPositions[i[p*3]]),t.vertex.push(n.vertexPositions[i[p*3+1]]),t.vertex.push(n.vertexPositions[i[p*3+2]]),t.vertex.push(n.vertexPositions[i[b*3]]),t.vertex.push(n.vertexPositions[i[b*3+1]]),t.vertex.push(n.vertexPositions[i[b*3+2]]),n.skeleton&&(t.vertexWeights.push(l[u*4]),t.vertexWeights.push(l[u*4+1]),t.vertexWeights.push(l[u*4+2]),t.vertexWeights.push(l[u*4+3]),t.vertexWeights.push(l[p*4]),t.vertexWeights.push(l[p*4+1]),t.vertexWeights.push(l[p*4+2]),t.vertexWeights.push(l[p*4+3]),t.vertexWeights.push(l[b*4]),t.vertexWeights.push(l[b*4+1]),t.vertexWeights.push(l[b*4+2]),t.vertexWeights.push(l[b*4+3]),t.weightsIndices.push(d[u*4]),t.weightsIndices.push(d[u*4+1]),t.weightsIndices.push(d[u*4+2]),t.weightsIndices.push(d[u*4+3]),t.weightsIndices.push(d[p*4]),t.weightsIndices.push(d[p*4+1]),t.weightsIndices.push(d[p*4+2]),t.weightsIndices.push(d[p*4+3]),t.weightsIndices.push(d[b*4]),t.weightsIndices.push(d[b*4+1]),t.weightsIndices.push(d[b*4+2]),t.weightsIndices.push(d[b*4+3])),n.color&&(t.colors.push(o[u*3]),t.colors.push(o[u*3+1]),t.colors.push(o[u*3+2]),t.colors.push(o[p*3]),t.colors.push(o[p*3+1]),t.colors.push(o[p*3+2]),t.colors.push(o[b*3]),t.colors.push(o[b*3+1]),t.colors.push(o[b*3+2])),n.material&&n.material.mappingType!=="AllSame"&&(t.materialIndex.push(r),t.materialIndex.push(r),t.materialIndex.push(r)),n.normal&&(t.normal.push(a[u*3]),t.normal.push(a[u*3+1]),t.normal.push(a[u*3+2]),t.normal.push(a[p*3]),t.normal.push(a[p*3+1]),t.normal.push(a[p*3+2]),t.normal.push(a[b*3]),t.normal.push(a[b*3+1]),t.normal.push(a[b*3+2])),n.uv&&n.uv.forEach(function(A,m){t.uvs[m]===void 0&&(t.uvs[m]=[]),t.uvs[m].push(s[m][u*2]),t.uvs[m].push(s[m][u*2+1]),t.uvs[m].push(s[m][p*2]),t.uvs[m].push(s[m][p*2+1]),t.uvs[m].push(s[m][b*2]),t.uvs[m].push(s[m][b*2+1])})}addMorphTargets(t,n,i,r){if(i.length===0)return;t.morphTargetsRelative=!0,t.morphAttributes.position=[];const a=r.clone().setPosition(0,0,0),o=this;i.forEach(function(s){s.rawTargets.forEach(function(l){const d=Be.Objects.Geometry[l.geoID];d!==void 0&&o.genMorphGeometry(t,n,d,a,l.name)})})}genMorphGeometry(t,n,i,r,a){const o=n.Vertices!==void 0?n.Vertices.a:[],s=n.PolygonVertexIndex!==void 0?n.PolygonVertexIndex.a:[],l=i.Vertices!==void 0?i.Vertices.a:[],d=i.Indexes!==void 0?i.Indexes.a:[],f=t.attributes.position.count*3,c=new Float32Array(f);for(let A=0;A<d.length;A++){const m=d[A]*3;c[m]=l[A*3],c[m+1]=l[A*3+1],c[m+2]=l[A*3+2]}const u={vertexIndices:s,vertexPositions:c,baseVertexPositions:o},p=this.genBuffers(u),b=new Mn(p.vertex,3);b.name=a||i.attrName,b.applyMatrix4(r),t.morphAttributes.position.push(b)}parseNormals(t){const n=t.MappingInformationType,i=t.ReferenceInformationType,r=t.Normals.a;let a=[];return i==="IndexToDirect"&&("NormalIndex"in t?a=t.NormalIndex.a:"NormalsIndex"in t&&(a=t.NormalsIndex.a)),{dataSize:3,buffer:r,indices:a,mappingType:n,referenceType:i}}parseUVs(t){const n=t.MappingInformationType,i=t.ReferenceInformationType,r=t.UV.a;let a=[];return i==="IndexToDirect"&&(a=t.UVIndex.a),{dataSize:2,buffer:r,indices:a,mappingType:n,referenceType:i}}parseVertexColors(t){const n=t.MappingInformationType,i=t.ReferenceInformationType,r=t.Colors.a;let a=[];i==="IndexToDirect"&&(a=t.ColorIndex.a);for(let o=0,s=new ye;o<r.length;o+=4)s.fromArray(r,o),Je.colorSpaceToWorking(s,vt),s.toArray(r,o);return{dataSize:4,buffer:r,indices:a,mappingType:n,referenceType:i}}parseMaterialIndices(t){const n=t.MappingInformationType,i=t.ReferenceInformationType;if(n==="NoMappingInformation")return{dataSize:1,buffer:[0],indices:[0],mappingType:"AllSame",referenceType:i};const r=t.Materials.a,a=[];for(let o=0;o<r.length;++o)a.push(o);return{dataSize:1,buffer:r,indices:a,mappingType:n,referenceType:i}}parseNurbsGeometry(t){const n=parseInt(t.Order);if(isNaN(n))return console.error("THREE.FBXLoader: Invalid Order %s given for geometry ID: %s",t.Order,t.id),new kt;const i=n-1,r=t.KnotVector.a,a=[],o=t.Points.a;for(let c=0,u=o.length;c<u;c+=4)a.push(new Rt().fromArray(o,c));let s,l;if(t.Form==="Closed")a.push(a[0]);else if(t.Form==="Periodic"){s=i,l=r.length-1-s;for(let c=0;c<i;++c)a.push(a[c])}const f=new Cv(i,r,a,s,l).getPoints(a.length*12);return new kt().setFromPoints(f)}}class Dv{constructor(t){this.trimAnimationClips=t}parse(){const t=[],n=this.parseClips();if(n!==void 0)for(const i in n){const r=n[i],a=this.addClip(r);t.push(a)}return t}parseClips(){if(Be.Objects.AnimationCurve===void 0)return;const t=this.parseAnimationCurveNodes();this.parseAnimationCurves(t);const n=this.parseAnimationLayers(t);return this.parseAnimStacks(n)}parseAnimationCurveNodes(){const t=Be.Objects.AnimationCurveNode,n=new Map;for(const i in t){const r=t[i];if(r.attrName.match(/S|R|T|DeformPercent/)!==null){const a={id:r.id,attr:r.attrName,curves:{}};n.set(a.id,a)}}return n}parseAnimationCurves(t){const n=Be.Objects.AnimationCurve;for(const i in n){const r={id:n[i].id,times:n[i].KeyTime.a.map(ba),values:n[i].KeyValueFloat.a},a=bt.get(r.id);if(a!==void 0){const o=a.parents[0].ID,s=a.parents[0].relationship;s.match(/X/)?t.get(o).curves.x=r:s.match(/Y/)?t.get(o).curves.y=r:s.match(/Z/)?t.get(o).curves.z=r:s.match(/DeformPercent/)&&t.has(o)&&(t.get(o).curves.morph=r)}}}parseAnimationLayers(t){const n=Be.Objects.AnimationLayer,i=new Map;for(const r in n){const a=[],o=bt.get(parseInt(r));o!==void 0&&(o.children.forEach(function(l,d){if(t.has(l.ID)){const f=t.get(l.ID);if(f.curves.x!==void 0||f.curves.y!==void 0||f.curves.z!==void 0){if(a[d]===void 0){const c=bt.get(l.ID).parents.filter(function(p){return p.relationship!==void 0});if(c.length===0)return;const u=c[0].ID;if(u!==void 0){const p=Be.Objects.Model[u.toString()];if(p===void 0){console.warn("THREE.FBXLoader: Encountered a unused curve.",l);return}const b={modelName:p.attrName?si.sanitizeNodeName(p.attrName):"",ID:p.id,initialPosition:[0,0,0],initialRotation:[0,0,0],initialScale:[1,1,1]};Tt.traverse(function(A){A.ID===p.id&&(b.transform=A.matrix,A.userData.transformData&&(b.eulerOrder=A.userData.transformData.eulerOrder,A.userData.transformData.rotation&&(b.initialRotation=A.userData.transformData.rotation)))}),b.transform||(b.transform=new je),"PreRotation"in p&&(b.preRotation=p.PreRotation.value),"PostRotation"in p&&(b.postRotation=p.PostRotation.value),a[d]=b}}a[d]&&(a[d][f.attr]=f)}else if(f.curves.morph!==void 0){if(a[d]===void 0){const c=bt.get(l.ID).parents.filter(function(R){return R.relationship!==void 0});if(c.length===0)return;const u=c[0].ID,p=bt.get(u).parents[0].ID,b=bt.get(p).parents[0].ID,A=bt.get(b).parents[0].ID,m=Be.Objects.Model[A],_={modelName:m.attrName?si.sanitizeNodeName(m.attrName):"",morphName:Be.Objects.Deformer[u].attrName};a[d]=_}a[d][f.attr]=f}}}),i.set(parseInt(r),a))}return i}parseAnimStacks(t){const n=Be.Objects.AnimationStack,i={};for(const r in n){const a=bt.get(parseInt(r)).children;a.length>1&&console.warn("THREE.FBXLoader: Encountered an animation stack with multiple layers, this is currently not supported. Ignoring subsequent layers.");const o=t.get(a[0].ID),s=n[r];i[r]={name:s.attrName,layer:o,localStart:s.LocalStart!==void 0?ba(Number(s.LocalStart.value)):0,localStop:s.LocalStop!==void 0?ba(Number(s.LocalStop.value)):0}}return i}addClip(t){let n=[];const i=this;return t.layer.forEach(function(r){n=n.concat(i.generateTracks(r))}),this.trimAnimationClips===!0&&t.localStop>t.localStart&&(n=this.trimTracks(n,t.localStart,t.localStop)),new ac(t.name,-1,n)}trimTracks(t,n,i){const r=Math.fround(n),a=Math.fround(i),o=[];for(let s=0;s<t.length;s++){const l=t[s],d=l.getValueSize(),f=[],c=[];for(let u=0;u<l.times.length;u++){const p=l.times[u];if(!(p<r||p>a)){f.push(p-r);for(let b=0;b<d;b++)c.push(l.values[u*d+b])}}f.length!==0&&(l.times=new Float32Array(f),l.values=new Float32Array(c),o.push(l))}return o}generateTracks(t){const n=[];let i=new xe,r=new xe;if(t.transform&&t.transform.decompose(i,new Bt,r),i=i.toArray(),r=r.toArray(),t.T!==void 0&&Object.keys(t.T.curves).length>0){const a=this.generateVectorTrack(t.modelName,t.T.curves,i,"position");a!==void 0&&n.push(a)}if(t.R!==void 0&&Object.keys(t.R.curves).length>0){const a=this.generateRotationTrack(t.modelName,t.R.curves,t.preRotation,t.postRotation,t.eulerOrder,t.initialRotation);a!==void 0&&n.push(a)}if(t.S!==void 0&&Object.keys(t.S.curves).length>0){const a=this.generateVectorTrack(t.modelName,t.S.curves,r,"scale");a!==void 0&&n.push(a)}if(t.DeformPercent!==void 0){const a=this.generateMorphTrack(t);a!==void 0&&n.push(a)}return n}generateVectorTrack(t,n,i,r){const a=this.getTimesForAllAxes(n),o=this.getKeyframeTrackValues(a,n,i);return new Oa(t+"."+r,a,o)}generateRotationTrack(t,n,i,r,a,o){let s,l;if(n.x!==void 0||n.y!==void 0||n.z!==void 0){const p=this.getTimesForAllAxes(n);if(p.length>0){const b=o||[0,0,0],A=this.synchronizeCurve(n.x,p,b[0]),m=this.synchronizeCurve(n.y,p,b[1]),_=this.synchronizeCurve(n.z,p,b[2]),R=this.interpolateRotations(A,m,_,a);s=R[0],l=R[1]}}const d=ar(0);i!==void 0&&(i=i.map(ht.degToRad),i.push(d),i=new Xn().fromArray(i),i=new Bt().setFromEuler(i)),r!==void 0&&(r=r.map(ht.degToRad),r.push(d),r=new Xn().fromArray(r),r=new Bt().setFromEuler(r).invert());const f=new Bt,c=new Xn,u=[];if(!(!l||!s)){for(let p=0;p<l.length;p+=3)c.set(l[p],l[p+1],l[p+2],a),f.setFromEuler(c),i!==void 0&&f.premultiply(i),r!==void 0&&f.multiply(r),p>2&&new Bt().fromArray(u,(p-3)/3*4).dot(f)<0&&f.set(-f.x,-f.y,-f.z,-f.w),f.toArray(u,p/3*4);return new Ba(t+".quaternion",s,u)}}generateMorphTrack(t){const n=t.DeformPercent.curves.morph,i=n.values.map(function(a){return a/100}),r=Tt.getObjectByName(t.modelName).morphTargetDictionary[t.morphName];return new za(t.modelName+".morphTargetInfluences["+r+"]",n.times,i)}getTimesForAllAxes(t){let n=[];if(t.x!==void 0&&(n=n.concat(t.x.times)),t.y!==void 0&&(n=n.concat(t.y.times)),t.z!==void 0&&(n=n.concat(t.z.times)),n=n.sort(function(i,r){return i-r}),n.length>1){let i=1,r=n[0];for(let a=1;a<n.length;a++){const o=n[a];o!==r&&(n[i]=o,r=o,i++)}n=n.slice(0,i)}return n}getKeyframeTrackValues(t,n,i){const r=i,a=[];let o=-1,s=-1,l=-1;return t.forEach(function(d){if(n.x&&(o=n.x.times.indexOf(d)),n.y&&(s=n.y.times.indexOf(d)),n.z&&(l=n.z.times.indexOf(d)),o!==-1){const f=n.x.values[o];a.push(f),r[0]=f}else a.push(r[0]);if(s!==-1){const f=n.y.values[s];a.push(f),r[1]=f}else a.push(r[1]);if(l!==-1){const f=n.z.values[l];a.push(f),r[2]=f}else a.push(r[2])}),a}synchronizeCurve(t,n,i){if(t===void 0)return{times:n,values:n.map(()=>i)};if(t.times.length===n.length)return t;const r=[];for(let a=0;a<n.length;a++)r.push(this.sampleCurveValue(t,n[a],i));return{times:n,values:r}}sampleCurveValue(t,n,i){const r=t.times,a=t.values;if(n<=r[0])return a[0];if(n>=r[r.length-1])return a[a.length-1];for(let o=0;o<r.length-1;o++)if(n>=r[o]&&n<=r[o+1]){if(r[o]===n)return a[o];const s=(n-r[o])/(r[o+1]-r[o]);return a[o]*(1-s)+a[o+1]*s}return i}interpolateRotations(t,n,i,r){const a=[],o=[];a.push(t.times[0]),o.push(ht.degToRad(t.values[0])),o.push(ht.degToRad(n.values[0])),o.push(ht.degToRad(i.values[0]));for(let s=1;s<t.values.length;s++){const l=[t.values[s-1],n.values[s-1],i.values[s-1]];if(isNaN(l[0])||isNaN(l[1])||isNaN(l[2]))continue;const d=l.map(ht.degToRad),f=[t.values[s],n.values[s],i.values[s]];if(isNaN(f[0])||isNaN(f[1])||isNaN(f[2]))continue;const c=f.map(ht.degToRad),u=[f[0]-l[0],f[1]-l[1],f[2]-l[2]],p=[Math.abs(u[0]),Math.abs(u[1]),Math.abs(u[2])];if(p[0]>=180||p[1]>=180||p[2]>=180){const A=Math.max(...p)/180,m=new Xn(...d,r),_=new Xn(...c,r),R=new Bt().setFromEuler(m),w=new Bt().setFromEuler(_);R.dot(w)<0&&w.set(-w.x,-w.y,-w.z,-w.w);const x=t.times[s-1],M=t.times[s]-x,E=new Bt,C=new Xn;for(let g=0;g<1;g+=1/A)E.copy(R.clone().slerp(w.clone(),g)),a.push(x+g*M),C.setFromQuaternion(E,r),o.push(C.x),o.push(C.y),o.push(C.z)}else a.push(t.times[s]),o.push(ht.degToRad(t.values[s])),o.push(ht.degToRad(n.values[s])),o.push(ht.degToRad(i.values[s]))}return[a,o]}}class Uv{getPrevNode(){return this.nodeStack[this.currentIndent-2]}getCurrentNode(){return this.nodeStack[this.currentIndent-1]}getCurrentProp(){return this.currentProp}pushStack(t){this.nodeStack.push(t),this.currentIndent+=1}popStack(){this.nodeStack.pop(),this.currentIndent-=1}setCurrentProp(t,n){this.currentProp=t,this.currentPropName=n}parse(t){this.currentIndent=0,this.allNodes=new Dc,this.nodeStack=[],this.currentProp=[],this.currentPropName="";const n=this,i=t.split(/[\r\n]+/);return i.forEach(function(r,a){const o=r.match(/^[\s\t]*;/),s=r.match(/^[\s\t]*$/);if(o||s)return;const l=r.match("^\\t{"+n.currentIndent+"}(\\w+):(.*){",""),d=r.match("^\\t{"+n.currentIndent+"}(\\w+):[\\s\\t\\r\\n](.*)"),f=r.match("^\\t{"+(n.currentIndent-1)+"}}");l?n.parseNodeBegin(r,l):d?n.parseNodeProperty(r,d,i[++a]):f?n.popStack():r.match(/^[^\s\t}]/)&&n.parseNodePropertyContinued(r)}),this.allNodes}parseNodeBegin(t,n){const i=n[1].trim().replace(/^"/,"").replace(/"$/,""),r=n[2].split(",").map(function(l){return l.trim().replace(/^"/,"").replace(/"$/,"")}),a={name:i},o=this.parseNodeAttr(r),s=this.getCurrentNode();this.currentIndent===0?this.allNodes.add(i,a):i in s?(i==="PoseNode"?s.PoseNode.push(a):s[i].id!==void 0&&(s[i]={},s[i][s[i].id]=s[i]),o.id!==""&&(s[i][o.id]=a)):typeof o.id=="number"?(s[i]={},s[i][o.id]=a):i!=="Properties70"&&(i==="PoseNode"?s[i]=[a]:s[i]=a),typeof o.id=="number"&&(a.id=o.id),o.name!==""&&(a.attrName=o.name),o.type!==""&&(a.attrType=o.type),this.pushStack(a)}parseNodeAttr(t){let n=t[0];t[0]!==""&&(n=parseInt(t[0]),isNaN(n)&&(n=t[0]));let i="",r="";return t.length>1&&(i=t[1].replace(/^(\w+)::/,""),r=t[2]),{id:n,name:i,type:r}}parseNodeProperty(t,n,i){let r=n[1].replace(/^"/,"").replace(/"$/,"").trim(),a=n[2].replace(/^"/,"").replace(/"$/,"").trim();r==="Content"&&a===","&&(a=i.replace(/"/g,"").replace(/,$/,"").trim());const o=this.getCurrentNode();if(o.name==="Properties70"){this.parseNodeSpecialProperty(t,r,a);return}if(r==="C"){const l=a.split(",").slice(1),d=parseInt(l[0]),f=parseInt(l[1]);let c=a.split(",").slice(3);c=c.map(function(u){return u.trim().replace(/^"/,"")}),r="connections",a=[d,f],zv(a,c),o[r]===void 0&&(o[r]=[])}r==="Node"&&(o.id=a),r in o&&Array.isArray(o[r])?o[r].push(a):r!=="a"?o[r]=a:o.a=a,this.setCurrentProp(o,r),r==="a"&&a.slice(-1)!==","&&(o.a=Sa(a))}parseNodePropertyContinued(t){const n=this.getCurrentNode();n.a+=t,t.slice(-1)!==","&&(n.a=Sa(n.a))}parseNodeSpecialProperty(t,n,i){const r=i.split('",').map(function(f){return f.trim().replace(/^\"/,"").replace(/\s/,"_")}),a=r[0],o=r[1],s=r[2],l=r[3];let d=r[4];switch(o){case"int":case"enum":case"bool":case"ULongLong":case"double":case"Number":case"FieldOfView":d=parseFloat(d);break;case"Color":case"ColorRGB":case"Vector3D":case"Lcl_Translation":case"Lcl_Rotation":case"Lcl_Scaling":d=Sa(d);break}this.getPrevNode()[a]={type:o,type2:s,flag:l,value:d},this.setCurrentProp(this.getPrevNode(),a)}}class Nv{parse(t){const n=new ol(t);n.skip(23);const i=n.getUint32();if(i<6400)throw new Error("THREE.FBXLoader: FBX version not supported, FileVersion: "+i);const r=new Dc;for(;!this.endOfContent(n);){const a=this.parseNode(n,i);a!==null&&r.add(a.name,a)}return r}endOfContent(t){return t.size()%16===0?(t.getOffset()+160+16&-16)>=t.size():t.getOffset()+160+16>=t.size()}parseNode(t,n){const i={},r=n>=7500?t.getUint64():t.getUint32(),a=n>=7500?t.getUint64():t.getUint32();n>=7500?t.getUint64():t.getUint32();const o=t.getUint8(),s=t.getString(o);if(r===0)return null;const l=[];for(let u=0;u<a;u++)l.push(this.parseProperty(t));const d=l.length>0?l[0]:"",f=l.length>1?l[1]:"",c=l.length>2?l[2]:"";for(i.singleProperty=a===1&&t.getOffset()===r;r>t.getOffset();){const u=this.parseNode(t,n);u!==null&&this.parseSubNode(s,i,u)}return i.propertyList=l,typeof d=="number"&&(i.id=d),f!==""&&(i.attrName=f),c!==""&&(i.attrType=c),s!==""&&(i.name=s),i}parseSubNode(t,n,i){if(i.singleProperty===!0){const r=i.propertyList[0];Array.isArray(r)?(n[i.name]=i,i.a=r):n[i.name]=r}else if(t==="Connections"&&i.name==="C"){const r=[];i.propertyList.forEach(function(a,o){o!==0&&r.push(a)}),n.connections===void 0&&(n.connections=[]),n.connections.push(r)}else if(i.name==="Properties70")Object.keys(i).forEach(function(a){n[a]=i[a]});else if(t==="Properties70"&&i.name==="P"){let r=i.propertyList[0],a=i.propertyList[1];const o=i.propertyList[2],s=i.propertyList[3];let l;r.indexOf("Lcl ")===0&&(r=r.replace("Lcl ","Lcl_")),a.indexOf("Lcl ")===0&&(a=a.replace("Lcl ","Lcl_")),a==="Color"||a==="ColorRGB"||a==="Vector"||a==="Vector3D"||a.indexOf("Lcl_")===0?l=[i.propertyList[4],i.propertyList[5],i.propertyList[6]]:l=i.propertyList[4],n[r]={type:a,type2:o,flag:s,value:l}}else n[i.name]===void 0?typeof i.id=="number"?(n[i.name]={},n[i.name][i.id]=i):n[i.name]=i:i.name==="PoseNode"?(Array.isArray(n[i.name])||(n[i.name]=[n[i.name]]),n[i.name].push(i)):n[i.name][i.id]===void 0&&(n[i.name][i.id]=i)}parseProperty(t){const n=t.getString(1);let i;switch(n){case"C":return t.getBoolean();case"D":return t.getFloat64();case"F":return t.getFloat32();case"I":return t.getInt32();case"L":return t.getInt64();case"R":return i=t.getUint32(),t.getArrayBuffer(i);case"S":return i=t.getUint32(),t.getString(i);case"Y":return t.getInt16();case"b":case"c":case"d":case"f":case"i":case"l":const r=t.getUint32(),a=t.getUint32(),o=t.getUint32();if(a===0)switch(n){case"b":case"c":return t.getBooleanArray(r);case"d":return t.getFloat64Array(r);case"f":return t.getFloat32Array(r);case"i":return t.getInt32Array(r);case"l":return t.getInt64Array(r)}const s=bv(new Uint8Array(t.getArrayBuffer(o))),l=new ol(s.buffer);switch(n){case"b":case"c":return l.getBooleanArray(r);case"d":return l.getFloat64Array(r);case"f":return l.getFloat32Array(r);case"i":return l.getInt32Array(r);case"l":return l.getInt64Array(r)}break;default:throw new Error("THREE.FBXLoader: Unknown property type "+n)}}}class ol{constructor(t,n){this.dv=new DataView(t),this.offset=0,this.littleEndian=n!==void 0?n:!0,this._textDecoder=new TextDecoder}getOffset(){return this.offset}size(){return this.dv.buffer.byteLength}skip(t){this.offset+=t}getBoolean(){return(this.getUint8()&1)===1}getBooleanArray(t){const n=[];for(let i=0;i<t;i++)n.push(this.getBoolean());return n}getUint8(){const t=this.dv.getUint8(this.offset);return this.offset+=1,t}getInt16(){const t=this.dv.getInt16(this.offset,this.littleEndian);return this.offset+=2,t}getInt32(){const t=this.dv.getInt32(this.offset,this.littleEndian);return this.offset+=4,t}getInt32Array(t){const n=[];for(let i=0;i<t;i++)n.push(this.getInt32());return n}getUint32(){const t=this.dv.getUint32(this.offset,this.littleEndian);return this.offset+=4,t}getInt64(){let t,n;return this.littleEndian?(t=this.getUint32(),n=this.getUint32()):(n=this.getUint32(),t=this.getUint32()),n&2147483648?(n=~n&4294967295,t=~t&4294967295,t===4294967295&&(n=n+1&4294967295),t=t+1&4294967295,-(n*4294967296+t)):n*4294967296+t}getInt64Array(t){const n=[];for(let i=0;i<t;i++)n.push(this.getInt64());return n}getUint64(){let t,n;return this.littleEndian?(t=this.getUint32(),n=this.getUint32()):(n=this.getUint32(),t=this.getUint32()),n*4294967296+t}getFloat32(){const t=this.dv.getFloat32(this.offset,this.littleEndian);return this.offset+=4,t}getFloat32Array(t){const n=[];for(let i=0;i<t;i++)n.push(this.getFloat32());return n}getFloat64(){const t=this.dv.getFloat64(this.offset,this.littleEndian);return this.offset+=8,t}getFloat64Array(t){const n=[];for(let i=0;i<t;i++)n.push(this.getFloat64());return n}getArrayBuffer(t){const n=this.dv.buffer.slice(this.offset,this.offset+t);return this.offset+=t,n}getString(t){const n=this.offset;let i=new Uint8Array(this.dv.buffer,n,t);this.skip(t);const r=i.indexOf(0);return r>=0&&(i=new Uint8Array(this.dv.buffer,n,r)),this._textDecoder.decode(i)}}class Dc{add(t,n){this[t]=n}}function kv(e){const t="Kaydara FBX Binary  \0";return e.byteLength>=t.length&&t===Nc(e,0,t.length)}function Fv(e){const t=["K","a","y","d","a","r","a","\\","F","B","X","\\","B","i","n","a","r","y","\\","\\"];let n=0;function i(r){const a=e[r-1];return e=e.slice(n+r),n++,a}for(let r=0;r<t.length;++r)if(i(1)===t[r])return!1;return!0}function sl(e){const t=/FBXVersion: (\d+)/,n=e.match(t);if(n)return parseInt(n[1]);throw new Error("THREE.FBXLoader: Cannot find the version number for the file given.")}function ba(e){return e/46186158e3}const Ov=[];function xr(e,t,n,i){let r;switch(i.mappingType){case"ByPolygonVertex":r=e;break;case"ByPolygon":r=t;break;case"ByVertice":r=n;break;case"AllSame":r=i.indices[0];break;default:console.warn("THREE.FBXLoader: unknown attribute mapping type "+i.mappingType)}i.referenceType==="IndexToDirect"&&(r=i.indices[r]);const a=r*i.dataSize,o=a+i.dataSize;return Bv(Ov,i.buffer,a,o)}const xa=new Xn,_i=new xe;function Uc(e){const t=new je,n=new je,i=new je,r=new je,a=new je,o=new je,s=new je,l=new je,d=new je,f=new je,c=new je,u=new je,p=e.inheritType?e.inheritType:0;e.translation&&t.setPosition(_i.fromArray(e.translation));const b=ar(0);if(e.preRotation){const L=e.preRotation.map(ht.degToRad);L.push(b),n.makeRotationFromEuler(xa.fromArray(L))}if(e.rotation){const L=e.rotation.map(ht.degToRad);L.push(e.eulerOrder||b),i.makeRotationFromEuler(xa.fromArray(L))}if(e.postRotation){const L=e.postRotation.map(ht.degToRad);L.push(b),r.makeRotationFromEuler(xa.fromArray(L)),r.invert()}e.scale&&a.scale(_i.fromArray(e.scale)),e.scalingOffset&&s.setPosition(_i.fromArray(e.scalingOffset)),e.scalingPivot&&o.setPosition(_i.fromArray(e.scalingPivot)),e.rotationOffset&&l.setPosition(_i.fromArray(e.rotationOffset)),e.rotationPivot&&d.setPosition(_i.fromArray(e.rotationPivot)),e.parentMatrixWorld&&(c.copy(e.parentMatrix),f.copy(e.parentMatrixWorld));const A=n.clone().multiply(i).multiply(r),m=new je;m.extractRotation(f);const _=new je;_.copyPosition(f);const R=_.clone().invert().multiply(f),w=m.clone().invert().multiply(R),x=a,M=new je;if(p===0)M.copy(m).multiply(A).multiply(w).multiply(x);else if(p===1)M.copy(m).multiply(w).multiply(A).multiply(x);else{const O=new je().scale(new xe().setFromMatrixScale(c)).clone().invert(),K=w.clone().multiply(O);M.copy(m).multiply(A).multiply(K).multiply(x)}const E=d.clone().invert(),C=o.clone().invert();let g=t.clone().multiply(l).multiply(d).multiply(n).multiply(i).multiply(r).multiply(E).multiply(s).multiply(o).multiply(a).multiply(C);const S=new je().copyPosition(g),y=f.clone().multiply(S);return u.copyPosition(y),g=u.clone().multiply(M),g.premultiply(f.invert()),g}function ar(e){e=e||0;const t=["ZYX","YZX","XZY","ZXY","YXZ","XYZ"];return e===6?(console.warn("THREE.FBXLoader: unsupported Euler Order: Spherical XYZ. Animations and rotations may be incorrect."),t[0]):t[e]}function Sa(e){return e.split(",").map(function(n){return parseFloat(n)})}function Nc(e,t,n){return t===void 0&&(t=0),n===void 0&&(n=e.byteLength),new TextDecoder().decode(new Uint8Array(e,t,n))}function zv(e,t){for(let n=0,i=e.length,r=t.length;n<r;n++,i++)e[i]=t[n]}function Bv(e,t,n,i){for(let r=n,a=0;r<i;r++,a++)e[a]=t[r];return e}const Qi=new Map,Ka=new Set;function kc(){const e=Gv();for(const t of Ka)try{t(e)}catch{}}function rw(){Qi.clear(),kc()}function aw(e){return Ka.add(e),()=>{Ka.delete(e)}}function Ji(e,{loaded:t=0,total:n=null,done:i=!1,failed:r=!1}={}){const a=String(e||"");if(!a)return;const o=Qi.get(a);if(o&&o.done&&!i)Qi.set(a,{loaded:Math.max(0,t),total:n!=null&&n>0?n:null,done:!1,failed:!1});else{const s=o||{loaded:0,total:null,done:!1,failed:!1},l={loaded:Math.max(s.loaded,Math.max(0,t)),total:n!=null&&n>0?n:s.total,done:i||s.done,failed:r||s.failed};l.done&&l.total==null&&l.loaded>0&&(l.total=l.loaded),Qi.set(a,l)}kc()}function Gv(){let e=0,t=0,n=0,i=0,r=0,a=0;const o=[];for(const[f,c]of Qi)e+=c.loaded,c.total!=null?(t+=c.total,n+=Math.min(c.loaded,c.total)):a+=1,c.done&&(i+=1),c.failed&&(r+=1),o.push({url:f,name:Hv(f),loaded:c.loaded,total:c.total,done:c.done,failed:c.failed});const s=o.length,l=t>0?Math.min(100,Math.round(n/t*100)):s>0&&i===s?100:0,d=o.findIndex(f=>!f.done);return{loadedBytes:e,totalBytes:t,doneFiles:i,totalFiles:s,unknownTotals:a,failedFiles:r,percent:l,complete:s>0&&i===s,files:o,current:d===-1?null:{index:d+1,total:s,name:o[d].name,url:o[d].url}}}function Hv(e){try{return decodeURIComponent(String(e).split("?")[0].split("/").pop()||String(e))}catch{return String(e)}}async function ow(e){const t=[...new Set((e||[]).map(a=>String(a||"")).filter(Boolean))];if(typeof caches>"u"||!caches||typeof caches.match!="function")return{checked:!1,total:t.length,cached:0,missing:t,cacheName:null};let n=null;try{n=(await caches.keys()).find(o=>o.indexOf("grimcraft-models")===0)||null}catch{return{checked:!1,total:t.length,cached:0,missing:t,cacheName:null}}let i=0;const r=[];for(const a of t)try{await caches.match(a)?i+=1:r.push(a)}catch{r.push(a)}return{checked:!0,total:t.length,cached:i,missing:r,cacheName:n}}const Vv=new y0,Wv=new Pv,uo=new Set,fo=4,Fc=10,Lr=new Map;let Ea=0,ll=0;const cl=new no,dl=new je,ul=new xe,Ma=new lc;function Oc(e,t,n,i=fo){return e?1:(t+n)%i===0?i:0}function Xv(e,t=null){ll+=1;let n=null;t&&t.projectionMatrix&&(t.updateMatrixWorld(),dl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),cl.setFromProjectionMatrix(dl),n=cl),uo.forEach(i=>{try{let r=1;if(n){const a=i,s=typeof a.getRoot=="function"?a.getRoot():null;let l=!0;s&&typeof s.getWorldPosition=="function"&&(s.getWorldPosition(ul),Ma.center.copy(ul),Ma.radius=Fc,l=n.intersectsSphere(Ma)),Lr.has(i)||(Lr.set(i,Ea),Ea=(Ea+1)%fo),r=Oc(l,ll,Lr.get(i))}r!==0&&i.update(e*r)}catch{}})}function $v(e){uo.add(e)}function zc(e){uo.delete(e),Lr.delete(e)}async function po(e,t=""){var d;const n=String(t||e||"").split("?")[0].split("#")[0].toLowerCase(),i=f=>{f&&Ji(e,{loaded:f.loaded||0,total:f.lengthComputable&&f.total>0?f.total:null})};let r,a;try{if(n.endsWith(".fbx"))r=await Wv.loadAsync(e,i),a=r.animations||[];else{const f=await Vv.loadAsync(e,i);r=f.scene,a=f.animations||[],/(^|\/)models\/guardsmen\.glb$/i.test(e.split(/[?#]/)[0])&&((d=f.asset.extras)==null?void 0:d.grimcraftAnimationTiming)!=="original-speed"&&(a=a.map(c=>{const u=c.clone();for(const p of u.tracks)p.scale(.5);return u.duration*=.5,u}))}}catch(f){throw Ji(e,{done:!0,failed:!0}),f}Ji(e,{done:!0});const o=/(^|\/)models\/guardsmen\.glb$/i.test(e.split(/[?#]/)[0])?"ig_guardsmen":/(^|\/)models\/space-marine\.glb$/i.test(e.split(/[?#]/)[0])?"space_marine_unit":null;o&&r.traverse(f=>{const c=f;if(c.isMesh)for(const u of Array.isArray(c.material)?c.material:[c.material])u.name!==o||!u.transparent&&u.opacity===1&&u.depthWrite||(u.transparent=!1,u.opacity=1,u.depthWrite=!0,u.needsUpdate=!0)});const s=[];return r.traverse(f=>{var c;f.isMesh&&s.push(f),((c=f.userData)==null?void 0:c.hidden)===!0&&(f.visible=!1)}),{scene:r,animations:a,meshes:s,_hiddenNodes:null,dispose(){r.traverse(f=>{f.geometry&&f.geometry.dispose(),(Array.isArray(f.material)?f.material:f.material?[f.material]:[]).forEach(u=>{Object.values(u).forEach(p=>{p&&p.isTexture&&p.dispose()}),u.dispose()})}),r.parent&&r.parent.remove(r)}}}class Bc{constructor(t,n,i){jt(this,"name");jt(this,"onAnimationGroupEndObservable");jt(this,"_clip");jt(this,"_mixer");jt(this,"_record");jt(this,"_action",null);jt(this,"_loop",!0);jt(this,"_endCallbacks",[]);jt(this,"_disposed",!1);jt(this,"_finishedListener");this.name=t.name||"",this._clip=t,this._mixer=n,this._record=i,this._action=null,this._loop=!0,this._endCallbacks=[],this._disposed=!1,this._finishedListener=r=>{if(r.action===this._action){const a=this._endCallbacks.slice();this._endCallbacks.length=0,a.forEach(o=>{try{o()}catch{}})}},this.onAnimationGroupEndObservable={addOnce:r=>{this._endCallbacks.push(r)},clear:()=>{this._endCallbacks.length=0}}}_ensureAction(){return this._action||(this._action=this._mixer.clipAction(this._clip)),this._action}set loopAnimation(t){this._loop=!!t,this._action&&(this._action.setLoop(this._loop?As:oa,1/0),this._action.clampWhenFinished=!this._loop)}get loopAnimation(){return this._loop}start(t=!0,n=1){if(this._disposed)return;this._loop=!!t;const i=this._ensureAction();i.setLoop(this._loop?As:oa,1/0),i.clampWhenFinished=!this._loop,i.setEffectiveTimeScale(n),i.reset(),this._mixer.removeEventListener("finished",this._finishedListener),this._loop||this._mixer.addEventListener("finished",this._finishedListener),i.play()}stop(){this._action&&(this._mixer.removeEventListener("finished",this._finishedListener),this._action.stop())}reset(){this._action&&this._action.reset()}scrub(t){if(this._disposed)return;const n=this._ensureAction(),i=Math.min(1,Math.max(0,t||0));n.setLoop(oa,1),n.clampWhenFinished=!0,n.enabled=!0,n.setEffectiveWeight(1),n.isRunning()||(this._mixer.removeEventListener("finished",this._finishedListener),n.reset(),n.play()),n.paused=!0,n.time=i*this.getDuration()}getDuration(){return this._clip.duration||0}dispose(){if(!this._disposed){if(this._disposed=!0,this.stop(),this._endCallbacks.length=0,this._action){try{this._mixer.uncacheAction(this._clip)}catch{}this._action=null}this._record&&(this._record.alive-=1,this._record.alive<=0&&(zc(this._record.mixer),this._record.mixer.stopAllAction()))}}}function qv(e){const t=Ec(e.scene),n=new Set;t.traverse(s=>{const l=s;l.geometry&&(l.geometry.userData.shared=!0),l.isSkinnedMesh&&l.skeleton&&n.add(l.skeleton)});const i=new ip(t);$v(i);const r={mixer:i,alive:(e.animations||[]).length},a=(e.animations||[]).map(s=>new Bc(s,i,r));r.alive<=0&&zc(i);let o=!1;return{rootNodes:[t],animationGroups:a,mixer:i,dispose(){o||(o=!0,a.forEach(s=>s.dispose()),i.uncacheRoot(t),n.forEach(s=>s.dispose()),t.parent&&t.parent.remove(t))}}}const Kv=Object.freeze(Object.defineProperty({__proto__:null,AnimGroup:Bc,MIXER_SPHERE_RADIUS:Fc,MIXER_THROTTLE_EVERY:fo,instantiateGltf:qv,loadGltf:po,mixerThrottleStep:Oc,updateMixers:Xv},Symbol.toStringTag,{value:"Module"})),Yv=["eyes","weapons","primary","trim","secondary"];function jv(e,t){const n=new RegExp(t+"\\s*=\\s*\\{([^}]*)\\}","i").exec(e);if(!n)return null;const i=n[1],r=l=>{const d=new RegExp("\\b"+l+"\\s*=\\s*(\\d+)","i").exec(i);if(!d)return null;const f=Number(d[1]);return Number.isFinite(f)?Math.max(0,Math.min(255,Math.round(f))):null},a=r("r"),o=r("g"),s=r("b");return a==null||o==null||s==null?null:{r:a,g:o,b:s}}function Wi(e,t){const n=new RegExp(t+'\\s*=\\s*\\"([^\\"]*)\\"',"i").exec(e);return n?n[1]:null}function Zv(e){if(typeof e!="string"||!e||!/UnitCustomization\s*=/i.test(e))return null;const t={};for(const i of Yv)t[i]=jv(e,i);const n=t.primary;return n?{associatedRace:Wi(e,"associated_race"),badgeName:Wi(e,"badge_name"),bannerName:Wi(e,"banner_name"),patternName:Wi(e,"pattern_name"),forceName:Wi(e,"force_name"),eyes:t.eyes??null,weapons:t.weapons??null,primary:n,trim:t.trim??null,secondary:t.secondary??null}:null}function fl(e){return e?(e.r&255)<<16|(e.g&255)<<8|e.b&255:null}async function Qv(e,t=fetch){if(!e)return null;try{const n=await t(e);return!n||n.ok===!1?null:Zv(await n.text())}catch{return null}}class Jv extends rp{constructor(t){super(t)}parse(t){function n(k){switch(k.image_type){case u:case A:if(k.colormap_length>256||k.colormap_size!==24||k.colormap_type!==1)throw new Error("THREE.TGALoader: Invalid type colormap data for indexed type.");break;case p:case b:case m:case _:if(k.colormap_type)throw new Error("THREE.TGALoader: Invalid type colormap data for colormap type.");break;case c:throw new Error("THREE.TGALoader: No data.");default:throw new Error("THREE.TGALoader: Invalid type "+k.image_type)}if(k.width<=0||k.height<=0)throw new Error("THREE.TGALoader: Invalid image size.");if(k.pixel_size!==8&&k.pixel_size!==16&&k.pixel_size!==24&&k.pixel_size!==32)throw new Error("THREE.TGALoader: Invalid pixel size "+k.pixel_size)}function i(k,W,ee,H,J){let Y,_e;const ie=ee.pixel_size>>3,oe=ee.width*ee.height*ie;if(W&&(_e=J.subarray(H,H+=ee.colormap_length*(ee.colormap_size>>3))),k){Y=new Uint8Array(oe);let re,ne,N,X=0;const le=new Uint8Array(ie);for(;X<oe;)if(re=J[H++],ne=(re&127)+1,re&128){for(N=0;N<ie;++N)le[N]=J[H++];for(N=0;N<ne;++N)Y.set(le,X+N*ie);X+=ie*ne}else{for(ne*=ie,N=0;N<ne;++N)Y[X+N]=J[H++];X+=ne}}else Y=J.subarray(H,H+=W?ee.width*ee.height:oe);return{pixel_data:Y,palettes:_e}}function r(k,W,ee,H,J,Y,_e,ie,oe){const re=oe;let ne,N=0,X,le;const De=y.width;for(le=W;le!==H;le+=ee)for(X=J;X!==_e;X+=Y,N++)ne=ie[N],k[(X+De*le)*4+3]=255,k[(X+De*le)*4+2]=re[ne*3+0],k[(X+De*le)*4+1]=re[ne*3+1],k[(X+De*le)*4+0]=re[ne*3+2];return k}function a(k,W,ee,H,J,Y,_e,ie){let oe,re=0,ne,N;const X=y.width;for(N=W;N!==H;N+=ee)for(ne=J;ne!==_e;ne+=Y,re+=2)oe=ie[re+0]+(ie[re+1]<<8),k[(ne+X*N)*4+0]=(oe&31744)>>7,k[(ne+X*N)*4+1]=(oe&992)>>2,k[(ne+X*N)*4+2]=(oe&31)<<3,k[(ne+X*N)*4+3]=oe&32768?0:255;return k}function o(k,W,ee,H,J,Y,_e,ie){let oe=0,re,ne;const N=y.width;for(ne=W;ne!==H;ne+=ee)for(re=J;re!==_e;re+=Y,oe+=3)k[(re+N*ne)*4+3]=255,k[(re+N*ne)*4+2]=ie[oe+0],k[(re+N*ne)*4+1]=ie[oe+1],k[(re+N*ne)*4+0]=ie[oe+2];return k}function s(k,W,ee,H,J,Y,_e,ie){let oe=0,re,ne;const N=y.width;for(ne=W;ne!==H;ne+=ee)for(re=J;re!==_e;re+=Y,oe+=4)k[(re+N*ne)*4+2]=ie[oe+0],k[(re+N*ne)*4+1]=ie[oe+1],k[(re+N*ne)*4+0]=ie[oe+2],k[(re+N*ne)*4+3]=ie[oe+3];return k}function l(k,W,ee,H,J,Y,_e,ie){let oe,re=0,ne,N;const X=y.width;for(N=W;N!==H;N+=ee)for(ne=J;ne!==_e;ne+=Y,re++)oe=ie[re],k[(ne+X*N)*4+0]=oe,k[(ne+X*N)*4+1]=oe,k[(ne+X*N)*4+2]=oe,k[(ne+X*N)*4+3]=255;return k}function d(k,W,ee,H,J,Y,_e,ie){let oe=0,re,ne;const N=y.width;for(ne=W;ne!==H;ne+=ee)for(re=J;re!==_e;re+=Y,oe+=2)k[(re+N*ne)*4+0]=ie[oe+0],k[(re+N*ne)*4+1]=ie[oe+0],k[(re+N*ne)*4+2]=ie[oe+0],k[(re+N*ne)*4+3]=ie[oe+1];return k}function f(k,W,ee,H,J){let Y,_e,ie,oe,re,ne;switch((y.flags&R)>>w){default:case E:Y=0,ie=1,re=W,_e=0,oe=1,ne=ee;break;case x:Y=0,ie=1,re=W,_e=ee-1,oe=-1,ne=-1;break;case C:Y=W-1,ie=-1,re=-1,_e=0,oe=1,ne=ee;break;case M:Y=W-1,ie=-1,re=-1,_e=ee-1,oe=-1,ne=-1;break}if(K)switch(y.pixel_size){case 8:l(k,_e,oe,ne,Y,ie,re,H);break;case 16:d(k,_e,oe,ne,Y,ie,re,H);break;default:throw new Error("THREE.TGALoader: Format not supported.")}else switch(y.pixel_size){case 8:r(k,_e,oe,ne,Y,ie,re,H,J);break;case 16:a(k,_e,oe,ne,Y,ie,re,H);break;case 24:o(k,_e,oe,ne,Y,ie,re,H);break;case 32:s(k,_e,oe,ne,Y,ie,re,H);break;default:throw new Error("THREE.TGALoader: Format not supported.")}return k}const c=0,u=1,p=2,b=3,A=9,m=10,_=11,R=48,w=4,x=0,M=1,E=2,C=3;if(t.length<19)throw new Error("THREE.TGALoader: Not enough data to contain header.");let g=0;const S=new Uint8Array(t),y={id_length:S[g++],colormap_type:S[g++],image_type:S[g++],colormap_index:S[g++]|S[g++]<<8,colormap_length:S[g++]|S[g++]<<8,colormap_size:S[g++],origin:[S[g++]|S[g++]<<8,S[g++]|S[g++]<<8],width:S[g++]|S[g++]<<8,height:S[g++]|S[g++]<<8,pixel_size:S[g++],flags:S[g++]};if(n(y),y.id_length+g>t.length)throw new Error("THREE.TGALoader: No data.");g+=y.id_length;let L=!1,O=!1,K=!1;switch(y.image_type){case A:L=!0,O=!0;break;case u:O=!0;break;case m:L=!0;break;case p:break;case _:L=!0,K=!0;break;case b:K=!0;break}const U=new Uint8Array(y.width*y.height*4),Z=i(L,O,y,g,S);return f(U,y.width,y.height,Z.pixel_data,Z.palettes),{data:U,width:y.width,height:y.height,flipY:!0,generateMipmaps:!0,minFilter:Un}}}class eb extends ap{constructor(t){super(t)}parse(t,n){const i={mipmaps:[],width:0,height:0,format:null,mipmapCount:1,isCubemap:!1},r=542327876,a=131072,o=512,s=1024,l=2048,d=4096,f=8192,c=16384,u=32768,p=95,b=96;function A(Ie){return Ie.charCodeAt(0)+(Ie.charCodeAt(1)<<8)+(Ie.charCodeAt(2)<<16)+(Ie.charCodeAt(3)<<24)}function m(Ie){return String.fromCharCode(Ie&255,Ie>>8&255,Ie>>16&255,Ie>>24&255)}function _(Ie,Xe,Ue,Oe){const $e=Ue*Oe*4,Ne=new Uint8Array(Ie,Xe,$e),Ve=new Uint8Array($e);let Ke=0,et=0;for(let it=0;it<Oe;it++)for(let st=0;st<Ue;st++){const I=Ne[et];et++;const Et=Ne[et];et++;const Ze=Ne[et];et++;const T=Ne[et];et++,Ve[Ke]=Ze,Ke++,Ve[Ke]=Et,Ke++,Ve[Ke]=I,Ke++,Ve[Ke]=T,Ke++}return Ve}function R(Ie,Xe,Ue,Oe){const $e=Ue*Oe*3,Ne=new Uint8Array(Ie,Xe,$e),Ve=new Uint8Array(Ue*Oe*4);let Ke=0,et=0;for(let it=0;it<Oe;it++)for(let st=0;st<Ue;st++){const I=Ne[et];et++;const Et=Ne[et];et++;const Ze=Ne[et];et++,Ve[Ke]=Ze,Ke++,Ve[Ke]=Et,Ke++,Ve[Ke]=I,Ke++,Ve[Ke]=255,Ke++}return Ve}const w=A("DXT1"),x=A("DXT3"),M=A("DXT5"),E=A("ETC1"),C=A("DX10"),g=31,S=5,y=0,L=1,O=2,K=3,U=4,Z=7,k=21,W=22,ee=23,H=24,J=25,Y=26,_e=28,ie=0,oe=new Int32Array(t,0,g);if(oe[y]!==r)return console.error("THREE.DDSLoader.parse: Invalid magic number in DDS header."),i;let re;const ne=oe[k];let N=!1,X=!1,le=oe[L]+4;switch(ne){case w:re=8,i.format=yr;break;case x:re=16,i.format=Rr;break;case M:re=16,i.format=wr;break;case E:re=8,i.format=Pa;break;case C:le+=S*4;const Xe=new Int32Array(t,(g+1)*4,S)[ie];switch(Xe){case b:{re=16,i.format=Ia;break}case p:{re=16,i.format=Da;break}default:return console.error("THREE.DDSLoader.parse: Unsupported DXGI_FORMAT code ",Xe),i}break;default:if(oe[W]===32&&oe[ee]&16711680&&oe[H]&65280&&oe[J]&255&&oe[Y]&4278190080)N=!0,re=64,i.format=fn;else if(oe[W]===24&&oe[ee]&16711680&&oe[H]&65280&&oe[J]&255)X=!0,re=64,i.format=fn;else return console.error("THREE.DDSLoader.parse: Unsupported FourCC code ",m(ne)),i}i.mipmapCount=1,oe[O]&a&&n!==!1&&(i.mipmapCount=Math.max(1,oe[Z]));const De=oe[_e];if(i.isCubemap=!!(De&o),i.isCubemap&&(!(De&s)||!(De&l)||!(De&d)||!(De&f)||!(De&c)||!(De&u)))return console.error("THREE.DDSLoader.parse: Incomplete cubemap faces"),i;i.width=oe[U],i.height=oe[K];const Se=i.isCubemap?6:1;for(let Ie=0;Ie<Se;Ie++){let Xe=i.width,Ue=i.height;for(let Oe=0;Oe<i.mipmapCount;Oe++){let $e,Ne;N?($e=_(t,le,Xe,Ue),Ne=$e.length):X?($e=R(t,le,Xe,Ue),Ne=Xe*Ue*3):(Ne=Math.max(4,Xe)/4*Math.max(4,Ue)/4*re,$e=new Uint8Array(t,le,Ne));const Ve={data:$e,width:Xe,height:Ue};i.mipmaps.push(Ve),le+=Ne,Xe=Math.max(Xe>>1,1),Ue=Math.max(Ue>>1,1)}}return i}}let Ir=null;function tb(e){Ir=e}function Ft(e,t){return t!=null&&(e.name=t),e.parent===null&&Ir&&e!==Ir&&Ir.add(e),e}function sw(e){return Ft(new Si,e)}function pl(e,t,n,i){return Ft(new ft(new Kr(t,n,i)),e)}function nb(e,t,n=12){const i=Math.max(3,Math.round(n));return Ft(new ft(new lp(t/2,i,Math.max(2,i-1))),e)}function ib(e,t,n,i,r=12){const a=Math.max(3,Math.round(r));return Ft(new ft(new sp(t/2,n/2,i,a)),e)}function lw(e,t,n,i=24){const r=new cp(t/2,n/2,10,Math.max(3,Math.round(i)));return r.rotateX(Math.PI/2),Ft(new ft(r),e)}function cw(e,t,n){const i=Math.min(1,Math.max(0,e/t));return{scale:.5+(n-.5)*i,opacity:1-i*i}}function dw(e,t,n=16,i=!1){const r=Ft(new ft(new op(t,Math.max(3,Math.round(n)))),e);return i&&(r.material.side=$t),r}function uw(e,t,n,i=!1){const r=Ft(new ft(new dr(t,n)),e);return i&&(r.material.side=$t),r}const _l=[e=>new fp(e),e=>new pp(e),e=>new _p(e),e=>new mp(e)];function fw(e,t,n){const i=_l[t]||_l[3];return Ft(new ft(i(n)),e)}function pw(e,t){return Ft(new ft(e),t)}function _w(e,t,n,i=8,r=!0){const a=t.length>1&&t[0].equals(t[t.length-1]),o=new dp(a?t.slice(0,-1):t,a),s=Math.max(8,t.length*4),l=new up(o,s,n,Math.max(3,Math.round(i)),!r);return Ft(new ft(l),e)}function Ya(e,t,n,i=1){const r=new dr(t,n,i,i);return r.rotateX(-Math.PI/2),Ft(new ft(r),e)}function mw(e){return Ft(new ft(new kt),e)}function hw(e,t,n=null,i=1){const r=new kt().setFromPoints(t),a=new Yr({color:n?n.clone():new ye(1,1,1),transparent:i<1,opacity:i});return Ft(new co(r,a),e)}function rb(e,t,n=null,i=1){const r=[],a=[],o=Array.isArray(n);t.forEach((d,f)=>{const c=o?n[f]:null;for(let u=0;u+1<d.length;u++){r.push(d[u].x,d[u].y,d[u].z,d[u+1].x,d[u+1].y,d[u+1].z);const p=c&&c[u]||(c==null?void 0:c[0])||new ye(1,1,1),b=c&&c[u+1]||(c==null?void 0:c[0])||new ye(1,1,1);a.push(p.r,p.g,p.b,b.r,b.g,b.b)}});const s=new kt;s.setAttribute("position",new Mn(r,3)),s.setAttribute("color",new Mn(a,3));const l=new Yr({vertexColors:!0,transparent:i<1,opacity:i,depthWrite:i>=1});return Ft(new ic(s,l),e)}let Xi=null;function ml(){return Xi||(Xi=new pn,Xi.colorWrite=!1,Xi.depthWrite=!1),Xi}function Gc(e){const t=[];return e&&e.traverse(n=>{var i;n!==e&&n.isMesh&&!((i=n.userData)!=null&&i.groundShadowOverlay)&&t.push(n)}),t}function Hc(e){const t=[];return e&&e.traverse(n=>{n!==e&&t.push(n)}),t}function gw(e,t=null){return e?t&&e===t?!0:typeof e.name=="string"&&e.name.startsWith("SGB_Tile"):!1}function Hr(e,t){const n=String(e||"").toLowerCase(),i=String(t||"").toLowerCase();if(!i)return!1;if(n===i||n.startsWith(i+"_inst_"))return!0;if(n.startsWith(i+"_")){const r=n.slice(i.length+1);if(r.length>0&&/^[0-9]+$/.test(r))return!0}return!1}function ab(e,t){const n=[];if(!e||typeof e.traverse!="function")return n;const i=Array.isArray(t)?t:[t];return e.traverse(r=>{r!==e&&i.some(a=>Hr(r.name,a))&&n.push(r)}),n}function ob(e,t=!1){var i;if(!e||(i=e.userData)!=null&&i.disposed)return;e.parent&&e.parent.remove(e);const n=r=>{if(!r)return;(Array.isArray(r)?r:[r]).forEach(o=>{Object.values(o).forEach(s=>{s&&s.isTexture&&s.dispose()}),o.dispose()})};e.traverse?e.traverse(r=>{var a;r.geometry&&!r.geometry.userData.shared&&!((a=r.userData)!=null&&a.groundShadowOverlay)&&r.geometry.dispose(),t&&n(r.material)}):e.geometry&&!e.geometry.userData.shared&&e.geometry.dispose(),e.userData&&(e.userData.disposed=!0)}const sb=new so,lb=new Jv,cb=new eb;function vw(e,{onLoad:t=null,onError:n=null,onProgress:i=null}={}){const r=l=>{t&&t(l)},a=l=>{Ji(e,{done:!0,failed:!0}),n?n(l):console.warn("[texture] failed to load",e,l)},o=String(e||"").split("?")[0].toLowerCase();if(o.endsWith(".tga")||o.endsWith(".dds")){const l=new ir;return l.colorSpace=vt,fetch(e).then(d=>{if(!d.ok)throw new Error(`HTTP ${d.status}`);return d.arrayBuffer()}).then(d=>{Ji(e,{loaded:d.byteLength,total:d.byteLength,done:!0});const f=o.endsWith(".tga")?lb.parse(d):cb.parse(d,!0);l.image=f.image,l.mipmaps=f.mipmaps||[],l.needsUpdate=!0,r(l)}).catch(a),l}const s=sb.load(e,r,i||void 0,a);return s.colorSpace=vt,s}function db(e){const t=String(e||"");return/intel/i.test(t)&&!/arc/i.test(t)?"low":"high"}const Vn=[2,1.5,1.25,1],ub=30,fb=55,pb=60,_b=300;function bw(e){let t=Vn.findIndex(r=>r<=e);t<0&&(t=Vn.length-1);let n=0,i=0;return{ratio(){return Vn[t]},tick(r){return Vn[t]<=1?null:r<ub?(n+=1,i=0,n>=pb&&t<Vn.length-1?(t+=1,n=0,Vn[t]):null):r>fb&&t>0&&Vn[t-1]<=e?(i+=1,n=0,i>=_b?(t-=1,i=0,Vn[t]):null):(n=0,i=0,null)}}}function mb(e,t){const n=Number(t)||1;return e==="low"?1:e==="medium"?Math.min(n,1.5):Math.min(n,2)}const _o="low",Vc="medium",Wc="high",Xc="grimcraft-quality";function or(e){const t=String(e||"").toLowerCase();return t===_o||t===Vc||t===Wc}function hb({query:e="",stored:t="",gpu:n=""}={}){const i=String(e||"").toLowerCase();if(or(i))return i;const r=String(t||"").toLowerCase();return or(r)?r:db(n)}function gb(e){const t=[_o,Vc,Wc],n=t.indexOf(String(e||"").toLowerCase());return t[(n+1)%t.length]}function hl(e){return String(e)!==_o}function vb(e){const t=new Set;for(const n of e||[])for(const i of n.tracks||[])if(!(!i||typeof i.name!="string"))try{const r=si.parseTrackName(i.name);r&&r.nodeName&&t.add(r.nodeName)}catch{}return t}function bb(e){if(e.morphTargetInfluences!==void 0)return!0;const t=e.geometry&&e.geometry.morphAttributes;return!!(t&&t.position&&t.position.length)}function Gt(e){const t=e.geometry;return Array.isArray(e.material)&&t&&t.groups&&t.groups.length?t.groups.length:1}function $c(e,t){const n=e.index?e.toNonIndexed():e,i=new kt,{start:r,count:a}=t;for(const o of Object.keys(n.attributes)){const s=n.attributes[o],l=s.itemSize,d=s.array.constructor,f=new d(a*l),c=s.array;for(let p=0;p<a;p+=1)for(let b=0;b<l;b+=1)f[p*l+b]=c[(r+p)*l+b];const u=new Kn(f,l);s.normalized&&(u.normalized=!0),i.setAttribute(o,u)}return i}function xb(e,t=[]){const n={before:0,after:0,merged:0,excludedHidden:0,excludedAnimated:0,skipped:0,failed:0},i=e?e.scene:null;if(!e||!i)return n;const r=vb(e.animations),a=new Set,o=new Set;for(const p of Hc(i)){const b=p.name||"";(t||[]).some(A=>Hr(b,A))&&a.add(p),r.has(b)&&o.add(p)}const s=(p,b)=>{let A=p;for(;A;){if(b.has(A))return!0;A=A.parent}return!1};i.updateMatrixWorld(!0);const l=Gc(i),d=new Map,f=p=>{let b=d.get(p);return b||(b={geos:[],meshes:[]},d.set(p,b)),b};let c=0;for(const p of l){if(s(p,a)){n.excludedHidden+=1,c+=Gt(p);continue}if(s(p,o)){n.excludedAnimated+=1,c+=Gt(p);continue}const b=p.geometry;if(!p.material||p.isSkinnedMesh||p.isInstancedMesh||!b||!b.getAttribute||bb(p)){n.skipped+=1,c+=Gt(p);continue}if(Array.isArray(p.material)){const _=p.material,R=b.groups&&b.groups.length?b.groups:[{start:0,count:1/0,materialIndex:0}];let w=!0;const x=[];for(const M of R){const E=_[M.materialIndex??0]||_[0];if(!E){w=!1;break}const C=Number.isFinite(M.count)?M.count:b.index?b.index.count:b.getAttribute("position").count;x.push({geo:$c(b,{start:M.start||0,count:C}),material:E})}if(!w||!x.length){n.skipped+=1,c+=Gt(p);continue}for(const M of x){M.geo.applyMatrix4(p.matrixWorld);const E=f(M.material);E.geos.push(M.geo),E.meshes.push(p)}continue}const A=b.clone();A.applyMatrix4(p.matrixWorld);const m=f(p.material);m.geos.push(A),m.meshes.push(p)}n.before=l.reduce((p,b)=>p+Gt(b),0);let u=0;for(const[p,b]of d){const A=[...new Set(b.meshes)];if(b.geos.length===1&&A.length===1&&!Array.isArray(A[0].material)){c+=1;continue}let _=b.geos;const R=_.every(M=>M.getAttribute("position")&&M.getAttribute("normal"));R&&_.some(M=>!M.index)&&(_=_.map(M=>M.index?M.toNonIndexed():M));let w=null;if(R)try{w=Sc(_,!1)}catch{w=null}if(!w){n.failed+=1,c+=A.reduce((M,E)=>M+Gt(E),0);continue}for(const M of A)M.parent&&M.parent.remove(M);const x=new ft(w,p);x.name=`merged_${u}_${p.name||"mat"}`,x.castShadow=!!A[0].castShadow,x.receiveShadow=!!A[0].receiveShadow,w.computeBoundingSphere(),i.add(x),u+=1,n.merged+=1,c+=1}return n.after=c,n}const qc=[{melee:"chaos_knife",ranged:"chaos_bolter"}],Sb=qc.flatMap(({melee:e,ranged:t})=>[e,t]);function gl(e,t,n){for(const i of ab(e,t))i.visible=n,i.userData.pickable=n}function xw(e,t,n=qc){if(e)for(const i of n)gl(e,i.melee,t),gl(e,i.ranged,!t)}const Eb=["guard_banner","guard_banner_rod","guardsmen_lasgun","guardsmen_plasma_pistol","guardsmen_grenade_launcher","guardsmen_flamer","karskin_plasmagun",...Sb];function Mb(e){const t=new Set;for(const n of e||[])for(const i of n.tracks||[])if(!(!i||typeof i.name!="string"))try{const r=si.parseTrackName(i.name);r&&r.nodeName&&t.add(r.nodeName)}catch{}return t}function Tb(e){if(e.morphTargetInfluences!==void 0)return!0;const t=e.geometry&&e.geometry.morphAttributes;return!!(t&&t.position&&t.position.length)}const vl=e=>e?e.elements.join(","):"";function Kc(e,t=[]){const n={before:0,after:0,merged:0,excludedHidden:0,excludedSwitched:0,excludedAnimated:0,skipped:0,failed:0},i=e?e.scene:null;if(!e||!i)return n;const r=Mb(e.animations),a=new Set,o=new Set,s=new Set;for(const m of Hc(i)){const _=m.name||"";(t||[]).some(R=>Hr(_,R))&&a.add(m),Eb.some(R=>Hr(_,R))&&o.add(m),r.has(_)&&s.add(m)}const l=(m,_)=>{let R=m;for(;R;){if(_.has(R))return!0;R=R.parent}return!1};i.updateMatrixWorld(!0);const d=Gc(i),f=new Map,c=(m,_)=>{let R=f.get(m);R||(R=new Map,f.set(m,R));const w=_.isSkinnedMesh?`skinned:${p(_)}`:"rigid";let x=R.get(w);return x||(x={geos:[],meshes:[],material:m,skinned:_.isSkinnedMesh},R.set(w,x)),x},u=new Map,p=m=>(u.has(m.skeleton)||u.set(m.skeleton,u.size),`${u.get(m.skeleton)}|${vl(m.matrixWorld)}|${vl(m.bindMatrix)}`);let b=0;for(const m of d){if(l(m,a)){n.excludedHidden+=1,b+=Gt(m);continue}if(l(m,o)){n.excludedSwitched+=1,b+=Gt(m);continue}if(l(m,s)){n.excludedAnimated+=1,b+=Gt(m);continue}const _=m.geometry;if(!m.material||m.isInstancedMesh||!_||!_.getAttribute||Tb(m)||m.isSkinnedMesh&&!m.skeleton){n.skipped+=1,b+=Gt(m);continue}if(Array.isArray(m.material)){const x=m.material,M=_.groups&&_.groups.length?_.groups:[{start:0,count:1/0,materialIndex:0}];let E=!0;const C=[];for(const g of M){const S=x[g.materialIndex??0]||x[0];if(!S){E=!1;break}const y=Number.isFinite(g.count)?g.count:_.index?_.index.count:_.getAttribute("position").count;C.push({geo:$c(_,{start:g.start||0,count:y}),material:S})}if(!E||!C.length){n.skipped+=1,b+=Gt(m);continue}for(const g of C){const S=c(g.material,m);S.geos.push(g.geo),S.meshes.push(m)}continue}const R=c(m.material,m),w=_.clone();m.isSkinnedMesh||w.applyMatrix4(m.matrixWorld),R.geos.push(w),R.meshes.push(m)}n.before=d.reduce((m,_)=>m+Gt(_),0);let A=0;for(const m of f.values())for(const _ of m.values()){const R=[...new Set(_.meshes)];if(_.geos.length===1&&R.length===1&&!Array.isArray(R[0].material)){b+=1;continue}let x=_.geos;const M=_.skinned,E=x.every(y=>y.getAttribute("position")&&y.getAttribute("normal")&&(!M||y.getAttribute("skinIndex")&&y.getAttribute("skinWeight")));E&&x.some(y=>!y.index)&&(x=x.map(y=>y.index?y.toNonIndexed():y));let C=null;if(E)try{C=Sc(x,!1)}catch{C=null}if(!C){n.failed+=1,b+=R.reduce((y,L)=>y+Gt(L),0);continue}for(const y of R)y.parent&&y.parent.remove(y);const g=R[0];let S;if(_.skinned){const y=new lo(C,_.material);y.bind(g.skeleton,g.bindMatrix),y.position.copy(g.position),y.quaternion.copy(g.quaternion),y.scale.copy(g.scale),(g.parent||i).add(y),S=y}else S=new ft(C,_.material),i.add(S);S.name=`merged_sk_${A}_${_.material.name||"mat"}`,S.castShadow=!!g.castShadow,S.receiveShadow=!!g.receiveShadow,C.computeBoundingSphere(),A+=1,n.merged+=1,b+=1}return n.after=b,n}const Pi="new",er="classic",Ab=["marine","guardsman"],ja={marine:{classic:"models/space marines/troops/space_marine.glb",latest:"models/space-marine.glb"},guardsman:{classic:"models/ig/infantry/guardsmen.glb",latest:"models/guardsmen.glb"}},Yc="grimcraft-infantry-model-",jc=new Map,yb=new Map;for(const e of Ab)jc.set(ja[e].classic,e),yb.set(ja[e].latest,e);function Rb({query:e="",stored:t=""}={}){const n=String(e||"").toLowerCase();if(n===Pi||n===er)return n;const i=String(t||"").toLowerCase();return i===Pi||i===er?i:er}const Dr={marine:null,guardsman:null};function wb(e){let t="",n="";try{if(typeof window<"u"&&window.location){const i=new URLSearchParams(window.location.search);t=i.get("models")||i.get(`models-${e}`)||""}}catch{}try{typeof localStorage<"u"&&(n=localStorage.getItem(Yc+e)||"")}catch{}return{query:t,stored:n}}function Cb(e){return Dr[e]||(Dr[e]=Rb(wb(e))),Dr[e]}function Zc(e){return Cb(e)===Pi}function Pb(e,t){const n=t===Pi?Pi:er;Dr[e]=n;try{typeof localStorage<"u"&&localStorage.setItem(Yc+e,n)}catch{}return n}function Sw(e){return Pb(e,Zc(e)?er:Pi)}function Qc(e){const t=String(e||""),n=jc.get(t);return n&&Zc(n)?ja[n].latest:t}const Lb={phases:{placement:"build_placement",delivery:["warp_in_1","warp_in_2"]}},Ib={phases:{phase_1:"build"}},Db={phases:{placement:"build_placement",delivery:["warp_in_1","warp_in_2"]}},Ub={phases:{placement:"build_placement",phase_1:"build_1",phase_2:"build_2_rise"}},Nb={phases:{phase_1:["warp_in_1","warp_in_2"]}},kb={phases:{}},Fb={phases:{}},Ob={phases:{placement:"build_placement",delivery:["warp_in_1","warp_in_2"]},vehicle_production:"PRODUCTION_1"},zb={phases:{placement:"build_placement",delivery:["warp_in_1","warp_in_2"]}},Bb={phases:{phase_1:["warp_in_1","warp_in_2"]}},Gb={phases:{placement:"build_placement",delivery:["warp_in_1","warp_in_2"]}},Hb={armoury:Lb,chaos_icon:Ib,chaos_temple:Db,desecrated_stronghold:Ub,greater_sacrificial_circle:Nb,land_mine:kb,listening_post:Fb,machine_pit:Ob,plasma_generator:zb,sacrificial_circle:Bb,thermo_plasma_generator:Gb},Vb="IDLE_1",Wb="RUN_1",Xb="",$b="",qb="",Kb={idle:Vb,run:Wb,melee:Xb,firing:$b,moveFiring:qb},Yb={name:"Heretic",model:"models/chaos/infantry/heretic.glb",animations:Kb,cost:80,time:2},jb="idle_1",Zb="run_1",Qb="melee_1",Jb="fire",ex="marine_heavy_bolter_run_1",tx={idle:jb,run:Zb,melee:Qb,firing:Jb,moveFiring:ex},nx={name:"Chaos Space Marine",model:"models/chaos/infantry/chaos_space_marine.glb",animations:tx,cost:190,time:26.4,hp:375,armor:"infantry_hmed",weapon:"bolter",size:4,squadSize:10,reinforceCost:50,reinforceTime:9,hiddenNodes:["chaos_banner","marine_sergeant_banner_rod","chaos_rocket_launcher","chaos_heavy_bolter","chaos_heavy_bolter_belt","chaos_missiles","chaos_knife","chaos_plasma_rifle","chaos_flamer"]},ix={"cultist.glb":["2hand_aim_idle","2hand_aim_vertical","2hand_cover_run","2hand_fire","2hand_fire_overlay","2hand_garrison_strategic_point","2hand_idle_1","2hand_idle_2","2hand_idle_3","2hand_idle_4","2hand_idle_5","2hand_idle_tracking","2hand_run","2hand_run_aim_vertical","2hand_run_fire","aim","aim_idle","attack_charge_overlay","capture_strategic_point","cover_idle_1","cover_run","cover_underfire_idle_1","cover_underfire_idle_2","cover_underfire_idle_3","damage","die_1","die_2","fire","flag_plant_1","flag_plant_2","garrison_strategic_point","idle_1","idle_2","idle_3","idle_tracking","idle_vertical_aim","melee_1","melee_idle_1","moving_aim","moving_fire","moving_vertical_aim","ritual_animation","ritual_animation_2","run_1","single_player_idle","single_player_idle_talking","single_player_walking","single_player_walking_talking","syncdeath_1","syncdeath_2","syncdeath_3","synckill_1","synckill_2","synckill_3","thrown_1","thrown_2","thrown_death_1","thrown_getup_1","victory_animation","vis_flag","vis_grenade_launcher","vis_laspistol_sword","vis_no_flag","vis_plasma_gun","vis_sword","vis_sword_sync_kill_1"]},rx={name:"cultist",model:"models/chaos/infantry/cultist.glb",animations:ix["cultist.glb"],icon:"assets/icons/Chaos/Units/Basic/cultist_icon.png",cost:50,time:12.5,hp:90,armor:"infantry_low",weapon:"cultist_laspistol",size:4,reinforceCost:10,reinforceTime:6},ax="idle_1",ox="run_1",sx="melee_1",lx="melee_1",cx="melee_1",dx="fly_launch",ux="fly_idle",fx="fly_land",px="die_1",_x={idle:ax,run:ox,melee:sx,firing:lx,moveFiring:cx,flyLaunch:dx,flyIdle:ux,flyLand:fx,die_normal_1:px},mx={name:"bloodthirster",model:"models/chaos/infantry/bloodthirster.glb",animations:_x,hiddenNodes:["independant_bloodthirster_axe"],cost:400,time:12,hp:1500,size:1,attackRange:5,damage:60,canFly:!0},hx={"desecrated_stronghold.glb":["heretic.glb","cultist.glb","chaos_sorcerer.glb"],"chaos_temple.glb":["chaos_space_marine.glb","raptor.glb","khorne_berzerker.glb"],"sacrificial_circle.glb":["horror.glb","possessed_chaos_marine.glb"],"greater_sacrificial_circle.glb":["obliterator.glb"]},gx={"machine_pit.glb":["chaos_rhino.glb","defiler.glb","chaos_predator.glb","hell_talon.glb"]},Qt=Hb,Jt={...hx,...gx},vx={name:"Chaos",hq:"models/chaos/structures/desecrated_stronghold.glb",infantry:[Yb,nx],units:[mx,rx],structures:[{name:"Chaos Armoury",model:"models/chaos/structures/armoury.glb",type:"armoury",animations:Qt.armoury,cost:150,time:45,production:Jt["armoury.glb"]||[]},{name:"Chaos Icon",model:"models/chaos/structures/chaos_icon.glb",type:"chaos_icon",animations:Qt.chaos_icon,cost:60,time:5,production:Jt["chaos_icon.glb"]||[]},{name:"Chaos Temple",model:"models/chaos/structures/chaos_temple.glb",type:"chaos_temple",animations:Qt.chaos_temple,cost:150,time:57,production:[...Jt["chaos_temple.glb"]||[],{name:"cultist",icon:"assets/icons/Chaos/Units/Basic/cultist_icon.png",cost:50,time:12.5}]},{name:"Desecrated Stronghold",model:"models/chaos/structures/desecrated_stronghold.glb",type:"desecrated_stronghold",animations:Qt.desecrated_stronghold,cost:300,time:185,production:Jt["desecrated_stronghold.glb"]||[]},{name:"Greater Sacrificial Circle",model:"models/chaos/structures/greater_sacrificial_circle.glb",type:"greater_sacrificial_circle",animations:Qt.greater_sacrificial_circle,cost:200,time:12,production:[...Jt["greater_sacrificial_circle.glb"]||[],{name:"bloodthirster",icon:"assets/icons/Chaos/Units/Commanders/bloodthirster_icon.png",cost:400,time:12}]},{name:"Mine Field",model:"models/chaos/structures/land_mine.glb",type:"land_mine",animations:Qt.land_mine,cost:40,time:20,production:Jt["land_mine.glb"]||[]},{name:"Listening Post",model:"models/chaos/structures/listening_post.glb",type:"listening_post",animations:Qt.listening_post,cost:60,time:25,production:Jt["listening_post.glb"]||[]},{name:"Machine Pit",model:"models/chaos/structures/machine_pit.glb",type:"machine_pit",animations:Qt.machine_pit,cost:180,time:45,production:Jt["machine_pit.glb"]||[]},{name:"Plasma Generator",model:"models/chaos/structures/plasma_generator.glb",type:"plasma_generator",animations:Qt.plasma_generator,cost:80,time:30,production:Jt["plasma_generator.glb"]||[]},{name:"Sacrificial Circle",model:"models/chaos/structures/sacrificial_circle.glb",type:"sacrificial_circle",animations:Qt.sacrificial_circle,cost:120,time:35,production:Jt["sacrificial_circle.glb"]||[]},{name:"Thermo Plasma Generator",model:"models/chaos/structures/thermo_plasma_generator.glb",type:"thermo_plasma_generator",animations:Qt.thermo_plasma_generator,cost:120,time:65,production:Jt["thermo_plasma_generator.glb"]||[]}],buildOrder:["desecrated_stronghold","chaos_temple","listening_post","plasma_generator","armoury","machine_pit","sacrificial_circle","thermo_plasma_generator",null,"land_mine","greater_sacrificial_circle"],icons:{hq:"assets/icons/Chaos/Buildings/Command/hq_icon.png",barracks:"assets/icons/Chaos/Buildings/Production/temple_icon.png",squad:"assets/icons/Chaos/Units/Basic/marine_icon.png",worker:"assets/icons/Chaos/Units/Support/slave_icon.png",listening_post:"assets/icons/Chaos/Units/Basic/listen_post_icon.png",plasma_generator:"assets/icons/Chaos/Buildings/Economy/plasma_gen_icon.png",mechanized:"assets/icons/Chaos/Units/Basic/machine_pit_icon.png",turret:"assets/icons/Chaos/Buildings/Defense/machine_turret_icon.png",airfield:"assets/icons/Chaos/Units/Vehicles/hell_talon_icon.png",gun_turret:"assets/icons/Chaos/Buildings/Defense/missile_turret_icon.png",tower_base:"assets/icons/Chaos/Units/Basic/listen_post_icon.png",thermo_generator:"assets/icons/Chaos/Buildings/Economy/thermo_plasma_gen_icon.png",desecrated_stronghold:"assets/icons/Chaos/Buildings/Command/hq_icon.png",chaos_temple:"assets/icons/Chaos/Buildings/Production/temple_icon.png",armoury:"assets/icons/Chaos/Units/Basic/armoury_icon.png",machine_pit:"assets/icons/Chaos/Units/Basic/machine_pit_icon.png",sacrificial_circle:"assets/icons/Chaos/Units/Basic/sacrifice_icon.png",greater_sacrificial_circle:"assets/icons/Chaos/Units/Basic/greater_sacrifice_icon.png",thermo_plasma_generator:"assets/icons/Chaos/Buildings/Economy/thermo_plasma_gen_icon.png",land_mine:"assets/icons/Chaos/Units/Basic/mine_field_icon.png",infantries:{},vehicles:{},structures:{}}},bx="idle_1",xx="run_1",Sx="",Ex="",Mx="",Tx="build_1",Ax="repair_1",yx={idle:bx,run:xx,melee:Sx,firing:Ex,moveFiring:Mx,build:Tx,repair:Ax},Rx={name:"Tortured Slave",model:"models/dark eldar/infantry/tortured_slave.glb",animations:yx,cost:80,time:2},wx="idle_1",Cx="idle_tracking",Px="move_track_sprifle",Lx="move_sprifle",Ix="melee_1",Dx="idle_fire",Ux="move_fire_sprifle",Nx="flag_plant_1",kx="flag_plant_2",Fx="capture_strategic_point_idle",Ox="capture_strategic_point_idle_loop",zx={idle:wx,idle_tracking:Cx,moveTracking:Px,run:Lx,melee:Ix,firing:Dx,moveFiring:Ux,flagPlant1:Nx,flagPlant2:kx,capture1:Fx,capture2:Ox},Bx={name:"Kabalite Warrior",model:"models/dark eldar/infantry/warrior.glb",animations:zx,cost:100,time:3,hiddenNodes:["dark_eldar_banner","dark_eldar_flag_pole"]},Gx={name:"Dark Eldar",hq:"models/dark eldar/structures/kabal_fortress.glb",infantry:[Rx,Bx],structures:[],icons:{}},Hx={phases:{placement:"build_placement",delivery:["warp_in_1","warp_in_2"]}},Vx={phases:{phase_1:["warp_in_1","warp_in_2"]}},Wx={phases:{}},Xx={phases:{placement:"build_placement",phase_1:"build"}},$x={phases:{placement:"build_placement",delivery:["warp_in_1","warp_in_2"]}},qx={phases:{placement:"build_placement",phase_1:"build_1"}},Kx={phases:{placement:"build_placement",delivery:["warp_in_1","warp_in_2"]}},Yx={phases:{placement:"build_placement",phase_1:"build_1"}},jx={phases:{placement:"build_placement",delivery:["warp_in_1","warp_in_2"]}},Zx={phases:{placement:"build_placement",delivery:["warp_in_1","warp_in_2"]}},Qx={phases:{placement:"build_placement",delivery:["warp_in_1","warp_in_2"]}},Jx={advanced_warp_generator:Hx,aspect_portal:Vx,land_mine:Wx,listening_post:Xx,soul_shrine:$x,support_platform:qx,support_portal:Kx,support_portal_ulthwe:Yx,warp_generator:jx,webway_assembly:Zx,webway_gate:Qx},eS="IDLE_1",tS="RUN_1",nS="MELEE_1",iS="",rS="",aS={idle:eS,run:tS,melee:nS,firing:iS,moveFiring:rS},oS={name:"Bonesinger",model:"models/eldar/infantry/bonesinger.glb",animations:aS,cost:80,time:2},sS="IDLE_1",lS="RUN_1",cS="MELEE_1",dS="FIRE",uS="RUN_FIRE",Jc={idle:sS,run:lS,melee:cS,firing:dS,moveFiring:uS},fS={name:"Guardian",model:"models/eldar/infantry/guardian.glb",animations:Jc,cost:100,time:3,armor:"infantry_med",weapon:"shuriken_catapult",hiddenNodes:["Eldar_Flag","Eldar_Flag_Pole"]},pS={name:"dark_reaper",model:"models/eldar/infantry/dark_reaper.glb",animations:Jc,hiddenNodes:["Eldar_Flag","Eldar_Flag_Pole"],icon:"assets/icons/Eldar/Units/Elite/dark_reaper_icon.png",cost:100,time:3,size:5,attackRange:22,damage:12,hp:450,armor:"infantry_high",weapon:"reaper_launcher",stationaryFireOnly:!0},_S={"webway_assembly.glb":["bonesinger.glb","guardian.glb","ranger.glb"],"aspect_portal.glb":["howling_banshee.glb","dark_reaper.glb","fire_dragon.glb","warp_spider.glb"]},mS={"support_portal.glb":["falcon_grav_tank.glb","vyper.glb","wraithlord.glb","fire_prism.glb","nightwing.glb"]},en=Jx,tn={..._S,...mS},hS={name:"Eldar",hq:"models/eldar/structures/webway_assembly.glb",infantry:[oS,fS],units:[pS],structures:[{name:"Thermo Plasma Generator",model:"models/eldar/structures/advanced_warp_generator.glb",type:"advanced_warp_generator",animations:en.advanced_warp_generator,cost:120,time:65,production:tn["advanced_warp_generator.glb"]||[]},{name:"Aspect Portal",model:"models/eldar/structures/aspect_portal.glb",type:"aspect_portal",animations:en.aspect_portal,cost:150,time:36,production:tn["aspect_portal.glb"]||[]},{name:"Mine Field",model:"models/eldar/structures/land_mine.glb",type:"land_mine",animations:en.land_mine,cost:40,time:20,production:tn["land_mine.glb"]||[]},{name:"Listening Shrine",model:"models/eldar/structures/listening_post.glb",type:"listening_post",animations:en.listening_post,cost:60,time:24,production:tn["listening_post.glb"]||[]},{name:"Soul Shrine",model:"models/eldar/structures/soul_shrine.glb",type:"soul_shrine",animations:en.soul_shrine,cost:120,time:100,production:tn["soul_shrine.glb"]||[]},{name:"Support Platform",model:"models/eldar/structures/support_platform.glb",type:"support_platform",animations:en.support_platform,cost:100,time:27,production:tn["support_platform.glb"]||[]},{name:"Support Portal",model:"models/eldar/structures/support_portal.glb",type:"support_portal",animations:en.support_portal,cost:180,time:60,production:tn["support_portal.glb"]||[]},{name:"Support Portal Ulthwe",model:"models/eldar/structures/support_portal_ulthwe.glb",type:"support_portal_ulthwe",animations:en.support_portal_ulthwe,cost:180,time:60,production:tn["support_portal_ulthwe.glb"]||[]},{name:"Plasma Generator",model:"models/eldar/structures/warp_generator.glb",type:"warp_generator",animations:en.warp_generator,cost:80,time:30,production:tn["warp_generator.glb"]||[]},{name:"Webway Assembly",model:"models/eldar/structures/webway_assembly.glb",type:"webway_assembly",animations:en.webway_assembly,cost:300,time:120,production:tn["webway_assembly.glb"]||[]},{name:"Webway Gate",model:"models/eldar/structures/webway_gate.glb",type:"webway_gate",animations:en.webway_gate,cost:200,time:22,production:tn["webway_gate.glb"]||[]}],buildOrder:["webway_assembly","aspect_portal","listening_post","warp_generator","webway_gate","soul_shrine","support_portal","advanced_warp_generator","support_platform","land_mine"],icons:{hq:"assets/icons/Eldar/Units/Basic/webway_assembly_icon.png",barracks:"assets/icons/Eldar/Buildings/Production/aspect_portal_icon.png",squad:"assets/icons/Eldar/Units/Basic/guardian_icon.png",worker:"assets/icons/Eldar/Units/Support/bonesinger_icon.png",listening_post:"assets/icons/Eldar/Buildings/Economy/listening_post_icon.png",plasma_generator:"assets/icons/Eldar/Buildings/Economy/warp_generator_icon.png",mechanized:"assets/icons/Eldar/Buildings/Production/support_portal_icon.png",turret:"assets/icons/Eldar/Units/Basic/support_platform_starcannon_icon.png",airfield:"assets/icons/Eldar/Units/Vehicles/nightwing_icon.png",gun_turret:"assets/icons/Eldar/Units/Basic/support_platform_dcannon_icon.png",tower_base:"assets/icons/Eldar/Buildings/Economy/listening_post_icon.png",thermo_generator:"assets/icons/Eldar/Buildings/Economy/advanced_warp_generator_icon.png",webway_assembly:"assets/icons/Eldar/Units/Basic/webway_assembly_icon.png",aspect_portal:"assets/icons/Eldar/Buildings/Production/aspect_portal_icon.png",warp_generator:"assets/icons/Eldar/Buildings/Economy/warp_generator_icon.png",webway_gate:"assets/icons/Eldar/Units/Basic/webway_gate_icon.png",soul_shrine:"assets/icons/Eldar/Units/Basic/soul_shrine_icon.png",support_portal:"assets/icons/Eldar/Buildings/Production/support_portal_icon.png",advanced_warp_generator:"assets/icons/Eldar/Buildings/Economy/advanced_warp_generator_icon.png",support_platform:"assets/icons/Eldar/Units/Basic/support_platform_starcannon_icon.png",land_mine:"assets/icons/Eldar/Units/Basic/mine_field.png",infantries:{},vehicles:{},structures:{}}},gS={phases:{placement:"build_placement",delivery:["build_air_drop_01","build_air_drop_02","build_air_drop_03"],parallel:"build_bunker_rise",phase_1:["build_arm_a_l_01","build_arm_a_l_02","build_arm_a_l_03"],phase_2:["build_arm_a_r_01","build_arm_a_r_02","build_arm_a_r_03"],phase_3:["build_arm_b_l_01","build_arm_b_l_02","build_arm_b_l_03"],phase_4:["build_arm_b_r_01","build_arm_b_r_02","build_arm_b_r_03"],phase_5:["build_arm_c_l_01","build_arm_c_l_02","build_arm_c_l_03"],phase_6:["build_arm_c_r_01","build_arm_c_r_02","build_arm_c_r_03"],phase_7:["build_arm_d_l_01","build_arm_d_l_02","build_arm_d_l_03"],phase_8:["build_arm_d_r_01","build_arm_d_r_02","build_arm_d_r_03"],phase_9:["build_arms_close_01","build_arms_close_02","build_arms_close_03"],phase_10:["build_arms_unfold_01","build_arms_unfold_02","build_arms_unfold_03"],phase_11:["build_sink_boxes_01","build_sink_boxes_02","build_sink_boxes_03"]}},vS={phases:{placement:"build_placement",delivery:["build_air_drop_01","build_air_drop_02"],parallel:"build_bunker_rise",phase_1:["build_arm_a_l_01","build_arm_a_l_02"],phase_2:["build_arm_a_r_01","build_arm_a_r_02"],phase_3:["build_arm_b_l_01","build_arm_b_l_02"],phase_4:["build_arm_b_r_01","build_arm_b_r_02"],phase_5:["build_arm_c_l_01","build_arm_c_l_02"],phase_6:["build_arm_c_r_01","build_arm_c_r_02"],phase_7:["build_arm_d_l_01","build_arm_d_l_02"],phase_8:["build_arm_d_r_01","build_arm_d_r_02"],phase_9:["build_arms_close_01","build_arms_close_02"],phase_10:["build_arms_unfold_01","build_arms_unfold_02"],phase_11:["build_sink_boxes_01","build_sink_boxes_02"]}},bS={phases:{placement:"build_placement",delivery:["build_air_drop_01","build_air_drop_02"],parallel:"build_bunker_rise",phase_1:["build_arm_a_l_01","build_arm_a_l_02"],phase_2:["build_arm_a_r_01","build_arm_a_r_02"],phase_3:["build_arm_b_l_01","build_arm_b_l_02"],phase_4:["build_arm_b_r_01","build_arm_b_r_02"],phase_5:["build_arm_c_l_01","build_arm_c_l_02"],phase_6:["build_arm_c_r_01","build_arm_c_r_02"],phase_7:["build_arm_d_l_01","build_arm_d_l_02"],phase_8:["build_arm_d_r_01","build_arm_d_r_02"],phase_9:["build_arms_close_01","build_arms_close_02"],phase_10:["build_arms_unfold_01","build_arms_unfold_02"],phase_11:["build_sink_boxes_01","build_sink_boxes_02"]}},xS={phases:{placement:"build_placement",delivery:["build_air_drop_01","build_air_drop_02","build_air_drop_03"],parallel:"build_bunker_rise",phase_1:["build_arm_a_l_01","build_arm_a_l_02","build_arm_a_l_03"],phase_2:["build_arm_a_r_01","build_arm_a_r_02","build_arm_a_r_03"],phase_3:["build_arm_b_l_01","build_arm_b_l_02","build_arm_b_l_03"],phase_4:["build_arm_b_r_01","build_arm_b_r_02","build_arm_b_r_03"],phase_5:["build_arm_c_l_01","build_arm_c_l_02","build_arm_c_l_03"],phase_6:["build_arm_c_r_01","build_arm_c_r_02","build_arm_c_r_03"],phase_7:["build_arm_d_l_01","build_arm_d_l_02","build_arm_d_l_03"],phase_8:["build_arm_d_r_01","build_arm_d_r_02","build_arm_d_r_03"],phase_9:["build_arms_close_01","build_arms_close_02","build_arms_close_03"],phase_10:["build_arms_unfold_01","build_arms_unfold_02","build_arms_unfold_03"],phase_11:["build_sink_boxes_01","build_sink_boxes_02","build_sink_boxes_03"]},vehicle_production:"research_dropoff"},SS={phases:{placement:"build_placement",delivery:["build_air_drop_01","build_air_drop_02","build_air_drop_03"],parallel:"build_bunker_rise",phase_1:["build_arm_a_l_01","build_arm_a_l_02","build_arm_a_l_03"],phase_2:["build_arm_a_r_01","build_arm_a_r_02","build_arm_a_r_03"],phase_3:["build_arm_b_l_01","build_arm_b_l_02","build_arm_b_l_03"],phase_4:["build_arm_b_r_01","build_arm_b_r_02","build_arm_b_r_03"],phase_5:["build_arm_c_l_01","build_arm_c_l_02","build_arm_c_l_03"],phase_6:["build_arm_c_r_01","build_arm_c_r_02","build_arm_c_r_03"],phase_7:["build_arm_d_l_01","build_arm_d_l_02","build_arm_d_l_03"],phase_8:["build_arm_d_r_01","build_arm_d_r_02","build_arm_d_r_03"],phase_9:["build_arms_close_01","build_arms_close_02","build_arms_close_03"],phase_10:["build_arms_unfold_01","build_arms_unfold_02","build_arms_unfold_03"],phase_11:["build_sink_boxes_01","build_sink_boxes_02","build_sink_boxes_03"]},vehicle_production:"research_dropoff"},ES={phases:{placement:"build_placement",delivery:["build_air_drop_01"],parallel:"build_bunker_rise",phase_1:["build_arm_a_l_01"],phase_2:["build_arm_a_r_01"],phase_3:["build_arm_b_l_01"],phase_4:["build_arm_b_r_01"],phase_5:["build_arm_c_l_01"],phase_6:["build_arm_c_r_01"],phase_7:["build_arm_d_l_01"],phase_8:["build_arm_d_r_01"],phase_9:["build_arms_close_01"],phase_10:["build_arms_unfold_01"],phase_11:["build_sink_boxes_01"]}},MS={phases:{placement:"build_placement",delivery:["build_air_drop_01","build_air_drop_02"],parallel:"build_bunker_rise",phase_1:["build_arm_a_l_01","build_arm_a_l_02"],phase_2:["build_arm_a_r_01","build_arm_a_r_02"],phase_3:["build_arm_b_l_01","build_arm_b_l_02"],phase_4:["build_arm_b_r_01","build_arm_b_r_02"],phase_5:["build_arm_c_l_01","build_arm_c_l_02"],phase_6:["build_arm_c_r_01","build_arm_c_r_02"],phase_7:["build_arm_d_l_01","build_arm_d_l_02"],phase_8:["build_arm_d_r_01","build_arm_d_r_02"],phase_9:["build_arms_close_01","build_arms_close_02"],phase_10:["build_arms_unfold_01","build_arms_unfold_02"],phase_11:["build_sink_boxes_01","build_sink_boxes_02"]}},TS={phases:{placement:"build_placement",delivery:["build_air_drop_01","build_air_drop_02"],parallel:"build_bunker_rise",phase_1:["build_arm_a_l_01","build_arm_a_l_02"],phase_2:["build_arm_a_r_01","build_arm_a_r_02"],phase_3:["build_arm_b_l_01","build_arm_b_l_02"],phase_4:["build_arm_b_r_01","build_arm_b_r_02"],phase_5:["build_arm_c_l_01","build_arm_c_l_02"],phase_6:["build_arm_c_r_01","build_arm_c_r_02"],phase_7:["build_arm_d_l_01","build_arm_d_l_02"],phase_8:["build_arm_d_r_01","build_arm_d_r_02"],phase_9:["build_arms_close_01","build_arms_close_02"],phase_10:["build_arms_unfold_01","build_arms_unfold_02"],phase_11:["build_sink_boxes_01","build_sink_boxes_02"]}},AS={"hq-anim":{phases:{placement:"build_placement",delivery:["build_air_drop_01","build_air_drop_02","build_air_drop_03"],parallel:"build_bunker_rise",phase_1:["build_arm_a_l_01","build_arm_a_l_02","build_arm_a_l_03"],phase_2:["build_arm_a_r_01","build_arm_a_r_02","build_arm_a_r_03"],phase_3:["build_arm_b_l_01","build_arm_b_l_02","build_arm_b_l_03"],phase_4:["build_arm_b_r_01","build_arm_b_r_02","build_arm_b_r_03"],phase_5:["build_arm_c_l_01","build_arm_c_l_02","build_arm_c_l_03"],phase_6:["build_arm_c_r_01","build_arm_c_r_02","build_arm_c_r_03"],phase_7:["build_arm_d_l_01","build_arm_d_l_02","build_arm_d_l_03"],phase_8:["build_arm_d_r_01","build_arm_d_r_02","build_arm_d_r_03"],phase_9:["build_arms_close_01","build_arms_close_02","build_arms_close_03"],phase_10:["build_arms_unfold_01","build_arms_unfold_02","build_arms_unfold_03"],phase_11:["build_sink_boxes_01","build_sink_boxes_02","build_sink_boxes_03"]}},hq:gS,infantry_command:vS,listening_post:bS,mars_pattern:xS,mechanized:SS,plasma_generator:ES,tactica_control:MS,turret_heavy_bolter:TS},yS="idle_1",RS="idle_tracking",wS="move_run_1",CS="melee_attack_1",PS="idle_firing_1",LS="move_firing",IS="move_tracking",DS="die_normal_1",US="die_normal_2",hn={idle:yS,idle_tracking:RS,run:wS,melee:CS,firing:PS,moveFiring:LS,moveTracking:IS,die_normal_1:DS,die_normal_2:US},NS={name:"Tech Priest Enginseer",model:"models/ig/infantry/tech_priest_engineseer.glb",animations:hn,icon:"assets/icons/Imperial Guard/Units/Commanders/guard_squad_enginseer.png",cost:80,time:2},kS={name:"Guardsmen",model:"models/ig/infantry/guardsmen.glb",animations:hn,icon:"assets/icons/Imperial Guard/Units/Basic/guard_squad_guardsmen.png",cost:160,time:20,hp:160,armor:"infantry_med",weapon:"lasgun",size:5,squadSize:9,reinforceCost:20,reinforceTime:7,hiddenNodes:["guard_banner","guard_banner_rod","guardsmen_grenade_launcher","guardsmen_plasma_pistol","guardsmen_flamer","guardsmen_head01","guardsmen_head02","guardsmen_head03","guardsmen_head04"]},FS={name:"sergeant",model:"models/ig/infantry/guardsmen_sergeant.glb",animations:hn,hiddenNodes:["guard_banner","guard_banner_rod"],icon:"assets/icons/Imperial Guard/Units/Basic/guard_sargeant_icon.png",cost:55,time:15,hp:200,armor:"infantry_hmed",weapon:"laspistol",size:1,attackRange:27,damage:12,reinforceCost:55,reinforceTime:15},OS={name:"commissar",model:"models/ig/infantry/commissar.glb",animations:hn,icon:"assets/icons/Imperial Guard/Units/Commanders/guard_squad_commissar.png",cost:150,time:6,hp:250,size:1,attackRange:22,damage:12},zS={name:"psyker",model:"models/ig/infantry/sanctioned_psyker.glb",animations:hn,icon:"assets/icons/Imperial Guard/Units/Basic/guard_squad_psyker.png",cost:140,time:6,hp:180,size:1,attackRange:26,damage:18},BS={name:"priest",model:"models/ig/infantry/priest.glb",animations:hn,icon:"assets/icons/Imperial Guard/Units/Commanders/guard_squad_priest.png",cost:140,time:6,hp:180,size:1,attackRange:12,damage:10},GS={name:"vindicare",model:"models/ig/infantry/vindicare_temple_assassin.glb",animations:hn,icon:"assets/icons/Imperial Guard/Units/Elite/guard_squad_assassin.png",cost:160,time:7,hp:200,size:1,attackRange:34,damage:25},HS={name:"heavy_weapons_team",model:"models/ig/infantry/heavy_weapon_platoon.glb",animations:hn,icon:"assets/icons/Imperial Guard/Units/Basic/guard_heavy_weapons_team.png",cost:150,time:6,hp:130,size:3,attackRange:30,damage:14},VS={name:"kasrkin",model:"models/ig/infantry/kasrkin.glb",animations:hn,hiddenNodes:["guard_banner_rod","guard_banner","kasrkin_grenade_launcher","karskin_flamer","karskin_plasmagun"],icon:"assets/icons/Imperial Guard/Units/Elite/guard_squad_kasrkin.png",cost:200,time:35,hp:385,armor:"infantry_hmed",weapon:"hellgun",size:5,attackRange:24,damage:13,reinforceCost:50,reinforceTime:10},WS={name:"ogryn",model:"models/ig/infantry/ogryn.glb",animations:hn,hiddenNodes:["guard_banner_rod","guard_banner"],icon:"assets/icons/Imperial Guard/Units/Elite/guard_squad_ogryns.png",cost:160,time:7,hp:240,size:4,attackRange:14,damage:20},XS={name:"command_squad",model:"models/ig/infantry/imperial_captain.glb",animations:hn,icon:"assets/icons/Imperial Guard/Units/Basic/guard_squad_command_squad.png",cost:200,time:8,hp:170,size:5,attackRange:22,damage:12},nn=AS,rn=["scaffolding","crate_","turbine","mrk_turbine","mech_arm","railing","fuel_tank","attachment"],$S={name:"Imperial Guard",teamcolours:{cadian8:"models/ig/color/cadian8.teamcolour",cadian31:"models/ig/color/cadian31.teamcolour",cadian51:"models/ig/color/cadian51.teamcolour",cadian101:"models/ig/color/cadian101.teamcolour",cadian110:"models/ig/color/cadian110.teamcolour",cadian180:"models/ig/color/cadian180.teamcolour",cadian412:"models/ig/color/cadian412.teamcolour",kauravaconservator252:"models/ig/color/kauravaconservator252.teamcolour"},hq:"models/ig/structures/hq.glb",infantry:[NS,kS],units:[FS,OS,zS,BS,GS,HS,VS,WS,XS],structures:[{name:"HQ (Animated)",model:"models/ig/structures/hq-anim.glb",type:"hq-anim",animations:nn["hq-anim"],hiddenNodes:[...rn,"hq_shadow"],cost:300,time:15,production:[]},{name:"HQ",model:"models/ig/structures/hq.glb",type:"hq",animations:nn.hq,hiddenNodes:[...rn,"hq_shadow"],cost:300,time:15,production:[{name:"guardsmen",icon:"assets/icons/Imperial Guard/Units/Basic/guard_squad_guardsmen.png",model:"models/ig/infantry/guardsmen.glb",cost:160,time:20},{name:"builder",icon:"assets/icons/Imperial Guard/Units/Commanders/guard_squad_enginseer.png",model:"models/ig/infantry/tech_priest_engineseer.glb",cost:80,time:2},{name:"commissar",icon:"assets/icons/Imperial Guard/Units/Commanders/guard_squad_commissar.png",model:"models/ig/infantry/commissar.glb",cost:150,time:6},{name:"psyker",icon:"assets/icons/Imperial Guard/Units/Basic/guard_squad_psyker.png",model:"models/ig/infantry/sanctioned_psyker.glb",cost:140,time:6},{name:"priest",icon:"assets/icons/Imperial Guard/Units/Commanders/guard_squad_priest.png",model:"models/ig/infantry/priest.glb",cost:140,time:6},{name:"vindicare",icon:"assets/icons/Imperial Guard/Units/Elite/guard_squad_assassin.png",model:"models/ig/infantry/vindicare_temple_assassin.glb",cost:160,time:7}],addons:[{name:"telepathica_temple",icon:"assets/icons/Imperial Guard/Buildings/Production/addon_guard_telepathica_temple.png",cost:100,unlocks:"psyker"},{name:"ministorum_temple",icon:"assets/icons/Imperial Guard/Buildings/Production/addon_guard_ministorum_temple.png",cost:100,unlocks:"priest"},{name:"vindicare_temple",icon:"assets/icons/Imperial Guard/Buildings/Production/addon_guard_vindicare_temple.png",cost:100,unlocks:"vindicare"},{name:"battle_command",icon:"assets/icons/Imperial Guard/Buildings/Command/addon_guard_hq_1.png",cost:200,tier:2},{name:"long_range_scanner",icon:"assets/icons/Imperial Guard/Buildings/Command/addon_guard_hq_2.png",cost:150,requiresTier:2,scanner:!0}]},{name:"Infantry Command",model:"models/ig/structures/infantry_command.glb",type:"infantry_command",animations:nn.infantry_command,hiddenNodes:rn,cost:150,time:36,production:[{name:"guardsmen",icon:"assets/icons/Imperial Guard/Units/Basic/guard_squad_guardsmen.png",model:"models/ig/infantry/guardsmen.glb",cost:160,time:20},{name:"heavy_weapons_team",icon:"assets/icons/Imperial Guard/Units/Basic/guard_heavy_weapons_team.png",model:"models/ig/infantry/heavy_weapon_platoon.glb",cost:150,time:6},{name:"kasrkin",icon:"assets/icons/Imperial Guard/Units/Elite/guard_squad_kasrkin.png",model:"models/ig/infantry/kasrkin.glb",cost:180,time:7},{name:"ogryn",icon:"assets/icons/Imperial Guard/Units/Elite/guard_squad_ogryns.png",model:"models/ig/infantry/ogryn.glb",cost:160,time:7},{name:"command_squad",icon:"assets/icons/Imperial Guard/Units/Basic/guard_squad_command_squad.png",model:"models/ig/infantry/imperial_captain.glb",cost:200,time:8}]},{name:"Listening Post",model:"models/ig/structures/listening_post.glb",type:"listening_post",animations:nn.listening_post,hiddenNodes:rn,cost:60,time:30,production:[],addons:[{name:"fortified_position",icon:"assets/icons/Imperial Guard/Units/Basic/addon_guard_list_post_1.png",cost:100,power:60,time:35,tier:2,requiresTier:1},{name:"heavily_fortified_position",icon:"assets/icons/Imperial Guard/Units/Basic/addon_guard_list_post_2.png",cost:250,power:100,time:45,tier:3,requiresTier:2}]},{name:"Mars Pattern Command",model:"models/ig/structures/mars_pattern_command.glb",type:"mars_pattern",animations:nn.mars_pattern,hiddenNodes:rn,cost:150,time:45,production:[{name:"baneblade",icon:"assets/icons/Imperial Guard/Units/Vehicles/guard_squad_baneblade.png",model:"models/ig/vehicles/baneblade.glb",cost:400,time:20,requires:["full_scale_war"]}]},{name:"Mechanized Command",model:"models/ig/structures/mechanized_command.glb",type:"mechanized",animations:nn.mechanized,hiddenNodes:rn,cost:180,time:45,production:[{name:"chimera",icon:"assets/icons/Imperial Guard/Units/Vehicles/guard_squad_chimera.png",model:"models/ig/vehicles/chimera.glb",cost:180,time:7,projectileType:"beam"},{name:"sentinel",icon:"assets/icons/Imperial Guard/Units/Vehicles/guard_squad_sentinel.png",model:"models/ig/vehicles/sentinel.glb",cost:140,time:5},{name:"hellhound",icon:"assets/icons/Imperial Guard/Units/Vehicles/guard_squad_hellhound.png",model:"models/ig/vehicles/hellhound.glb",cost:220,time:8},{name:"basilisk",icon:"assets/icons/Imperial Guard/Units/Vehicles/guard_squad_basilisk.png",model:"models/ig/vehicles/basilisk.glb",cost:260,time:10},{name:"marauder_bomber",icon:"assets/icons/Imperial Guard/Units/Vehicles/marauder_icon.png",model:"models/ig/vehicles/marauder_bomber.glb",cost:320,time:12},{name:"leman_russ_battle_tank",icon:"assets/icons/Imperial Guard/Units/Vehicles/guard_squad_lemanruss.png",model:"models/ig/vehicles/leman_russ_battle_tank.glb",cost:300,time:11,requires:["full_scale_war"]}],research:[{key:"full_scale_war",name:"Full Scale War",icon:"assets/icons/Imperial Guard/Units/Basic/guard_fullscalewar.png",cost:200,power:100,time:60,requires:[],desc:"Enables Leman Russ and Baneblade"}]},{name:"Plasma Generator",model:"models/ig/structures/plasma_generator.glb",type:"plasma_generator",animations:nn.plasma_generator,hiddenNodes:rn,cost:80,time:30,production:[]},{name:"Tactica Control",model:"models/ig/structures/tactica_control.glb",type:"tactica_control",animations:nn.tactica_control,hiddenNodes:rn,cost:120,time:45,production:[],research:[{key:"death_before_dishonor",name:"Death before Dishonor",icon:"assets/icons/Imperial Guard/Units/Abilities/guard_research_morale.png",cost:75,power:15,time:20,requires:[],desc:"Guardsmen +15 HP"},{key:"battle_armor",name:"Battle Armor",icon:"assets/icons/Imperial Guard/Units/Abilities/guard_research_guardsmen_health.png",cost:100,power:50,time:45,requires:[],desc:"Guardsmen HP +25%"},{key:"uncommon_valor",name:"Uncommon Valor",icon:"assets/icons/Imperial Guard/Units/Basic/guard_uncommon_valor.png",cost:100,power:100,time:60,requires:["battle_command"],desc:"Command squad +100 HP"},{key:"satellite_targeting",name:"Satellite Targeting",icon:"assets/icons/Imperial Guard/Units/Abilities/guard_research_guardsmen_range.png",cost:100,power:25,time:30,requires:["battle_command"],desc:"Guardsmen range +20%"},{key:"will_of_the_emperor",name:"Will of the Emperor",icon:"assets/icons/Imperial Guard/Units/Abilities/guard_research_morale_2.png",cost:75,power:15,time:20,requires:["battle_command"],desc:"Guardsmen +25 HP"},{key:"weapon_specialization",name:"Weapon Specialization",icon:"assets/icons/Imperial Guard/Units/Abilities/guard_research_weapon_specialization.png",cost:100,power:100,time:30,requires:["satellite_targeting"],desc:"Guardsmen damage +50%"},{key:"genetic_enhancement",name:"Genetic Enhancement",icon:"assets/icons/Imperial Guard/Units/Abilities/guard_research_kasrkin_speed.png",cost:100,power:50,time:60,requires:["battle_command"],desc:"Kasrkin speed +33%"},{key:"kasrkin_armor",name:"Kasrkin Armor",icon:"assets/icons/Imperial Guard/Units/Abilities/guard_research_kasrkin_armor.png",cost:100,power:50,time:60,requires:["battle_command"],desc:"Kasrkin HP +25%"},{key:"powered_bayonets",name:"Powered Bayonets",icon:"assets/icons/Imperial Guard/Units/Abilities/guard_research_ogryn_melee.png",cost:100,power:75,time:60,requires:["battle_command"],desc:"Ogryn melee damage +25%"},{key:"infiltration_research",name:"Infiltration Research",icon:"assets/icons/Imperial Guard/Units/Abilities/guard_research_assassin_infiltrate.png",cost:150,power:100,time:40,requires:["battle_command"],desc:"Vindicare infiltration (cloaked)"}]},{name:"Turret",model:"models/ig/structures/turret_heavy_bolter.glb",type:"turret",animations:nn.turret_heavy_bolter,hiddenNodes:rn,cost:100,time:48,production:[]},{name:"Thermo Generator",model:"models/ig/structures/thermo_generator.glb",type:"thermo_generator",animations:nn.thermo_generator,hiddenNodes:rn,cost:80,time:6,production:[]},{name:"Mines",model:"models/ig/structures/land_mine.glb",type:"mines",animations:nn.land_mine,hiddenNodes:rn,cost:50,time:20,production:[]}],icons:{hq:"assets/icons/Imperial Guard/Buildings/Command/guard_hq.png",infantry_command:"assets/icons/Imperial Guard/Units/Basic/guard_infantry.png",squad:"assets/icons/Imperial Guard/Units/Basic/guard_squad_guardsmen.png",worker:"assets/icons/Imperial Guard/Units/Commanders/guard_squad_enginseer.png",listening_post:"assets/icons/Imperial Guard/Buildings/Economy/guard_listening_post.png",plasma_generator:"assets/icons/Imperial Guard/Buildings/Economy/guard_plasma_generator.png",mechanized:"assets/icons/Imperial Guard/Units/Basic/guard_mechanized.png",turret:"assets/icons/Imperial Guard/Buildings/Defense/guard_turret_heavy_bolter.png",airfield:"assets/icons/Imperial Guard/Units/Vehicles/marauder_icon.png",gun_turret:"assets/icons/Imperial Guard/Buildings/Defense/guard_missile_turret.png",tower_base:"assets/icons/Imperial Guard/Buildings/Economy/guard_listening_post.png",thermo_generator:"assets/icons/Imperial Guard/Buildings/Economy/guard_thermo_plasma.png",tactica_control:"assets/icons/Imperial Guard/Units/Basic/guard_tactica.png",mars_pattern:"assets/icons/Imperial Guard/Units/Basic/guard_mars_pattern.png",mines:"assets/icons/Imperial Guard/Units/Basic/guard_mines.png",turret_heavy_bolter:"assets/icons/Imperial Guard/Buildings/Defense/guard_turret_heavy_bolter.png",infantries:{},vehicles:{},structures:{}}},qS={phases:{placement:"build_placement",phase_1:"build_1",phase_2:"build_2",phase_3:"build_3"}},KS={phases:{phase_1:"build_1",phase_2:"build_2"}},YS={phases:{placement:"build_placement",phase_1:"build_1",phase_2:"build_2",phase_3:"build_3"}},jS={phases:{placement:"build_placement",phase_1:"build_phasing"}},ZS={phases:{phase_1:"build_stage_1",phase_2:"build_stage_2"}},QS={phases:{placement:"build_placement",phase_1:"build_phasing"}},JS={phases:{placement:"build_placement",phase_1:"build_1",phase_2:"build_2",phase_3:"build_4"}},eE={phases:{placement:"build_placement",phase_1:"build_start",phase_2:"build_1",phase_3:"build_2"}},tE={phases:{placement:"build_placement",phase_1:"build_start",phase_2:"build_1",phase_3:"build_2"}},nE={phases:{phase_1:"build_1",phase_2:"build_2",phase_3:"build_3"}},iE={phases:{placement:"build_placement",phase_1:"build_1",phase_2:"build_2",phase_3:"build_3"}},rE={energy_core:qS,forbidden_archive:KS,greater_summoning_core:YS,listening_post:jS,monolith:ZS,obelisk:QS,plasma_generator:JS,summoning_core:eE,summoning_core_big:tE,thermoplasma_generator:nE,turret:iE},aE="idle_1",oE="run_1",sE="melee_idle_1",lE="",cE="",dE={idle:aE,run:oE,melee:sE,firing:lE,moveFiring:cE},uE={name:"Builder Scarab",model:"models/necrons/infantry/builder_scarab.glb",animations:dE,cost:80,time:2},fE="idle_1",pE="move",_E="melee_attack_1",mE="idle_firing",hE="move_firing",gE={idle:fE,run:pE,melee:_E,firing:mE,moveFiring:hE},vE={name:"Necron Warrior",model:"models/necrons/infantry/necron_basic_warrior.glb",animations:gE,cost:100,time:3,armor:"infantry_hmed",weapon:"gauss_flayer",movementSpeedMultiplier:.5},bE={"monolith.glb":["builder_scarab.glb","necron_basic_warrior.glb","wraith.glb","flayed_one.glb","necron_immortal.glb","necron_pariah.glb","necron_lord.glb"]},xE={"monolith.glb":["tomb_spider.glb","necron_destroyer.glb","necron_heavy_destroyer.glb","necron_lord_destroyer.glb"]},an=rE,on={...bE,...xE},SE={name:"Necrons",hq:"models/necrons/structures/monolith.glb",infantry:[uE,vE],structures:[{name:"Energy Core",model:"models/necrons/structures/energy_core.glb",type:"energy_core",animations:an.energy_core,cost:80,time:50,production:on["energy_core.glb"]||[]},{name:"Forbidden Archive",model:"models/necrons/structures/forbidden_archive.glb",type:"forbidden_archive",animations:an.forbidden_archive,cost:150,time:45,production:on["forbidden_archive.glb"]||[]},{name:"Greater Summoning Core",model:"models/necrons/structures/greater_summoning_core.glb",type:"greater_summoning_core",animations:an.greater_summoning_core,cost:300,time:90,production:on["greater_summoning_core.glb"]||[]},{name:"Listening Post",model:"models/necrons/structures/listening_post.glb",type:"listening_post",animations:an.listening_post,cost:60,time:5,production:on["listening_post.glb"]||[]},{name:"Dormant Monolith",model:"models/necrons/structures/monolith.glb",type:"monolith",animations:an.monolith,cost:300,time:100,production:on["monolith.glb"]||[]},{name:"Obelisk",model:"models/necrons/structures/obelisk.glb",type:"obelisk",animations:an.obelisk,cost:100,time:25,production:on["obelisk.glb"]||[]},{name:"Plasma Generator",model:"models/necrons/structures/plasma_generator.glb",type:"plasma_generator",animations:an.plasma_generator,cost:80,time:45,production:on["plasma_generator.glb"]||[]},{name:"Summoning Core",model:"models/necrons/structures/summoning_core.glb",type:"summoning_core",animations:an.summoning_core,cost:150,time:70,production:on["summoning_core.glb"]||[]},{name:"Summoning Core Big",model:"models/necrons/structures/summoning_core_big.glb",type:"summoning_core_big",animations:an.summoning_core_big,cost:200,time:90,production:on["summoning_core_big.glb"]||[]},{name:"Thermo Plasma Generator",model:"models/necrons/structures/thermoplasma_generator.glb",type:"thermoplasma_generator",animations:an.thermoplasma_generator,cost:120,time:120,production:on["thermoplasma_generator.glb"]||[]},{name:"Gauss Turret",model:"models/necrons/structures/turret.glb",type:"turret",animations:an.turret,cost:100,time:45,production:on["turret.glb"]||[]}],buildOrder:["monolith","obelisk","plasma_generator","thermoplasma_generator","summoning_core","forbidden_archive","greater_summoning_core","energy_core","turret"],icons:{hq:"assets/icons/Necrons/Buildings/Command/necron_hq_1_icon.png",barracks:"assets/icons/Necrons/Units/Vehicles/necron_monolith_icon.png",squad:"assets/icons/Necrons/Units/Basic/necron_warrior_icon.png",worker:"assets/icons/Necrons/Units/Support/necron_builder_scarab_icon.png",listening_post:"assets/icons/Necrons/Buildings/Economy/necron_listening_post_icon.png",plasma_generator:"assets/icons/Necrons/Buildings/Economy/necron_plasma_generator_icon.png",mechanized:"assets/icons/Necrons/Units/Basic/necron_summoning_core_icon.png",turret:"assets/icons/Necrons/Buildings/Defense/necron_turret.png",airfield:"assets/icons/Necrons/Units/Basic/necron_greater_summoning_core_icon.png",gun_turret:"assets/icons/Necrons/Buildings/Defense/necron_turret_upgrade.png",tower_base:"assets/icons/Necrons/Buildings/Economy/necron_listening_post_icon.png",thermo_generator:"assets/icons/Necrons/Buildings/Economy/necron_thermoplasma_generator_icon.png",monolith:"assets/icons/Necrons/Units/Vehicles/necron_monolith_icon.png",obelisk:"assets/icons/Necrons/Buildings/Economy/necron_listening_post_icon.png",thermoplasma_generator:"assets/icons/Necrons/Buildings/Economy/necron_thermoplasma_generator_icon.png",summoning_core:"assets/icons/Necrons/Units/Basic/necron_summoning_core_icon.png",forbidden_archive:"assets/icons/Necrons/Units/Basic/necron_forbidden_archive_icon.png",greater_summoning_core:"assets/icons/Necrons/Units/Basic/necron_greater_summoning_core_icon.png",energy_core:"assets/icons/Necrons/Units/Basic/necron_energy_core_icon.png",infantries:{},vehicles:{},structures:{}}},EE={phases:{placement:"build_placement",phase_1:"build_1",phase_2:"build_1_idle",phase_3:"build_2"}},ME={phases:{placement:"build_placement",phase_1:"build_1",phase_2:"build_1_idle",phase_3:"build_2"}},TE={phases:{placement:"build_placement",phase_1:"build_1",phase_2:"build_2"}},AE={phases:{}},yE={phases:{placement:"build_placement"}},RE={phases:{placement:"build_placement",phase_1:"build_1",phase_2:"build_1_idle",phase_3:"build_2"}},wE={phases:{placement:"build_placement",phase_1:"build_1",phase_2:"build_2"}},CE={phases:{placement:"build_placement",phase_1:"build_1",phase_2:"build_2"}},PE={phases:{placement:"build_placement",phase_1:"build_1",phase_2:"build_1_idle",phase_3:"build_2"}},LE={bigger_generator:EE,da_boyz_hut:ME,generator:TE,land_mine:AE,listening_post:yE,mek_shop:RE,pile_o_guns:wE,settlement:CE,waagh_banner:PE},IE="IDLE_1",DE="RUN_1",UE="MELEE_1",NE="FIRE",kE="RUN_FIRE",FE={idle:IE,run:DE,melee:UE,firing:NE,moveFiring:kE},OE={name:"Grots",model:"models/orks/infantry/grots.glb",animations:FE,cost:80,time:2},zE="idle_1",BE="run_1",GE="melee_1",HE="fire",VE="fire_run_1",ed={idle:zE,run:BE,melee:GE,firing:HE,moveFiring:VE},WE={name:"Boyz",model:"models/orks/infantry/boyz.glb",animations:ed,cost:100,time:3,armor:"infantry_high",weapon:"slugga",hiddenNodes:["ork_flag","ork_flag_pole","boyz_helmet","boyz_rokkit_launcha","boyz_rokkit","boyz_legs_burna","boyz_helmet_spiked","boyz_helmet_cage","boyz_big_shoota","boyz_big_shoota_ammo","boyz_burna","boyz_burna_goggles","boyz_burna_bakpak"]},XE={name:"boyz_shoota",model:"models/orks/infantry/boyz_shoota.glb",animations:ed,hiddenNodes:["ork_flag","ork_flag_pole"],icon:"assets/icons/Orks/Units/Basic/shoota_boyz_icon.png",cost:100,time:3,size:5,attackRange:22,damage:12,armor:"infantry_high",weapon:"shoota"},$E={"settlement.glb":["grots.glb","boyz.glb","bad_dok.glb","warboss.glb"],"da_boyz_hut.glb":["boyz.glb","boyz_shoota.glb","stormboyz.glb","tankbustas.glb","nobz.glb","flash_gitz.glb","big_mek.glb"]},qE={"mek_shop.glb":["trukk.glb","wartrak.glb","killa_kan.glb","leman_russ.glb","fighta_bomma.glb","squiggoth.glb"]},In=LE,Dn={...$E,...qE},KE=["bomba","ork_drop","ork_pile_o_junk","ork_structure_skeleton"],YE=e=>e.map(t=>({...t,hiddenNodes:KE})),jE={name:"Orks",hq:"models/orks/structures/settlement.glb",infantry:[OE,WE],units:[XE],structures:YE([{name:"Bigga Generator",model:"models/orks/structures/bigger_generator.glb",type:"bigger_generator",animations:In.bigger_generator,cost:120,time:60,production:Dn["bigger_generator.glb"]||[]},{name:"Da Boyz Hut",model:"models/orks/structures/da_boyz_hut.glb",type:"da_boyz_hut",animations:In.da_boyz_hut,cost:150,time:40,production:Dn["da_boyz_hut.glb"]||[]},{name:"Generator",model:"models/orks/structures/generator.glb",type:"generator",animations:In.generator,cost:80,time:35,production:Dn["generator.glb"]||[]},{name:"Mine Field",model:"models/orks/structures/land_mine.glb",type:"land_mine",animations:In.land_mine,cost:40,time:20,production:Dn["land_mine.glb"]||[]},{name:"Da Listenin' Post",model:"models/orks/structures/listening_post.glb",type:"listening_post",animations:In.listening_post,cost:60,time:35,production:Dn["listening_post.glb"]||[]},{name:"Da Mek Shop",model:"models/orks/structures/mek_shop.glb",type:"mek_shop",animations:In.mek_shop,cost:180,time:12,production:Dn["mek_shop.glb"]||[]},{name:"Pile O Gunz!",model:"models/orks/structures/pile_o_guns.glb",type:"pile_o_guns",animations:In.pile_o_guns,cost:120,time:60,production:Dn["pile_o_guns.glb"]||[]},{name:"Settlement",model:"models/orks/structures/settlement.glb",type:"settlement",animations:In.settlement,cost:300,time:169,production:Dn["settlement.glb"]||[]},{name:"Waaagh! Banner",model:"models/orks/structures/waagh_banner.glb",type:"waagh_banner",animations:In.waagh_banner,cost:100,time:40,production:Dn["waagh_banner.glb"]||[]}]),buildOrder:["settlement","da_boyz_hut","listening_post","generator","waagh_banner","pile_o_guns","mek_shop","bigger_generator","land_mine"],icons:{hq:"assets/icons/Orks/Buildings/Command/hq_icon.png",barracks:"assets/icons/Orks/Buildings/Production/da_boyz_hut_icon.png",squad:"assets/icons/Orks/Units/Basic/slugga_boyz_icon.png",worker:"assets/icons/Orks/Units/Support/grot_icon.png",listening_post:"assets/icons/Orks/Buildings/Economy/listening_post_icon.png",plasma_generator:"assets/icons/Orks/Buildings/Economy/generator_icon.png",mechanized:"assets/icons/Orks/Units/Basic/mek_shop_icon.png",turret:"assets/icons/Orks/Buildings/Other/waaagh_banner_icon.png",airfield:"assets/icons/Orks/Units/Vehicles/fighta_bomma_icon.png",gun_turret:"assets/icons/Orks/Buildings/Other/waaagh_banner_addon_1_icon.png",tower_base:"assets/icons/Orks/Buildings/Economy/listening_post_icon.png",thermo_generator:"assets/icons/Orks/Units/Basic/big_gen_icon.png",settlement:"assets/icons/Orks/Buildings/Command/hq_icon.png",da_boyz_hut:"assets/icons/Orks/Buildings/Production/da_boyz_hut_icon.png",generator:"assets/icons/Orks/Buildings/Economy/generator_icon.png",waagh_banner:"assets/icons/Orks/Buildings/Other/waaagh_banner_icon.png",pile_o_guns:"assets/icons/Orks/Units/Basic/pile_o_gunz_icon.png",mek_shop:"assets/icons/Orks/Units/Basic/mek_shop_icon.png",bigger_generator:"assets/icons/Orks/Units/Basic/big_gen_icon.png",land_mine:"assets/icons/Orks/Units/Basic/mine_field_icon.png",infantries:{},vehicles:{},structures:{}}},ZE={phases:{placement:"build_placement",delivery:["build_air_drop_01","build_air_drop_02"],parallel:"build_bunker_rise",phase_1:["build_arm_a_l_01","build_arm_a_l_02"],phase_2:["build_arm_a_r_01","build_arm_a_r_02"],phase_3:["build_arm_b_l_01","build_arm_b_l_02"],phase_4:["build_arm_b_r_01","build_arm_b_r_02"],phase_5:["build_arm_c_l_01","build_arm_c_l_02"],phase_6:["build_arm_c_r_01","build_arm_c_r_02"],phase_7:["build_arm_d_l_01","build_arm_d_l_02"],phase_8:["build_arm_d_r_01","build_arm_d_r_02"],phase_9:["build_arms_close_01","build_arms_close_02"],phase_10:["build_arms_unfold_01","build_arms_unfold_02"],phase_11:["build_sink_boxes_01","build_sink_boxes_02"]}},QE={phases:{placement:"build_placement",delivery:["build_air_drop_01","build_air_drop_02","build_air_drop_03"],parallel:"build_bunker_rise",phase_1:["build_arm_a_l_01","build_arm_a_l_02","build_arm_a_l_03"],phase_2:["build_arm_a_r_01","build_arm_a_r_02","build_arm_a_r_03"],phase_3:["build_arm_b_l_01","build_arm_b_l_02","build_arm_b_l_03"],phase_4:["build_arm_b_r_01","build_arm_b_r_02","build_arm_b_r_03"],phase_5:["build_arm_c_l_01","build_arm_c_l_02","build_arm_c_l_03"],phase_6:["build_arm_c_r_01","build_arm_c_r_02","build_arm_c_r_03"],phase_7:["build_arm_d_l_01","build_arm_d_l_02","build_arm_d_l_03"],phase_8:["build_arm_d_r_01","build_arm_d_r_02","build_arm_d_r_03"],phase_9:["build_arms_close_01","build_arms_close_02","build_arms_close_03"],phase_10:["build_arms_unfold_01","build_arms_unfold_02","build_arms_unfold_03"],phase_11:["build_sink_boxes_01","build_sink_boxes_02","build_sink_boxes_03"]},vehicle_production:"research_dropoff"},JE={phases:{placement:"build_placement",delivery:["build_air_drop_02","build_air_drop_03"],parallel:"build_bunker_rise",phase_1:["build_arm_a_l_02","build_arm_a_l_03"],phase_2:["build_arm_a_r_02","build_arm_a_r_03"],phase_3:["build_arm_b_l_02","build_arm_b_l_03"],phase_4:["build_arm_b_r_02","build_arm_b_r_03"],phase_5:["build_arm_c_l_02","build_arm_c_l_03"],phase_6:["build_arm_c_r_02","build_arm_c_r_03"],phase_7:["build_arm_d_l_02","build_arm_d_l_03"],phase_8:["build_arm_d_r_02","build_arm_d_r_03"],phase_9:["build_arms_close_02","build_arms_close_03"],phase_10:["build_arms_unfold_02","build_arms_unfold_03"],phase_11:["build_sink_boxes_02","build_sink_boxes_03"]}},eM={phases:{placement:"build_placement",delivery:["build_air_drop_02","build_air_drop_03"],parallel:"build_bunker_rise",phase_1:["build_arm_a_l_02","build_arm_a_l_03"],phase_2:["build_arm_a_r_02","build_arm_a_r_03"],phase_3:["build_arm_b_l_02","build_arm_b_l_03"],phase_4:["build_arm_b_r_02","build_arm_b_r_03"],phase_5:["build_arm_c_l_02","build_arm_c_l_03"],phase_6:["build_arm_c_r_02","build_arm_c_r_03"],phase_7:["build_arm_d_l_02","build_arm_d_l_03"],phase_8:["build_arm_d_r_02","build_arm_d_r_03"],phase_9:["build_arms_close_02","build_arms_close_03"],phase_10:["build_arms_unfold_02","build_arms_unfold_03"],phase_11:["build_sink_boxes_02","build_sink_boxes_03"]}},tM={phases:{placement:"build_placement",delivery:["build_air_drop_01","build_air_drop_02"],parallel:"build_bunker_rise",phase_1:["build_arm_a_l_01","build_arm_a_l_02"],phase_2:["build_arm_a_r_01","build_arm_a_r_02"],phase_3:["build_arm_b_l_01","build_arm_b_l_02"],phase_4:["build_arm_b_r_01","build_arm_b_r_02"],phase_5:["build_arm_c_l_01","build_arm_c_l_02"],phase_6:["build_arm_c_r_01","build_arm_c_r_02"],phase_7:["build_arm_d_l_01","build_arm_d_l_02"],phase_8:["build_arm_d_r_01","build_arm_d_r_02"],phase_9:["build_arms_close_01","build_arms_close_02"],phase_10:["build_arms_unfold_01","build_arms_unfold_02"],phase_11:["build_sink_boxes_01","build_sink_boxes_02"]}},nM={phases:{placement:"build_placement",delivery:["build_air_drop_01","build_air_drop_02"],parallel:"build_bunker_rise",phase_1:["build_arm_a_l_01","build_arm_a_l_02"],phase_2:["build_arm_a_r_01","build_arm_a_r_02"],phase_3:["build_arm_b_l_01","build_arm_b_l_02"],phase_4:["build_arm_b_r_01","build_arm_b_r_02"],phase_5:["build_arm_c_l_01","build_arm_c_l_02"],phase_6:["build_arm_c_r_01","build_arm_c_r_02"],phase_7:["build_arm_d_l_01","build_arm_d_l_02"],phase_8:["build_arm_d_r_01","build_arm_d_r_02"],phase_9:["build_arms_close_01","build_arms_close_02"],phase_10:["build_arms_unfold_01","build_arms_unfold_02"],phase_11:["build_sink_boxes_01","build_sink_boxes_02"]}},iM={phases:{placement:"build_placement",delivery:["build_air_drop_01","build_air_drop_02"],parallel:"build_bunker_rise",phase_1:["build_arm_a_l_01","build_arm_a_l_02"],phase_2:["build_arm_a_r_01","build_arm_a_r_02"],phase_3:["build_arm_b_l_01","build_arm_b_l_02"],phase_4:["build_arm_b_r_01","build_arm_b_r_02"],phase_5:["build_arm_c_l_01","build_arm_c_l_02"],phase_6:["build_arm_c_r_01","build_arm_c_r_02"],phase_7:["build_arm_d_l_01","build_arm_d_l_02"],phase_8:["build_arm_d_r_01","build_arm_d_r_02"],phase_9:["build_arms_close_01","build_arms_close_02"],phase_10:["build_arms_unfold_01","build_arms_unfold_02"],phase_11:["build_sink_boxes_01","build_sink_boxes_02"]}},rM={phases:{placement:"build_placement",delivery:["build_air_drop_02","build_air_drop_03"],parallel:"build_bunker_rise",phase_1:["build_arm_a_l_02","build_arm_a_l_03"],phase_2:["build_arm_a_r_02","build_arm_a_r_03"],phase_3:["build_arm_b_l_02","build_arm_b_l_03"],phase_4:["build_arm_b_r_02","build_arm_b_r_03"],phase_5:["build_arm_c_l_02","build_arm_c_l_03"],phase_6:["build_arm_c_r_02","build_arm_c_r_03"],phase_7:["build_arm_d_l_02","build_arm_d_l_03"],phase_8:["build_arm_d_r_02","build_arm_d_r_03"],phase_9:["build_arms_close_02","build_arms_close_03"],phase_10:["build_arms_unfold_02","build_arms_unfold_03"],phase_11:["build_sink_boxes_02","build_sink_boxes_03"]}},aM={phases:{}},oM={phases:{placement:"build_placement",delivery:["build_air_drop_01","build_air_drop_02"],parallel:"build_bunker_rise",phase_1:["build_arm_a_l_01","build_arm_a_l_02"],phase_2:["build_arm_a_r_01","build_arm_a_r_02"],phase_3:["build_arm_b_l_01","build_arm_b_l_02"],phase_4:["build_arm_b_r_01","build_arm_b_r_02"],phase_5:["build_arm_c_l_01","build_arm_c_l_02"],phase_6:["build_arm_c_r_01","build_arm_c_r_02"],phase_7:["build_arm_d_l_01","build_arm_d_l_02"],phase_8:["build_arm_d_r_01","build_arm_d_r_02"],phase_9:["build_arms_close_01","build_arms_close_02"],phase_10:["build_arms_unfold_01","build_arms_unfold_02"],phase_11:["build_sink_boxes_01","build_sink_boxes_02"]}},sM={phases:{placement:"build_placement",delivery:["build_air_drop_01","build_air_drop_02"],parallel:"build_bunker_rise",phase_1:["build_arm_a_l_01","build_arm_a_l_02"],phase_2:["build_arm_a_r_01","build_arm_a_r_02"],phase_3:["build_arm_b_l_01","build_arm_b_l_02"],phase_4:["build_arm_b_r_01","build_arm_b_r_02"],phase_5:["build_arm_c_l_01","build_arm_c_l_02"],phase_6:["build_arm_c_r_01","build_arm_c_r_02"],phase_7:["build_arm_d_l_01","build_arm_d_l_02"],phase_8:["build_arm_d_r_01","build_arm_d_r_02"],phase_9:["build_arms_close_01","build_arms_close_02"],phase_10:["build_arms_unfold_01","build_arms_unfold_02"],phase_11:["build_sink_boxes_01","build_sink_boxes_02"]}},lM={adepta_sororitas_convent:ZE,adeptus_mechanicus_workshop:QE,ecclesiarchal_chapel:JE,holy_reliquary_v2:eM,inferno_turret:tM,listening_post:nM,plasma_generator:iM,pristine_sanctuary:rM,purgatus_mines:aM,shrine_of_st_celestine:oM,thermo_plasma_generator:sM},cM="idle_1",dM="run_1",uM="",fM="",pM="",_M={idle:cM,run:dM,melee:uM,firing:fM,moveFiring:pM},mM={name:"Servitor",model:"models/sob/infantry/servitor.glb",animations:_M,cost:80,time:2},hM="idle_1",gM="move",vM="melee_1",bM="idle_aim_fire",xM="move_aim_fire",SM={idle:hM,run:gM,melee:vM,firing:bM,moveFiring:xM},EM={name:"Battle Sister",model:"models/sob/infantry/battle_sister.glb",animations:SM,cost:100,time:3,armor:"infantry_hmed",weapon:"sororitas_bolter",hiddenNodes:["sb_obj_banner","sb_obj_flagpole"]},MM={"ecclesiarchal_chapel.glb":["servitor.glb","missionary.glb"],"adepta_sororitas_convent.glb":["battle_sister.glb","canoness.glb"],"holy_reliquary_v2.glb":["celestian.glb","sister_repentia.glb","death_cult_assassin.glb","confessor.glb"]},TM={"adeptus_mechanicus_workshop.glb":["rhino_tank.glb","immolator_tank.glb","exorcist_tank.glb","penitent_engine.glb","lightning_fighter.glb"]},sn=lM,ln={...MM,...TM},AM=["scaffolding","crate_","turbine","mrk_turbine","mech_arm","railing","fuel_tank","attachment"],yM=e=>e.map(t=>({...t,hiddenNodes:AM})),RM={name:"Sisters of Battle",hq:"models/sob/structures/adepta_sororitas_convent.glb",infantry:[mM,EM],structures:yM([{name:"Adepta Sororitas Convent",model:"models/sob/structures/adepta_sororitas_convent.glb",type:"adepta_sororitas_convent",animations:sn.adepta_sororitas_convent,cost:300,time:45,production:ln["adepta_sororitas_convent.glb"]||[]},{name:"Adeptus Mechanicus Workshop",model:"models/sob/structures/adeptus_mechanicus_workshop.glb",type:"adeptus_mechanicus_workshop",animations:sn.adeptus_mechanicus_workshop,cost:180,time:40,production:ln["adeptus_mechanicus_workshop.glb"]||[]},{name:"Ecclesiarchal Chapel",model:"models/sob/structures/ecclesiarchal_chapel.glb",type:"ecclesiarchal_chapel",animations:sn.ecclesiarchal_chapel,cost:150,time:150,production:ln["ecclesiarchal_chapel.glb"]||[]},{name:"Holy Reliquary",model:"models/sob/structures/holy_reliquary_v2.glb",type:"holy_reliquary_v2",animations:sn.holy_reliquary_v2,cost:120,time:30,production:ln["holy_reliquary_v2.glb"]||[]},{name:"Inferno Turret",model:"models/sob/structures/inferno_turret.glb",type:"inferno_turret",animations:sn.inferno_turret,cost:100,time:40,production:ln["inferno_turret.glb"]||[]},{name:"Listening Post",model:"models/sob/structures/listening_post.glb",type:"listening_post",animations:sn.listening_post,cost:60,time:30,production:ln["listening_post.glb"]||[]},{name:"Plasma Generator",model:"models/sob/structures/plasma_generator.glb",type:"plasma_generator",animations:sn.plasma_generator,cost:80,time:30,production:ln["plasma_generator.glb"]||[]},{name:"Pristine Sanctuary",model:"models/sob/structures/pristine_sanctuary.glb",type:"pristine_sanctuary",animations:sn.pristine_sanctuary,cost:120,time:45,production:ln["pristine_sanctuary.glb"]||[]},{name:"Purgatus Mines",model:"models/sob/structures/purgatus_mines.glb",type:"purgatus_mines",animations:sn.purgatus_mines,cost:40,time:20,production:ln["purgatus_mines.glb"]||[]},{name:"Shrine of St Celestine",model:"models/sob/structures/shrine_of_st_celestine.glb",type:"shrine_of_st_celestine",animations:sn.shrine_of_st_celestine,cost:120,time:8,production:ln["shrine_of_st_celestine.glb"]||[]},{name:"Thermo Plasma Generator",model:"models/sob/structures/thermo_plasma_generator.glb",type:"thermo_plasma_generator",animations:sn.thermo_plasma_generator,cost:120,time:60,production:ln["thermo_plasma_generator.glb"]||[]}]),icons:{hq:"assets/icons/Sisters of Battle/Buildings/Command/building_hq.png",barracks:"assets/icons/Sisters of Battle/Buildings/Other/building_infantry.png",squad:"assets/icons/Sisters of Battle/Units/Basic/squad_battle_sister.png",worker:"assets/icons/Sisters of Battle/Units/Support/hg_servitor_icon.png",listening_post:"assets/icons/Sisters of Battle/Buildings/Economy/building_listening_post.png",plasma_generator:"assets/icons/Sisters of Battle/Buildings/Economy/building_plasma_generator.png",mechanized:"assets/icons/Sisters of Battle/Buildings/Other/building_vehicle_building.png",turret:"assets/icons/Sisters of Battle/Buildings/Defense/building_turret_flamer.png",airfield:"assets/icons/Sisters of Battle/Units/Basic/squad_lightning.png",gun_turret:"assets/icons/Sisters of Battle/Buildings/Defense/building_missile_turret.png",tower_base:"assets/icons/Sisters of Battle/Buildings/Economy/building_listening_post.png",thermo_generator:"assets/icons/Sisters of Battle/Buildings/Economy/building_thermo_plasma.png",infantries:{},vehicles:{},structures:{}}},wM={phases:{placement:"build_placement",delivery:["drop_in"],phase_1:"unfold"}},CM={phases:{placement:"build_placement",delivery:["drop_in"],phase_1:"unfold"}},PM={phases:{placement:"build_placement",phase_1:"build_1_plane_drop",phase_2:"build_2_landed",phase_3:"build_3_take_off",phase_4:"build_4_unfold",phase_5:"build_5_unfold_2"},hide_from:{phase_4:["sm_thunderhawk"]}},LM={phases:{}},IM={phases:{placement:"build_placement",phase_1:"build"}},DM={phases:{placement:"build_placement",delivery:["drop_in"],phase_1:"unfold"},vehicle_production:"PRODUCTION_1",hide_from:{delivery:["sm_thunderhawk"]}},UM={phases:{placement:"build_placement",delivery:["drop_in"],phase_1:"unfold"}},NM={phases:{placement:"build_placement",delivery:["drop_in"],phase_1:"unfold"}},kM={phases:{placement:"build_placement",delivery:["drop_in"],phase_1:"unfold"}},FM={phases:{placement:"build_placement",delivery:["drop_in"],phase_1:"unfold"}},OM={armoury:wM,barracks:CM,command_hq:PM,land_mine:LM,listening_post:IM,machine_cult:DM,orbital_relay:UM,plasma_generator:NM,progenitor_temple:kM,thermo_plasma_generator:FM},zM="idle_1",BM="move_run_1",GM="melee_attack_1",HM="idle_firing_1",VM="move_firing_1",WM="build_1",XM="repair_1",$M={idle:zM,run:BM,melee:GM,firing:HM,moveFiring:VM,build:WM,repair:XM},qM={name:"Servitor",model:"models/space marines/troops/servitor.glb",animations:$M,cost:80,time:2},KM="idle_1",YM="run_1",jM="melee_1",ZM="fire",QM="",td={idle:KM,run:YM,melee:jM,firing:ZM,moveFiring:QM},JM={name:"Space Marine",model:"models/space marines/troops/space_marine.glb",animations:td,cost:100,time:26.4,armor:"infantry_hmed",weapon:"space_marine_bolter",hiddenNodes:["marine_missile_launcher","marine_missile","marine_knife","marine_heavy_bolter_wheel","marine_heavy_bolter_belt","marine_heavy_bolter_backpack","marine_heavy_bolter","marine_grenade","marine_flamer","marine_banner_rod","marine_banner","marine_backpack_missiles"]},eT={name:"grey_knight",model:"models/space marines/troops/grey_knight.glb",animations:td,icon:"assets/icons/Space Marines/Units/Elite/space_marine_icon_grey_knights.png",cost:150,time:5,hp:250,armor:"infantry_hmed",weapon:"storm_bolter",size:5,attackRange:20,damage:16},tT={"scout.glb":["aim","aim_idle","scout_bolter_fire_overlay","scout_bolter_vis","scout_flamer_aim_vertical_idle","scout_flamer_fire","scout_flamer_fire_overlay","scout_flamer_vis","scout_knife_attack_charge_overlay","scout_knife_vis","scout_plasma_rifle_fire_overlay","scout_plasma_rifle_vis","scout_sniper_rifle_all_aim_fire","scout_sniper_rifle_fire","scout_sniper_rifle_fire_idle_reload","scout_sniper_rifle_tracking","scout_sniper_rifle_vis","single_player_idle_1","single_player_talk_idle_1","single_player_talk_idle_2","single_player_talk_walk","sync_death_2_overlay","sync_kill_1_ref","vis_flag","vis_flag_placed"]},nT={name:"scout",model:"models/space marines/troops/scout.glb",animations:tT["scout.glb"],icon:"assets/icons/Space Marines/Units/Basic/scoutmarine_icon.png",cost:75,time:12,hp:100,armor:"infantry_med",weapon:"scout_bolter",size:4,reinforceCost:15,reinforceTime:6},iT={"command_hq.glb":["servitor.glb","scout.glb","skull_probe.glb"],"barracks.glb":["space_marine.glb","assault_marine.glb","grey_knight.glb"],"orbital_relay.glb":["terminator.glb","assault_terminator.glb"],"progenitor_temple.glb":["apothecary.glb","librarian.glb","chaplain.glb"]},rT={"machine_cult.glb":["land_speeder.glb","tempest.glb","dreadnought.glb","hellfire_dreadnought.glb","whirlwind.glb","predator.glb","land_raider.glb"]},xn=OM,Sn={...iT,...rT},aT={name:"Space Marines",teamcolours:{bloodravens:"models/space marines/team_colors/bloodravens.teamcolour",bloodangels:"models/space marines/team_colors/bloodangels.teamcolour",darkangels:"models/space marines/team_colors/darkangels.teamcolour",imperialfists:"models/space marines/team_colors/imperialfists.teamcolour",ravenguard:"models/space marines/team_colors/ravenguard.teamcolour",spacewolves:"models/space marines/team_colors/spacewolves.teamcolour",ultramarines:"models/space marines/team_colors/ultramarines.teamcolour",whitescars:"models/space marines/team_colors/whitescars.teamcolour"},hq:"models/space marines/structures/command_hq.glb",infantry:[qM,JM],units:[eT,nT],structures:[{name:"Armoury",model:"models/space marines/structures/armoury.glb",type:"armoury",animations:xn.armoury,cost:150,time:45,production:Sn["armoury.glb"]||[]},{name:"Chapel-Barracks",model:"models/space marines/structures/barracks.glb",type:"barracks",animations:xn.barracks,cost:150,time:45,hiddenNodes:["drop_pod"],production:[...Sn["barracks.glb"]||[],{name:"scout",icon:"assets/icons/Space Marines/Units/Basic/scoutmarine_icon.png",cost:75,time:12}]},{name:"Stronghold",model:"models/space marines/structures/command_hq.glb",type:"command_hq",animations:xn.command_hq,cost:300,time:150,hiddenNodes:["sm_thunderhawk"],production:Sn["command_hq.glb"]||[]},{name:"Mine Field",model:"models/space marines/structures/land_mine.glb",type:"land_mine",animations:xn.land_mine,cost:40,time:20,production:Sn["land_mine.glb"]||[]},{name:"Listening Post",model:"models/space marines/structures/listening_post.glb",type:"listening_post",animations:xn.listening_post,cost:60,time:30,production:Sn["listening_post.glb"]||[]},{name:"Machine Cult",model:"models/space marines/structures/machine_cult.glb",type:"machine_cult",animations:xn.machine_cult,cost:180,time:40,hiddenNodes:["sm_thunderhawk"],production:Sn["machine_cult.glb"]||[]},{name:"Orbital Relay",model:"models/space marines/structures/orbital_relay.glb",type:"orbital_relay",animations:xn.orbital_relay,cost:200,time:30,production:Sn["orbital_relay.glb"]||[]},{name:"Plasma Generator",model:"models/space marines/structures/plasma_generator.glb",type:"plasma_generator",animations:xn.plasma_generator,cost:80,time:30,production:Sn["plasma_generator.glb"]||[]},{name:"Sacred Artifact",model:"models/space marines/structures/progenitor_temple.glb",type:"progenitor_temple",animations:xn.progenitor_temple,cost:120,time:30,production:Sn["progenitor_temple.glb"]||[]},{name:"Thermo Plasma Generator",model:"models/space marines/structures/thermo_plasma_generator.glb",type:"thermo_plasma_generator",animations:xn.thermo_plasma_generator,cost:120,time:60,production:Sn["thermo_plasma_generator.glb"]||[]}],buildOrder:["command_hq","barracks","listening_post","plasma_generator","armoury","machine_cult","progenitor_temple","thermo_plasma_generator",null,"land_mine","orbital_relay"],icons:{hq:"assets/icons/Space Marines/Buildings/Command/hq_icon.png",barracks:"assets/icons/Space Marines/Buildings/Production/barracks_icon.png",squad:"assets/icons/Space Marines/Units/Basic/tacticalmarine_icon.png",worker:"assets/icons/Space Marines/Units/Support/servitor_icon.png",listening_post:"assets/icons/Space Marines/Units/Basic/listeningpost_icon.png",plasma_generator:"assets/icons/Space Marines/Buildings/Economy/generator_icon.png",mechanized:"assets/icons/Space Marines/Units/Basic/machinecult_icon.png",turret:"assets/icons/Space Marines/Buildings/Defense/bolter_turret_icon.png",airfield:"assets/icons/Space Marines/Units/Basic/orbitalrelay_icon.png",gun_turret:"assets/icons/Space Marines/Buildings/Defense/missile_turret_icon.png",tower_base:"assets/icons/Space Marines/Units/Basic/listeningpost_icon.png",thermo_generator:"assets/icons/Space Marines/Buildings/Economy/thermogenerator_icon.png",command_hq:"assets/icons/Space Marines/Units/Basic/stronghold_icon.png",armoury:"assets/icons/Space Marines/Units/Basic/armoury_icon.png",machine_cult:"assets/icons/Space Marines/Units/Basic/machinecult_icon.png",progenitor_temple:"assets/icons/Space Marines/Buildings/Production/progtemple_icon.png",thermo_plasma_generator:"assets/icons/Space Marines/Buildings/Economy/thermogenerator_icon.png",land_mine:"assets/icons/Space Marines/Units/Basic/mine_field_icon.png",orbital_relay:"assets/icons/Space Marines/Units/Basic/orbitalrelay_icon.png",infantries:{},vehicles:{},structures:{}}},oT={phases:{placement:"build_placement",delivery:["build_beam_drop"],phase_1:["build_barracks_lift","build_barracks_lift_b"],phase_2:["build_idle_1","build_idle_1_b"],phase_3:["build_idle_2","build_idle_2_b"],phase_4:["build_idle_3","build_idle_3_b"],phase_5:["build_landing","build_landing_b"],phase_6:["build_liftoff","build_liftoff_b"]}},sT={phases:{}},lT={phases:{placement:"build_placement",delivery:["build_beam_drop_b"],phase_1:"build_idle_1a_b",phase_2:"build_idle_1b_b",phase_3:"build_idle_1c_b",phase_4:"build_crane_liftoff_b",phase_5:"build_hq_lift_b",phase_6:"build_landingb"}},cT={phases:{placement:"build_placement",phase_1:"build_idle_1_b",phase_2:"build_idle_2_b",phase_3:"build_idle_3_b",phase_4:"build_beforeliftoff",phase_5:"build_krootnest_lift_b",phase_6:"build_landing_b",phase_7:"build_liftoff_craneposts",phase_8:"build_liftoff_krrotnest"}},dT={phases:{placement:"build_placement",phase_1:"build_idle_1_b",phase_2:"build_idle_2_b",phase_3:"build_idle_3_b",phase_4:"build_crane_liftoff_b",phase_5:"build_crane_unpack",phase_6:"build_hover",phase_7:"build_landing_b",phase_8:"build_listeningpost_lift_b",phase_9:"building"}},uT={phases:{placement:"build_placement",phase_1:"build_idle_1_b",phase_2:"build_idle_2_b",phase_3:"build_idle_3_b",phase_4:"build_crane_liftoff_b",phase_5:"build_crane_unpack",phase_6:"build_hover",phase_7:"build_landing_b",phase_8:"build_listeningpost_lift_b",phase_9:"building"}},fT={phases:{placement:"build_placement",phase_1:"build_idle_1",phase_2:"build_crane_detach",phase_3:"build_crane_hover",phase_4:["build_crane_liftoff","build_crane_liftoff_b"],phase_5:"build_generator_arms_cycle_d",phase_6:"build_generator_arms_cycle_e",phase_7:"build_generator_arms_liftoff_b",phase_8:"build_generator_crane_lift_b",phase_9:"build_generator_lift",phase_10:"build_landing_b"}},pT={phases:{placement:"build_placement",phase_1:"build_idle_1",phase_2:"build_idle_2",phase_3:"build_idle_3",phase_4:"build_crane_liftoff",phase_5:"build_landing",phase_6:"build_research_lift"}},_T={phases:{placement:"build_placement",phase_1:"build_idle_1",phase_2:"build_crane_liftoff",phase_3:"build_landing"}},mT={phases:{placement:"build_placement",phase_1:"build_idle_1",phase_2:"build_crane_liftoff",phase_3:"build_landing"}},hT={phases:{placement:"build_placement",phase_1:"build_idle_1",phase_2:"build_crane_liftoff",phase_3:"build_landing"}},gT={phases:{placement:"build_placement",phase_1:["build_idle_1","build_idle_1_b"],phase_2:"build_crane_detach",phase_3:"build_crane_lift",phase_4:"build_generator_crane_hover",phase_5:["build_generator_lift","build_generator_lift_b"],phase_6:["build_landing","build_landing_b"],phase_7:["build_liftoff","build_liftoff_b"]}},vT={phases:{placement:"build_placement",phase_1:"build_idle_1",phase_2:"build_idle_2",phase_3:"build_idle_3",phase_4:["build_crane_lift","build_crane_lift_b"],phase_5:"build_crane_lift_detach",phase_6:"build_crane_lift_hover",phase_7:"build_crane_liftoff",phase_8:"build_landing",phase_9:"build_vehicle_building_lift"}},bT={tau_barracks:oT,tau_build_crane:sT,tau_hq:lT,tau_kroot_nest:cT,tau_listening_post:dT,tau_listening_post_sp:uT,tau_plasma_generator:fT,tau_research:pT,tau_shrine_of_kauyon:_T,tau_shrine_of_mont_ka:mT,tau_shrine_of_purpose:hT,tau_thermoplasma_generator:gT,tau_vehicle_building:vT},xT="idle",ST="run",ET="melee_idle",MT="",TT="",AT={idle:xT,run:ST,melee:ET,firing:MT,moveFiring:TT},yT={name:"Earth Caste Builder",model:"models/tau/infantry/earth_caste_builder.glb",animations:AT,cost:80,time:2},RT="idle_1",wT="move",CT="melee_hit_1",PT="idle_firing",LT="move_fire",IT={idle:RT,run:wT,melee:CT,firing:PT,moveFiring:LT},DT={name:"Fire Warrior",model:"models/tau/infantry/fire_warrior.glb",animations:IT,cost:100,time:3,armor:"infantry_hmed",weapon:"pulse_rifle",hiddenNodes:["tau_banner","tau_banner_rod"]},UT={"tau_hq.glb":["earth_caste_builder.glb","stealth_warrior.glb","vespid.glb"],"tau_barracks.glb":["fire_warrior.glb","pathfinder.glb","commander.glb","broadside_battlesuit.glb","crisis_suit.glb"],"tau_kroot_nest.glb":["kroot_warrior.glb","kroot_shaper.glb","kroot_hounds.glb","krootox.glb"]},NT={"tau_vehicle_building.glb":["devilfish.glb","skyray.glb","drone_harbinger.glb","hammer_head_gunship.glb","barracuda.glb"]},Ot=bT,zt={...UT,...NT},kT=["crane","rope"],FT=e=>e.map(t=>({...t,hiddenNodes:kT})),OT={name:"Tau",hq:"models/tau/structures/tau_hq.glb",infantry:[yT,DT],structures:FT([{name:"Tau Barracks",model:"models/tau/structures/tau_barracks.glb",type:"tau_barracks",animations:Ot.tau_barracks,cost:150,time:35,production:zt["tau_barracks.glb"]||[]},{name:"Build Crane",model:"models/tau/structures/tau_build_crane.glb",type:"tau_build_crane",animations:Ot.tau_build_crane,cost:120,time:8,production:zt["tau_build_crane.glb"]||[]},{name:"Cadre Headquarters",model:"models/tau/structures/tau_hq.glb",type:"tau_hq",animations:Ot.tau_hq,cost:300,time:120,production:zt["tau_hq.glb"]||[]},{name:"Kroot Shaping Center",model:"models/tau/structures/tau_kroot_nest.glb",type:"tau_kroot_nest",animations:Ot.tau_kroot_nest,cost:100,time:45,production:zt["tau_kroot_nest.glb"]||[]},{name:"Listening Post",model:"models/tau/structures/tau_listening_post.glb",type:"tau_listening_post",animations:Ot.tau_listening_post,cost:60,time:25,production:zt["tau_listening_post.glb"]||[]},{name:"Listening Post SP",model:"models/tau/structures/tau_listening_post_sp.glb",type:"tau_listening_post_sp",animations:Ot.tau_listening_post_sp,cost:60,time:25,production:zt["tau_listening_post_sp.glb"]||[]},{name:"Plasma Generator",model:"models/tau/structures/tau_plasma_generator.glb",type:"tau_plasma_generator",animations:Ot.tau_plasma_generator,cost:80,time:30,production:zt["tau_plasma_generator.glb"]||[]},{name:"Path to Enlightenment",model:"models/tau/structures/tau_research.glb",type:"tau_research",animations:Ot.tau_research,cost:150,time:100,production:zt["tau_research.glb"]||[]},{name:"Kauyon Command Post",model:"models/tau/structures/tau_shrine_of_kauyon.glb",type:"tau_shrine_of_kauyon",animations:Ot.tau_shrine_of_kauyon,cost:120,time:145,production:zt["tau_shrine_of_kauyon.glb"]||[]},{name:"Mont'ka Command Post",model:"models/tau/structures/tau_shrine_of_mont_ka.glb",type:"tau_shrine_of_mont_ka",animations:Ot.tau_shrine_of_mont_ka,cost:120,time:8,production:zt["tau_shrine_of_mont_ka.glb"]||[]},{name:"Coalition Center",model:"models/tau/structures/tau_shrine_of_purpose.glb",type:"tau_shrine_of_purpose",animations:Ot.tau_shrine_of_purpose,cost:120,time:50,production:zt["tau_shrine_of_purpose.glb"]||[]},{name:"Thermo Plasma Generator",model:"models/tau/structures/tau_thermoplasma_generator.glb",type:"tau_thermoplasma_generator",animations:Ot.tau_thermoplasma_generator,cost:120,time:45,production:zt["tau_thermoplasma_generator.glb"]||[]},{name:"Vehicle Beacon",model:"models/tau/structures/tau_vehicle_building.glb",type:"tau_vehicle_building",animations:Ot.tau_vehicle_building,cost:180,time:60,production:zt["tau_vehicle_building.glb"]||[]}]),buildOrder:["tau_hq","tau_barracks","tau_listening_post","tau_plasma_generator","tau_kroot_nest","tau_research","tau_vehicle_building","tau_thermoplasma_generator","tau_shrine_of_mont_ka","tau_shrine_of_kauyon","tau_shrine_of_purpose"],icons:{hq:"assets/icons/Tau/Buildings/Command/tau_hq_icon.png",barracks:"assets/icons/Tau/Buildings/Production/tau_barracks_icon.png",squad:"assets/icons/Tau/Units/Basic/tau_fire_warrior_icon.png",worker:"assets/icons/Tau/Units/Support/tau_builder_icon.png",listening_post:"assets/icons/Tau/Buildings/Economy/tau_listening_post_icon.png",plasma_generator:"assets/icons/Tau/Buildings/Economy/tau_plasma_generator_icon.png",mechanized:"assets/icons/Tau/Buildings/Tech/tau_research_building_icon.png",turret:"assets/icons/Tau/Units/Basic/list_post_1_icon.png",airfield:"assets/icons/Tau/Units/Vehicles/tau_barracuda_icon.png",gun_turret:"assets/icons/Tau/Units/Basic/list_post_1_icon.png",tower_base:"assets/icons/Tau/Units/Basic/guidance_beacon_icon.png",thermo_generator:"assets/icons/Tau/Buildings/Economy/tau_thermoplasma_generator_icon.png",tau_hq:"assets/icons/Tau/Buildings/Command/tau_hq_icon.png",tau_barracks:"assets/icons/Tau/Buildings/Production/tau_barracks_icon.png",tau_listening_post:"assets/icons/Tau/Buildings/Economy/tau_listening_post_icon.png",tau_plasma_generator:"assets/icons/Tau/Buildings/Economy/tau_plasma_generator_icon.png",tau_kroot_nest:"assets/icons/Tau/Units/Basic/tau_kroot_nest_icon.png",tau_research:"assets/icons/Tau/Buildings/Tech/tau_research_building_icon.png",tau_vehicle_building:"assets/icons/Tau/Units/Basic/guidance_beacon_icon.png",tau_thermoplasma_generator:"assets/icons/Tau/Buildings/Economy/tau_thermoplasma_generator_icon.png",tau_shrine_of_mont_ka:"assets/icons/Tau/Units/Basic/tau_shrine_of_montka_icon.png",tau_shrine_of_kauyon:"assets/icons/Tau/Units/Basic/tau_shrine_of_kauyon_icon.png",tau_shrine_of_purpose:"assets/icons/Tau/Units/Basic/tau_shrine_of_purpose_icon.png",infantries:{},vehicles:{},structures:{}}},Pn={chaos:vx,"dark eldar":Gx,eldar:hS,ig:$S,necrons:SE,orks:jE,sob:RM,"space marines":aT,tau:OT};let ci="ig",nd="chaos";function zT(e){Pn[e]&&(ci=e)}const fr=["orks","ig","necrons","chaos","space marines","eldar"],id=[...fr,"tau","dark eldar"];function rd(){return{hq:null,worker:null,soldier:null,units:{},structures:{},vehicles:{},teamcolor:null}}const wn={};for(const e of id)wn[e]=rd();const Vr=[];function BT(e,t=ci){return e&&wn[e]?e:t&&wn[t]?t:fr[0]}function GT(e,t="soldier"){var r,a,o;const n=Pn[e]?e:e==="player"?ci:nd,i=t==="worker"?0:1;return((o=(a=(r=Pn[n])==null?void 0:r.infantry)==null?void 0:a[i])==null?void 0:o.animations)||null}function ad(e,t){var n,i;return((i=(n=Pn[e])==null?void 0:n.structures)==null?void 0:i.find(r=>r.type===t))||null}function HT(e){var t;return((t=wn[e])==null?void 0:t.teamcolor)??null}const od={ig:"trim","space marines":"primary"};function mo(e){var t;return["default",...Object.keys(((t=Pn[e])==null?void 0:t.teamcolours)||{})]}const ho={},Ta={},VT=["ig_guardsmen","space_marine_unit"],WT=.85,XT=`
  {
    float teamLum = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
    float teamShade = smoothstep(0.0, 0.22, teamLum);
    vec3 teamTarget = uTeamColor * mix(0.45, 1.0, teamShade);
    float teamSkin = smoothstep(0.02, 0.08, diffuseColor.r - diffuseColor.g)
      * smoothstep(0.0, 0.05, diffuseColor.g - diffuseColor.b);
    diffuseColor.rgb = mix(diffuseColor.rgb, teamTarget, uTeamMix * (1.0 - teamSkin * 0.85));
  }
`;function $T(e){if(e.userData._teamPatched)return;e.userData._teamPatched=!0,e.userData._uTeamColor={value:new ye(16777215)},e.userData._uTeamMix={value:0};const t=e.onBeforeCompile;e.onBeforeCompile=n=>{typeof t=="function"&&t(n),n.uniforms.uTeamColor=e.userData._uTeamColor,n.uniforms.uTeamMix=e.userData._uTeamMix,n.fragmentShader=`uniform vec3 uTeamColor;
uniform float uTeamMix;
${n.fragmentShader}`.replace("#include <map_fragment>",`#include <map_fragment>${XT}`)},e.customProgramCacheKey=()=>"teamcolour1",e.needsUpdate=!0}function go(e,t){var o;const n=(o=t==null?void 0:t.soldier)==null?void 0:o.scene;if(!n||typeof n.traverse!="function")return;const i=od[e]||"trim",r=t.teamcolor,a=fl(r==null?void 0:r[i])??fl(r==null?void 0:r.primary);n.traverse(s=>{const l=Array.isArray(s.material)?s.material:s.material?[s.material]:[];for(const d of l)!VT.includes(d.name)||!d.color||($T(d),a==null?d.userData._uTeamMix.value=0:(d.userData._uTeamColor.value.setHex(a),d.userData._uTeamMix.value=WT))})}function sd(e){return ho[e]||"default"}async function ld(e,t){var a,o;const i=mo(e).includes(t)?t:"default";ho[e]=i;const r=wn[e];if(r){if(i==="default")r.teamcolor=null;else{const s=(o=(a=Pn[e])==null?void 0:a.teamcolours)==null?void 0:o[i],l=s&&Qr(s);if(!l)r.teamcolor=null;else if(Ta[l])r.teamcolor=Ta[l];else try{const d=await Qv(l);d&&(Ta[l]=d),r.teamcolor=d}catch{r.teamcolor=null}}go(e,r)}return Fi("topbar"),i}function qT(e){const t=mo(e),n=t.indexOf(sd(e));return ld(e,t[(n+1)%t.length])}function cd(e){const t=new Set;for(const n of(e==null?void 0:e.structures)||[])for(const i of n.production||[])typeof i!="string"&&i.model&&!t.has(i.model)&&t.add(i.model);return t}function dd(e){var n,i,r,a;if(!e)return 0;let t=0;return e.hq&&(t+=1),(i=(n=e.infantry)==null?void 0:n[0])!=null&&i.model&&(t+=1),(a=(r=e.infantry)==null?void 0:r[1])!=null&&a.model&&(t+=1),t+=(e.units||[]).filter(o=>o.model).length,t+=(e.structures||[]).filter(o=>o.model).length,t+=cd(e).size,t}async function KT(e,t=fr,n={}){var u,p,b,A,m,_,R,w,x,M,E,C,g;console.log("[FACTION] START LOADING MODELS...");const{loadModel:i=po,onProgress:r=null}=n;let a=0;for(const S of t)a+=dd(Pn[S]);let o=0;function s(S){if(o+=1,r)try{r({loaded:o,total:a,label:S})}catch{}}async function l(S,y,L){if(!S)return null;try{const O=Qr(String(S));console.log(`[FACTION] Loading ${y}: ${O}`);const K=await i(O);return K&&L&&(K._hiddenNodes=L),K}catch(O){return console.warn(`[FACTION] Failed to load model (${y}): ${S}`,O),null}finally{s(y)}}async function d(S,y,L){for(const O of(S==null?void 0:S.units)||[])O.name&&(y[O.name]=f(await l(O.model,`${L} Unit ${O.name}`,O.hiddenNodes),O.hiddenNodes,`${L} Unit ${O.name}`))}function f(S,y,L){if(!S)return S;const O=Kc(S,y||[]);return O.merged>0&&(Vr.push({label:L,...O}),console.log(`[FACTION] Merged ${L}: ${O.before} -> ${O.after} calls`)),S}function c(S,y,L){if(!S)return S;const O=xb(S,y||[]);return O.merged>0&&(Vr.push({label:L,...O}),console.log(`[FACTION] Merged ${L}: ${O.before} -> ${O.after} meshes`)),S}for(const S of t){const y=Pn[S];if(!y)continue;wn[S]||(wn[S]=rd());const L=wn[S],O=ad(S,"hq")||((u=y.structures)==null?void 0:u.find(U=>U.model===y.hq)),K=O==null?void 0:O.hiddenNodes;L.hq=c(await l(y.hq,`${y.name} HQ`,K),K,`${y.name} HQ`),L.worker=f(await l((b=(p=y.infantry)==null?void 0:p[0])==null?void 0:b.model,`${y.name} Worker`,(m=(A=y.infantry)==null?void 0:A[0])==null?void 0:m.hiddenNodes),(R=(_=y.infantry)==null?void 0:_[0])==null?void 0:R.hiddenNodes,`${y.name} Worker`),L.soldier=f(await l(Qc((x=(w=y.infantry)==null?void 0:w[1])==null?void 0:x.model),`${y.name} Soldier`,(E=(M=y.infantry)==null?void 0:M[1])==null?void 0:E.hiddenNodes),(g=(C=y.infantry)==null?void 0:C[1])==null?void 0:g.hiddenNodes,`${y.name} Soldier`),await d(y,L.units,y.name);for(const U of y.structures||[])U.type&&(L.structures[U.type]=c(await l(U.model,`${y.name} Structure ${U.type}`,U.hiddenNodes),U.hiddenNodes,`${y.name} Structure ${U.type}`));for(const U of cd(y))L.vehicles[U]=await l(U,`${y.name} Vehicle`);L.teamcolor=null,ho[S]="default",go(S,L)}console.log("[FACTION] ALL MODELS LOADED.")}async function YT(e={}){var i;const{loadModel:t=po}=e,n=[];for(const r of fr){const a=Pn[r],o=wn[r],s=(i=a==null?void 0:a.infantry)==null?void 0:i[1];if(!(!a||!o||!(s!=null&&s.model)))try{const l=Qr(Qc(s.model));console.log(`[FACTION] Reloading ${a.name} Soldier: ${l}`);const d=await t(l);if(d){s.hiddenNodes&&(d._hiddenNodes=s.hiddenNodes);const f=Kc(d,s.hiddenNodes||[]);f.merged>0&&Vr.push({label:`${a.name} Soldier (variant)`,...f}),o.soldier=d,go(r,o),n.push(r)}}catch(l){console.warn(`[FACTION] Variant reload failed (${a.name} Soldier)`,l)}}return n}const Ew=Object.freeze(Object.defineProperty({__proto__:null,ARENA_POSITION_FACTIONS:id,FACTIONS:Pn,POSITION_FACTIONS:fr,TEAMCOLOUR_SLOT:od,countFactionModels:dd,enemyFaction:nd,factionContainers:wn,getFactionAnimations:GT,getFactionTeamcolor:HT,getFactionTeamcolourScheme:sd,getFactionTeamcolourSchemes:mo,getStructureConfig:ad,loadFactionModels:KT,mergeStats:Vr,get playerFaction(){return ci},reloadInfantryVariantContainers:YT,resolveFactionKey:BT,setFactionTeamcolourScheme:ld,setPlayerFaction:zT,toggleFactionTeamcolourScheme:qT},Symbol.toStringTag,{value:"Module"})),ni=new WeakMap;function Mw(e){return!!e&&ni.has(e)}function Tw(e){const t=ni.get(e),n={target:e.target.clone(),alpha:e.alpha,beta:e.beta,radius:e.radius};return ni.set(e,n),()=>{ni.get(e)===n&&(t?ni.set(e,t):ni.delete(e))}}function jT(e){const t=ni.get(e);return t?(e.target.copy(t.target),e.alpha=t.alpha,e.beta=t.beta,e.radius=t.radius,!0):!1}const Aw=[{name:"Mechanize",map:"Alvarus",current:5,total:6,players:[]},{name:"Driptamine",map:"Oasis of Sharr",current:8,total:8,players:[{username:"Redemption_Arc",faction:"Space Marines",team:1,ping:70},{username:"MASTER_YOBA",faction:"Imperial Guard",team:1,ping:120},{username:"Driptamine",faction:"Eldar",team:1,ping:100},{username:"Yang_Wen",faction:"Sister Of Battle",team:1,ping:90},{username:"Mechanize",faction:"Necron",team:2,ping:80},{username:"DANTIST",faction:"Chaos",team:2,ping:100},{username:"Destar",faction:"Orks",team:2,ping:160},{username:"El Bandido",faction:"Tau",team:2,ping:30}]},{name:"Henry Cavill",map:"Mortalis",current:5,total:6,players:[]},{name:"Doom Spiral",map:null,current:3,total:4,players:[]},{name:"Burial Grounds",map:null,current:8,total:8,players:[]}];function yw(e){return`${e.current}/${e.total}`}function Rw({name:e,map:t,total:n}={}){const i=Number(n);return{name:String(e||"").trim()||"My Game",map:String(t||"").trim()||"Arena",current:1,total:Number.isFinite(i)&&i>0?Math.floor(i):6,players:[{username:"HOST",faction:"—",team:1,ping:0}]}}function ud(e){return Array.from({length:e.total},(t,n)=>e.slots?e.slots[n]||null:e.players[n]||null)}function ww(e,t,n){if(t<0||t>=e.total)throw new RangeError("Invalid lobby slot");e.slots=ud(e),e.slots[t]=n,e.players=e.slots.filter(i=>!!i),e.current=e.players.length}const ZT={"Space Marines":"space marines","Imperial Guard":"ig",Chaos:"chaos",Eldar:"eldar","Dark Eldar":"dark eldar",Orks:"orks",Necrons:"necrons",Tau:"tau"};let yn=null;function Cw(e){yn=e}function Pw(e){return(yn==null?void 0:yn.mapKey)===e?yn:null}function QT(e){return(yn==null?void 0:yn.mapKey)===e&&!!yn.seats.length&&yn.seats.every(t=>t.computer)}function Lw(e,t){const n=ud(e).flatMap((i,r)=>i?[{slot:r,faction:ZT[i.faction]||"ig",team:i.team===2?"red":"blue",computer:i.controller==="computer",...i.difficulty?{difficulty:i.difficulty}:{}}]:[]);if(n.length<2||new Set(n.map(i=>i.team)).size<2)throw new Error("Add a Computer on the opposing team to start the game.");return{mapKey:t,seats:n}}function Iw(e,t){if(!/(?:^|\/)6p_alvarus(?:\.sgb)?$/i.test(e.mapKey)||t.length!==6)return new Map(e.seats.flatMap(o=>t[o.slot]?[[o.slot,t[o.slot]]]:[]));const n=e.seats.find(o=>o.slot===0)||e.seats.find(o=>!o.computer)||e.seats[0],i=new Map;if(!n)return i;const r=new Set,a=[n,...e.seats.filter(o=>o!==n)];for(const o of a){const l=(o.team===n.team?[1,0,2,4,5,3]:[4,5,3,1,0,2]).find(d=>!r.has(d));l!==void 0&&(r.add(l),i.set(o.slot,t[l]))}return i}const Li="webgl",li="webgpu",fd="grimcraft.renderBackend";function JT(e){return!!(e!=null&&e.gpu)}function e1(e){var t;try{const n=(t=e==null?void 0:e.getItem)==null?void 0:t.call(e,fd);return n===Li||n===li?n:null}catch{return null}}function t1(e,t){var n;try{(n=e==null?void 0:e.setItem)==null||n.call(e,fd,t)}catch{}}function n1({stored:e=null,supportsWebGPU:t=!1}={}){return e===li&&t?li:Li}function Dw(e,t){return e===Li&&t?li:Li}function Uw({backend:e,supportsWebGPU:t,switching:n,error:i=""}={}){if(n)return{label:"SWITCHING…",disabled:!0,title:"Switching renderer…"};const r=i?` — last switch failed: ${i}`:"";return e===li?{label:"WEBGPU",disabled:!1,title:`Renderer: WebGPU — click to switch to WebGL${r}`}:t?{label:"WEBGL",disabled:!1,title:`Renderer: WebGL — click to switch to WebGPU${r}`}:{label:"WEBGL ONLY",disabled:!0,title:"Renderer: WebGL — WebGPU not supported by this browser"}}function bl(e,t){const n=[],i=Math.floor(e/t+1e-9);for(let r=-i;r<=i;r++)n.push(r*t);return n}function xl(e,t,n){const i=[],r=Math.floor(e/t+1e-9),a=Math.round(n/t);for(let o=-r;o<=r;o++)o%a!==0&&i.push(o*t);return i}const i1="Default Arena",r1=512,a1=[{x:-220,z:-110,team:"blue",faction:"orks"},{x:-74,z:-110,team:"blue",faction:"ig"},{x:74,z:-110,team:"blue",faction:"necrons"},{x:-220,z:110,team:"red",faction:"chaos"},{x:-74,z:110,team:"red",faction:"space marines"},{x:220,z:110,team:"red",faction:"eldar"},{x:220,z:-110,team:"blue",faction:"tau"},{x:74,z:110,team:"red",faction:"dark eldar"}],o1=!0,s1=[[-40,-40],[40,-40],[-40,40],[40,40]],l1=80,c1=[],d1={name:i1,bounds:r1,positions:a1,ringPerPosition:o1,ringOffsets:s1,relicDistance:l1,centerPoints:c1},u1="Alvarus",f1=256,p1=[{x:-105.69,z:-93.69,team:"blue",faction:"orks"},{x:14.76,z:-102.98,team:"blue",faction:"ig"},{x:110.94,z:-101.08,team:"blue",faction:"necrons"},{x:-109.79,z:111.93,team:"red",faction:"chaos"},{x:-5.38,z:114.06,team:"red",faction:"space marines"},{x:109.47,z:110.37,team:"red",faction:"eldar"}],_1=!1,m1=[[-20,-20],[20,-20],[-20,20],[20,20]],h1=[[-22,0],[0,-20],[0,20],[22,0],[0,0]],g1=[{x:110,z:-88,kind:"point"},{x:110,z:-56,kind:"point"},{x:102,z:-18,kind:"point"},{x:-66,z:-112,kind:"point"},{x:-118,z:-58,kind:"point"},{x:-78,z:-58,kind:"point"},{x:-6,z:-42,kind:"point"},{x:-6,z:-82,kind:"point"},{x:30,z:-84,kind:"point"},{x:-116,z:86,kind:"point"},{x:-116,z:52,kind:"point"},{x:-94,z:20,kind:"point"},{x:106,z:82,kind:"point"},{x:68,z:82,kind:"point"},{x:106,z:46,kind:"point"},{x:-32,z:116,kind:"point"},{x:-6,z:58,kind:"point"},{x:18,z:118,kind:"point"},{x:-36,z:-86,kind:"relic"},{x:66,z:-68,kind:"relic"},{x:56,z:118,kind:"relic"},{x:-70,z:102,kind:"relic"},{x:-24,z:0,kind:"objective"},{x:40,z:0,kind:"objective"}],v1={name:u1,bounds:f1,positions:p1,ringPerPosition:_1,ringOffsets:m1,centerPoints:h1,strategicPoints:g1},b1="Mortalis",x1=256,S1=[{x:-93,z:-22,team:"blue",faction:"orks"},{x:-4,z:-104,team:"blue",faction:"ig"},{x:101,z:-72,team:"blue",faction:"necrons"},{x:-81,z:93,team:"red",faction:"chaos"},{x:24,z:103,team:"red",faction:"space marines"},{x:114,z:55,team:"red",faction:"dark eldar"}],E1=[{x:-100,z:-58,kind:"point"},{x:-108,z:-4,kind:"point"},{x:-70,z:112,kind:"point"},{x:-108,z:94,kind:"point"},{x:-94,z:58,kind:"point"},{x:-48,z:78,kind:"point"},{x:88,z:-40,kind:"point"},{x:66,z:-70,kind:"point"},{x:0,z:74,kind:"point"},{x:122,z:-50,kind:"point"},{x:108,z:-112,kind:"point"},{x:-82,z:2,kind:"point"},{x:-72,z:-48,kind:"point"},{x:-42,z:-120,kind:"point"},{x:32,z:-120,kind:"point"},{x:18,z:-80,kind:"point"},{x:-30,z:-82,kind:"point"},{x:118,z:20,kind:"point"},{x:88,z:66,kind:"point"},{x:98,z:10,kind:"point"},{x:44,z:72,kind:"point"},{x:-4,z:108,kind:"point"},{x:50,z:110,kind:"point"},{x:116,z:94,kind:"point"},{x:-38,z:36,kind:"relic"},{x:20,z:50,kind:"relic"},{x:-52,z:-12,kind:"relic"},{x:-4,z:-48,kind:"relic"},{x:54,z:-38,kind:"relic"},{x:66,z:16,kind:"relic"}],M1=!1,Sl={name:b1,bounds:x1,positions:S1,strategicPoints:E1,placeholder:M1},T1="Doom Spiral",A1=256,y1=[{x:-102.86,z:-111.25,team:"blue",faction:"orks"},{x:94.16,z:-89.58,team:"blue",faction:"ig"},{x:-104.43,z:102.31,team:"red",faction:"chaos"},{x:101.87,z:107.57,team:"red",faction:"space marines"}],R1=[{x:110,z:-106,kind:"point"},{x:116,z:118,kind:"point"},{x:-124,z:120,kind:"point"},{x:-116,z:-120,kind:"point"},{x:-40,z:-92,kind:"point"},{x:-92,z:-46,kind:"point"},{x:-90,z:36,kind:"point"},{x:-46,z:86,kind:"point"},{x:50,z:88,kind:"point"},{x:92,z:46,kind:"point"},{x:94,z:-48,kind:"point"},{x:-26,z:-28,kind:"point"},{x:30,z:28,kind:"point"},{x:50,z:-92,kind:"point"}],w1={name:T1,bounds:A1,positions:y1,strategicPoints:R1},C1="Into The Breach",P1=256,L1=[{x:-77,z:-71,team:"blue",faction:"orks"},{x:78,z:-70,team:"blue",faction:"ig"},{x:-78,z:71,team:"red",faction:"chaos"},{x:77,z:70,team:"red",faction:"space marines"}],I1=[{x:48,z:-114,kind:"point"},{x:46,z:-46,kind:"point"},{x:-46,z:-46,kind:"point"},{x:-46,z:-114,kind:"point"},{x:-46,z:44,kind:"point"},{x:-48,z:112,kind:"point"},{x:44,z:44,kind:"point"},{x:46,z:112,kind:"point"},{x:98,z:40,kind:"point"},{x:98,z:-42,kind:"point"},{x:-100,z:-42,kind:"point"},{x:-100,z:40,kind:"point"},{x:102,z:-100,kind:"relic"},{x:102,z:98,kind:"relic"},{x:-104,z:98,kind:"relic"},{x:-104,z:-100,kind:"relic"}],D1={name:C1,bounds:P1,positions:L1,strategicPoints:I1},U1="Parmenie",N1=256,k1=[{x:101.86,z:-9.02,team:"blue",faction:"ig"},{x:101.48,z:68.03,team:"blue",faction:"space marines"},{x:100,z:-69,team:"blue",faction:"eldar"},{x:-98,z:60,team:"red",faction:"dark eldar"},{x:-102,z:0,team:"red",faction:"sob"},{x:-100,z:-66,team:"red",faction:"tau"}],F1=[{x:4,z:0,kind:"objective"},{x:78,z:-98,kind:"point"},{x:126,z:-98,kind:"point"},{x:72,z:-40,kind:"point"},{x:72,z:88,kind:"point"},{x:76,z:44,kind:"point"},{x:112,z:96,kind:"point"},{x:120,z:20,kind:"point"},{x:122,z:-28,kind:"point"},{x:66,z:-2,kind:"point"},{x:-120,z:22,kind:"point"},{x:-120,z:-22,kind:"point"},{x:-56,z:-2,kind:"point"},{x:-62,z:40,kind:"point"},{x:-76,z:96,kind:"point"},{x:-122,z:98,kind:"point"},{x:-126,z:-90,kind:"point"},{x:-76,z:-90,kind:"point"},{x:-64,z:-48,kind:"point"},{x:34,z:68,kind:"relic"},{x:34,z:-58,kind:"relic"},{x:-24,z:-58,kind:"relic"},{x:-26,z:70,kind:"relic"},{x:8,z:-108,kind:"objective"},{x:0,z:104,kind:"objective"}],O1={name:U1,bounds:N1,positions:k1,strategicPoints:F1},z1="Vandea Coast",B1=256,G1=[{x:-107.7,z:-107.9,team:"blue",faction:"ig"},{x:103.23,z:93.13,team:"blue",faction:"space marines"},{x:95.3,z:-86.59,team:"blue",faction:"eldar"},{x:-104,z:101,team:"red",faction:"dark eldar"},{x:10.77,z:57.24,team:"red",faction:"sob"},{x:-3.22,z:-51.01,team:"red",faction:"tau"}],H1=[{x:104,z:-52,kind:"point"},{x:114,z:58,kind:"point"},{x:72,z:88,kind:"point"},{x:44,z:40,kind:"point"},{x:-18,z:30,kind:"point"},{x:-62,z:106,kind:"point"},{x:-92,z:54,kind:"point"},{x:-122,z:-70,kind:"point"},{x:-32,z:-42,kind:"point"},{x:30,z:-38,kind:"point"},{x:58,z:-100,kind:"point"},{x:-66,z:-118,kind:"point"},{x:8,z:116,kind:"objective"},{x:74,z:4,kind:"objective"},{x:6,z:-116,kind:"objective"},{x:-52,z:-2,kind:"objective"}],V1={name:z1,bounds:B1,positions:G1,strategicPoints:H1},W1="Burial Grounds",X1=512,$1=[{x:-216,z:-209,team:"blue",faction:"orks"},{x:-9,z:-148,team:"blue",faction:"ig"},{x:141,z:-2,team:"blue",faction:"necrons"},{x:207,z:-214,team:"blue",faction:"tau"},{x:-216,z:212,team:"red",faction:"chaos"},{x:-142,z:1,team:"red",faction:"space marines"},{x:-6.05,z:142.09,team:"red",faction:"dark eldar"},{x:204,z:212,team:"red",faction:"eldar"}],q1=[{x:-170,z:218,kind:"point"},{x:-206,z:-164,kind:"point"},{x:140,z:-216,kind:"point"},{x:224,z:168,kind:"point"},{x:72,z:-234,kind:"point"},{x:-170,z:-214,kind:"point"},{x:-244,z:-90,kind:"point"},{x:-230,z:150,kind:"point"},{x:-96,z:232,kind:"point"},{x:140,z:216,kind:"point"},{x:234,z:100,kind:"point"},{x:200,z:-12,kind:"point"},{x:142,z:78,kind:"point"},{x:-214,z:8,kind:"point"},{x:-132,z:-76,kind:"point"},{x:-94,z:164,kind:"point"},{x:-10,z:190,kind:"point"},{x:58,z:-132,kind:"point"},{x:-68,z:-62,kind:"point"},{x:-64,z:56,kind:"point"},{x:34,z:56,kind:"point"},{x:38,z:-62,kind:"point"},{x:118,z:74,kind:"point"},{x:-84,z:130,kind:"point"},{x:202,z:172,kind:"point"},{x:-170,z:194,kind:"point"},{x:-156,z:-74,kind:"point"},{x:-28,z:-202,kind:"point"},{x:60,z:-160,kind:"point"},{x:-224,z:-164,kind:"point"},{x:198,z:-156,kind:"point"},{x:142,z:-240,kind:"point"},{x:106,z:-116,kind:"relic"},{x:-132,z:-124,kind:"relic"},{x:-130,z:112,kind:"relic"},{x:106,z:124,kind:"relic"}],K1={name:W1,bounds:X1,positions:$1,strategicPoints:q1},Y1="Ariel Highlands",j1=512,Z1=[{x:203,z:-210,team:"blue",faction:"ig"},{x:-218,z:-137,team:"blue",faction:"space marines"},{x:-222,z:120,team:"red",faction:"necrons"},{x:204,z:193,team:"red",faction:"dark eldar"}],Q1=[{x:174,z:128,kind:"point"},{x:174,z:116,kind:"point"},{x:22,z:146,kind:"point"},{x:10,z:146,kind:"point"},{x:16,z:-98,kind:"relic"},{x:-194,z:-6,kind:"point"},{x:-194,z:-18,kind:"point"},{x:222,z:-24,kind:"point"},{x:222,z:-12,kind:"point"},{x:14,z:8,kind:"relic"},{x:-208,z:140,kind:"point"},{x:72,z:-240,kind:"point"},{x:64,z:-240,kind:"point"},{x:66,z:236,kind:"point"},{x:76,z:236,kind:"point"},{x:-70,z:224,kind:"point"},{x:-58,z:222,kind:"point"},{x:176,z:-76,kind:"point"},{x:186,z:-76,kind:"point"},{x:180,z:52,kind:"point"},{x:180,z:44,kind:"point"},{x:20,z:84,kind:"point"},{x:10,z:84,kind:"point"},{x:108,z:-10,kind:"point"},{x:102,z:-24,kind:"point"},{x:-4,z:-170,kind:"point"},{x:6,z:-170,kind:"point"},{x:-156,z:142,kind:"point"},{x:-150,z:154,kind:"point"},{x:-88,z:-148,kind:"point"},{x:-88,z:-158,kind:"point"},{x:136,z:-146,kind:"point"},{x:142,z:-138,kind:"point"},{x:-128,z:6,kind:"point"},{x:-128,z:-4,kind:"point"},{x:-202,z:-228,kind:"point"},{x:-202,z:-220,kind:"point"},{x:164,z:214,kind:"point"},{x:204,z:-186,kind:"point"},{x:-190,z:-166,kind:"point"},{x:-48,z:20,kind:"objective"},{x:-38,z:-116,kind:"objective"},{x:234,z:-118,kind:"objective"}],J1={name:Y1,bounds:j1,positions:Z1,strategicPoints:Q1},eA="Oasis Of Sharr",tA=512,nA=[{x:-185.7,z:-96.1,team:"blue",faction:"orks"},{x:-154.13,z:-218.45,team:"blue",faction:"ig"},{x:164.14,z:-216.06,team:"blue",faction:"necrons"},{x:194.77,z:-96.73,team:"blue",faction:"tau"},{x:-177,z:37,team:"red",faction:"chaos"},{x:-148,z:178,team:"red",faction:"space marines"},{x:150,z:187,team:"red",faction:"dark eldar"},{x:194.59,z:32.13,team:"red",faction:"eldar"}],iA=[{x:204,z:-214,kind:"point"},{x:112,z:-202,kind:"point"},{x:154,z:-180,kind:"point"},{x:228,z:-98,kind:"point"},{x:152,z:-68,kind:"point"},{x:150,z:-122,kind:"point"},{x:226,z:30,kind:"point"},{x:146,z:64,kind:"point"},{x:148,z:8,kind:"point"},{x:106,z:162,kind:"point"},{x:162,z:150,kind:"point"},{x:194,z:202,kind:"point"},{x:-112,z:-212,kind:"point"},{x:-198,z:-204,kind:"point"},{x:-158,z:-176,kind:"point"},{x:-216,z:-92,kind:"point"},{x:-148,z:-72,kind:"point"},{x:-142,z:-112,kind:"point"},{x:-212,z:48,kind:"point"},{x:-142,z:-8,kind:"point"},{x:-138,z:44,kind:"point"},{x:-98,z:152,kind:"point"},{x:-146,z:120,kind:"point"},{x:-192,z:166,kind:"point"},{x:28,z:204,kind:"point"},{x:-18,z:198,kind:"point"},{x:36,z:-212,kind:"point"},{x:-10,z:-212,kind:"point"},{x:12,z:-4,kind:"point"},{x:12,z:-62,kind:"point"},{x:44,z:-36,kind:"point"},{x:-16,z:-38,kind:"point"},{x:12,z:-208,kind:"relic"},{x:14,z:-36,kind:"relic"},{x:4,z:198,kind:"relic"}],rA={name:eA,bounds:tA,positions:nA,strategicPoints:iA},aA="Blood River",oA=256,sA=[{x:94.06,z:-30.94,team:"blue",faction:"ig"},{x:-97.65,z:8.82,team:"red",faction:"orks"}],lA=[{x:-32,z:-100,kind:"relic"},{x:14,z:80,kind:"relic"},{x:24,z:-58,kind:"point"},{x:-80,z:36,kind:"point"},{x:108,z:2,kind:"point"},{x:74,z:-58,kind:"point"},{x:-106,z:-24,kind:"point"},{x:-36,z:30,kind:"point"},{x:-2,z:-18,kind:"objective"},{x:114,z:108,kind:"objective"},{x:-112,z:-116,kind:"objective"},{x:58,z:-8,kind:"point"},{x:-64,z:-10,kind:"point"}],cA={name:aA,bounds:oA,positions:sA,strategicPoints:lA},dA="Fallen City",uA=256,fA=[{x:96,z:101,team:"blue",faction:"ig"},{x:-89,z:-95,team:"red",faction:"orks"}],pA=[{x:-104,z:2,kind:"objective"},{x:104,z:10,kind:"objective"},{x:114,z:-96,kind:"relic"},{x:-70,z:112,kind:"relic"},{x:90,z:56,kind:"point"},{x:-14,z:100,kind:"point"},{x:-58,z:50,kind:"point"},{x:48,z:-52,kind:"point"},{x:-102,z:-48,kind:"point"},{x:48,z:100,kind:"point"},{x:-54,z:-96,kind:"point"},{x:42,z:-104,kind:"point"},{x:4,z:-40,kind:"objective"},{x:8,z:44,kind:"objective"}],_A={name:dA,bounds:uA,positions:fA,strategicPoints:pA},mA="Fata Morgana",hA=256,gA=[{x:-113,z:63,team:"blue",faction:"ig"},{x:111,z:-66,team:"red",faction:"orks"}],vA=[{x:-2,z:-4,kind:"objective"},{x:110,z:-34,kind:"point"},{x:104,z:-112,kind:"point"},{x:-112,z:30,kind:"point"},{x:-108,z:108,kind:"point"},{x:-50,z:62,kind:"point"},{x:50,z:-66,kind:"point"},{x:108,z:102,kind:"objective"},{x:-100,z:-102,kind:"objective"},{x:-16,z:94,kind:"relic"},{x:14,z:-98,kind:"relic"},{x:-98,z:-16,kind:"point"},{x:94,z:10,kind:"point"}],bA={name:mA,bounds:hA,positions:gA,strategicPoints:vA},xA="Meeting Of Minds",SA=256,EA=[{x:88,z:83,team:"blue",faction:"ig"},{x:-91,z:-84,team:"red",faction:"orks"}],MA=[{x:98,z:110,kind:"point"},{x:78,z:30,kind:"point"},{x:54,z:82,kind:"point"},{x:0,z:90,kind:"point"},{x:-10,z:-90,kind:"point"},{x:-56,z:-84,kind:"point"},{x:-110,z:-56,kind:"point"},{x:112,z:54,kind:"point"},{x:-76,z:-30,kind:"point"},{x:-98,z:-112,kind:"point"},{x:-2,z:-2,kind:"objective"},{x:76,z:-92,kind:"objective"},{x:-84,z:90,kind:"objective"},{x:-70,z:4,kind:"relic"},{x:68,z:-4,kind:"relic"}],TA={name:xA,bounds:SA,positions:EA,strategicPoints:MA},AA="Outer Reaches",yA=256,RA=[{x:101,z:-13,team:"blue",faction:"ig"},{x:13,z:-101,team:"red",faction:"orks"}],wA=[{x:46,z:-46,kind:"objective"},{x:-100,z:100,kind:"objective"},{x:4,z:106,kind:"relic"},{x:-106,z:-4,kind:"relic"},{x:96,z:106,kind:"point"},{x:-106,z:-96,kind:"point"},{x:82,z:14,kind:"point"},{x:-14,z:-82,kind:"point"},{x:-60,z:108,kind:"point"},{x:-108,z:60,kind:"point"},{x:-4,z:4,kind:"point"},{x:-68,z:-40,kind:"point"},{x:40,z:68,kind:"point"},{x:-40,z:40,kind:"objective"}],CA={name:AA,bounds:yA,positions:RA,strategicPoints:wA},PA="Shrine Of Excellion",LA=256,IA=[{x:60.64,z:-63.76,team:"blue",faction:"ig"},{x:-63.86,z:61.46,team:"red",faction:"orks"}],DA=[{x:-76,z:20,kind:"point"},{x:-24,z:72,kind:"point"},{x:-90,z:88,kind:"point"},{x:88,z:-90,kind:"point"},{x:24,z:-72,kind:"point"},{x:68,z:-26,kind:"point"},{x:-4,z:-2,kind:"objective"},{x:-72,z:-72,kind:"relic"},{x:68,z:68,kind:"relic"},{x:-18,z:-82,kind:"point"},{x:78,z:14,kind:"point"},{x:14,z:78,kind:"point"},{x:-82,z:-16,kind:"point"}],UA={name:PA,bounds:LA,positions:IA,strategicPoints:DA},NA="Titan Fall",kA=256,FA=[{x:-101.27,z:98.29,team:"blue",faction:"ig"},{x:95.54,z:-105.07,team:"red",faction:"orks"}],OA=[{x:60,z:-102,kind:"point"},{x:94,z:-72,kind:"point"},{x:108,z:8,kind:"point"},{x:40,z:54,kind:"point"},{x:-92,z:64,kind:"point"},{x:-62,z:98,kind:"point"},{x:-112,z:-12,kind:"point"},{x:-44,z:-60,kind:"point"},{x:-2,z:-2,kind:"objective"},{x:116,z:116,kind:"objective"},{x:-118,z:-118,kind:"objective"},{x:-8,z:-120,kind:"relic"},{x:8,z:120,kind:"relic"}],zA={name:NA,bounds:kA,positions:FA,strategicPoints:OA},BA="Biffys Peril",GA=256,HA=[{x:-98.47,z:-98.11,team:"blue",faction:"ig"},{x:-99.8,z:96.94,team:"blue",faction:"space marines"},{x:98.47,z:99.51,team:"red",faction:"necrons"},{x:97.94,z:-99.86,team:"red",faction:"dark eldar"}],VA=[{x:0,z:-2,kind:"objective"},{x:-54,z:2,kind:"relic"},{x:0,z:50,kind:"relic"},{x:52,z:-4,kind:"relic"},{x:-2,z:-52,kind:"relic"},{x:-26,z:-80,kind:"point"},{x:-48,z:-50,kind:"point"},{x:-58,z:-90,kind:"point"},{x:-94,z:-56,kind:"point"},{x:-76,z:28,kind:"point"},{x:-16,z:92,kind:"point"},{x:-56,z:94,kind:"point"},{x:-90,z:60,kind:"point"},{x:58,z:90,kind:"point"},{x:94,z:54,kind:"point"},{x:78,z:24,kind:"point"},{x:82,z:-22,kind:"point"},{x:28,z:-76,kind:"point"},{x:54,z:-94,kind:"point"},{x:92,z:-60,kind:"point"},{x:-84,z:-24,kind:"point"},{x:24,z:82,kind:"point"},{x:46,z:-46,kind:"point"},{x:46,z:44,kind:"point"},{x:-46,z:44,kind:"point"}],WA={name:BA,bounds:GA,positions:HA,strategicPoints:VA},XA="Gurmuns Pass",$A=256,qA=[{x:96.9,z:-103.29,team:"blue",faction:"ig"},{x:-103.1,z:-109.98,team:"blue",faction:"space marines"},{x:-95.36,z:104.83,team:"red",faction:"necrons"},{x:98.8,z:100.09,team:"red",faction:"dark eldar"}],KA=[{x:-114,z:38,kind:"point"},{x:100,z:14,kind:"point"},{x:-122,z:116,kind:"point"},{x:-38,z:112,kind:"point"},{x:8,z:100,kind:"point"},{x:46,z:116,kind:"point"},{x:118,z:118,kind:"point"},{x:-8,z:-98,kind:"point"},{x:-98,z:-66,kind:"point"},{x:-34,z:-118,kind:"point"},{x:-122,z:-126,kind:"point"},{x:-108,z:-18,kind:"point"},{x:94,z:58,kind:"point"},{x:90,z:-48,kind:"point"},{x:118,z:-118,kind:"point"},{x:38,z:-102,kind:"point"},{x:-12,z:0,kind:"relic"},{x:26,z:-44,kind:"objective"},{x:-48,z:38,kind:"objective"},{x:-52,z:-38,kind:"objective"},{x:28,z:32,kind:"objective"}],YA={name:XA,bounds:$A,positions:qA,strategicPoints:KA},jA="Panrea Lowlands",ZA=256,QA=[{x:107,z:38,team:"blue",faction:"ig"},{x:-95,z:-10,team:"blue",faction:"space marines"},{x:-51,z:-110,team:"red",faction:"necrons"},{x:38,z:78,team:"red",faction:"dark eldar"}],JA=[{x:108,z:-116,kind:"relic"},{x:60,z:-54,kind:"point"},{x:88,z:22,kind:"point"},{x:116,z:82,kind:"point"},{x:102,z:-34,kind:"point"},{x:44,z:110,kind:"point"},{x:14,z:64,kind:"point"},{x:-38,z:86,kind:"point"},{x:-118,z:-8,kind:"point"},{x:-104,z:30,kind:"point"},{x:-120,z:-84,kind:"point"},{x:-64,z:-122,kind:"point"},{x:-46,z:-78,kind:"point"},{x:18,z:-108,kind:"point"},{x:-98,z:116,kind:"relic"},{x:-118,z:76,kind:"point"},{x:26,z:18,kind:"point"},{x:-42,z:-22,kind:"point"}],ey={name:jA,bounds:ZA,positions:QA,strategicPoints:JA},ty="Paynes Retribution",ny=512,iy=[{x:129.99,z:-31.4,team:"blue",faction:"ig"},{x:103.54,z:-100.42,team:"blue",faction:"space marines"},{x:32.45,z:-126.9,team:"blue",faction:"eldar"},{x:-101.77,z:96.49,team:"red",faction:"dark eldar"},{x:-33.63,z:126.76,team:"red",faction:"sob"},{x:-130,z:31,team:"red",faction:"tau"}],ry=[{x:92,z:-120,kind:"point"},{x:50,z:-138,kind:"point"},{x:32,z:-104,kind:"point"},{x:12,z:-138,kind:"point"},{x:124,z:-94,kind:"point"},{x:86,z:-82,kind:"point"},{x:26,z:-4,kind:"point"},{x:2,z:-26,kind:"point"},{x:-2,z:26,kind:"point"},{x:-26,z:2,kind:"point"},{x:-60,z:54,kind:"relic"},{x:-52,z:-82,kind:"point"},{x:50,z:80,kind:"point"},{x:14,z:10,kind:"objective"},{x:-12,z:-14,kind:"objective"},{x:116,z:84,kind:"point"},{x:-122,z:-82,kind:"point"},{x:-142,z:-82,kind:"point"},{x:138,z:86,kind:"point"},{x:60,z:-54,kind:"relic"},{x:140,z:-8,kind:"point"},{x:106,z:-28,kind:"point"},{x:142,z:-48,kind:"point"},{x:-124,z:94,kind:"point"},{x:-92,z:120,kind:"point"},{x:-86,z:82,kind:"point"},{x:-50,z:138,kind:"point"},{x:-12,z:138,kind:"point"},{x:-32,z:104,kind:"point"},{x:-106,z:28,kind:"point"},{x:-140,z:8,kind:"point"},{x:-142,z:48,kind:"point"}],ay={name:ty,bounds:ny,positions:iy,strategicPoints:ry},oy="Kasyr Lutien",sy=512,ly=[{x:172,z:-147,team:"blue",faction:"ig"},{x:174,z:14,team:"blue",faction:"space marines"},{x:173,z:142,team:"blue",faction:"eldar"},{x:-171,z:144,team:"red",faction:"dark eldar"},{x:-174,z:-45,team:"red",faction:"sob"},{x:-174,z:-170,team:"red",faction:"tau"}],cy=[{x:208,z:-156,kind:"point"},{x:208,z:-2,kind:"point"},{x:206,z:146,kind:"point"},{x:-208,z:148,kind:"point"},{x:-208,z:10,kind:"point"},{x:-210,z:-162,kind:"point"},{x:92,z:-146,kind:"point"},{x:94,z:18,kind:"point"},{x:94,z:146,kind:"point"},{x:-96,z:146,kind:"point"},{x:-94,z:-48,kind:"point"},{x:-96,z:-178,kind:"point"},{x:234,z:-154,kind:"relic"},{x:236,z:148,kind:"relic"},{x:-16,z:-24,kind:"objective"},{x:2,z:170,kind:"objective"},{x:-2,z:-150,kind:"objective"},{x:-234,z:10,kind:"relic"},{x:-234,z:154,kind:"relic"},{x:236,z:-6,kind:"relic"},{x:-238,z:-156,kind:"relic"},{x:-178,z:-114,kind:"point"},{x:-176,z:-230,kind:"point"},{x:-176,z:36,kind:"point"},{x:-176,z:220,kind:"point"},{x:176,z:214,kind:"point"},{x:176,z:78,kind:"point"},{x:176,z:-72,kind:"point"},{x:178,z:-212,kind:"point"},{x:-154,z:-174,kind:"point"},{x:148,z:-146,kind:"point"},{x:-154,z:-48,kind:"point"},{x:154,z:16,kind:"point"},{x:-152,z:142,kind:"point"},{x:148,z:142,kind:"point"}],dy={name:oy,bounds:sy,positions:ly,strategicPoints:cy},uy="Thargorum",fy=256,py=[{x:-66.2,z:90.78,team:"blue",faction:"ig"},{x:-107.44,z:-.98,team:"blue",faction:"space marines"},{x:-65.97,z:-92.79,team:"blue",faction:"eldar"},{x:66.01,z:-90.4,team:"red",faction:"dark eldar"},{x:106.74,z:1.14,team:"red",faction:"sob"},{x:66.47,z:92.91,team:"red",faction:"tau"}],_y=[{x:0,z:0,kind:"objective"},{x:0,z:-114,kind:"objective"},{x:0,z:114,kind:"objective"},{x:42,z:-48,kind:"relic"},{x:-42,z:48,kind:"relic"},{x:106,z:72,kind:"point"},{x:104,z:120,kind:"point"},{x:26,z:114,kind:"point"},{x:-28,z:-114,kind:"point"},{x:-104,z:-120,kind:"point"},{x:-104,z:-72,kind:"point"},{x:-28,z:118,kind:"point"},{x:-26,z:68,kind:"point"},{x:-104,z:112,kind:"point"},{x:-108,z:42,kind:"point"},{x:-108,z:-46,kind:"point"},{x:-66,z:-2,kind:"point"},{x:26,z:-70,kind:"point"},{x:28,z:-118,kind:"point"},{x:106,z:-112,kind:"point"},{x:108,z:-44,kind:"point"},{x:108,z:44,kind:"point"},{x:64,z:0,kind:"point"}],my={name:uy,bounds:fy,positions:py,strategicPoints:_y},hy="Western Barrens",gy=512,vy=[{x:-97,z:-186,team:"blue",faction:"ig"},{x:13,z:-221,team:"blue",faction:"space marines"},{x:90,z:-145,team:"blue",faction:"eldar"},{x:80,z:148,team:"blue",faction:"sob"},{x:-105,z:158,team:"red",faction:"sob"},{x:0,z:-49,team:"red",faction:"tau"},{x:-6,z:-47,team:"red",faction:"chaos"}],by=[{x:-26,z:-212,kind:"point"},{x:94,z:-240,kind:"point"},{x:26,z:-170,kind:"point"},{x:94,z:-170,kind:"point"},{x:72,z:-104,kind:"point"},{x:114,z:-74,kind:"point"},{x:-10,z:-68,kind:"point"},{x:30,z:-16,kind:"point"},{x:-54,z:-24,kind:"point"},{x:-64,z:56,kind:"point"},{x:-120,z:-230,kind:"point"},{x:-72,z:-152,kind:"point"},{x:-118,z:-120,kind:"point"},{x:116,z:6,kind:"relic"},{x:-2,z:108,kind:"relic"},{x:4,z:56,kind:"objective"},{x:-120,z:210,kind:"point"},{x:-62,z:242,kind:"point"},{x:-68,z:180,kind:"point"},{x:-96,z:-54,kind:"relic"},{x:-112,z:44,kind:"objective"},{x:18,z:-118,kind:"objective"},{x:60,z:236,kind:"point"},{x:112,z:208,kind:"point"},{x:112,z:124,kind:"point"}],xy={name:hy,bounds:gy,positions:vy,strategicPoints:by},Sy="Demes Northlands",Ey=512,My=[{x:141,z:-232,team:"blue",faction:"ig"},{x:-121.52,z:219.75,team:"blue",faction:"space marines"},{x:55.83,z:223.59,team:"blue",faction:"eldar"},{x:217,z:188,team:"blue",faction:"sob"},{x:228.13,z:-21.88,team:"red",faction:"sob"},{x:-223,z:38,team:"red",faction:"tau"},{x:-208,z:-208,team:"red",faction:"chaos"},{x:-118,z:-227,team:"red",faction:"orks"}],Ty=[{x:122,z:54,kind:"relic"},{x:-52,z:102,kind:"relic"},{x:42,z:172,kind:"relic"},{x:22,z:-86,kind:"relic"},{x:68,z:-50,kind:"objective"},{x:-44,z:-82,kind:"objective"},{x:16,z:-8,kind:"objective"},{x:180,z:-248,kind:"point"},{x:204,z:-202,kind:"point"},{x:238,z:-146,kind:"point"},{x:202,z:-22,kind:"point"},{x:194,z:40,kind:"point"},{x:240,z:10,kind:"point"},{x:214,z:122,kind:"point"},{x:214,z:228,kind:"point"},{x:164,z:208,kind:"point"},{x:98,z:226,kind:"point"},{x:90,z:152,kind:"point"},{x:-28,z:196,kind:"point"},{x:-224,z:156,kind:"point"},{x:-152,z:190,kind:"point"},{x:-208,z:204,kind:"point"},{x:-166,z:80,kind:"point"},{x:-200,z:-12,kind:"point"},{x:-108,z:-8,kind:"point"},{x:-238,z:-152,kind:"point"},{x:-178,z:-142,kind:"point"},{x:-214,z:-90,kind:"point"},{x:-58,z:-224,kind:"point"},{x:-46,z:-166,kind:"point"},{x:-6,z:-224,kind:"point"},{x:186,z:-86,kind:"point"},{x:148,z:-22,kind:"point"},{x:8,z:-136,kind:"point"},{x:52,z:-176,kind:"point"},{x:140,z:-162,kind:"point"},{x:42,z:94,kind:"point"},{x:-124,z:-76,kind:"point"},{x:-46,z:24,kind:"point"}],Ay={name:Sy,bounds:Ey,positions:My,strategicPoints:Ty},yy="Forbidden Jungle",Ry=512,wy=[{x:-180,z:85,team:"blue",faction:"ig"},{x:-45,z:-199,team:"blue",faction:"space marines"},{x:180,z:-86,team:"blue",faction:"eldar"},{x:47,z:198,team:"blue",faction:"sob"},{x:-180,z:-86,team:"red",faction:"sob"},{x:46,z:-198,team:"red",faction:"tau"},{x:180,z:87,team:"red",faction:"chaos"},{x:-47,z:197,team:"red",faction:"orks"}],Cy=[{x:184,z:222,kind:"relic"},{x:-184,z:222,kind:"relic"},{x:-184,z:-220,kind:"relic"},{x:184,z:-222,kind:"relic"},{x:-8,z:-8,kind:"relic"},{x:26,z:-8,kind:"point"},{x:-8,z:-42,kind:"point"},{x:-42,z:-8,kind:"point"},{x:-8,z:26,kind:"point"},{x:134,z:236,kind:"point"},{x:222,z:176,kind:"point"},{x:222,z:-184,kind:"point"},{x:132,z:-232,kind:"point"},{x:-134,z:228,kind:"point"},{x:-222,z:176,kind:"point"},{x:-132,z:-230,kind:"point"},{x:-222,z:-184,kind:"point"},{x:136,z:74,kind:"point"},{x:212,z:56,kind:"point"},{x:182,z:134,kind:"point"},{x:136,z:-74,kind:"point"},{x:212,z:-54,kind:"point"},{x:182,z:-134,kind:"point"},{x:46,z:-150,kind:"point"},{x:28,z:-234,kind:"point"},{x:92,z:-192,kind:"point"},{x:-44,z:-150,kind:"point"},{x:-92,z:-188,kind:"point"},{x:-136,z:-74,kind:"point"},{x:-212,z:-54,kind:"point"},{x:-182,z:-134,kind:"point"},{x:-136,z:74,kind:"point"},{x:-212,z:56,kind:"point"},{x:-182,z:134,kind:"point"},{x:-48,z:150,kind:"point"},{x:-24,z:236,kind:"point"},{x:48,z:150,kind:"point"},{x:26,z:234,kind:"point"},{x:94,z:188,kind:"point"},{x:-22,z:-236,kind:"point"},{x:-90,z:190,kind:"point"}],Py={name:yy,bounds:Ry,positions:wy,strategicPoints:Cy},Ly="Jalaganda Lowlands",Iy=512,Dy=[{x:216,z:214,team:"blue",faction:"ig"},{x:142,z:193,team:"blue",faction:"space marines"},{x:147,z:-208,team:"blue",faction:"eldar"},{x:214,z:-214,team:"blue",faction:"sob"},{x:-94,z:219,team:"red",faction:"sob"},{x:-198,z:214,team:"red",faction:"tau"},{x:-224,z:-222,team:"red",faction:"chaos"},{x:-128,z:-220,team:"red",faction:"orks"}],Uy=[{x:-48,z:-2,kind:"point"},{x:-220,z:182,kind:"point"},{x:-172,z:182,kind:"point"},{x:-118,z:182,kind:"point"},{x:-100,z:-192,kind:"point"},{x:-248,z:-182,kind:"point"},{x:-204,z:-182,kind:"point"},{x:-102,z:112,kind:"point"},{x:-102,z:-112,kind:"point"},{x:-218,z:-112,kind:"point"},{x:-218,z:112,kind:"point"},{x:-120,z:72,kind:"relic"},{x:-202,z:-72,kind:"relic"},{x:-74,z:182,kind:"point"},{x:-150,z:-192,kind:"point"},{x:114,z:190,kind:"point"},{x:144,z:136,kind:"point"},{x:188,z:172,kind:"point"},{x:244,z:170,kind:"point"},{x:184,z:-176,kind:"point"},{x:242,z:-176,kind:"point"},{x:114,z:-198,kind:"point"},{x:140,z:-144,kind:"point"},{x:230,z:66,kind:"point"},{x:232,z:-80,kind:"point"},{x:116,z:-78,kind:"point"},{x:116,z:72,kind:"point"},{x:64,z:204,kind:"relic"},{x:70,z:-210,kind:"relic"},{x:78,z:0,kind:"point"},{x:10,z:0,kind:"relic"},{x:12,z:160,kind:"objective"},{x:12,z:-154,kind:"objective"},{x:-238,z:-2,kind:"objective"}],Ny={name:Ly,bounds:Iy,positions:Dy,strategicPoints:Uy},ky="Morriah Coast",Fy=512,Oy=[{x:18,z:134,team:"blue",faction:"ig"},{x:-67,z:-199,team:"blue",faction:"space marines"},{x:-218,z:-27,team:"blue",faction:"eldar"},{x:-209,z:190,team:"blue",faction:"sob"},{x:143,z:153,team:"red",faction:"sob"},{x:193,z:30,team:"red",faction:"tau"},{x:206,z:-222,team:"red",faction:"chaos"},{x:37,z:-154.89,team:"red",faction:"orks"}],zy=[{x:204,z:-192,kind:"point"},{x:234,z:-102,kind:"point"},{x:188,z:72,kind:"point"},{x:222,z:-16,kind:"point"},{x:122,z:168,kind:"point"},{x:204,z:234,kind:"point"},{x:56,z:130,kind:"point"},{x:20,z:198,kind:"point"},{x:-242,z:178,kind:"point"},{x:-238,z:100,kind:"point"},{x:-218,z:18,kind:"point"},{x:-192,z:-86,kind:"point"},{x:-16,z:-234,kind:"point"},{x:-106,z:-196,kind:"point"},{x:82,z:-168,kind:"point"},{x:66,z:-220,kind:"point"},{x:130,z:-166,kind:"relic"},{x:180,z:-98,kind:"point"},{x:-132,z:-90,kind:"point"},{x:44,z:-42,kind:"point"},{x:-104,z:140,kind:"point"},{x:-78,z:-30,kind:"relic"},{x:48,z:46,kind:"relic"},{x:96,z:126,kind:"point"},{x:108,z:-94,kind:"objective"},{x:-34,z:-94,kind:"objective"},{x:-98,z:68,kind:"objective"},{x:234,z:-160,kind:"point"},{x:122,z:-228,kind:"point"},{x:-66,z:-238,kind:"point"},{x:-162,z:-144,kind:"point"},{x:-160,z:236,kind:"point"},{x:-82,z:190,kind:"point"},{x:136,z:232,kind:"point"},{x:234,z:90,kind:"point"},{x:134,z:44,kind:"point"},{x:-140,z:174,kind:"relic"}],By={name:ky,bounds:Fy,positions:Oy,strategicPoints:zy},Gy="Rhean Jungle",Hy=512,Vy=[{x:-214,z:-37,team:"blue",faction:"ig"},{x:49.5,z:-216.11,team:"blue",faction:"space marines"},{x:-43,z:218,team:"blue",faction:"eldar"},{x:-206,z:178,team:"blue",faction:"sob"},{x:-183,z:-191,team:"red",faction:"sob"},{x:211,z:-18,team:"red",faction:"tau"},{x:203.04,z:172.66,team:"red",faction:"chaos"},{x:184.84,z:-182.62,team:"red",faction:"orks"}],Wy=[{x:156,z:-240,kind:"point"},{x:240,z:-158,kind:"point"},{x:124,z:-138,kind:"point"},{x:-16,z:-238,kind:"point"},{x:96,z:-204,kind:"point"},{x:12,z:-134,kind:"point"},{x:-248,z:-166,kind:"point"},{x:-134,z:-214,kind:"point"},{x:-154,z:-100,kind:"point"},{x:-216,z:-64,kind:"point"},{x:-214,z:70,kind:"point"},{x:-136,z:106,kind:"point"},{x:-178,z:246,kind:"point"},{x:-216,z:134,kind:"point"},{x:-92,z:200,kind:"point"},{x:28,z:230,kind:"point"},{x:-8,z:122,kind:"point"},{x:240,z:-38,kind:"point"},{x:224,z:40,kind:"point"},{x:92,z:4,kind:"point"},{x:152,z:240,kind:"point"},{x:236,z:148,kind:"point"},{x:124,z:130,kind:"point"},{x:-78,z:-142,kind:"relic"},{x:30,z:-6,kind:"relic"},{x:-174,z:-4,kind:"point"},{x:-8,z:54,kind:"relic"},{x:-52,z:-54,kind:"point"},{x:-94,z:22,kind:"relic"}],Xy={name:Gy,bounds:Hy,positions:Vy,strategicPoints:Wy},Aa={arena:d1,"6p_alvarus":v1,mortalis:Sl,"6p_mortalis":Sl,"4p_doom_spiral":w1,"4p_ariel_highlands":J1,"4p_into_the_breach":D1,"6p_parmenie":O1,"6p_vandea_coast":V1,"8p_burial_grounds":K1,"8p_oasis_of_sharr":rA,"2p_blood_river":cA,"2p_fallen_city":_A,"2p_fata_morgana":bA,"2p_meeting_of_minds":TA,"2p_outer_reaches":CA,"2p_shrine_of_excellion":UA,"2p_titan_fall":zA,"4p_biffys_peril":WA,"4p_gurmuns_pass":YA,"4p_panrea_lowlands":ey,"6p_paynes_retribution":ay,"6p_kasyr_lutien":dy,"6p_thargorum":my,"6p_western_barrens":xy,"8p_demes_northlands":Ay,"8p_forbidden_jungle":Py,"8p_jalaganda_lowlands":Ny,"8p_morriah_coast":By,"8p_rhean_jungle":Xy};function pr(e){if(e==="arena")return Aa.arena;const t=(String(e||"").split("/").pop()||"").replace(/\.sgb$/i,"");return Aa[t]||Aa.arena}function Nw(e){return pr(e).positions.map(t=>({x:t.x,z:t.z,team:t.team}))}function kw(e){return pr(e).positions.map(t=>t.faction)}function $y(e){return pr(e).bounds||256}function Fw(e){const t=pr(e);if(Array.isArray(t.strategicPoints)&&t.strategicPoints.length)return t.strategicPoints.map(i=>({x:i.x,z:i.z,kind:i.kind==="relic"?"relic":i.kind==="objective"?"objective":"point"}));const n=(t.centerPoints||[]).map(([i,r])=>({x:i,z:r,kind:"point"}));if(t.ringPerPosition)for(const i of t.positions){for(const[r,a]of t.ringOffsets||[])n.push({x:i.x+r,z:i.z+a,kind:"point"});if(t.relicDistance){const r=i.z>=0?-1:1;n.push({x:i.x,z:i.z+r*t.relicDistance,kind:"relic"})}}return n}function Ow(e,t,n){const i=pr(e).positions.find(r=>r.team===t&&r.faction===n);return i?{x:i.x,z:i.z}:null}const pd=6,_d=800,qy=55,zw=315*Math.PI/180,Bw=50*Math.PI/180,Ky=1.0012;function Gw(e,t,n=pd,i=_d){const r=e*Math.pow(Ky,-t);return Math.max(n,Math.min(i,r))}const Yy=["orbit","fps","third"];function Oi(){return Nt==="fps"||Nt==="third"}const jy=1.6,El=.6,ya=10,Zy=[.331,-.108,-.994],Qy=.068,Jy=.259,eR=-.552,tR=1,At=new xe(...Zy),yt=new Xn(Jy,Qy,eR),sr=new Bt;let Yn=tR;function _r(){sr.setFromEuler(yt)}_r();const vo="grimcraftFpsGunPose";try{if(typeof localStorage<"u"){const e=JSON.parse(localStorage.getItem(vo)||"null");e&&(Array.isArray(e.pos)&&At.fromArray(e.pos),Array.isArray(e.rot)&&yt.set(e.rot[0],e.rot[1],e.rot[2]),Number.isFinite(e.scale)&&(Yn=e.scale),_r())}}catch{}function nR(e,t,n){e&&At.set(e[0],e[1],e[2]),t&&yt.set(t[0],t[1],t[2]),n!==void 0&&(Yn=n),_r()}const Ml=.05,Wr=.5;let Nt="orbit";function bo(){return Nt}function zi(e,t){const n=t||[];for(const i of n){const r=e&&e.get?e.get(i,"squad"):null;if(!(!r||!Array.isArray(r.soldiers)))for(const a of r.soldiers){if(!a||e.has&&!e.has(a,"soldier"))continue;const o=e.get(a,"mesh"),s=o&&o.root&&o.root.position;if(!s)continue;const l=r.facing||{x:0,z:1};return{soldierId:a,squadId:i,squad:r,pos:s,facing:l}}}return null}function md(e,t){const n=Math.hypot(e,t)||1;return Math.atan2(-t/n,-e/n)}function iR(){if(!Oi()||!ae)return null;const e=zi(xt,di);if(!e)return null;const t=Math.sin(ae.beta);let n=-Math.cos(ae.alpha)*t,i=-Math.sin(ae.alpha)*t;const r=Math.hypot(n,i);if(r<1e-6){const a=Math.hypot(e.facing.x,e.facing.z)||1;n=e.facing.x/a,i=e.facing.z/a}else n/=r,i/=r;return{squadId:e.squadId,soldierId:e.soldierId,dx:n,dz:i}}function rR(e,t,n,i,r,a,o){const s=e-n,l=t-i,d=s*r+l*a,f=Math.abs(s*-a+l*r);if(d<=-2||d>=30||f>=2.2)return null;const c=d+2.5,u=(o%2===0?1:-1)*Math.ceil(o/2)*1.6;return[e-r*c+-a*u,t-a*c+r*u]}function aR(e,t,n,i){return n&&i&&Number.isFinite(i.width)&&Number.isFinite(i.height)?{x:(i.left||0)+i.width/2,y:(i.top||0)+i.height/2}:{x:e,y:t}}function oR(e,t,n,i){var s;if(!t)return null;const r=t.squadEntityId!==void 0?t.squadEntityId:t.soldierEntityId!==void 0?(s=e.get(t.soldierEntityId,"soldier"))==null?void 0:s.squadId:void 0;if(r===void 0||r===n)return null;const a=e.get?e.get(r,"squad"):null;if(!a||a.team===i)return null;const o=t.soldierEntityId!==void 0&&e.has&&e.has(t.soldierEntityId,"soldier")?t.soldierEntityId:null;return{sid:r,targetSoldierId:o}}let Kt=!1;const hd=.6,gd=1.4;function sR(){return Kt}function lR(){return bo()!=="fps"?!1:(Kt=!Kt,bd(),Ii(),Di(),Kt)}function xo(){return{pos:At.toArray().map(e=>+e.toFixed(3)),rot:[yt.x,yt.y,yt.z].map(e=>+e.toFixed(3)),scale:+Yn.toFixed(3)}}function So(){try{typeof localStorage<"u"&&localStorage.setItem(vo,JSON.stringify(xo()))}catch{}}function cR(){const e=JSON.stringify(xo());try{typeof navigator<"u"&&navigator.clipboard&&navigator.clipboard.writeText(e).catch(()=>{})}catch{}return console.log(`[gun-pose] ${e} — saved to localStorage; hardcode as FPS_GUN_POS / euler defaults`),So(),e}function Ii(){if(typeof document>"u"||!document.getElementById)return;const e=document.getElementById("gunPoseTip");if(!e)return;if(!Kt){e.style.display="none";return}const t=At,n=yt;e.style.display="block",e.textContent=`GUN pos ${t.x.toFixed(2)} ${t.y.toFixed(2)} ${t.z.toFixed(2)} | rot ${n.x.toFixed(2)} ${n.y.toFixed(2)} ${n.z.toFixed(2)} — I/K/J/L + U/O move, Shift+… rotate, C copy, P exit`}const Eo=[["gunPosX","gunPosXv",()=>At.x,e=>{At.x=e},e=>e.toFixed(2)],["gunPosY","gunPosYv",()=>At.y,e=>{At.y=e},e=>e.toFixed(2)],["gunPosZ","gunPosZv",()=>At.z,e=>{At.z=e},e=>e.toFixed(2)],["gunRotX","gunRotXv",()=>ht.radToDeg(yt.x),e=>{yt.x=ht.degToRad(e)},e=>`${e.toFixed(0)}°`],["gunRotY","gunRotYv",()=>ht.radToDeg(yt.y),e=>{yt.y=ht.degToRad(e)},e=>`${e.toFixed(0)}°`],["gunRotZ","gunRotZv",()=>ht.radToDeg(yt.z),e=>{yt.z=ht.degToRad(e)},e=>`${e.toFixed(0)}°`],["gunScale","gunScalev",()=>Yn,e=>{Yn=e},e=>`${Math.round(e*100)}%`]];function Mo(){return typeof document>"u"||!document.getElementById?null:document}function dR(){_r(),ut&&(ut.position.copy(At),ut.quaternion.copy(sr),ut.scale.setScalar(Yn))}function Di(){const e=Mo();if(!e)return;const t=e.getElementById("gunPosePanel");if(t&&(t.style.display=Kt?"block":"none",!!Kt))for(const[n,i,r,,a]of Eo){const o=e.getElementById(n),s=e.getElementById(i);!o||!s||(e.activeElement!==o&&(o.value=r()),s.textContent=a(r()))}}function vd(){const e=Mo();if(!e)return!1;let t=!1;for(const[n,,,i]of Eo){const r=e.getElementById(n);if(!r||r.value===""||r.value===void 0)continue;const a=Number(r.value);Number.isFinite(a)&&(i(a),t=!0)}return t?(dR(),So(),Ii(),Di(),!0):!1}let Tl=!1;function bd(){const e=Mo();if(!e||Tl||!e.getElementById("gunPosePanel"))return!1;let n=!1;for(const[i]of Eo){const r=e.getElementById(i);!r||typeof r.addEventListener!="function"||(r.addEventListener("input",vd),n=!0)}return n?(Tl=!0,!0):!1}function xd(e,t){if(!Kt||Nt!=="fps"||!ae)return!1;const n=l=>t&&t[l],i=n("ShiftLeft")||n("ShiftRight"),r=hd*(e||0),a=gd*(e||0);let o=!1;const s=l=>{l(),o=!0};return i?(n("KeyI")&&s(()=>{yt.x-=a}),n("KeyK")&&s(()=>{yt.x+=a}),n("KeyJ")&&s(()=>{yt.y+=a}),n("KeyL")&&s(()=>{yt.y-=a}),n("KeyU")&&s(()=>{yt.z+=a}),n("KeyO")&&s(()=>{yt.z-=a})):(n("KeyI")&&s(()=>{At.y+=r}),n("KeyK")&&s(()=>{At.y-=r}),n("KeyJ")&&s(()=>{At.x-=r}),n("KeyL")&&s(()=>{At.x+=r}),n("KeyU")&&s(()=>{At.z-=r}),n("KeyO")&&s(()=>{At.z+=r})),o&&(_r(),ut&&(ut.position.copy(At),ut.quaternion.copy(sr),ut.scale.setScalar(Yn)),So(),Ii(),Di()),!0}function Sd(e){if(e==="fps"||e==="third"){const t=zi(xt,di);return t&&(Md(),ae&&(ae.alpha=md(t.facing.x,t.facing.z)),Nt=e,e==="third"&&Ui(),e!=="fps"&&Kt&&(Kt=!1,Ii(),Di()),lr()),Nt}return Nt="orbit",Kt=!1,Ii(),Di(),Ui(),ae&&ae.near!==Wr&&(ae.near=Wr,ae.updateProjectionMatrix()),lr(),Nt}function uR(){const e=["orbit","fps","third"],t=e[(e.indexOf(bo())+1)%e.length],n=Sd(t);if(typeof document>"u")return n;if(Oi())try{const i=Vt&&Vt.requestPointerLock&&Vt.requestPointerLock();i&&i.catch&&i.catch(()=>{})}catch{}else try{document.pointerLockElement&&document.exitPointerLock()}catch{}return n}let ut=null,Za=null;const Ed="models/ig/infantry/guardsmen_lasgun_mesh.glb";let un=null,Ra=null,To=!1;function Md(){return un?Promise.resolve(un):(Ra||(Ra=(async()=>{try{const[{loadGltf:e},{modelUrl:t}]=await Promise.all([wa(()=>Promise.resolve().then(()=>Kv),void 0),wa(()=>Promise.resolve().then(()=>A0),void 0)]),n=await e(t(Ed));un=Td(n==null?void 0:n.scene)||null}catch{un=null}return un})()),Ra)}function Td(e){if(!e)return e;const t=[];e.traverse(n=>{n.isSkinnedMesh&&t.push(n)});for(const n of t){const i=new ft(n.geometry,n.material);i.name=n.name,i.position.copy(n.position),i.quaternion.copy(n.quaternion),i.scale.copy(n.scale),n.parent&&(n.parent.add(i),n.parent.remove(n))}return e}function fR(e){return un=e||null,un}const pR=["guardsmen_lasgun","guardsmen_grenade_launcher","guardsmen_plasma_pistol","gun_root","gb","gr"],_R=/gun|lasgun|grenade|plasma|pistol|blaster|flayer|shoota|choppa/i;function Al(e){let t=e;for(;t;){if(!t.visible)return!1;t=t.parent}return!0}function mR(e){const t=[],n=[];return e.traverse(i=>{!i||!i.isMesh&&!i.isGroup||(pR.includes(i.name)?t.push(i):i.isMesh&&_R.test(i.name)&&n.push(i))}),t.find(Al)||t[0]||n.find(Al)||n[0]||null}const yl=new Bt,Rl=new Bt;function Ad(e,t){if(Ui(),!e)return!1;if(To=!!un,un)ut=un.clone(!0),ut.quaternion.copy(sr);else{if(!t)return!1;const n=mR(t);if(!n)return!1;n.getWorldQuaternion(yl),Rl.copy(e.quaternion).invert(),ut=n.clone(!0),ut.quaternion.copy(Rl.multiply(yl).multiply(sr))}return ut.position.copy(At),ut.scale.setScalar(Yn),ut.visible=!0,ut.traverse(n=>{n.visible=!0,n.userData.pickable=!1}),e.add(ut),!0}function yd(e){return!!ut&&!!e&&ut.parent===e}const Sr=new sc;function hR(e){const t=e||new xe;return!ut||!ae||(Sr.setFromObject(ut),Sr.isEmpty())?null:(Sr.getCenter(t),t.z=Sr.min.z,t)}function Ui(){ut&&ut.parent&&ut.parent.remove(ut),ut=null,Za=null,To=!1}function lr(){if(typeof document>"u"||!document.getElementById)return;const e=Oi(),t=document.getElementById("camera-fps-btn");t&&(t.textContent=Nt==="third"?"◉ THIRD-PERSON: ON":e?"◉ FIRST-PERSON: ON":"◉ FIRST-PERSON: OFF",t.classList.toggle("active",e));const n=document.getElementById("fps-crosshair");n&&(n.style.display=e?"block":"none")}const Rd=.0028,wd=.0022,Cd=.05,Pd=2.6;function Ld(e,t){return!Oi()||!ae?!1:(ae.alpha+=(e||0)*Rd,ae.beta=Math.max(Cd,Math.min(Pd,ae.beta-(t||0)*wd)),!0)}function gR(e,t){return typeof document<"u"&&!document.pointerLockElement?!1:Ld(e,t)}const Qa=7,vR=2.5,bR=.6;function xR(e,t){if(!Oi()||!ae)return!1;const n=zi(xt,di);if(!n)return!1;if(Kt)return xd(e,t);const i=w=>t&&t[w],r=-ae.alpha-Math.PI/2,a=Math.sin(r),o=Math.cos(r),s=-Math.cos(r),l=Math.sin(r);let d=0,f=0;(i("KeyW")||i("ArrowUp")||i("KeyI"))&&(d+=a,f+=o),(i("KeyS")||i("ArrowDown")||i("KeyK"))&&(d-=a,f-=o),(i("KeyD")||i("ArrowRight")||i("KeyL"))&&(d+=s,f+=l),(i("KeyA")||i("ArrowLeft")||i("KeyJ"))&&(d-=s,f-=l);const c=n.squad,u=Math.hypot(d,f);if(!u)return c.moveOrder&&c.moveOrder._fpsDrive&&(c.moveOrder=null,c._fpsDriveAngle=void 0,c.stopped=!0),!0;d/=u,f/=u;const p=c.position,b=c.moveOrder,A=b?Math.hypot(b.x-p.x,b.z-p.z):1/0,m=c._fpsDriveAngle,_=Math.atan2(f,d),R=m===void 0||Math.abs(Math.atan2(Math.sin(_-m),Math.cos(_-m)))>bR;if(!b||A<vR||R){const w=new xe(p.x+d*Qa,0,p.z+f*Qa);w._fpsDrive=!0,c.moveOrder=w,c._fpsDriveAngle=_}return c.stopped=!1,c.flyOrder=null,c.forcedTarget=null,c.forcedSoldierId=null,!0}function Id(){if(Nt!=="fps"||!ae)return!1;const e=zi(xt,di);if(!e)return Nt="orbit",Ui(),lr(),!1;if(ae.near!==Ml&&(ae.near=Ml,ae.updateProjectionMatrix()),e.soldierId!==Za||!yd(ae)||un&&!To){const l=xt.get(e.soldierId,"mesh");l&&l.root&&Ad(ae,l.root),Za=e.soldierId}const t=Math.hypot(e.facing.x,e.facing.z)||1,n=e.facing.x/t,i=e.facing.z/t,r=new xe(e.pos.x+n*El,e.pos.y+jy,e.pos.z+i*El),a=Math.sin(ae.beta),o=Math.cos(ae.beta),s=new xe(r.x-Math.cos(ae.alpha)*a*ya,r.y-o*ya,r.z-Math.sin(ae.alpha)*a*ya);return ae.position.copy(r),ae.lookAt(s),!0}const Ur=6.5,Dd=1.5,Nr=8,Ud=3,ti=new xe,wl=new xe;function Nd(){if(Nt!=="third"||!ae)return!1;const e=zi(xt,di);if(!e)return Nt="orbit",Ui(),lr(),!1;ae.near!==Wr&&(ae.near=Wr,ae.updateProjectionMatrix());const t=Math.sin(ae.beta),n=-Math.cos(ae.alpha)*t,i=-Math.cos(ae.beta),r=-Math.sin(ae.alpha)*t;return ti.set(e.pos.x,e.pos.y+Dd,e.pos.z),ae.position.set(ti.x-n*Ur,ti.y-i*Ur,ti.z-r*Ur),wl.set(ti.x+n*Nr,ti.y+i*Nr+Ud,ti.z+r*Nr),ae.lookAt(wl),!0}const Hw=Object.freeze(Object.defineProperty({__proto__:null,CAMERA_MODES:Yy,FPS_BETA_MAX:Pd,FPS_BETA_MIN:Cd,FPS_DRIVE_STEP:Qa,FPS_LOOK_SENS:Rd,FPS_PITCH_SENS:wd,GUN_EDIT_MOVE:hd,GUN_EDIT_TURN:gd,GUN_POSE_STORAGE_KEY:vo,LASGUN_MODEL_PATH:Ed,THIRD_AIM_LIFT:Ud,THIRD_DIST:Ur,THIRD_HEIGHT:Dd,THIRD_LOOK_AHEAD:Nr,_setGunPoseForTests:nR,_setLasgunTemplateForTests:fR,alphaForFacing:md,applyLookDelta:Ld,attachViewmodel:Ad,copyGunPose:cR,detachViewmodel:Ui,fpsAimPoint:aR,fpsLook:gR,fpsShotTarget:oR,getCameraMode:bo,getRideInfo:iR,getViewmodelMuzzleWorldPos:hR,gunPoseSnapshot:xo,hasViewmodel:yd,initGunPosePanel:bd,isGunEditMode:sR,isShooterMode:Oi,preloadLasgunViewmodel:Md,readGunPosePanel:vd,resolveFpsTarget:zi,setCameraMode:Sd,staticizeViewmodelTemplate:Td,syncCameraFpsButton:lr,syncGunPosePanel:Di,syncGunPoseTip:Ii,tickFirstPerson:xR,tickGunEdit:xd,toggleCameraFps:uR,toggleGunEditMode:lR,updateFirstPersonCamera:Id,updateThirdPersonCamera:Nd,yieldSlotBehind:rR},Symbol.toStringTag,{value:"Module"})),SR={construction:{minX:-7.7,maxX:7.7,minZ:-8.4,maxZ:8.2},completed:{minX:-7.1,maxX:7.1,minZ:-8.4,maxZ:8.2}},ER={construction:{minX:-4.8,maxX:5.1,minZ:-5.2,maxZ:4.8},completed:{minX:-4.5,maxX:5.1,minZ:-5.2,maxZ:4.8},selection:{construction:{minX:-3.3,maxX:3.3,minZ:-3.2,maxZ:3.2},completed:{minX:-4.5,maxX:4.3,minZ:-4.4,maxZ:4.5}}},MR={construction:{minX:-7.7,maxX:7.7,minZ:-5.4,maxZ:6.6},completed:{minX:-6.4,maxX:6.4,minZ:-5.4,maxZ:6.6},selection:{construction:{minX:-6.2,maxX:6.2,minZ:-4.8,maxZ:4.8},completed:{minX:-6.4,maxX:6.4,minZ:-5.4,maxZ:6.6}}},TR={construction:{minX:-4.8,maxX:4.8,minZ:-3.2,maxZ:3.2},completed:{minX:-2.3,maxX:2.3,minZ:-3.1,maxZ:3.2},selection:{construction:{minX:-3.3,maxX:3.3,minZ:-3.2,maxZ:3.2},completed:{minX:-2.3,maxX:2.3,minZ:-3.1,maxZ:3.2}}},AR={construction:{minX:-4.5,maxX:2,minZ:-4.5,maxZ:5.2},completed:{minX:-4.5,maxX:2,minZ:-4,maxZ:4.8},selection:{construction:{minX:-2.3,maxX:1,minZ:-3,maxZ:3.7},completed:{minX:-2,maxX:.7,minZ:-2.8,maxZ:3.5}}},yR={construction:{minX:-4.8,maxX:5.1,minZ:-5.4,maxZ:5.6},completed:{minX:-4.3,maxX:5.1,minZ:-5.4,maxZ:5.6},selection:{construction:{minX:-3.3,maxX:3.3,minZ:-3.2,maxZ:3.2},completed:{minX:-3.8,maxX:3.8,minZ:-4,maxZ:4}}},RR={construction:{minX:-7.9,maxX:8,minZ:-8.8,maxZ:9.2},completed:{minX:-7,maxX:8,minZ:-7.3,maxZ:7.6},selection:{construction:{minX:-7.9,maxX:7.9,minZ:-7.7,maxZ:7.7},completed:{minX:-7,maxX:8,minZ:-7.3,maxZ:7.6}}},wR={construction:{minX:-4.8,maxX:4.8,minZ:-3.8,maxZ:3.2},completed:{minX:-4.7,maxX:3.2,minZ:-3.8,maxZ:2.9},selection:{construction:{minX:-3.3,maxX:3.3,minZ:-3.2,maxZ:3.2},completed:{minX:-4.3,maxX:2.7,minZ:-2.7,maxZ:2.7}}},CR={hq:SR,infantry_command:ER,mechanized:MR,listening_post:TR,plasma_generator:AR,tactica_control:yR,mars_pattern:RR,turret:wR},kd={hq:5,barracks:3.5,infantry_command:3.5,mechanized:2.5},Fd={tower:2.5,turret:2.5,towerBase:2.25,gunTurret:2.5,thermo_generator:3.5,thermoGen:3.5,plasma_generator:3.5,tactica_control:3.5,mars_pattern:3.5,mines:2.5},Od=8,PR=.5,Cl=1.35,LR=2.2,Ao=CR;function yo(e=""){return e==="hq-anim"?"hq":e==="barracks"?"infantry_command":e}function Vw(e){return e.faction==="ig"&&!!Ao[yo(e.type)]}function zd(e,t=!!(e.constructing||e.pendingWorker)){const n=e.faction==="ig"?Ao[yo(e.type)]:null;if(n)return n[t?"construction":"completed"];const r={...kd,...Fd,airfield:Od}[e.type||""]??3.5;return{minX:-r,maxX:r,minZ:-r,maxZ:r}}function Bd(e,t){var a,o;const n=zd(e,t),i=((a=e.position)==null?void 0:a.x)||0,r=((o=e.position)==null?void 0:o.z)||0;return{minX:i+n.minX,maxX:i+n.maxX,minZ:r+n.minZ,maxZ:r+n.maxZ}}function Ww(e,t=!!(e.constructing||e.pendingWorker)){var i;const n=e.faction==="ig"?Ao[yo(e.type)]:null;return((i=n==null?void 0:n.selection)==null?void 0:i[t?"construction":"completed"])||zd(e,t)}function IR(e,t,n=0){return e.x>t.minX-n&&e.x<t.maxX+n&&e.z>t.minZ-n&&e.z<t.maxZ+n}function Xw(e,t){const n=Bd(t,!0);if(IR(e,n,PR+.15))return!1;const i=Math.max(n.minX-e.x,0,e.x-n.maxX),r=Math.max(n.minZ-e.z,0,e.z-n.maxZ);return Math.hypot(i,r)<=LR}function $w(e,t){const n=Bd(e,!0),i=(o,s,l)=>Math.max(s,Math.min(l,o)),r={x:i(t.x,n.minX+.6,n.maxX-.6),z:n.minZ-Cl},a={x:n.maxX+Cl,z:i(t.z,n.minZ+.6,n.maxZ-.6)};return Math.hypot(t.x-r.x,t.z-r.z)<=Math.hypot(t.x-a.x,t.z-a.z)?r:a}let Vt=document.getElementById("renderCanvas"),dn,Fe,ae;const DR=256;function UR(){const e=typeof window<"u"&&window._currentMapKey||"arena";return $y(e)}let jn="blue";function NR(e){(e==="blue"||e==="red")&&(jn=e)}let Xr=!1;function kR(e){Xr=!!e}function cr(e,t){var i;const n=t!=null?xt==null?void 0:xt.get(t,"computer"):null;return n&&(!n.automatic||!Xr&&(e!==jn||n.faction!==ci))||t!=null&&typeof window<"u"&&window._multiplayerMode&&window._networkSchema===2&&((i=xt==null?void 0:xt.get(t,"networkOwner"))==null?void 0:i.id)!==window._networkPlayerId||QT(typeof window<"u"&&window._currentMapKey||"arena")||e!=="blue"&&e!=="red"?!1:e===jn||Xr}const FR=13,OR={hq:300,barracks:150,infantry_command:150,squad:100,builder:80,reinforce:20,listeningPost:60,tower:120,thermoGen:80,towerBase:80,apc:180,mechanized:180,grenadeUpgrade:30,plasmaUpgrade:20,airfield:200,jet:220,gunTurret:100,listening_post:60,plasma_generator:80,tactica_control:120,mars_pattern:150,thermo_generator:80,turret:100,mines:50,desecrated_stronghold:300,chaos_temple:150,armoury:150,machine_pit:180,sacrificial_circle:120,greater_sacrificial_circle:200,thermo_plasma_generator:120,land_mine:40,command_hq:300,machine_cult:180,progenitor_temple:120,orbital_relay:200,monolith:300,obelisk:100,thermoplasma_generator:120,summoning_core:150,forbidden_archive:150,greater_summoning_core:300,energy_core:80,settlement:300,da_boyz_hut:150,generator:80,waagh_banner:100,pile_o_guns:120,mek_shop:180,bigger_generator:120,webway_assembly:300,aspect_portal:150,warp_generator:80,webway_gate:200,soul_shrine:120,support_portal:180,advanced_warp_generator:120,support_platform:100,tau_hq:300,tau_barracks:150,tau_listening_post:60,tau_plasma_generator:80,tau_kroot_nest:100,tau_research:150,tau_vehicle_building:180,tau_thermoplasma_generator:120,tau_shrine_of_mont_ka:120,tau_shrine_of_kauyon:120,tau_shrine_of_purpose:120},zR={squad:3,builder:2,jet:12};let Gd=!1;function BR(e){Gd=e}const GR={blue:{diffuse:new ye(0,.4,1),emissive:new ye(0,.2,.8),projectile:new ye(.3,.7,1)},red:{diffuse:new ye(1,.1,0),emissive:new ye(.8,0,0),projectile:new ye(1,.3,.1)},builder:{diffuse:new ye(1,.8,0),emissive:new ye(.5,.3,0),projectile:new ye(1,.8,0)}},HR=[[0,0],[-2.2,-2.2],[0,-2.2],[2.2,-2.2],[-2.2,0],[2.2,0],[-2.2,2.2],[0,2.2],[2.2,2.2],[0,-4.4],[-2.2,-4.4],[2.2,-4.4],[0,4.4]].map(([n,i])=>({x:n,y:0,z:i}));let Ja=1,kr=2.8,Wn=!1;const Ro=[],VR=14,WR=10,XR=38,$R=10,qR=9,KR=8,YR=10,jR=3;let xt;function ZR(e){xt=e}const Hd=6,Vd=10,QR=bc;function Wd(e=xt){return e?e.query("building").filter(t=>{const n=e.get(t,"building");return n&&n.team===jn&&cr(n.team,t)&&(n.type==="hq"||n.type==="hq-anim")&&!n.constructing&&(!!e.get(t,"networkOwner")||n.faction===ci)}).length:0}function Xd(e){return e==="thermoGen"||/generator|energy_core/.test(e||"")}function $d(e=xt){if(!e)return new Set;const t=Hd*Wd(e);if(t<=0)return new Set;const n=e.query("structure").filter(i=>{const r=e.get(i,"structure");return r&&r.team===jn&&cr(r.team,i)&&!r.constructing&&!r.pendingWorker&&Xd(r.type)}).sort((i,r)=>i-r).slice(0,t);return new Set(n)}function JR(e=xt){var t;return e?typeof window<"u"&&window._multiplayerMode&&Number.isFinite((t=e._networkEconomy)==null?void 0:t.powerRate)?e._networkEconomy.powerRate:$d(e).size*Vd:0}function e2(e=xt){var i;if(!e)return 0;if(typeof window<"u"&&window._multiplayerMode&&Number.isFinite((i=e._networkEconomy)==null?void 0:i.requisitionRate))return e._networkEconomy.requisitionRate;const t=e.query("building").filter(r=>{const a=e.get(r,"building");return a&&a.team===jn&&cr(a.team,r)&&a.type==="hq"&&!a.constructing&&(!!e.get(r,"networkOwner")||a.faction===ci)}).length;let n=0;return e.query("strategicPoint").forEach(r=>{const a=e.get(r,"strategicPoint");a&&a.owner===jn&&cr(a.owner,r)&&(n+=S0(a))}),t*x0+n}let wo=xc().requisition,qd=xc().energy,Kd=0,Yd=Date.now(),jd=!1,Zd=!1;const t2={baseReqT:0,aiT:0};function Qd(e){wo=e}function n2(e,t){Qd(Math.min(9999,wo+t))}function i2(e){qd=e}function r2(e){Kd=e}function a2(e){jd=e}function o2(e){Zd=!!e}function s2(e){Yd=e}let Jr=new Set;function l2(e){Jr=e}function c2(e){Jr.add(e)}function d2(){Jr.clear()}let di=[];function u2(e){di=e}let Jd=[];function f2(e){Jd=e}let eu=null;function p2(e){eu=e}let tu=null;function _2(e){tu=e}let nu=null;function m2(e){nu=e}let iu=null;function h2(e){iu=e}let ru="ranged";const $r=[];function au(e){return $r.push(e),e}function ou(e){const t=$r.indexOf(e);t>=0&&$r.splice(t,1)}function g2(){$r.slice().forEach(e=>{try{e()}catch(t){console.warn("[frame-callback]",t)}})}let su=0;function v2(e){su=e}function lu(){return su}let Fr=null;function b2(e){var r;if(eo(),!xt.get(e,"soldier"))return;const n=xt.get(e,"mesh");if(!((r=n==null?void 0:n.root)!=null&&r._selMat))return;let i=0;Fr=au(()=>{var o;i+=lu();const a=.5+.5*Math.sin(i*12);(o=n.root)!=null&&o._selMat&&(n.root._selMat.opacity=a),xt.has(e,"soldier")||eo()})}function eo(){Fr&&(ou(Fr),Fr=null)}let cu=null;function x2(e){cu=e}let Mi=!0,ai=3;function Co(){Fe._gridMicroMesh&&(Fe._gridMicroMesh.visible=Mi&&ai===1),Fe._gridZoomMesh&&(Fe._gridZoomMesh.visible=Mi&&ai===2),Fe._gridMacroMeshes&&Fe._gridMacroMeshes.forEach(e=>{e.visible=Mi&&ai!==3})}function du(e){ai=e===2?2:e===3?3:1,Co()}function S2(){du(ai===1?2:ai===2?3:1)}const E2={squad:"squad",soldier:"soldier",builder:"builder",building:"building",structure:"structure",bullet:"bullet",grenade:"grenade",particle:"particle",strategicPoint:"strategicPoint"},M2=[],T2=[],uu={steppe:{groundColor:[0,0,0],fogColor:[.129,.129,.129],clearColor:[.129,.129,.129,1],ambDiffuse:[.88,.92,1],ambGround:[.08,.08,.1],sunColor:[1,.96,.88],microAlpha:.18,macroColor:[.42,.42,.42]},jungle:{groundColor:[.09,.17,.07],fogColor:[.03,.08,.03],clearColor:[.03,.07,.03,1],ambDiffuse:[.7,1,.55],ambGround:[.04,.12,.02],sunColor:[.72,1,.5],microAlpha:.07,macroColor:[.18,.55,.12]},river:{groundColor:[.3,.26,.18],fogColor:[.04,.07,.12],clearColor:[.04,.06,.1,1],ambDiffuse:[.88,.94,1],ambGround:[.08,.12,.18],sunColor:[.85,.92,1],microAlpha:.1,macroColor:[.65,.72,.88]}};let Ni=[];function A2(){Ni.forEach(e=>{try{ob(e)}catch{}}),Ni=[]}function y2(){const e=new rr;e.color.setRGB(.07,.28,.05),e.emissive.setRGB(.02,.1,.01),e.roughness=1,e.metalness=0;const t=new rr;t.color.setRGB(.22,.14,.06),t.emissive.setRGB(.07,.04,.01),t.roughness=1,t.metalness=0;const n=(a,o)=>a+Math.random()*(o-a);let i=0,r=0;for(;i<65&&r<500;){r++;const a=n(-57,57),o=n(-57,57);if(Math.abs(a)<20&&Math.abs(o)<20)continue;const s=n(.5,1.5),l=ib(`jt${i}`,.06*s,.32*s,s*1.7,6);l.position.set(a,s*.85,o),l.material=t,l.userData.pickable=!1,Ni.push(l);const d=nb(`jc${i}`,s*2.4,5);d.position.set(a,s*2,o),d.scale.y=1.25,d.material=e,d.userData.pickable=!1,Ni.push(d),i++}}function R2(){const e=new pn;e.color.setRGB(.02,.1,.32),e.transparent=!0,e.opacity=.8;const t=Ya("river_plane",14,140);t.rotation.y=Math.PI/7,t.position.set(6,.03,0),t.material=e,t.userData.pickable=!1,Ni.push(t);const n=new pn;n.color.setRGB(.5,.44,.26),[-1,1].forEach(i=>{const r=Ya(`bank${i}`,4,140);r.rotation.y=Math.PI/7,r.position.set(6+i*9,.018,0),r.material=n,r.userData.pickable=!1,Ni.push(r)})}function fu(e){var a;if(!Fe)return;const t=uu[e],n=(a=Fe._ground)==null?void 0:a.material;n&&n.emissive.setRGB(...t.groundColor),Fe.fog.color.setRGB(...t.fogColor),Fe.background.setRGB(t.clearColor[0],t.clearColor[1],t.clearColor[2]);const i=Fe.getObjectByName("amb");i&&(i.color.setRGB(...t.ambDiffuse),i.groundColor.setRGB(...t.ambGround));const r=Fe.getObjectByName("sun");r&&r.color.setRGB(...t.sunColor),Fe._gridMacroMat&&Fe._gridMacroMat.color.setRGB(...t.macroColor),Fe._terrainMicroAlpha=t.microAlpha,A2(),e==="jungle"&&y2(),e==="river"&&R2()}const pu=[];let Pl="";function w2(e){pu.push(e)}function _u(){if(!ae)return;const e=jT(ae);if(!e&&Id()||!e&&Nd())return;ae.radius=Math.max(ae.lowerRadiusLimit,Math.min(ae.upperRadiusLimit,ae.radius)),ae.beta=Math.max(ae.lowerBetaLimit,Math.min(ae.upperBetaLimit,ae.beta));const t=Math.sin(ae.beta);ae.position.set(ae.target.x+ae.radius*Math.cos(ae.alpha)*t,ae.target.y+ae.radius*Math.cos(ae.beta),ae.target.z+ae.radius*Math.sin(ae.alpha)*t),ae.lookAt(ae.target);const n=`${ae.alpha.toFixed(4)},${ae.beta.toFixed(4)},${ae.radius.toFixed(2)},${ae.target.x.toFixed(2)},${ae.target.y.toFixed(2)},${ae.target.z.toFixed(2)}`;n!==Pl&&(Pl=n,pu.forEach(i=>{try{i()}catch{}}))}const Ll=new Sp,Il=new Pt,Er=new xe;function C2(e){let t=e;for(;t;){if(!t.visible)return!1;t=t.parent}return!0}function P2(e,t,n,i=null){var d;const r=(i==null?void 0:i.scene)??Fe,a=(i==null?void 0:i.camera)??ae,o=(i==null?void 0:i.canvas)??Vt;if(!r||!a)return{hit:!1,pickedMesh:null,pickedPoint:null};const s=(d=o==null?void 0:o.getBoundingClientRect)==null?void 0:d.call(o);if(!s)return{hit:!1,pickedMesh:null,pickedPoint:null};Il.set((e-s.left)/s.width*2-1,-((t-s.top)/s.height)*2+1),Ll.setFromCamera(Il,a);const l=Ll.intersectObjects(r.children,!0);for(const f of l){const c=f.object;if(c.isMesh&&C2(c)&&c.userData.pickable!==!1&&!(n&&!n(c)))return{hit:!0,pickedMesh:c,pickedPoint:f.point}}return{hit:!1,pickedMesh:null,pickedPoint:null}}function L2(e,t,n){Er.set(e,t,n).project(ae);const i=Vt.getBoundingClientRect();return{sx:(Er.x*.5+.5)*i.width+i.left,sy:(-Er.y*.5+.5)*i.height+i.top,z:Er.z}}function I2(){if(!dn||!ae)return;const e=window.innerWidth,t=window.innerHeight;ae.aspect=e/t,ae.updateProjectionMatrix(),dn.setSize(e,t)}let $n=Li,mu=!1,Po="";function D2(){return $n}function U2(){return mu}function N2(){return Po}function hu(){return JT(typeof navigator<"u"?navigator:void 0)}function gu(){try{return typeof localStorage<"u"?localStorage:void 0}catch{return}}let ii=null;function k2(){try{if(typeof document>"u")return"";const e=document.createElement("canvas"),t=e.getContext("webgl2")||e.getContext("webgl");if(!t)return"";const n=t.getExtension("WEBGL_debug_renderer_info"),i=n?String(t.getParameter(n.UNMASKED_RENDERER_WEBGL)||""):"",r=t.getExtension("WEBGL_lose_context");return r&&r.loseContext(),i}catch{return""}}function Zn(){if(ii)return ii;let e=typeof window<"u"&&window.__GRIMCRAFT_QUALITY||"";if(typeof window<"u"&&window.location)try{const r=new URLSearchParams(window.location.search).get("quality");r&&(e=r)}catch{}let t="";try{typeof localStorage<"u"&&(t=localStorage.getItem(Xc)||"")}catch{}const n=or(e)?String(e).toLowerCase():"",i=or(t)?String(t).toLowerCase():"";return ii=hb({query:n,stored:i,gpu:n||i?"":k2()}),ii}function vu(e){if(!or(e))return Zn();ii=String(e).toLowerCase();try{typeof localStorage<"u"&&localStorage.setItem(Xc,ii)}catch{}return ii}function F2(){return vu(gb(Zn()))}function to(e){const t=Zn();if(e.setPixelRatio(mb(t,window.devicePixelRatio)),e.setSize(window.innerWidth,window.innerHeight),e.shadowMap){const n=xp(t);e.shadowMap.enabled=n,n&&"type"in e.shadowMap&&(e.shadowMap.type=Nl)}}async function Or(e,t){if(e===li){const{WebGPURenderer:i}=await wa(async()=>{const{WebGPURenderer:a}=await import("./three.webgpu-DvP5ccWe.js");return{WebGPURenderer:a}},__vite__mapDeps([0,1])),r=new i({canvas:t,antialias:hl(Zn())});return to(r),await r.init(),r}const n=new v0({canvas:t,antialias:hl(Zn())});return to(n),n}function bu(){const e=document.createElement("canvas");return e.id=Vt.id,e.className=Vt.className,e}function xu(e){Vt.replaceWith(e),Vt=e}function O2(e){dn=e,Fe&&cc(Fe,dn,Zn())}function z2(e,t,n=""){$n=e,mu=t,Po=n,t1(gu(),e),Fi("topbar")}async function B2(){if($n=n1({stored:e1(gu()),supportsWebGPU:hu()}),$n===li)try{dn=await Or($n,Vt)}catch(o){console.warn("[backend] WebGPU init failed, falling back to WebGL",o),$n=Li,Po=String((o==null?void 0:o.message)||o),xu(bu()),dn=await Or($n,Vt)}else dn=await Or($n,Vt);Fe=new hp,window.__grimScene=Fe,Fe.background=new ye(.129,.129,.129),Fe.fog=new gp(new ye(.129,.129,.129),.0015),tb(Fe),ae=new ri(45,window.innerWidth/window.innerHeight,.5,3e3),ae.name="cam",window.__grimCamera=ae,ae.alpha=-Math.PI/2,ae.beta=.9,ae.radius=qy,ae.target=new xe(0,0,0),ae.lowerRadiusLimit=pd,ae.upperRadiusLimit=_d,ae.upperBetaLimit=1.38,ae.lowerBetaLimit=.15,Fe.add(ae),_u();const e=new vp(new ye(.88,.92,1),new ye(.08,.08,.1),.55);e.name="amb",Fe.add(e),Fe._ambLight=e,Fe._ambBase=.55;const t=new ji(new ye(1,.96,.88),1.8);t.name="sun",t.position.set(sa.x,sa.y,sa.z),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.camera.left=-150,t.shadow.camera.right=150,t.shadow.camera.top=150,t.shadow.camera.bottom=-150,t.shadow.camera.near=10,t.shadow.camera.far=500,t.shadow.bias=-5e-4,Fe.add(t),Fe._sunLight=t,Fe._sunBase=1.8,Fe._registerShadows=function(o){var s;if(!(!o||(s=o.userData)!=null&&s.groundShadowOverlay)){if(o.isMesh){o.castShadow=!0,ys(o);return}o.traverse&&(o.traverse(l=>{var d;l.isMesh&&!((d=l.userData)!=null&&d.groundShadowOverlay)&&(l.castShadow=!0)}),ys(o))}};const n=new ji(new ye(.72,.82,1),.45);n.name="fill",n.position.set(-80,50,-60),Fe.add(n),Fe._fillLight=n,Fe._fillBase=.45;const i=new ji(new ye(1,.85,.65),.28);i.name="rim",i.position.set(-40,30,-100),Fe.add(i),Fe._rimLight=i,Fe._rimBase=.28;const r=Ya("ground",1080,1080,2),a=new rr;return a.color.setRGB(.22,.22,.22),a.emissive.setRGB(0,0,0),a.roughness=.95,a.metalness=0,r.material=a,r.receiveShadow=!0,Fe._ground=r,bp(r),(function(){const p=[],b=[],A=new ye(.55,.55,.55),m=550*2;for(const E of xl(550,15/5,15))p.push([new xe(E,.012,-550),new xe(E,.012,550)]),b.push([A,A]);for(const E of xl(550,15/5,15))p.push([new xe(-550,.012,E),new xe(550,.012,E)]),b.push([A,A]);const _=rb("grid_micro",p,b,.18);_.userData.pickable=!1,_.frustumCulled=!1,Fe._gridMicroMesh=_;const R=new Cn({uniforms:{uStep:{value:15/5},uHalf:{value:550},uColor:{value:new ye(.62,.62,.64)},uAlpha:{value:.65}},vertexShader:`
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform float uStep;
        uniform float uHalf;
        uniform vec3 uColor;
        uniform float uAlpha;
        varying vec3 vWorldPos;
        float gridLine(vec2 p) {
          vec2 q = p / uStep;
          vec2 w = fwidth(q) + 1e-6;
          vec2 a = abs(fract(q - 0.5) - 0.5) / w;
          return 1.0 - min(min(a.x, a.y), 1.0);
        }
        void main() {
          vec2 p = vWorldPos.xz;
          vec2 edge = smoothstep(uHalf, uHalf - 60.0, abs(p));
          float border = edge.x * edge.y;
          float alpha = gridLine(p) * uAlpha * border;
          if (alpha < 0.01) {
            discard;
          }
          gl_FragColor = vec4(uColor, alpha);
        }
      `,transparent:!0,depthWrite:!1}),w=new ft(new dr(550*2,550*2),R);w.name="grid_zoom_cells",w.rotation.x=-Math.PI/2,w.position.y=.015,w.userData.pickable=!1,w.frustumCulled=!1,w.visible=!1,Fe.add(w),Fe._gridZoomMesh=w;const x=new pn;x.color.setRGB(.42,.42,.42),Fe._gridMacroMat=x;const M=.12;Fe._gridMacroMeshes=[];for(const E of bl(550,15)){const C=pl("gm_v_"+E,M,.008,m);C.position.set(E,.018,0),C.material=x,C.userData.pickable=!1,C.frustumCulled=!1,Fe._gridMacroMeshes.push(C)}for(const E of bl(550,15)){const C=pl("gm_h_"+E,m,.008,M);C.position.set(0,.018,E),C.material=x,C.userData.pickable=!1,C.frustumCulled=!1,Fe._gridMacroMeshes.push(C)}})(),Co(),fu("steppe"),cc(Fe,dn,Zn()),{engine:dn,renderer:dn,scene:Fe,camera:ae}}function G2(e){ru=e,Fi("hud")}function H2(){const e=document.getElementById("scatter-panel"),t=document.getElementById("scatter-btn");if(!e||!t)return;const n=e.style.display==="block";e.style.display=n?"none":"block",t.classList.toggle("active",!n)}function V2(e){Ja=parseFloat(e);const t=document.getElementById("scatter-val");t&&(t.textContent=`${Ja.toFixed(1)}x`),Fi("hud")}function W2(e){kr=parseFloat(e);const t=document.getElementById("hitbox-val");t&&(t.textContent=parseFloat(e).toFixed(1)),Ro.forEach(n=>{var i;(i=n.userData)!=null&&i.disposed||(n.scale.x=kr/2.8,n.scale.z=kr/2.8)})}function X2(){Wn=!Wn;const e=document.getElementById("hitbox-debug-btn");e&&(e.textContent=Wn?"◼ HIDE HITBOXES":"◻ SHOW HITBOXES",e.style.background=Wn?"rgba(255,96,64,0.25)":"rgba(255,96,64,0.08)",e.style.color=Wn?"#ff6040":"rgba(255,96,64,0.6)",e.style.borderColor=Wn?"#ff6040":"rgba(255,96,64,0.3)"),Ro.forEach(t=>{var n;if(!((n=t.userData)!=null&&n.disposed))if(t.visible=!0,Wn){if(!t.material||t.material===ml()){const i=new pn;i.wireframe=!0,i.color.setRGB(1,.2,.1),t.material=i}}else t.material=ml()})}function $2(){Mi=!Mi,Co()}const qw=Object.freeze(Object.defineProperty({__proto__:null,AIRFIELD_BOUNDS:Od,ARENA:DR,BUILDING_BOUNDS:kd,COSTS:OR,FLY_CLIMB:KR,FLY_CRUISE_ALT:$R,FLY_DESCEND:YR,FLY_LAND_RADIUS:jR,FLY_SPEED:qR,FORMATION:HR,get HITBOX_SIZE(){return kr},JET_ALT:VR,JET_ATTACK_RANGE:XR,JET_SPEED:WR,LP_REQUISITION_RATES:QR,MAX_PLASMA:Hd,PLASMA_RATE_PER:Vd,get PLAYER(){return jn},PROD_TIME:zR,SQUAD_MAX:FR,get SQUAD_SCATTER(){return Ja},STRUCTURE_BOUNDS:Fd,TAG:E2,TEAM_COLOR:GR,TERRAINS:uu,_allHitboxes:Ro,get _gridVariant(){return ai},get _gridVisible(){return Mi},get _hitboxDebug(){return Wn},get _hoverEnemySquad(){return iu},_startTargetPulse:b2,_stopTargetPulse:eo,addBeforeRender:au,addCameraChangeObserver:w2,adoptCanvasElement:xu,applyRendererSettings:to,get attackMode(){return ru},get buildMode(){return cu},get camera(){return ae},canCommand:cr,get canvas(){return Vt},clearResearchedTech:d2,get controlBoth(){return Xr},counters:t2,createBackendRenderer:Or,createFreshCanvas:bu,createScene:B2,currentBounds:UR,cycleQualityTier:F2,get energy(){return qd},gainRequisition:n2,get gameOver(){return jd},getBackendError:N2,getDeltaTime:lu,getPowerRate:JR,getRenderBackend:D2,getRequisitionRate:e2,grenadeCallbacks:T2,handleResize:I2,get hoveredEnemySquad(){return nu},isBackendSwitching:U2,isPowerGeneratorType:Xd,get kills(){return Kd},get mapRevealed(){return Gd},onHitboxInput:W2,onScatterInput:V2,particles:M2,get paused(){return Zd},pickAt:P2,playerHqCount:Wd,powerCreditIds:$d,projectToScreen:L2,qualityTier:Zn,removeBeforeRender:ou,get renderer(){return dn},get requisition(){return wo},get researchedTech(){return Jr},runBeforeRender:g2,get scene(){return Fe},get selBuilder(){return eu},get selBuildings(){return Jd},get selListeningPost(){return tu},get selSquads(){return di},setAttackMode:G2,setBackendState:z2,setBuildMode:x2,setControlBoth:kR,setDeltaTime:v2,setEnergy:i2,setGameOver:a2,setGridVariant:du,setHoveredEnemySquad:m2,setKills:r2,setMapRevealed:BR,setPaused:o2,setPlayerTeam:NR,setQualityTier:vu,setRendererInstance:O2,setRequisition:Qd,setResearchContext:l2,setResearchedTech:c2,setSelBuilder:p2,setSelBuildings:f2,setSelListeningPost:_2,setSelSquads:u2,setStartTime:s2,setTerrain:fu,setWorld:ZR,set_hoverEnemySquad:h2,get startTime(){return Yd},supportsWebGPU:hu,toggleGrid:$2,toggleGridVariant:S2,toggleHitboxDebug:X2,toggleScatterPanel:H2,updateCamera:_u,get world(){return xt}},Symbol.toStringTag,{value:"Module"}));export{js as $,id as A,Z2 as B,OR as C,j2 as D,T0 as E,Pn as F,cr as G,hu as H,e2 as I,JR as J,J2 as K,Xr as L,Zc as M,tw as N,Kd as O,jn as P,Yd as Q,Zn as R,FR as S,Uw as T,od as U,fl as V,HT as W,mo as X,ld as Y,sd as Z,ai as _,NR as a,c2 as a$,N2 as a0,U2 as a1,D2 as a2,nu as a3,QR as a4,XR as a5,Qd as a6,i2 as a7,Tw as a8,au as a9,Vw as aA,Ww as aB,pw as aC,M2 as aD,Bd as aE,Ro as aF,r2 as aG,GR as aH,Qr as aI,wn as aJ,BT as aK,nd as aL,ab as aM,nb as aN,ru as aO,jR as aP,qR as aQ,xw as aR,HR as aS,$R as aT,KR as aU,YR as aV,Ja as aW,rR as aX,iR as aY,$w as aZ,Xw as a_,lu as aa,Od as ab,kd as ac,Fd as ad,ou as ae,Q2 as af,Jr as ag,Ys as ah,L2 as ai,Mw as aj,bo as ak,lw as al,Fi as am,p2 as an,f2 as ao,u2 as ap,_2 as aq,eo as ar,m2 as as,P2 as at,gw as au,ib as av,pl as aw,rb as ax,cw as ay,uw as az,eu as b,xR as b$,$d as b0,Vd as b1,zd as b2,dw as b3,T2 as b4,VR as b5,WR as b6,S0 as b7,x0 as b8,iw as b9,M0 as bA,B2 as bB,Md as bC,KT as bD,bw as bE,mb as bF,dn as bG,I2 as bH,d2 as bI,Nw as bJ,kw as bK,Fw as bL,qy as bM,zw as bN,Bw as bO,s2 as bP,ZR as bQ,Iw as bR,Dw as bS,z2 as bT,bu as bU,Or as bV,xu as bW,O2 as bX,v2 as bY,jd as bZ,Zd as b_,Pw as ba,xc as bb,Hd as bc,t2 as bd,n2 as be,a2 as bf,hw as bg,_w as bh,E2 as bi,Hc as bj,Sw as bk,YT as bl,Wn as bm,ml as bn,GT as bo,Hr as bp,kr as bq,fw as br,x2 as bs,Vt as bt,cu as bu,IR as bv,l2 as bw,Oi as bx,aR as by,Ld as bz,ae as c,Mi as c0,nw as c1,_u as c2,Xv as c3,g2 as c4,uR as c5,ew as c6,Aw as c7,yw as c8,ud as c9,Hw as cA,qw as cB,ww as ca,Rw as cb,Lw as cc,Cw as cd,rw as ce,aw as cf,Ed as cg,ow as ch,pr as ci,ZT as cj,b2 as ck,zi as cl,hR as cm,oR as cn,BR as co,o2 as cp,lR as cq,sR as cr,bd as cs,gR as ct,Gw as cu,h2 as cv,cR as cw,A0 as cx,Kv as cy,Ew as cz,tu as d,Jd as e,di as f,qd as g,ad as h,zR as i,Fe as j,Gc as k,ob as l,po as m,qv as n,sw as o,ci as p,vw as q,wo as r,zT as s,UR as t,w2 as u,Sd as v,xt as w,Ow as x,Sc as y,mw as z};
