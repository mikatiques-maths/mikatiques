// Le petit moteur 3D de la tour : volumes simples, lumière en deux tons, ombres portées et trait d'encre, comme les personnages sculptés.
// Les personnages et les monstres sont des images dressées face à la caméra, dessinées ensuite par-dessus (et cachées par ce qui est devant).
import * as T from 'three';
T.ColorManagement.enabled = false;
export { T };
export const V = (x, y, z) => new T.Vector3(x, y, z), rvb = (h) => new T.Color(h);
export const melange = (a, b, t) => rvb(a).lerp(rvb(b), Math.min(1, Math.max(0, t)));
/** Hasard qui redonne toujours la même suite. */
export const hasard = (g) => () => { g = (g + 0x6d2b79f5) | 0; let t = Math.imul(g ^ (g >>> 15), 1 | g); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

// ---------- Les volumes ----------
const plat = (g) => { const n = g.index ? g.toNonIndexed() : g; n.computeVertexNormals(); return n; }, garde = new Map();
const cache = (cle, f) => { if (!garde.has(cle)) garde.set(cle, f()); return garde.get(cle); };
export const boite = () => cache('b', () => plat(new T.BoxGeometry(1, 1, 1)));
export const cyl = (a = 1, b = 1, s = 10) => cache(`c${a}-${b}-${s}`, () => plat(new T.CylinderGeometry(a, b, 1, s)));
export const boule = (d = 1) => cache(`s${d}`, () => plat(new T.IcosahedronGeometry(1, d)));
export const rond = (d = 2) => cache(`r${d}`, () => { const g = new T.IcosahedronGeometry(1, d); g.setAttribute('normal', g.attributes.position.clone()); return g; });
export const cristal = () => cache('x', () => { const p = [[.0, 1, 0]], s = 6; const pts = []; for (let i = 0; i < s; i++) { const a = i / s * 6.283, b = (i + 1) / s * 6.283, A = [Math.cos(a), .68, Math.sin(a)], B = [Math.cos(b), .68, Math.sin(b)], a0 = [Math.cos(a) * .72, 0, Math.sin(a) * .72], b0 = [Math.cos(b) * .72, 0, Math.sin(b) * .72]; pts.push(...p[0], ...B, ...A, ...A, ...B, ...a0, ...B, ...b0, ...a0); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pts, 3)); return plat(g); });
export const tube = (pts, r, s = 7) => { const c = new T.CatmullRomCurve3(pts), n = pts.length * 4, g = new T.TubeGeometry(c, n, r, s); const p = g.attributes.position; for (let i = 0; i <= n; i++) { const m = c.getPointAt(i / n), k = 1 - .82 * (i / n) ** 1.4; for (let j = 0; j <= s; j++) { const q = i * (s + 1) + j; p.setXYZ(q, m.x + (p.getX(q) - m.x) * k, m.y + (p.getY(q) - m.y) * k, m.z + (p.getZ(q) - m.z) * k); } } return g.toNonIndexed(); };
/** Un morceau d'anneau : rayons, angles, hauteurs. */
export function bloc(r0, r1, a0, a1, y0, y1) {
  const n = Math.max(1, Math.ceil(Math.abs(a1 - a0) / .22)), P = (r, a, y) => [r * Math.cos(a), y, r * Math.sin(a)], t = [], quad = (a, b, c, d) => t.push(...a, ...b, ...c, ...a, ...c, ...d);
  for (let i = 0; i < n; i++) { const a = a0 + (a1 - a0) * i / n, b = a0 + (a1 - a0) * (i + 1) / n; quad(P(r1, a, y0), P(r1, a, y1), P(r1, b, y1), P(r1, b, y0)); quad(P(r0, b, y0), P(r0, b, y1), P(r0, a, y1), P(r0, a, y0)); quad(P(r0, a, y1), P(r0, b, y1), P(r1, b, y1), P(r1, a, y1)); quad(P(r0, a, y0), P(r1, a, y0), P(r1, b, y0), P(r0, b, y0)); }
  quad(P(r0, a0, y0), P(r0, a0, y1), P(r1, a0, y1), P(r1, a0, y0)); quad(P(r1, a1, y0), P(r1, a1, y1), P(r0, a1, y1), P(r0, a1, y0));
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(t, 3)); return plat(g);
}
const M = new T.Matrix4(), N = new T.Matrix3(), v = V(0, 0, 0), C = new T.Color();
/** Des volumes rassemblés en un seul objet. l : lumière propre (0 à 1) ; t : force du trait d'encre. */
export class Tas {
  constructor() { this.p = []; this.n = []; this.c = []; this.k = []; this.base = new T.Matrix4(); }
  sous(m) { const s = Object.create(this); s.base = this.base.clone().multiply(m); return s; }
  add(g, { x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1, sx = s, sy = s, sz = s, m, c = '#888', l = 0, t = 1, gauche = 0, h } = {}) {
    if (m) M.copy(m); else M.compose(V(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz, 'YXZ')), V(sx, sy, sz));
    M.premultiply(this.base); N.getNormalMatrix(M); C.set(c);
    const P = g.attributes.position, Q = g.attributes.normal, inv = M.determinant() < 0, d = h ? h : null;
    for (let i = 0; i < P.count; i++) {
      const j = inv ? i - i % 3 + [0, 2, 1][i % 3] : i;
      v.fromBufferAttribute(P, j); if (gauche) { const f = Math.sin(v.x * 91.7 + v.y * 47.3 + v.z * 73.1 + (d ?? 0) * 13) * gauche; v.x += f; v.y += Math.sin(f * 900) * gauche; v.z += Math.cos(f * 700) * gauche; }
      v.applyMatrix4(M); this.p.push(v.x, v.y, v.z);
      v.fromBufferAttribute(Q, j).applyMatrix3(N).normalize(); this.n.push(v.x, v.y, v.z); this.c.push(C.r, C.g, C.b); this.k.push(l, t);
    }
    return this;
  }
  objet() {
    const g = new T.BufferGeometry(), f = (nom, l, n) => g.setAttribute(nom, new T.Float32BufferAttribute(l, n)); f('position', this.p, 3); f('normal', this.n, 3); f('teinte', this.c, 3); f('lueur', this.k, 2);
    return new T.Mesh(g, SOLIDE);
  }
}
const SOLIDE = new T.ShaderMaterial({ glslVersion: T.GLSL3, side: T.DoubleSide, vertexShader: `in vec3 teinte; in vec2 lueur; out vec3 vC, vN; out vec2 vK; void main(){ vC=teinte; vK=lueur; vN=mat3(modelMatrix)*normal; gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.); }`,
  fragmentShader: `precision highp float; layout(location=0) out vec4 a; layout(location=1) out vec4 b; in vec3 vC, vN; in vec2 vK; void main(){ vec3 n=normalize(vN); a=vec4(vC,vK.x); b=vec4(n*.5+.5,vK.y); }` });
