const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./takram-5PwWxINW.js","./index-C9o0Z2_p.js","./index-DI7XbQr7.css"])))=>i.map(i=>d[i]);
import{j as lt,R as Ee,U as ct,N as we,a as xe,L as X,H as ut,x as Tt,J as je,T as Ut,v as Rt,b as qt,K as Pt,z as ne,Q as he,W as Et,X as jt,Y as It,h as I,V as Q,Z as Ot,_ as Nt,$ as Ht,a0 as Le,a1 as Wt,a2 as Ye,a3 as Ce,M as mt,a4 as dt,B as ht,m as ie,q as _t,a5 as Vt,S as pt,A as Bt,c as $t,d as $,I as Ze,P as Gt,a6 as Kt,a7 as ft,y as Je,g as Xt,a8 as Yt,e as ae,a9 as Zt,aa as Jt,ab as Qt}from"./index-C9o0Z2_p.js";async function eo(e,o){if(o.encoding==null)return e;const r=o.rowWidth??0,a=o.decodedBytes??0;if(o.encoding!=="gzip-rgba16-delta"||!Number.isInteger(r)||r<1||!Number.isInteger(a)||a<8||a%(r*8)!==0)throw new Error("天空压缩资源格式无效");const t=new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip")),n=new Uint8Array(await new Response(t).arrayBuffer());if(n.byteLength!==a)throw new Error("天空解压数据长度错误");const u=a/8,f=r*4,c=new Uint16Array(a/2);for(let s=0;s<4;s++){const l=u*s*2,m=l+u;for(let h=0;h<u;h+=r){let g=0;for(let v=0;v<r;v++){const T=h+v;g+=n[l+T]+(n[m+T]<<8);const D=T*4+s;c[D]=g+(h?c[D-f]:0)}}}if(new Uint8Array(new Uint16Array([1]).buffer)[0]!==1){const s=new DataView(c.buffer);for(let l=0;l<c.length;l++)s.setUint16(l*2,c[l],!0)}return c.buffer}async function to(e,o){const r=e.resolveAsset("media/sky/manifest.json"),a=await fetch(r,{signal:o});if(!a.ok)throw new Error(`天空资源清单 HTTP ${a.status}`);const t=await a.json();if(t.version!==1||!t.files)throw new Error("天空资源清单版本无效");async function n(s){const l=t.files[s];if(!l||!/^[a-z][a-z0-9.\-]*$/.test(l.path))throw new Error(`天空资源地址无效 ${s}`);const m=await fetch(new URL(l.path,r),{signal:o});if(!m.ok)throw new Error(`天空资源 ${s} HTTP ${m.status}`);const h=await m.arrayBuffer();if(h.byteLength!==l.bytes)throw new Error(`天空资源 ${s} 长度错误`);const g=await eo(h,l);return o.throwIfAborted(),g}async function u(s){const l=await n(s),m=s==="moon"?"image/jpeg":"image/webp",h=URL.createObjectURL(new Blob([l],{type:m}));try{const g=new Image;g.src=h,await g.decode(),o.throwIfAborted();const v=new Ut(g);return v.name=`Sky ${s}`,v.colorSpace=s==="moon"?Rt:we,v.wrapS=xe,v.minFilter=qt,v.magFilter=X,v.needsUpdate=!0,v}finally{URL.revokeObjectURL(h)}}async function f(){const{area:s}=t.files.terrain;if(!s||s.width!==320||s.height!==320||![s.xMin,s.zMin,s.xSize,s.zSize,s.originLatitude,s.originLongitude].every(Number.isFinite)||s.xSize<=0||s.zSize<=0)throw new Error("云影高程数据范围无效");return{texture:Te(await n("terrain"),s.width,s.height),area:s}}async function c(){const[s,l,m]=await Promise.all([n("transmittance"),n("irradiance"),n("scattering")]),h=Te(s,256,64),g=Te(l,64,16),v=new ut(vt(m,256*128*32*4),256,128,32);return v.type=je,v.format=Ee,v.colorSpace=we,v.minFilter=X,v.magFilter=X,v.needsUpdate=!0,{transmittanceTexture:h,irradianceTexture:g,scatteringTexture:v}}return{image:u,ground:f,tables:c,stars:()=>n("stars")}}function vt(e,o){if(e.byteLength!==o*2)throw new Error("天空半浮点数据长度错误");const r=new Uint16Array(e);if(new Uint8Array(new Uint16Array([1]).buffer)[0]===1)return r;const a=new DataView(e);return Uint16Array.from(r,(t,n)=>a.getUint16(n*2,!0))}function Te(e,o,r){const a=new lt(vt(e,o*r*4),o,r,Ee,je);return a.colorSpace=we,a.minFilter=X,a.magFilter=X,a.needsUpdate=!0,a}function oo(e,o){return[e.xMin+(e.originLongitude-o.longitudeDeg)*97950,e.zMin-(e.originLatitude-o.latitudeDeg)*110840,e.xSize,e.zSize]}function re(e,o,r,a){let t=e^Math.imul(o+17,2246822507)^Math.imul(r+41,3266489909)^Math.imul(a+79,668265261);return t^=t>>>16,t=Math.imul(t,2146121005),t^=t>>>15,t=Math.imul(t,2221713035),((t^t>>>16)>>>0)/4294967295}const pe=e=>e*e*(3-2*e),ee=(e,o,r)=>e+(o-e)*r;function ye(e,o,r,a,t){const n=o*a,u=r*a,f=Math.floor(n),c=Math.floor(u),s=pe(n-f),l=pe(u-c),m=ee(re(e,f,c,t),re(e,(f+1)%a,c,t),s),h=ee(re(e,f,(c+1)%a,t),re(e,(f+1)%a,(c+1)%a,t),s);return ee(m,h,l)}function Qe(e){const r=new Uint8Array(65536);for(let t=0;t<128;t++)for(let n=0;n<128;n++){const u=(t*128+n)*4,f=n/128,c=t/128;r[u]=Math.round(255*(.79*ye(e,f,c,5,0)+.21*ye(e,f,c,9,1))),r[u+1]=Math.round(255*ye(e,f,c,6,2)),r[u+2]=Math.round(255*ye(e,f,c,8,3)),r[u+3]=255}const a=new lt(r,128,128,Ee,ct);return a.colorSpace=we,a.wrapS=xe,a.wrapT=xe,a.minFilter=X,a.magFilter=X,a.needsUpdate=!0,a}function et(e){const a=new Float32Array(512),t=new Float32Array(a.length*3);for(let l=0;l<8;l++)for(let m=0;m<8;m++)for(let h=0;h<8;h++){const g=(l*8+m)*8+h;a[g]=re(e,h,m,l);for(let v=0;v<3;v++)t[g*3+v]=.16+.68*re(e+17+v,h,m,l)}const n=l=>(l+8)%8,u=(l,m,h)=>(n(h)*8+n(m))*8+n(l),f=(l,m,h)=>a[u(l,m,h)],c=new Uint8Array(40**3*2);for(let l=0;l<40;l++){const m=l*8/40,h=Math.floor(m),g=pe(m-h);for(let v=0;v<40;v++){const T=v*8/40,D=Math.floor(T),O=pe(T-D);for(let R=0;R<40;R++){const b=R*8/40,P=Math.floor(b),Z=pe(b-P),G=z=>ee(ee(f(P,D,z),f(P+1,D,z),Z),ee(f(P,D+1,z),f(P+1,D+1,z),Z),O);let U=1;for(let z=h-1;z<=h+1;z++)for(let k=D-1;k<=D+1;k++)for(let w=P-1;w<=P+1;w++){const E=u(w,k,z)*3,_=w+t[E]-b,A=k+t[E+1]-T,V=z+t[E+2]-m;U=Math.min(U,_*_+A*A+V*V)}const L=((l*40+v)*40+R)*2;c[L]=Math.round(ee(G(h),G(h+1),g)*255),c[L+1]=Math.round((1-Math.sqrt(U))*255)}}}const s=new ut(c,40,40,40);return s.format=Tt,s.wrapS=s.wrapT=s.wrapR=xe,s.minFilter=s.magFilter=X,s.needsUpdate=!0,s}const se=Math.PI/180,ao=149597870700,le=(e,o)=>{const r=e*se,a=o*se;return[Math.cos(a)*Math.sin(r),Math.sin(a),-Math.cos(a)*Math.cos(r)]};function qe(e,o,r=new ne,a=0){const t=Nt(new Date(e)),n=Ht(t,o),u=a*se,f=Math.cos(u),c=Math.sin(u),s=Le(n,new Ce(f,c,0,t)),l=Le(n,new Ce(-c,f,0,t)),m=Le(n,new Ce(0,0,1,t));return r.set(-s.y,-l.y,-m.y,s.z,l.z,m.z,-s.x,-l.x,-m.x)}function ro(e){return new Pt(e.latitudeDeg,e.longitudeDeg,e.altitudeM)}function Ue(e,o,r){const a=new Date(o),t=Wt(e,a,r,!0,!0),n=Ye(a,r,t.ra,t.dec),u=Ye(a,r,t.ra,t.dec,"normal");return{azimuth:n.azimuth,altitude:n.altitude,apparentAltitude:u.altitude,distanceM:t.dist*ao}}const Re=e=>{const o=I.clamp(e/255,0,1);return o<.04045?o/12.92:((o+.055)/1.055)**2.4};function tt(e){const o=e/100,r=o<=66?255:329.698727446*(o-60)**-.1332047592,a=o<=66?99.4708025861*Math.log(o)-161.1195681661:288.1221695283*(o-60)**-.0755148492,t=o>=66?255:o<=19?0:138.5177312231*Math.log(o-10)-305.0447927307;return[Re(r),Re(a),Re(t)]}function no(e){const o=Math.max(0,e),r=1/(Math.sin(o*se)+.50572*(o+6.07995)**-1.6364),a=7*(1-Math.exp(-Math.max(0,r-1)/7));return[1,.96*Math.exp(-.151*a),.95*Math.exp(-.454*a)]}function io(e){const o=Math.acos(I.clamp(2*e-1,-1,1));return Math.max(0,(Math.sin(o)+(Math.PI-o)*Math.cos(o))/Math.PI)}function ot(e,o,r,a){const t=o?.azimuthDeg??e.azimuth,n=o?.elevationDeg??e.altitude,u=I.smoothstep(n,-1.4,22),f=o?.colorTemperatureK,c=f!=null?tt(f):r?tt(I.lerp(3600,5500,u)):no(o?.elevationDeg??e.apparentAltitude),l=(r?I.smoothstep(n,-1,2.2):I.smoothstep(n,-1.55,.6))*I.lerp(.36,1,u),m=2.05+1.6*(1-I.smoothstep(n,4,23)),h=r?.024*io(a)*(3844e5/e.distanceM)**2:m,g={direction:le(t,n),colorLinearRgb:c,intensity:l*h*(o?.intensityScale??1)},v=le(t,o?.elevationDeg??e.apparentAltitude);return{altitude:n,azimuth:t,disk:v,light:g}}function so(e,o,r){const a=new Date(e.utcMs),t=Ue(he.Moon,e.utcMs,o),n=Ue(he.Sun,e.sunUtcMs,o),u=e.sunUtcMs===e.utcMs?n:Ue(he.Sun,e.utcMs,o),f=r.mode==="creative",c=Et(he.Moon,a).phase_fraction,s=(f?r.moonIlluminatedFraction:null)??c,l=ot(n,f?r.sun:void 0,!1,1),m=ot(t,f?r.moon:void 0,!0,s),h=jt(he.Moon,a).north,g=It(a),v=I.smoothstep(l.altitude,-10,14),T=I.smoothstep(l.altitude,-17,0),D=1.32*m.light.intensity*(1-v),O=v*(1-I.smoothstep(l.altitude,12,31)),R=I.smoothstep(l.altitude,-4,2)*(1-I.smoothstep(l.altitude,8,28)),b=[.02+.128*v-.022*O+.009*R+.96*D,.032+.172*v-.044*O+.058*R+1.08*D,.046+.218*v-.045*O+.096*R+1.18*D];return{sun:l,moon:m,fraction:s,ambient:b,day:v,nightFactor:1-T,sunRadius:Math.atan(6957e5/n.distanceM),moonRadius:Math.atan(1737400/t.distanceM),moonLitFrom:f?l.light.direction:le(u.azimuth,u.altitude),phaseAngleDeg:Ot(a),lunarNorthEqj:new Q(h.x,h.y,h.z),lunarLatitude:g.elat*se,lunarLongitude:g.elon*se}}const lo=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 1.0, 1.0);
  }
