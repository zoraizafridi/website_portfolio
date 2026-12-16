// Compact single-pass port of MicroSlats ("swell" preset): same wave maths and slat shape,
// with a soft cursor glow in place of the fluid simulation.
import { useEffect, useRef } from 'react';
const frag = `#version 300 es
precision highp float;
uniform vec2 uSize, uMouse; uniform float uTime, uDpr, uIntro; out vec4 o;
void main(){
  vec2 p = vec2(gl_FragCoord.x, uSize.y*uDpr - gl_FragCoord.y)/uDpr;
  vec2 slat = vec2(10., 25.), pitch = slat + 3.;
  vec2 center = floor(p/pitch)*pitch + slat*.5;
  float v = clamp(center.y/uSize.y, 0., 1.);
  float horizon = mix(8., .5, .55), depth = (1.+horizon)/(v+horizon);
  vec2 w = vec2((center.x-uSize.x*.5)/uSize.y*depth, (depth-1.)*horizon*2.2)/1.5;
  float bend = .55*sin(dot(w,vec2(.23,.41))*.9+uTime*.13) + .3*sin(dot(w,vec2(-.37,.19))*1.4-uTime*.09);
  vec4 turn = vec4(0.,-.95,.78,1.62), len = vec4(2.6,1.7,1.12,.76), amp = vec4(1.,.75,.5,.3), shift = vec4(0.,2.3,4.1,1.1);
  float steep = .55*.45, h = 0., total = 0.;
  for(int i=0;i<4;i++){
    float a = radians(250.)+turn[i], k = 6.2831853/len[i];
    float t = k*dot(w,vec2(cos(a),sin(a))) - sqrt(9.81*k)*.35*uTime + shift[i] + bend*(.6+.3*float(i));
    h += amp[i]*(cos(t)+steep*cos(2.*t)); total += amp[i]*(1.+steep);
  }
  float level = clamp(.5+.5*h/(total*.85), 0., 1.), crest = smoothstep(.6,1.,level), glint = crest*crest*.7;
  float near = exp(-pow(distance(center,uMouse)/70., 2.));
  float light = (pow(level,1.25)+glint*.8)*mix(1., .45, pow(1.-v,1.4));
  light = max(clamp(light+near*.8,0.,1.), .045)*smoothstep(v-.35, v, uIntro*1.35);
  vec2 q = abs(mod(p,pitch)-slat*.5) - slat*.5 + 3.75;
  float d = length(max(q,0.)) + min(max(q.x,q.y),0.) - 3.75;
  vec3 col = mix(vec3(.118,.494,.627), vec3(.663,.894,.969), clamp(glint*1.4+near,0.,1.));
  o = vec4(mix(vec3(.043,.165,.239), col, clamp(.5-d*uDpr,0.,1.)*light), 1.);
}`;
export default function MicroSlats() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current, gl = c.getContext('webgl2');
    if (!gl) return;
    const prog = gl.createProgram();
    [[gl.VERTEX_SHADER, '#version 300 es\nvoid main(){gl_Position=vec4(vec2(gl_VertexID==1?3:-1,gl_VertexID==2?3:-1),0,1);}'], [gl.FRAGMENT_SHADER, frag]].forEach(([type, src]) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(prog, s); });
    gl.linkProgram(prog); gl.useProgram(prog);
    const u = n => gl.getUniformLocation(prog, n);
    const [size, mouse, time, dpr, intro] = ['uSize', 'uMouse', 'uTime', 'uDpr', 'uIntro'].map(u);
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf, m = [-999, -999];
    const start = performance.now();
    const move = e => { const r = c.getBoundingClientRect(); m = [e.clientX - r.left, e.clientY - r.top]; };
    const draw = now => {
      const d = Math.min(devicePixelRatio || 1, 2), w = c.clientWidth, h = c.clientHeight, t = (now - start) / 1000;
      if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); }
      gl.viewport(0, 0, c.width, c.height);
      gl.uniform2f(size, w, h); gl.uniform2f(mouse, ...m); gl.uniform1f(dpr, d);
      gl.uniform1f(time, still ? 0 : t * 0.6); gl.uniform1f(intro, still ? 1 : Math.min(1, t / 1.5));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    addEventListener('pointermove', move, { passive: true });
    return () => { cancelAnimationFrame(raf); removeEventListener('pointermove', move); };
  }, []);
  return <canvas ref={ref} className="micro-slats" aria-hidden="true" />;
}
