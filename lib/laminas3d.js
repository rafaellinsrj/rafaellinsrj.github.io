// Peça 3D da primeira tela, em WebGL2 puro (sem biblioteca): cinco lâminas, as camadas da arquitetura.
// Entram uma a uma, flutuam, juntam e separam devagar; a luz percorre a borda de uma lâmina e sobe pelo pino para a seguinte.
// Tudo é função do tempo: pausar, gravar e desenhar parado usam o mesmo código.
const PI = Math.PI, TAU = PI * 2;
const lim = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const io = x => (x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const mola = x => { const c = 1.25; x = lim(x); return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); }; // chega, passa um pouco e volta

// ---------- matrizes (coluna primeiro) ----------
const mul = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k]; o[c * 4 + r] = s; } return o; };
const ident = () => new Float32Array([1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1]);
const mover = (x, y, z) => { const m = ident(); m[12] = x; m[13] = y; m[14] = z; return m; };
const gx = a => { const m = ident(), c = Math.cos(a), s = Math.sin(a); m[5] = c; m[6] = s; m[9] = -s; m[10] = c; return m; };
const gy = a => { const m = ident(), c = Math.cos(a), s = Math.sin(a); m[0] = c; m[2] = -s; m[8] = s; m[10] = c; return m; };
const gz = a => { const m = ident(), c = Math.cos(a), s = Math.sin(a); m[0] = c; m[1] = s; m[4] = -s; m[5] = c; return m; };
const persp = (fov, asp, n, f) => { const t = 1 / Math.tan(fov / 2); return new Float32Array([t / asp,0,0,0, 0,t,0,0, 0,0,(f + n) / (n - f),-1, 0,0,2 * f * n / (n - f),0]); };

// ---------- malhas ----------
// Gira um perfil [raio, z, normalRaio, normalZ] em volta de z.
function torno(perfil, voltas, fechado) {
  const v = [], i = [], P = perfil.length;
  for (let s = 0; s <= voltas; s++) { const a = s / voltas * TAU, c = Math.cos(a), d = Math.sin(a);
    for (const [r, z, nr, nz] of perfil) v.push(r * c, r * d, z, nr * c, nr * d, nz); }
  const L = fechado ? P : P - 1;
  for (let s = 0; s < voltas; s++) for (let p = 0; p < L; p++) { const a = s * P + p, b = s * P + (p + 1) % P; i.push(a, a + P, b, b, a + P, b + P); }
  return {v: new Float32Array(v), i: new Uint32Array(i)};
}
const perfilBola = (r, n = 18) => Array.from({length: n + 1}, (_, k) => { const t = -PI / 2 + k / n * PI; return [r * Math.cos(t), r * Math.sin(t), Math.cos(t), Math.sin(t)]; });
const perfilPino = (r, h) => [[0, -h, 0, -1], [r, -h, 0, -1], [r, -h, 1, 0], [r, h, 1, 0], [r, h, 0, 1], [0, h, 0, 1]];
// Lâmina quadrada de cantos redondos, com chanfro.
function lamina(w, R, h, b) {
  const borda = [], v = [], i = [], N = 14;
  for (const [sx, sy, ini] of [[1, 1, 0], [-1, 1, PI / 2], [-1, -1, PI], [1, -1, PI * 1.5]]) for (let k = 0; k <= N; k++) { const t = ini + k / N * PI / 2; borda.push([sx * (w - R), sy * (w - R), Math.cos(t), Math.sin(t)]); }
  const niveis = [];
  for (let k = 0; k <= 4; k++) { const t = -PI / 2 + k / 4 * PI / 2; niveis.push([R - b + b * Math.cos(t), -h + b + b * Math.sin(t), Math.cos(t), Math.sin(t)]); }
  for (let k = 0; k <= 4; k++) { const t = k / 4 * PI / 2; niveis.push([R - b + b * Math.cos(t), h - b + b * Math.sin(t), Math.cos(t), Math.sin(t)]); }
  const P = borda.length;
  for (const [d, z, nr, nz] of niveis) for (const [cx, cy, c, s] of borda) v.push(cx + d * c, cy + d * s, z, nr * c, nr * s, nz);
  for (let l = 0; l < niveis.length - 1; l++) for (let p = 0; p < P; p++) { const a = l * P + p, q = l * P + (p + 1) % P; i.push(a, q, a + P, q, q + P, a + P); }
  for (const [l, z] of [[0, -h], [niveis.length - 1, h]]) { const c = v.length / 6; v.push(0, 0, z, 0, 0, Math.sign(z)); for (let p = 0; p < P; p++) i.push(c, l * P + p, l * P + (p + 1) % P); }
  return {v: new Float32Array(v), i: new Uint32Array(i)};
}

