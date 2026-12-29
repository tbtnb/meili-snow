import{C as le,V,B as ue,F as ne,M as ye,D as Pe,R as Ft,U as Dt,N as Pt,a as Ee,L as se,b as we,S as ge,c as qe,G as je,d as Re,e as Ae,P as ht,I as Ze,f as Qe,g as Me,h as $,i as he,j as fe,k as Tt,l as Ke,m as me,n as Ut,o as Ct,p as ut,O as pt,q as mt,r as Bt,s as Xe,t as Ye,A as vt,u as Et,v as jt,w as gt,x as xt,y as Gt,z as Ot,E as It}from"./index-C9o0Z2_p.js";const ke=(t,a)=>Array.isArray(t)&&t.length===a&&t.every(Number.isFinite);function $e(t){return Array.isArray(t)&&t.length>=2&&t.length<4096&&t.every((a,e)=>Number.isFinite(a)&&(e===0||a>t[e-1]))}function Wt(t){const a=t;if(!a||a.schemaVersion!==2||!a.site||a.site.verticalDatum!=="EGM2008"||![a.site.latitudeDeg,a.site.longitudeDeg,a.site.altitudeM,a.site.originAltitudeM].every(Number.isFinite)||!ke(a.camera?.point,3)||!ke(a.camera?.referencePose,4)||!a.camera.subjects||!$e(a.geometry?.x)||!$e(a.geometry?.z)||a.geometry.x.length*a.geometry.z.length>2e6||a.geometry.tileCells!==32||(a.geometry.x.length-1)%a.geometry.tileCells!==0||(a.geometry.z.length-1)%a.geometry.tileCells!==0||a.geometry.heightStepM!==.25||typeof a.geometry.url!="string"||!a.horizons||!ke(a.horizons.bounds,4)||![a.horizons.width,a.horizons.height,a.horizons.layers].every(o=>Number.isInteger(o)&&o>0&&o<=512)||a.horizons.width*a.horizons.height*a.horizons.layers>8e6||!a.landmarks?.buildings||!a.landmarks.roads||!ke(a.landmarks.temple,2)||!ke(a.landmarks.deck,2))throw new Error("地形清单格式不受支持");const e=a.surfaceProfile;if(e&&(typeof e.url!="string"||![e.width,e.height].every(o=>Number.isInteger(o)&&o>=256&&o<=1024)||!ke(e.bounds,4)))throw new Error("地表材质清单格式不受支持");const s=(a.geometry.x.length-1)*(a.geometry.z.length-1)/a.geometry.tileCells**2;for(const o of["high","balanced","eco"]){const n=a.geometry.strides?.[o];if(!Array.isArray(n)||n.length!==s||n.some(r=>r!==1&&r!==2&&r!==4&&r!==8))throw new Error("地形层级索引数据无效")}return a}async function xe(t,a){const e=await fetch(t,{signal:a});if(!e.ok)throw new Error(`${t.pathname} HTTP ${e.status}`);return e}async function be(t,a,e){if(!(a.endsWith(".gz")&&t.headers.get("content-encoding")!=="gzip")||!t.body)return t.arrayBuffer();const o=await new Response(t.body.pipeThrough(new DecompressionStream("gzip"),{signal:e})).arrayBuffer();return e.throwIfAborted(),o}function _t(t,a){if(!t.url.endsWith(".delta.gz"))return a;const e=t.x.length,s=t.z.length,o=e*s;if(a.byteLength!==o*4)throw new Error("地形高程压缩数据长度无效");const n=new Uint8Array(a),r=new ArrayBuffer(a.byteLength),h=new DataView(r,0,o*2),d=new Uint8Array(r,o*2),m=new Uint16Array(e);let i=0;for(let c=0;c<s;c++){let g=0,l=0,v=0;for(let b=0;b<e;b++,i++)m[b]+=n[i]+n[o+i]*256,g=g+m[b]&65535,h.setUint16(i*2,g,!0),l=l+n[(o+i)*2]&255,v=v+n[(o+i)*2+1]&255,d[i*2]=l,d[i*2+1]=v}return r}var A=(t=>(t[t.Matte=0]="Matte",t[t.Plaster=1]="Plaster",t[t.Metal=2]="Metal",t[t.Waist=3]="Waist",t[t.Sandstone=4]="Sandstone",t[t.Road=5]="Road",t[t.Wood=6]="Wood",t[t.Earth=7]="Earth",t[t.Painted=8]="Painted",t[t.Glass=9]="Glass",t[t.Plinth=10]="Plinth",t[t.Roof=11]="Roof",t[t.Foliage=12]="Foliage",t[t.Kerb=13]="Kerb",t[t.Riser=14]="Riser",t))(A||{});function Ie(t){return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}class Te{positions=[];normals=[];tints=[];uv=[];index=[];rgb=new le;a=new V;b=new V;x=0;z=0;y=0;cos=1;sin=0;at(a,e,s,o=0){return this.x=a,this.y=e,this.z=s,this.cos=Math.cos(o),this.sin=Math.sin(o),this}world([a,e,s]){return[this.x+a*this.cos+s*this.sin,this.y+e,this.z-a*this.sin+s*this.cos]}vertex(a,e,s,o,n,r){const[h,d,m]=a;this.positions.push(this.x+h*this.cos+m*this.sin,this.y+d,this.z-h*this.sin+m*this.cos),this.normals.push(e.x*this.cos+e.z*this.sin,e.y,-e.x*this.sin+e.z*this.cos),this.tints.push(this.rgb.r*r,this.rgb.g*r,this.rgb.b*r,n),this.uv.push(s,o)}quad(a,e,s,o,n,r,h=1,d=1){const m=this.a.set(o[0]-s[0],o[1]-s[1],o[2]-s[2]).cross(this.b.set(n[0]-s[0],n[1]-s[1],n[2]-s[2])).normalize(),i=this.positions.length/3;this.rgb.setHex(a),this.vertex(s,m,0,0,e,h*d),this.vertex(o,m,1,0,e,h*d),this.vertex(n,m,1,1,e,h),this.vertex(r,m,0,1,e,h),this.index.push(i,i+1,i+2,i,i+2,i+3)}box(a,e,s,o,n,r,h,d,m=1,i=1,c=0){const g=s-r/2,l=s+r/2,v=n-d/2,b=n+d/2,y=o+h/2,x=o-h/2,u=g+c,f=l-c,F=v+c,P=b-c;this.quad(a,e,[g,x,b],[l,x,b],[f,y,P],[u,y,P],m,i),this.quad(a,e,[l,x,v],[g,x,v],[u,y,F],[f,y,F],m,i),this.quad(a,e,[g,x,v],[g,x,b],[u,y,P],[u,y,F],m,i),this.quad(a,e,[l,x,b],[l,x,v],[f,y,F],[f,y,P],m,i),this.quad(a,e,[u,y,P],[f,y,P],[f,y,F],[u,y,F],m),this.quad(a,e,[g,x,v],[l,x,v],[l,x,b],[g,x,b],m*.62)}lathe(a,e,s,o,n,r=20,h=1){this.rgb.setHex(a);for(let d=1;d<n.length;d++){const[m,i]=n[d-1],[c,g]=n[d],l=Math.hypot(g-i,c-m);for(let v=0;v<=r;v++){const b=v*2*Math.PI/r,y=Math.sin(b),x=Math.cos(b),u=this.a.set((g-i)*y/l,(m-c)/l,(g-i)*x/l),f=this.positions.length/3;this.vertex([s+m*y,i,o+m*x],u,v/r,0,e,h),this.vertex([s+c*y,g,o+c*x],u,v/r,1,e,h),v&&this.index.push(f-2,f,f+1,f-2,f+1,f-1)}}}rod(a,e,s,o,n,r=5){const h=new V(o[0]-s[0],o[1]-s[1],o[2]-s[2]).normalize(),d=h.clone().cross(Math.abs(h.y)<.9?new V(0,1,0):new V(1,0,0)).normalize(),m=h.clone().cross(d),i=new V;this.rgb.setHex(a);for(let c=0;c<=r;c++){const g=c*2*Math.PI/r;i.copy(d).multiplyScalar(Math.cos(g)).addScaledVector(m,Math.sin(g));const l=this.positions.length/3;for(const v of[s,o])this.vertex([v[0]+n*i.x,v[1]+n*i.y,v[2]+n*i.z],i,c/r,v===s?0:1,e,1);c&&this.index.push(l-2,l,l+1,l-2,l+1,l-1)}}mesh(a,e){const s=new ue;s.setAttribute("position",new ne(this.positions,3)),s.setAttribute("normal",new ne(this.normals,3)),s.setAttribute("pigment",new ne(this.tints,4)),s.setAttribute("uv",new ne(this.uv,2)),s.setIndex(this.index),s.computeBoundingSphere();const o=new ye(s,e);return o.name=a,o}}const Se=["deckWood","paintedRailing","limePlaster","pavingStone","stoneMasonry","clayRoof","giltMetal","forecourtGravel","forecourtAsphalt"],bt=[new V(.118,.058,.043),new V(.182,.043,.034),new V(.805,.777,.693),new V(.35,.32,.256),new V(.328,.289,.225),new V(.365,.161,.106),new V(.396,.234,.072),new V(.307,.249,.186),new V(.192,.189,.176)];function yt(t,a,e){const s=`${a}:${e}`;typeof document<"u"&&(document.documentElement.dataset.forecourtMaterials=s),t?.domElement&&(t.domElement.dataset.forecourtMaterials=s)}function Ge(t,a,e,s){const o=new Pe(t,a,a,e);return o.format=Ft,o.type=Dt,o.colorSpace=Pt,o.wrapS=Ee,o.wrapT=Ee,o.magFilter=se,o.minFilter=a>1?we:se,o.generateMipmaps=a>1,o.anisotropy=a>1?s:1,o.needsUpdate=!0,o}function wt(t=null,a="procedural"){const e=Se.length,s=new Uint8Array(e*4),o=new Uint8Array(e*4);for(let d=0;d<e;d++)s[d*4]=180,s[d*4+1]=180,s[d*4+2]=180,s[d*4+3]=255,o[d*4]=128,o[d*4+1]=128,o[d*4+2]=255,o[d*4+3]=215;const n=Ge(s,1,e,1),r=Ge(o,1,e,1),h=bt.map(d=>d.clone());return yt(t,"fallback",a),{status:"fallback",loadedFiles:0,tileSize:1,manifestVersion:0,uniforms:{fcAlbedo:{value:n},fcDetail:{value:r},hasForecourtMaps:{value:!1},fcMeans:{value:h}},dispose(){n.dispose(),r.dispose()}}}function Nt(t){const a=t;if(!a||a.version!==1||typeof a.license!="string"||!Number.isInteger(a.tileSize)||a.tileSize<64||a.tileSize>2048||!Array.isArray(a.layers)||a.layers.length!==Se.length||!a.files||typeof a.files!="object")throw new Error("观景台材质清单格式无效");for(let e=0;e<Se.length;e++){const s=Se[e];if(a.layers[e]!==s)throw new Error(`观景台材质层序不匹配: ${s}`);for(const o of["Albedo","Detail"]){const n=a.files[`${s}${o}`];if(!n||typeof n.path!="string"||!n.path||n.path.includes("..")||n.path.includes("/"))throw new Error(`观景台材质条目缺失或路径无效: ${s}${o}`)}}return a}async function Je(t,a,e){if(typeof document>"u"&&typeof OffscreenCanvas>"u")throw new Error("当前环境不支持材质位图解码");const s=n=>{const r=typeof document<"u"?document.createElement("canvas"):new OffscreenCanvas(a,a);r.width=a,r.height=a;const h=r.getContext("2d",{willReadFrequently:!0});if(!h)throw new Error("无法创建 2D 纹理解码上下文");return h.drawImage(n,0,0,a,a),h.getImageData(0,0,a,a).data};if(typeof createImageBitmap=="function"){const n=await createImageBitmap(t);try{return e.throwIfAborted(),s(n)}finally{n.close()}}const o=URL.createObjectURL(t);try{const n=await new Promise((r,h)=>{const d=new Image;d.onload=()=>r(d),d.onerror=()=>h(new Error("材质图像解码失败")),d.src=o});return e.throwIfAborted(),s(n)}finally{URL.revokeObjectURL(o)}}async function qt(t,a,e,s){try{const o=new URL("forecourt/forecourt-materials.json",t),n=await fetch(o,{signal:a});if(!n.ok)throw new Error(`${o.pathname} HTTP ${n.status}`);const r=Nt(await n.json());a.throwIfAborted();const h=r.tileSize,d=Se.length,m=h*h*4,i=new Uint8Array(m*d),c=new Uint8Array(m*d),g=[],l=async(u,f)=>{const F=r.files[`${u}Albedo`],P=r.files[`${u}Detail`],[T,C]=await Promise.all([fetch(new URL(F.path,o),{signal:a}),fetch(new URL(P.path,o),{signal:a})]);if(!T.ok)throw new Error(`${F.path} HTTP ${T.status}`);if(!C.ok)throw new Error(`${P.path} HTTP ${C.status}`);const[O,U]=await Promise.all([T.blob(),C.blob()]);a.throwIfAborted();const[E,M]=await Promise.all([Je(O,h,a),Je(U,h,a)]);i.set(E,f*m),c.set(M,f*m);const R=F.linearMeanRgb;g[f]=R&&R.length===3&&R.every(Number.isFinite)?new V(R[0],R[1],R[2]):bt[f].clone()};await Promise.all(Se.map((u,f)=>l(u,f))),a.throwIfAborted();const v=e.capabilities?.getMaxAnisotropy?.()??4,b=Math.max(1,Math.min(4,v)),y=Ge(i,h,d,b),x=Ge(c,h,d,b);return yt(e,"loaded",`real-pbr-${d}x${h}`),{status:"loaded",loadedFiles:d*2,tileSize:h,manifestVersion:r.version,uniforms:{fcAlbedo:{value:y},fcDetail:{value:x},hasForecourtMaps:{value:!0},fcMeans:{value:g}},dispose(){y.dispose(),x.dispose()}}}catch(o){if(a.aborted)throw o;const n=o instanceof Error?o.message:"未知错误";return s({code:"ASSET_OPTIONAL",source:"terrain",recoverable:!0,message:`观景台建筑实贴材质未能读取，已回退程序材质（${n}）`}),wt(e,"asset-optional")}}const Mt=`
precision highp sampler2DArray;
uniform highp sampler2DArray groundHorizons;
uniform vec4 atlasBounds;
uniform vec3 atlasSpec, sunDirection, moonDirection, sunRadiance, moonRadiance;
uniform bool hasHorizon, hasSunCloud, hasMoonCloud;
uniform mat4 sunCloudMatrix, moonCloudMatrix;
uniform sampler2D sunCloud, moonCloud;
out vec2 beam;

float sight(vec3 point, vec3 dir) {
  vec2 uv=(point.xz-atlasBounds.xy)/(atlasBounds.zw-atlasBounds.xy);
  if(!hasHorizon || dir.y<-.04 || any(notEqual(uv,clamp(uv,0.,1.)))) return 1.;
  float a=fract(atan(dir.x,-dir.z)/6.2831853+1.)*atlasSpec.z;
  float lo=textureLod(groundHorizons,vec3(uv,floor(a)),0.).r;
  float hi=textureLod(groundHorizons,vec3(uv,mod(floor(a)+1.,atlasSpec.z)),0.).r;
  float obstacle=mix(atlasSpec.x,atlasSpec.y,mix(lo,hi,fract(a)));
  return smoothstep(obstacle-.55,obstacle+.8,degrees(asin(clamp(dir.y,-1.,1.))));
}
float cloud(vec3 point, mat4 transform, sampler2D map) {
  vec4 p=transform*vec4(point,1.);
  vec2 uv=p.xy/max(p.w,.00001);
  return any(notEqual(uv,clamp(uv,0.,1.))) ? 1. : textureLod(map,uv,0.).r;
}
void lightAt(vec3 world) {
  beam.x=sunRadiance.r<.00001 ? 0. : sight(world,sunDirection)*(hasSunCloud ? cloud(world,sunCloudMatrix,sunCloud) : 1.);
  beam.y=moonRadiance.r<.00001 ? 0. : sight(world,moonDirection)*(hasMoonCloud ? cloud(world,moonCloudMatrix,moonCloud) : 1.);
}
`,zt=`
in vec2 beam;
uniform vec3 sunDirection, moonDirection, sunRadiance, moonRadiance, ambientRadiance;
uniform float wetness, snowCover;
out vec4 result;
#define gl_FragColor result
float hash(vec2 p) {
  vec3 t=fract(p.xyx*vec3(.1031,.11369,.13787));
  t+=dot(t,t.yzx+19.19);
  return fract((t.x+t.y)*t.z);
}
float noise(vec2 p) {
  vec2 f=fract(p), i=floor(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
`,Qt=Mt+`
in vec4 pigment;
out vec4 tint;
out vec3 point, local, norm, localNorm, axisX, axisZ;
out vec2 mapping;
void main(){
  point=(modelMatrix*vec4(position,1.)).xyz;
  norm=mat3(modelMatrix)*normal;
  localNorm=normalize(normal);
  axisX=normalize(mat3(modelMatrix)*vec3(1.,0.,0.));
  axisZ=normalize(mat3(modelMatrix)*vec3(0.,0.,1.));
  local=position;
  mapping=uv;
  tint=pigment;
  lightAt(point);
  gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
}
`,Ht=`precision highp sampler2DArray;
`+zt+`
in vec4 tint;
in vec3 point, local, norm, localNorm, axisX, axisZ;
in vec2 mapping;
uniform sampler2D bandMask;
uniform sampler2DArray fcAlbedo;
uniform sampler2DArray fcDetail;
uniform bool hasForecourtMaps;
uniform vec3 fcMeans[9];
uniform vec4 terrace;
uniform vec2 localAxis, clothWind;
uniform float lanterns;
uniform vec3 lanternColor;

const int L_WOOD    = 0;
const int L_RAIL    = 1;
const int L_PLASTER = 2;
const int L_PAVING  = 3;
const int L_MASONRY = 4;
const int L_ROOF    = 5;
const int L_METAL   = 6;
const int L_GRAVEL  = 7;
const int L_ASPHALT = 8;

vec3 srgbToLinear(vec3 c) {
  vec3 lo = c / 12.92;
  vec3 hi = pow((c + 0.055) / 1.055, vec3(2.4));
  return mix(lo, hi, step(vec3(0.04045), c));
}

float lumaOf(vec3 c) {
  return dot(c, vec3(.2126, .7152, .0722));
}

vec3 perturbNormal(vec3 baseN, vec3 T, vec3 B, vec2 nxy, float strength, float footprint) {
  float fade = 1. - smoothstep(.045, .36, footprint);
  float w = strength * fade;
  if (w < .002) return baseN;
  vec3 t = T - baseN * dot(baseN, T);
  float tl = length(t);
  if (tl < 1e-4) return baseN;
  t /= tl;
  vec3 b = cross(baseN, t);
  if (dot(b, B) < 0.) b = -b;
  return normalize(baseN + (t * nxy.x + b * nxy.y) * w);
}

void boxProjection(vec3 ln, float sx, float sy, out vec2 uv, out vec3 T, out vec3 B) {
  if (abs(ln.y) > .65) {
    uv = local.xz / sx;
    T = axisX;
    B = axisZ;
  } else if (abs(ln.z) >= abs(ln.x)) {
    uv = vec2(local.x / sx, -local.y / sy);
    T = axisX;
    B = vec3(0., -1., 0.);
  } else {
    uv = vec2(local.z / sx, -local.y / sy);
    T = axisZ;
    B = vec3(0., -1., 0.);
  }
}

float grid(vec2 p, vec2 width) {
  vec2 f=abs(fract(p+.5)-.5);
  vec2 aa=min(vec2(.48),max(fwidth(p)*.55,vec2(.001)));
  vec2 seam=1.-smoothstep(width-aa,width+aa,f);
  return max(seam.x,seam.y);
}
float lineAt(float value, float width, float blur) {
  return 1.-smoothstep(width-blur,width+blur,abs(value));
}
vec3 relativeDir(vec3 d) {
  return vec3(dot(localAxis,d.xz),d.y,dot(vec2(-localAxis.y,localAxis.x),d.xz));
}
// Project an approximation of the stepped plinth, vase and finial onto the
// apron. The projected height and penumbra change with both celestial bodies.
#ifdef TOWERS
float intercept(vec3 source,vec3 c,vec3 size) {
  vec3 dir=relativeDir(source);
  vec3 iv=sign(dir)/max(abs(dir),vec3(.001));
  vec3 a=(c-size-local)*iv, b=(c+size-local)*iv;
  vec3 l=min(a,b), r=max(a,b);
  float t=max(0.,max(max(l.x,l.y),l.z));
  return smoothstep(-.19,.19,min(min(r.x,r.y),r.z)-t)*step(.002,dir.y);
}
float roadsideShadow(vec3 source) {
  float dark=intercept(source,vec3(7.8,5.,-19.3),vec3(7.9,3.,3.9));
  dark=max(dark,intercept(source,vec3(18.53,4.1,-18.78),vec3(3.2,1.98,3.23)));
  dark=max(dark,intercept(source,vec3(-18.5,9.19,-8.7),vec3(1.3,.78,6.25)));
  for(int i=-1;i<=1;i+=2){
    dark=max(dark,intercept(source,vec3(-18.5,5.82,-8.7+4.51*float(i)),vec3(1.,2.74,1.)));
  }
  return dark;
}
float towerShadow(vec3 source) {
  vec3 s=relativeDir(source);
  if (s.y<=.004) return 0.;
  float shadow=0.;
  float nearby=clamp(floor((local.x-local.z*s.x/min(-.05,s.z))/terrace.x),0.,12.);
  if (s.z>-.05) nearby=clamp(floor(local.x/terrace.x),0.,12.);
  for(int j=-1;j<=1;j++) {
    float number=nearby+float(j);
    if(number<0. || number>12.) continue;
    float x=(number+.5)*terrace.x;
    vec2 q=vec2(local.x-x,local.z);
    float along=max(0.,-dot(q,s.xz)/max(.001,dot(s.xz,s.xz)));
    float h=local.y+along*s.y-terrace.y-x*terrace.z;
    vec2 diff=abs(q+s.xz*along);
    float width=mix(1.97,1.28,smoothstep(.0,2.3,h));
    float dist=mix(max(diff.x,diff.y)-width,length(diff)-mix(.73,.15,smoothstep(3.7,5.48,h)),smoothstep(2.4,2.8,h));
    float pen=.08+along*.017;
    shadow=max(shadow,(1.-smoothstep(-pen,pen,dist))*(1.-smoothstep(5.42,5.72,h)));
  }
  return shadow;
}
#endif

void main(){
  vec3 n=normalize(norm)*(gl_FrontFacing?1.:-1.);
  vec3 ln=normalize(localNorm)*(gl_FrontFacing?1.:-1.);
  vec3 albedo=tint.rgb;
  float ao=1., shine=.015, gloss=16., sun=beam.x, moon=beam.y;
  float rough=.84;
  bool usePbrSpec=false;
  vec3 specTint=vec3(1.);
  vec3 glassExtra=vec3(0.);
  int kind=int(tint.a+.5);
  vec3 glow=vec3(0.);
  vec3 eye=normalize(cameraPosition-point);
  float footprint=length(fwidth(local));
  float pixelY=fwidth(local.y), contact=1.;
  #ifdef DISTANT
    ao=.82+.16*max(0.,n.y);
    if (hasForecourtMaps) {
      vec2 duv; vec3 T, B;
      boxProjection(ln, 3.6, 3.2, duv, T, B);
      vec2 ddx = dFdx(duv), ddy = dFdy(duv);
      if (kind==1) {
        vec3 tx = srgbToLinear(textureGrad(fcAlbedo, vec3(duv, float(L_PLASTER)), ddx, ddy).rgb);
        vec3 rel = clamp(tx / max(fcMeans[L_PLASTER], vec3(.08)), vec3(.84), vec3(1.16));
        albedo *= mix(vec3(1.), rel, .65);
      } else if (kind==10 || kind==13) {
        vec3 tx = srgbToLinear(textureGrad(fcAlbedo, vec3(duv, float(L_MASONRY)), ddx, ddy).rgb);
        float lr = clamp(lumaOf(tx) / max(lumaOf(fcMeans[L_MASONRY]), .05), .78, 1.22);
        albedo *= mix(1., lr, .62);
      } else if (kind==11) {
        vec3 tx = srgbToLinear(textureGrad(fcAlbedo, vec3(duv, float(L_ROOF)), ddx, ddy).rgb);
        float lr = clamp(lumaOf(tx) / max(lumaOf(fcMeans[L_ROOF]), .05), .80, 1.20);
        albedo *= mix(1., lr, .58);
      } else if (kind==7) {
        vec2 gu = local.xz / 8.0;
        vec3 tx = srgbToLinear(textureGrad(fcAlbedo, vec3(gu, float(L_GRAVEL)), dFdx(gu), dFdy(gu)).rgb);
        float lr = clamp(lumaOf(tx) / max(lumaOf(fcMeans[L_GRAVEL]), .05), .80, 1.20);
        albedo *= mix(1., lr, .52);
      }
    }
    if(kind==9) albedo*=.72+.48*max(0.,reflect(-eye,n).y);
    if(kind==11) ao*=.88;
    if(kind==12) ao=.75;
    if(kind==1 || kind==10) sun*=.59;
    if(kind==1) ao*=1.31;
  #else
    vec2 q=local.xz+local.y*vec2(.13,.78);
    vec2 plane=abs(n.y)>.7?local.xz:vec2(local.x*.89+local.z*.54,local.y);
    float mottled=noise(plane*3.1)+.47*noise(plane*9.7)+.24*noise(plane*22.);
    float grit=hash(floor(q*213.));
    float fine=1.-smoothstep(.012,.068,footprint);
    float edgeX=min(mapping.x,1.-mapping.x);
    float edge=min(edgeX,min(mapping.y,1.-mapping.y));
    bool isWhitePlinth = (kind==10) && (lumaOf(tint.rgb) > .42);

    if (hasForecourtMaps && kind != 12) {
      usePbrSpec = true;
      if (kind==1 || kind==3 || kind==8 || isWhitePlinth) {
        // Real Surface Photogrammetry lime stucco plaster (PaintedPlaster017, 2:1 -> 2.0m x 2.0m).
        float bay = 0.;
        float bayOff = 0.;
        bool isRoadsideWall = false;
        #ifdef TOWERS
          bay = clamp(floor(local.x / max(.1, terrace.x)), 0., 12.);
          bayOff = hash(vec2(bay, 4.3));
          isRoadsideWall = (local.z < -12.0 && local.x > -2.0 && local.x < 25.0);
        #endif
        vec2 pUv; vec3 T, B;
        boxProjection(ln, 2.2, 2.2, pUv, T, B);
        vec2 ddx = dFdx(pUv), ddy = dFdy(pUv);
        vec2 uv1 = pUv + vec2(bayOff * 1.73, bayOff * .89);
        vec3 tx = srgbToLinear(textureGrad(fcAlbedo, vec3(uv1, float(L_PLASTER)), ddx, ddy).rgb);
        vec4 dt = textureGrad(fcDetail, vec3(uv1, float(L_PLASTER)), ddx, ddy);

        // Preserve bright chalky Tibetan white body while letting real scanned plaster relief,
        // subtle hairline cracks, and real roughness variation read clearly at 10-50 m.
        vec3 relRaw = tx / max(fcMeans[L_PLASTER], vec3(.08));
        vec3 relP = clamp(vec3(1.) + (relRaw - vec3(1.)) * 1.65, vec3(.70), vec3(1.20));
        float skim = .94 + .11 * noise(plane * .58 + vec2(bayOff * 5.3, 1.7));
        albedo = tint.rgb * relP * skim;

        if (kind==3 || kind==8) {
          // Symmetric non-text ornament painted directly over real plaster surface.
          vec4 stencil = texture(bandMask, mapping);
          float aa = min(.23, max(fwidth(mapping.x), fwidth(mapping.y)));
          vec2 p = (mapping - .5) * vec2(4.7, 1.);
          float gold = stencil.r * stencil.a;
          float paintGrain = .86 + .22 * dt.b;
          if (kind==8) {
            vec2 leaf = vec2(abs(p.x) - .19, p.y * 1.21);
            float dist = length(leaf) + .058 * cos(atan(leaf.y, leaf.x) * 3.);
            gold = max(1. - smoothstep(.20 - aa, .20 + aa, dist),
              smoothstep(1.74, 1.88, abs(p.x) + .31 * abs(p.y)));
            albedo = mix(albedo, vec3(.027, .22, .21) * paintGrain, 1. - smoothstep(.114 - aa, .114 + aa, length(leaf)));
            gold *= smoothstep(.08 - aa, .08 + aa, length(leaf));
          } else {
            albedo = mix(albedo, vec3(.009, .122, .093) * paintGrain, stencil.g * stencil.a * .97);
          }
          albedo = mix(albedo, vec3(.48, .235, .041) * (.84 + .28 * dt.b), gold * .92);
        }

        vec2 nxy = dt.rg * 2. - 1.;
        rough = clamp(mix(.78, .96, dt.a), .76, .97);
        ao *= (.78 + .22 * dt.b);

        if (isRoadsideWall && abs(ln.y) < .55) {
          // Roadside Tibetan building: real directional eave overhang shadow, two-wall corner
          // occlusion, Block1-Block2 L-junction shadow, and window-surround contact/sill trace.
          float wallH = local.x > 15.45 ? 3.75 : 5.86;
          float distBelowTrim = max(0., (1. - mapping.y) * wallH - .34);
          // 1. Under-eave ambient occlusion + true sun/moon overhang cast shadow
          ao *= 1. - .38 * exp(-distBelowTrim * 2.5);
          float ndSun = dot(n, sunDirection);
          if (ndSun > .02 && sunDirection.y > .02) {
            float dropSun = .38 * sunDirection.y / max(.20, ndSun);
            float eaveShade = 1. - smoothstep(max(.04, dropSun - .08), dropSun + .16, distBelowTrim);
            sun *= 1. - .80 * eaveShade * smoothstep(.02, .16, sunDirection.y);
          }
          float ndMoon = dot(n, moonDirection);
          if (ndMoon > .02 && moonDirection.y > .02) {
            float dropMoon = .38 * moonDirection.y / max(.20, ndMoon);
            float eaveMoon = 1. - smoothstep(max(.04, dropMoon - .08), dropMoon + .16, distBelowTrim);
            moon *= 1. - .72 * eaveMoon * smoothstep(.02, .16, moonDirection.y);
          }
          // 2. Outer 90-degree vertical wall corner bevel AO & restrained corner lime wear
          float cornerBand = 1. - smoothstep(0., .045, edgeX);
          ao *= 1. - .16 * cornerBand;
          albedo = mix(albedo, albedo * vec3(.91, .89, .84), cornerBand * .48 * (1.1 - dt.a * .5));
          // 3. Inner L-junction where smaller front Block 2 (x>15.48) meets taller Block 1 (x=15.5)
          if (local.x > 15.42) {
            float dJoin = max(0., local.x - 15.48);
            ao *= 1. - .46 * exp(-dJoin * 1.45);
            vec3 sLoc = relativeDir(sunDirection);
            if (sLoc.x < -.05) sun *= 1. - .65 * exp(-dJoin * 1.15);
          } else if (abs(local.x - 15.5) < .30 && local.z > -22.2 && local.z < -15.4) {
            // Contact occlusion on Block 1's +x wall right above Block 2's flat roof (y ~ 3.75/5.86)
            float aboveRoof = abs(mapping.y - .645);
            ao *= 1. - .38 * exp(-aboveRoof * 16.);
            float nearBackCorner = exp(-abs(local.z + 21.82) * 1.6) * step(mapping.y, .68);
            ao *= 1. - .28 * nearBackCorner;
          }
          // 4. Window-surround wall contact occlusion + subtle under-sill dust trace on Block 2 +x/-x walls
          if (local.x > 15.42 && abs(ln.x) > .7) {
            float zWin = min(abs(local.z - (-18.78 - 1.216)), abs(local.z - (-18.78 + 1.216)));
            float yRel = mapping.y * 3.75 - 2.0;
            vec2 wd = max(vec2(zWin - .645, abs(yRel) - .665), vec2(0.));
            float frameDist = length(wd);
            ao *= 1. - .34 * exp(-frameDist * 7.5);
            // Directional cast shadow from projecting 0.12m timber window frame onto white wall
            vec3 sLoc = relativeDir(sunDirection);
            float sxOff = clamp(-sLoc.z * .14 / max(.2, abs(sLoc.x)), -.18, .18);
            float syOff = clamp(-sLoc.y * .14 / max(.2, abs(sLoc.x)), -.24, 0.);
            float zSh = min(abs((local.z - sxOff) - (-18.78 - 1.216)), abs((local.z - sxOff) - (-18.78 + 1.216)));
            float ySh = (mapping.y * 3.75 - syOff) - 2.0;
            float inFrameShadow = (1. - smoothstep(.58, .72, zSh)) * (1. - smoothstep(.60, .74, abs(ySh)));
            sun *= 1. - .52 * inFrameShadow * smoothstep(.02, .18, abs(sLoc.x));
            // Restrained rainwater/dust weathering strictly beneath the window sills
            float underSill = smoothstep(.68, .54, zWin) * smoothstep(-.62, -.72, yRel) * smoothstep(-1.35, -.72, yRel);
            float streaks = .55 + .45 * noise(vec2(local.z * 7.5, yRel * 2.1));
            albedo = mix(albedo, albedo * vec3(.86, .83, .78), underSill * streaks * .44);
          }
          // 5. Lower plinth contact weathering (base of white stucco wall above cut stone foundation)
          float wallFoot = 1. - smoothstep(0., .16, mapping.y);
          float footBreak = .45 + .55 * noise(vec2((abs(ln.z) > .5 ? local.x : local.z) * 2.4, mapping.y * 9.));
          albedo = mix(albedo, albedo * vec3(.87, .84, .78), wallFoot * footBreak * .42);
          ao *= 1. - .18 * wallFoot;
        } else {
          // Stupas & white stepped plinths (塔脚与白塔灰泥):
          // Keep white主体 & crisp painted frieze; add restrained, architecturally localized
          // plateau use marks (toe splashback, subtle underlying masonry relief, ledge dust, corner wear).
          float stupaAge = .74 + .46 * hash(vec2(bay, 7.1));
          float relY = mapping.y;
          #ifdef TOWERS
            relY = local.y - terrace.y - (bay + .5) * terrace.x * terrace.z;
          #endif
          if (isWhitePlinth) {
            // Subtle underlying hand-plastered masonry relief from real japanese_stone_wall (14% blend)
            vec2 mUv; vec3 mT, mB;
            boxProjection(ln, 1.9, 1.9, mUv, mT, mB);
            vec4 dtM = textureGrad(fcDetail, vec3(mUv + vec2(bayOff * 1.3, 0.), float(L_MASONRY)), dFdx(mUv), dFdy(mUv));
            nxy = mix(nxy, dtM.rg * 2. - 1., .16);
            ao *= mix(1., .86 + .14 * dtM.b, .45);
            // Localized ground-apron rain splashback & highland gravel dust strictly at stupa toe (relY < 0.34m)
            float toeSplash = exp(-max(0., relY) * 5.6) * stupaAge;
            vec2 gUv = vec2((abs(ln.z) >= abs(ln.x) ? local.x : local.z) / 2.0, local.y / 2.0);
            vec3 gCol = srgbToLinear(textureGrad(fcAlbedo, vec3(gUv, float(L_GRAVEL)), dFdx(gUv), dFdy(gUv)).rgb);
            vec4 gDet = textureGrad(fcDetail, vec3(gUv, float(L_GRAVEL)), dFdx(gUv), dFdy(gUv));
            float splashPatch = smoothstep(.24, .78, (1. - dt.a) * .45 + .55 * noise(plane * 2.3 + vec2(bay * 3.7, 1.3)));
            float splashW = clamp(toeSplash * (.45 + .55 * splashPatch) * .46, 0., .44);
            albedo = mix(albedo, mix(albedo * vec3(.80, .76, .70), gCol * .92, .42), splashW);
            nxy = mix(nxy, gDet.rg * 2. - 1., splashW * .45);
            rough = mix(rough, .96, splashW);
            ao *= 1. - .20 * toeSplash;
          }
          // Horizontal step-ledge wind-blown highland dust on upward-facing plinth/tier shelves
          if (abs(ln.y) > .72) {
            float shelfDust = (.14 + .16 * noise(local.xz * 1.4 + vec2(bay * 2.1, .9))) * stupaAge;
            albedo = mix(albedo, albedo * vec3(.88, .85, .79), shelfDust);
            rough = mix(rough, .95, .6);
          } else {
            // Subtle under-lip rain/shadow trace & outer vertical corner chalk wear (broken organically)
            float lipBand = smoothstep(.80, 1., mapping.y);
            float lipBreak = .45 + .55 * noise(vec2((abs(ln.z) >= abs(ln.x) ? local.x : local.z) * 4.2 + bay * 2.7, mapping.y * 2.));
            albedo = mix(albedo, albedo * vec3(.90, .88, .84), lipBand * lipBreak * .30 * stupaAge);
            ao *= 1. - .15 * lipBand;
            float cWear = (1. - smoothstep(0., .042, edgeX)) * (.5 + .5 * noise(plane * 5.2));
            albedo = mix(albedo, albedo * vec3(.90, .87, .82), cWear * .34 * stupaAge);
            ao *= 1. - .09 * cWear;
          }
        }

        ao *= 1. - .065 * (1. - smoothstep(.001, .045, edge));
        n = perturbNormal(n, T, B, nxy, .82, footprint);
      } else if (kind==2) {
        // Real-camera CC0 gold metal Color (SONY DSC-RX100); reflectance parameters are unmeasured shader BRDF.
        vec2 mtUv; vec3 T, B;
        boxProjection(ln, .90, .90, mtUv, T, B);
        vec2 ddx = dFdx(mtUv), ddy = dFdy(mtUv);
        vec3 tx = srgbToLinear(textureGrad(fcAlbedo, vec3(mtUv, float(L_METAL)), ddx, ddy).rgb);
        float isGold = smoothstep(.04, .16, tint.r - tint.b);
        vec3 relGold = clamp(tx / max(fcMeans[L_METAL], vec3(.04)), vec3(.72), vec3(1.28));
        float lRel = clamp(lumaOf(tx) / max(lumaOf(fcMeans[L_METAL]), .04), .82, 1.18);
        albedo = tint.rgb * mix(vec3(lRel), relGold, isGold);
        rough = mix(.36, .78, smoothstep(.015, .085, footprint));
        specTint = mix(vec3(1.), albedo * 2.15, isGold * .78);
      } else if (kind==4) {
        // Real Surface Photogrammetry stone paving flagstones (PavingStones029, 4x4 half-offset slabs;
        // proposed 2.4m x 1.85m rectangular stone aspect matching Wunongding terrace photos sohu-6/auto-11).
        vec2 svUv; vec3 T, B;
        if (abs(ln.y) > .65) {
          svUv = vec2(local.x / 2.40, local.z / 1.85);
          T = axisX; B = axisZ;
        } else {
          boxProjection(ln, 2.40, 1.85, svUv, T, B);
        }
        vec2 ddx = dFdx(svUv), ddy = dFdy(svUv);
        vec3 tx = srgbToLinear(textureGrad(fcAlbedo, vec3(svUv, float(L_PAVING)), ddx, ddy).rgb);
        vec4 dt = textureGrad(fcDetail, vec3(svUv, float(L_PAVING)), ddx, ddy);
        // Gentle highland sandstone warmth matched to Wunongding terrace photos (sohu-6 / auto-11)
        // plus 12m macro dust variation to break repetition along the 100m stupa apron.
        float macro = .90 + .18 * noise(local.xz * .13 + vec2(3.1, 7.4));
        vec3 tintMatch = clamp(tint.rgb / max(fcMeans[L_PAVING], vec3(.05)), vec3(.72), vec3(1.95));
        albedo = tx * mix(vec3(1.18, 1.10, .96), tintMatch, .55) * macro;
        ao *= .66 + .34 * dt.b;
        n = perturbNormal(n, T, B, dt.rg * 2. - 1., .92, footprint);
        rough = clamp(dt.a, .68, .96);
      } else if (kind==10 || kind==13) {
        // Real photography stone masonry (japanese_stone_wall, exact 1.90m x 1.90m).
        vec2 msUv; vec3 T, B;
        float sx = kind==13 ? 1.55 : 1.90;
        float sy = kind==13 ? 1.35 : 1.90;
        boxProjection(ln, sx, sy, msUv, T, B);
        vec2 ddx = dFdx(msUv), ddy = dFdy(msUv);
        vec3 tx = srgbToLinear(textureGrad(fcAlbedo, vec3(msUv, float(L_MASONRY)), ddx, ddy).rgb);
        vec4 dt = textureGrad(fcDetail, vec3(msUv, float(L_MASONRY)), ddx, ddy);
        float macro = .91 + .17 * noise(plane * .24);
        vec3 tintMatch = clamp(tint.rgb / max(fcMeans[L_MASONRY], vec3(.04)), vec3(.45), vec3(1.70));
        albedo = tx * mix(tintMatch, vec3(lumaOf(tintMatch)), .24) * macro;
        ao *= .62 + .38 * dt.b;
        n = perturbNormal(n, T, B, dt.rg * 2. - 1., .95, footprint);
        rough = clamp(dt.a, .72, .97);
      } else if (kind==5) {
        // Real photography weathered mountain asphalt (asphalt_04, exact 4.04m x 4.04m; site.ts only).
        vec2 a1 = local.xz / 4.04;
        mat2 rot = mat2(.8, -.6, .6, .8);
        vec2 a2 = rot * local.xz / 9.6 + vec2(.23, .59);
        vec2 dx1 = dFdx(a1), dy1 = dFdy(a1);
        vec3 tx = mix(
          srgbToLinear(textureGrad(fcAlbedo, vec3(a1, float(L_ASPHALT)), dx1, dy1).rgb),
          srgbToLinear(textureLod(fcAlbedo, vec3(a2, float(L_ASPHALT)), 2.2).rgb),
          .28
        );
        vec4 dt = textureGrad(fcDetail, vec3(a1, float(L_ASPHALT)), dx1, dy1);
        float shoulder = abs(local.z + 8.7);
        float gritLine = smoothstep(3.1, 4.09, shoulder + .42 * noise(plane * 4.));
        float track = abs(fract((local.z + 8.69) * .50) - .5);
        float tireBand = lineAt(track - .23, .084, .14);
        albedo = tx * .46 * (1. + .34 * gritLine - .12 * tireBand);
        albedo += vec3(.026, .018, .013) * gritLine * (.55 + .45 * dt.b);
        ao *= .78 + .22 * dt.b;
        n = perturbNormal(n, axisX, axisZ, dt.rg * 2. - 1., .76, footprint);
        rough = clamp(dt.a - .10 * tireBand + .05 * gritLine, .68, .96);
      } else if (kind==6) {
        // Real photography outdoor wooden planks (wooden_planks, 2.0m length, 8 clean individual planks
        // stacked in V so each 0.177m deck board maps strictly inside one real board with zero double seams).
        bool isDeckPost = false;
        #ifdef DECK
          isDeckPost = abs(ln.y) <= .65 && local.z < -7.1;
        #endif
        if (abs(ln.y) > .65) {
          #ifdef DECK
            vec2 p = local.zx;
            vec3 T = axisX, B = axisZ;
          #else
            vec2 p = local.xz;
            vec3 T = axisZ, B = axisX;
          #endif
          float board = floor(p.x / .177);
          float hb = hash(vec2(board, 3.7));
          float bandIdx = mod(board + floor(hb * 8.), 8.);
          vec2 cont = vec2(p.y / 2.0, p.x / 1.416);
          vec2 du = dFdx(cont), dv = dFdy(cont);
          vec2 uv = vec2(cont.x + hash(vec2(board, 11.3)), (bandIdx + .06 + .88 * fract(p.x / .177)) / 8.);
          vec3 tx = srgbToLinear(textureGrad(fcAlbedo, vec3(uv, float(L_WOOD)), du, dv).rgb);
          vec4 dt = textureGrad(fcDetail, vec3(uv, float(L_WOOD)), du, dv);
          float gap = grid(vec2(p.x / .177, p.y / 4.3 + .5 * mod(board, 2.)), vec2(.015, .001));
          // Stain raw photographed pine planks toward Wunongding maroon-brown boardwalk (sohu-6 / auto-11)
          vec3 stain = clamp(tint.rgb / max(fcMeans[L_WOOD], vec3(.04)), vec3(.45), vec3(1.45));
          albedo = tx * stain * vec3(.66, .58, .54) * (1. + .22 * (hb - .5));
          albedo *= 1. - .46 * gap;
          ao *= (.70 + .30 * dt.b) * (1. - .28 * gap);
          n = perturbNormal(n, T, B, dt.rg * 2. - 1., .90, footprint);
          rough = clamp(dt.a, .58, .94);
        } else if (isDeckPost) {
          // Vertical crimson-painted wooden railing posts: real Planks028 rotated strictly vertically,
          // sampling inside a single painted board interior so no plank seam splits any post.
          float horiz = abs(ln.x) > abs(ln.z) ? local.z : local.x;
          float pid = floor((local.x + 20.) * .5);
          float bandIdx = mod(pid, 4.);
          vec2 cont = vec2(local.y / .80, horiz / .68);
          vec2 du = dFdx(cont), dv = dFdy(cont);
          vec2 uv = vec2(cont.x + hash(vec2(pid, 2.3)), (bandIdx + .10 + .80 * fract(horiz * 3.8 + .5)) / 4.);
          vec3 T = vec3(0., 1., 0.);
          vec3 B = abs(ln.x) > abs(ln.z) ? axisZ : axisX;
          vec3 tx = srgbToLinear(textureGrad(fcAlbedo, vec3(uv, float(L_RAIL)), du, dv).rgb);
          vec4 dt = textureGrad(fcDetail, vec3(uv, float(L_RAIL)), du, dv);
          vec3 rel = clamp(tx / max(fcMeans[L_RAIL], vec3(.03)), vec3(.55), vec3(1.50));
          albedo = tint.rgb * rel;
          ao *= .74 + .26 * dt.b;
          n = perturbNormal(n, T, B, dt.rg * 2. - 1., .76, footprint);
          rough = clamp(dt.a * .92, .42, .88);
        } else {
          // Horizontal wood side fascia / board edges / balcony beams.
          float along = abs(ln.z) >= abs(ln.x) ? local.x : local.z;
          vec3 T = abs(ln.z) >= abs(ln.x) ? axisX : axisZ;
          vec3 B = vec3(0., 1., 0.);
          vec2 cont = vec2(along / 2.0, local.y / 1.416);
          vec2 du = dFdx(cont), dv = dFdy(cont);
          vec2 uv = vec2(cont.x, (2. + .08 + .84 * fract(local.y * 5.2)) / 8.);
          vec3 tx = srgbToLinear(textureGrad(fcAlbedo, vec3(uv, float(L_WOOD)), du, dv).rgb);
          vec4 dt = textureGrad(fcDetail, vec3(uv, float(L_WOOD)), du, dv);
          vec3 stain = clamp(tint.rgb / max(fcMeans[L_WOOD], vec3(.04)), vec3(.45), vec3(1.45));
          albedo = tx * stain * vec3(.60, .52, .48);
          ao *= .72 + .28 * dt.b;
          n = perturbNormal(n, T, B, dt.rg * 2. - 1., .78, footprint);
          rough = clamp(dt.a, .58, .94);
        }
      } else if (kind==14) {
        // Stair risers: real photographed wooden_planks running horizontally along the step (local.z).
        float stepNo = floor(local.x / .93);
        float bandIdx = mod(stepNo, 8.);
        vec2 cont = vec2(local.z / 2.0, local.y / 1.416);
        vec2 du = dFdx(cont), dv = dFdy(cont);
        vec2 uv = vec2(cont.x + hash(vec2(stepNo, 5.1)), (bandIdx + .08 + .84 * clamp(mapping.y, 0., 1.)) / 8.);
        vec3 tx = srgbToLinear(textureGrad(fcAlbedo, vec3(uv, float(L_WOOD)), du, dv).rgb);
        vec4 dt = textureGrad(fcDetail, vec3(uv, float(L_WOOD)), du, dv);
        albedo = tx * vec3(.58, .48, .42);
        ao *= .70 + .30 * dt.b;
        n = perturbNormal(n, axisZ, vec3(0., 1., 0.), dt.rg * 2. - 1., .84, footprint);
        rough = clamp(dt.a, .60, .94);
        float seam = 1. - smoothstep(.01, .42, 1. - mapping.y);
        contact *= .93 - .47 * seam;
      } else if (kind==7) {
        // Real photography highland gravel (gravel_floor_02, exact 2.0m x 2.0m); preserves uphill turf fix.
        vec2 g1 = local.xz / 2.0;
        mat2 rot = mat2(.8, -.6, .6, .8);
        vec2 g2 = rot * local.xz / 5.4 + vec2(.41, .17);
        vec2 dx1 = dFdx(g1), dy1 = dFdy(g1);
        vec3 tx = mix(
          srgbToLinear(textureGrad(fcAlbedo, vec3(g1, float(L_GRAVEL)), dx1, dy1).rgb),
          srgbToLinear(textureLod(fcAlbedo, vec3(g2, float(L_GRAVEL)), 2.2).rgb),
          .26
        );
        vec4 dt = textureGrad(fcDetail, vec3(g1, float(L_GRAVEL)), dx1, dy1);
        vec3 tintMatch = clamp(tint.rgb / max(fcMeans[L_GRAVEL], vec3(.05)), vec3(.42), vec3(1.18));
        albedo = tx * mix(vec3(.78, .72, .64), tintMatch, .55) * (.88 + .22 * noise(plane * .24));
        ao *= .68 + .32 * dt.b;
        n = perturbNormal(n, axisX, axisZ, dt.rg * 2. - 1., .92, footprint);
        rough = clamp(dt.a, .78, .97);
        #ifdef TOWERS
          if (local.z < -28. && local.x < 76.) {
            // Preserve authorized uphill turf boundary fix verbatim.
            float gravel = noise(plane * 25.);
            float tuft = noise(plane * .71);
            float edge = -local.z + 3.2 * (noise(plane * .21) - .5) + 1.9 * (tuft - .5) + .63 * (gravel - .5);
            float turf = smoothstep(30.2, 43.5, edge) * (1. - smoothstep(68., 76., local.x));
            vec3 loam = mix(vec3(.012, .023, .030), vec3(.046, .049, .034), tuft * tuft);
            loam *= .65 + .31 * mottled + .29 * gravel;
            albedo = mix(loam, albedo, (1. - turf) * (1. - .70 * turf));
            rough = mix(rough, .96, turf);
          }
        #endif
      } else if (kind==11) {
        // Real photoscanned clay roof tiles (roof_tiles, exact 2.0m x 2.0m).
        vec2 rfUv; vec3 T, B;
        float horizLen = length(ln.xz);
        if (horizLen > .18 && abs(ln.y) > .18) {
          vec2 downDir = ln.xz / horizLen;
          vec2 acrossDir = vec2(-downDir.y, downDir.x);
          rfUv = vec2(dot(local.xz, acrossDir) / 2.0, dot(local.xz, downDir) / 2.0);
          T = normalize(axisX * acrossDir.x + axisZ * acrossDir.y);
          B = normalize(axisX * downDir.x + axisZ * downDir.y);
        } else {
          boxProjection(ln, 2.0, 2.0, rfUv, T, B);
        }
        vec2 ddx = dFdx(rfUv), ddy = dFdy(rfUv);
        vec3 tx = srgbToLinear(textureGrad(fcAlbedo, vec3(rfUv, float(L_ROOF)), ddx, ddy).rgb);
        vec4 dt = textureGrad(fcDetail, vec3(rfUv, float(L_ROOF)), ddx, ddy);
        float isClay = smoothstep(.04, .14, tint.r - tint.b * 1.25);
        float lRel = clamp(lumaOf(tx) / max(lumaOf(fcMeans[L_ROOF]), .04), .76, 1.24);
        albedo = mix(tint.rgb * lRel, tx * mix(vec3(1.), clamp(tint.rgb / max(fcMeans[L_ROOF], vec3(.04)), vec3(.60), vec3(1.30)), .45), isClay);
        ao *= .70 + .30 * dt.b;
        n = perturbNormal(n, T, B, dt.rg * 2. - 1., mix(.42, .90, isClay), footprint);
        rough = clamp(mix(.85, dt.a, isClay), .55, .96);
      } else if (kind==9) {
        // Architectural windows: recessed dark timber sash + vertical mullion + upper transom bar,
        // directional lintel & jamb recess shadow, per-pane float-glass bow & live sky/horizon Fresnel reflection.
        bool isBuildingWindow = false;
        #ifdef TOWERS
          isBuildingWindow = (local.z < -10. && abs(ln.y) < .5);
        #endif
        if (isBuildingWindow) {
          vec3 T = abs(ln.z) >= abs(ln.x) ? axisX : axisZ;
          vec3 B = vec3(0., 1., 0.);
          vec2 fw = max(fwidth(mapping), vec2(.003));
          // Outer recessed sash + center vertical mullion + upper transom bar
          float outerRim = 1. - smoothstep(.055 - fw.x, .068 + fw.x, min(mapping.x, 1. - mapping.x))
                             * smoothstep(.055 - fw.y, .068 + fw.y, min(mapping.y, 1. - mapping.y));
          float vMullion = 1. - smoothstep(.020 - fw.x, .030 + fw.x, abs(mapping.x - .5));
          float hTransom = 1. - smoothstep(.018 - fw.y, .028 + fw.y, abs(mapping.y - .72));
          float isSash = clamp(max(outerRim, max(vMullion, hTransom)), 0., 1.);

          // Directional lintel & side-jamb recess shadow projected inside the window reveal
          float ndSun = max(0., dot(n, sunDirection));
          float sunUp = sunDirection.y / max(.22, ndSun);
          float sunSide = dot(sunDirection, T) / max(.22, ndSun);
          float topDrop = clamp(.08 + .15 * max(0., sunUp), .08, .36);
          float topShade = 1. - smoothstep(1. - topDrop - .08, 1. - topDrop + .02, mapping.y);
          float sideEdge = sunSide >= 0. ? (1. - mapping.x) : mapping.x;
          float sideDrop = clamp(.05 + .10 * abs(sunSide), .05, .24);
          float sideShade = 1. - smoothstep(sideDrop - .04, sideDrop + .06, sideEdge);
          float revealSun = 1. - .76 * max(topShade, sideShade) * smoothstep(.02, .16, ndSun);

          // Per-pane float-glass pillow warp & slight pane-to-pane angle jitter
          vec2 subPane = vec2(fract(mapping.x * 2.), mapping.y > .72 ? (mapping.y - .72) / .28 : mapping.y / .72);
          float paneHash = hash(floor(local.xz * .75) + vec2(step(.5, mapping.x) * 3.1, step(.72, mapping.y) * 7.3));
          vec2 bow = (subPane - .5) * .16 + (vec2(paneHash, fract(paneHash * 5.7)) - .5) * .08;
          vec3 glassN = normalize(n + T * bow.x + B * bow.y);
          vec3 refl = reflect(-eye, glassN);
          float ndv = max(0., dot(glassN, eye));
          float fres = .065 + .935 * pow(1. - ndv, 4.2);

          // Live sky-to-horizon-to-ridge reflection driven solely by current frame irradiance
          float skyBand = smoothstep(-.12, .12, refl.y);
          float horizonGlow = exp(-abs(refl.y - .06) * 5.5);
          float skyPat = .86 + .28 * noise(refl.xz * 2.4 + vec2(paneHash * 4.1, 1.3));
          float dayGain = clamp(lumaOf(sunRadiance) * .45, 0., 1.8);
          vec3 skyCol = ambientRadiance * mix(vec3(.55, .68, .85), vec3(1.18, 1.32, 1.52), skyBand) * skyPat;
          skyCol += (ambientRadiance * .85 + sunRadiance * .12) * horizonGlow * skyBand * (1. + .35 * dayGain);
          vec3 groundCol = ambientRadiance * vec3(.22, .24, .26) * (.65 + .35 * noise(refl.xz * 5.));
          vec3 envRefl = mix(groundCol, skyCol, skyBand);

          // Deep interior room behind glass (dark top ceiling recess, faint neutral depth lower down in daytime only)
          vec3 interior = mix(vec3(.008, .011, .014), vec3(.026, .029, .031), (1. - mapping.y) * smoothstep(0., .35, dayGain));
          interior *= (.45 + .55 * revealSun);

          // Glass surface vs dark timber sash & sunlit bottom sill lip
          vec3 sashCol = vec3(.058, .042, .035) * (.82 + .36 * smoothstep(.04, .11, 1. - mapping.y));
          float sillCatch = smoothstep(.10, .03, mapping.y) * isSash;
          sashCol += vec3(.036, .030, .025) * sillCatch;

          albedo = mix(interior, sashCol, isSash);
          glassExtra = envRefl * fres * (1. - isSash) * (.58 + .42 * revealSun);
          sun *= mix(revealSun, .88 + .12 * sillCatch, isSash);
          ao *= mix(.84 - .22 * topShade, .80 + .20 * sillCatch, isSash);
          n = mix(glassN, n, isSash);
          rough = mix(.12, .78, isSash);
        } else {
          float ndv = max(0., dot(n, eye));
          float fres = pow(1. - ndv, 4.);
          vec3 skyRefl = ambientRadiance * (.55 + .45 * max(0., reflect(-eye, n).y)) * vec3(1.05, 1.15, 1.28);
          albedo = mix(tint.rgb * (.78 + .22 * mapping.y), skyRefl, .24 + .44 * fres);
          rough = .18;
        }
      } else {
        // kind==0 (Surface.Matte): Real Surface Photogrammetry red painted wood (Planks028, 0.8m,
        // 4 clean single-board strips so no vertical board gap splits a railing post or handrail).
        vec2 rUv; vec3 T, B;
        bool isVerticalPost = abs(ln.y) < .5 && (fwidth(mapping.x) > fwidth(mapping.y) * 1.6);
        float memberId = floor((local.x + local.z) * 1.4);
        float bandIdx = mod(memberId, 4.);
        if (abs(ln.y) > .65) {
          vec2 cont = local.xz / .80;
          rUv = vec2(cont.x + hash(vec2(memberId, 1.7)), (bandIdx + .10 + .80 * fract(cont.y)) / 4.);
          T = axisX; B = axisZ;
        } else if (isVerticalPost) {
          float horiz = abs(ln.x) > abs(ln.z) ? local.z : local.x;
          vec2 cont = vec2(local.y / .80, horiz / .68);
          rUv = vec2(cont.x + hash(vec2(memberId, 2.9)), (bandIdx + .10 + .80 * fract(cont.y)) / 4.);
          T = vec3(0., 1., 0.);
          B = abs(ln.x) > abs(ln.z) ? axisZ : axisX;
        } else {
          float horiz = abs(ln.z) >= abs(ln.x) ? local.x : local.z;
          vec2 cont = vec2(horiz / .80, local.y / .68);
          rUv = vec2(cont.x + hash(vec2(memberId, 4.1)), (bandIdx + .10 + .80 * fract(cont.y)) / 4.);
          T = abs(ln.z) >= abs(ln.x) ? axisX : axisZ;
          B = vec3(0., 1., 0.);
        }
        vec2 contD = abs(ln.y) > .65 ? local.xz / .80 : (isVerticalPost ? vec2(local.y / .80, (abs(ln.x) > abs(ln.z) ? local.z : local.x) / 2.72) : vec2((abs(ln.z) >= abs(ln.x) ? local.x : local.z) / .80, local.y / 2.72));
        vec2 ddx = dFdx(contD), ddy = dFdy(contD);
        vec3 tx = srgbToLinear(textureGrad(fcAlbedo, vec3(rUv, float(L_RAIL)), ddx, ddy).rgb);
        vec4 dt = textureGrad(fcDetail, vec3(rUv, float(L_RAIL)), ddx, ddy);

        float isRed = smoothstep(.03, .12, tint.r - max(tint.g, tint.b)) * smoothstep(.05, .18, tint.r);
        vec3 relRaw = tx / max(fcMeans[L_RAIL], vec3(.02));
        vec3 rel = clamp(vec3(1.) + (relRaw - vec3(1.)) * 1.15, vec3(.52), vec3(1.52));
        float lRel = clamp(lumaOf(tx) / max(lumaOf(fcMeans[L_RAIL]), .02), .68, 1.32);
        albedo = tint.rgb * mix(vec3(lRel), rel, isRed);

        // Layered paint finish: UV chalking & fine dust on upward horizontal faces vs richer satin sides,
        // plus subtle sill/frame highlight catch and lintel occlusion on roadside building trim.
        float topWear = smoothstep(.65, .96, n.y) * (.48 + .52 * dt.a);
        albedo = mix(albedo, albedo * 1.16 + vec3(.022, .018, .015), topWear * .48);
        #ifdef TOWERS
          if (local.z < -12. && abs(ln.y) < .5) {
            float sillLip = 1. - smoothstep(0., .10, mapping.y);
            float topRecess = smoothstep(.88, 1., mapping.y);
            albedo = mix(albedo, albedo * 1.18 + vec3(.014, .012, .010), sillLip * .45);
            ao *= (1. - .18 * topRecess) * (1. - .10 * (1. - smoothstep(0., .06, edgeX)));
          }
        #endif
        ao *= .74 + .26 * dt.b;
        n = perturbNormal(n, T, B, dt.rg * 2. - 1., .74, footprint);
        rough = clamp(mix(dt.a * .84, .82, topWear * .52), .36, .92);
      }
    } else if(kind==1 || kind==3 || kind==10 || kind==8) {
      float bottom=1.-smoothstep(.0,.27,mapping.y);
      float drip=noise(plane*vec2(41.,3.6)+.21*noise(plane*4.));
      float splatter=noise(plane*62.);
      float chip=smoothstep(1.30,1.82,mottled+bottom*.21+.22*drip+.34*splatter+.17*grit*fine);
      if(kind==3 || kind==8) {
        // Symmetric non-text ornament. Restricted to the painted bands.
        vec4 stencil=texture(bandMask,mapping);
        float aa=min(.23,max(fwidth(mapping.x),fwidth(mapping.y)));
        vec2 p=(mapping-.5)*vec2(4.7,1.);
        float gold=stencil.r*stencil.a;
        if(kind==8) {
          vec2 leaf=vec2(abs(p.x)-.19,p.y*1.21);
          float dist=length(leaf)+.058*cos(atan(leaf.y,leaf.x)*3.);
          gold=max(1.-smoothstep(.20-aa,.20+aa,dist),
            smoothstep(1.74,1.88,abs(p.x)+.31*abs(p.y)));
          albedo=mix(albedo,vec3(.027,.22,.21),1.-smoothstep(.114-aa,.114+aa,length(leaf)));
          gold*=smoothstep(.08-aa,.08+aa,length(leaf));
        } else {
          albedo=mix(albedo,vec3(.009,.122,.093),stencil.g*stencil.a*.97);
        }
        albedo=mix(albedo,vec3(.48,.235,.041),gold*(.67+.30*splatter));
      }
      float damp=kind==10? .34*bottom+.11:.056;
      ao*=1.-.12*bottom-.094*(1.-smoothstep(.001,.051,edge));
      albedo*=max(.21,1.03-(mottled-.7)*.12-chip*(.14+.26*drip)-damp*(.32+.54*drip)+fine*(grit-.5)*.089);
    } else if(kind==2) {
      float glint=smoothstep(.015,.085,footprint);
      gloss=mix(58.,22.,glint); shine=mix(.38,.095,glint);
      albedo*=.83+.15*mottled+fine*(grit-.5)*.17;
    } else if(kind==4 || kind==13) {
      vec2 p=local.xz*vec2(1.59,3.12);
      p.x+=.5*mod(floor(p.y),2.);
      float lines=grid(p,vec2(.006,.012));
      float weather=noise(plane*.72);
      albedo*=.8+.17*hash(floor(p))+.17*weather+.13*(mottled-.92)-lines*.24+fine*(grit-.5)*.17;
    } else if(kind==5) {
      float lane=noise(local.xz*vec2(.25,2.5));
      albedo*=.79+.25*lane+.13*mottled+.28*(grit-.5)*fine;
      float shoulder=abs(local.z+8.7);
      float gritLine=smoothstep(3.1,4.09,shoulder+.42*noise(plane*4.));
      float track=abs(fract((local.z+8.69)*.50)-.5);
      albedo*=1.+.38*gritLine-.13*lineAt(track-.23,.084,.14);
      albedo+=vec3(.032,.021,.016)*gritLine*noise(plane*41.);
    } else if(kind==6) {
      #ifdef DECK
        vec2 p=local.zx;
      #else
        vec2 p=local.xz;
      #endif
      float board=floor(p.x/.177);
      float grain=sin(p.x*460.+3.8*noise(p*vec2(27.,1.3)));
      float grooves=sin(p.x*801.+noise(p*vec2(22.,.8))*2.1);
      float band=1.-smoothstep(.0012,.0059,fwidth(p.x));
      float gap=grid(vec2(p.x/.177,p.y/4.3+.5*mod(board,2.)),vec2(.018,.001));
      float wood=noise(p*vec2(17.,.42)+board*9.);
      float along=abs(n.y);
      albedo*=.69+.23*hash(vec2(board,2))+.24*wood+.21*mottled-.48*gap*along+along*band*(.063*grain+.062*grooves);
      ao*=.86+.12*wood;
    } else if(kind==14) {
      // The riser grain runs along the step. Avoid using the horizontal
      // board texture on its end grain, particularly at grazing angles.
      vec2 p=local.zy*vec2(.73,55.);
      float streak=noise(p+.15*noise(p*.32));
      albedo*=.74+.39*streak+.08*mottled;
      float seam=1.-smoothstep(.01,.42,1.-mapping.y);
      contact*=.93-.47*seam;
    } else if(kind==7) {
      float gravel=noise(plane*25.);
      albedo*=.46+.39*mottled+.35*noise(plane*.24)+.15*gravel+.18*fine*grit;
      #ifdef TOWERS
        if(local.z< -28. && local.x<76.){
          // Dark, rough turf on the uphill side of the gravel. The irregular
          // falloff is fixed in ground metres and follows the bank at all pans.
          float tuft=noise(plane*.71);
          float edge=-local.z+3.2*(noise(plane*.21)-.5)+1.9*(tuft-.5)+.63*(gravel-.5);
          float turf=smoothstep(30.2,43.5,edge)*(1.-smoothstep(68.,76.,local.x));
          vec3 loam=mix(vec3(.012,.023,.030),vec3(.046,.049,.034),tuft*tuft);
          loam*=.65+.31*mottled+.29*gravel;
          albedo=mix(loam,albedo,(1.-turf)*(1.-.70*turf));
          shine*=1.-.96*turf;
        }
      #endif
    } else if(kind==12) {
      vec2 coord=local.xy*vec2(17.,18.)+local.z*vec2(3.,7.);
      float fleck=noise(coord)+.37*noise(coord*3.1);
      vec2 tip=mapping-.5;
      float cut=dot(tip,tip)*1.78+mapping.y*.18;
      if(fleck<cut)discard;
      ao=mix(.52,.9,mapping.y);
      albedo*=.53+.51*fleck;
      sun*=.33+.28*fleck;
    } else if(kind==9) {
      shine=.16; gloss=40.;
    } else {
      albedo*=.91+.15*mottled;
    }
    #ifdef TOWERS
      float bay=clamp(floor(local.x/terrace.x),0.,12.);
      vec3 rel=vec3(local.x-(bay+.5)*terrace.x,local.y-terrace.y-(bay+.5)*terrace.x*terrace.z,local.z);
      if(kind==4 || kind==5 || kind==6 || kind==13) {
        float toe=length(max(abs(rel.xz)-vec2(2.09),0.));
        float rim=abs(local.z+4.61);
        ao*=1.-.76*exp(-1.55*toe);
        ao*=1.-.46*exp(-rim*3.);
        contact*=(1.-.78*exp(-6.3*toe)-.18*exp(-toe*1.65))*(1.-.54*exp(-rim*5.4));
        float fixture=length(rel.xz+vec2(0.,2.29));
        contact*=1.-.52*exp(-fixture*4.8);
        if (sun>.005) sun*=1.-.94*towerShadow(sunDirection);
        if (moon>.005) moon*=1.-.90*towerShadow(moonDirection);
      }
      if ((kind==7 || kind==5 || kind==4) && local.x<35. && local.z<0.) {
        if(sun>.005) sun*=1.-.87*roadsideShadow(sunDirection);
        if(moon>.005) moon*=1.-.85*roadsideShadow(moonDirection);
        vec2 d=max( abs(local.xz-vec2(7.8,-19.3))-vec2(7.76,3.73),0.);
        ao*=1.-.64*exp(-1.7*length(d));
      }
      if(kind==10) {
        ao*=.68+.32*smoothstep(.0,.30,rel.y);
        contact*=.38+.62*smoothstep(-.015,.14,rel.y);
      }
      if(abs(rel.z)<.52 && abs(rel.x)<.55 && rel.y>3.87 && rel.y<5.0){
        // In the distance the 71 mm finial pitch becomes subpixel.
        // Blend its gold and dark backing towards a common response.
        float unresolved=smoothstep(.015,.087,pixelY);
        albedo=mix(albedo,vec3(.31,.153,.033),unresolved*(kind==2?.57:.78));
        shine*=1.-.82*unresolved;
        rough=mix(rough,.86,unresolved*.82);
      }
      if(kind==0 && local.z>7.8 && local.z<13.2){
        float farRail=smoothstep(.023,.13,footprint);
        albedo*=1.-farRail*.19;
        shine*=.22;
        rough=mix(rough,.88,farRail*.65);
      }
      if (kind==1 || kind==3 || kind==8 || kind==10) {
        sun*=.77+.22*smoothstep(.02,.29,mapping.y);
        // Quarter-round moulding on the lips, and the shadow under each step.
        float edgeTone=smoothstep(.0,.12,mapping.y);
        ao*=mix(.52,1.,edgeTone);
        albedo*=1.-.20*(1.-edgeTone);
      }
      vec3 lampDistance=rel-vec3(0.,.22,-2.3);
      glow=albedo*lanternColor*lanterns*(.045/(.18+dot(lampDistance,lampDistance)));
    #endif
    #ifdef DECK
      float signedRail=local.z+terrace.w, rail=abs(signedRail);
      ao*=1.-.73*exp(-rail*2.6)*max(0.,1.-local.y);
      if((kind==6 || kind==14) && local.y<1.29 && local.z<-.6 && abs(local.x)<14.7) {
        // Short-range occlusion below the highest density of hanging cloth.
        // The mean free hem moves with the same wind and clock as its mesh.
        float fold=noise(vec2(local.x*5.68,local.z*.72));
        float pull=clothWind.x*(.68+.29*sin(local.x*1.37-clothWind.y*2.41));
        float hem=.36+.166*pull+.116*fold;
        float base=abs(signedRail-hem);
        float under=(.93-.12*fold)*exp(-base*3.0)/(1.+.20*abs(pull));
        float reaches=1.-smoothstep(11.7,12.25,abs(local.x));
        contact*=1.-under*reaches;
        ao*=1.-.7*exp(-base*1.49)*reaches;
        // Shadow of the rail is projected separately for the sun and moon.
        vec3 s=relativeDir(sunDirection), m=relativeDir(moonDirection);
        float ds=(hem-signedRail)*s.y/(abs(s.z)+.001)*sign(s.z);
        float dm=(hem-signedRail)*m.y/(abs(m.z)+.001)*sign(m.z);
        float ht=max(.045,1.22-local.y)+.05*fold;
        sun*=1.-.75*smoothstep(-.05,.11,ds)*(1.-smoothstep(ht-.13,ht+.04,ds))*reaches;
        moon*=1.-.61*smoothstep(-.05,.11,dm)*(1.-smoothstep(ht-.13,ht+.04,dm))*reaches;
        if(local.x>2.29 && abs(n.y)>.78){
          float stepNo=floor((local.x-3.028)/.93)+1.;
          float toWall=3.052+stepNo*.93-local.x;
          float riserPresent=1.-step(8.,stepNo);
          contact*=1.-riserPresent*.74*exp(-toWall*15.);
          ao*=1.-riserPresent*.65*exp(-toWall*4.5);
        }
      }
      if(kind==6 && abs(n.y)<.51) {
        albedo*=.76+.14*noise(plane*vec2(9.,1.2));
        contact*=.84+.16*mapping.y;
      }
      if(rail<.3 && local.y>.44) {
        float flagCover = 1. - smoothstep(11.7, 12.25, abs(local.x));
        sun *= mix(1., .28 + .25 * noise(plane * 5.), flagCover);
        ao *= mix(1., .62, flagCover);
      }
    #endif
  #endif
  albedo=mix(albedo,vec3(.66,.72,.79),max(0.,n.y)*snowCover*.58);
  albedo*=1.-wetness*.17;
  if (usePbrSpec) {
    float wetRough = mix(rough, max(.20, rough * .55), wetness * .72);
    float effRough = mix(wetRough, max(wetRough, .86), smoothstep(.025, .17, footprint));
    float ndv = max(0., dot(n, eye));
    float fresnel = pow(1. - ndv, 4.);
    gloss = mix(140., 7., effRough * effRough);
    if (kind==2) {
      shine = mix(.42, .065, effRough) * (.72 + .28 * fresnel);
    } else if (kind==9) {
      shine = mix(.45, .04, effRough) * (.35 + .65 * fresnel);
    } else {
      shine = mix(.13, .010, effRough) * (.42 + .58 * fresnel);
    }
  }
  float nds=max(0.,dot(n,sunDirection)), ndm=max(0.,dot(n,moonDirection));
  float spec=pow(max(0.,dot(n,normalize(sunDirection+eye))),gloss)*shine;
  float moonSpec=pow(max(0.,dot(n,normalize(moonDirection+eye))),gloss)*shine*.55;
  vec3 diffuse=ambientRadiance*(.88+.29*n.y)*ao*vec3(1.02,1.08,1.16);
  vec3 direct=(sunRadiance*sun*nds+moonRadiance*moon*ndm)*(.61+ao*.39);
  vec3 specLight=(sunRadiance*sun*nds*spec+moonRadiance*moon*ndm*moonSpec)*specTint;
  vec3 color=(albedo*(diffuse+direct)+specLight+glassExtra)*contact+glow;
  gl_FragColor=vec4(color,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;let et=null;function Vt(){return et??=wt(null,"default"),et.uniforms}function He(t,a,e=[1,0],s=[1,0,0,0]){const o="fcAlbedo"in t?{}:Vt();return new ge({uniforms:{...o,...t,terrace:{value:new Ae(...s)},localAxis:{value:new Re(...e)},clothWind:{value:new Re},lanterns:{value:0},lanternColor:{value:new le}},defines:{[a]:1},glslVersion:je,side:qe,vertexShader:Qt,fragmentShader:Ht})}const Zt=Mt+`