const OMBRE = new T.ShaderMaterial({ side: T.DoubleSide, vertexShader: 'void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'void main(){ gl_FragColor=vec4(1.); }' });

// ---------- Les images dressées ----------
const QUAD = new T.PlaneGeometry(1, 1), communs = { tP: { value: null }, res: { value: new T.Vector2() }, pf: { value: new T.Vector2() }, temps: { value: 0 } };
QUAD.translate(0, .5, 0);
const DRESSE = `uniform vec3 pied; uniform vec2 taille, deca; uniform float penche; varying vec2 vU; varying float vZ;
void main(){ vU=vec2(position.x+.5,1.-position.y); vec3 r=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0])), h=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]), u=normalize(mix(vec3(0.,1.,0.),h,penche));
vec4 p=viewMatrix*vec4(pied+r*(position.x*taille.x+deca.x)+u*(position.y*taille.y+deca.y),1.); vZ=-p.z; gl_Position=projectionMatrix*p; }`;
const DEVANT = `uniform sampler2D tP; uniform vec2 res, pf; float fond(){ float z=texture2D(tP,gl_FragCoord.xy/res).r*2.-1.; return 2.*pf.x*pf.y/(pf.y+pf.x-z*(pf.y-pf.x)); }`;
const matiere = (u, fs, vs = DRESSE, plus = false) => new T.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, blending: plus ? T.AdditiveBlending : T.NormalBlending, uniforms: { ...communs, ...u }, vertexShader: vs, fragmentShader: fs });
/** Une image (une case d'une planche), pieds posés en « pied ». */
export function image(tex, { biais = .5 } = {}) {
  const m = new T.Mesh(QUAD, matiere({ map: { value: tex }, pied: { value: V(0, 0, 0) }, taille: { value: new T.Vector2(1, 1) }, deca: { value: new T.Vector2() }, penche: { value: .3 }, cadre: { value: new T.Vector4(0, 0, 1, 1) }, sens: { value: 1 }, jour: { value: rvb('#fff') }, ombre: { value: rvb('#000') }, voile: { value: 0 }, biais: { value: biais }, op: { value: 1 } },
    `${DEVANT} uniform sampler2D map; uniform vec4 cadre; uniform vec3 jour, ombre; uniform float sens, voile, biais, op; varying vec2 vU; varying float vZ;
    void main(){ if(vZ-biais>fond()) discard; vec2 q=vec2(sens>0.?vU.x:1.-vU.x,vU.y); vec4 c=texture2D(map,cadre.xy+clamp(q,.004,.996)*cadre.zw); gl_FragColor=vec4(mix(c.rgb*jour,ombre*c.a,voile),c.a)*op; }`));
  m.material.blending = T.CustomBlending; m.material.blendSrc = T.OneFactor; m.material.blendDst = T.OneMinusSrcAlphaFactor; m.frustumCulled = false; m.renderOrder = 2; return m;
}
/** Une lueur ronde. */
export function halo(p, taille, couleur, force = .6, etire = 1) {
  const m = new T.Mesh(QUAD, matiere({ pied: { value: p.clone() }, taille: { value: new T.Vector2(taille, taille * etire) }, deca: { value: new T.Vector2(0, -taille * etire / 2) }, penche: { value: etire > 1 ? 0 : 1 }, coul: { value: rvb(couleur) }, force: { value: force }, g: { value: Math.random() * 6 } },
    `${DEVANT} uniform vec3 coul; uniform float force, temps, g; varying vec2 vU; varying float vZ; void main(){ float d=length(vU-.5)*2., k=smoothstep(1.,0.,d); float o=smoothstep(-.6,.9,fond()-vZ+.5); gl_FragColor=vec4(coul*k*k*force*o*(.88+.12*sin(temps*3.+g)),1.); }`, DRESSE, true)); m.frustumCulled = false; m.renderOrder = 3; return m;
}
/** L'ombre ronde sous les pieds. */
export function rondOmbre(p, r) {
  const m = new T.Mesh(cache('sol', () => new T.PlaneGeometry(2, 2).rotateX(-Math.PI / 2)), matiere({}, `${DEVANT} varying vec2 vU; varying float vZ; void main(){ if(vZ-.3>fond()) discard; float d=length(vU); gl_FragColor=vec4(.06,.03,.1,.55*smoothstep(1.,.35,d)); }`, 'varying vec2 vU; varying float vZ; void main(){ vU=position.xz; vec4 p=modelViewMatrix*vec4(position,1.); vZ=-p.z; gl_Position=projectionMatrix*p; }'));
  m.position.copy(p); m.position.y += .03; m.scale.set(r, 1, r * .7); m.renderOrder = 1; m.frustumCulled = false; return m;
}
/** Des éclats qui montent sans fin autour de la caméra. */
export function poussieres(n, couleur) {
  const g = new T.BufferGeometry(), a = [], r = hasard(5); for (let i = 0; i < n; i++) a.push(r(), r(), r()); g.setAttribute('position', new T.Float32BufferAttribute(a, 3));
  const m = new T.Points(g, matiere({ coul: { value: rvb(couleur) }, centre: { value: V(0, 0, 0) }, etendue: { value: V(18, 14, 18) }, k: { value: 1 } }, `${DEVANT} uniform vec3 coul; varying float vZ, vA; void main(){ if(vZ>fond()) discard; vec2 q=abs(gl_PointCoord-.5); float d=q.x+q.y; gl_FragColor=vec4(coul*smoothstep(.5,.1,d)*vA,1.); }`,
    `uniform vec3 centre, etendue; uniform float temps, k; varying float vZ, vA; void main(){ vec3 p=position; p.y=fract(p.y+temps*(.02+.03*position.x)-centre.y/etendue.y); p.x+=.03*sin(temps*.7+position.z*40.); vA=smoothstep(0.,.2,p.y)*smoothstep(1.,.8,p.y)*(.55+.45*sin(temps*2.+position.x*60.)); vec3 w=centre+(p-.5)*etendue; vec4 q=viewMatrix*vec4(w,1.); vZ=-q.z; gl_PointSize=k*(.5+position.x)*34./vZ; gl_Position=projectionMatrix*q; }`, true)); m.frustumCulled = false; m.renderOrder = 4; return m;
}

