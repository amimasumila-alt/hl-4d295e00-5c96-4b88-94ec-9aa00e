export const vertexShader = `
attribute vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

// Raymarched morphing biomechanical organism.
// Reacts to mouse (uMouse), time (uTime), audio energy (uAudio) and scroll (uScroll).
export const fragmentShader = `
precision highp float;

uniform vec2  uRes;
uniform float uTime;
uniform vec2  uMouse;
uniform float uAudio;
uniform float uScroll;

// --- hashing / noise ---
float hash(vec3 p){
  p = fract(p*0.3183099 + 0.1);
  p *= 17.0;
  return fract(p.x*p.y*p.z*(p.x+p.y+p.z));
}
float noise(vec3 x){
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f*f*(3.0-2.0*f);
  return mix(mix(mix(hash(i+vec3(0,0,0)),hash(i+vec3(1,0,0)),f.x),
                 mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),
                 mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);
}

mat2 rot(float a){ float c=cos(a),s=sin(a); return mat2(c,-s,s,c); }

// distance estimator: a writhing organic mass
float map(vec3 p){
  float t = uTime*0.25;
  // global twist driven by scroll = vertigo
  p.xy *= rot(uScroll*3.1415 + sin(t)*0.3);
  p.xz *= rot(t*0.4);

  float breathe = 0.9 + 0.25*sin(uTime*1.3) + uAudio*0.6;
  // base morphing sphere
  float d = length(p) - breathe;

  // biomechanical displacement
  float disp = 0.0;
  disp += 0.30*sin(p.x*4.0 + uTime)*sin(p.y*4.0 - uTime*1.1)*sin(p.z*4.0 + uTime*0.7);
  disp += 0.18*noise(p*3.0 + uTime*0.5);
  disp += 0.12*sin(p.y*12.0 + uTime*2.0)*uAudio;
  d += disp*(0.5+uAudio);

  // tendrils / fractal folds
  vec3 q = p;
  for(int i=0;i<3;i++){
    q = abs(q) - 0.6;
    q.xy *= rot(0.5 + uTime*0.1);
    q.yz *= rot(0.3);
  }
  float fold = length(q) - 1.2;
  d = mix(d, min(d, fold), 0.35);

  return d*0.7;
}

vec3 calcNormal(vec3 p){
  vec2 e = vec2(0.001, 0.0);
  return normalize(vec3(
    map(p+e.xyy)-map(p-e.xyy),
    map(p+e.yxy)-map(p-e.yxy),
    map(p+e.yyx)-map(p-e.yyx)
  ));
}

void main(){
  vec2 uv = (gl_FragCoord.xy - 0.5*uRes.xy)/uRes.y;

  // camera
  vec3 ro = vec3(0.0, 0.0, 3.6);
  vec2 m = (uMouse - 0.5)*2.0;
  vec3 rd = normalize(vec3(uv + m*0.15, -1.4));
  // mouse orbits the camera slightly
  ro.xz *= rot(m.x*0.6);
  ro.yz *= rot(-m.y*0.5);
  rd.xz *= rot(m.x*0.6);
  rd.yz *= rot(-m.y*0.5);

  float tdist = 0.0;
  float glow = 0.0;
  bool hit = false;
  vec3 p;
  for(int i=0;i<70;i++){
    p = ro + rd*tdist;
    float d = map(p);
    glow += 0.012/(abs(d)+0.05);
    if(d < 0.001){ hit = true; break; }
    tdist += d;
    if(tdist > 9.0) break;
  }

  vec3 col = vec3(0.0);

  // palette
  vec3 chartreuse = vec3(0.776, 1.0, 0.0);
  vec3 bruise     = vec3(0.29, 0.098, 0.26);
  vec3 blood      = vec3(0.54, 0.012, 0.012);

  if(hit){
    vec3 n = calcNormal(p);
    vec3 lpos = vec3(2.0*cos(uTime*0.5), 1.5, 2.0);
    vec3 l = normalize(lpos - p);
    float diff = max(dot(n,l), 0.0);
    float fres = pow(1.0 - max(dot(n,-rd),0.0), 3.0);
    float spec = pow(max(dot(reflect(-l,n), -rd),0.0), 24.0);

    vec3 base = mix(bruise, blood, fres);
    base = mix(base, chartreuse, fres*0.7 + uAudio*0.3);
    col = base*(0.15 + diff*0.9) + chartreuse*spec*0.8;
    col += chartreuse*fres*0.5;
    // dark veins
    float vein = noise(p*8.0 + uTime*0.3);
    col *= 0.6 + 0.6*smoothstep(0.3,0.7,vein);
  }

  // volumetric glow always
  col += chartreuse*glow*0.06*(0.5+uAudio);
  col += bruise*glow*0.04;

  // vignette
  float vig = 1.0 - dot(uv,uv)*0.7;
  col *= vig;

  // grain
  float g = hash(vec3(gl_FragCoord.xy, uTime))*0.12;
  col += g - 0.06;

  // crush blacks toward vantablack
  col = max(col - 0.02, 0.0);
  col = pow(col, vec3(0.85));

  gl_FragColor = vec4(col, 1.0);
}
`;
