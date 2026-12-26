"use client";

import { useEffect, useRef, useState } from "react";
import { useMotionPaused } from "../lib/use-prefers-reduced-motion";

const VS = "attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}";
/* The picture is moved by its depth map (near things travel further), lit areas breathe, and dust drifts through the light. */
const FS = `precision mediump float;varying vec2 v;uniform sampler2D img,dep;uniform vec2 look;uniform float t;
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
void main(){
  vec2 uv=(v-.5)*.94+.5;
  float d=texture2D(dep,uv).r;
  d=texture2D(dep,uv-look*(d-.35)).r;
  vec2 q=uv-look*(d-.35);
  vec3 c=texture2D(img,q).rgb;
  float warm=smoothstep(.35,.9,c.r)*smoothstep(.02,.25,c.r-c.b);
  c*=1.+warm*(.16*sin(t*2.1+q.x*14.+q.y*9.)+.07*sin(t*7.3+q.y*31.));
  float sweep=exp(-pow((q.x+q.y*.4-fract(t*.07)*2.2+.4)*7.,2.));
  c+=vec3(.10,.07,.04)*sweep*d*smoothstep(.02,.3,c.r);
  for(int i=0;i<3;i++){float f=float(i);vec2 g=v*(14.+f*9.)+vec2(t*(.05+f*.03),-t*(.12+f*.05))+look*(30.*f);
    vec2 id=floor(g),o=vec2(h(id),h(id+7.))*.6+.2;float m=smoothstep(.07,0.,length(fract(g)-o))*step(.82,h(id+3.));
    c+=vec3(1.,.78,.5)*m*(.22+.18*sin(t*3.+h(id)*6.))*smoothstep(.55,.15,length(v-.5));}
  float a=clamp((max(c.r,max(c.g,c.b))-.012)*7.,0.,1.);
  gl_FragColor=vec4(min(c,vec3(a)),a);
}`;

/** A still image given depth and movement: follows the pointer, drifts on its own, and only runs while on screen. */
export function LivingStill({ src, depth, label }: { src: string; depth: string; label: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);
  const paused = useMotionPaused();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let gl: WebGLRenderingContext | null = null;
    let textures: HTMLImageElement[] | null = null;
    let dead = false;
    const pointer = { x: 0, y: 0, at: -1e9 };
    const look = { x: 0, y: 0 };
    const load = (url: string) =>
      new Promise<HTMLImageElement>((ok, fail) => {
        const i = new window.Image();
        i.onload = () => ok(i);
        i.onerror = fail;
        i.src = url;
      });
    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      pointer.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
      pointer.at = performance.now();
    };

    const start = async () => {
      textures ??= await Promise.all([load(src), load(depth)]);
      if (dead) return;
      gl = canvas.getContext("webgl", { antialias: false, preserveDrawingBuffer: false });
      if (!gl) return;
      const g = gl;
      const prog = g.createProgram()!;
      for (const [type, code] of [[g.VERTEX_SHADER, VS], [g.FRAGMENT_SHADER, FS]] as const) {
        const s = g.createShader(type)!;
        g.shaderSource(s, code);
        g.compileShader(s);
        g.attachShader(prog, s);
      }
      g.linkProgram(prog);
      g.useProgram(prog);
      g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
      g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
      const a = g.getAttribLocation(prog, "p");
      g.enableVertexAttribArray(a);
      g.vertexAttribPointer(a, 2, g.FLOAT, false, 0, 0);
      textures.forEach((image, i) => {
        g.activeTexture(g.TEXTURE0 + i);
        g.bindTexture(g.TEXTURE_2D, g.createTexture());
        for (const k of [g.TEXTURE_WRAP_S, g.TEXTURE_WRAP_T]) g.texParameteri(g.TEXTURE_2D, k, g.CLAMP_TO_EDGE);
        g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR);
        g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, image);
      });
      g.uniform1i(g.getUniformLocation(prog, "img"), 0);
      g.uniform1i(g.getUniformLocation(prog, "dep"), 1);
      const uLook = g.getUniformLocation(prog, "look");
      const uT = g.getUniformLocation(prog, "t");
      const frame = (now: number) => {
        const scale = Math.min(window.devicePixelRatio, 1.5);
        const w = Math.round(canvas.clientWidth * scale);
        const h = Math.round(canvas.clientHeight * scale);
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
          g.viewport(0, 0, w, h);
        }
        const t = now / 1000;
        const idle = now - pointer.at > 2500;
        const tx = idle ? Math.sin(t * 0.55) * 0.85 : pointer.x;
        const ty = idle ? Math.cos(t * 0.4) * 0.5 : pointer.y;
        look.x += (tx - look.x) * 0.05;
        look.y += (ty - look.y) * 0.05;
        g.uniform2f(uLook, look.x * 0.045, look.y * 0.028);
        g.uniform1f(uT, t);
        g.drawArrays(g.TRIANGLES, 0, 3);
        setLive(true);
        raf = requestAnimationFrame(frame);
      };
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(frame);
    };

    const seen = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) void start().catch(() => undefined);
      else cancelAnimationFrame(raf);
    }, { rootMargin: "10% 0px" });
    seen.observe(canvas);
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      seen.disconnect();
      window.removeEventListener("pointermove", move);
    };
  }, [src, depth, paused]);

  return (
    <div className="living">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={label} width={1312} height={736} loading="lazy" style={{ visibility: live && !paused ? "hidden" : undefined }} />
      <canvas ref={ref} aria-hidden="true" />
    </div>
  );
}