/** Un rai de lumière : quatre coins (haut gauche, haut droit, bas droit, bas gauche). */
export function rayon(coins, couleur, force = .3) {
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([0, 1, 2, 0, 2, 3].flatMap((i) => coins[i].toArray()), 3)); g.setAttribute('uv', new T.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1], 2));
  const m = new T.Mesh(g, matiere({ coul: { value: rvb(couleur) }, force: { value: force } }, `${DEVANT} uniform vec3 coul; uniform float force, temps; varying vec2 vU; varying float vZ; void main(){ float o=smoothstep(0.,1.6,fond()-vZ), b=smoothstep(0.,.18,vU.x)*smoothstep(1.,.82,vU.x), f=(1.-vU.y)*(1.-vU.y); gl_FragColor=vec4(coul*force*o*b*f*(.85+.15*sin(temps*.9+vU.x*9.)),1.); }`, 'varying vec2 vU; varying float vZ; void main(){ vU=uv; vec4 p=modelViewMatrix*vec4(position,1.); vZ=-p.z; gl_Position=projectionMatrix*p; }', true)); m.material.side = T.DoubleSide; m.frustumCulled = false; m.renderOrder = 3; return m;
}

// ---------- L'image finale ----------
const NB = 12, FINAL = `precision highp float;
#ifdef LEGER
#define FEUX 5
#define TAPS 1
#else
#define FEUX ${NB}
#define TAPS 4
#endif
varying vec2 vU; uniform sampler2D tA,tB,tP,tO; uniform mat4 inv, lum; uniform vec3 cam, soleil, cLum, cOmb, brume, cielB, cielM, cielH, lune, cLune; uniform vec2 px, pf, bz; uniform vec4 feux[${NB}]; uniform vec3 feuxC[${NB}]; uniform float temps, nuit, trait, tLune, nuages, omb;
float lin(float z){ z=z*2.-1.; return 2.*pf.x*pf.y/(pf.y+pf.x-z*(pf.y-pf.x)); }
float h3(vec3 p){ return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453); }
float v3(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }
void main(){
  float z=texture2D(tP,vU).r, d=lin(z); vec4 q=inv*vec4(vU*2.-1.,z*2.-1.,1.); vec3 w=q.xyz/q.w, dir=normalize(w-cam);
  float s=dir.y; vec3 ciel=s<.0?mix(cielM,cielB,smoothstep(0.,-.45,s)):mix(cielM,cielH,smoothstep(0.,.62,s));
  if(nuit>.01){ vec3 g=floor(dir*150.); float e=step(.9965,h3(g))*smoothstep(.62,.1,length(fract(dir*150.)-.5)); ciel+=e*nuit*(.6+.4*sin(temps*2.+h3(g+3.)*30.)); }
  float lu=dot(dir,normalize(lune)), voile=0.; if(nuages>0.&&z>=.99999){ vec3 q=dir*vec3(3.2,7.5,3.2)+vec3(temps*.025,0.,temps*.01); q+=1.4*v3(q*.8+4.); float n=v3(q)*.5+v3(q*2.1)*.28;
#ifdef LEGER
    n*=1.28;
#else
    n+=v3(q*4.3)*.14+v3(q*8.7)*.08;
#endif
     n=.5*n+.5*floor(n*7.)/7.; voile=smoothstep(.42,.72,n); ciel=mix(ciel*.66,ciel*1.22+.05*cLune,smoothstep(.28,.74,n)*nuages+.35*(1.-nuages)); } ciel=mix(ciel,mix(cLune,ciel,.62*voile),smoothstep(tLune,tLune+.0006,lu)); ciel+=cLune*.35*pow(max(lu,0.),60.)*step(-1.5,-tLune);
  vec3 c=ciel;
  if(z<.99999){
    vec4 A=texture2D(tA,vU), B=texture2D(tB,vU); vec3 n=normalize(B.xyz*2.-1.);
    vec4 o=lum*vec4(w+n*.05,1.); vec3 u=o.xyz*.5+.5; float om=1.;
    if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.&&u.z<1.){ om=0.; for(int i=0;i<TAPS;i++){ vec2 e=vec2(i<2?-.5:.5,(i==0||i==2)?-.5:.5)/omb; om+=1./float(TAPS)*step(u.z-.0016,texture2D(tO,u.xy+e).r); } }
    float nl=dot(n,soleil), clair=smoothstep(.02,.07,nl)*om; vec3 l=mix(cOmb,cLum,clair); l*=.9+.13*n.y; l+=.08*cLum*smoothstep(.72,.76,nl)*om;
    for(int i=0;i<FEUX;i++){ if(feux[i].w<=0.) continue; vec3 e=feux[i].xyz-w; float r=length(e), k=max(0.,1.-r/feux[i].w)*(.45+.55*max(0.,dot(n,e/max(r,.001)))); l+=feuxC[i]*k*k*1.5; }
    c=mix(A.rgb*l,A.rgb*1.12,A.a);
    // le trait : silhouettes et arêtes franches
    vec2 p=px*trait; float dl=lin(texture2D(tP,vU-vec2(p.x,0.)).r), dr=lin(texture2D(tP,vU+vec2(p.x,0.)).r), dh=lin(texture2D(tP,vU+vec2(0.,p.y)).r), db=lin(texture2D(tP,vU-vec2(0.,p.y)).r);
    float e=max(abs(dl+dr-2.*d),abs(dh+db-2.*d))/d; e=smoothstep(.006,.016,e);
    vec4 nl4=texture2D(tB,vU-vec2(p.x,0.)), nr=texture2D(tB,vU+vec2(p.x,0.)), nh=texture2D(tB,vU+vec2(0.,p.y)), nb=texture2D(tB,vU-vec2(0.,p.y));
    float en=max(length(nl4.xyz-nr.xyz),length(nh.xyz-nb.xyz)); e=max(e,.75*smoothstep(.42,.75,en)*smoothstep(38.,12.,d));
    float f=B.a;
    c=mix(c,vec3(.085,.045,.09)+c*.08,e*f*.92);
    float b=smoothstep(bz.x,bz.y,d)*(1.-step(.995,A.a)*step(B.a,.01)); c=mix(c,mix(brume,ciel,.35),b);
  }
  vec2 v=vU-.5; c*=1.-.32*dot(v,v)*1.6; gl_FragColor=vec4(c,1.); }`;