// ---------- shaders ----------
const VS = `#version 300 es
layout(location=0) in vec3 p; layout(location=1) in vec3 n;
uniform mat4 M, VP; centroid out vec3 vL, vNL, vW, vN, vRad;
void main(){ vL=p; vNL=n; vec4 w=M*vec4(p,1.); vW=w.xyz; vN=mat3(M)*n; vRad=mat3(M)*vec3(p.xy,0.); gl_Position=VP*w; }`;
const FS = `#version 300 es
precision highp float;
centroid in vec3 vL, vNL, vW, vN, vRad; out vec4 cor;
uniform vec3 olho; uniform int mat; uniform float lit, tomMetal, opaco;
uniform mat3 R[5]; uniform vec4 G[5];      // altura z, meia largura
uniform vec2 pulso;                         // moldura acesa (0 no centro, 1 na borda), força
uniform vec4 borda;                         // cabeça da luz (0 a 1, de um canto ao oposto), sentido, força, cauda
uniform float larg;                         // meia largura da lâmina
const vec3 AZUL=vec3(.04,.36,1.), GELO=vec3(.62,.82,1.);
float faixa(vec3 d, vec3 f, vec3 cima, vec2 t, float s){ float k=dot(d,f); if(k<=.02) return 0.; vec3 x=normalize(cross(cima,f)), y=cross(f,x);
  vec2 q=vec2(dot(d,x),dot(d,y))/k; vec2 e=smoothstep(t+s,t-s,abs(q)); return e.x*e.y; }
// Estúdio escuro: uma janela grande à direita, um filete azul à esquerda e um teto fraco.
vec3 estudio(vec3 d, float s){
  vec3 c=vec3(.010,.013,.020)*(1.+.9*d.y);
  c+=vec3(1.,.97,.94)*3.9*faixa(d,normalize(vec3(.86,.42,.30)),vec3(0,1,0),vec2(.20,.95),s);
  c+=vec3(.80,.89,1.)*1.0*faixa(d,normalize(vec3(.35,.92,-.10)),vec3(0,0,1),vec2(.75,.16),s);
  c+=vec3(.10,.42,1.)*2.3*faixa(d,normalize(vec3(-.93,.10,.16)),vec3(0,1,0),vec2(.055,1.1),s*.7);
  c+=vec3(.55,.68,.9)*.30*faixa(d,normalize(vec3(-.1,.25,1.)),vec3(0,1,0),vec2(.9,.5),s+.35);
  return c; }
// O quanto outra parte da peça tapa o caminho (sombra e reflexo de contato, calculados sem textura).
float tapa(vec3 o, vec3 d, float s){ float m=0.;
  for(int i=0;i<5;i++){ if(G[i].x==0.&&G[i].y==0.) continue; vec3 a=o*R[i], v=d*R[i];
    if(abs(v.z)<1e-4) continue; float t=(G[i].x-a.z)/v.z; if(t<.05) continue; vec2 q=abs(a.xy+v.xy*t); float w=.02+s*t*.6; m=max(m,smoothstep(G[i].y+w,G[i].y-w,max(q.x,q.y))); }
  return m; }
float risco(float x, float larg, float px){ return smoothstep(larg+px,larg-px*.2,abs(x)); }
void main(){
  vec3 V=normalize(olho-vW), N=normalize(vN); if(dot(N,V)<0.) N=-N;
  float px=length(fwidth(vL))*.6, rug=.17, met=tomMetal; vec3 emite=vec3(0.); float sulco=0.;
  if(mat==0){
    if(vNL.z>.7){                                           // face de cima: molduras finas gravadas, que acendem do centro para fora
      float q=max(abs(vL.x),abs(vL.y))/larg, a=min(min(abs(q-.80),abs(q-.52)),abs(q-.24))*larg; sulco=risco(a,.0035,px); rug=.20;
      float onda=abs(q-pulso.x); emite+=(AZUL*1.6+GELO)*pulso.y*risco(a,.005,px)*exp(-onda*onda*60.); }
    // a luz sai de um canto, corre pelos dois lados e se encontra no canto oposto
    vec2 b=abs(vL.xy)-(larg-.16); float sd=min(max(b.x,b.y),0.)+length(max(b,0.))-.16;
    float s=(vL.x+vL.y)/(4.*larg)+.5; if(borda.y>.5) s=1.-s; float at=borda.x-s, k=smoothstep(0.,.035,at)*smoothstep(borda.w,0.,at)*borda.z;
    float fio=smoothstep(-.026-px,-.006,sd)*smoothstep(-.5,.2,vNL.z);
    emite+=(AZUL*2.6+GELO*2.4*k)*k*fio+AZUL*.75*k*exp(sd*15.)*step(.7,vNL.z)+AZUL*.5*k*step(vNL.z,.2)*fio;
  }
  rug=min(.7,rug+sulco*.35+length(fwidth(N))*.55);   // aresta fina na distância: reflexo mais aberto, sem pontilhar
  vec3 D=reflect(-V,N); float fr=pow(1.-max(dot(N,V),0.),5.);
  vec3 F=mix(vec3(.30,.33,.38)*met,vec3(1.),fr*.75);
  float oc=tapa(vW+N*.01,D,rug);
  vec3 amb=estudio(D,rug);
  vec3 luz=amb*(1.-oc*.93)+vec3(.016,.022,.034)*oc;
  vec3 L=normalize(vec3(.86,.42,.30)); luz+=vec3(.05,.053,.06)*max(dot(N,L),0.)*(1.-tapa(vW+N*.01,L,.06));
  vec3 c=luz*F*(1.-sulco*.62)+emite;
  if(mat==2){ float f=max(dot(N,V),0.); c=mix(c*1.5,(AZUL*1.3+GELO*3.0*pow(f,1.6)),lit); }
  c*=1.12; c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14); c=pow(clamp(c,0.,1.),vec3(1./2.2));
  c+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.;
  cor=vec4(max(c,0.)*opaco,opaco); }`;