in vec4 weave;
in vec2 stackDepth;
out float layers;
out vec2 fabric;
out vec3 silk, threads;
out vec4 state;
uniform float breeze, elapsed;
uniform vec2 wind;
#ifdef LOOKOUT
uniform vec3 courtFloor;
uniform vec2 courtAxis;
uniform float railOffset;
// A short fold over the board, including the approach to each nosing.
// The guard band covers the gap between mesh samples on either side.
void contact(inout vec3 p) {
  vec2 q=p.xz-courtFloor.xz;
  float x=dot(q,courtAxis);
  float t=clamp((x-3.028+.245)/.93,0.,8.);
  float level=.166*(floor(t)+smoothstep(0.,.175,fract(t)));
  float height=.032+level+.015*weave.z+.008*sin(weave.x+uv.x*5.);
  float fold=max(0.,courtFloor.y+height-p.y);
  vec2 normal=vec2(-courtAxis.y,courtAxis.x);
  float pin=dot(instanceMatrix[3].xz-courtFloor.xz,normal)+railOffset;
  float side=sign(pin);
  float offset=dot(q,normal)+railOffset;
  float push=fold*.66;
  // Layers secured to either face of the rail slide against it in a gust.
  // Cords tied directly on or crossing the handrail keep their own path.
  float other=pin+dot(instanceMatrix[0].xz,normal);
  if(min(abs(pin),other*side)>.087)push=max(push,.063-offset*side);
  p.xz+=normal*(side*push);
  p.y+=fold;
}
#endif
vec3 drape(vec2 at) {
  float u=at.x, v=1.-at.y, phase=weave.x;
  vec3 anchor=instanceMatrix[3].xyz, edge=instanceMatrix[0].xyz;
  vec2 tangent=normalize(edge.xz), across=vec2(-tangent.y,tangent.x);
  float len=instanceMatrix[1].y;
  vec3 p=anchor+u*edge;
  p.y-=weave.y*4.*u*(1.-u);
  // Integrate two roughly inextensible spans. Wind has a travelling front,
  // with independent flutter downstream of each sewn top edge.
  float time=elapsed*(1.76+.61*breeze);
  float front=dot(anchor.xz,wind)*.81-time*.71;
  float burst=.69+.19*sin(front)+.12*sin(.46*front+phase*.14);
  float pressure=breeze*burst;
  float rolling=sin(phase+time*2.06+u*3.2-v*6.)+.42*sin(u*6.2+phase*1.4-v*10.+time*3.4);
  float flutter=rolling*pressure;
  float bend=sin(u*7.+phase)+.42*cos(u*14.+phase*.64)+.21*sin(u*23.+phase+v*1.3);
  float spread=(.131*bend+.096*sin(u*4.1+v*4.4+phase)+.033*sin(u*30.-v*3.2+phase))*(.60+weave.z);
  float lean=weave.w*.21+dot(wind,across)*pressure*(.61+.09*rolling);
  float swing=dot(wind,tangent)*pressure*.36;
  float arc=clamp(lean*(.38+.62*v)+.79*spread+.085*flutter*v,-1.32,1.32);
  float twist=(u-.5)*(.17*sin(phase)+.15*flutter);
  float crease=.5+.5*sin(phase+u*6.1);
  p.xz+=len*v*(across*(sin(arc)+twist*v)+tangent*(swing*v-.05*bend+.08*weave.w));
  p.y-=len*v*(.975*cos(arc)-.026*bend-.064*crease*v-.13*swing*swing+.027*flutter);
  // Some hems have been flipped over the rope. Keep the loop against the
  // pinned edge and let the shorter free end pick up the moving folds.
  float roll=stackDepth.y;
  float theta=clamp(v*3.4,0.,1.)*3.14159;
  p.y+=roll*len*(.18*sin(theta)+.39*v);
  p.xz+=across*(.129*roll*len*(1.-cos(theta)));
  p.y+=roll*.063*len*sin(10.*u+phase)*v;
  return p;
}
void main(){
  fabric=uv;
  vec3 world=drape(uv);
  vec3 dx=drape(uv+vec2(.0018,0))-world;
  vec3 dy=drape(uv+vec2(0,.0018))-world;
  threads=normalize(cross(dx,dy));
  #ifdef LOOKOUT
    contact(world);
  #endif
  silk=instanceColor;
  state=weave;
  layers=stackDepth.x;
  lightAt(world);
  gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}
