// Positions are in CSS pixels, with a downward y axis like pointer events.
const vertex = `
attribute vec2 uv;
uniform vec2 size, center, viewport, axis, rotation;
uniform float peel, lift, settle;
varying mediump vec2 tex;
varying mediump vec3 light;
void main() {
  tex = uv;
  vec2 p = (uv - .5) * size;
  float span = dot(abs(axis), size);
  float along = .5 + dot(p, axis) / span;
  float bend = max(peel - along, 0.) / .5;
  float crease = (1. - smoothstep(0., .085, abs(along - peel))) * lift;
  light = vec3(sin(min(bend * 2.6, 3.14159)) * .43, crease * .55, smoothstep(.6, .9, bend));
  p *= 1. + settle + .04 * lift + .02 * bend;
  p += axis * span * .14 * bend * bend;
  vec2 r = rotation;
  p = mat2(r.x,r.y,-r.y,r.x) * p + center;
  gl_Position = vec4((2. * p / viewport - 1.) * vec2(1.,-1.),0.,1.);
}`
const fragment = `
precision mediump float;
uniform sampler2D sticker;
uniform float sheen;
varying vec2 tex;
varying vec3 light;
void main() {
  vec4 ink = texture2D(sticker, tex);
  float shine = 1. - smoothstep(0., .16, abs(tex.x + .65 * tex.y - sheen));
  vec3 paper = mix(ink.rgb, vec3(.98, .98, .97), .30 * light.z);
  vec3 rgb = paper * (1. - light.y) + light.x + .055 * shine;
  gl_FragColor = vec4(rgb, ink.a);
}`

function renderer() {
  const canvas = document.createElement('canvas')
  const gl = canvas.getContext('webgl', {premultipliedAlpha:false, depth:false})
  if (!gl) return null
  const program = gl.createProgram()
  for (const [type, source] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]) {
    const shader = gl.createShader(type)
    gl.shaderSource(shader,source)
    gl.compileShader(shader)
    gl.attachShader(program,shader)
    gl.deleteShader(shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program,gl.LINK_STATUS)) return null
  gl.useProgram(program)
  const grid = []
  for (let y=0; y<24; y++) for (let x=0; x<24; x++) {
    for (const [i,j] of [[0,0],[1,0],[0,1],[0,1],[1,0],[1,1]]) grid.push((x+i)/24,(y+j)/24)
  }
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(grid),gl.STATIC_DRAW)
  const uv = gl.getAttribLocation(program,'uv')
  gl.enableVertexAttribArray(uv)
  gl.vertexAttribPointer(uv,2,gl.FLOAT,false,0,0)
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)
  for (const wrap of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])
    gl.texParameteri(gl.TEXTURE_2D,wrap,gl.CLAMP_TO_EDGE)
  const u = {}
  for (const name of ['size','center','viewport','axis','rotation','peel','lift','settle','sheen'])
    u[name] = gl.getUniformLocation(program,name)
  canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:51'
  canvas.hidden = true
  canvas.setAttribute('aria-hidden','true')
  document.body.append(canvas)
  return {
    canvas,
    bind(img,dx,dy,angle) {
      const c = Math.cos(angle), s = Math.sin(angle)
      const length = Math.hypot(dx,dy)
      gl.uniform2f(u.axis,length ? (dx*c+dy*s)/length : 0,length ? (dy*c-dx*s)/length : 1)
      gl.uniform2f(u.rotation,c,s)
      gl.uniform2f(u.size,img.offsetWidth,img.offsetHeight)
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img)
      return gl.getError() === gl.NO_ERROR && !gl.isContextLost()
    },
    draw(x,y,lift,release,tilt) {
      if (gl.isContextLost()) return false
      const w = document.documentElement.clientWidth, h = innerHeight
      const ratio = Math.min(devicePixelRatio,2)
      if (canvas.width !== Math.round(w*ratio) || canvas.height !== Math.round(h*ratio)) {
        canvas.width = Math.round(w*ratio)
        canvas.height = Math.round(h*ratio)
        gl.viewport(0,0,canvas.width,canvas.height)
      }
      gl.uniform2f(u.viewport,w,h)
      gl.uniform2f(u.center,x,y)
      gl.uniform1f(u.peel,.8*lift)
      gl.uniform1f(u.lift,lift)
      gl.uniform1f(u.settle,.02*Math.sin(Math.PI*release))
      gl.uniform1f(u.sheen,-.3+lift*(1.1+tilt/40))
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.drawArrays(gl.TRIANGLES,0,grid.length/2)
      return true
    }
  }
}