`,Ie=`
  uniform mat4 inverseProjection;
  uniform mat4 cameraToWorld;

  vec3 viewPoint(vec2 uv, float depth) {
    vec4 p = inverseProjection * vec4(uv * 2.0 - 1.0, depth * 2.0 - 1.0, 1.0);
    return p.xyz / p.w;
  }

  vec3 rayDirection(vec2 uv) {
    return normalize(mat3(cameraToWorld) * viewPoint(uv, 0.5));
  }
`,Oe=`
  vec3 mountainAir(vec3 ray, vec3 sun, vec3 moon, float moonLight) {
    float up = max(0.0, ray.y);
    float height = asin(clamp(up, 0.0, 1.0));
    float solarHeight = asin(clamp(sun.y, -1.0, 1.0));
    float sunward = dot(ray, sun);
    float horizon = exp(-height * 7.2);
    float blueHour = smoothstep(-0.31, -0.085, solarHeight) * (1.0 - smoothstep(-0.034, 0.20, solarHeight));
    float day = smoothstep(-0.15, 0.28, solarHeight);
    vec3 night = mix(vec3(0.005, 0.011, 0.021), vec3(0.023, 0.045, 0.074), horizon);
    float moonDiffuse = min(1.0, moonLight * 42.0);
    float lunarAngle = 0.16 + 0.38 * pow(max(0.0, dot(ray, moon)), 2.0) + 0.23 * horizon;
    night += vec3(0.040, 0.088, 0.118) * moonDiffuse * lunarAngle;

    vec3 daylight = mix(vec3(0.022, 0.085, 0.181), vec3(0.070, 0.173, 0.241), pow(horizon, 0.67));
    float lowSun = exp(-abs(solarHeight) * 5.1);
    float forward = pow(max(0.0, sunward), 4.0);
    daylight += forward * horizon * vec3(0.093, 0.071, 0.039);
    vec3 twilight = mix(vec3(0.023, 0.039, 0.080), vec3(0.049, 0.068, 0.112), horizon);
    float earthShadow = exp(-pow((height - 0.013) * 19.0, 2.0));
    float duskBand = exp(-pow((height - 0.087) * 10.5, 2.0));
    float backscatter = 0.44 + 0.56 * max(0.0, -sunward);
    twilight += duskBand * backscatter * vec3(0.043, 0.023, 0.015);
    twilight -= earthShadow * backscatter * vec3(0.013, 0.017, 0.022);
    twilight += forward * horizon * lowSun * vec3(0.29, 0.117, 0.040);
    return mix(mix(night, twilight, blueHour * 0.82), daylight, day);
  }