`,Kt=zt+`
in vec2 fabric;
in vec3 silk, threads;
in vec4 state;
in float layers;
uniform sampler2D stamp;
float stripe(float d,float w,float aa) {
  // Average coverage if a line is narrower than one projected sample.
  return (1.-smoothstep(w-aa,w+aa,abs(d)))*min(1.,1.65*w/max(aa,.0001));
}
void main(){
  vec2 p=fabric;
  float phase=state.x, wear=state.z;
  float aa=max(fwidth(p.x),fwidth(p.y))*.65;
  float near=1.-smoothstep(.015,.069,aa);
  vec2 across=vec2(min(p.x,1.-p.x),p.y);
  float border=min(across.x,across.y);
  // A moving hem must not replace a whole fragment with a new binary
  // thread at every subpixel shift. Keep the broad tears until they, too,
  // are smaller than one projected sample; preserve the full cloth mesh.
  vec2 fp=fwidth(p);
  float strands=1.-smoothstep(.34,1.18,fp.x*129.);
  float loose=mix(.5,hash(vec2(floor(p.x*129.),phase)),strands);
  float tear=noise(vec2(p.x*29.+phase,phase))+noise(vec2(p.x*7.+phase,13.));
  float cuts=1.-smoothstep(.41,1.52,fp.x*29.);
  float fray=wear*(.018*loose+.012*mix(1.,tear,cuts)+.085*cuts*smoothstep(1.42,1.84,tear));
  float sideFray=wear*.021*mix(.5,noise(vec2(p.y*38.,phase)),1.-smoothstep(.38,1.4,fp.y*38.));
  if(p.y<fray*(.27+.73*step(.16,loose)) || across.x<sideFray) discard;
  vec3 n=normalize(threads)*(gl_FrontFacing?1.:-1.);
  float sisal=noise(p*vec2(28.,6.)+phase);
  float wash=.46*noise(p*vec2(4.2,3.3)+phase)+.39*noise(p*9.1+phase)+.15*sisal;
  vec3 color=mix(silk,vec3(.79,.738,.63),clamp((wear-.22)*.28*wash+.11*wash*wash,0.,.48));
  vec2 yarn=p*vec2(121.,143.);
  vec2 resolved=1.-smoothstep(vec2(.24),vec2(.92),fwidth(yarn));
  float nap=dot(sin(yarn*6.283),resolved)*.054;
  float hem=1.-smoothstep(.021,.03+aa,border);
  color*=.87+wash*.19+sisal*.16+nap-.13*hem;
  color*=.75+.25*smoothstep(.022,.105,1.-p.y);
  // Plain, framed and non-text wind-horse prints share one worn ink mask.
  float ink=0.;
  float printType=fract(phase*3.77);
  vec2 plate=(p-.5)*mix(.95,1.39,fract(phase*.614));
  if(printType>.81) plate.x*=-1.;
  float figure=texture(stamp,clamp(plate+.5,0.,1.)).a;
  if(fract(phase*6.21)>.175) {
    vec2 edge=min(p,1.-p);
    float inset=min(edge.x,edge.y);
    ink=stripe(inset-.068,.007,aa)+stripe(inset-.085,.0035,aa);
    vec2 frame=abs(p-.5);
    float inner=max(frame.x-.337,frame.y-.355);
    ink+=stripe(inner,.004,aa)*step(.5,fract(phase*3.));
    vec2 tip=(edge-vec2(.126))*vec2(1.,1.2);
    ink+=stripe(abs(tip.x)+abs(tip.y)-.033,.008,aa);
    float resist=smoothstep(.075,.22,edge.y)*smoothstep(.055,.22,edge.x);
    float rubbed=noise(vec2(p.x*13.,p.y*24.)+phase);
    ink+=resist*(.14+.43*rubbed)*smoothstep(.32,.77,sisal+wash*.36);
    if(printType>.49) ink+=figure*(1.43-.54*wash)*(.80+.33*sisal);
    color*=1.-(.74-.21*wear)*min(ink,1.)*(.48+.52*near);
  }
  float split=(1.-smoothstep(.011-aa,.011+aa,p.y-fray))*near*(.17+.83*strands);
  color=mix(color,vec3(.62,.57,.45),split*loose*.8);
  float sun=dot(n,sunDirection), moon=dot(n,moonDirection);
  float fold=.69+.21*sin(phase+6.2*p.x+1.84*p.y)+.16*sin(17.*p.x+phase-2.2*p.y)+.09*sisal;
  float shelter=clamp(layers*(1.35-.54*p.y+.20*sisal),0.,1.);
  float mask=1.-.72*shelter;
  // The hem is often tucked under another panel at the rope, preserving
  // the penumbra of its fold even in still air.
  mask*=.77+.23*smoothstep(.01,.13,1.-p.y);
  mask*=.64+.36*smoothstep(-.85,.38,sin(p.x*7.+p.y*4.+phase)+sisal*.47);
  mask*=.64+.36*smoothstep(.01,.42,p.y+fold*.26);
  color*=.84+.27*noise(vec2(p.x*7.,phase+p.y*1.3));
  float overhang=mix(.47,1.,smoothstep(.005,.23,1.-p.y));
  float back=.31+.3*wear;
  vec3 radiation=ambientRadiance*(1.14+.16*n.y)+
    sunRadiance*beam.x*mask*(.85*max(sun,0.)+back*max(-sun,0.)+.06)+
    moonRadiance*beam.y*mask*(.87*max(moon,0.)+back*max(-moon,0.));
  vec3 cloth=color*radiation*(.28+.75*fold)*overhang*(1.-.27*shelter)*(1.-.25*wetness);
  gl_FragColor=vec4(cloth,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,Xt=[[1195400,15656910,11472408,1669476,14325271],[1207723,14995892,11547462,1869162,15182113],[2182268,15656409,8786731,1139017,14190378]];function Yt(t,a){const{from:e,to:s,sag:o}=t;return[e[0]+(s[0]-e[0])*a,e[1]+(s[1]-e[1])*a-4*a*(1-a)*o,e[2]+(s[2]-e[2])*a]}function kt(t,a,e,s,o){const n=[];for(const l of t){const{from:v,to:b,seed:y,size:x,sag:u}=l,f=M=>{const R=Yt(l,M);if(o){const B=(R[0]-o.origin.x)*o.axis.x+(R[2]-o.origin.z)*o.axis.y,z=.166*$.clamp((B-2.098)/.93,0,8);R[1]=Math.max(R[1],o.origin.y+z+.115)}return R},F=Ie(917+y*313),P=Math.hypot(b[0]-v[0],b[2]-v[2]),T=Math.max(3,Math.round(P/x)),C=Math.floor(F()*5),O=Xt[y%3],U=[4666672,8613967,7235672,5325881,7620138][y%5];let E=0;for(let M=0;M<T;M++){const R=M===T-1?1:(M+1+(F()-.5)*.36)/T,B=(l.dense?.008:.035)*F()/T;if(a.rod(U,A.Matte,f(E),f(R),s?.0049:.009,s?5:3),F()>(l.dense?.023:.074)){const z=E+B,k=R-B,L=f(z),D=f(k),p=.13+.78*F();if(n.push({start:L,end:D,length:x*(.79+.5*F())*(F()<.16?.55:1),dye:O[(C+M)%5],bright:.63+F()*.58,depth:l.cover??.31,roll:s&&(y+M*7)%13<4?.58+.041*(M%11):0,deformation:[F()*63,u*(k-z)**2,p,F()*2-1]}),s&&(M%4===0||F()<.17)){const[w,S,j]=L;a.rod(U,A.Matte,[w-.007,S-.009,j-.005],[w+.009,S+.009,j+.005],.009,5),a.rod(U,A.Matte,[w,S,j],[w+.008,S-.034*F(),j+.013],.0035,4)}}E=R}}s&&n.sort((l,v)=>l.depth-v.depth);const r=new ht(1,1,s?10:3,s?7:2),h=new Float32Array(4*n.length);r.setAttribute("weave",new Ze(h,4)),r.setAttribute("stackDepth",new Ze(new Float32Array(n.flatMap(l=>[l.depth,l.roll])),2));const d={...e,wind:{value:new Re},breeze:{value:0},elapsed:{value:0},...o?{courtFloor:{value:o.origin},courtAxis:{value:o.axis},railOffset:{value:o.rail}}:{}},m=new ge({uniforms:d,vertexShader:Zt,fragmentShader:Kt,defines:o?{LOOKOUT:1}:{},glslVersion:je,side:qe}),i=new Qe(r,m,n.length);i.name=s?"顶边系索布片":"临崖栈道幡索";const c=new Me,g=new le;return n.forEach(({start:l,end:v,length:b,dye:y,bright:x,deformation:u},f)=>{c.set(v[0]-l[0],0,0,l[0],v[1]-l[1],b,0,l[1],v[2]-l[2],0,1,l[2],0,0,0,1),i.setMatrixAt(f,c),i.setColorAt(f,g.setHex(y).multiplyScalar(x)),h.set(u,f*4)}),i.computeBoundingSphere(),i.boundingSphere&&(i.boundingSphere.radius+=1.3),{flags:i,update(l,v){const b=$.degToRad(l.motion.windAzimuthDeg);d.wind.value.set(Math.sin(b),-Math.cos(b)),d.breeze.value=l.motion.windScale,d.elapsed.value=v.motionTimeS},dispose(){i.dispose(),m.dispose()}}}const Y={x:142,z:65,rail:7.7,halfWidth:14.5,yaw:1.833};function Lt(t){return t.heightAt(Y.x,Y.z)+.28}function $t(t,a){const e=Ie(404190),s=new Te,o=new Te,n=Y.halfWidth*2,r=-7.7,h=Lt(t),d=n/12,m=8734009,i=7420206;s.box(5984582,A.Plinth,0,-.79,-4,n+.7,1.46,8.47),s.box(6766132,A.Matte,0,-.08,-4,n+.7,.12,8.48);const c=(M,R,B,z,k)=>{for(let L=0;L<47;L++){const D=-L*.177,p=-(L+1)*.177,w=B-.056,S=k?.9+.19*e():.88+.02*e()+.21*e();s.quad(z,A.Wood,[M,B,D],[R,B,D],[R,B,p],[M,B,p],S),s.quad(z,A.Wood,[M,w,p],[M,w,D],[M,B,D],[M,B,p],S,.73),s.quad(z,A.Wood,[R,w,D],[R,w,p],[R,B,p],[R,B,D],S,.73)}for(const L of[0,-47*.177])s.quad(z,A.Wood,[M,B-.056,L],[R,B-.056,L],[R,B,L],[M,B,L],.81)};c(-n*.5-.325,n*.5+.325,.0195,10446933,!1);for(let M=0;M<8;M++){const R=3.04+M*.93,B=M===7?n/2+.325:R+.93,z=(M+1)*.166;s.box(7686454,A.Riser,(R+B)/2+.006,z-.118,-4.158,B-R-.012,.156,8.32,.83,.68),s.box(4402212,A.Matte,(R+B)/2+.003,z-.049,-4.158,B-R-.008,.016,8.32),c(R-.012,B-.012,z+.014,9790801,!0)}const g=M=>.166*$.clamp((M-2.098)/.93,0,8),l=(M,R)=>R+g(M)-Math.min(.55,g(M))*Math.min(1,R/1.23),v=M=>M*d-Y.halfWidth,b=[-n/2,2.098,2.098+.55*.93/.166,9.538,n/2];function y(M,R,B,z,k,L=1){const D=(p,w,S)=>[p,l(p,B)+z*w,r+k*S];for(let p=1;p<b.length;p++){const w=b[p-1],S=b[p];for(const j of[-.5,.5])s.quad(M,R,D(w,-.5,j),D(S,-.5,j),D(S,.5,j),D(w,.5,j),1,L),s.quad(M,R,D(w,j,.5),D(S,j,.5),D(S,j,-.5),D(w,j,-.5))}}y(5849138,A.Matte,.04,.088,.3);for(const M of[.25,.61,1.04])y(m,A.Matte,M,.116,.092,.71),y(11362628,A.Wood,M+.067,.017,.099);const x=new Me().makeRotationY(Y.yaw);x.setPosition(Y.x,h,Y.z);const u=(M,R,B)=>new V(M,l(M,R),r+B).applyMatrix4(x).toArray(),f=[],F=Array.from({length:13},()=>1.21+e()*.24);for(let M=0;M<=12;M++){const R=v(M),B=l(R,1.24),z=.166*$.clamp(1+Math.floor((R-3.028)/.93),0,8);if(s.box(i,A.Wood,R,(B+z)/2,r,.165,B-z,.17),s.box(9655100,A.Wood,R,B+.006,r,.198,.042,.2),s.box(6832431,A.Matte,R,B+.04,r,.18,.065,.183,1,1,.021),Math.abs(R)>8.9)continue;const k=5+Math.floor(e()*4);for(let L=0;L<k;L++){let D=function(H,Z){const Q=H*Math.PI*2,X=S/Math.max(Math.abs(Math.cos(Q)),Math.abs(Math.sin(Q)));return[R+X*Math.cos(Q),w+j*Math.cos(Q)+.012*Math.sin(Q*3+L)+Z*W*(.65+.21*Math.cos(Q*2)),r+X*Math.sin(Q)]},p=function(H,Z){const Q=q+H*4.2;return[G[0]+Z*W*Math.cos(Q)+K*H,G[1]-H*N+.009*Math.sin(H*7)+Z*.011,G[2]+.089*H+Z*W*Math.sin(Q)]};const w=l(R,1.266-.19*e()),S=.101+.029*e(),j=(e()-.5)*.115,I=[12095576,9319717,2310751,11838340,7614755,3498571][(M+L)%6],W=.024+.039*e();for(let H=0;H<12;H++){const Z=H/12,Q=(H+1)/12;s.quad(I,A.Matte,D(Z,-1),D(Q,-1),D(Q,1),D(Z,1),.55+.32*e(),.56)}const _=.11+e()*.29,G=D(_,1),N=.085+.24*e(),q=e()*7.5,K=(e()-.5)*.16;for(let H=0;H<6;H++)s.quad(I,A.Matte,p(H/6,-1),p(H/6,1),p((H+1)/6,1),p((H+1)/6,-1),.63+.27*e(),.76)}}[[1.14,-.38,.27],[1.08,-.28,.34],[1.29,-.16,.26],[1.07,-.04,.35],[.86,.034,.32],[.62,.075,.36],[.38,.144,.32],[1.13,.18,.43],[.65,.235,.26],[.43,.277,.31],[.91,.32,.35],[1.15,.375,.27],[.91,.41,.22],[1.27,.25,.33],[1.19,.466,.274],[1.17,.52,.17]].forEach(([M,R,B],z)=>{let k=1;const L=p=>{const w=M+(F[p]-1.33)*.66+(e()-.5)*(z===15?.28:.154),S=(e()-.5)*.14,j=R+(e()-.5)*.08,I=u(v(p)+S,w,j);return o.rod(z%2?10319175:7946803,A.Matte,u(v(p),Math.min(1.26,w+.046),0),I,.012,5),I};let D=L(k);for(;k<11;){const p=Math.min(11-k,e()<(z===14?.74:.38)?2:1);k+=p;const w=L(k);f.push({from:D,to:w,size:B*(.82+.29*e()),seed:z*31+k,sag:(.026+(z>=13?.065:.117)*e())*p,dense:!0,cover:Math.max(.069,.59-R*1.16)}),D=w}});for(let M=2;M<10;M++){const R=M%2===0,B=R?.46:F[M]-.1,z=R?F[M+1]-.2:.43,k=(L,D,p)=>{const w=u(v(L),D,p);return o.rod(9991772,A.Matte,u(v(L),Math.min(D,1.26),0),w,.008,5),w};f.push({from:k(M,B,.4),to:k(M+1,z,.43),sag:.09+e()*.17,size:.18+e()*.08,seed:703+M,dense:!0,cover:.1}),f.push({from:k(M,F[M],.08),to:k(M+1,F[M+1],-.12),sag:.11+.15*e(),size:.22+e()*.08,seed:903+M,dense:!0,cover:.29})}const T=He(a,"DECK",[Math.cos(Y.yaw),-Math.sin(Y.yaw)],[1,0,0,Y.rail]),C=new he,O=new he;C.name="雾浓顶铺面与栏杆",O.name="雾浓顶五色经幡";const U=s.mesh("近台·旧木板与红栏",T);U.matrix.copy(x),U.matrixAutoUpdate=!1,C.add(U);const E=kt(f,o,a,!0,{origin:new V(Y.x,h,Y.z),axis:new Re(Math.cos(Y.yaw),-Math.sin(Y.yaw)),rail:Y.rail});return O.add(E.flags,o.mesh("绳股和系扣",T)),{group:C,cloth:O,update(...M){E.update(...M);const[{motion:R},B]=M,z=-Math.cos($.degToRad(R.windAzimuthDeg)+Y.yaw);T.uniforms.clothWind.value.set(z*R.windScale,B.motionTimeS)},dispose(){E.dispose(),T.dispose()}}}function tt(t,a,e){const s=typeof document>"u"?null:document.createElement("canvas");s&&(s.width=t,s.height=a);const o=s?.getContext("2d");if(!o||!s||typeof Path2D>"u"){const r=new fe(new Uint8Array(4),1,1);return r.needsUpdate=!0,r}o.lineJoin="round",o.lineCap="round",e(o);const n=new Tt(s);return n.anisotropy=4,n}function De(t,a,e=2,s=!1){const o=new Path2D(a);t.lineWidth=e,s&&t.fill(o),t.stroke(o)}function Jt(t){const a=(e,s=2.6,o=!1)=>De(t,e,s,o);a("M80 146 Q81 132 99 122 L97 106 L111 119 L122 107 L121 121 Q136 116 153 135 Q164 155 177 158 C194 166 226 143 250 156 Q271 164 265 186 L255 211 L282 227 L276 262 L266 269 L262 261 L268 234 L237 222 L229 199 Q205 210 166 203 L150 228 L129 265 L114 269 L119 257 L128 249 L142 212 Q115 193 117 158 L100 154 L82 168 L70 160 Z",4),a("M122 187 L95 199 L75 224 L61 226 L68 215 L91 190 L116 174 M239 220 L246 233 L229 251 L225 266 L210 271 L213 258 L229 231 L217 205",3.8),a("M261 165 C281 155 303 178 320 144 Q318 170 283 179 C302 181 314 170 322 170 Q300 198 264 185 M260 170 Q292 183 316 159"),a("M120 121 Q145 106 161 122 L149 124 Q171 125 178 139 L163 136 L179 157 L155 146 M117 124 Q140 126 145 148 M106 131 L86 149 L92 158 M74 153 L84 159 M98 154 Q124 171 138 141 M122 146 Q137 173 162 176 L146 196 M135 176 Q145 163 156 165"),a("M101 139 L108 137 L104 142 Z",2,!0),a("M168 158 L177 189 Q199 203 219 188 L231 155 L214 147 L184 150 Z M174 165 L223 162 M176 171 L219 170 M185 176 L200 184 L212 176"),a("M173 151 C160 138 184 122 189 138 Q188 126 200 113 Q209 122 210 138 C219 121 240 142 225 153 Z M196 132 Q201 124 205 133 M185 153 L185 144 M209 152 L213 141");for(let e=0;e<4;e++)t.save(),t.translate(192,192),t.rotate(e*Math.PI*.5),t.translate(-192,-192),a("M97 75 C87 65 89 47 106 45 C129 42 120 70 107 61 C111 60 112 54 106 54 C97 56 105 69 119 64 Q151 50 186 63 Q170 69 157 79 Q134 90 119 79 Q110 74 97 75 M128 72 Q142 64 158 66 M205 68 C235 55 242 76 266 64 Q257 83 237 79 Q218 70 205 68",2.8),a("M83 92 Q62 94 53 76 Q49 66 58 56 L53 48 L66 49 Q80 39 84 53 L78 58 L67 57 L70 69 Q75 66 81 69 Q89 71 83 84 L73 80 M63 60 Q63 75 77 86 M39 87 Q51 95 54 86 L50 98 L68 96",2.7),t.restore();a("M103 296 C72 267 54 294 77 303 Q87 304 87 294 M84 308 Q125 319 152 292 Q121 299 108 298 M251 298 Q277 277 298 291 Q320 301 296 311 Q283 304 295 299",3)}function eo(t){const a=(e,s=3,o=!1)=>De(t,e,s,o);a("M41 106 Q35 96 50 94 Q70 109 90 94 Q104 80 90 72 Q69 60 51 69 L36 61 Q39 47 56 32 L66 30 L62 21 L77 25 Q104 11 127 21 Q143 34 146 53 L156 61 L142 60 Q156 74 143 91 L135 81 Q130 103 110 112 Q80 117 63 128 L45 125 L65 119 Q49 118 41 106Z",3),a("M55 35 Q79 11 111 26 Q145 52 122 72 L111 59 L117 78 L102 68 L108 85 L96 75 L95 57 L84 65 Q91 46 73 39 L66 46 L64 35 L44 54 L49 42Z",2,!0),a("M68 51 L77 49 L71 55 Z M44 58 L60 57 L50 65Z",3,!0),a("M69 88 L72 76 L79 82 L89 74 L91 85 L84 91 L77 90 M56 68 Q54 80 71 83 M42 74 Q46 91 64 88"),a("M116 22 Q158 9 178 34 Q193 57 170 71 Q151 72 161 47 Q165 63 173 52 Q175 33 147 39 L159 55 L140 40 M124 72 L136 84 L133 70 Q174 94 140 116 L152 99 Q123 124 114 116 L96 126 Q98 115 114 102Z",2.5,!0),a("M87 97 Q68 111 51 96 M109 90 Q104 105 81 110 M123 30 Q150 41 134 61 M47 109 Q72 115 83 108 M113 113 Q81 128 88 135 L66 131")}function to(){const t=tt(384,384,e=>{e.strokeStyle=e.fillStyle="#ffffff",Jt(e)}),a=tt(768,160,e=>{e.strokeStyle=e.fillStyle="#00ff00";for(const s of[-1,1])e.save(),e.translate(384+s*265,2),e.scale(-s*1.28,1.03),eo(e),e.restore();e.strokeStyle=e.fillStyle="#ff0000";for(let s=0;s<4;s++)e.save(),e.translate(384,80),e.rotate(s*Math.PI/2),De(e,"M-6 -7 L-7 -22 L-21 -32 Q-27 -46 -14 -52 Q-19 -39 -9 -36 L-10 -53 L0 -70 L10 -53 L9 -36 Q19 -39 14 -52 Q27 -46 21 -32 L7 -22 L6 -7 Z",4),De(e,"M0 -13 L0 -53 M-12 -25 L12 -25 M-12 -19 L12 -19",4),e.restore();De(e,"M0 1 L61 1 Q26 80 61 159 L0 159 Z M768 1 L707 1 Q742 80 707 159 L768 159 Z",3,!0)});return{uniforms:{stamp:{value:t},bandMask:{value:a}},dispose(){t.dispose(),a.dispose()}}}const oo=14802904,Fe=13551801,ve=12092469,At=5717287;function ao(t,a){const e=[[-.23,0],[-.34,.31],[-.37,.51],[-.34,.66],[-.27,.73],[-.21,.82],[-.11,.84],[0,.94],[.11,.84],[.21,.82],[.27,.73],[.34,.66],[.37,.51],[.34,.31],[.23,0]];function s(o,n,r){const[h,d]=e[o],m=.46+(d-.46)*n;return[h*n*a,(2.78+m)*a,(-.715-.185*m-r)*a]}for(let o=0;o<e.length;o++){const n=(o+1)%e.length;for(const[d,m,i,c,g]of[[1,.92,.012,.065,ve],[.92,.72,.065,.065,10183977],[.72,.68,.065,.039,14922580],[.68,.61,.039,.01,At]])t.quad(g,A.Metal,s(o,d,i),s(n,d,i),s(n,m,c),s(o,m,c));t.quad(2178362,A.Glass,s(o,.61,.01),s(n,.61,.01),s(n,0,.01),s(o,0,.01));const r=s(o,.82,.08),h=[10628640,1343623,12156981,2115959][o%4];t.lathe(h,A.Metal,r[0],r[2],[[0,r[1]-.042*a],[.041*a,r[1]],[0,r[1]+.042*a]],8)}for(let o=-4;o<=4;o++)t.lathe(ve,A.Metal,.057*o*a,-.845*a,[[0,2.723*a],[.036*a,2.77*a],[0,2.815*a]],7);t.box(ve,A.Metal,0,2.765*a,-.777*a,.57*a,.091*a,.145*a)}function no(t,a=1,e=0){const s=a,o=[oo,14605523,15131353,14276560][e%4],n=(i,c,g,l=o,v=A.Plaster,b=1,y=.008)=>{t.box(l,v,0,(c+g)*.5*s,0,i*s,(g-c)*s,i*s,b,.84,y*s)};n(4.14,-.24,.013,Fe,A.Plinth,.44),n(4.17,.003,.5,o,A.Plinth,.92,.028),n(4.19,.49,.54,Fe),n(3.61,.53,.89,o,A.Plinth,1,.025),n(3.67,.86,.92),n(3.31,.92,1.01,Fe),n(3.09,1.01,1.09),n(2.96,1.08,1.59,o,A.Waist,.83),n(3.1,1.575,1.665,Fe,A.Plaster,.79),n(3.29,1.66,1.735),n(3.46,1.73,1.945,o,A.Painted),n(3.48,1.938,1.98,Fe);const r=e===12||e===5||e===1,h=r?4:e%3===0?6:4;for(let i=0;i<h;i++){const c=1.974+i*.76/h,g=2.82-i*.99/h,l=c+.76/h+.004;if(r){const v=g*.5;t.lathe(o,A.Plaster,0,0,[[v*s,c*s],[(v-.012)*s,l*s],[(v-.41)*s,l*s]],32)}else n(g,c,l)}!r&&e%3!==0&&t.lathe(o,A.Plaster,0,0,[[.99*s,2.64*s],[.94*s,2.77*s],[.67*s,2.77*s]],24);const d=(i,c,g,l=24)=>{t.lathe(i,c,0,0,g.map(([v,b])=>[v*s,b*s]),l)};d(o,A.Plaster,[[.636,2.7],[.676,2.83],[.816,3.36],[.807,3.43],[.572,3.67],[.478,3.705],[0,3.72]]),ao(t,s),n(.76,3.69,3.79,At,A.Metal),n(.86,3.78,3.83,ve,A.Metal),n(.94,3.826,3.901,ve,A.Metal);const m=13;d(4797730,A.Matte,[[.353,3.89],[.155,4.813]],16);for(let i=0;i<m;i++){const c=3.89+i*.0712,g=.389-.0164*i;d(i%4===1?13410379:ve,A.Metal,[[g-.039,c],[g,c+.008],[g-.012,c+.048],[g-.034,c+.051]],18)}d(ve,A.Metal,[[.144,4.79],[.26,4.81],[.25,4.85],[.161,4.978],[.156,5.066],[0,5.076]],18);for(let i=0;i<11;i++){const c=(g,l)=>{const v=Math.PI*(.925*g/11+.0375);return[Math.cos(v)*(l?.179:.21)*s,(5.216-Math.sin(v)*(l?.125:.199))*s,-.005*s]};t.quad(10065288,A.Metal,c(i,!1),c(i+1,!1),c(i+1,!0),c(i,!0))}d(12884039,A.Metal,[[.02,5.074],[.104,5.117],[.132,5.202],[.101,5.29],[.045,5.324],[.078,5.387],[0,5.497]],14)}function ot(t){for(const e of[-1.52,1.52])t.box(7681579,A.Matte,e,.88,0,.13,1.76,.13);for(const e of[.37,1.36,1.69])t.box(7681579,A.Matte,0,e,0,3.18,.11,.15);t.box(6436647,A.Matte,0,1.825,0,3.45,.18,.89,1,1,.18);for(let e=-4;e<=4;e++){const s=e*.325;t.lathe(ve,A.Metal,s,0,[[.085,.41],[.14,.47],[.133,.52],[.133,1.12],[.146,1.18],[.043,1.25],[.04,1.35]],9)}}const pe=7880241,at=5451558,nt=10061941,Le=-15.4,io=18.6;function so(t){const s=2*Math.PI/6;for(let o=0;o<6;o++){const n=s*o,r=Math.cos(n)*2.12,h=Math.sin(n)*2.12;t.box(11774610,A.Plinth,r,-2.6,h,.29,5.25,.29),t.box(pe,A.Matte,r,1.53,h,.21,3.12,.21),t.box(13343822,A.Painted,r,2.76,h,.48,.27,.48);for(let i=0;i<3;i++)t.box(i===1?4547412:12092752,A.Matte,r,2.54+.118*i,h,.42+i*.18,.115,.42+i*.18);const d=(i,c)=>{const g=i*s;return[Math.cos(g)*(1-c)*3.04,3.31+1.6*c+c*c*.34,Math.sin(g)*(1-c)*3.04]},m=(i,c)=>{const g=d(o,c),l=d(o+1,c);return[g[0]+(l[0]-g[0])*i,g[1]+.43*(1-c)**4*(2*i-1)**4,g[2]+(l[2]-g[2])*i]};for(let i=0;i<10;i++){const c=i/10,g=c+.1;for(let l=0;l<4;l++){const v=l*.25;t.quad(i%2?9583396:11094053,A.Roof,m(c,v),m(g,v),m(g,v+.25),m(c,v+.25)),t.rod(i===0?9193005:12214582,A.Roof,m(c,v),m(c,v+.25),i===0?.071:.041,5)}t.rod(4352090,A.Matte,m(c,0),m(g,0),.079,6)}for(const i of[2.83,3.05,3.23]){const c=g=>[Math.cos(g)*2.45,i,Math.sin(g)*2.45];t.rod(i===3.05?13874290:3687741,A.Matte,c(n),c(n+s),.136,6)}for(let i=0;i<10;i++){const c=m((i+.5)/10,0);t.box(i%2?6698016:14270868,A.Matte,c[0]*.84,3.04,c[2]*.84,.13,.13,.14)}t.rod(12745025,A.Metal,m(0,0),[3.2*Math.cos(n),3.96,3.2*Math.sin(n)],.072,6)}t.lathe(7616544,A.Roof,0,0,[[.12,5.14],[.18,5.3],[.081,5.46],[0,5.66]],12)}function ro(t){for(const r of[-1,1]){const h=r*4.51;t.box(5982518,A.Plinth,h,-.36,0,2.46,1.19,2.65),t.box(10713911,A.Metal,h,2.89,0,2.3,5.61,2.31,1,.54,.31);for(const m of[-1,1]){const i=(c,g)=>[h+c,g,m*(1.17-g*.054)];t.quad(8531233,A.Matte,i(-1.01,.23),i(1.01,.23),i(.71,5.48),i(-.71,5.48),1,.54);for(let c=0;c<6;c++){const g=(x,u)=>i(Math.sin(x*Math.PI/3)*u,2.75+Math.cos(x*Math.PI/3)*u),l=g(c,.62),v=g(c+1,.62),b=g(c+.5,.47),y=i(0,2.75);for(const x of[l,v,b,y])x[2]+=m*.034;t.quad(c%2?7764817:11114580,A.Matte,y,l,b,v)}}const d=r*3.8;t.box(5318172,A.Matte,d,6.96,0,1.07,.19,.61),t.box(10713911,A.Metal,d,7.15,0,.91,.35,.37,1,.8,.094),t.rod(10713911,A.Metal,[.922*d,7.12,0],[.86*d,7.72,0],.091,7),t.box(10713911,A.Metal,.838*d,7.74,0,.32,.14,.16,1,1,.03);for(const m of[-1,1])t.rod(10713911,A.Metal,[.86*d,7.72,0],[.91*d,7.93,.1*m],.027)}for(const[r,h,d,m]of[[9.12,5.21,.53,8531233],[11.8,5.74,.27,10713911],[12.13,6.01,.26,5318172],[12.43,6.27,.11,10713911],[12.58,6.38,.25,8531233],[12.74,6.63,.24,10713911]])t.box(m,A.Matte,0,h+d*.5,0,r,d,1.6+h*.2);for(let r=-24;r<=24;r++)for(const h of[-1,1])t.box(13221024,A.Matte,r*.241,6.16,h*1.41,.128,.153,.12);const n=r=>[.67*Math.cos(Math.PI*r/12),7.96+.67*Math.sin(Math.PI*r/12),0];for(let r=0;r<24;r++)t.rod(10713911,A.Metal,n(r),n(r+1),.1,6),r%3===0&&t.rod(10713911,A.Metal,[0,7.96,0],n(r),.048,5);t.box(10713911,A.Metal,0,7.08,0,1.21,.46,1.1,1,1,.27),t.rod(10713911,A.Metal,[0,7.96,-.19],[0,7.96,.19],.165,9)}function lo(t){function o(n,r,h,d,m,i){t.box(5919045,A.Plinth,n,-1.1,r,h+.33,2.64,d+.56,1,.43),t.box(13024936,A.Plaster,n,m*.5,r,h,m,d,.97,.64),t.box(5453102,A.Matte,n,m-.21,r,h+.14,.38,d+.15),t.box(4208951,A.Roof,n,m+.03,r,h+.61,.21,d+.57);const c=r+d*.5;i&&(t.box(6897199,A.Matte,n,m-1.14,c+.15,h+.13,1.65,.45),t.box(5586228,A.Wood,n,m-2.02,c+.21,h+.47,.2,.62));const g=Math.floor(h/1.53);for(let l=0;l<g;l++){const v=n+(l-(g-1)*.5)*1.44;i&&t.box(2635066,A.Glass,v,m-1.18,c+.39,1.19,1.24,.068),l%3===0?t.box(5453102,A.Matte,v,1.24,c+.045,1.06,2.46,.13):l%3===1&&t.box(2635066,A.Glass,v,1.76,c+.06,.98,.91,.09)}for(const l of[-1,1])for(let v=0;v<2;v++){const b=n+l*(h*.5+.052),y=r+(v-.5)*d*.4;t.box(5453102,A.Matte,b,2,y,.12,1.33,1.29),t.box(2635066,A.Glass,b+l*.07,2,y,.08,1.08,1.07)}for(const l of[-1,1])t.box(5453102,A.Matte,n+h*l*.481,m*.5,c+.1,.22,m,.29);t.box(10193001,A.Sandstone,n,.092,c+.55,h+.36,.19,1.2)}o(0,0,15.4,7.4,5.86,!0),o(10.73,.52,6.1,6.08,3.75,!1)}function co(t,a,e,s){const[[o,n],[r,h]]=t,d=Math.hypot(r-o,h-n),m=d/13,i=(r-o)/d,c=(h-n)/d,g=-Math.atan2(c,i),l=([p,w,S])=>[o+p*i-S*c,w,n+p*c+S*i],v=(p,w)=>a.heightAt(o+p*i-w*c,n+p*c+w*i),b=p=>1.15+.0176*p,y=He(e,"TOWERS",[i,c],[m,1.15,.0176,0]),x=new Te,u=[],f=Ie(1289);for(let p=0;p<13;p++){const w=(p+.5)*m,S=b(w);no(x.at(w,S,0),1,p),s(l([w,S+.237,-2.25]),.67,.18,.14),x.box(4209975,A.Matte,0,.048,-2.29,.25,.16,.18),x.box(4407093,A.Matte,0,.149,-2.29,.31,.1,.235,1,1,.027),x.box(9601115,A.Glass,0,.201,-2.29,.245,.009,.17)}ot(x.at(d+.3,b(d),0)),ot(x.at(-.4,b(0),0));const F=-47,P=d+12,T=p=>b(p)+Math.min(2.68,Math.max(0,-p)*.088);x.at(0,0,0);const C=p=>{const w=T(p),S=Math.max(0,-p)*.23,j=Math.max(Math.min(3.65,1.79-Math.min(.075*p,.023*p)),3.18-.034*Math.abs(p-77),3.57-.032*Math.abs(p-124),Math.min(3.25,b(p)-.077),v(p,-8.7)+.135);return[[p,Math.min(w-4.2,v(p,8.95+S)-.32),8.95+S],[p,w,8.95+S],[p,w,5.61],[p,w-.035,5.61],[p,w-.035,-2.55],[p,j+.16,-4.26],[p,j+.17,-4.61],[p,j,-4.61],[p,j,-8.7],[p,Math.max(j-.078,v(p,-12.88)+.155),-12.88],[p,v(p,-14.25)+.15,-14.25],[p,v(p,-14.25)-1.4,-14.25]]},O=[[6838085,A.Plinth],[9985870,A.Wood],[at,A.Matte],[11443071,A.Sandstone],[11048574,A.Sandstone],[9930610,A.Kerb],[7759704,A.Plinth],[5920853,A.Road],[5920853,A.Road],[8416340,A.Earth],[5852223,A.Earth]];let U=C(F);for(let p=F+1;p<P+1;p++){const w=C(p);for(let S=0;S<O.length;S++)x.quad(...O[S],U[S],w[S],w[S+1],U[S+1]);U=w}for(const[p,w]of[[F,-1],[P,1]]){const S=I=>[I[0],v(I[0],I[2])-1.5,I[2]];let j=C(p);for(let I=1;I<7;I++)x.quad(nt,A.Plinth,S(j[I]),S(j[I+1]),j[I+1],j[I],1,.52);for(let I=1;I<=68;I++){const W=p+w*I,_=C(W);for(const G of[j,_])G[4]=[G[0][0],v(G[0][0],-1.65)-.28,-1.65],G[5][1]=G[6][1]=G[7][1]+.025;for(let G=4;G<=10;G++){const[N,q]=O[G];x.quad(G===4?8416340:N,G===4?A.Earth:q,j[G],_[G],_[G+1],j[G+1])}j=_}}const E=-18.5;ro(x.at(E,C(E)[8][1],-8.7,-Math.PI/2)),x.at(0,0,0);const M=(p,w)=>{const S=$.smoothstep(-w+.51*Math.sin(p*.93),39.1,45.4);return[p,v(p,w)+.125+.045*Math.sin(p*1.9+w)-.31*S,w]};for(let p=-48;p<155;p+=2)for(let w=0;w<12;w++){const S=-14.25-w*1.85;x.quad(9008219,A.Earth,M(p,S),M(p+2,S),M(p+2,S-1.85),M(p,S-1.85),.85+.2*f())}for(let p=-48;p<76;p+=2)for(let w=12;w<17;w++){const S=-14.25-w*1.85;x.quad(9008219,A.Earth,M(p,S),M(p+2,S),M(p+2,S-1.85),M(p,S-1.85),.94)}const R=(p,w)=>{const S=2*Math.floor(p/2),j=-14.25-1.85*Math.floor((-14.25-w)/1.85),I=(p-S)/2,W=(j-w)/1.85,_=M(S,j)[1],G=M(S+2,j-1.85)[1],N=I>W?M(S+2,j)[1]:M(S,j-1.85)[1];return _*(1-Math.max(I,W))+N*Math.abs(I-W)+G*Math.min(I,W)};for(let p=0;p<445;p++){const w=-3+f()*144,S=-14.52-f()*24,j=.035+Math.pow(f(),3)*.29,I=w<75&&S<-29.05?Math.max(R(w,S),v(w,S))-.09*j:v(w,S)+.116;x.at(w,I,S,f()*3.14),x.box([10457473,6511952,8746081][p%3],A.Earth,0,j*.23,0,j*1.57,j*.94,j*1.14,1,.51,.28*j)}for(let p=0;p<63;p++){const w=20+f()*119,S=-15-f()*20,j=.3+f()**2*1.5;for(let I=0;I<9;I++){const W=w+(f()-.5)*j*2,_=S+(f()-.5)*j*1.5;x.at(W,v(W,_)+.075,_,f()*Math.PI*2);const G=j*(.21+.39*f()),N=.67*G;for(let q=-1;q<=1;q++){const K=N*q*.73;x.quad([5066284,4409388,5854770,7104057][(p+I)%4],A.Foliage,[-N,0,0],[N,0,0],[K+N*.34,G*.86,N*.2],[K-N*.22,G*(.73+f()*.37),-.24*N],.6+f()*.61,.26)}}}lo(x.at(7.8,v(7.8,-19)+.16,-19.3));const B=76,z=(P-F)/B;function k(p,w){return[p,T(p)+w,8.8+Math.max(-p,0)*.23]}for(let p=0;p<=B;p++){const w=F+p*z;if(x.at(...k(w,0)),x.box(pe,A.Matte,0,.55,0,.121,1.12,.121),x.box(at,A.Matte,0,1.131,0,.149,.059,.15),x.at(0,0,0),p>0&&Math.abs(w-.5*z-Le)>1.65)for(const S of[.27,.61,1.01])x.rod(pe,A.Matte,k(w-z,S),k(w,S),.052,4);if(p>=4&&p%4===0){if(w>Le-1.65&&w-4*z<Le+1.65)continue;for(let S=0;S<(w<0?5:2);S++){const j=I=>{const W=k(I,1.1-S*(I<0?.165:.24));return W[2]+=.055+S*.08,l(W)};u.push({from:j(w-4*z),to:j(w),sag:.12+f()*.21,size:.28+f()*.06,seed:p+S*3})}}}for(const p of[F,P]){const w=k(p,0)[2],S=Math.ceil((w-2.5)/z);for(let j=1;j<=S;j++){const I=(w-2.5)/S,W=w-j*I;x.at(p,T(p),W),x.box(pe,A.Matte,0,.56,0,.12,1.12,.12);for(const _ of[.28,.61,1.01])x.box(pe,A.Matte,0,_,I*.5,.075,.087,I)}}const L=T(Le);x.at(Le,L,io),x.box(nt,A.Plinth,0,-.21,0,5.62,.37,5.5),x.box(8868932,A.Wood,0,-.026,0,5.6,.06,5.48),x.box(8934725,A.Wood,0,-.071,-4.85,3.6,.19,5.83),so(x);for(const p of[-1,1]){x.box(pe,A.Matte,p*1.73,.95,-4.82,.106,.109,5.2),x.box(pe,A.Matte,p*1.73,.47,-4.82,.081,.092,5.2);for(let w=0;w<4;w++)x.box(pe,A.Matte,p*1.73,.53,-2.25-w*1.72,.13,1.06,.13);for(let w=0;w<7;w++){const S=Le+p*(3+w*1.9);u.push({from:l(x.world([p*2.12,2.55-.16*w,0])),to:l(k(S,1.1)),sag:.45+.135*w,size:.31+.07*f(),seed:59+w*11+p})}}const D=x.mesh("十三迎宾塔·路缘·栈道与观景亭",y);return D.position.set(o,0,n),D.rotation.y=g,{mesh:D,lines:u,mat:y}}function St(t){return t.foreground===!0&&(t.framing==="standard"||t.framing==="overview")}function fo(t,a,e,s){const o=to(),n={...e,...o.uniforms},r=co(t,a,n,s),h=new Te,d=kt(r.lines,h,n,!1),m=new he;m.name="雾浓顶迎宾台",m.add(r.mesh,d.flags,h.mesh("木栈道与亭柱之间的绳索",r.mat));const i=$t(a,n);return m.visible=i.cloth.visible=i.group.visible=!1,{objects:[m,i.group,i.cloth],update(c,g,l,v){const b=St(c.camera);m.visible=b||c.camera.framing==="stupasSide",i.cloth.visible=i.group.visible=b,b&&i.update(c,g),m.visible&&(d.update(c,g),r.mat.uniforms.lanterns.value=l,r.mat.uniforms.lanternColor.value.copy(v))},dispose(){o.dispose(),r.mat.dispose(),d.dispose(),i.dispose()}}}const{clamp:de,degToRad:Oe,radToDeg:Ue}=$;function ho(t,a){const e=Oe(t),s=Oe(a),o=Math.cos(s);return new V(Math.sin(e)*o,Math.sin(s),-Math.cos(e)*o)}function Ce(t,a,e,s){const o=[];for(const c of e){const g=new V(...c).applyMatrix4(t.matrixWorldInverse);if(g.z>-t.near)continue;const l=g.applyMatrix4(t.projectionMatrix);l.z>1||o.push([(1+l.x)*.5,(1-l.y)*.5])}if(o.length===0)return null;const n=o.map(([c])=>c),r=o.map(([,c])=>c),h=de(Math.min(...n)-s,0,1),d=de(Math.max(...n)+s,0,1),m=de(Math.min(...r)-s,0,1),i=de(Math.max(...r)+s,0,1);return h<d&&m<i?{id:a,left:h,top:m,right:d,bottom:i}:null}function uo(t,a){const[e,s,o,n]=t.camera.referencePose,[r,h]=t.landmarks.temple,d=t.landmarks.nearStupas[0].map((u,f)=>(u+t.landmarks.nearStupas[1][f])*.5),m=([u,f],F)=>[u,a.heightAt(u,f)+F,f],i=Object.values(t.camera.subjects),c=t.camera.subjects.Kawagarbo,g=Object.entries(t.landmarks.buildings).filter(([u])=>u!=="740111694").map(([,u])=>m(u.center,8)),l=t.landmarks.roads.flat().filter(([u])=>u<-1900).map(u=>m(u,1)),v=(u,f)=>Ue(Math.atan2(u,-f)),b=v(r,h),y=-30,x=30;return{defaultAzimuthDeg:e,defaultElevationDeg:s,minPanDeg:y,maxPanDeg:x,apply(u,f,F){const P=Math.max(.22,F.widthCssPx/Math.max(F.heightCssPx,1)),T=P<.85,C=de(f.panDeg,y,x);u.position.set(...t.camera.point);let O=e+(T?9:0)+C,U=s,E=o,M=T?de(30*P+13,22,39):de(62+(P-1.1)*16,57,n);if(u.near=14,f.framing==="overview")O=e+C,M=T?77:Math.min(102,n+13);else if(f.framing==="templeTelephoto")O=b+de(C,-3,3),U=Ue(Math.atan2(a.heightAt(r,h)+5-u.position.y,Math.hypot(r,h))),M=T?1.65:2.4,E=0;else if(f.framing==="stupasSide"){const[B,z]=d,k=B+32,L=z+20;u.position.set(k,a.heightAt(k,L)+4.8,L),O=v(B-k,z-L)+de(C,-15,15),U=Ue(Math.atan2(a.heightAt(B,z)+2.2-u.position.y,Math.hypot(32,20))),E=0,M=T?46:66,u.near=1.5}St(f)&&(u.position.set(Y.x,Lt(a)+2.48,Y.z),u.near=.6,U=T?4.8:4.2,E=0,T||(M=Math.max(M,80)));const R=ho(O,U);u.up.set(0,1,0),u.lookAt(u.position.clone().add(R)),u.rotateZ(Oe(E)),u.aspect=P,u.fov=Ue(2*Math.atan(Math.tan(Oe(M)*.5)/P)),u.far=104e3,u.updateProjectionMatrix(),u.updateMatrixWorld(!0)},protectedRegions(u){return[Ce(u,"ridge",i,.026),Ce(u,"mainPeak",c?[c]:[],.049),Ce(u,"village",g,.023),Ce(u,"road",l,.009)].filter(f=>f!==null)}}}function Be(t,a){let e=0,s=a.length-1;for(;s-e>1;){const o=Math.floor((e+s)/2);a[o]<=t?e=o:s=o}return e}function po(t,a,e,s=new Set){const{x:o,z:n,heightStepM:r,tileCells:h,strides:d}=t,m=o.length*n.length,i=(o.length-1)/h,c=(n.length-1)/h;if(a.byteLength!==m*4)throw new Error("地形高程文件长度与清单不符");const g=new DataView(a,0,m*2),l=new Int8Array(a,m*2),v=(U,E)=>E*o.length+U,b=(U,E)=>g.getUint16(v(U,E)*2,!0)*r-e,y=U=>U%h===0,x=(U,E)=>Math.floor(E/h)*i+Math.floor(U/h),{lerp:u}=$;function f(U,E,M="high"){if(U<o[0]||U>o.at(-1)||E<n[0]||E>n.at(-1))return Number.NaN;const R=Be(U,o),B=Be(E,n),z=d[M][x(R,B)],k=R-R%z,L=B-B%z,D=k+z,p=L+z;if(z>1&&(y(k)||y(D)||y(L)||y(p))){const G=(k+D)/2,N=(L+p)/2,q=U-o[G],K=E-n[N],H=q<0?k:D,Z=K<0?L:p,Q=Math.abs(q/(o[H]-o[G])),X=Math.abs(K/(n[Z]-n[N])),ee=Math.max(Q,X),J=b(G,N);if(ee===0)return J;if(Q>=X){const re=n[N]+K/ee,ae=y(H)?Math.min(p-1,Math.max(L,Be(re,n))):L,ce=y(H)?ae+1:p;return u(J,u(b(H,ae),b(H,ce),(re-n[ae])/(n[ce]-n[ae])),ee)}const oe=o[G]+q/ee,te=y(Z)?Math.min(D-1,Math.max(k,Be(oe,o))):k,ie=y(Z)?te+1:D;return u(J,u(b(te,Z),b(ie,Z),(oe-o[te])/(o[ie]-o[te])),ee)}const w=(U-o[k])/(o[D]-o[k]),S=(E-n[L])/(n[p]-n[L]),j=b(k,L),I=b(D,L),W=b(k,p);if(w+S<=1)return j+(I-j)*w+(W-j)*S;const _=b(D,p);return _+(W-_)*(1-w)+(I-_)*(1-S)}function F(U,E,M,R){const B=(E-U+1)*(R-M+1),z=new Float32Array(B*3),k=new Int8Array(B*3);let L=0;for(let D=M;D<=R;D++)for(let p=U;p<=E;p++){const w=v(p,D);z[L]=o[p],z[L+1]=b(p,D),z[L+2]=n[D];const S=l[w*2],j=l[w*2+1];k[L]=S,k[L+1]=Math.round(Math.sqrt(Math.max(0,16129-S*S-j*j))),k[L+2]=j,L+=3}return{position:new me(z,3),normal:new me(k,3,!0)}}function P(U,E,M,R,B){for(let z=M;z<M+h;z+=R)for(let k=E;k<E+h;k+=R){const L=k+R,D=z+R,p=B(k,z),w=B(L,z),S=B(k,D),j=B(L,D);if(R===1||!y(k)&&!y(L)&&!y(z)&&!y(D)){U.push(p,S,w,w,S,j);continue}const I=B(k+R/2,z+R/2),W=y(k)?1:R,_=y(D)?1:R,G=y(L)?1:R,N=y(z)?1:R;for(let q=0;q<R;q+=W)U.push(I,B(k,z+q),B(k,z+q+W));for(let q=0;q<R;q+=_)U.push(I,B(k+q,D),B(k+q+_,D));for(let q=0;q<R;q+=G)U.push(I,B(L,D-q),B(L,D-q-G));for(let q=0;q<R;q+=N)U.push(I,B(L-q,z),B(L-q-N,z))}}const T=3,C=[];for(let U=0;U<c;U+=T){const E=Math.min(U+T,c);for(let M=0;M<i;M+=T){const R=Math.min(M+T,i),B=new Ke,z=[];for(let k=U;k<E;k++)for(let L=M;L<R;L++){if(s.has(k*i+L))continue;const D=L*h,p=k*h,w=D+h,S=p+h;let j=1/0,I=-1/0;for(let _=p;_<=S;_++)for(let G=D;G<=w;G++){const N=b(G,_);j=Math.min(j,N),I=Math.max(I,N)}const W=new Ke(new V(o[D],j,n[p]),new V(o[w],I,n[S]));B.union(W),z.push({tile:k*i+L,left:D,top:p,box:W})}C.push({box:B,blocks:z,left:M*h,top:U*h,right:R*h,bottom:E*h})}}function O(U,E){const M=new he;M.name=U;const R=new Map,B=d[U];function z(k){for(const[L,D]of C.entries()){const{box:p,blocks:w,left:S,top:j,right:I,bottom:W}=D;let _=R.get(L),G=0;if(k.intersectsBox(p))for(const[Z,Q]of w.entries())k.intersectsBox(Q.box)&&(G|=1<<Z);if(!G){_&&(_.mesh.visible=!1);continue}if(!_){const Z=w.reduce((ee,J)=>{const oe=B[J.tile],te=h/oe,ie=oe===1?0:8*(te-1)+4*te*(oe-1);return ee+(2*te*te+ie)*3},0),Q=new ue;D.attributes??=F(S,I,j,W),Q.setAttribute("position",D.attributes.position),Q.setAttribute("normal",D.attributes.normal),Q.setIndex(new me(new Uint16Array(Z),1).setUsage(Ut)),Q.boundingBox=p.clone(),Q.boundingSphere=p.getBoundingSphere(new Ct);const X=new ye(Q,E);X.frustumCulled=!1,M.add(X),_={mesh:X,mask:0},R.set(L,_)}if(_.mesh.visible=!0,_.mask===G)continue;_.mask=G;const N=[],q=(Z,Q)=>(Q-j)*(I-S+1)+Z-S;for(const[Z,Q]of w.entries())G&1<<Z&&P(N,Q.left,Q.top,B[Q.tile],q);const K=_.mesh.geometry,H=K.index;H.array.set(N),H.clearUpdateRanges(),H.addUpdateRange(0,N.length),H.needsUpdate=!0,K.setDrawRange(0,N.length)}}return{group:M,update:z,dispose(){for(const{mesh:k}of R.values())k.geometry.dispose();R.clear(),M.clear()}}}return{visibleTerrain:O,heightAt:f}}function mo(){const e=new Float32Array(147456),s=new Uint8Array(147456),o=(c,g)=>(g+384)%384*384+(c+384)%384;let n=91015;const r=()=>(n=Math.imul(1664525,n)+1013904223>>>0,n/4294967296);function h(c,g,l,v,b,y){const x=1/(l*l);for(let u=Math.floor(g-l);u<=g+l;u++)for(let f=Math.floor(c-l);f<=c+l;f++){const F=((f-c)*(f-c)+(u-g)*(u-g))*x;if(F>1)continue;const P=o(f,u),T=v+b*(1-F)+r()*.26;T>e[P]&&(e[P]=T,s[P]=y)}}for(let c=0;c<1710;c++){const g=r()*384,l=r()*384,v=2.9+6.6*r()**1.7,b=Math.floor(255*r()),y=.16+1.45*r()+v*.14;h(g,l,v,y*.35,y*.99,b);for(let x=0;x<9;x++){const u=x*2.4+.75*r(),f=r()*.76;h(g+v*f*Math.cos(u),l+v*f*Math.sin(u),v*(.19+.35*r()),y*(.82-.3*f),y*(.46+.38*r()),b)}}const d=new Uint8Array(147456*4),m=c=>Math.round(255*Math.max(0,Math.min(1,c)));for(let c=0;c<384;c++)for(let g=0;g<384;g++){const l=o(g,c);d[l*4]=m(.5+.19*(e[o(g-1,c)]-e[o(g+1,c)])),d[l*4+1]=m(.5+.19*(e[o(g,c-1)]-e[o(g,c+1)])),d[l*4+2]=m(.16+e[l]*.174),d[l*4+3]=s[l]}const i=new fe(d,384,384);return i.wrapS=i.wrapT=Ee,i.generateMipmaps=!0,i.magFilter=se,i.minFilter=we,i.needsUpdate=!0,i}function vo(t,a,e){const s=new ue,o=[.05,1,.1,0,-.32,0],n=[];for(let u=0;u<5;u++){const f=u*Math.PI*.4,F=u%2?.79:1;o.push(F*Math.sin(f),[.44,.56,.37,.63,.46][u],F*Math.cos(f));const P=u+2,T=(u+1)%5+2;n.push(0,P,T,1,T,P)}s.setAttribute("position",new ne(o,3)),s.setIndex(n),s.computeVertexNormals();const r=new ge({uniforms:{...e.uniforms,objectAlbedo:{value:new le(.034,.044,.027)},objectSkyScatter:{value:1.5},objectRoughness:{value:.95}},vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,glslVersion:e.glslVersion,defines:{LANDMARK_SURFACE:1,RIDGE_CANOPY:1}}),h=t.byteLength/6,d=[],m=[],i=[];for(let u=0;u<t.byteLength;u+=6){const f=t.getUint8(u+4)/16,F=t.getInt16(u,!0)*.5,P=t.getInt16(u+2,!0)*.5,T=f*f/Math.max(1,F*F+P*P);(T>48e-7?d:T>245e-8?m:i).push(u)}const c=[...d,...m,...i],g=d.length,l=d.length+m.length,v=new Qe(s,r,h);v.onBeforeRender=()=>{const u=e.uniforms.detail.value;v.count=u>.9?h:u>.3?l:g},v.name="林脊冠层";const b=new Me,y=new le,x=new V;for(let u=0;u<h;u++){const f=c[u],F=t.getInt16(f,!0)*.5,P=t.getInt16(f+2,!0)*.5,T=t.getUint8(f+4)/16,C=t.getUint8(f+5),O=T*(.42+.22*(C&15)/15);b.makeRotationY(C*.392699),b.scale(x.set(O,T,O*(.78+.22*(C>>4&3)/3))),b.setPosition(F,a(F,P)-T*.34,P),v.setMatrixAt(u,b);const U=.89+.37*(C>>4)/15;v.setColorAt(u,y.setRGB(U,U*(.84+(C&7)*.04),U))}return v.computeBoundingSphere(),v}function go(){const t=[],a=[];function e(o,n,r,h,d,m,i){const c=t.length/3;t.push(o+.17*h,n+d,r+.1*h,o,n-.94*d,r);for(let g=0;g<i;g++){const l=m+g*Math.PI*2/i,v=h*(.93+.17*Math.cos(l*3+m)),b=.14*Math.sin(l*2+m);t.push(o+.69*v*Math.cos(l+.12),n+d*(.72+b),r-.69*v*Math.sin(l+.12),o+v*Math.cos(l),n+d*(b-.09),r-v*Math.sin(l));const y=c+2+g*2,x=c+2+(g+1)%i*2;a.push(c,y,x,y,y+1,x,x,y+1,x+1,c+1,x+1,y+1)}}e(.05,.085,-.15,.87,.46,.13,5),e(-.54,-.036,.26,.72,.41,.81,4),e(.52,-.074,.25,.65,.35,.46,4);const s=new ue;return s.setAttribute("position",new ne(t,3)),s.setIndex(a),s.computeVertexNormals(),s}function Rt(t,a=!1){const e=t[0].index!==null,s=new Set(Object.keys(t[0].attributes)),o=new Set(Object.keys(t[0].morphAttributes)),n={},r={},h=t[0].morphTargetsRelative,d=new ue;let m=0;for(let i=0;i<t.length;++i){const c=t[i];let g=0;if(e!==(c.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+i+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const l in c.attributes){if(!s.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+i+'. All geometries must have compatible attributes; make sure "'+l+'" attribute exists among all geometries, or in none of them.'),null;n[l]===void 0&&(n[l]=[]),n[l].push(c.attributes[l]),g++}if(g!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+i+". Make sure all geometries have the same number of attributes."),null;if(h!==c.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+i+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const l in c.morphAttributes){if(!o.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+i+".  .morphAttributes must be consistent throughout all geometries."),null;r[l]===void 0&&(r[l]=[]),r[l].push(c.morphAttributes[l])}if(a){let l;if(e)l=c.index.count;else if(c.attributes.position!==void 0)l=c.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+i+". The geometry must have either an index or a position attribute"),null;d.addGroup(m,l,i),m+=l}}if(e){let i=0;const c=[];for(let g=0;g<t.length;++g){const l=t[g].index;for(let v=0;v<l.count;++v)c.push(l.getX(v)+i);i+=t[g].attributes.position.count}d.setIndex(c)}for(const i in n){const c=it(n[i]);if(!c)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+i+" attribute."),null;d.setAttribute(i,c)}for(const i in r){const c=r[i][0].length;if(c!==0){d.morphAttributes=d.morphAttributes||{},d.morphAttributes[i]=[];for(let g=0;g<c;++g){const l=[];for(let b=0;b<r[i].length;++b)l.push(r[i][b][g]);const v=it(l);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+i+" morphAttribute."),null;d.morphAttributes[i].push(v)}}}return d}function it(t){let a,e,s,o=-1,n=0;for(let m=0;m<t.length;++m){const i=t[m];if(a===void 0&&(a=i.array.constructor),a!==i.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=i.itemSize),e!==i.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(s===void 0&&(s=i.normalized),s!==i.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=i.gpuType),o!==i.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;n+=i.count*e}const r=new a(n),h=new me(r,e,s);let d=0;for(let m=0;m<t.length;++m){const i=t[m];if(i.isInterleavedBufferAttribute){const c=d/e;for(let g=0,l=i.count;g<l;g++)for(let v=0;v<e;v++){const b=i.getComponent(g,v);h.setComponent(g+c,v,b)}}else r.set(i.array,d);d+=i.count*e}return o!==void 0&&(h.gpuType=o),h}function xo(t,a,e){const s=e.heightAt,o=Math.hypot(a[0]-t[0],a[1]-t[1]),n=(a[0]-t[0])/o,r=(a[1]-t[1])/o,h=(u,f=0)=>s(t[0]+n*u-r*f,t[1]+r*u+n*f),d=u=>$.smoothstep(Math.min(u,o-u),0,20),m=[],i=Math.ceil(o/2);for(let u=0;u<=i;u++){const f=u*o/i;let F=0;for(let T=-5;T<=5;T++)F+=h(f+4*T)*(6-Math.abs(T))/36;const P=(h(f,4)-h(f,-4))/8;m.push($.clamp((F-h(f))*P/(P*P+.007),-6,6)*d(f))}const c=u=>{const f=u*i/o,F=Math.floor(f);let P=0,T=0;for(let C=Math.max(0,F-5);C<=Math.min(i,F+6);C++){const O=Math.max(0,1-((C-f)/5)**2)**3;P+=O*m[C],T+=O}return P*=d(u)/T,[t[0]+n*u-r*P,t[1]+r*u+n*P]},g=[-2.68,-2.25,-1.86,-1.4,-.94,-.47,0,.47,.94,1.4,1.86,2.25,2.68],l=Math.ceil(o/.38);function v(u){const f=u*o/l,[F,P]=c(f),T=d(f),[C,O]=c(f-.3),[U,E]=c(f+.3),M=Math.hypot(U-C,E-O),R=u&&u<l?(O-E)/M:-r,B=u&&u<l?(U-C)/M:n,z=[];for(const k of g){const L=Math.abs(k)>2.25,D=.035*Math.sin(6.7*f+k)+.051*Math.sin(1.8*f+2*k),p=L?Math.sign(k)*(2.25+(.43+D)*T):Math.abs(k)===1.86?k+D*T:k,w=F+p*R,S=P+p*B,j=$.lerp(.82,.067,T),I=!u||u===l?$.lerp(h(f,-2.25),h(f,2.25),.5+p/4.5):s(w,S);z.push(w,I+(L?-.125:j),S)}return z}const b=Array.from({length:l+1},(u,f)=>v(f)),y=[b[0]];for(let u=0;u<l;){let f=Math.min(u+6,l);for(;f>u+1;){let F=!0;for(let P=u+1;F&&P<f;P++)for(let T=0;T<b[u].length;T++){const C=b[P][T]-$.lerp(b[u][T],b[f][T],(P-u)/(f-u)),O=Math.abs(g[Math.floor(T/3)])>=1.86;if(Math.abs(C)>(O?T%3===1?.03:.095:.012)){F=!1;break}}if(F)break;f--}y.push(b[f]),u=f}function x(u){const f=[],F=[],P=[];for(const C of u)for(const[O,U]of y.entries())for(const[E,M]of C.entries()){const R=f.length/3,B=R-C.length;f.push(U[3*M],U[3*M+1],U[3*M+2]),P.push(g[M]),O&&E&&F.push(B-1,B,R-1,B,R,R-1)}const T=new ue;return T.setAttribute("position",new ne(f,3)),T.setAttribute("track",new ne(P,1)),T.setIndex(F),T.computeVertexNormals(),T}return{lane:x([[2,3,4,5,6,7,8,9,10]]),edge:x([[0,1,2],[10,11,12]])}}function st(t){t.onBeforeCompile=a=>{a.vertexShader=`in float track; out float roadAcross;
`+a.vertexShader.replace("void main() {","void main() { roadAcross=track;"),a.fragmentShader=`in float roadAcross;
`+a.fragmentShader.replace("#include <tonemapping_fragment>",`
      float verge = smoothstep(1.52, 2.38, abs(roadAcross));
      float tire = 1.-smoothstep(.06, .44, abs(abs(roadAcross)-.89));
      float pixels = max(length(dFdx(p)),length(dFdy(p)));
      float grit = mix(stone(p*4.9),.5,smoothstep(.11,.45,pixels));
      float aggregate = mix(stone(p*17.2),.5,smoothstep(.028,.12,pixels));
      float dust = stone(p*1.32+3.68);
      gl_FragColor.rgb *= (1.-.17*tire-.26*verge)
        * (.81+.38*dust + (.52+.43*verge)*(grit-.5) + .52*(aggregate-.5));
      #include <tonemapping_fragment>
    `)}}const bo=[11778489,11974320,8949911,8950679,12238006,10000013],rt=[5262402,7956050,6906962,6775636,6313284],lt=[3751489,4409417,5653320,5788746,5200990,3356726];function yo(t,a,e,s,o){const n=new Te,r=Ie(531360),h=He(s,"DISTANT"),d=(l,v)=>e.heightAt(l,v),m=l=>l[Math.floor(r()*l.length)],i=(l,v,b)=>!t.some(y=>Math.hypot(l-y.center[0],v-y.center[1])<Math.min(y.width,y.depth)*.5+b);function c(l,v){const{center:[b,y],width:x,depth:u,rotation:f,levels:F,inferred:P}=l,T=y>720,C=y>795&&y<960,O=C&&v%3!==0||y>395&&y<510&&v%5===0,U=Math.min(5,F+(O&&F>=2?1:0)),E=T?2.6:1.74,M=d(b,y)+.44;n.at(b,M,y,f),o.at(b,M,y,f);const R=(W,_)=>{const G=n.world([W,0,_]);return d(G[0],G[2])-M};let B=0;for(const W of[-1,1])for(const _ of[-1,1])B=Math.min(B,R(W*(x*.5+E),_*(u*.5+E)));const z=l.id==="1481089038",k=z?12568006:C&&v%3===0?9989461:m(bo),L=C||T&&x>22?6895407:m(lt),D=m(rt),p=B-.95;n.box(D,A.Plinth,0,p*.5-.26,0,x+E*2,-p,u+E*2,.68,.22,.26),n.box(8155488,A.Kerb,0,-.18,0,x+E*2+.3,.38,u+E*2+.3,.77,.36);for(const W of[-1,1]){const _=W*(u*.5+E-.24);n.box(D,A.Plinth,-x*.14,.27,_,x*.69,.58,.37,.77,.51),n.box(3618870,A.Plinth,0,.19,W*(u*.5+.38),x+.36,.44,1.21,.54)}const w=T?3.36:3.04,S=w*U+.31;n.box(k,A.Plaster,0,S*.5,0,x,S,u,1,.59,.087);const j=z?2307132:v%2?2502710:2370352,I=x>u;for(const W of[-1,1])for(const _ of[!0,!1]){const G=_===I,N=_?x:u,q=_?u:x,K=Math.min(15,Math.max(1,Math.floor(N/(G?3.03:3.75)))),H=N/(K+.45),Z=(Q,X,ee,J,oe,te,ie)=>{const re=W*(q*.5+oe),ae=(ce,ze)=>_?[ce,ze,re]:[re,ze,ce];n.quad(te,ie,ae(Q-ee*.5,X-J*.5),ae(Q+ee*.5,X-J*.5),ae(Q+ee*.5,X+J*.5),ae(Q-ee*.5,X+J*.5),.89,.65)};for(let Q=0;Q<U;Q++){const X=Q*w+1.59,ee=G&&Q>0&&(T||v%3===2);Z(0,X+1.27,N+.25,ee?.48:.22,.128,ee?4929328:5524547,A.Roof),ee&&Z(0,X-.78,N-.23,.21,.18,3484971,A.Matte);for(let J=0;J<K;J++){const oe=(J-(K-1)/2)*H;if((J+v*4+Q*15)%17===0&&Q!==0)continue;const te=Math.min(H-.32,H*(Q===0&&G?.76:.48+r()*.22)),ie=Q===0&&J===1?2.36:1.54+r()*.27,re=ie>2?1.23:X;if(Z(oe,re,te+.24,ie+.24,.134,5325884,A.Matte),Z(oe,re,te,ie,.204,j,A.Glass),r()>.49)continue;const ae=W*(q*.5+.32),ce=.31+.73*r(),ze=.08+.53*r(),We=_?oe:ae,_e=_?ae:oe,Ve=_?W>0?0:Math.PI:Math.PI*.5*W;o.light(We,re,_e,ce*.74,.54+r()*.68,ze),o.warmWindow(We,re,_e,te*.89,ie*.87,Ve,ce,ze),Q===0&&J%3===1&&o.warmWindow(We,1.01,_e,te*1.88,2.01,Ve,ce*.18,ze,!0)}}}if(n.box(3353643,A.Roof,0,S-.25,0,x+.52,.52,u+.47),n.box(L,A.Roof,0,S+.08,0,x+.99,.31,u+1.06),!z&&(T||v%3===0)){const W=Math.min(2.2,x*.23,u*.27);n.box(L,A.Roof,0,S+.81,0,x+1.19,1.25,u+1.13,.94,.83,W),n.box(5060915,A.Roof,0,S+1.52,0,Math.max(.6,x-.98*W),.25,.41)}else n.box(m(lt),A.Roof,0,S+.28,0,x+.1,.18,u+.08),u>7&&x>8&&(n.box(8943716,A.Plaster,-.19*x,S+.83,.16*u,.39*x,1.12,.35*u,.81),n.box(L,A.Roof,-.19*x,S+1.49,.16*u,.42*x,.2,.37*u));if((!P||T)&&x>13){n.box(5194039,A.Roof,0,2.84,u*.5+.92,x*.76,.28,2.11);for(const W of[-.34,.33])n.box(6443586,A.Plinth,W*x,1.47,u*.5+1.69,.25,2.93,.24)}}t.forEach(c),n.at(0,0,0);for(const l of a)for(let v=1;v<l.length;v++){const[b,y]=l[v-1],[x,u]=l[v];if(b>-2700||b<-3600||y>1280||y<40)continue;const f=Math.hypot(x-b,u-y);if(f<.1)continue;const F=Math.ceil(f/9),P=(y-u)/f,T=(x-b)/f,C=(O,U,E)=>{const M=b+(x-b)*O/F+P*U,R=y+(u-y)*O/F+T*U;return[M,d(M,R)+E,R]};for(let O=0;O<F;O++)for(const U of[-1,1]){const E=U*(5.3+1.43*r()),M=U*3.92,R=C(O,M,.78),B=C(O+1,M,.78);n.quad(m(rt),A.Earth,R,B,C(O+1,E,.14),C(O,E,.14),.84,.68),r()<.77&&d(R[0],R[2])>d(b,y)-.75&&n.quad(7432535,A.Plinth,C(O,M,-1.9),C(O+1,M,-1.9),C(O+1,M,1.34),C(O,M,1.34),.72,.32)}}function g(l,v,b){const y=d(l,v),x=m([2042914,2701099,2371108,3620655,3883312]);n.at(l,y,v),n.lathe(x,A.Foliage,0,0,[[.29*b,-.31*b],[.42*b,.38*b],[.23*b,.81*b],[0,b]],6,.75+r()*.36)}for(const[l,v,b,y,x]of[[-3310,1150,-3220,1021,18],[-3234,924,-3168,854,16],[-3175,826,-3077,697,19],[-3105,757,-3047,605,22],[-3048,545,-2996,395,18],[-2997,386,-2978,227,18],[-2958,516,-2934,334,13],[-2929,388,-2896,256,19],[-2899,302,-2882,144,24]]){const u=Math.ceil(Math.hypot(l-b,v-y)/8),f=(P,T,C)=>{const O=P/u,U=l+(b-l)*O+T+Math.sin(6*O)*5.2,E=v+(y-v)*O;return[U,d(U,E)+C,E]};n.at(0,0,0);const F=m([6314560,5002037,4999215,7037510,4474672]);for(let P=0;P<u;P++)n.quad(F,A.Earth,f(P,-x,.21),f(P+1,-x,.21),f(P+1,x,.21),f(P,x,.21),.67+r()*.15),n.quad(7366484,A.Plinth,f(P,x,-1.1),f(P+1,x,-1.1),f(P+1,x,1.4),f(P,x,1.4),.74,.41);for(let P=0;P<2.4*u;P++){const[T,,C]=f(r()*u,(r()<.5?-1:1)*x+r()*10-5,0);i(T,C,3)&&g(T,C,1.9+r()*5.6)}}return{mesh:n.mesh("飞来寺片区·沿街楼院与梯田挡墙",h),material:h}}const Ne=["temple","village","road","viewingDeck","nearStupas"],wo={lime:14538695,trim:9119520,gold:10187320,hearth:4469288,stone:7498077,brass:7226919,plinth:9206888,brick:12492676,block:12102038,faded:11379087,rail:5263435,deckJoint:7493459,road:7432291,pavement:5263181,gravel:4736056,ochre:9462604,cyan:2974322,green:4482106,weatheredPlaster:11118235,slateRoof:4605770,palePlaster:12566967,forest:2900784,paving:9392453,glass:3354409,cable:7755338};function Mo(t,a,e){const s=new Map;for(const o of a)s.has(o.finish)||s.set(o.finish,[]),s.get(o.finish).push(o.mesh);for(const[o,n]of s){const r=Rt(n);for(const h of n)h.dispose();r&&t.add(new ye(r,e[o]))}}class zo{parts=[];lamps=[];glowingWindows=[];litWalls=[];rotation=0;origin=new V;at(a,e,s,o=0){return this.origin.set(a,e,s),this.rotation=o,this}add(a,e,s,o,n,r=0){if(a.rotateY(r),a.translate(s,o,n),a.rotateY(this.rotation),a.translate(this.origin.x,this.origin.y,this.origin.z),!a.index){const h=a.getAttribute("position").count;a.setIndex(Array.from({length:h},(d,m)=>m))}this.parts.push({mesh:a,finish:e})}box(a,e,s,o,n,r,h){this.add(new Bt(n,r,h),a,e,s,o)}cylinder(a,e,s,o,n,r,h,d=12){this.add(new Xe(n,r,h,d),a,e,s,o)}hip(a,e,s,o,n,r,h,d){const m=new Xe(d,1,h,4,1,!1);m.rotateY(Math.PI/4),m.scale(n/Math.sqrt(2),1,r/Math.sqrt(2)),this.add(m,a,e,s,o)}light(a,e,s,o=.65,n=.7,r=.14){const h=new V(a,e,s).applyAxisAngle(pt.DEFAULT_UP,this.rotation).add(this.origin).toArray();this.lamps.push({position:h,strength:o,diameter:n,cooler:r})}warmWindow(a,e,s,o,n,r,h,d,m=!1){const i=new ht(o,n);i.rotateY(r),i.translate(a,e,s),i.rotateY(this.rotation),i.translate(this.origin.x,this.origin.y,this.origin.z),i.setAttribute("warmth",new ne([h,d,h,d,h,d,h,d],2)),(m?this.litWalls:this.glowingWindows).push(i)}}function ko(t){const a=t/100,e=r=>$.clamp(r/255,0,1),s=a<=66?1:e(329.698727446*Math.pow(a-60,-.1332047592)),o=e(a<=66?99.4708025861*Math.log(a)-161.1195681661:288.1221695283*Math.pow(a-60,-.0755148492)),n=a>=66?1:a<=19?0:e(138.5177312231*Math.log(a-10)-305.0447927307);return new le().setRGB(s,o,n,jt)}function Lo(t,a){const e=new ue;e.setAttribute("position",new ne(t.flatMap(n=>n.position),3)),e.setAttribute("lampShape",new ne(t.flatMap(n=>[n.strength,n.diameter,n.cooler]),3));const s=new ge({uniforms:{lampColor:{value:new le},energy:{value:0},glow:{value:0},pixels:{value:1},viewHeight:{value:820},nearFloor:{value:a==="village"?1.67:1.43}},transparent:!0,depthWrite:!0,blending:vt,vertexShader:`
      uniform float glow, pixels, viewHeight, nearFloor;
      attribute vec3 lampShape;
      varying vec2 beam;
      varying float coreSize;
      void main() {
        vec4 p = modelViewMatrix * vec4(position,1.);
        float aperture = abs(projectionMatrix[1][1])*viewHeight*.5*lampShape.y/max(1.,-p.z);
        float body = max(nearFloor, aperture);
        float size = min(32.,body*(1.72+glow*.66)+.4);
        coreSize = clamp(body/size,.32,.64);
        beam = vec2(lampShape.x * max(.57,min(1.,aperture)),lampShape.z);
        gl_Position = projectionMatrix * p;
        gl_PointSize = pixels * size;
      }
    `,fragmentShader:`
      uniform vec3 lampColor;
      uniform float energy, glow;
      varying vec2 beam;
      varying float coreSize;
      void main() {
        vec2 offset = abs(gl_PointCoord-.5)*2.;
        float r = length(offset);
        float core = 1.-smoothstep(coreSize*.51,coreSize,max(offset.x*1.18,offset.y));
        float edge = 1.-smoothstep(.70,1.,r);
        float emission = (core*.8+glow*.28*exp(-r*r*4.3))*edge*beam.x*energy;
        if (emission < .012) discard;
        vec3 tint = mix(lampColor,mix(lampColor,vec3(.89,.98,1.),.57),beam.y);
        gl_FragColor = vec4(tint,clamp(emission,0.,1.));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),o=new mt(e,s);return o.name=`${a}:灯芯`,o.visible=!1,o}function ct(t,a,e=!1){if(!t.length)return null;const s=Rt(t);for(const r of t)r.dispose();if(!s)throw new Error("地标窗光几何无法组合");const o=new ge({defines:e?{WINDOW_WALL:1}:{},transparent:e,depthWrite:!e,blending:e?vt:Et,uniforms:{lampColor:{value:new le},energy:{value:0}},vertexShader:`
      attribute vec2 warmth;
      varying vec2 opening, lamp;
      void main() {
        opening = uv;
        lamp = warmth;
        gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      uniform vec3 lampColor;
      uniform float energy;
      varying vec2 opening, lamp;
      void main() {
        vec3 tint = mix(lampColor,vec3(1.,.94,.78),lamp.y*.55);
        #ifdef WINDOW_WALL
        float edge = 1.-length((opening-vec2(.5,.72))*vec2(2.1,1.42));
        float spill = max(0.,edge)*(1.-smoothstep(.74,1.,opening.y))*smoothstep(0.,.28,opening.y);
        if (spill<.005) discard;
        gl_FragColor = vec4(tint,spill*spill*lamp.x*energy);
        #else
        vec2 edge = min(opening,1.-opening);
        float rim = smoothstep(.0,.17,min(edge.x,edge.y));
        float mullion = .49 + .51*smoothstep(.013,.051,abs(opening.x-.5));
        float openingGlow = (.32+.68*rim)*mullion*mix(.81,1.13,opening.y);
        gl_FragColor = vec4(tint*(openingGlow*lamp.x*energy),1.);
        #endif
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),n=new ye(s,o);return n.name=`${a}:${e?"墙面反光":"窗面"}`,n.visible=!1,n}function Ao(t,a,e){t.box("stone",0,-1,0,a+3,4.8,e+2.5),t.box("stone",0,-1.26,e/2+3.75,a+13,2.93,14),t.box("paving",0,.2,e/2+3.65,a+12.8,.12,13.85),t.box("lime",0,6.3/2,0,a,6.3,e),t.box("trim",0,6.3-.62,0,a+.28,1.24,e+.3),t.box("gold",0,6.3-1.05,0,a+.32,.12,e+.33),t.box("hearth",0,6.3+.12,0,a+1.4,.36,e+1.3);for(let o=-4;o<=4;o++)for(const n of[-1,1]){const r=a/11*o;t.box("hearth",r,6.3-.33,n*(e/2+.26),.24,.25,.7),t.box("gold",r,6.3-.5,n*(e/2+.6),.17,.06,.13)}t.hip("gold",0,6.3+1.55,0,a+2.4,e+2,2.6,.68),t.hip("gold",0,6.3+3,0,a*.68,e*.58,1,.46),t.box("gold",0,6.3+3.55,0,a*.3,.23,.38),t.cylinder("gold",0,6.3+3.95,0,.04,.18,1.1,9);for(const o of[-1,1])for(const n of[-1,1])t.hip("gold",o*(a*.48),6.3+.45,n*(e*.5),1.7,1.3,.72,.12),t.cylinder("gold",o*(a*.51),6.3+.79,n*(e*.53),.01,.11,.45,8);for(const o of[-e/2-.06,e/2+.06]){t.box("hearth",0,1.72,o,2.2,3.4,.14),t.light(0,2,o+Math.sign(o)*.18,.4,.74,.03);for(const n of[-.31*a,.31*a])t.box("hearth",n,3.05,o,1.55,1.42,.15),t.box("trim",n,3.83,o*1.014,1.79,.22,.32),t.box("gold",n,3.99,o*1.019,1.92,.12,.32),t.box("gold",n,2.32,o*1.016,1.73,.13,.17),t.box("trim",n,3.05,o*1.037,.1,1.39,.1),t.light(n,3.15,o+Math.sign(o)*.21,.82,.91,.11),t.warmWindow(n,3.06,o+Math.sign(o)*.094,1.11,1.14,o>0?0:Math.PI,.81,.12)}for(const o of[-a*.5-.08,a*.5+.08])t.box("hearth",o,3,0,.16,1.45,1.4),t.light(o*1.026,3.06,0,.49,.62,.08),t.warmWindow(o+Math.sign(o)*.11,3,0,.96,1.09,Math.sign(o)*Math.PI/2,.49,.08);for(const o of[-1,1])t.box("stone",o*(a/2+5.5),.32,0,.55,1.8,e+10),t.box("lime",o*(a/2+5.5),1.22,0,.62,.35,e+10);for(const o of[-1,1])t.box("lime",o*2.25,1.7,e/2+5.7,.8,4,.95),t.box("trim",o*2.25,3.7,e/2+5.7,.9,.65,1.2);t.hip("gold",0,4.45,e/2+5.7,6.6,2.7,1.3,.52);for(let o=0;o<4;o++)t.box("stone",0,.16*o,e/2+6.7-o*.35,4.1,.37+.29*o,.4);for(const o of[-1,1])t.box("hearth",o*1.35,3.66,e/2+6.07,.3,.43,.35),t.light(o*1.35,3.62,e/2+6.3,.81,.45,.05)}function So(t,a){const e=a;t.box("plinth",0,.1*e,0,3.36*e,.7*e,3.36*e),t.box("stone",0,.42*e,0,3.2*e,.16*e,3.2*e),t.box("lime",0,.72*e,0,2.72*e,.55*e,2.72*e),t.box("lime",0,1.16*e,0,2.3*e,.47*e,2.3*e),t.box("trim",0,1.43*e,0,2.18*e,.13*e,2.18*e);const s=[[.98,1.44],[.91,1.72],[.78,2.02],[.78,2.22],[.9,2.4],[.9,2.54],[.67,2.73],[.54,3.03],[.37,3.23],[.32,3.31],[.04,3.31]];t.add(new Ye(s.map(([n,r])=>new Re(n*e,r*e)),16),"lime",0,0,0),t.box("hearth",0,2.53*e,.842*e,.58*e,.59*e,.1*e),t.box("trim",0,2.83*e,.805*e,.73*e,.15*e,.17*e),t.box("cyan",0,2.94*e,.713*e,.81*e,.07*e,.12*e),t.box("gold",0,2.28*e,.853*e,.72*e,.1*e,.16*e),t.cylinder("brass",0,3.38*e,0,.36*e,.43*e,.15*e,16),t.cylinder("brass",0,3.94*e,0,.074*e,.147*e,1.03*e,12);for(let n=0;n<7;n++){const r=(.35-n*.041)*e,h=(3.5+n*.137)*e;t.cylinder("gold",0,h+.036*e,0,r*.79,r,.064*e,16),t.cylinder("brass",0,h,0,r,r*.86,.027*e,16)}const o=[[.04,4.364],[.141,4.42],[.14,4.47],[.087,4.52],[.037,4.57],[.054,4.62],[.026,4.71],[0,4.77]];t.add(new Ye(o.map(([n,r])=>new Re(n*e,r*e)),12),"gold",0,0,0),t.light(0,1.06*e,1.55*e)}function Ro(t,a,e,s,o,n=!1){const r=s*2.75+.45;t.box("stone",0,-.6,0,a+.5,2.8,e+.5);const h=n?"weatheredPlaster":"lime";t.box(h,0,r*.5,0,a,r,e),t.box(n?"block":"trim",0,r-.39,0,a+.24,.48,e+.22),t.hip(n?"slateRoof":"hearth",0,r+.61,0,a+.6,e+.72,n?1.14:1.45,.59);const d=Math.min(5,Math.max(2,Math.floor(a/3.1)));for(let m=0;m<s;m++){for(let i=0;i<d;i++){const c=a*((i+1)/(d+1)-.5),g=m*2.75+1.65;for(const l of[-1,1]){const v=(e/2+.065)*l,b=(o*13+i*37+m*53+l*5)%47,y=m===0&&b%7===0,x=Math.min(a/(d+1)-.21,y?1.42:b%3===0?.77:.94);if(t.box("glass",c,g,v,x,1.12,.15),b<24){const u=y?1.28:.48+.48*(b%11)/10,f=b%6/12;t.light(c,g,v+l*.18,u*.79,y?1.38:.49+b%7*.077,f),t.warmWindow(c,g,v+l*.096,x*.92,.96,l>0?0:Math.PI,u,f),m===0&&(y||b%5===0)&&t.warmWindow(c,.82,l*(e/2+.032),x*2.2,1.59,l>0?0:Math.PI,u*.21,f,!0)}}}for(const i of[-1,1])if(t.box("glass",(a/2+.1)*i,m*2.75+1.65,0,.2,1.1,1.13),(m+o+i)%3!==0){const c=.49+(m+o)%7*.075;t.light((a/2+.26)*i,m*2.75+1.63,0,c,.58,.24),t.warmWindow((a/2+.233)*i,m*2.75+1.65,0,.99,.97,i*Math.PI/2,c,.24)}}}function Fo(t,a,e){let s=!1;for(let o=0,n=e.length-1;o<e.length;n=o++){const[r,h]=e[o],[d,m]=e[n];h>a!=m>a&&t<(d-r)*(a-h)/(m-h)+r&&(s=!s)}return s}function Do(t,a,e){const s=[],o=[];for(const r of t){const h=[];let d=-1,m=-1;for(let g=0;g<r.length-1;g++){const[l,v]=r[g],[b,y]=r[g+1],x=Math.hypot(b-l,y-v);if(x<.01)continue;const u=Math.ceil(x/6);x>300&&Math.hypot(l,v)<100&&Math.hypot(b,y)<350&&(d=h.length+2,m=h.length+u-2);for(let f=0;f<u;f++){const F=f/u;h.push([l+(b-l)*F,v+(y-v)*F])}}if(h.length===0)continue;if(h.push(r[r.length-1]),d>=0){const g=xo(h[d],h[m],a);e.parts.push({mesh:g.lane,finish:"pavement"},{mesh:g.edge,finish:"gravel"})}let i=0,c=22;for(const[g,[l,v]]of h.entries()){if(g>d&&g<m)continue;const[b,y]=h[Math.max(g-1,0)],[x,u]=h[Math.min(g+1,h.length-1)],f=Math.max(.01,Math.hypot(x-b,u-y)),F=(y-u)/f,P=(x-b)/f,T=l>-1450?2.25:3.8,C=s.length/3;for(const O of[-1,1]){const U=l+F*T*O,E=v+P*T*O;s.push(U,a.heightAt(U,E)+.82,E)}if(g>0&&g!==m&&o.push(C-2,C-1,C,C-1,C+1,C),i+=Math.hypot(l-b,v-y),i>=c&&l<-2350&&l>-4330&&v>-300&&v<1680){const O=l+F*4.3,U=v+P*4.3,E=a.heightAt(O,U),M=.21+g%7*.032;e.at(O,E,U).cylinder("stone",0,2.55,0,.08,.1,5.7,6),e.light(-F*.65,5.43,-P*.65,.53+g%9*.065,M,.64+g%3*.13),c=i+36+g%13*3.4+(g%5===0?40:0)}}}const n=new ue;return n.setAttribute("position",new ne(s,3)),n.setIndex(o),n.computeVertexNormals(),n}function Po(t){return()=>(t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296)}async function To(t,a){const s=await(await xe(new URL("settlement-inferred.json",t),a)).json();if(s.version!==1||!Array.isArray(s.roofs)||s.roofs.length>160||!s.roofs.every(o=>Array.isArray(o.center)&&o.center.length===2&&o.center.every(Number.isFinite)&&o.width>0&&o.width<=45&&o.depth>0&&o.depth<=32&&Number.isFinite(o.rotation)&&[1,2,3].includes(o.levels)))throw new Error("实拍聚落形状数据无效");return s.roofs}function Uo(t,a,e,s){const o=new he;o.name="地标与道路";const n=Object.fromEntries(Object.entries(wo).map(([z,k])=>[z,e(k,z==="gold"?.46:.86,z==="road"?qe:ut,z==="palePlaster"||z==="weatheredPlaster"?1.6:z==="slateRoof"?1.24:1)])),r=Object.fromEntries(Ne.map(z=>[z,new zo])),h=(z,k)=>a.heightAt(z,k),d=t.buildings[740111694];Ao(r.temple.at(d.center[0],h(...d.center),d.center[1],d.rotation),d.width,d.depth);const m=t.buildings[740111693];m&&Ro(r.temple.at(m.center[0],h(...m.center),m.center[1],m.rotation),m.width,m.depth,1,2);const[i,c]=t.deck,g=r.viewingDeck;g.at(i,h(i,c),c,.59),g.box("stone",0,-.65,0,28,2.4,61),g.box("paving",0,.64,0,29,.27,61);for(let z=-3;z<=3;z++)g.box("lime",-13.1,1.7,z*7.4,.38,1.8,.42),g.light(-13.1,2.5,z*7.4);g.box("trim",-13.1,2.2,0,.24,.15,49);for(let z=-1;z<=1;z++){const k=i-9,L=c+z*6.5;So(g.at(k,h(k,L)+.6,L,1.2),.85)}const l=fo(t.nearStupas,a,n.stone.uniforms,([z,k,L],D,p,w)=>r.nearStupas.at(z,k,L).light(0,0,0,D,p,w));o.add(...l.objects);const v=Object.entries(t.buildings).filter(([z])=>!["740111694","740111693"].includes(z)),b=r.village,y=v.map(([z,k],L)=>({...k,id:z,levels:k.width>32?3:L%3+2,inferred:!1})),x=Po(49812),[u,f]=t.village,F=Object.values(t.buildings).map(z=>z.center);if(s)for(const[z,k]of s.entries()){const[L,D]=k.center,p=h(L,D);Number.isFinite(p)&&(F.push(k.center),y.push({...k,id:"p9-"+z,inferred:!0}))}else for(let z=0;z<420;z++){const k=u+(x()-.53)*475,L=f+(x()-.61)*330,D=h(k,L);F.some(([w,S])=>Math.hypot(w-k,S-L)<20)||Math.abs(h(k+8,L)-D)>6||!Fo(k,L,t.residential)&&(Math.abs(L-f)>70||x()<.74)||(F.push([k,L]),y.push({center:[k,L],id:"fallback-"+z,rotation:(x()-.5)*.53,width:6+x()*7,depth:6+x()*5,levels:1+z%3,inferred:!0}))}const P=yo(y,t.roads,a,n.stone.uniforms,b);o.add(P.mesh);const T=r.road;st(n.pavement),st(n.gravel),T.parts.push({mesh:Do(t.roads,a,T),finish:"road"});const C=new Map,O=new Map;for(const z of Ne){const k=new he;k.name=z,Mo(k,r[z].parts,n);const L=Lo(r[z].lamps,z);k.add(L),C.set(z,L);const D=[ct(r[z].glowingWindows,z),ct(r[z].litWalls,z,!0)].filter(p=>p!==null);for(const p of D)k.add(p);O.set(z,D),o.add(k)}n.forest.defines.RIDGE_CANOPY=1,n.forest.uniforms.objectAlbedo.value.setRGB(.043,.057,.031),n.forest.uniforms.objectSkyScatter.value=1.43;const U=new Qe(go(),n.forest,1200),E=new le;U.name="近坡林木";const M=new pt;let R=0;const B=t.roads.flat();for(let z=0;z<1720&&R<U.count;z++){const k=z%3===0,L=(k?-2950:-470)+(x()-.52)*(k?4250:1260),D=(k?1575:-400)+(x()-.36)*(k?2900:1900),p=h(L,D);if(!Number.isFinite(p)||a.heightAt(L+10,D)-p>10||Math.hypot(L,D)<160||F.some(([I,W])=>Math.hypot(I-L,W-D)<25)||B.some(([I,W])=>Math.hypot(I-L,W-D)<13))continue;const w=3.5+x()*6.9;M.position.set(L,p+w*.38,D);const S=Math.sin(L*.035+Math.cos(D*.023))*.5+.5,j=w*(.33+.21*S);M.scale.set(j,w,j*(.79+.25*S)),U.setColorAt(R,E.setRGB(.78+.52*S,.87+.29*S,.92-.28*S)),M.rotation.y=x()*Math.PI*2,M.updateMatrix(),U.setMatrixAt(R++,M.matrix)}return U.count=R,o.add(U),{root:o,update(z,k,L){for(const p of Ne){const w=z.lights[p],S=C.get(p),j=w.brightness*(w.mode==="auto"?L.nightFactor:w.mode==="on"?1:0);S.visible=j>.002,S.material.uniforms.lampColor.value.copy(ko(w.colorTemperatureK)),S.material.uniforms.energy.value=j*(p==="village"?2.55:1.28),S.material.uniforms.glow.value=w.glow,S.material.uniforms.pixels.value=Math.min(2,k.viewport.devicePixelRatio),S.material.uniforms.viewHeight.value=k.viewport.heightCssPx;for(const I of O.get(p))I.visible=j>.002,I.material.uniforms.lampColor.value.copy(S.material.uniforms.lampColor.value),I.material.uniforms.energy.value=j*1.26}const D=C.get("nearStupas").material.uniforms;l.update(z,k,D.energy.value,D.lampColor.value),U.count=k.quality==="eco"?Math.min(R,450):R},dispose(){const z=new Set;o.traverse(k=>{(k instanceof ye||k instanceof mt)&&z.add(k.geometry)});for(const k of z)k.dispose();for(const k of Object.values(n))k.dispose();l.dispose(),P.material.dispose();for(const k of C.values())k.material.dispose();for(const k of O.values())for(const L of k)L.material.dispose();U.dispose()}}}function Co(t,a){const{recipe:e}=t,s=e.edge,o=s*s,n=o*5+1024,r=4+2*o+1024,h=e.horizonSide**2*e.horizonDirections,d=new DataView(a),m=d.getUint32(4,!0),i=8+(r+h)*m,c=d.getUint32(i,!0);if(d.getUint32(0,!0)!==826754381||!m||m>64||c>18e3||a.byteLength!==i+4+c*6+512**2)throw new Error("山脊断面格式无效");const g=new DataView(a,i+4,c*6);for(let C=0;C<g.byteLength;C+=6){const O=g.getInt16(C,!0),U=g.getInt16(C+2,!0),E=g.getUint8(C+4);if(O>=0||O*O+U*U>28e3**2||E<36||E>240)throw new Error("林脊范围无效")}const l=e.horizonOffset+n*m,v=e.bytes+(n+h)*m,b=new Uint8Array(v),y=new DataView(b.buffer);b.set(new Uint8Array(t.view.buffer,0,e.horizonOffset)),b.set(new Uint8Array(t.view.buffer,e.horizonOffset),l),b.set(new Uint8Array(a,8+m*r,m*h),l+e.tiles.length*h);const x=new Set(e.tiles.map(C=>C.tile.join(","))),u=[],f=new Set,F=new Uint16Array(s);for(let C=0;C<m;C++){const O=8+C*r,U=d.getUint16(O,!0),E=d.getUint16(O+2,!0),M=[U,E].join(",");if(x.has(M)||f.has(M)||U>=43||E>=34)throw new Error("山脊断面位置无效");f.add(M);const R=e.horizonOffset+n*C;F.fill(0);for(let B=0;B<s;B++){let z=0;for(let k=0;k<s;k++){const L=B*s+k;F[k]+=d.getUint8(O+4+L)+256*d.getUint8(O+4+o+L),z=z+F[k]&65535,y.setUint16(R+L*2,z,!0)}}b.set(new Uint8Array(a,O+4+o*2,1024),R+o*5),u.push({tile:[U,E],offsetBytes:R,neighbors:[!1,!1,!1,!1]})}for(const C of u){const[O,U]=C.tile;C.neighbors=[f.has([O-1,U].join(",")),f.has([O+1,U].join(",")),f.has([O,U-1].join(",")),f.has([O,U+1].join(","))]}const P=new Uint8Array(a,i+4+c*6),T=new Uint8Array(P.length*2);for(let C=0;C<P.length;C++)T[2*C]=(P[C]&15)*17,T[2*C+1]=(P[C]>>4)*17;return{view:y,trees:g,drainage:T,recipe:{...e,tiles:[...e.tiles,...u],horizonOffset:l,bytes:v}}}async function Bo(t,a){const e=y=>xe(new URL(y,t),a),s="sections.bin.gz",o=e(s).then(y=>be(y,s,a)).catch(()=>null),n=e("hillside.bin.gz").then(y=>be(y,"hillside.bin.gz",a)).then(y=>{if(y.byteLength!==4+4*540672||new DataView(y).getUint32(0,!0)!==827083080)return;const u=new Uint8Array(y,4),f=new Uint8Array(4*540672);for(let F=0;F<4;F++)for(let P=0;P<540672;P++)f[4*P+F]=u[F*540672+P];return f}).catch(()=>{}),[r,h]=await Promise.all([e("relief.json"),e("relief.bin.gz")]),d=await r.json(),m=await be(h,"relief.bin.gz",a),i=new Set(d.tiles?.map(y=>y.tile.join(","))),c=97,g=c**2*5+1024;if(m.byteLength!==d.bytes||d.edge!==c||d.division!==3||i.size!==23||d.tiles?.length!==23||d.horizonOffset!==23*g||d.horizonSide!==24||d.horizonDirections!==20||d.bytes!==23*(g+576*20)||d.tiles.some((y,x)=>y.offsetBytes!==x*g||y.tile.length!==2||y.tile.some(u=>!Number.isSafeInteger(u)||u<0)||y.neighbors.length!==4))throw new Error("两峰精细高程格式无效");const[l,v]=await Promise.all([o,n]),b={recipe:d,view:new DataView(m),hillside:v};if(a.throwIfAborted(),l)try{return{...Co(b,l),hillside:v}}catch{}return console.warn("局部山脊断面不可用，保留原有两峰地形"),b}function Eo(t,a,e,s,o,n){const r=t.recipe,h=r.horizonSide*r.horizonDirections,d=r.horizonSide*r.tiles.length,m=new fe(new Uint8Array(t.view.buffer,r.horizonOffset),h,d,gt);m.minFilter=m.magFilter=se,m.needsUpdate=!0;const i=t.drainage?new fe(t.drainage,512,512,xt):null;i&&(i.generateMipmaps=!0,i.minFilter=we,i.magFilter=se,i.needsUpdate=!0,n.uniforms.watershed.value=i,n.uniforms.hasWatershed.value=!0);const c=t.hillside?new fe(t.hillside,768,704):null;c&&(c.generateMipmaps=!0,c.minFilter=we,c.magFilter=se,c.needsUpdate=!0,n.uniforms.hillside.value=c,n.uniforms.hasHillside.value=!0);const g=new ge({uniforms:{...n.uniforms,reliefHorizon:{value:m},reliefAtlasInfo:{value:new V(r.horizonSide,r.horizonDirections,r.tiles.length)}},vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,glslVersion:n.glslVersion,defines:{...n.defines,PEAK_RELIEF:1}}),l=new he;l.name="梅里主脊局部断面";const{edge:v,division:b}=t.recipe;if(t.recipe.tiles.some(({tile:[f,F]})=>(f+1)*32>=a.length||(F+1)*32>=e.length))throw g.dispose(),i?.dispose(),c?.dispose(),m.dispose(),new Error("两峰精细高程超出地形范围");const y=v*v,x=(f,F,P)=>{if(P===v-1)return f[F+32];const T=F+Math.floor(P/b),C=P%b/b;return $.lerp(f[T],f[T+1],C)};for(const[f,F]of t.recipe.tiles.entries()){const[P,T]=F.tile,C=new Float32Array(y*3),O=new Uint8Array(y*3),U=new Float32Array(y*3);for(let L=0;L<v;L++)for(let D=0;D<v;D++){const p=L*v+D,w=x(a,P*32,D),S=x(e,T*32,L),I=D===0&&!F.neighbors[0]||D===v-1&&!F.neighbors[1]||L===0&&!F.neighbors[2]||L===v-1&&!F.neighbors[3]?o(w,S):t.view.getUint16(F.offsetBytes+p*2,!0)/8-s;C[p*3]=w,C[p*3+1]=I,C[p*3+2]=S,U[p*3]=(w-a[P*32])/(a[(P+1)*32]-a[P*32]),U[p*3+1]=(S-e[T*32])/(e[(T+1)*32]-e[T*32]),U[p*3+2]=f;for(let W=0;W<3;W++)O[p*3+W]=t.view.getUint8(F.offsetBytes+y*2+p*3+W)}const E=new ue;E.setAttribute("position",new me(C,3)),E.setAttribute("reliefPaint",new me(O,3,!0)),E.setAttribute("reliefShadowUv",new me(U,3));const M=(L,D)=>t.view.getUint8(F.offsetBytes+y*5+L*32+D)>0,R=[],B=(L,D)=>D*v+L,z=(L,D,p)=>{const w=B(L,D),S=B(L+p,D),j=B(L,D+p),I=B(L+p,D+p);R.push(w,j,S,S,j,I)};for(let L=0;L<32;L++)for(let D=0;D<32;D++){const p=D*b,w=L*b;if(M(L,D)){for(let W=0;W<b;W++)for(let _=0;_<b;_++)z(p+_,w+W,1);continue}const S=[D===0||M(L,D-1),L===31||M(L+1,D),D===31||M(L,D+1),L===0||M(L-1,D)];if(!S.some(Boolean)){z(p,w,b);continue}const j=B(p+1,w+1),I=[W=>B(p,w+W),W=>B(p+W,w+b),W=>B(p+b,w+b-W),W=>B(p+b-W,w)];for(let W=0;W<4;W++){const _=S[W]?1:b;for(let G=0;G<b;G+=_)R.push(j,I[W](G),I[W](G+_))}}E.setIndex(new me(new Uint16Array(R),1)),E.computeVertexNormals(),E.computeBoundingSphere();const k=new ye(E,g);k.name=`Relief ${P},${T}`,l.add(k)}const u=t.trees?.byteLength?vo(t.trees,o,n):null;return u&&l.add(u),{group:l,dispose(){for(const f of l.children)f instanceof ye&&f.geometry.dispose();i?.dispose(),c?.dispose(),u?.dispose(),u?.material.dispose(),g.dispose(),m.dispose()}}}async function jo(t,a){const e=["rock-structure.json","rock-structure.bin.gz"],[s,o]=await Promise.all(e.map(l=>xe(new URL(l,t),a))),n=await s.json(),r=await be(o,e[1],a),h=(l,v)=>Array.isArray(l)&&l.length===v&&l.every(Number.isFinite);if(n.version!==2||n.format!=="gzip-row-delta-planar-rgba8-u16"||![n.width,n.height].every(l=>Number.isInteger(l)&&l>0&&l<=1024)||!h(n.reference,2)||!h(n.camera,3)||n.axes?.length!==3||!n.axes.every(l=>h(l,3))||n.windows?.length!==8||!n.windows.every(l=>h(l,4))||!Number.isFinite(n.focal)||n.focal<=0||!Number.isFinite(n.rangeMaxM)||n.rangeMaxM<=0||n.decodedBytes!==r.byteLength||r.byteLength!==n.width*n.height*8*6)throw new Error("岩雪结构图格式无效");const d=new Uint8Array(r),m=n.width,i=m*n.height*8,c=new Uint8Array(r.byteLength),g=4*i;for(let l=0;l<i;l+=m){let v=0,b=0,y=0,x=0,u=0;for(let f=l;f<l+m;f++)v=v+d[f]&255,b=b+d[i+f]&255,y=y+d[2*i+f]&255,x=x+d[3*i+f]&255,u=u+d[g+f]+d[5*i+f]*256&65535,c[4*f]=v,c[4*f+1]=b,c[4*f+2]=y,c[4*f+3]=x,c[g+2*f]=u&255,c[g+2*f+1]=u>>8}return a.throwIfAborted(),{recipe:n,data:c.buffer}}function Go(t){const a=t?.recipe.width??1,e=t?.recipe.height??1,s=t?.recipe.windows.length??1,o=a*e*s*4,n=new Pe(t?new Uint8Array(t.data,0,o):new Uint8Array(4),a,e,s);n.minFilter=we,n.magFilter=se,n.generateMipmaps=!0,n.needsUpdate=!0;const r=new Pe(t?new Uint8Array(t.data,o):new Uint8Array(2),a,e,s);r.format=xt,r.minFilter=r.magFilter=Gt,r.needsUpdate=!0;const h=new V(...t?.recipe.camera??[0,0,0]),d=new Ot;if(t){const[i,c,g]=t.recipe.axes;d.set(i[0],i[1],i[2],c[0],c[1],c[2],g[0],g[1],g[2])}const m=t?.recipe;return{uniforms:{fittedSurface:{value:n},fittingRange:{value:r},hasFittedSurface:{value:t!==null},fittingEye:{value:h},fittingBasis:{value:d},fittingCamera:{value:new Ae((m?.reference[0]??0)*.5,(m?.reference[1]??0)*.5,m?.focal??0,m?.rangeMaxM??1)},fittingWindows:{value:m?.windows.map(i=>new Ae(...i))??Array.from({length:8},()=>new Ae(0,0,1,1))}},dispose(){n.dispose(),r.dispose()}}}function Oo(){const a=new Uint8Array(409600),e=new Float32Array(256*256);let s=274939;for(let h=0;h<e.length;h++)s=Math.imul(s,1664525)+1013904223>>>0,e[h]=s/4294967296;const o=(h,d,m,i,c)=>{const g=h*m,l=d*i,v=Math.floor(g),b=Math.floor(l),y=(v+m)%m,x=(y+1)%m,u=((b+i)%i+c)*256,f=((b+1+i)%i+c)*256,F=g-v,P=l-b,T=F*F*(3-2*F),C=P*P*(3-2*P);return(e[u+y]*(1-T)+e[u+x]*T)*(1-C)+(e[f+y]*(1-T)+e[f+x]*T)*C},n=h=>Math.round(255*Math.max(0,Math.min(1,h)));for(let h=0;h<320;h++)for(let d=0;d<320;d++){const m=(h*320+d)*4,i=(d+.5)/320,c=(h+.5)/320,g=o(i,c,7,3,0),l=o(i,c,5,13,9),v=o(i,c,151,131,106),b=i+.046*g+.019*l+.0024*v,y=o(b,c,33,6,27),x=o(b+.012*y,c,86,13,38),u=o(b,c+.012*y-.028*l,53,57,52),f=1-Math.abs(2*o(i+.015*y,c+.014*x,18,73,97)-1);a[m]=n(.53*y+.36*x+.11*v),a[m+1]=n(.42*u+.33*f+.25*v),a[m+2]=n(.44*o(i,c,13,11,128)+.38*o(i,c,36,32,153)+.18*v),a[m+3]=n(.54*o(i,c,4,5,198)+.24*g+.22*l)}const r=new fe(a,320,320);return r.generateMipmaps=!0,r.wrapS=r.wrapT=Ee,r.minFilter=we,r.magFilter=se,r.needsUpdate=!0,r}const Io=`
    // The map is a fixed east/south grid registered to the DEM. The foothill
    // path skips the alpine snow joints, glacier and sub-glacial erosion.
    vec4 coverMap = textureGrad(hillside,hillUv,dx.xz/hillSize,dy.xz/hillSize);
    float distanceToEye = length(p-cameraPosition.xz);
    float nearGround = 1.-smoothstep(190.,940.,distanceToEye);
    vec2 tangent = vec2(p.y*.96-p.x*.27, p.x*.96+p.y*.27-.79*alt);
    vec2 face = vec2(p.y-.135*p.x+.057*alt,alt-.29*p.x);
    vec4 terrain = textureGrad(foothillField,face/vec2(474.,340.),
      vec2(dx.z-.135*dx.x+.057*dx.y,dx.y-.29*dx.x)/vec2(474.,340.),
      vec2(dy.z-.135*dy.x+.057*dy.y,dy.y-.29*dy.x)/vec2(474.,340.));
    vec2 woodUv = tangent/197. + vec2(.10*terrain.a,.087*coverMap.g);
    vec2 gx = dFdx(woodUv), gy = dFdy(woodUv);
    vec4 over = textureGrad(canopyField,woodUv,gx,gy);
    mat2 turn = mat2(.63,.777,-.777,.63);
    vec4 under = textureGrad(canopyField,turn*woodUv*1.68,turn*gx*1.68,turn*gy*1.68);
    vec4 group = textureGrad(foothillField,turn*tangent/515.,turn*gx*.383,turn*gy*.383);
    // Close banks have a separate stone and leaf footprint. Their physical
    // scale stays constant while the viewer pans across the lookout.
    vec2 turf = vec2(p.x+.25*p.y-alt*.51,p.y-.25*p.x-alt*.16)/21.;
    vec2 turfDx = dFdx(turf), turfDy = dFdy(turf);
    float fineSoil = .5;
    if (nearGround>.001 || footprint<.48) {
      float strength = max(nearGround,1.-smoothstep(.10,.48,footprint));
      vec4 detailSample = textureGrad(canopyField,turf,turfDx,turfDy);
      vec4 small = textureGrad(foothillField,turn*turf*2.6,turn*turfDx*2.6,turn*turfDy*2.6);
      fineSoil = mix(.5,.79*small.g+.21*small.r,strength);
      under = mix(under,detailSample,.82*strength);
    }
    float crown = .55*over.b+.45*over.a;
    float seed = .63*under.a+.37*under.b;
    float grain = .54*seed+.46*terrain.g;
    float growth = .41*(crown-.53)+.52*(seed-.51)+.39*(group.b-.5);
    float shoulder = coverMap.g;
    float ravine = 1.-smoothstep(.06,.44,shoulder);
    float steep = smoothstep(.06,.30,1.-terrainNormal.y);
    float cultivated = max(landcover.r*landcover.b,coverMap.a*(1.-.52*nearGround));
    float gap = smoothstep(.14,.74,cultivated+growth*.36);
    float closure = smoothstep(.075,.89,coverMap.r+growth+.21*(group.b-.5)+.10*ravine-.14*gap);
    float fissure = smoothstep(.44,.78,terrain.r+.22*(terrain.g-.5)+.21*(shoulder-.5));
    float stoneFace = smoothstep(.32,.81,coverMap.b+.34*(terrain.r-.51)
         +.34*(terrain.g-.48)-.33*growth+.05*steep);
    float bluff = stoneFace*(1.-.72*closure)*(1.-.47*ravine);
    float timber = closure*(1.-.62*gap)*(1.-.7*bluff);
    float thicket = smoothstep(.31,.69,.42*group.b+.23*group.a+.46*seed+.14*ravine-.11*fissure);
    thicket *= (1.-.66*bluff)*(1.-.84*gap);
    float tips = smoothstep(.18,.88,.61*crown+.31*seed+.08*group.b);
    float clump = smoothstep(.29,.69,.55*seed+.45*crown);
    vec3 leaves = mix(vec3(.021,.027,.021),vec3(.047,.056,.036),tips);
    leaves *= .85+.27*clump+.29*(group.a-.5)+.13*(terrain.a-.5);
    vec3 shrub = mix(vec3(.023,.022,.020),vec3(.080,.071,.047),clump);
    vec3 drySoil = mix(vec3(.052,.043,.039),vec3(.122,.095,.071),.52*group.b+.48*grain);
    vec3 bed = mix(vec3(.071,.067,.060),vec3(.184,.170,.155),smoothstep(.17,.86,grain));
    vec3 earth = mix(drySoil,bed,bluff);
    earth = mix(earth,shrub,thicket*.87);
    earth *= (.81+.27*shoulder+.57*(grain-.5))*(1.-.34*steep*fissure);
    vec3 field = mix(vec3(.068,.077,.040),vec3(.204,.15,.098),
      smoothstep(.29,.66,.65*group.b+.35*group.a));
    float fieldBorder = 1.-smoothstep(.06,.36,abs(cultivated-.36));
    vec3 soil = mix(earth,leaves,timber);
    soil = mix(soil,field*(.84+.31*seed),gap*.87);
    vec2 margin = min(hillUv,1.-hillUv);
    float border = smoothstep(.001,.052,min(margin.x,margin.y));
    vec3 fringe = vec3(.030,.041,.038)*(.84+.37*seed);
    soil = mix(fringe,soil,border);
    soil *= 1.+.87*(fineSoil-.5);
    // Reduce the colour jump at the north and south coverage limits.
    float rim = (1.-border)*smoothstep(2100.,3500.,distanceToEye);
    float snow = snowCover*smoothstep(2580.,4200.,alt)*(1.-smoothstep(.18,.62,1.-terrainNormal.y))*.78;
    albedo = mix(soil,vec3(.8,.82,.84),snow)*(1.-wetness*(1.-snow)*.28);
    roughness = .91-.24*wetness;
    float erosion = (terrain.r-.5)*4.5 + (terrain.g-.5)*1.9 - 2.8*fissure;
    float relief = (steep*(1.-.74*timber)*erosion+6.*(shoulder-.50)
      +.88*(group.b-.5)+1.6*bluff-.86*fieldBorder);
    normal = perturbSlope(terrainNormal,relief,.79,dx,dy);
    vec2 leafGrade = (over.rg-.5)*1.56 + ((under.rg-.5)*turn)*.88;
    vec3 sprays = normalize(terrainNormal*.61+vec3(-.27*leafGrade.x+.96*leafGrade.y,
      .83,.96*leafGrade.x+.27*leafGrade.y));
    float foliar = mix(.35*thicket,.82,timber)*(1.-.60*gap);
    normal = normalize(mix(normal,sprays,foliar));
    // Contact occlusion under clumps, strongest along the upslope bank.
    float shade = (1.-.21*ravine-.13*steep*fissure-.17*fieldBorder)*
      (1.-foliar*(.39-.45*smoothstep(.24,.73,crown)));
    float farBank = smoothstep(650.,5500.,distanceToEye);
    float lee = 1.-smoothstep(.04,.47,dot(terrainNormal,sunDirection)*sunVisibility);
    indirectResponse = shade*mix(vec3(1.05,1.19,1.32),vec3(1.65,2.14,2.77),farBank);
    indirectResponse += (lee*.98+grazingSun*.63)*vec3(.43,.75,.94)*farBank;
    indirectResponse = mix(indirectResponse,shade*vec3(1.08,1.42,1.78),rim);
    // Local occlusion on the sun-facing side of a gap. Only the short
    // directional term moves with the sun. Direct illumination still passes
    // through the broader terrain and cloud visibility maps.
    vec2 toward = vec2(.96*sunDirection.z-.27*sunDirection.x,
      .96*sunDirection.x+.27*sunDirection.z);
    float adjacent = textureGrad(canopyField,woodUv+toward*.022,gx,gy).b;
    float castShade = foliar*smoothstep(.06,.36,adjacent-over.b);
    sunReflectance = albedo*shade*(1.-.62*castShade);
    moonReflectance = albedo*shade*1.76;
`,dt=`
out vec3 worldPosition;
out vec3 slopeNormal;
#ifdef RIDGE_CANOPY
out vec3 foliage;
#endif
#ifdef PEAK_RELIEF
in vec3 reliefPaint;
in vec3 reliefShadowUv;
out vec3 fitGeom;
out vec3 fitShadow;
#endif
void main() {
  vec4 local = vec4(position,1.);
  vec3 n = normal;
  #ifdef RIDGE_CANOPY
    foliage = instanceColor * (.72+.43*position.y);
  #endif
  #ifdef USE_INSTANCING
    local = instanceMatrix * local;
    mat3 basis = mat3(instanceMatrix);
    n /= vec3(dot(basis[0],basis[0]),dot(basis[1],basis[1]),dot(basis[2],basis[2]));
    n = basis * n;
  #endif
  vec4 p = modelMatrix * local;
  worldPosition = p.xyz;
#ifdef PEAK_RELIEF
  fitGeom = reliefPaint;
  fitShadow = reliefShadowUv;
#endif
  slopeNormal = mat3(modelMatrix) * n;
  gl_Position = projectionMatrix * viewMatrix * p;
}
`,ft=`
precision highp sampler2DArray;
in vec3 worldPosition;
in vec3 slopeNormal;
#ifdef RIDGE_CANOPY
in vec3 foliage;
#endif
#ifdef PEAK_RELIEF
in vec3 fitGeom;
in vec3 fitShadow;
uniform sampler2D reliefHorizon;
uniform vec3 reliefAtlasInfo;
#endif
out vec4 surfaceOutput;
#define gl_FragColor surfaceOutput
uniform vec3 sunDirection, moonDirection, sunRadiance, moonRadiance, ambientRadiance;
uniform sampler2DArray groundHorizons;
uniform vec4 atlasBounds;
uniform vec3 atlasSpec;
uniform bool hasHorizon, hasSunCloud, hasMoonCloud;
uniform sampler2D sunCloud, moonCloud;
uniform mat4 sunCloudMatrix, moonCloudMatrix;
uniform float originAltitude, wetness, snowCover, detail;
uniform float grazingSun;
#ifdef LANDMARK_SURFACE
  uniform vec3 objectAlbedo;
  uniform float objectRoughness, objectSkyScatter;
#else
  uniform sampler2D surfaceProfile, canopyField, watershed, hillside, foothillField;
  uniform bool hasHillside;
  uniform bool hasWatershed;
  uniform bool hasSurfaceProfile;
  uniform vec4 profileBounds;
  uniform sampler2DArray fittedSurface, fittingRange;
  uniform bool hasFittedSurface;
  uniform vec3 fittingEye;
  uniform mat3 fittingBasis;
  uniform vec4 fittingCamera, fittingWindows[8];
#endif
const float TWO_PI = 6.28318530718;

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * .1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

float stone(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}

float ridged(vec2 p) {
  return 1. - abs(2. * stone(p) - 1.);
}

float roundedRidge(vec2 p) {
  float value = 2.*stone(p)-1.;
  return 1. - sqrt(value*value+.026);
}

#ifndef LANDMARK_SURFACE
vec4 readGroundProfile(vec2 p) {
  if (!hasSurfaceProfile) return vec4(.5,.5,.22,0.);
  vec2 uv = (p-profileBounds.xy)/(profileBounds.zw-profileBounds.xy);
  float inside = min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y));
  return mix(vec4(.5,.5,.22,0.),texture(surfaceProfile,uv),smoothstep(0.,.043,inside));
}

// Samples a fixed calibrated world projection, with the first terrain hit in the
// reference view as a validity test. The viewer camera never supplies these UVs.
vec4 readFittedSurface(vec2 photo, vec2 gx, vec2 gy, float range, int layer) {
  vec4 box = fittingWindows[layer];
  vec2 size = box.zw-box.xy;
  vec2 uv = (photo-box.xy)/size;
  if (any(lessThan(uv,vec2(0.))) || any(greaterThan(uv,vec2(1.)))) return vec4(0.);
  // Depth is discontinuous at a buttress. Bilinear range interpolation there
  // invents a third surface, rejecting both faces and drawing a black seam.
  vec2 depthSize = vec2(textureSize(fittingRange,0).xy);
  vec2 texel = uv*depthSize-.5;
  ivec2 at = min(ivec2(floor(texel+.5)),ivec2(depthSize)-1);
  vec2 scale = vec2(255.,65280.)*(fittingCamera.w/65535.);
  float diff = abs(range-dot(texelFetch(fittingRange,ivec3(at,layer),0).rg,scale));
  float tolerance = layer==3 ? 58. : layer==2 ? 180. : 160.;
  if (diff > tolerance*.32) {
    ivec2 stepTo = ivec2(sign(texel-vec2(at)));
    ivec2 adj = clamp(at+stepTo,ivec2(0),ivec2(depthSize)-1);
    diff = min(diff,abs(range-dot(texelFetch(fittingRange,ivec3(at.x,adj.y,layer),0).rg,scale)));
    diff = min(diff,abs(range-dot(texelFetch(fittingRange,ivec3(adj.x,at.y,layer),0).rg,scale)));
    diff = min(diff,abs(range-dot(texelFetch(fittingRange,ivec3(adj,layer),0).rg,scale)));
  }
  float visible = 1.-smoothstep(tolerance*.32,tolerance,diff);
  // Only widen the rock/ice footprint when several source texels land in
  // a screen pixel. Keep the original magnification path and field edges.
  vec2 du = gx/size, dv = gy/size;
  vec2 sx = du*depthSize, sy = dv*depthSize;
  float footprint2 = max(dot(sx,sx),dot(sy,sy));
  float span = layer == 3 ? 1. : 1.+.15*smoothstep(1.,4.,footprint2);
  vec4 channels = textureGrad(fittedSurface,vec3(uv,float(layer)),du*span,dv*span);
  channels.r *= visible;
  return channels;
}

vec4 mergeSurfaces(vec4 a, vec4 b) {
  return vec4(max(a.r,b.r),mix(a.gba,b.gba,b.r/max(.001,a.r+b.r)));
}

vec3 perturbSlope(vec3 n, float elevation, float maxGrade, vec3 dx, vec3 dy) {
  vec3 x = cross(dy,n), y = cross(n,dx);
  float determinant = dot(dx,x);
  vec3 gradient = sign(determinant)*(dFdx(elevation)*x+dFdy(elevation)*y);
  float base = max(abs(determinant),1e-6);
  gradient *= min(1.,maxGrade*base/max(length(gradient),1e-6));
  return normalize(base*n-gradient);
}

float fracturedBlocks(vec2 p) {
  vec2 cell = floor(p), local = fract(p);
  float first = 1e3, second = 1e3;
  for (int row=-1;row<=1;row++) {
    for (int col=-1;col<=1;col++) {
      vec2 k = vec2(float(col),float(row)), id = cell+k;
      vec2 site = k+.20+.60*vec2(hash(id),hash(id+vec2(9.71,-5.54)));
      vec2 d = local-site;
      float r = dot(d,d);
      second = min(second,max(first,r));
      first = min(first,r);
    }
  }
  return smoothstep(.015,.20,sqrt(second)-sqrt(first));
}

// World-scale lapped snow and joints in the rock beneath it. Filtering uses
// the render target's pixel derivatives so thin highlights don't alias at 1080p.
vec2 microRelief(vec2 p, float altitude, float footprint, float furrow, float ice) {
  float surface = smoothstep(4070.,4750.,altitude)*detail;
  float middle = surface*(1.-smoothstep(6.,17.,footprint));
  float fine = surface*(1.-smoothstep(2.8,6.4,footprint));
  if (middle < .006) return vec2(0.);
  vec2 panel = mat2(.67,-.74,.74,.67)*p;
  vec2 joint = (panel+altitude*vec2(.22,-.17))*vec2(.040,.025);
  float branching = stone(joint*.43);
  float seam = roundedRidge(joint+vec2(branching*1.23,furrow*.35));
  float rock = smoothstep(.48,.80,seam)*smoothstep(.15,.73,branching);
  vec2 drainage = vec2(p.y+altitude*.23,p.x+altitude*.46);
  float flute = roundedRidge(drainage*vec2(.041,.026)+vec2(branching*.76,.40*seam));
  float packedSnow = stone(drainage*vec2(.054,.044)+flute*.43);
  float iceFault = ice>0. ? pow(roundedRidge(vec2(p.x*.067+abs(p.y)*.031 + packedSnow*.47,p.y*.034)),4.) : 0.;
  float albedo = middle * mix(packedSnow*.13-rock*.25-(flute-.48)*.19,-iceFault*.29,ice);
  float bump = middle * mix(1.75*packedSnow-2.53*rock-(1.76+furrow)*flute,-2.88*iceFault,ice);
  if (fine > .006) {
    float splinter = stone(joint*2.57+vec2(.92*packedSnow,.53*rock));
    albedo += fine*(splinter-.5)*.055;
    bump += fine*(splinter-.5)*.42;
  }
  return vec2(albedo,bump);
}
#endif

float groundVisibility(vec3 toward) {
  if (!hasHorizon) return 1.;
  vec2 uv = (worldPosition.xz - atlasBounds.xy) / (atlasBounds.zw - atlasBounds.xy);
  if (any(lessThan(uv,vec2(0))) || any(greaterThan(uv,vec2(1)))) return 1.;
  float a = mod(atan(toward.x,-toward.z) / TWO_PI + 1.,1.) * atlasSpec.z;
  float bin = floor(a);
  float nextBin = mod(bin+1.,atlasSpec.z);
  float lower = texture(groundHorizons,vec3(uv,bin)).r;
  float upper = texture(groundHorizons,vec3(uv,nextBin)).r;
  float obstacle = mix(atlasSpec.x,atlasSpec.y,mix(lower,upper,fract(a)));
  float elevation = degrees(asin(clamp(toward.y,-1.,1.)));
#ifdef PEAK_RELIEF
  float side = reliefAtlasInfo.x, bins = reliefAtlasInfo.y;
  float binPosition = mod(atan(toward.x,-toward.z)/TWO_PI+1.,1.)*bins;
  vec2 local = clamp(fitShadow.xy,0.,1.)*(side-1.)+.5;
  float mapY = (floor(fitShadow.z+.1)*side+local.y)/(side*reliefAtlasInfo.z);
  float lowX = (floor(binPosition)*side+local.x)/(side*bins);
  float highX = (mod(floor(binPosition)+1.,bins)*side+local.x)/(side*bins);
  float h = mix(texture(reliefHorizon,vec2(lowX,mapY)).r,
    texture(reliefHorizon,vec2(highX,mapY)).r,fract(binPosition))*94.-18.;
  obstacle = max(obstacle,h-1.8);
#endif
  return smoothstep(obstacle-.55,obstacle+.8,elevation);
}

float cloudTransmittance(sampler2D opacityMap, mat4 worldToUv, bool enabled) {
  if (!enabled) return 1.;
  vec4 projected = worldToUv * vec4(worldPosition,1.);
  if (abs(projected.w)<1e-6) return 1.;
  vec2 uv = projected.xy / projected.w;
  if (any(lessThan(uv,vec2(0))) || any(greaterThan(uv,vec2(1)))) return 1.;
  return clamp(texture(opacityMap,uv).r,0.,1.);
}

float channelDistance(vec2 p, vec2 a, vec2 b) {
  vec2 leg = b-a;
  return length(p-a-leg*clamp(dot(p-a,leg)/dot(leg,leg),0.,1.));
}

vec3 litDirection(vec3 n, vec3 baseNormal, vec3 toward, vec3 radiance, float rough, float transmission) {
  float base = dot(baseNormal,toward);
  // Unresolved relief represents a distribution of normals in one footprint.
  // It modulates the illuminated face without punching blue pinholes through it.
  float micro = (dot(n,toward)-base)*smoothstep(.028,.19,base);
  float incidence = max(0.,base)*clamp(1.+micro/(abs(base)+.22),.24,1.55);
#ifndef LANDMARK_SURFACE
  incidence = mix(incidence, max(0.,dot(n,toward))*smoothstep(-.16,.05,base),.44);
#endif
  if (incidence <= 0. || dot(radiance,radiance) < 1e-8) return vec3(0.);
  vec3 eye = normalize(cameraPosition-worldPosition);
  vec3 halfAngle = normalize(toward+eye);
  float specular = pow(max(0.,dot(n,halfAngle)),mix(65.,9.,rough)) * mix(.075,.02,rough);
  return radiance * (incidence+specular*incidence) * transmission;
}

void main() {
  vec2 p = worldPosition.xz;
  vec3 terrainNormal = normalize(slopeNormal);
  vec3 indirectResponse = vec3(1.);
  vec3 sunReflectance, moonReflectance;
  bool hasSunBeam = sunRadiance.r>1e-5;
  float sunVisibility = hasSunBeam ? groundVisibility(sunDirection) : 0.;
  #ifdef LANDMARK_SURFACE
    if (!gl_FrontFacing) terrainNormal *= -1.;
    #ifdef RIDGE_CANOPY
      // Small crowns represent upward-facing sprays of leaves. Their sloping
      // sides receive light from the canopy above, avoiding a row of black dots.
      float branch = .76;
      if (detail>.9 && length(p-cameraPosition.xz)<1300.) {
        branch = stone(p*1.15+worldPosition.y*vec2(.37,.67));
        float facing = dot(terrainNormal,normalize(cameraPosition-worldPosition));
        if (facing < .49*(1.-branch)) discard;
      }
      terrainNormal=normalize(terrainNormal+vec3(0.,2.0,0.));
      vec3 albedo = objectAlbedo * foliage * (.80+.28*branch) * (1.-wetness*.13);
    #else
      float grain = mix(.88,1.06,stone(p*.73 + worldPosition.y*vec2(.51,.83)));
      vec3 albedo = objectAlbedo * grain * (1.-wetness*.13);
    #endif
    float roughness = objectRoughness;
    vec3 normal = terrainNormal;
    indirectResponse = mix(vec3(1.03,1.09,1.16),vec3(1.33,1.46,1.60),smoothstep(.34,.74,objectAlbedo.g));
    indirectResponse *= objectSkyScatter;
    sunReflectance = moonReflectance = albedo;
    #ifdef RIDGE_CANOPY
      // Crown self-shading and attenuation under the surrounding stand.
      sunReflectance *= .81;
      indirectResponse *= vec3(1.16,1.22,1.26);
      moonReflectance *= .56;
    #endif
  #else
    float alt = worldPosition.y + originAltitude;
    vec3 dx = dFdx(worldPosition), dy = dFdy(worldPosition);
    float footprint = max(length(dx),length(dy));
    vec4 fitted = vec4(0.), iceFit = vec4(0.), landcover = vec4(0.);
    if (hasFittedSurface) {
      vec3 delta = worldPosition-fittingEye;
      vec3 cameraLocal = fittingBasis*delta;
      vec2 photo = fittingCamera.xy+fittingCamera.z*vec2(atan(cameraLocal.x,cameraLocal.z),
        -cameraLocal.y/max(1.,length(cameraLocal.xz)));
      vec2 gx = dFdx(photo), gy = dFdy(photo);
      float range = length(delta.xz);
      if (cameraLocal.z>0. && range>1300. && range<10400. && alt>2600. && alt<4530.)
        landcover = readFittedSurface(photo,gx,gy,range,3);
      if (cameraLocal.z>0. && range>11200. && range<26700. && alt>3470.) {
        // Each material sample must belong to the reference ray's first surface.
        // Overlap the windows and differentiate the original projection, keeping
        // the coverage test out of the height derivative.
        if (photo.x<1150.) fitted = readFittedSurface(photo,gx,gy,range,7);
        if (photo.x>1010. && photo.x<1850.) fitted = mergeSurfaces(fitted,readFittedSurface(photo,gx,gy,range,4));
        if (photo.x>1710. && photo.x<2500.) fitted = mergeSurfaces(fitted,readFittedSurface(photo,gx,gy,range,0));
        if (photo.x>2360. && photo.x<3370.) fitted = mergeSurfaces(fitted,readFittedSurface(photo,gx,gy,range,5));
        if (photo.x>3210. && photo.x<4075.) fitted = mergeSurfaces(fitted,readFittedSurface(photo,gx,gy,range,1));
        if (photo.x>3950.) fitted = mergeSurfaces(fitted,readFittedSurface(photo,gx,gy,range,6));
        if (photo.x>3655. && photo.x<4220.) iceFit = readFittedSurface(photo,gx,gy,range,2);
      }
    }
    vec3 albedo, normal;
    float roughness;
    const vec2 hillSize = vec2(7680.,7040.);
    vec2 hillUv = (p+vec2(6800.,3000.))/hillSize;
    if (hasHillside && alt<4200. && all(greaterThanEqual(hillUv,vec2(0.)))
      && all(lessThanEqual(hillUv,vec2(1.)))) {
      ${Io}
    } else {
      vec4 profile = readGroundProfile(p);
      float crest = (profile.r-.5)*2.;
      float deepFold = (profile.g-.5)*2.;
      float amplitude = mix(.57,.48+.88*profile.b,profile.a);
      float broad = stone(p*.0019);
      vec2 bending = vec2(broad,stone(p*.0031+5.1))*91.;
      vec2 wall = mat2(.86,-.51,.51,.86)*(p+bending)+alt*vec2(.04,-.09);
      float grainWeight = (1.-smoothstep(13.,44.,footprint))*mix(.52,1.,detail);
      float shelfWeight = (1.-smoothstep(36.,138.,footprint));
      float severity = 1.-terrainNormal.y;
      float faceMix = smoothstep(.17,.53,severity)*smoothstep(4550.,5340.,alt);
      float shelves = roundedRidge(wall*vec2(.014,.009)+crest*.8);
      float crevices = roundedRidge(mat2(.43,.90,-.90,.43)*wall*.032+shelves*.31);
      if (faceMix>0.) {
        vec2 faceWall = vec2(p.y*.79-p.x*.41,alt)+bending*.74;
        shelves = mix(shelves,roundedRidge(faceWall*vec2(.012,.010)+crest*.64),faceMix);
        crevices = mix(crevices,roundedRidge(faceWall*vec2(.026,.021)+vec2(.61*shelves,.31*crest)),faceMix);
      }
      float grains = .5;
      if (grainWeight > 0.) grains = mix(.5,stone((p+alt*vec2(.11,.19))*.071+crevices*.5),grainWeight);
      float photoGrooves = smoothstep(.075,.52,profile.b)*profile.a;
      // The Five Crown valley is especially fractured; use its real ridge position
      // to localize the sub-DEM plates without altering the summit or other sectors.
      float crown = (1.-smoothstep(.45,1.,length((p-vec2(-17400.,10190.))/vec2(1470.,1130.)))) *
        smoothstep(4870.,5260.,alt)*shelfWeight;
      float scree = 1.;
      float crownFissure = 0.;
      float proceduralRock = 1.-smoothstep(.36,.87,fitted.r);
      if (crown*proceduralRock>.025) {
        scree = fracturedBlocks(wall*vec2(.013,.024)+vec2(shelves*.52,crest*.56));
        // Common fall-line coordinates on this east-facing face. On either side
        // of a rock buttress the seam bends and tapers according to its slope.
        vec2 fall = vec2((p.y+worldPosition.y*.16)*.014,
                         (p.x+worldPosition.y*.63)*.0038);
        float channel = ridged(fall+vec2(.5*stone(fall*.41),.36*deepFold));
        float face = smoothstep(.10,.49,1.-terrainNormal.y);
        crownFissure = crown*proceduralRock*face*smoothstep(.67,.93,channel)*
          smoothstep(.17,.62,stone(fall*vec2(.69,.85)));
      }
      float furrow = clamp(-crest*.64-deepFold*.32,0.,1.);
      float snowLine = 4720. + 1090.*severity + (broad-.5)*109. - terrainNormal.z*125. - furrow*535.;
      snowLine += 156.*(crevices-.61) + 230.*(shelves-.57);
      float snow = smoothstep(snowLine-155.,snowLine+170.,alt);
      float split = (1.-scree)*crown*proceduralRock;
      float exposedFace = severity + crest*.11+(shelves-.59)*.075+(crevices-.55)*.11*shelfWeight*amplitude +
        .13*photoGrooves + .18*split + .27*crownFissure;
      float bare = smoothstep(.17,.53,exposedFace);
  #ifdef PEAK_RELIEF
      bare = max(bare,fitGeom.x*.86);
  #endif
      snow *= mix(.80,.08,bare);
      // A broken contact has both rock and snow. Retain narrow bright seams
      // in the local recesses, but let ridgelines shed snow with slope.
      // Beds and cross-joints run in the wall, not on a horizontal plane.
      // Narrow snow ribs survive inside the broken edge of a slab.
      vec2 bed = vec2(p.y*.90-p.x*.42+alt*.26,alt+p.x*.19);
      float broken = fitted.r*(1.-smoothstep(11.,26.,footprint))*detail;
      float ledge = .0, joint = .0;
      if (broken>.002) {
        float drift = stone(bed*vec2(.010,.0055)+vec2(crest,.23*shelves));
        ledge = roundedRidge(bed*vec2(.029,.009)+vec2(.82*drift,.34*crevices))-.46;
        joint = stone(mat2(.77,-.64,.64,.77)*bed*vec2(.027,.058)+ledge*.52)-.5;
      }
      float lip = (.59*ledge+.36*joint+.16*(grains-.5))*broken;
      float fraction = clamp(1.-fitted.g+lip*(.34+.62*fitted.g),0.,1.);
      // Mixed snow and fine rock occupy much of a pixel. On a bench, the
      // exposed fraction is reduced by drifted snow. Cliffs retain dark joints.
      float coverable = smoothstep(.38,.89,terrainNormal.y);
      float veneer = (.042+.156*coverable)*smoothstep(4070.,4970.,alt);
      float snowInPhoto = mix(.025+veneer,.85,fraction*(.80+.20*fraction));
      snowInPhoto *= (1.-.15*fitted.a)*mix(1.,.68,smoothstep(.39,.86,severity));
      snow = mix(snow,snowInPhoto,fitted.r*.99);
      float packedGully = smoothstep(4080.,4660.,alt)*(1.-smoothstep(5030.,5610.,alt))
        *smoothstep(.27,.71,terrainNormal.y)*(.18+.35*furrow);
      snow = max(snow,packedGully*(1.-fitted.r));
      snow = max(snow,snowCover * smoothstep(2580.,4200.,alt) * (1.-smoothstep(.18,.62,severity))*.78);

      // Indicative Mingyong corridor. Flow lines and crevasse interruptions are generated,
      // while the bowl, steep falls and ice tongue are shaped by the source terrain.
      float ice = 0., debris = 0., cracks = 0., moraine = 0.;
      if (p.x>-22490. && p.x<-15310. && p.y>10. && p.y<2400. && alt>3260. && alt<6350.) {
        float glacierDistance = min(
          channelDistance(p,vec2(-22000,1340),vec2(-20000,1830)),
          min(channelDistance(p,vec2(-20000,1830),vec2(-18200,1910)),
              channelDistance(p,vec2(-18200,1910),vec2(-15800,500))));
        float head = smoothstep(-22200.,-20750.,p.x);
        float middle = 1.-smoothstep(-18200.,-15500.,p.x);
        float iceWidth = mix(230.,420.,head*middle);
        ice = (1.-smoothstep(iceWidth*.39,iceWidth,glacierDistance+deepFold*66.)) *
          smoothstep(3260.,3890.,alt) * (1.-smoothstep(5780.,6350.,alt)) * (1.-smoothstep(.42,.75,severity));
        if (ice>0.) {
          float drift = 1340.+540.*head-1340.*smoothstep(-18400.,-15400.,p.x);
          vec2 flow = vec2(p.x,p.y-drift);
          debris = stone(flow*vec2(.0038,.026)+deepFold*.83);
          float faultWeight = 1.-smoothstep(13.,48.,footprint);
          if (faultWeight>0.) {
            cracks = pow(ridged(vec2(flow.x*.026+debris*.49+abs(flow.y)*.006,flow.y*.0083)),3.6);
            cracks *= smoothstep(.32,.71,stone(flow*.016))*faultWeight;
          }
          moraine = smoothstep(iceWidth*.31,iceWidth*.80,glacierDistance)*(.36+debris*.52);
        }
      }

      if (hasFittedSurface) {
        ice = mix(ice*.30,(1.-iceFit.g*.88),iceFit.r*.94);
        debris = mix(debris,iceFit.g,iceFit.r);
        moraine = max(moraine*.42,iceFit.g*iceFit.r);
        cracks *= .67;
        cracks = max(cracks,iceFit.a*iceFit.r);
      }

      // Cross-slope and downhill bands in terrain meters. Drainage scars strip
      // the crowns below the road while benches carry denser, uneven stands.
      float valley = 1.-smoothstep(4300.,4830.,alt);
      float lower = smoothstep(2250.,2730.,alt)*valley;
      vec2 hill = vec2(p.y*.94-p.x*.34,p.x*.94+p.y*.34-alt*.78);
      vec2 fall = vec2(p.y*.95 - p.x*.32 - alt*.18,alt+p.x*.10);
      float stands = lower>.005 ? stone(hill*.0063+vec2(deepFold*.77,broad*.91)) : .5;
      // Narrow ravines converge at the foot of a local drainage basin. Curvature
      // controls exposure. Exposed banks break up into boulders under the crowns.
      vec2 basin = fall*vec2(.012,.0063)+vec2(.63*broad+.36*deepFold,.47*crest);
      float sides = lower>.005 ? stone(basin) : 0.;
      vec2 course = fall*vec2(.033,.0087)+vec2(sides*.92+.25*stands,.43*deepFold);
      float cleft = lower>.005 ? ridged(course) : 0.;
      float scour = smoothstep(.80,.975,cleft)*smoothstep(.13,.35,severity)
        *smoothstep(.26,.70,.45*sides+.33*stands+.20*grains-.23*crest-.35*deepFold);
      scour *= smoothstep(.08,.62,.57*crevices+.45*grains+.22*furrow);
      // Drainage from the local DSM. Red is accumulated area and concavity,
      // green is a convex shoulder. Elevation and slope break the cover at banks.
      vec2 mapUv = (p-vec2(-8130.,-2370.))/7680.;
      vec2 margins = min(mapUv,1.-mapUv);
      float inBasin = lower*smoothstep(.003,.043,min(margins.x,margins.y));
      vec2 basinShape = vec2(0.);
      if (hasWatershed && inBasin>0.)
        basinShape = textureLod(watershed,mapUv,max(0.,log2(max(1.,footprint/15.)))).rg * inBasin;
      float channel = smoothstep(.31,.88,basinShape.r+.18*(crevices-.5)+.13*(grains-.5));
      float bench = smoothstep(.16,.84,basinShape.g);
      scour = mix(scour, max(.52*scour,channel),inBasin);
      float gullyIce = smoothstep(3780.,4460.,alt)*scour*(1.-smoothstep(4580.,4880.,alt));
      snow = max(snow,gullyIce*(.36+.48*furrow)*(1.-fitted.r));
      vec2 forestUv = hill*.00432+vec2(.19*deepFold+.22*broad,.11*crest+.15*stands);
      // Gradients are evaluated on the tilted ground before the branch, so mip
      // selection is continuous across the snow line and changes with resolution.
      vec2 patchDx=dFdx(forestUv), patchDy=dFdy(forestUv);
      vec4 crownField = vec4(.5,.5,.51,.47);
      if (lower>.005) {
        mat2 rotation = mat2(.563,.826,-.826,.563);
        vec4 a = textureGrad(canopyField,forestUv,patchDx,patchDy);
        vec4 b = textureGrad(canopyField,rotation*forestUv*1.59,rotation*patchDx*1.59,rotation*patchDy*1.59);
        b.rg = (b.rg-.5)*rotation+.5;
        crownField = mix(a,b,.17+.52*stands);
      }
      float canopy = clamp(crownField.b*.87+crownField.a*.25,0.,1.);
      float standsMask = smoothstep(.29,.77,.42*stands+.22*broad+.17*furrow+.25*canopy-.16*crest+.08*terrainNormal.z);
      float woods = lower*(.76+.24*standsMask)*(1.-smoothstep(.26,.57,severity));
      woods = mix(woods,landcover.g*(1.-landcover.b*.87),landcover.r*.93);
      scour *= 1.-smoothstep(.45,.93,canopy)*.82;
      woods *= 1.-.41*scour;
      woods *= 1.-bench*(.04+.12*stands);
      float rural = lower*(1.-smoothstep(.07,.23,severity))*(1.-smoothstep(.29,.65,woods));
      if (rural>0.) rural *= smoothstep(.45,.76,stone((p+vec2(42.*broad,35.*stands))*vec2(.012,.0073)));
      rural = max(rural,landcover.b*landcover.r);
      float exposedRock = clamp(.32+shelves*.24+grains*.14-.27*crest+(crevices-.5)*.15-.19*split,0.,1.);
      float exposedStructure = (fitted.b-.5)*2.;
      float fittedCracks = fitted.a;
      float upland = smoothstep(3900.,5150.,alt);
      vec3 slate = mix(vec3(.039,.044,.049),vec3(.051,.061,.079),upland);
      vec3 exposedStone = mix(vec3(.123,.121,.111),vec3(.178,.190,.208),upland);
      vec3 rock = mix(slate,exposedStone,exposedRock)*(1.-.32*crownFissure);
      vec3 recordedRock = mix(vec3(.082,.093,.104),vec3(.256,.249,.235),
        clamp(.52+exposedStructure*.51-fittedCracks*.20+lip*.53,0.,1.));
      rock = mix(rock,recordedRock,fitted.r*.96);
      // Low dry ground is fractured grey schist. Soil shows principally in
      // drainage cuts, with much less direct reflectance under closed crowns.
      rock = mix(rock, rock*vec3(.42,.52,.61), lower);
      rock *= 1.+lower*(.33*scour+.12*bench);
      rock *= 1.+.42*channel*(grains-.51);
      // Species and canopy density follow groups of stands across the slope.
      // A shaded ravine is cooler than an exposed, broken dry shoulder.
      float dry = clamp(.34*stands+.19*broad+.13*bench+.12*crest-.25*furrow
        +.16*terrainNormal.z+.26*crownField.a,0.,1.);
      vec3 brush = mix(vec3(.012,.023,.03),vec3(.049,.061,.045),smoothstep(.04,.91,dry));
      brush *= (.64+.75*canopy)*(1.-.25*furrow-.18*channel+.16*bench);
      vec3 stoneIce = mix(vec3(.127,.193,.216),vec3(.58,.66,.70),
        .84-.43*debris-.18*(1.-smoothstep(3930.,4630.,alt)));
      float iceGranules = iceFit.r>.01 ? stone((p+vec2(alt*.17,alt*.28))*vec2(.034,.058)) : .5;
      float visibleSediment = (1.-smoothstep(10.,38.,footprint))*iceFit.r;
      float iceBands = (iceFit.b-.5)*2.;
      stoneIce *= 1.+iceFit.r*.40*iceBands+visibleSediment*(iceGranules-.5)*.24;
      moraine = max(moraine,visibleSediment*.38*smoothstep(.34,.72,iceGranules+iceFit.g*.22));
      stoneIce = mix(stoneIce,mix(rock,vec3(.093,.119,.127), .43),clamp(moraine*.59+cracks*.21,0.,.81));
      vec3 powder = vec3(.80,.82,.84)*(.91+grains*.14+furrow*.055);
      powder *= mix(1.,1.+exposedStructure*.23+lip*.15,fitted.r);
      // West of the Lancang valley the subalpine shoulder carries a mix of
      // shorter forest, pale scree and patchy deposits that brighten recesses.
      float treeline = smoothstep(3220.,4080.,alt) * (1.-smoothstep(4250.,4710.,alt))
        * (1.-smoothstep(-8800.,-5300.,p.x)) * (1.-fitted.r);
      float talus = treeline*clamp(.37+.31*furrow+.43*scour+.17*crevices-.23*stands,.10,.85);
      vec3 subsoil = mix(rock,brush,woods*.94);
      subsoil = mix(subsoil,vec3(.086,.112,.139)*(.71+.56*grains),talus);
      vec3 baseGround = mix(subsoil,stoneIce,ice);
      // Dry field boundaries follow the existing mapped polygons. Worn strip
      // edges are irregular and partly reclaimed by grass or a hedge.
      float tilth = clamp(.29*stands+.20*grains+.33*crownField.a+.18*broad,0.,1.);
      vec3 parcel = mix(vec3(.061,.056,.047),vec3(.154,.130,.096),tilth);
      float plot = landcover.r*landcover.b;
      float hedge = 1.-smoothstep(.06,.46,abs(plot-.45));
      float cover = smoothstep(.09,.91,plot+.72*(tilth-.5));
      parcel *= (.84+.32*crownField.a)*(1.-.41*hedge-.12*channel);
      parcel *= 1.-.2*smoothstep(.29,.87,crevices);
      baseGround = mix(baseGround,parcel,clamp(.20*rural + .68*cover,0.,.75));
      float snowFraction = clamp(snow*(1.-ice*.91),0.,1.);
      float surfaceWet = 1.-wetness*(1.-snow)*.28;
      float structureWeight = 1.-fitted.r*.85-iceFit.r*.42;
      vec2 micro = vec2(0.);
      if (structureWeight>.23)
        micro = microRelief(p,alt,footprint,furrow,ice)*smoothstep(.23,.49,structureWeight);
      float facetTone = 1.+micro.x*(1.-snowFraction*.45)*max(.08,structureWeight);
      albedo = mix(baseGround,powder,snowFraction)*surfaceWet*facetTone;
      roughness = clamp(.85+snow*.085-wetness*.24-ice*.21, .44, .96);
      float relief = shelfWeight*(amplitude*(shelves*4.1+crevices*1.8+grains*.53)-5.3*photoGrooves-5.7*split)
        - 4.8*crownFissure;
      relief = mix(relief*(1.-snow*.43),cracks*1.3-debris*.9,ice) * max(.12,structureWeight);
      float softSnow = smoothstep(.22,.77,snowFraction);
      float reliefFilter = 1.-smoothstep(9.,46.,footprint);
      float heightDetail = relief-6.4*channel+3.2*bench+micro.y*(1.-softSnow*.57)*max(.08,structureWeight)
        + reliefFilter*(fitted.r*(exposedStructure*9.1-fittedCracks*3.2+ledge*4.6+joint*2.7)
                       +iceFit.r*((iceFit.b-.5)*10.3-iceFit.a*2.0));
      normal = perturbSlope(terrainNormal,heightDetail,mix(1.08,.69,softSnow),dx,dy);
      vec2 canopySlope=(crownField.rg-.5)*2.04;
      vec3 canopyNormal=normalize(vec3(-.34*canopySlope.x+.94*canopySlope.y,.85,
        .94*canopySlope.x+.34*canopySlope.y));
      float stocked = woods*(1.-snowFraction)*(1.-ice);
      normal = normalize(mix(normal,canopyNormal,stocked*.82));
      float localOcclusion = 1.-.29*furrow-.18*fittedCracks*fitted.r-.09*iceFit.a*iceFit.r;
      localOcclusion *= mix(1.,.73+.44*canopy,stocked)*(1.-.17*channel);
      float incision = smoothstep(.61,.83,crevices)*smoothstep(.26,.49,severity);
      localOcclusion *= 1.-incision*.20*(1.-fitted.r);
      float blueSlope = smoothstep(2910.,4650.,alt)*(1.-.56*snowFraction);
      // Artistic lift for exposed snow at grazing incidence. Only the incident
      // spectrum, sun angle and surface drive this response. Direct light
      // still passes through both horizon tests and the cloud shadow.
      float directFace = max(0.,dot(terrainNormal,sunDirection))*sunVisibility;
      float sheltered = 1.-smoothstep(.04,.49,directFace);
      float snowScatter = sheltered*(smoothstep(3700.,5070.,alt)*snowFraction*1.08+.44*iceFit.r);
      float summit = smoothstep(4570.,5680.,alt);
      float warm = grazingSun*summit;
      vec3 bounce = mix(vec3(1.),vec3(.69,.54,.36),grazingSun*min(.96,.49+.63*snowFraction+.30*ice));
      indirectResponse = bounce*(mix(.90,.84,blueSlope)*(1.+snowScatter)*localOcclusion);
      // Scattered skylight in the forested valley softens distant edges.
      // Keep it attached to the forest and driven by the shared sky irradiance.
      float farBank = smoothstep(4800.,14400.,length(p-cameraPosition.xz));
      float woodland = valley*(1.-rural)*(.56+.44*stocked)*(1.-snowFraction);
      indirectResponse *= mix(vec3(1.),vec3(1.16,1.48,1.71),woodland);
      indirectResponse *= 1.+treeline*sheltered*.62;
      indirectResponse += vec3(.37,1.32,1.58)*woodland*farBank*(.41+.80*sheltered);
      // Return more diffuse skylight from shaded conifers during twilight.
      // Nearer forest remains darker than the lee side of distant ridges.
      indirectResponse += vec3(.43,.69,.77)*woodland*grazingSun*sheltered;
      float lobe = warm*(.52+.55*snowFraction)*(.64+.41*smoothstep(.16,.65,directFace));
      lobe *= 1.-.38*fittedCracks*fitted.r*(1.-.68*coverable);
      // Low-angle light is attenuated in the denser air below the snow line.
      float transmission = 1.-.56*grazingSun*(1.-summit)*smoothstep(3300.,4400.,alt);
      sunReflectance = albedo*(localOcclusion*transmission)*mix(vec3(1.),vec3(3.78,1.80,.45),lobe);
      moonReflectance = albedo*localOcclusion*1.76;
    }
  #endif
  float skyView = mix(.66,1.,clamp(terrainNormal.y,0.,1.));
  vec3 color = albedo*ambientRadiance*skyView*indirectResponse;
  if (hasSunBeam && sunVisibility>.001)
    color += sunReflectance*litDirection(normal,terrainNormal,sunDirection,sunRadiance,roughness,
      sunVisibility*cloudTransmittance(sunCloud,sunCloudMatrix,hasSunCloud));
  if (moonRadiance.r>1e-5)
    color += moonReflectance*litDirection(normal,terrainNormal,moonDirection,moonRadiance,roughness,
      groundVisibility(moonDirection)*cloudTransmittance(moonCloud,moonCloudMatrix,hasMoonCloud));
  gl_FragColor = vec4(color,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function Wo(t,a,e,s){const{width:o,height:n,layers:r,bounds:h,minDeg:d,maxDeg:m}=t.horizons,i=a?new Pe(new Uint8Array(a),o,n,r):new Pe(new Uint8Array([0]),1,1,1);i.format=gt,i.minFilter=se,i.magFilter=se,i.needsUpdate=!0;const c=new fe(new Uint8Array([255,255,255,255]),1,1);c.needsUpdate=!0;const g=t.surfaceProfile,l=g&&e?new fe(new Uint8Array(e),g.width,g.height):new fe(new Uint8Array([128,128,56,0]),1,1);l.minFilter=we,l.magFilter=se,l.generateMipmaps=!0,l.needsUpdate=!0;const v=Go(s),b=mo(),y=Oo(),x={...v.uniforms,canopyField:{value:b},watershed:{value:c},hillside:{value:c},hasHillside:{value:!1},foothillField:{value:y},hasWatershed:{value:!1},sunDirection:{value:new V(0,1,0)},moonDirection:{value:new V(0,1,0)},sunRadiance:{value:new V},moonRadiance:{value:new V},ambientRadiance:{value:new V(.24,.27,.31)},groundHorizons:{value:i},atlasBounds:{value:new Ae(...h)},atlasSpec:{value:new V(d,m,r)},originAltitude:{value:t.site.originAltitudeM},surfaceProfile:{value:l},hasSurfaceProfile:{value:!!e},profileBounds:{value:new Ae(...g?.bounds??[0,0,1,1])},hasHorizon:{value:a!==null},hasSunCloud:{value:!1},hasMoonCloud:{value:!1},sunCloud:{value:c},moonCloud:{value:c},sunCloudMatrix:{value:new Me},moonCloudMatrix:{value:new Me},wetness:{value:0},snowCover:{value:0},detail:{value:1},grazingSun:{value:0}},u=new ge({uniforms:x,vertexShader:dt,fragmentShader:ft,glslVersion:je});return{material:u,makeLandmarkMaterial(f,F,P=ut,T=1){return new ge({uniforms:{...x,objectAlbedo:{value:new le(f)},objectRoughness:{value:F},objectSkyScatter:{value:T}},defines:{LANDMARK_SURFACE:1},vertexShader:dt,fragmentShader:ft,side:P,glslVersion:je})},update(f,F){x.sunDirection.value.set(...f.sun.direction);const[P,T]=f.sun.colorLinearRgb,C=$.smoothstep((P-T)/Math.max(P,.001),.2,.6),O=1-$.smoothstep(f.sun.direction[1],.028,.277);x.grazingSun.value=C*O*$.smoothstep(f.sun.intensity,.04,.46),x.moonDirection.value.set(...f.moon.direction),x.sunRadiance.value.set(...f.sun.colorLinearRgb).multiplyScalar(f.sun.intensity),x.moonRadiance.value.set(...f.moon.colorLinearRgb).multiplyScalar(f.moon.intensity),x.ambientRadiance.value.set(...f.ambientLinearRgb);const{sun:U,moon:E}=f.cloudShadow;x.hasSunCloud.value=U!==null,x.hasMoonCloud.value=E!==null,x.sunCloud.value=U?.transmittance??c,x.moonCloud.value=E?.transmittance??c,U&&x.sunCloudMatrix.value.copy(U.worldToUv),E&&x.moonCloudMatrix.value.copy(E.worldToUv),x.wetness.value=f.surfaceWeather.wetness,x.snowCover.value=f.surfaceWeather.snowCover,x.detail.value=F==="eco"?.16:F==="balanced"?.55:1},dispose(){u.dispose(),i.dispose(),c.dispose(),l.dispose(),b.dispose(),y.dispose(),v.dispose()}}}const No=async(t,a)=>{const{signal:e,scene:s}=t,o=t.resolveAsset("media/terrain/manifest.json"),n=new he;n.name="雾浓顶地形";let r=()=>{};try{const h=await xe(o,e),d=Wt(await h.json()),m=xe(new URL(d.geometry.url,o),e).then(G=>be(G,d.geometry.url,e)).then(G=>_t(d.geometry,G)),i=(async()=>{try{const{url:G,width:N,height:q,layers:K}=d.horizons,H=await xe(new URL(G,o),e),Z=await be(H,G,e);if(Z.byteLength!==N*q*K)throw new Error("遮挡表长度无效");return Z}catch(G){if(e.aborted)throw G;return t.report({code:"ASSET_OPTIONAL",source:"terrain",recoverable:!0,message:"地形遮挡表无法读取，暂用坡面法线照明"}),null}})(),c=(async()=>{if(!d.surfaceProfile)return null;try{const{url:G,width:N,height:q}=d.surfaceProfile,K=await xe(new URL(G,o),e),H=await be(K,G,e);if(H.byteLength!==N*q*4)throw new Error("地表材质数据长度无效");return H}catch(G){if(e.aborted)throw G;return t.report({code:"ASSET_OPTIONAL",source:"terrain",recoverable:!0,message:"地表材质图无法读取，暂用坡度与程序纹理"}),null}})(),g=(G,N)=>G.catch(q=>{if(e.aborted)throw q;return t.report({code:"ASSET_OPTIONAL",source:"terrain",recoverable:!0,message:N}),null}),l=g(Bo(o,e),"两峰精细高程无法读取，暂用基础高程"),v=g(jo(o,e),"岩雪结构数据无法读取，暂用原材质数据"),b=g(To(o,e),"实拍屋群定位无法读取，暂用地图与旧聚落配置"),y=qt(o,e,t.renderer,G=>t.report(G)),[x,u,f,F,P,T,C]=await Promise.all([m,i,c,l,v,b,y]);e.throwIfAborted();const O=(d.geometry.x.length-1)/d.geometry.tileCells,U=new Set(F?.recipe.tiles.map(({tile:[G,N]})=>N*O+G)),E=po(d.geometry,x,d.site.originAltitudeM,U),M=uo(d,E),R=Wo(d,u,f,F?P:null);r=()=>{C.dispose(),R.dispose()};const B=new Map;let z=a.quality.scene==="auto"?"balanced":a.quality.scene;const k=G=>{const N=B.get(G);if(N)return N;const q=E.visibleTerrain(G,R.material);return B.set(G,q),q};r=()=>{for(const G of B.values())G.dispose();C.dispose(),R.dispose()};const L=new he;L.name="Copernicus DEM",L.add(k(z).group);const D=new Me,p=new Me,w=new It;n.add(L);const S=F&&Eo(F,d.geometry.x,d.geometry.z,d.site.originAltitudeM,E.heightAt,R.material);if(S){n.add(S.group);const G=r;r=()=>{S.dispose(),G()}}const j=(G,N,q,K)=>{const H=R.makeLandmarkMaterial(G,N,q,K);return Object.assign(H.uniforms,C.uniforms),H},I=Uo(d.landmarks,E,j,T);n.add(I.root);const W=r;r=()=>{W(),I.dispose()},e.throwIfAborted(),s.add(n);let _=!1;return{site:d.site,calibration:M,update(G,N,q){if(_)return;const K=z!==N.quality;K&&(z=N.quality,L.clear().add(k(z).group)),D.multiplyMatrices(t.camera.projectionMatrix,t.camera.matrixWorldInverse),(K||!D.equals(p))&&(p.copy(D),w.setFromProjectionMatrix(D),k(z).update(w)),R.update(q,z),I.update(G,N,q)},dispose(){_||(_=!0,n.removeFromParent(),r())}}}catch(h){throw n.removeFromParent(),r(),h}};export{No as createTerrain};