// Halo: um quadro virado para a câmera, somado por cima dos pontos de luz.
const VH = `#version 300 es
uniform mat4 V, P; uniform vec4 c; out vec2 q; void main(){ q=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.; vec4 e=V*vec4(c.xyz,1.); e.xy+=q*c.w; gl_Position=P*e; }`;
const FH = `#version 300 es
precision highp float; in vec2 q; uniform vec4 k; out vec4 cor;
void main(){ float r=length(q), a=pow(max(1.-r,0.),2.6)*k.a; a+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.*step(r,1.); cor=vec4(k.rgb*a,a*.35); }`;

// ---------- movimento ----------
const LARG = 1.18, VAO = .46, CANTO = .92;
const ENTRA = .24, CICLO = 9, INICIO = 3, PASSO = 1.9, LUZ = 2.2; // segundos
// 0 = separadas, 1 = juntas: junta em 2,2 s, segura, separa em 2,5 s e fica aberta até o próximo ciclo
const junta = (t, i) => { const u = t - INICIO - i * .09; if (u < 0) return 0; const f = u % CICLO; return f < 2.2 ? io(f / 2.2) : f < 2.8 ? 1 : 1 - mola((f - 2.8) / 2.5); };

export function criarPeca(cv, {maxDpr = 1.75} = {}) {
  const gl = cv.getContext("webgl2", {antialias: true, alpha: true, premultipliedAlpha: true, powerPreference: "low-power", preserveDrawingBuffer: /[?&]gravar/.test(location.search)});
  if (!gl) return null;
  const prog = (vs, fs) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(h)); gl.attachShader(p, h); } gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const u = {}; for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) { const x = gl.getActiveUniform(p, i).name.replace("[0]", ""); u[x] = gl.getUniformLocation(p, x); } return {p, u}; };
  const S = prog(VS, FS), Hh = prog(VH, FH), vazio = gl.createVertexArray();
  const malha = m => { const vao = gl.createVertexArray(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, m.v, gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 24, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 24, 12);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, m.i, gl.STATIC_DRAW); return {vao, n: m.i.length}; };
  const bola = malha(torno(perfilBola(1), 36)), pino = malha(torno(perfilPino(1, 1), 20));
  const placa = malha(lamina(LARG, .16, .045, .014));
  let W = 0, H = 0, escala = 1;
  const olho = [0, -.06, 9.9], V = mover(-olho[0], -olho[1], -olho[2]);
  const G = new Float32Array(20), RR = new Float32Array(45);
  const r3 = (m, k) => { for (let c = 0; c < 3; c++) for (let r = 0; r < 3; r++) RR[k * 9 + c * 3 + r] = m[c * 4 + r]; };

  function medir() { const b = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, maxDpr) * escala; W = Math.max(1, Math.round(b.width * d)); H = Math.max(1, Math.round(b.height * d)); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } }

  // t em segundos; mx e my de -1 a 1 (ponteiro já com mola)
  function desenhar(t, mx = 0, my = 0) {
    medir(); gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const P = persp(28 * PI / 180, W / H, .1, 40), VP = mul(P, V), lote = [], halos = [];
    G.fill(0); RR.fill(0);
    const base = mul(gx(-1.02 + my * .16), gz(.785 + mx * .30 + .06 * Math.sin(t * .3))), Z = [], B = Array.from({length: 5}, () => [-9, 0, 0, 1]), pontos = [];
    for (let i = 0; i < 5; i++) Z.push((i - 2) * VAO * (1 - .54 * junta(t, i)) + .020 * Math.sin(t * .95 + i * 1.15) + .8 * (1 - mola(lim((t - .2 - i * ENTRA) / 1.15))));
    // duas luzes, meio ciclo uma atrás da outra: percorrem a borda de uma lâmina e sobem pelo pino para a de cima
    for (const atraso of [0, PASSO * 2.5]) { const u = t - LUZ - atraso; if (u < 0) continue;
      const i = Math.floor(u / PASSO) % 5, f = (u / PASSO) % 1, volta = i % 2, cauda = .5;
      B[i] = [io(lim(f / .92)) * (1 + cauda), volta, 1, cauda];
      if (i < 4 && f > .5) { const g = lim((f - .5) / .5), c = volta ? -CANTO : CANTO; pontos.push([c, c, Z[i] + (Z[i + 1] - Z[i]) * io(g), Math.min(1, g * 7)]); } }
    // nos pinos dos lados, um ponto sobe de baixo até em cima
    for (const [x, y, o] of [[-CANTO, CANTO, .3], [CANTO, -CANTO, .8]]) { const u = t - LUZ + .4 - o * 3.8; if (u < 0) continue; const f = (u / 3.8) % 1; pontos.push([x, y, Z[0] + (Z[4] - Z[0]) * io(f), Math.min(1, f * 9, (1 - f) * 9)]); }
    for (let i = 0; i < 5; i++) { const u = t - .2 - i * ENTRA, e = mola(lim(u / 1.15)), v = t - 1.9 - i * .42, f = (v / 3.6) % 1;
      const M = mul(mover(mx * .034 * (i - 2), 0, 0), mul(base, mul(mul(gx(.010 * Math.sin(t * .8 + i * 1.7)), gy(.010 * Math.cos(t * .7 + i * 1.3))), mul(mover(0, 0, Z[i]), gz(.30 * (1 - e))))));
      r3(M, i); G[i * 4] = Math.abs(Z[i]) < 1e-4 ? 1e-4 : Z[i]; G[i * 4 + 1] = u > 0 ? LARG : -9;
      if (u > 0) lote.push({mat: 0, malha: placa, M, tom: i % 2 ? 1.0 : 1.3, pulso: v > 0 ? [f * 1.5, 1 - f] : [-9, 0], borda: B[i], opaco: io(lim(u / .5))}); }
    const cresce = io(lim((t - 1.5) / .9)), alto = (Z[4] - Z[0]) * cresce / 2;
    if (alto > .01) for (const [x, y] of [[1, 1], [-1, 1], [-1, -1], [1, -1]]) lote.push({mat: 3, malha: pino, M: mul(base, mul(mover(x * CANTO, y * CANTO, Z[0] + alto), new Float32Array([.012,0,0,0, 0,.012,0,0, 0,0,alto,0, 0,0,0,1]))), tom: 1.6});
    for (const [x, y, z, l] of pontos) { const T = .034 * (.4 + .6 * l), m = mul(base, mover(x, y, z)); lote.push({mat: 2, malha: bola, M: mul(m, new Float32Array([T,0,0,0, 0,T,0,0, 0,0,T,0, 0,0,0,1])), lit: l, tom: 1}); halos.push([m[12], m[13], m[14], .42, .10, .42, 1, .7 * l]); }
    gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.useProgram(S.p); const u = S.u;
    gl.uniformMatrix4fv(u.VP, false, VP); gl.uniform3fv(u.olho, olho); gl.uniformMatrix3fv(u.R, false, RR); gl.uniform4fv(u.G, G); gl.uniform1f(u.larg, LARG);
    for (const o of lote) { gl.uniformMatrix4fv(u.M, false, o.M); gl.uniform1i(u.mat, o.mat); gl.uniform1f(u.lit, o.lit || 0); gl.uniform1f(u.tomMetal, o.tom || 1); gl.uniform2fv(u.pulso, o.pulso || [-9, 0]); gl.uniform4fv(u.borda, o.borda || [-9, 0, 0, 1]); gl.uniform1f(u.opaco, o.opaco ?? 1); gl.bindVertexArray(o.malha.vao); gl.drawElements(gl.TRIANGLES, o.malha.n, gl.UNSIGNED_INT, 0); }
    gl.useProgram(Hh.p); gl.bindVertexArray(vazio); gl.blendFunc(gl.ONE, gl.ONE); gl.depthMask(false);
    gl.uniformMatrix4fv(Hh.u.V, false, V); gl.uniformMatrix4fv(Hh.u.P, false, P);
    for (const [x, y, z, r, ...k] of halos) { const f = .09; gl.uniform4f(Hh.u.c, x * (1 - f), y * (1 - f), z + (olho[2] - z) * f, r); gl.uniform4f(Hh.u.k, k[0], k[1], k[2], k[3]); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
    gl.depthMask(true);
  }
  return {desenhar, reduzir() { escala = Math.max(.6, escala * .8); }, get escala() { return escala; }};
}
