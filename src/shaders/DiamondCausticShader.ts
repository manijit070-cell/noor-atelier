// Scrolltide pattern: seamlessly looping WebGL2 Gold & Diamond Caustic Shader
// Zero dependencies, integer lattice hashing, pauses offscreen, reduced-motion still frame.

const HEADER = `#version 300 es
precision highp float;
precision highp int;
uniform vec2 u_resolution;
uniform float u_time;
uniform float u_progress;
uniform float u_period;
uniform int u_seed;
out vec4 fragColor;
#define TAU 6.28318530718
`;

const NOISE = `
uint st_mix(uint x) {
  x ^= x >> 16; x *= 0x7feb352du;
  x ^= x >> 15; x *= 0x846ca68bu;
  x ^= x >> 16;
  return x;
}

uint st_hash(ivec3 c) {
  uvec3 u = uvec3(c);
  return st_mix(u.x * 0x8da6b343u ^ st_mix(u.y * 0xd8163841u ^ st_mix(u.z * 0xcb1ab31fu ^ uint(u_seed))));
}

float st_rand(ivec3 c) {
  return float(st_hash(c) >> 8) * (1.0 / 16777216.0);
}

vec3 st_grad(ivec3 c) {
  uint h = st_hash(c);
  return vec3(float(h & 1023u), float((h >> 10) & 1023u), float((h >> 20) & 1023u)) / 511.5 - 1.0;
}

float st_noise(vec3 p, int period) {
  ivec3 i = ivec3(floor(p));
  vec3 f = fract(p);
  vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  int z0 = i.z % period;
  int z1 = (z0 + 1) % period;
  float a = dot(st_grad(ivec3(i.x,     i.y,     z0)), f - vec3(0.0, 0.0, 0.0));
  float b = dot(st_grad(ivec3(i.x + 1, i.y,     z0)), f - vec3(1.0, 0.0, 0.0));
  float c = dot(st_grad(ivec3(i.x,     i.y + 1, z0)), f - vec3(0.0, 1.0, 0.0));
  float d = dot(st_grad(ivec3(i.x + 1, i.y + 1, z0)), f - vec3(1.0, 1.0, 0.0));
  float e = dot(st_grad(ivec3(i.x,     i.y,     z1)), f - vec3(0.0, 0.0, 1.0));
  float g = dot(st_grad(ivec3(i.x + 1, i.y,     z1)), f - vec3(1.0, 0.0, 1.0));
  float h = dot(st_grad(ivec3(i.x,     i.y + 1, z1)), f - vec3(0.0, 1.0, 1.0));
  float k = dot(st_grad(ivec3(i.x + 1, i.y + 1, z1)), f - vec3(1.0, 1.0, 1.0));
  return 1.6 * mix(mix(mix(a, b, u.x), mix(c, d, u.x), u.y), mix(mix(e, g, u.x), mix(h, k, u.x), u.y), u.z);
}

float st_fbm(vec2 p, float progress, int period, int octaves) {
  float sum = 0.0;
  float amp = 0.5;
  int per = period;
  mat2 turn = mat2(0.8, 0.6, -0.6, 0.8);
  for (int k = 0; k < 8; k++) {
    if (k >= octaves) break;
    sum += amp * st_noise(vec3(p, progress * float(per)), per);
    p = turn * p * 2.03 + vec2(13.1, 7.7);
    amp *= 0.5;
    per *= 2;
  }
  return sum;
}
`;

const COLOR = `
#define GRAIN 0.024
#define VIGNETTE 0.45

vec3 st_toLinear(vec3 c) { return pow(c, vec3(2.2)); }
vec3 st_toSrgb(vec3 c) { return pow(max(c, 0.0), vec3(1.0 / 2.2)); }

vec3 st_ramp(float x) {
  x = clamp(x, 0.0, 1.0) * 4.0;
  vec3 c = mix(st_toLinear(PAL_0), st_toLinear(PAL_1), smoothstep(0.0, 1.0, x));
  c = mix(c, st_toLinear(PAL_2), smoothstep(1.0, 2.0, x));
  c = mix(c, st_toLinear(PAL_3), smoothstep(2.0, 3.0, x));
  return mix(c, st_toLinear(PAL_4), smoothstep(3.0, 4.0, x));
}

vec3 st_finish(vec3 linear, vec2 frag, float progress) {
  vec2 uv = frag / u_resolution;
  float edge = 1.0 - smoothstep(0.18, 1.2, length((uv - 0.5) * vec2(u_resolution.x / u_resolution.y, 1.0)) * 1.08);
  linear *= mix(1.0 - VIGNETTE, 1.0, edge);
  int frame = int(progress * u_period * 24.0);
  ivec3 cell = ivec3(ivec2(frag), frame);
  vec3 c = st_toSrgb(linear);
  c += (st_rand(cell) - 0.5) * GRAIN;
  c += (st_rand(cell + ivec3(0, 0, 7919)) + st_rand(cell + ivec3(0, 0, 104729)) - 1.0) / 255.0;
  return clamp(c, 0.0, 1.0);
}
`;

function hex(v: string): string {
  const n = parseInt(v.replace('#', ''), 16);
  return `vec3(${[(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => (c / 255).toFixed(3)).join(', ')})`;
}