`,co=`
  varying vec2 vUv;
  ${Ie}
  ${Oe}
  uniform vec3 sunDir, sunDisk, moonDisk, moonLightFrom, moonNorth, sunColor;
  uniform mat3 worldToEqj;
  uniform float moonFraction, moonRadius, sunRadius, moonStrength, sunStrength;
  uniform float galaxyStrength, moonLongitude, haveGalaxy, haveMoon, daylight;
  uniform sampler2D galaxyMap, moonMap;

  const float PI = 3.14159265359;

  void main() {
    vec3 ray = rayDirection(vUv);
    float sunH = asin(clamp(sunDir.y, -1.0, 1.0));
    float dark = 1.0 - smoothstep(-0.30, -0.10, sunH);
    vec3 radiance = mountainAir(ray, sunDir, moonDisk, moonStrength);
    // Low Sun lights the western air column while the valley remains behind its local horizon.
    float daybreak = smoothstep(-0.020, 0.038, sunH) * (1.0 - smoothstep(0.14, 0.32, sunH));
    float antiSolar = 0.39 + 0.61 * max(0.0, -dot(ray, sunDir));
    float lowSky = exp(-max(0.0, ray.y) * 6.0);
    radiance += daybreak * antiSolar * mix(0.68, 1.0, lowSky) * vec3(0.064, 0.110, 0.114);
    float moonCos = dot(ray, moonDisk);
    float moonSky = min(1.0, moonStrength * 42.0) * (0.52 + 0.36 * pow(max(0.0, moonCos), 5.0));

    if (haveGalaxy > 0.5 && galaxyStrength > 0.0 && dark > 0.002 && ray.y > 0.0) {
      vec3 eqj = worldToEqj * ray;
      float ra = atan(eqj.y, eqj.x);
      float dec = asin(clamp(eqj.z, -1.0, 1.0));
      vec3 encoded = texture2D(galaxyMap, vec2(fract(0.5 - ra / (2.0 * PI)), 0.5 + dec / PI)).rgb;
      vec3 field = (exp(encoded * 5.0) - 1.0) / (exp(5.0) - 1.0);
      float signal = dot(field, vec3(0.2126, 0.7152, 0.0722));
      vec3 galacticColor = mix(signal * vec3(0.57, 0.76, 1.03), field * vec3(0.72, 0.92, 1.14), 0.32);
      float visibility = smoothstep(0.013, 0.22, ray.y) * dark * (1.0 - 0.85 * moonSky);
      radiance += galacticColor * visibility * galaxyStrength;
    }
    radiance += (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5) * 0.00028;

    float pixelAngle = max(length(fwidth(ray)) * 0.75, 0.00025);
    float sunSeparation = length(ray - sunDisk);
    float solarMask = 1.0 - smoothstep(sunRadius - pixelAngle, sunRadius + pixelAngle, sunSeparation);
    if (ray.y > -0.025) {
      radiance += sunColor * min(1.0, sunStrength * 4.0) * (solarMask * 9.0 + exp(-sunSeparation * 51.0) * 0.32);
    }

    float moonSeparation = length(ray - moonDisk);
    float lunarMask = 1.0 - smoothstep(moonRadius - pixelAngle, moonRadius + pixelAngle, moonSeparation);
    if (lunarMask > 0.0 && moonFraction > 0.002 && ray.y > -0.018) {
      vec3 radial = (ray - moonDisk * moonCos) / moonRadius;
      float z = sqrt(max(0.0, 1.0 - dot(radial, radial)));
      vec3 surfaceNormal = normalize(radial - moonDisk * z);
      vec3 tangentSun = moonLightFrom - moonDisk * dot(moonDisk, moonLightFrom);
      vec3 sunSide = tangentSun / max(length(tangentSun), 0.00001);
      float cosPhase = 2.0 * moonFraction - 1.0;
      vec3 surfaceLight = sunSide * sqrt(max(0.0, 1.0 - cosPhase * cosPhase)) - moonDisk * cosPhase;
      float daySide = max(0.0, dot(surfaceNormal, surfaceLight));
      float rock = 0.49;
      if (haveMoon > 0.5) {
        vec3 moonFront = normalize(-moonDisk + moonNorth * dot(moonDisk, moonNorth));
        vec3 moonEast = normalize(cross(moonNorth, moonFront));
        float lat = asin(clamp(dot(surfaceNormal, moonNorth), -1.0, 1.0));
        float lon = atan(dot(surfaceNormal, moonEast), dot(surfaceNormal, moonFront)) + moonLongitude;
        rock = 0.17 + 1.5 * texture2D(moonMap, vec2(fract(0.5 + lon / (2.0 * PI)), 0.5 + lat / PI)).r;
      }
      float diskAlbedo = daySide * rock;
      float diskOpacity = lunarMask * mix(1.0, smoothstep(0.005, 0.18, daySide), daylight);
      radiance = mix(radiance, vec3(0.001, 0.0014, 0.0022) + vec3(1.0, 0.93, 0.79) * diskAlbedo * 1.35, diskOpacity);
    }
    if (moonDisk.y > -0.012) {
      radiance += vec3(0.14, 0.23, 0.30) * moonSky * (0.47 + dark * 0.53) * exp(-moonSeparation * 86.0);
    }
    gl_FragColor = vec4(radiance, 1.0);
  }
`,yt=`
  uniform sampler2D weatherNoise, terrainMap;
  uniform highp sampler3D valleyVolume;
  uniform vec4 terrainArea;
  uniform float haveTerrain, originAlt;
  uniform vec4 layers[3];
  uniform vec2 drift[3];
  float layerCeiling(int layer) { return layer == 0 ? 1.22 : 1.0; }

  vec2 terrainUv(vec2 p) { return (p - terrainArea.xy) / terrainArea.zw; }
  bool inTerrain(vec2 uv) { return all(greaterThanEqual(uv, vec2(0.0))) && all(lessThanEqual(uv, vec2(1.0))); }
  vec2 groundData(vec2 uv) {
    vec4 d = texture2D(terrainMap, uv);
    return vec2(d.r * 8400.0 - originAlt, d.g);
  }
  float cloudDensity(vec3 p, int layer, float detail) {
    vec4 properties = layers[layer];
    float depth = (p.y - properties.x) / max(properties.y, 1.0);
    float highest = layerCeiling(layer);
    if (depth <= 0.0 || depth >= highest || properties.z <= 0.0) return 0.0;
    vec2 uv = terrainUv(p.xz);
    float support = 1.0;
    if (haveTerrain > 0.5 && layer == 0 && !inTerrain(uv)) return 0.0;
    if (haveTerrain > 0.5 && inTerrain(uv) && layer < 2) {
      vec2 ground = groundData(uv);
      support *= smoothstep(14.0, layer == 0 ? 132.0 : 125.0, p.y - ground.x);
      if (layer == 0) {
        vec2 border = min(uv, 1.0 - uv);
        float valleyGround = 1.0 - smoothstep(3070.0, 3320.0, ground.x + originAlt);
        // Keep the simulated Lancang valley bank west of the Wunongding foreground slopes.
        float westOfFoothills = smoothstep(3500.0, 6200.0, -p.x);
        support *= smoothstep(0.0, 0.032, min(border.x, border.y)) * smoothstep(0.055, 0.43, ground.y) * valleyGround * westOfFoothills;
      }
    } else if (layer == 0) {
      float center = -11000.0 + 4200.0 * sin(p.z * 0.00013);
      support *= 1.0 - smoothstep(2600.0, 11200.0, abs(p.x - center));
    }
    vec2 q = p.xz - drift[layer];
    if (layer == 0) {
      if (support < 0.002) return 0.0;
      vec2 alongValley = vec2(q.x * 1.07 + q.y * 0.27, q.y * 0.79 - q.x * 0.23);
      float bank = texture2D(weatherNoise, alongValley / 12500.0 + 0.22).r;
      float crown = texture(valleyVolume, vec3(alongValley.x / 8600.0, 0.32, alongValley.y / 10600.0)).r;
      vec3 local = vec3(alongValley.x / 4390.0, p.y / 3170.0, alongValley.y / 5150.0);
      vec2 primary = texture(valleyVolume, local).rg;
      vec2 erosion = detail > 0.5 ? texture(valleyVolume, local * 2.81 + vec3(0.25, 0.59, 0.31)).rg : vec2(0.50, 0.45);
      float billow = primary.g;
      float curl = erosion.g;
      float bankHead = smoothstep(0.32, 0.71, crown * 0.78 + bank * 0.22);
      float crest = min(highest, 0.82 + 0.33 * bankHead + (billow - 0.48) * 0.42 + (curl - 0.45) * 0.20);
      float bottom = smoothstep(0.02, 0.20, depth);
      float coverageCut = mix(0.66, 0.31, properties.z);
      float channels = smoothstep(coverageCut - 0.03, coverageCut + 0.21, bank * 0.47 + crown * 0.53);
      float blanket = bottom * (1.0 - smoothstep(0.34, 0.74, depth)) * channels * (0.14 + 0.18 * billow);
      float cap = smoothstep(0.33, 0.68, depth) * (1.0 - smoothstep(crest - 0.13, crest, depth));
      float knots = smoothstep(coverageCut + 0.065, coverageCut + 0.225,
        billow * 0.57 + primary.r * 0.11 + curl * 0.32);
      return support * properties.w * (0.37 * blanket + cap * knots * (0.18 + 1.44 * channels));
    }
    if (layer == 1) {
      float distanceFade = 1.0 - smoothstep(39000.0, 52000.0, length(p.xz));
      if (distanceFade <= 0.0) return 0.0;
      float wide = texture2D(weatherNoise, q / 17500.0 + vec2(0.41, 0.65)).r;
      vec3 coordinate = vec3(q.x / 5900.0, p.y / 2250.0, q.y / 7300.0);
      float puff = texture(valleyVolume, coordinate + vec3(0.21, 0.51, 0.77)).r;
      float erosion = detail > 0.5 ? texture(valleyVolume, coordinate * 2.12 + vec3(0.23, 0.38, 0.11)).r : 0.5;
      float cutoff = mix(0.78, 0.36, properties.z);
      float bank = smoothstep(cutoff - 0.062, cutoff + 0.10, wide * 0.48 + puff * 0.38 + erosion * 0.14);
      float lower = clamp(0.21 + (0.44 - puff) * 0.61, 0.04, 0.43);
      float upper = clamp(0.86 + (puff - 0.58) * 0.39, 0.63, 1.0);
      float vertical = smoothstep(lower - 0.04, lower + 0.27, depth) * (1.0 - smoothstep(upper - 0.25, upper, depth));
      return support * properties.w * bank * vertical * distanceFade;
    }
    if (layer == 2) q = vec2(q.x * 0.37 + q.y * 0.57, q.y * 2.04 - q.x * 0.68);
    vec2 vertical = vec2(p.y * 0.25, -p.y * 0.17);
    float period = 59000.0;
    vec2 seed = vec2(float(layer) * 0.21, float(layer) * 0.37);
    float broad = texture2D(weatherNoise, (q + vertical) / period + seed).r;
    float small = texture2D(weatherNoise, (q + vertical * 1.7) / period * 4.0 - seed).g;
    float grain = texture2D(weatherNoise, (q - vertical * 2.4) / period * 12.0 + seed).b;
    float form = broad * 0.64 + small * 0.31 + grain * 0.05 * detail;
    float cutoff = mix(0.720, 0.235, properties.z);
    float shape = smoothstep(cutoff, cutoff + 0.20, form);
    float fibres = smoothstep(0.43, 0.80, 0.40 * broad + 0.43 * small + 0.17 * grain);
    shape = max(shape, fibres * sqrt(properties.z) * 0.31);
    float crest = mix(0.65, 1.0, small);
    float upper = crest - 0.29;
    float verticalShape = smoothstep(0.01, 0.34, depth) * (1.0 - smoothstep(upper, crest, depth));
    return support * shape * verticalShape * properties.w;
  }