export class Monde {
  constructor(toile) {
    this.r = new T.WebGLRenderer({ canvas: toile, antialias: false }); this.r.outputColorSpace = T.LinearSRGBColorSpace; this.r.autoClear = false;
    this.solides = new T.Scene(); this.images = new T.Scene(); this.cam = new T.PerspectiveCamera(40, 1, .3, 240); this.soleil = new T.OrthographicCamera(-17, 17, 17, -17, 1, 90);
    const prof = (w, h) => { const t = new T.DepthTexture(w, h); t.type = T.UnsignedIntType; return t; };
    this.g = new T.WebGLRenderTarget(4, 4, { count: 2, depthTexture: prof(4, 4), minFilter: T.NearestFilter, magFilter: T.NearestFilter }); this.o = new T.WebGLRenderTarget(2048, 2048, { depthTexture: prof(2048, 2048), minFilter: T.NearestFilter, magFilter: T.NearestFilter });
    const f = (x) => ({ value: x }), nul = () => rvb('#000');
    this.u = { tA: f(this.g.textures[0]), tB: f(this.g.textures[1]), tP: f(this.g.depthTexture), tO: f(this.o.depthTexture), inv: f(new T.Matrix4()), lum: f(new T.Matrix4()), cam: f(V(0, 0, 0)), soleil: f(V(0, 1, 0)), cLum: f(nul()), cOmb: f(nul()), brume: f(nul()), cielB: f(nul()), cielM: f(nul()), cielH: f(nul()), lune: f(V(0, 1, 0)), cLune: f(nul()), tLune: f(2), px: f(new T.Vector2()), pf: communs.pf, bz: f(new T.Vector2(30, 90)), feux: f(Array.from({ length: NB }, () => new T.Vector4())), feuxC: f(Array.from({ length: NB }, nul)), temps: communs.temps, nuit: f(0), nuages: f(0), trait: f(1.5), omb: f(2048) };
    communs.tP.value = this.g.depthTexture;
    this.fin = new T.Scene(); this.fin.add(new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ defines: {}, uniforms: this.u, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 vU; void main(){ vU=uv; gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: FINAL }))); this.fin.children[0].frustumCulled = false; this.plan = new T.Camera();
  }
  /** qualite : 0 la plus belle, 3 la plus légère (appareils lents). tel : image et lumières plus simples, pour que le téléphone ne chauffe pas. */
  taille(l, h, qualite = 0, tel = false) {
    const e = devicePixelRatio || 1, k = (tel ? [1.4, 1.1, .85, .65] : [Math.min(2, Math.max(1.5, e)), Math.min(1.25, Math.max(1, e)), .9, .65])[qualite], o = (tel ? [1024, 1024, 512, 512] : [2048, 1024, 1024, 512])[qualite]; this.r.setPixelRatio(k); this.r.setSize(l, h, false);
    const L = Math.floor(l * k), H = Math.floor(h * k); this.g.setSize(L, H); this.o.setSize(o, o); this.u.omb.value = o; communs.res.value.set(L, H); this.u.px.value.set(1 / L, 1 / H); this.u.trait.value = Math.max(1, H / 900); this.cam.aspect = l / h;
    const m = this.fin.children[0].material; if (!!m.defines.LEGER !== tel) { m.defines = tel ? { LEGER: 1 } : {}; m.needsUpdate = true; }
  }
  /** Place la caméra. */
  viser(vue) { const c = this.cam; c.position.copy(vue.pos); c.fov = vue.fov; c.up.set(0, 1, 0); c.lookAt(vue.cible); c.updateProjectionMatrix(); c.projectionMatrix.elements[8] = -(vue.dx ?? 0); c.projectionMatrix.elements[9] = -(vue.dy ?? 0); c.projectionMatrixInverse.copy(c.projectionMatrix).invert(); c.updateMatrixWorld(); return c; }
  /** Le point du sol (y = 0) vu à cet endroit de l'image (de -1 à 1), et la taille d'un pixel à cette distance. */
  auSol(vue, x, y, H) { const c = this.viser(vue), q = V(x, y, .5).applyMatrix4(c.projectionMatrixInverse).applyMatrix4(c.matrixWorld).sub(c.position), p = c.position.clone().addScaledVector(q, -c.position.y / q.y), d = -p.clone().applyMatrix4(c.matrixWorldInverse).z; return { p, px: 2 * d * Math.tan(vue.fov * Math.PI / 360) / H }; }
  /** vue : { pos, cible, fov, dx, dy } (dx, dy : décalage de l'image, de -1 à 1) ; amb : les couleurs du moment ; feux : [{ p, c, r }] */
  rendre(vue, amb, feux, temps, ombres = true) {
    const c = this.cam, u = this.u, r = this.r; communs.temps.value = temps; communs.pf.value.set(c.near, c.far);
    this.viser(vue); u.inv.value.copy(c.matrixWorld).multiply(c.projectionMatrixInverse); u.cam.value.copy(c.position);
    for (const k of ['cLum', 'cOmb', 'brume', 'cielB', 'cielM', 'cielH', 'cLune']) if (amb[k]) u[k].value.copy(amb[k]); u.bz.value.set(...(amb.bz ?? [30, 90])); u.nuit.value = amb.nuit ?? 0; u.nuages.value = amb.nuages ?? 0; u.tLune.value = amb.tLune ?? 2; if (amb.lune) u.lune.value.copy(amb.lune);
    // les ombres coûtent cher : on ne les refait que si la caméra ou le décor bouge
    if (ombres) { const L = u.soleil.value.copy(amb.soleil).normalize(), s = this.soleil; s.position.copy(vue.foyer ?? vue.cible).addScaledVector(L, 45); s.lookAt(vue.foyer ?? vue.cible); s.updateMatrixWorld(); u.lum.value.multiplyMatrices(s.projectionMatrix, s.matrixWorldInverse); this.solides.overrideMaterial = OMBRE; r.setRenderTarget(this.o); r.clear(); r.render(this.solides, s); this.solides.overrideMaterial = null; }
    const pr = feux.map((f) => [f, f.p.distanceToSquared(vue.foyer ?? vue.cible)]).sort((a, b) => a[1] - b[1]); for (let i = 0; i < NB; i++) { const f = pr[i]?.[0]; if (f) { u.feux.value[i].set(f.p.x, f.p.y, f.p.z, f.r * (1 + .05 * Math.sin(temps * 7 + i * 3))); u.feuxC.value[i].set(f.c); } else u.feux.value[i].w = 0; }
    r.setRenderTarget(this.g); r.setClearColor(0, 0); r.clear(); r.render(this.solides, c); r.setRenderTarget(null); r.render(this.fin, this.plan); r.render(this.images, c);
  }
}
