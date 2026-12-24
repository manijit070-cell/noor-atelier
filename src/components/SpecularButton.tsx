import React, { useEffect, useRef } from 'react';

interface SpecularButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'gold' | 'ivory';
}

const VERT = `#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`;

const FRAG = `#version 300 es
precision highp float;
uniform vec2 uCenter;
uniform vec2 uHalf;
uniform float uRadius;
uniform float uPx;
uniform float uSpot;
uniform vec3 uLineColor;
uniform vec3 uBaseColor;
out vec4 outColor;

float roundedBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

float loopPosition(vec2 p, vec2 b, float r) {
  vec2 inner = b - r;
  float arc = 1.5707963 * r;
  float quarter = inner.x + inner.y + arc;
  vec2 a = abs(p);
  vec2 q = a - inner;
  float s = q.x > 0.0 && q.y > 0.0
    ? inner.y + atan(q.y, q.x) * r
    : (q.x > q.y ? min(a.y, inner.y) : inner.y + arc + inner.x - min(a.x, inner.x));
  if (p.x < 0.0) s = p.y >= 0.0 ? 2.0 * quarter - s : 2.0 * quarter + s;
  else if (p.y < 0.0) s = 4.0 * quarter - s;
  return s / max(4.0 * quarter, 0.0001);
}

void main() {
  vec2 p = gl_FragCoord.xy - uCenter;
  float d = roundedBox(p, uHalf, uRadius);
  float pos = loopPosition(p, uHalf, uRadius);
  float gap = abs(fract(pos - uSpot + 0.5) - 0.5);
  float back = abs(fract(pos - (uSpot + 0.5) + 0.5) - 0.5);
  float streak = (1.0 - smoothstep(0.06, 0.24, gap)) + (1.0 - smoothstep(0.06, 0.24, back)) * 0.45;
  float w = max(1.5 * uPx * mix(1.0, streak, 0.55), 0.4);
  float band = smoothstep(-w - 0.6, -w + 0.6, d) * (1.0 - smoothstep(-0.6, 0.6, d));
  float light = clamp(band * streak * 1.15, 0.0, 1.0);
  outColor = vec4(mix(uBaseColor, uLineColor, light), max(band * 0.65, light));
}`;

/**
 * WebGL2 rim-lit Specular Button (adapted from React Bits SpecularButton).
 * Sweeps a brushed metallic gold glint smoothly along the perimeter border.
 */
export function SpecularButton({
  children,
  className = '',
  variant = 'gold',
  type = 'button',
  ...rest
}: SpecularButtonProps) {
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const btn = btnRef.current;
    const canvas = canvasRef.current;
    if (!btn || !canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const gl = canvas.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true });
    if (!gl) return;

    const compile = (t: number, s: string) => {
      const sh = gl.createShader(t);
      if (!sh) return null;
      gl.shaderSource(sh, s);
      gl.compileShader(sh);
      return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null;
    };
    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;
    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'aPosition');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uCenter = gl.getUniformLocation(prog, 'uCenter');
    const uHalf = gl.getUniformLocation(prog, 'uHalf');
    const uRadius = gl.getUniformLocation(prog, 'uRadius');
    const uPx = gl.getUniformLocation(prog, 'uPx');
    const uSpot = gl.getUniformLocation(prog, 'uSpot');
    const uLineColor = gl.getUniformLocation(prog, 'uLineColor');
    const uBaseColor = gl.getUniformLocation(prog, 'uBaseColor');

    let spot = 0.1;
    let raf = 0;
    let hovered = false;

    const lineRgb = variant === 'gold' ? [0.95, 0.82, 0.54] : [1.0, 1.0, 1.0];
    const baseRgb = variant === 'gold' ? [0.55, 0.42, 0.21] : [0.55, 0.52, 0.48];

    const render = () => {
      const rect = btn.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(2, Math.round(rect.width * dpr));
      const h = Math.max(2, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(prog);
      gl.uniform2f(uCenter, w * 0.5, h * 0.5);
      gl.uniform2f(uHalf, Math.max(1, w * 0.5 - 1.5 * dpr), Math.max(1, h * 0.5 - 1.5 * dpr));
      gl.uniform1f(uRadius, h * 0.5 - 1.5 * dpr);
      gl.uniform1f(uPx, dpr);
      gl.uniform1f(uSpot, spot);
      gl.uniform3f(uLineColor, lineRgb[0], lineRgb[1], lineRgb[2]);
      gl.uniform3f(uBaseColor, baseRgb[0], baseRgb[1], baseRgb[2]);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      spot = (spot + (hovered ? 0.0055 : 0.0022)) % 1;
      raf = requestAnimationFrame(render);
    };

    const enter = () => {
      hovered = true;
    };
    const leave = () => {
      hovered = false;
    };
    btn.addEventListener('pointerenter', enter);
    btn.addEventListener('pointerleave', leave);
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      btn.removeEventListener('pointerenter', enter);
      btn.removeEventListener('pointerleave', leave);
    };
  }, [variant]);

  const baseStyles =
    variant === 'gold'
      ? 'bg-[#120F0B]/90 text-[#F7F2E8] hover:bg-[#1C1610]'
      : 'bg-[#F7F2E8] text-[#171412] hover:bg-[#E8CF97]';

  return (
    <button
      ref={btnRef}
      type={type}
      className={`relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[13px] font-medium tracking-[0.04em] transition-colors cursor-pointer ${baseStyles} ${className}`}
      {...rest}
    >
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 w-full h-full rounded-full"
        aria-hidden="true"
      />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </button>
  );
}