`,uo=`
  varying vec2 vUv;
  ${Ie}
  ${Oe}
  ${yt}
  uniform sampler2D opaqueDepth;
  uniform vec3 sunDir, moonDir, sunColor, moonColor;
  uniform float daylight, sunStrength, moonStrength;
  uniform int samples;

  void main() {
    float depth = texture2D(opaqueDepth, vUv).r;
    vec3 origin = cameraToWorld[3].xyz;
    vec3 ray = rayDirection(vUv);
    float stopAt = depth >= 1.0 ? 105000.0 : min(length(viewPoint(vUv, depth)), 105000.0);
    float rayY = abs(ray.y) > 0.0001 ? ray.y : (ray.y < 0.0 ? -0.0001 : 0.0001);
    vec3 enterLayer = vec3(106000.0);
    vec3 exitLayer = vec3(0.0);
    float activeLength = 0.0;
    float nearest = stopAt;
    for (int i = 0; i < 3; i++) {
      if (layers[i].z <= 0.0) continue;
      float a = (layers[i].x - origin.y) / rayY;
      float b = (layers[i].x + layers[i].y * layerCeiling(i) - origin.y) / rayY;
      float first = max(5.0, min(a, b));
      float last = min(stopAt, max(a, b));
      if (i == 0 && haveTerrain > 0.5) {
        // Intersect with the fixed valley support before distributing the sample budget.
        float rayX = abs(ray.x) > 0.0001 ? ray.x : (ray.x < 0.0 ? -0.0001 : 0.0001);
        float nearBank = (-3500.0 - origin.x) / rayX;
        float farBank = (terrainArea.x - origin.x) / rayX;
        first = max(first, min(nearBank, farBank));
        last = min(last, max(nearBank, farBank));
      }
      if (i == 1) last = min(last, 53000.0);
      if (first < last) {
        enterLayer[i] = first;
        exitLayer[i] = last;
        nearest = min(nearest, first);
        activeLength += last - first;
      }
    }

    float trans = 1.0;
    vec3 scattered = vec3(0.0);
    float march = nearest;
    float baseStep = max(58.0, activeLength / float(samples));
    float sunForward = pow(max(0.0, dot(ray, sunDir)), 5.0);
    float moonForward = pow(max(0.0, dot(ray, moonDir)), 4.0);
    vec3 skyAtRay = mountainAir(ray, sunDir, moonDir, moonStrength);
    vec3 skyAbove = mountainAir(normalize(vec3(ray.x, 0.26, ray.z)), sunDir, moonDir, moonStrength);
    vec3 skyOnHorizon = mountainAir(normalize(vec3(ray.x, 0.10, ray.z)), sunDir, moonDir, moonStrength);
    vec3 sunIncoming = mix(sunColor, vec3(0.88, 0.91, 1.0), 0.36) * sunStrength * (0.20 + sunForward * 0.16);
    vec3 moonIncoming = mix(moonColor, vec3(0.72, 0.86, 1.0), 0.67) * moonStrength * (0.75 + moonForward * 0.70);
    vec3 cloudAmbient = skyAbove * vec3(0.97, 1.14, 1.16) + skyOnHorizon * 0.19 + vec3(0.008, 0.016, 0.030);
    vec3 overhead = normalize(vec3(sunDir.x * 0.47, max(0.44, sunDir.y), sunDir.z * 0.47));
    vec3 keyDirection = daylight > 0.12 ? sunDir : moonDir;
    vec3 bankLightRay = normalize(vec3(keyDirection.x, max(0.12, keyDirection.y), keyDirection.z));
    // Cirrus still sees low-angle sunlight after an inversion and the terrain fall into shadow.
    float grazingSun = smoothstep(-0.055, -0.012, sunDir.y) * (1.0 - smoothstep(0.057, 0.22, sunDir.y));
    float solarCirrus = smoothstep(-0.045, 0.108, sunDir.y);
    vec3 cirrusWarmth = vec3(0.128, 0.052, 0.032) * grazingSun * (0.73 + 0.27 * sunForward);
    vec3 cirrusMoon = vec3(0.64, 0.83, 1.0) * moonStrength * (0.46 + 1.95 * moonForward);

    for (int step = 0; step < 92; step++) {
      if (step >= samples * 2 + 12 || march >= stopAt || trans < 0.012) break;
      float next = stopAt;
      bool insideLayer = false;
      float stepLength = baseStep;
      for (int layer = 0; layer < 3; layer++) {
        if (march < enterLayer[layer]) next = min(next, enterLayer[layer]);
        if (march >= enterLayer[layer] && march < exitLayer[layer]) {
          insideLayer = true;
          next = min(next, exitLayer[layer]);
          if (layer < 2) {
            // A long, near-horizontal upper ray cannot consume the budget of a lower cloud bank.
            float span = exitLayer[layer] - enterLayer[layer];
            float localStep = max(48.0, span / (float(samples) * (layer == 0 ? 0.72 : 0.64)));
            float progress = (march - enterLayer[layer]) / max(1.0, span);
            stepLength = min(stepLength, localStep * mix(0.70, 1.32, progress));
          }
        }
      }
      if (!insideLayer) {
        march = next;
        continue;
      }
      float advance = min(stepLength, next - march);
      vec3 p = origin + ray * (march + advance * 0.5);
      float sigma = 0.0;
      float shade = 0.0;
      float highMass = 0.0;
      float bankMass = 0.0;
      float bankKeyMass = 0.0;
      float bankFillMass = 0.0;
      for (int layer = 0; layer < 3; layer++) {
        if (march < enterLayer[layer] || march >= exitLayer[layer]) continue;
        float density = cloudDensity(p, layer, samples > 9 ? 1.0 : 0.0);
        float extinction = layer == 2 ? 0.0028 : layer == 0 ? 0.0092 : 0.0085;
        float thisSigma = density * extinction;
        sigma += thisSigma;
        if (layer == 2) highMass += thisSigma;
        if (layer < 2 && density > 0.004) {
          float nearDensity = cloudDensity(p + bankLightRay * 125.0, layer, 0.0);
          float middleDensity = cloudDensity(p + bankLightRay * 350.0, layer, 0.0);
          float farDensity = samples > 22 ? cloudDensity(p + bankLightRay * 710.0, layer, 0.0) : middleDensity;
          float upDensity = cloudDensity(p + vec3(0.0, 120.0, 0.0), layer, 0.0);
          bankMass += thisSigma;
          bankKeyMass += thisSigma * exp(-extinction * (130.0 * nearDensity + 230.0 * middleDensity + 310.0 * farDensity));
          bankFillMass += thisSigma * exp(-extinction * 410.0 * upDensity);
        } else if (layer == 2 && density > 0.008) {
          shade += cloudDensity(p + overhead * (180.0 + layers[layer].y * 0.27), layer, 0.0);
        }
      }
      if (sigma > 0.000001) {
        float opacity = 1.0 - exp(-sigma * advance);
        float topLight = exp(-shade * 2.8);
        float thin = highMass / sigma;
        vec3 lightFromSky = cloudAmbient * (0.64 + topLight * 0.93);
        vec3 thinScattering = skyAtRay * (0.95 + 0.34 * topLight) * (1.0 - 0.20 * solarCirrus)
          + sunIncoming * (0.25 + 0.24 * topLight) * (1.0 - 0.36 * solarCirrus)
          + (cirrusWarmth + cirrusMoon) * (0.49 + 0.51 * topLight);
        float remaining = max(0.0, 1.0 - thin - bankMass / sigma);
        vec3 cloudLight = lightFromSky * remaining + thinScattering * thin
          + cloudAmbient * (bankMass * 0.26 + bankFillMass * 0.52) / sigma
          + (moonIncoming * 1.96 + sunIncoming * 1.52) * (bankKeyMass / sigma);
        scattered += cloudLight * trans * opacity;
        trans *= 1.0 - opacity;
      }
      march += advance;
    }

    gl_FragColor = vec4(scattered, 1.0 - trans);
  }