let shared, active
const flaps = new Map()
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const clamp = v => Math.max(-26,Math.min(26,v))
const ease = t => 1 - (1-Math.min(1,Math.max(t,0)))**3
const tiltAt = (x,y,lift) => 'rotateX('+x*lift+'deg) rotateY('+y*lift+'deg)'

export function grab(pin,event) {
  active?.cancel()
  const img = pin.querySelector('img')
  const swing = img.parentElement
  flaps.get(swing)?.cancel()
  pin.classList.add('grabbing')
  const rect = pin.getBoundingClientRect()
  let surface, cancelled = false
  if (!reduced.matches && img.naturalWidth) {
    try {
      if (shared === undefined) shared = renderer()
      if (shared?.bind(img,rect.left+rect.width/2-event.clientX,rect.top+rect.height/2-event.clientY,pin.angle*Math.PI/180))
        surface = shared
    } catch { /* The DOM sticker remains usable if texture upload fails. */ }
  }
  const start = performance.now()
  let frame, end, height = 0, previous = event, last = start
  let vx = 0, vy = 0, rx = 0, ry = 0
  function restore() {
    if (surface) surface.canvas.hidden = true
    img.style.visibility = ''
    surface = null
  }
  function cancel() {
    if (cancelled) return
    cancelled = true
    cancelAnimationFrame(frame)
    restore()
    swing.style.transform = ''
    pin.classList.remove('grabbing')
    active = null
  }
  function render(now) {
    const release = end == null ? 0 : ease((now-end)/260)
    if (!pin.isConnected || reduced.matches || pin.classList.contains('peeled')) return cancel()
    if (release >= 1) {
      const flap = swing.animate([10,-6,3,0].map(angle => ({
        transformOrigin: 'top center',
        transform: 'perspective(600px) rotateX('+angle+'deg)'
      })), {duration:520, easing:'ease-out'})
      flaps.set(swing,flap)
      flap.onfinish = flap.oncancel = () => {
        if (flaps.get(swing) === flap) flaps.delete(swing)
      }
      return cancel()
    }
    if (end == null) height = ease((now-start)/180)
    const lift = height*(1-release)
    const smoothing = 1-Math.exp(-Math.max(0,now-last)/65)
    last = now
    rx += (-vy-rx)*smoothing
    ry += (vx-ry)*smoothing
    vx *= 1-smoothing
    vy *= 1-smoothing
    const tilt = tiltAt(rx,ry,lift)
    if (surface) {
      const b = pin.getBoundingClientRect()
      const x = b.left+b.width/2, y = b.top+b.height/2
      if (surface.draw(x,y,lift,release,ry-rx)) {
        const canvas = surface.canvas
        canvas.style.transformOrigin = x+'px '+y+'px'
        canvas.style.transform = 'perspective(850px) '+tilt
        canvas.style.filter = 'drop-shadow(0 '+(1+13*lift)+'px '+(2+14*lift)+'px rgba(0,0,0,.28))'
        canvas.hidden = false
        img.style.visibility = 'hidden'
      } else restore()
    }
    if (!surface) swing.style.transform = 'perspective(600px) '+tilt+' scale('+(1+.04*lift)+')'
    frame = requestAnimationFrame(render)
  }
  if (!reduced.matches) render(start)
  active = {
    cancel,
    move(e) {
      if (cancelled || end != null) return
      const dt = Math.max(4,e.timeStamp-previous.timeStamp)
      vx = clamp((e.clientX-previous.clientX)*18/dt)
      vy = clamp((e.clientY-previous.clientY)*18/dt)
      previous = e
      // Reduced motion follows the hand directly, without an idle frame loop.
      if (reduced.matches) swing.style.transform = 'perspective(600px) '+tiltAt(-vy,vx,.5)+' scale(1.02)'
    },
    release() {
      if (cancelled) return
      end = performance.now()
      vx = vy = 0
      if (reduced.matches || !height) cancel()
    }
  }
  return active
}
reduced.addEventListener('change',()=>{
  active?.cancel()
  for (const flap of flaps.values()) flap.cancel()
})
