/* "Ek Boond" loader: boond → ripple se naam → paani bharta hai → doosri boond se site khulti hai */
const DEF = { brand: 'ZARRAR', speed: 1 }          // speed 1 = ~4.5s
const T = { hit1: .5, fill: .6, full: 3.2, gate: 2.95, drop2: 3.25, hit2: 3.65, end: 4.5 }
const clamp = (x) => Math.min(1, Math.max(0, x))
const smooth = (x) => x * x * (3 - 2 * x)

const VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'
const FS = `precision highp float;
uniform sampler2D tex;uniform vec2 res,box,hole;uniform float t,level,first,exitP,calm;uniform vec4 R[8];uniform vec3 drop;
float caustic(vec2 p){vec2 i=p;float c=0.;for(int n=1;n<4;n++){float f=float(n);
 i=p+vec2(cos(t*.7/f-i.x)+sin(t*.7/f+i.y),sin(t*.9/f-i.y)+cos(t*.6/f+i.x));
 c+=1./length(vec2(p.x/(sin(i.x+t)+1.6),p.y/(cos(i.y+t)+1.6)));}return clamp(pow(c/9.,3.),0.,1.);}
void main(){
 vec2 p=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y)/res.y;float px=1.5/res.y,asp=res.x/res.y;
 vec2 disp=vec2(0.);float h=0.;
 for(int i=0;i<8;i++){vec4 r=R[i];float age=t-r.z;if(r.w<=0.||age<0.)continue;
  vec2 d=p-r.xy;float l=length(d)+1e-4,x=l-age*.62;
  float w=sin(x*75.)*exp(-x*x*260.)*exp(-age*1.9)*r.w*calm;disp+=d/l*w;h+=w;}
 vec2 c=p-hole;float d=length(c)+.009*sin(atan(c.y,c.x)*6.+t*7.)*calm*sin(exitP*3.14);
 float Rr=exitP*(length(vec2(asp,1.))+.1);
 float edge=step(.001,exitP)*exp(-pow((d-Rr)*16.,2.));
 vec2 q=p+disp*.035-c/(length(c)+1e-4)*edge*.07;
 float wave=(sin(q.x*11.+t*3.4)+.5*sin(q.x*23.-t*4.7))*.008*calm*(1.-level*.6);
 float base=mix(box.y+.035,box.x-.035,level);
 float s=base+wave+h*.02,s2=base-.022-wave*1.3;
 float under=smoothstep(s-px,s+px,q.y),back=smoothstep(s2-px,s2+px,q.y);
 q+=vec2(sin(q.y*55.+t*3.),cos(q.x*40.+t*2.6))*.0022*under*calm;
 vec4 m=texture2D(tex,q/vec2(asp,1.));
 float show=smoothstep(0.,.12,first-length((p-hole)*vec2(.8,1.)));
 vec3 col=vec3(.027)+vec3(.9,.07,.11)*abs(h)*.22+vec3(1.)*max(h,0.)*.09;
 col+=m.g*show*(.3+abs(h));
 col=mix(col,vec3(.36,.02,.06),m.r*back*.85);
 float depth=clamp((q.y-s)/(box.y-box.x),0.,1.);
 vec3 water=mix(vec3(.98,.11,.16),vec3(.52,.01,.06),depth)+caustic(q*16.)*vec3(.55,.3,.28);
 vec2 g=vec2(q.x*38.,(q.y+t*.11)*38.),id=floor(g);
 float n=fract(sin(dot(id,vec2(12.9898,78.233)))*43758.5);
 water+=step(.9,n)*smoothstep(.06,0.,abs(length(fract(g)-.5)-.2*n))*.45;
 col=mix(col,water,m.r*under);
 col+=vec3(1.,.75,.75)*m.r*exp(-abs(q.y-s)*260.)*.9;
 vec2 k=p-drop.xy;k.y*=k.y<0.?.3:1.;float dl=length(k);
 col=mix(col,vec3(.95,.09,.14),drop.z*smoothstep(.014+px,.014-px,dl));
 col+=drop.z*smoothstep(.006,0.,length(p-drop.xy+vec2(.004)));
 float a=exitP>0.?smoothstep(Rr-px,Rr+px,d):1.;
 float rim=step(.001,exitP)*(exp(-pow((d-Rr)*90.,2.))+.35*exp(-pow((d-Rr-.07)*120.,2.)))*(1.-exitP*exitP);
 vec3 rc=mix(vec3(.9,.07,.11),vec3(1.),rim*.6)*rim;
 gl_FragColor=vec4(col*a+rc,clamp(a+rim,0.,1.));}`