`,mo=`
  varying vec2 vUv;
  ${yt}
  uniform vec3 lightDir;
  uniform vec3 shadowEnabled;

  void main() {
    float edge = min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y));
    vec2 worldXZ = terrainArea.xy + vUv * terrainArea.zw;
    vec3 ground = vec3(worldXZ.x, groundData(vUv).x + 9.0, worldXZ.y);
    float dy = max(lightDir.y, 0.04);
    float opticalDepth = 0.0;
    for (int i = 0; i < 3; i++) {
      if (shadowEnabled[i] < 0.5 || layers[i].z <= 0.0) continue;
      float sampleStart = max(0.0, (layers[i].x - ground.y) / dy);
      float sampleEnd = min(52000.0, (layers[i].x + layers[i].y * layerCeiling(i) - ground.y) / dy);
      float range = sampleEnd - sampleStart;
      if (range <= 0.0) continue;
      float density = 0.0;
      for (int j = 0; j < 5; j++) {
        density += cloudDensity(ground + lightDir * (sampleStart + (float(j) + 0.5) * 0.2 * range), i, 1.0);
      }
      opticalDepth += density / 5.0 * min(range, 3600.0) * (i == 2 ? 0.0019 : 0.0035);
    }
    float trans = mix(1.0, exp(-opticalDepth), smoothstep(0.0, 0.065, edge) * smoothstep(0.0, 0.12, lightDir.y));
    gl_FragColor = vec4(vec3(trans), 1.0);
  }
`,ho=`
  varying vec2 vUv;
  ${Ie}
  ${Oe}
  uniform sampler2D opaqueColor, opaqueDepth, cloudOverlay, highOverlay, aerialOverlay;
  uniform vec2 cloudSize, highSize, aerialSize, precipitationWind;
  uniform float haveCloud, haveHigh, haveAerial, weatherSeed, rain, snow, motionTime, daylight;
  uniform vec3 sunDir, moonDir, sunColor;
  uniform float sunStrength, moonStrength, visibility, weatherHaze;

  float hash(vec3 p) {
    p = fract(p * vec3(0.1031, 0.11369, 0.13787));
    p += dot(p, p.yxz + 19.19);
    return fract((p.x + p.y) * p.z);
  }

  float droplets(vec3 p, float snowMode) {
    p.xz -= precipitationWind;
    p.y += motionTime * mix(8.6, 1.15, snowMode);
    p.x += snowMode * sin(motionTime * 2.0 + p.y * 0.5) * 0.23;
    vec3 cell = p / vec3(0.46, mix(0.89, 0.60, snowMode), 0.46);
    vec3 key = floor(cell) + weatherSeed;
    vec3 sub = fract(cell) - vec3(hash(key + 0.12), hash(key + 0.63), hash(key + 0.92));
    float distance = length(sub.xy * vec2(1.0, mix(0.082, 1.0, snowMode)));
    float width = mix(0.031, 0.061, snowMode);
    float density = mix(rain, snow, snowMode);
    return (1.0 - smoothstep(width * 0.4, width, distance)) * step(1.0 - density * 0.66, hash(key));
  }

  float depthAt(vec2 uv) { return texture2D(opaqueDepth, uv).r; }
  float distanceAt(vec2 uv, float z) {
    return z >= 1.0 ? 105000.0 : length(viewPoint(uv, z));
  }

  float auxiliaryEdgeWeight(vec2 size, float pixelDepth, float distance) {
    vec2 center = (floor(vUv * size) + 0.5) / size;
    float sampleDepth = depthAt(center);
    if ((sampleDepth >= 1.0) != (pixelDepth >= 1.0)) return 0.0;
    if (pixelDepth >= 1.0) return 1.0;
    float gap = abs(distanceAt(center, sampleDepth) - distance);
    return 1.0 - smoothstep(40.0, max(120.0, 0.045 * distance), gap);
  }

  vec4 resolveCloud(float pixelDepth, float geometryDistance) {
    vec2 q = vUv * cloudSize - 0.5;
    vec2 base = floor(q);
    vec2 f = fract(q);
    vec4 taps[4];
    for (int y = 0; y < 2; y++) {
      for (int x = 0; x < 2; x++) {
        vec2 sampleUv = (base + vec2(float(x), float(y)) + 0.5) / cloudSize;
        taps[y * 2 + x] = texture2D(cloudOverlay, sampleUv);
      }
    }
    // Empty sky and foreground bypass every depth tap; alpha comes from the actual cloud march.
    if (taps[0].a + taps[1].a + taps[2].a + taps[3].a < 0.00004) return vec4(0.0);
    vec4 color = vec4(0.0);
    float sum = 0.0;
    float tolerance = max(48.0, geometryDistance * 0.019);
    for (int y = 0; y < 2; y++) {
      for (int x = 0; x < 2; x++) {
        vec2 sampleUv = (base + vec2(float(x), float(y)) + 0.5) / cloudSize;
        float tapDepth = depthAt(sampleUv);
        if ((tapDepth >= 1.0) != (pixelDepth >= 1.0)) continue;
        float delta = distanceAt(sampleUv, tapDepth) - geometryDistance;
        if (delta > tolerance) continue;
        float matchDepth = abs(delta) / tolerance;
        float w = (x == 0 ? 1.0 - f.x : f.x) * (y == 0 ? 1.0 - f.y : f.y) * exp(-matchDepth * 1.8);
        color += taps[y * 2 + x] * w;
        sum += w;
      }
    }
    if (sum > 0.025) return color / sum;
    // At a silhouette, a nearby shallower tap may underestimate cloud, but cannot leak it over the ridge.
    float bestDistance = 7.0;
    vec2 bestUv = vec2(0.0);
    vec2 center = floor(q + 0.5);
    for (int y = -1; y <= 1; y++) {
      for (int x = -1; x <= 1; x++) {
        vec2 offset = vec2(float(x), float(y));
        vec2 sampleUv = (clamp(center + offset, vec2(0.0), cloudSize - 1.0) + 0.5) / cloudSize;
        float tapDepth = depthAt(sampleUv);
        if ((tapDepth >= 1.0) != (pixelDepth >= 1.0)) continue;
        float delta = distanceAt(sampleUv, tapDepth) - geometryDistance;
        if (delta > tolerance * 0.5) continue;
        float cost = dot(offset, offset) + abs(delta) / max(1.0, tolerance * 2.0);
        if (cost < bestDistance) {
          bestDistance = cost;
          bestUv = sampleUv;
        }
      }
    }
    return bestDistance < 7.0 ? texture2D(cloudOverlay, bestUv) : vec4(0.0);
  }

  void main() {
    float depth = depthAt(vUv);
    float d = distanceAt(vUv, depth);
    vec3 ray = rayDirection(vUv);
    vec3 color = texture2D(opaqueColor, vUv).rgb;
    float aerialWeight = haveAerial > 0.5 && depth < 1.0 ? auxiliaryEdgeWeight(aerialSize, depth, d) : 0.0;
    if (haveHigh > 0.5) {
      vec4 cirrus = texture2D(highOverlay, vUv);
      vec3 reflected = max(min(cirrus.rgb * 0.003, vec3(0.22)), color * cirrus.a * 0.94);
      color += (reflected - color * cirrus.a) * (0.20 * auxiliaryEdgeWeight(highSize, depth, d));
    }
    if (depth < 1.0 || ray.y < 0.23) {
      float morningAir = smoothstep(-0.115, 0.025, sunDir.y) * (1.0 - smoothstep(0.28, 0.52, sunDir.y));
      float dry = mix(mix(0.000011, 0.0000066, morningAir), 0.0000055, aerialWeight);
      float wet = weatherHaze * 0.26 / max(visibility, 500.0);
      float haze = 1.0 - exp(-min(d, 65000.0) * (dry + wet) * (0.19 + 0.81 * exp(-abs(ray.y) * 8.0)));
      if (depth >= 1.0) haze *= (1.0 - smoothstep(0.01, 0.23, max(0.0, ray.y))) * 0.19;
      vec3 skyAtRay = mountainAir(ray, sunDir, moonDir, moonStrength);
      vec3 skyOnHorizon = mountainAir(normalize(vec3(ray.x, 0.10, ray.z)), sunDir, moonDir, moonStrength);
      float sunForward = pow(max(0.0, dot(ray, sunDir)), 5.0);
      vec3 sunIncoming = mix(sunColor, vec3(0.88, 0.91, 1.0), 0.36) * sunStrength * (0.20 + sunForward * 0.16);
      vec3 fogColor = mix(skyAtRay, skyOnHorizon, 0.64)
        * mix(vec3(0.79, 0.95, 1.04), vec3(0.71, 0.76, 0.86), morningAir) + sunIncoming * sunForward * 0.08;
      color = mix(color, fogColor, haze);
    }
    if (aerialWeight > 0.0) {
      vec3 radiance = texture2D(aerialOverlay, vUv).rgb;
      color += aerialWeight * min(radiance * 0.035, vec3(0.16, 0.20, 0.25));
    }
    if (haveCloud > 0.5) {
      vec4 cloud = resolveCloud(depth, d);
      color = color * (1.0 - cloud.a) + cloud.rgb;
    }
    if (rain + snow > 0.0) {
      float kind = step(rain, snow);
      float drops = 0.0;
      for (int i = 0; i < 3; i++) {
        float t = 8.0 + float(i * i + i) * 4.0;
        if (t > d) break;
        drops += droplets(cameraToWorld[3].xyz + ray * t, kind) * (1.0 - float(i) * 0.19);
      }
      color += drops * mix(0.12, 1.0, daylight) * mix(vec3(0.16, 0.24, 0.35), vec3(0.59, 0.65, 0.80), kind);
    }
    gl_FragColor = vec4(color, 1.0);
  }
