// Terra do contato, em WebGL2 puro: um quadro só, sem malha. A superfície é imagem de satélite: o dia (Suomi NPP, com as
// nuvens de um dia inteiro) e, no lado da noite, as luzes das cidades. Os mapas trazem só a faixa de 50° N a 40° S, a que aparece.
const VS = `#version 300 es
void main(){ gl_Position=vec4(vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.,0.,1.); }`;
const FS = `#version 300 es
precision highp float; out vec4 cor;
uniform vec2 res, c; uniform vec4 texto; uniform float R, d, giro, sobe; uniform sampler2D dia, noite;
const float TAU=6.2831853, NORTE=.8726646, FAIXA=1.5707963; const vec3 SOL=normalize(vec3(-.36,.74,-.74)), CEU=vec3(.16,.42,1.);
void main(){
  vec2 p=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y), q=(p-c)/R; float r=length(q), alto=(r-1.)*R/d; // altura em px de tela acima da borda
  float pe=smoothstep(0.,.24,1.-p.y/res.y), dentro=1.-smoothstep(-.75,.75,alto*d);
  vec3 b=vec3(q.x,-q.y,0.)/max(r,1e-4); float claro=smoothstep(.02,.66,dot(b,SOL)); vec3 s=vec3(0.);
  float h=max(alto,0.); vec3 ar=mix(CEU,vec3(.72,.88,1.),exp(-h/3.5))*(exp(-h/3.2)*.95+exp(-h/13.)*.30+exp(-h/52.)*.085)*claro*smoothstep(0.,60.,p.y/d);
  // Superfície: calculada também um fio além da borda, para as derivadas não quebrarem.
  float k=min(r,.99995); vec3 n=vec3(b.xy*k,sqrt(max(1.-k*k,0.)));
  vec3 polo=normalize(vec3(.15,.70,-.70)), X=normalize(cross(polo,vec3(0,0,1))), Z=cross(X,polo);
  float lat=asin(clamp(dot(n,polo),-1.,1.)), lon=atan(dot(n,X),dot(n,Z))+giro;
  vec2 uv=vec2(lon/TAU+.5,(NORTE-lat)/FAIXA), dx=dFdx(uv), dy=dFdy(uv); dx.x-=round(dx.x); dy.x-=round(dy.x);
  vec3 D=pow(textureGrad(dia,uv,dx,dy).rgb,vec3(2.2)), L=pow(textureGrad(noite,uv,dx,dy).rgb,vec3(2.2));
  float mu=dot(n,SOL), sol=smoothstep(-.07,.60,mu), nuvem=smoothstep(.10,.55,min(D.r,min(D.g,D.b)));
  // Saturar passa do zero no vermelho do mar, e pow de número negativo não existe: no iPhone virava mancha verde-água.
  D=max(mix(vec3(dot(D,vec3(.3,.55,.15))),D,1.18),0.);
  vec3 poente=mix(vec3(1.,.62,.38),vec3(1.),smoothstep(-.02,.34,mu));
  s=pow(D,vec3(1.18))*poente*sol*1.5; vec2 e=(p-texto.xy)/texto.zw; float sombra=1.-.74*(1.-smoothstep(.45,1.35,length(e))); // atrás do texto e dos botões
  s*=sombra;
  float cidade=max(0.,dot(L,vec3(.55,.40,.05))-.035); s+=vec3(1.,.72,.40)*cidade*4.2*(1.-.55*nuvem)*(1.-smoothstep(-.10,.16,mu))*mix(1.,sombra,.8);
  s+=D*vec3(.30,.48,.85)*.035*sombra; // luar
  float veu=pow(max(1.-n.z,0.),2.6); s+=CEU*veu*.80*claro+vec3(.62,.82,1.)*pow(max(1.-n.z,0.),9.)*.75*claro;
  s=pow(max(s,0.)/(1.+max(s,0.)*.42),vec3(1./2.2)); ar=pow(max(ar,0.),vec3(1./1.35));
  vec3 f=mix(ar,s,dentro)*sobe*pe; f+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.;
  f=clamp(f,0.,1.); cor=vec4(f,max(max(f.r,max(f.g,f.b)),dentro*sobe*pe)); }`;
const lim = x => Math.max(0, Math.min(1, x));
const VOLTA = 210, LONGE = -.30; // segundos por volta; longitude do centro quando a seção aparece, em radianos

// Baixa em AVIF e, se o navegador não abrir, em WebP.
async function imagem(url) {
  for (const tipo of ["avif", "webp"]) { const i = new Image(); i.src = `${url}.${tipo}`; try { await i.decode(); return i; } catch { /* tenta o próximo formato */ } }
  throw new Error("mapa da Terra não abriu: " + url);
}

export function criarPlaneta(cv, {maxDpr = 1.5, leve = false, base = ""} = {}) {
  const gl = cv.getContext("webgl2", {antialias: false, alpha: true, premultipliedAlpha: true, powerPreference: "low-power"});
  if (!gl) return null;
  const p = gl.createProgram();
  for (const [tipo, fonte] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const h = gl.createShader(tipo); gl.shaderSource(h, fonte); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(h)); gl.attachShader(p, h); }
  gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
  const u = n => gl.getUniformLocation(p, n), U = {res: u("res"), c: u("c"), R: u("R"), d: u("d"), giro: u("giro"), sobe: u("sobe"), texto: u("texto")};
  gl.bindVertexArray(gl.createVertexArray()); gl.useProgram(p); gl.uniform1i(u("dia"), 0); gl.uniform1i(u("noite"), 1); let escala = 1;
  const fino = gl.getExtension("EXT_texture_filter_anisotropic");
  async function carregar() {
    const grande = !leve && gl.getParameter(gl.MAX_TEXTURE_SIZE) >= 6144;
    const mapas = await Promise.all([imagem(`${base}/images/terra/terra-dia-${grande ? 6144 : 3072}`), imagem(`${base}/images/terra/terra-noite-${grande ? 4096 : 2048}`)]);
    mapas.forEach((img, i) => {
      gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB8, gl.RGB, gl.UNSIGNED_BYTE, img); gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      if (fino) gl.texParameterf(gl.TEXTURE_2D, fino.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, gl.getParameter(fino.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
    });
  }
  // t: segundos desde que a seção apareceu; topo e raio: do arco em CSS, em px. parado: estado final, sem subida.
  // caixa: centro e meias medidas do bloco de texto, em px de CSS dentro do canvas.
  function desenhar(t, topo, raio, caixa, parado = false) {
    const w = cv.clientWidth, h = cv.clientHeight, d = Math.min(devicePixelRatio || 1, maxDpr, Math.sqrt(1.7e6 / Math.max(1, w * h))) * escala, W = Math.round(w * d), H = Math.round(h * d);
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    const sobe = parado ? 1 : 1 - Math.pow(1 - lim(t / 2.4), 4);
    gl.viewport(0, 0, W, H); gl.uniform2f(U.res, W, H); gl.uniform2f(U.c, W / 2, (topo + raio + (1 - sobe) * 96) * d); gl.uniform1f(U.R, raio * d); gl.uniform1f(U.d, d); gl.uniform4f(U.texto, ...caixa.map(x => x * d));
    gl.uniform1f(U.giro, LONGE - (t % VOLTA) / VOLTA * 2 * Math.PI); gl.uniform1f(U.sobe, sobe); gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  return {carregar, desenhar, reduzir() { escala = Math.max(.6, escala * .8); }, get escala() { return escala; }};
}