const CAUSTIC_FRAGMENT = `${HEADER}
#define PAL_0 ${hex('#070709')}
#define PAL_1 ${hex('#16120D')}
#define PAL_2 ${hex('#4E391B')}
#define PAL_3 ${hex('#C69B4B')}
#define PAL_4 ${hex('#F8ECD1')}
#define SCALE 1.1
#define WARP 1.25
#define PERIOD_CELLS 2
${NOISE}
${COLOR}
void main() {
  vec2 frag = gl_FragCoord.xy;
  vec2 p = (frag - 0.5 * u_resolution) / u_resolution.y * SCALE;
  float t = u_progress;
  vec2 q = vec2(st_fbm(p, t, PERIOD_CELLS, 3), st_fbm(p + vec2(4.1, 2.7), t, PERIOD_CELLS, 3));
  float n = st_fbm(p + WARP * q, t, PERIOD_CELLS, 4);
  float caustic = pow(clamp(1.0 - abs(n) * 2.1, 0.0, 1.0), 3.0);
  float x = clamp(0.28 + 0.35 * (n + 0.5) + 0.48 * caustic, 0.0, 1.0);
  fragColor = vec4(st_finish(st_ramp(x), frag, t), 1.0);
}`;

const VERTEX = `#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID & 1) << 2), float((gl_VertexID & 2) << 1)) - 1.0;
  gl_Position = vec4(p, 0.0, 1.0);
}`;

export function mountDiamondCausticShader(canvas: HTMLCanvasElement, period = 16, seed = 19): (() => void) | null {
  const gl = canvas.getContext('webgl2', {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: 'low-power',
  });
  if (!gl) return null;

  let prog: {
    program: WebGLProgram;
    resolution: WebGLUniformLocation | null;
    time: WebGLUniformLocation | null;
    progress: WebGLUniformLocation | null;
    period: WebGLUniformLocation | null;
    seed: WebGLUniformLocation | null;
  } | null = null;

  const compile = () => {
    const shader = (type: number, src: string) => {
      const s = gl.createShader(type);
      if (!s) throw new Error('Shader creation failed');
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) {
        throw new Error(gl.getShaderInfoLog(s) ?? 'Shader compile error');
      }
      return s;
    };
    const program = gl.createProgram();
    if (!program) return null;
    gl.attachShader(program, shader(gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(program, shader(gl.FRAGMENT_SHADER, CAUSTIC_FRAGMENT));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS) && !gl.isContextLost()) return null;
    return {
      program,
      resolution: gl.getUniformLocation(program, 'u_resolution'),
      time: gl.getUniformLocation(program, 'u_time'),
      progress: gl.getUniformLocation(program, 'u_progress'),
      period: gl.getUniformLocation(program, 'u_period'),
      seed: gl.getUniformLocation(program, 'u_seed'),
    };
  };

  let elapsed = 0;
  let last = -1;
  let raf = 0;
  let onScreen = false;
  let stopped = false;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
    const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
  };

  const draw = (progress: number) => {
    if (!prog || gl.isContextLost()) return;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.useProgram(prog.program);
    gl.uniform2f(prog.resolution, canvas.width, canvas.height);
    gl.uniform1f(prog.time, progress * period);
    gl.uniform1f(prog.progress, progress);
    gl.uniform1f(prog.period, period);
    gl.uniform1i(prog.seed, seed);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const animating = () => !stopped && onScreen && !document.hidden && !reduced.matches;

  const frame = (now: number) => {
    raf = 0;
    const dt = last < 0 ? 0 : Math.min(0.1, Math.max(0, (now - last) / 1000));
    last = now;
    elapsed = (elapsed + dt) % period;
    draw(elapsed / period);
    if (animating()) raf = requestAnimationFrame(frame);
  };

  const refresh = () => {
    cancelAnimationFrame(raf);
    raf = 0;
    last = -1;
    if (stopped) return;
    if (!prog && onScreen && !gl.isContextLost()) prog = compile();
    resize();
    if (reduced.matches) draw(0.32);
    else if (animating()) raf = requestAnimationFrame(frame);
    else draw(elapsed / period);
  };

  const io = new IntersectionObserver((entries) => {
    onScreen = entries[entries.length - 1]?.isIntersecting ?? true;
    refresh();
  });
  io.observe(canvas);
  const ro = new ResizeObserver(refresh);
  ro.observe(canvas);
  document.addEventListener('visibilitychange', refresh);
  reduced.addEventListener('change', refresh);

  const onLost = (e: Event) => {
    e.preventDefault();
    prog = null;
    cancelAnimationFrame(raf);
    raf = 0;
  };
  const onRestored = () => {
    prog = null;
    refresh();
  };
  canvas.addEventListener('webglcontextlost', onLost);
  canvas.addEventListener('webglcontextrestored', onRestored);

  refresh();

  return () => {
    stopped = true;
    cancelAnimationFrame(raf);
    io.disconnect();
    ro.disconnect();
    document.removeEventListener('visibilitychange', refresh);
    reduced.removeEventListener('change', refresh);
    canvas.removeEventListener('webglcontextlost', onLost);
    canvas.removeEventListener('webglcontextrestored', onRestored);
  };
}