`,po=29,Y=6,gt={high:[9e3,6900,28],balanced:[8100,5500,20],eco:[6500,3700,12]},wt=`
  uniform vec3 moonDirection;
  uniform float moonGlare, darkness, brightness, dpr;
  float starVisibility(vec3 direction) {
    float airMass = smoothstep(0.005, 0.21, direction.y);
    float towardMoon = max(0.0, dot(direction, moonDirection));
    return darkness * mix(0.0, 1.0, airMass) * (1.0 - moonGlare * (0.34 + 0.58 * pow(towardMoon, 5.0)));
  }
  vec3 stellarColor(vec3 color, float height) {
    vec3 spectral = pow(max(color, vec3(0.045)), vec3(1.21));
    return mix(spectral, spectral * vec3(1.0, 0.88, 0.73), 0.31 * (1.0 - smoothstep(0.02, 0.23, height)));
  }
`,fo=`
  uniform mat3 starRotation;
  ${wt}
  attribute vec4 starColorMag;
  varying vec3 glow;
  varying float alpha;
  void main() {
    vec3 dir = starRotation * position;
    vec3 viewDirection = mat3(viewMatrix) * dir;
    float magnitude = starColorMag.w;
    float luminosity = min(0.36, 0.064 * pow(10.0, -0.255 * (magnitude - 2.4)));
    alpha = luminosity * starVisibility(dir) * brightness;
    glow = stellarColor(starColorMag.rgb, dir.y);
    #ifndef LINE
      gl_PointSize = max(1.0, (0.75 + 1.7 * pow(luminosity, 0.6)) * dpr);
    #endif
    if (viewDirection.z >= -0.002) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    } else {
      vec4 clip = projectionMatrix * vec4(viewDirection, 1.0);
      gl_Position = vec4(clip.xy, clip.w * 0.9999999, clip.w);
    }
  }
`,vo=`
  ${wt}
  uniform mat3 trailRotation[29];
  uniform vec2 drawSize;
  uniform float segments, exposure;
  attribute vec3 starDirection;
  attribute vec4 starColorMag;
  varying vec3 glow;
  varying float intensity, crossTrack, age;

  vec4 projectSample(int index) {
    vec3 direction = mat3(viewMatrix) * (trailRotation[index] * starDirection);
    return projectionMatrix * vec4(direction.xy, min(-0.04, direction.z), 1.0);
  }

  void main() {
    int sampleIndex = int(position.x);
    vec3 dir = trailRotation[sampleIndex] * starDirection;
    vec3 view = mat3(viewMatrix) * dir;
    vec4 clip = projectSample(sampleIndex);
    vec4 left = projectSample(max(0, sampleIndex - 1));
    vec4 right = projectSample(min(int(segments), sampleIndex + 1));
    vec2 tangent = (right.xy / right.w - left.xy / left.w) * drawSize;
    vec2 normal = vec2(-tangent.y, tangent.x) / max(0.01, length(tangent));
    float flux = min(0.34, 0.128 * pow(10.0, -0.238 * (starColorMag.w - 2.6)));
    crossTrack = position.y;
    age = float(sampleIndex) / segments;
    float width = (0.62 + pow(flux, 0.56) * 1.30) * dpr;
    clip.xy += normal * (2.0 * crossTrack * width) * clip.w / drawSize;
    gl_Position = view.z < -0.035 ? vec4(clip.xy, clip.w * 0.9999999, clip.w) : vec4(9.0, 9.0, 2.0, 1.0);
    glow = stellarColor(starColorMag.rgb, dir.y);
    intensity = flux * starVisibility(dir) * brightness * mix(0.76, 1.0, smoothstep(5.0, 40.0, exposure));
  }
`,yo=`
  varying vec3 glow;
  varying float intensity, crossTrack, age;
  void main() {
    float body = exp(-3.9 * crossTrack * crossTrack) * (1.0 - smoothstep(0.63, 1.0, abs(crossTrack)));
    float ends = smoothstep(0.0, 0.14, age) * (1.0 - smoothstep(0.88, 1.0, age));
    float alpha = body * ends * mix(0.60, 1.0, age) * intensity;
    if (alpha < 0.00045) discard;
    gl_FragColor = vec4(glow, alpha);
  }
`,go=`
  varying vec3 glow;
  varying float alpha;
  void main() {
    if (alpha < 0.001) discard;
    float coverage = 1.0;
    #ifndef LINE
      vec2 p = 2.0 * gl_PointCoord - 1.0;
      coverage = exp(-dot(p, p) * 3.0) * (1.0 - smoothstep(0.82, 1.02, length(p)));
    #endif
    gl_FragColor = vec4(glow, alpha * coverage);
  }