export function createLoader(root, cfg = {}, onDone) {
  const C = { ...DEF, ...cfg }, html = document.documentElement
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  const num = root.querySelector('[data-n]'), hud = num.parentNode
  const cv = document.createElement('canvas'), ink = document.createElement('canvas')
  const gl = cv.getContext('webgl', { premultipliedAlpha: true, antialias: false })
  let raf = 0, timer = 0, dead = false, t = 0, last = 0, moved = 0, ri = 2, hit = 0
  let loaded = document.readyState === 'complete', box = [.4, .6]
  const rip = new Float32Array(32), U = {}
  const onLoad = () => { loaded = true }
  addEventListener('load', onLoad)
  const giveUp = setTimeout(onLoad, 8000) // slow network par atke nahi

  const finish = () => {
    if (dead) return
    cancelAnimationFrame(raf); root.hidden = true
    html.classList.remove('is-loading'); html.classList.add('site-in')
    document.dispatchEvent(new CustomEvent('loader:done')); onDone?.()
  }
  const ripple = (x, y, amp, i) => rip.set([x, y, t, amp], (i ?? (ri = ri > 6 ? 2 : ri + 1)) * 4)

  function size() {
    const d = Math.min(devicePixelRatio || 1, 1.5)
    const W = (cv.width = ink.width = Math.round(innerWidth * d)), H = (cv.height = ink.height = Math.round(innerHeight * d))
    const x = ink.getContext('2d')
    x.fillStyle = '#000'; x.fillRect(0, 0, W, H)
    x.font = '100px Anton, Impact, sans-serif'
    const m = x.measureText(C.brand)
    const fs = Math.min((W * .88 / m.width) * 100, H * .42)
    x.font = `${fs}px Anton, Impact, sans-serif`; x.textAlign = 'center'
    const asc = x.measureText(C.brand).actualBoundingBoxAscent, y = (H + asc) / 2
    x.globalCompositeOperation = 'lighter'
    x.fillStyle = '#f00'; x.fillText(C.brand, W / 2, y)
    x.strokeStyle = '#0f0'; x.lineWidth = 1.4 * d; x.strokeText(C.brand, W / 2, y)
    box = [(y - asc) / H, y / H]
    gl.viewport(0, 0, W, H)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, ink)
  }

  function init() {
    const p = gl.createProgram()
    for (const [type, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) {
      const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(p, s)
    }
    gl.linkProgram(p)
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return false
    gl.useProgram(p)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
    for (const k of ['WRAP_S', 'WRAP_T']) gl.texParameteri(gl.TEXTURE_2D, gl['TEXTURE_' + k], gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    for (const n of ['res', 'box', 'hole', 't', 'level', 'first', 'exitP', 'calm', 'R', 'drop']) U[n] = gl.getUniformLocation(p, n)
    return true
  }

  function frame(now) {
    raf = requestAnimationFrame(frame)
    const dt = Math.min(.05, (now - last) / 1000 || 0); last = now
    t += dt * C.speed
    if (!loaded && t > T.gate) t = T.gate
    const asp = cv.width / cv.height, mid = asp / 2
    const level = smooth(clamp((t - T.fill) / (T.full - T.fill)))
    num.textContent = Math.round(level * 100)
    if (hit === 0 && t >= T.hit1) { hit = 1; ripple(mid, .5, 1.4, 0) }
    if (hit === 1 && t >= T.hit2) { hit = 2; ripple(mid, .5, 2.2, 1); html.classList.add('site-in'); hud.style.opacity = 0 }
    const second = t > T.drop2
    const u = second ? (t - T.drop2) / (T.hit2 - T.drop2) : t / T.hit1
    const out = clamp((t - T.hit2) / (T.end - T.hit2))
    gl.uniform2f(U.res, cv.width, cv.height)
    gl.uniform2f(U.box, box[0], box[1])
    gl.uniform2f(U.hole, mid, .5)
    gl.uniform3f(U.drop, mid, -.05 + .55 * u * u, !reduce && u < 1 ? 1 : 0)
    gl.uniform1f(U.t, t); gl.uniform1f(U.level, level)
    gl.uniform1f(U.first, Math.max(0, t - T.hit1) * 1.8)
    gl.uniform1f(U.exitP, reduce ? 0 : Math.pow(out, 1.7))
    gl.uniform1f(U.calm, reduce ? 0 : 1)
    gl.uniform4fv(U.R, rip)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
    root.classList.add('gl')
    if (reduce) root.style.opacity = 1 - out
    if (t >= T.end) finish()
  }

  const onMove = (e) => {
    if (e.timeStamp - moved < 110 && e.type === 'pointermove') return
    moved = e.timeStamp
    ripple(e.clientX / innerHeight, e.clientY / innerHeight, e.type === 'pointerdown' ? 1 : .45)
  }

  const boot = () => {
    if (dead) return
    if (!gl || !init()) { timer = setTimeout(finish, 900); return }
    root.prepend(cv); size()
    addEventListener('resize', size)
    root.addEventListener('pointermove', onMove); root.addEventListener('pointerdown', onMove)
    raf = requestAnimationFrame(frame)
  }
  html.classList.remove('site-in'); html.classList.add('is-loading')
  document.fonts.load('100px Anton').then(boot, boot)

  return () => {
    dead = true; cancelAnimationFrame(raf); clearTimeout(timer); clearTimeout(giveUp); cv.remove()
    removeEventListener('load', onLoad); removeEventListener('resize', size)
    root.removeEventListener('pointermove', onMove); root.removeEventListener('pointerdown', onMove)
  }
}