`;function Ne(e){return new pt({name:`Sky ${e}`,defines:e==="meteor"?{LINE:1}:{},uniforms:{starRotation:{value:new ne},trailRotation:{value:Array.from({length:po},()=>new ne)},moonDirection:{value:new Q},moonGlare:{value:0},darkness:{value:0},brightness:{value:1},dpr:{value:1},drawSize:{value:new $(1,1)},segments:{value:1},exposure:{value:30}},vertexShader:e==="trail"?vo:fo,fragmentShader:e==="trail"?yo:go,side:e==="trail"?$t:void 0,forceSinglePass:!0,transparent:!0,blending:Bt,depthWrite:!1,toneMapped:!1})}function wo(e){if(e.byteLength<12||(e.byteLength-12)%(Y*4)!==0)throw new Error("无效星表长度");const o=new DataView(e,0,12);if(o.getUint32(0,!1)!==1297306692||o.getUint32(4,!0)!==1)throw new Error("无法读取星表版本");const r=o.getUint32(8,!0);if(r*Y*4!==e.byteLength-12)throw new Error("星表数量与文件不符");const a=new Float32Array(r*Y),t=new DataView(e,12);for(let n=0;n<a.length;n++)a[n]=t.getFloat32(n*4,!0);if(!a.every(Number.isFinite))throw new Error("星表存在无效坐标或颜色");return a}function xt(e,o,r,a,t){const n=o*Y,u=e[n],f=e[n+1],c=Math.cos(f);r.set([c*Math.cos(u),c*Math.sin(u),Math.sin(f)],t*3),a.set([e[n+3],e[n+4],e[n+5],e[n+2]],t*4)}function xo(e){const o=e.length/Y,r=new Float32Array(o*3),a=new Float32Array(o*4);for(let u=0;u<o;u++)xt(e,u,r,a,u);const t=new ht;t.setAttribute("position",new ie(r,3)),t.setAttribute("starColorMag",new ie(a,4));const n=new _t(t,Ne("point"));return n.renderOrder=-950,n.frustumCulled=!1,n}function bo(e,o){const r=Math.min(e.length/Y,gt.high[1]),a=new Float32Array(r*3),t=new Float32Array(r*4),n=new Float32Array((o+1)*6),u=new Uint16Array(o*6);for(let c=0;c<=o;c++){n.set([c,-1,0,c,1,0],c*6);const s=c*2;c<o&&u.set([s,s+1,s+2,s+1,s+3,s+2],c*6)}for(let c=0;c<r;c++)xt(e,c,a,t,c);const f=new dt;return f.setIndex(new ie(u,1)),f.setAttribute("position",new ie(n,3)),f.setAttribute("starDirection",new Ze(a,3)),f.setAttribute("starColorMag",new Ze(t,4)),f}function Do(e,o,r){const a=o*6e4;return Array.from({length:r+1},(t,n)=>e-a*(1-n/r))}function Mo(){const e=new ht;e.setAttribute("position",new ie(new Float32Array(6),3)),e.setAttribute("starColorMag",new ie(new Float32Array([.7,.81,1,0,.85,.89,1,1.8]),4));const o=new Vt(e,Ne("meteor"));return o.frustumCulled=!1,o.renderOrder=-945,o}function So(e,o){const r=xo(e),a=Mo(),t=new mt(new dt,Ne("trail"));t.frustumCulled=!1,t.renderOrder=-946;let n=0,u=-1,f=0,c=0;function s(m,h,g,v,T){const D=1-at(-17,-7,g.sun.altitude),[O,R,b]=gt[h.quality],P=m.look.mode==="creative"?m.stars.galaxyRotationDeg:0,Z=Math.min(.9,g.moon.light.intensity*35);for(const w of[r.material,t.material,a.material])w.uniforms.starRotation.value.copy(v),w.uniforms.moonDirection.value.fromArray(g.moon.light.direction),w.uniforms.moonGlare.value=Z,w.uniforms.darkness.value=D,w.uniforms.dpr.value=h.viewport.devicePixelRatio;if(r.visible=m.stars.enabled&&m.stars.brightness>0&&D>.002,r.material.uniforms.brightness.value=m.stars.brightness*(m.stars.trailsEnabled?.73:1.1),r.geometry.setDrawRange(0,Math.min(e.length/Y,O)),t.visible=m.stars.trailsEnabled&&m.stars.trailBrightness>0&&D>.002,t.visible){n!==b&&(t.geometry.dispose(),t.geometry=bo(e,b),n=b,u=-1),t.material.uniforms.brightness.value=m.stars.trailBrightness,t.geometry.instanceCount=Math.min(e.length/Y,R);const w=m.stars.trailExposureMinutes;if(t.material.uniforms.exposure.value=w,t.material.uniforms.segments.value=b,t.material.uniforms.drawSize.value.copy(T),u!==h.utcMs||f!==w||c!==P){const E=t.material.uniforms.trailRotation.value;Do(h.utcMs,w,b).forEach((_,A)=>qe(_,o,E[A],P)),u=h.utcMs,f=w,c=P}}const G=m.stars.meteorsPerMinute,U=h.utcMs/1e3*G/60,L=Math.floor(U),z=w=>{const E=Math.sin(L*127.1+w*311.7+m.weather.seed)*43758.5453;return E-Math.floor(E)},k=G>0?(U-L-z(1)*.82)*60/G:-1;if(a.visible=D>.05&&k>0&&k<1.15,a.visible){const w=z(2)*Math.PI*2,E=(z(3)-.5)*2.6,_=a.geometry.getAttribute("position");for(let A=0;A<2;A++){const V=w+Math.max(0,k-A*.22)*.13,te=E-Math.max(0,k-A*.22)*.085;_.setXYZ(A,Math.cos(te)*Math.cos(V),Math.cos(te)*Math.sin(V),Math.sin(te))}_.needsUpdate=!0,a.material.uniforms.brightness.value=1.35*(1-at(.66,1.15,k))}}function l(){for(const m of[r,t,a])m.removeFromParent(),m.geometry.dispose(),m.material.dispose()}return{points:r,lines:t,meteor:a,update:s,dispose:l}}function at(e,o,r){const a=Math.max(0,Math.min(1,(r-e)/(o-e)));return a*a*(3-2*a)}const zo=[6,11,23],[rt,,nt]=le(340,0),it={high:{samples:40,scale:.58,maxWidth:1280,maxHeight:900,shadows:192,interval:.1},balanced:{samples:26,scale:.5,maxWidth:960,maxHeight:720,shadows:112,interval:.19},eco:{samples:14,scale:.36,maxWidth:680,maxHeight:540,shadows:0,interval:0}},W=()=>new Q,bt={depthBuffer:!1,stencilBuffer:!1,minFilter:Je,magFilter:Je};function d(e){return{value:e}}function ge(e,o,r,a){const t=new pt({name:o,uniforms:a,vertexShader:lo,fragmentShader:r,depthTest:!1,depthWrite:!1,blending:Yt,toneMapped:!1}),n=new mt(e,t);return n.frustumCulled=!1,n}function st(){const e=new ft(1,1,bt);return e.texture.name="Sky cloud shadow transmission",{target:e,map:{transmittance:e.texture,worldToUv:new Xt},lastDirection:W(),valid:!1}}function Pe(e,o,r,a){const[t,,n]=le(o,0);e.x+=t*r*a,e.y+=n*r*a}function ko(e,o,r,a){const[t,,n]=le(o,0),u=t*rt+n*nt;e.x+=(.32*t+.68*u*rt)*r*a,e.y+=(.32*n+.68*u*nt)*r*a}async function Ao(e,o,r){e.signal.throwIfAborted();const{camera:a,renderer:t,scene:n}=e,u=new AbortController,f=()=>u.abort(e.signal.reason);e.signal.addEventListener("abort",f,{once:!0});const c=ro(o),s=new ne,l=new Gt(2,2),m=new Kt,h=t.extensions.has("EXT_color_buffer_float"),g=new ft(1,1,{...bt,type:h?je:ct});g.texture.name="Sky premultiplied cloud";const v=st(),T=st(),D=[new $,new $,new $],O=[new ae,new ae,new ae],R=W(),b=new ae(-36500,-22e3,43500,45500),P=W(),Z=new $,G=new $;let U=r.weather.seed,L=Qe(U),z=et(U),k,w,E,_,A,V,te=!1,ce=!1,He=r,H,be=1/0,De="",oe={wetness:r.weather.precipitationKind==="rain"?r.weather.precipitation:0,snowCover:r.weather.precipitationKind==="snow"?r.weather.precipitation:0};const Me={inverseProjection:d(a.projectionMatrixInverse),cameraToWorld:d(a.matrixWorld)},B={sunDir:d(W()),moonDir:d(W()),sunColor:d(W()),moonColor:d(W()),sunStrength:d(0),moonStrength:d(0),daylight:d(0)},j={...Me,...B,sunDisk:d(W()),moonDisk:d(W()),moonLightFrom:d(W()),moonNorth:d(W()),worldToEqj:d(new ne),moonFraction:d(0),moonRadius:d(.0045),sunRadius:d(.0046),galaxyStrength:d(0),moonLongitude:d(0),haveGalaxy:d(0),haveMoon:d(0),galaxyMap:d(null),moonMap:d(null)},J={weatherNoise:d(L),valleyVolume:d(z),terrainMap:d(L),terrainArea:d(b),haveTerrain:d(0),originAlt:d(o.originAltitudeM),layers:d(O),drift:d(D)},Se={...Me,...J,...B,opaqueDepth:d(null),samples:d(18)},F={...Me,...B,opaqueColor:d(null),opaqueDepth:Se.opaqueDepth,visibility:d(6e4),weatherHaze:d(0),cloudOverlay:d(g.texture),haveCloud:d(0),highOverlay:d(L),highSize:d(new $(1,1)),haveHigh:d(0),aerialOverlay:d(L),aerialSize:d(new $(1,1)),haveAerial:d(0),cloudSize:d(new $),precipitationWind:d(Z),weatherSeed:d(U%60013),rain:d(0),snow:d(0),motionTime:d(0)},ue=ge(l,"Sky celestial background",co,j);ue.material.depthTest=!0,ue.renderOrder=1e3;const We=ge(l,"Sky depth-limited volume",uo,Se),_e=ge(l,"Sky ground cloud shadow",mo,{...J,shadowEnabled:d(R),lightDir:d(P)}),Ve=ge(l,"Sky volume and precipitation composite",ho,F),Be=new ae,$e=new ae;function Ge(i){const p=t.getRenderTarget(),y=t.getActiveCubeFace(),S=t.getActiveMipmapLevel(),M=t.autoClear,C=t.getScissorTest();t.getViewport(Be),t.getScissor($e);try{return t.autoClear=!1,i()}finally{t.setRenderTarget(p,y,S),p||(t.setViewport(Be),t.setScissor($e),t.setScissorTest(C)),t.autoClear=M}}function ze(i,p){t.setRenderTarget(p),t.render(i,m)}function Dt(i){k=i,J.terrainMap.value=i.texture,J.haveTerrain.value=1,b.fromArray(oo(i.area,o));for(const p of[v,T])p.map.worldToUv.set(1/b.z,0,0,-b.x/b.z,0,0,1/b.w,-b.y/b.w,0,0,0,0,0,0,0,1)}function fe(i,p){if(u.signal.aborted||ce)return;const y=i instanceof Error?i.message:String(i);e.report({source:"sky",code:"ASSET_OPTIONAL",recoverable:!0,message:`${p}载入失败，已使用简化天空或关闭对应效果（${y}）。`})}function Ke(){if(!h||!w||te)return;te=!0;const i=w;Promise.all([i.tables(),Zt(()=>import("./takram-5PwWxINW.js"),__vite__mapDeps([0,1,2]),import.meta.url)]).then(([p,y])=>{if(u.signal.aborted||ce){Object.values(p).forEach(S=>S.dispose());return}try{V=y.createTakram(e,o,p)}catch(S){Object.values(p).forEach(M=>M.dispose()),fe(S,"高清大气")}}).catch(p=>fe(p,"高清大气"))}function Mt(i){const p=it[i.quality],y=R.lengthSq()>0;if(!(k&&y&&p.shadows>0))return v.valid=T.valid=!1,{sun:null,moon:null};be+=i.motionDeltaS;const M=`${U}|${i.quality}|${O.map(de=>de.toArray().join(",")).join(":")}|${R.toArray().join(",")}`,C=i.resetTemporal||M!==De;De=M;const x=C||be>=p.interval;x&&(be=0);let q=null,N=null;return Ge(()=>{const de=(K,ve,Ct)=>ve.y<.017||Ct<3e-4?(K.valid=!1,null):((!K.valid||x||K.lastDirection.dot(ve)<.999995)&&(K.target.setSize(p.shadows,p.shadows),P.copy(ve),ze(_e,K.target),K.lastDirection.copy(ve),K.valid=!0),K.map);N=de(v,B.sunDir.value,H.sun.light.intensity),q=de(T,B.moonDir.value,H.moon.light.intensity)}),{sun:N,moon:q}}function St(i,p){He=i,H=so(p,c,i.look);const y=H,S=i.look.mode==="creative";qe(p.utcMs,c,s,S?i.stars.galaxyRotationDeg:0),j.worldToEqj.value.copy(s).transpose(),S&&i.stars.galaxyRotationDeg!==0?qe(p.utcMs,c,ke):ke.copy(s),j.moonNorth.value.copy(y.lunarNorthEqj).applyMatrix3(ke);for(const x of["sun","moon"]){const q=y[x];B[`${x}Dir`].value.fromArray(q.light.direction),B[`${x}Color`].value.fromArray(q.light.colorLinearRgb),B[`${x}Strength`].value=q.light.intensity,j[`${x}Disk`].value.fromArray(q.disk),j[`${x}Radius`].value=y[`${x}Radius`]}B.daylight.value=y.day,j.moonLongitude.value=y.lunarLongitude,j.moonFraction.value=y.fraction,j.moonLightFrom.value.fromArray(y.moonLitFrom),j.galaxyStrength.value=i.stars.galaxyEnabled?i.stars.galaxyBrightness*.24:0,A&&A.update(i,p,H,s,t.getDrawingBufferSize(G)),i.weather.seed!==U&&(L.dispose(),z.dispose(),U=i.weather.seed,L=Qe(U),z=et(U),J.weatherNoise.value=L,J.valleyVolume.value=z,k||(J.terrainMap.value=L)),Jt.forEach((x,q)=>{const N=i.clouds[x];O[q].set(N.baseAltitudeM-o.originAltitudeM,N.thicknessM,N.enabled?N.coverage:0,N.density),R.setComponent(q,N.enabled&&N.castsShadow?1:0),(x==="valley"&&N.driftAzimuthDeg===null?ko:Pe)(D[q],N.driftAzimuthDeg??i.motion.windAzimuthDeg,zo[q]*i.motion.windScale,p.motionDeltaS)}),Pe(Z,i.motion.windAzimuthDeg,i.motion.windScale*2.1,p.motionDeltaS),F.visibility.value=i.weather.visibilityM,F.weatherHaze.value=Math.max(0,1-i.weather.visibilityM/6e4),F.weatherSeed.value=U%60013,F.rain.value=i.weather.precipitationKind==="rain"?i.weather.precipitation:0,F.snow.value=i.weather.precipitationKind==="snow"?i.weather.precipitation:0,F.motionTime.value=p.motionTimeS;const M=p.resetTemporal?1:1-Math.exp(-p.motionDeltaS*1.3);oe={wetness:oe.wetness+(F.rain.value-oe.wetness)*M,snowCover:oe.snowCover+(F.snow.value-oe.snowCover)*M},p.quality==="high"&&Ke();const C=Mt(p);return{sun:y.sun.light,moon:y.moon.light,moonIlluminatedFraction:y.fraction,ambientLinearRgb:y.ambient,nightFactor:y.nightFactor,cloudShadow:C,surfaceWeather:oe}}const ke=new ne,Ae=new Q,Fe=new Q,zt=new Q,me=new Q;function kt(i){if(!H||H.moon.altitude<-.5||H.fraction<.03)return[];const p=zt.fromArray(H.moon.disk);if(p.dot(i.getWorldDirection(me))<=.005)return[];if(i.getWorldPosition(Fe),k&&At(p))return[];Ae.copy(p).multiplyScalar(1e4).add(Fe).project(i);const y=Math.tan(H.moonRadius)*i.projectionMatrix.elements[5]*.5,S=y/i.aspect,M=(Ae.x+1)*.5,C=(1-Ae.y)*.5;return M+S<0||M-S>1||C+y<0||C-y>1?[]:[{id:"moon",left:Math.max(0,M-S),right:Math.min(1,M+S),top:Math.max(0,C-y),bottom:Math.min(1,C+y)}]}function At(i){if(!k)return!1;const{width:p,height:y}=k.area,S=k.texture.image.data;for(let M=450;M<45e3;M=M*1.09+110){me.copy(i).multiplyScalar(M).add(Fe);const C=Math.floor((me.x-b.x)/b.z*p),x=Math.floor((me.z-b.y)/b.w*y);if(!(C<0||C>=p||x<0||x>=y)&&Qt.fromHalfFloat(S[(x*p+C)*4])*8400-o.originAltitudeM>me.y+50)return!0}return!1}function Ft(i){De=""}const Lt=i=>{if(ce)return;const p=it[i.frame.quality],y=Math.min(p.scale,p.maxWidth/i.output.width,p.maxHeight/i.output.height),S=Math.max(1,Math.round(i.output.width*y)),M=Math.max(1,Math.round(i.output.height*y));Ge(()=>{const C=O.some(q=>q.z>0&&q.w>0);F.haveCloud.value=C?1:0,F.opaqueDepth.value=i.sceneDepth,F.opaqueColor.value=i.sceneColor,Se.samples.value=p.samples;const x=V?.render(i,i.frame,He,H,L,D[2]);F.highOverlay.value=x?.high??L,F.haveHigh.value=x?.high?1:0,F.aerialOverlay.value=x?.aerial??L,F.haveAerial.value=x?.aerial?1:0,x&&(F.aerialSize.value.copy(x.aerialSize),F.highSize.value.copy(x.highSize)),C&&(g.setSize(S,M),F.cloudSize.value.set(S,M),ze(We,g)),ze(Ve,i.output)})};function Xe(){if(!ce){ce=!0,u.abort(),e.signal.removeEventListener("abort",f),ue.removeFromParent();for(const i of[ue,We,_e,Ve])i.material.dispose();l.dispose(),g.dispose(),v.target.dispose(),T.target.dispose(),L.dispose(),z.dispose(),E?.dispose(),_?.dispose(),k?.texture.dispose(),A?.dispose(),V?.dispose()}}try{w=await to(e,u.signal);const i=await Promise.allSettled([w.image("galaxy").then(y=>{E=y,j.galaxyMap.value=y,j.haveGalaxy.value=1}),w.image("moon").then(y=>{_=y,j.moonMap.value=y,j.haveMoon.value=1}),w.stars().then(y=>{A=So(wo(y),c)}),w.ground().then(Dt)]),p=["银河纹理","月面纹理","亮星表","云地形数据"];i.forEach((y,S)=>{y.status==="rejected"&&fe(y.reason,p[S])})}catch(i){fe(i,"离线天空资源")}if(u.signal.aborted){const i=u.signal.reason;throw Xe(),i}return n.add(ue),A&&n.add(A.points,A.lines,A.meteor),r.quality.scene==="high"&&Ke(),{update:St,compose:Lt,resize:Ft,protectedRegions:kt,dispose:Xe}}const Lo=Object.freeze(Object.defineProperty({__proto__:null,advanceWind:Pe,createSky:Ao},Symbol.toStringTag,{value:"Module"}));export{re as h,Lo as i};
