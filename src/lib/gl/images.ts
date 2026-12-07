"use client";

import { gsap } from "@/lib/gsap";
import { getLenis } from "@/lib/scroll";
import { createPlaneGrid, createProgram, createTexture } from "./core";

/**
 * One fixed canvas draws every registered image in WebGL, exactly over its
 * <img>: the plane bends with scroll speed, rises into view like water
 * filling a glass, and ripples under the cursor.
 */

const VS = /* glsl */ `#version 300 es
layout(location = 0) in vec2 aPosition;
uniform vec2 uViewport;
uniform vec4 uRect;     // x, y, w, h in CSS pixels, y down
uniform float uBend;    // px, from scroll speed
out vec2 vUv;
void main() {
  vUv = aPosition;
  vec2 px = uRect.xy + aPosition * uRect.zw;
  px.y += sin(aPosition.x * 3.14159265) * uBend;
  vec2 clip = px / uViewport * 2.0 - 1.0;
  gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
}`;

const FS = /* glsl */ `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 o;
uniform sampler2D uTex;
uniform vec2 uSize;
uniform vec2 uImage;
uniform vec2 uMouse;
uniform float uHover;
uniform float uReveal;
uniform float uTime;
uniform float uSpeed;

vec2 cover(vec2 uv) {
  float rs = uSize.x / uSize.y;
  float ri = uImage.x / uImage.y;
  vec2 s = rs > ri ? vec2(1.0, ri / rs) : vec2(rs / ri, 1.0);
  return (uv - 0.5) * s + 0.5;
}

void main() {
  vec2 asp = vec2(uSize.x / uSize.y, 1.0);
  vec2 uv = vUv;

  // Rings spreading from the cursor, as if a finger touched the surface.
  vec2 d = (uv - uMouse) * asp;
  float dist = length(d);
  float wave = sin(dist * 34.0 - uTime * 5.5) * exp(-dist * 4.5) * 0.012 * uHover;
  uv += (d / max(dist, 1e-4)) / asp * wave;

  // Settle in from slightly closer, and lean in on hover.
  float zoom = 1.0 - 0.06 * uHover - 0.14 * (1.0 - uReveal);
  uv = (uv - 0.5) * zoom + 0.5;

  vec2 c = cover(uv);
  float shift = 0.0009 * uHover + min(abs(uSpeed) * 0.00004, 0.0018);
  vec3 col = vec3(
    texture(uTex, c + vec2(shift, 0.0)).r,
    texture(uTex, c).g,
    texture(uTex, c - vec2(shift, 0.0)).b
  );

  // Fill from the bottom with a moving waterline.
  float fromBottom = 1.0 - vUv.y;
  float line = uReveal * 1.15 - 0.075 + sin(vUv.x * 9.0 + uTime * 2.2) * 0.035 * (1.0 - uReveal);
  float mask = 1.0 - smoothstep(line - 0.015, line, fromBottom);
  o = vec4(col * mask, mask);
}`;

type Item = {
  el: HTMLElement;
  img: HTMLImageElement;
  tex: WebGLTexture | null;
  natural: [number, number];
  hover: number;
  hoverTarget: number;
  mouse: [number, number];
  target: [number, number];
  reveal: { v: number };
  revealed: boolean;
};

let gl: WebGL2RenderingContext | null = null;
let canvas: HTMLCanvasElement | null = null;
let program: ReturnType<typeof createProgram> | null = null;
let plane: ReturnType<typeof createPlaneGrid> | null = null;
const items = new Set<Item>();
const pending = new Set<{ el: HTMLElement; img: HTMLImageElement }>();
let pointer: [number, number] = [-1e4, -1e4];
let speed = 0;
let started = false;

export function glImagesActive() {
  return !!gl;
}

function upload(item: Item) {
  if (!gl) return;
  const src = item.img;
  const ready = () => {
    if (!gl || !items.has(item)) return;
    const tex = createTexture(gl);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    try {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
    } catch {
      item.el.dataset.glState = "off";
      return;
    }
    item.tex = tex;
    item.natural = [src.naturalWidth, src.naturalHeight];
    item.el.dataset.glState = "on";
  };
  if (src.complete && src.naturalWidth) ready();
  else {
    src.addEventListener("load", ready, { once: true });
    src.addEventListener("error", () => (item.el.dataset.glState = "off"), { once: true });
  }
}

function add(el: HTMLElement, img: HTMLImageElement) {
  const item: Item = {
    el,
    img,
    tex: null,
    natural: [1, 1],
    hover: 0,
    hoverTarget: 0,
    mouse: [0.5, 0.5],
    target: [0.5, 0.5],
    reveal: { v: 0 },
    revealed: false,
  };
  items.add(item);
  el.dataset.glState = "wait";
  upload(item);
  return item;
}

/** Hand an image to the canvas. Returns the function that takes it back. */
export function registerImage(el: HTMLElement, img: HTMLImageElement) {
  if (!gl) {
    const entry = { el, img };
    pending.add(entry);
    return () => pending.delete(entry);
  }
  const item = add(el, img);
  return () => {
    items.delete(item);
    gsap.killTweensOf(item.reveal);
    if (item.tex && gl) gl.deleteTexture(item.tex);
    delete el.dataset.glState;
  };
}

function frame(time: number) {
  if (!gl || !canvas || !program || !plane) return;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const W = Math.round(vw * dpr);
  const H = Math.round(vh * dpr);
  if (canvas.width !== W || canvas.height !== H) {
    canvas.width = W;
    canvas.height = H;
  }
  const v = getLenis()?.velocity ?? 0;
  speed += (v - speed) * 0.12;

  gl.viewport(0, 0, W, H);
  gl.clearColor(0, 0, 0, 0);
  gl.clear(gl.COLOR_BUFFER_BIT);
  if (!items.size) return;

  gl.useProgram(program.program);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.uniform2f(program.uniform("uViewport"), vw, vh);
  gl.uniform1f(program.uniform("uTime"), time);
  gl.uniform1f(program.uniform("uSpeed"), speed);
  gl.uniform1i(program.uniform("uTex"), 0);
  gl.activeTexture(gl.TEXTURE0);

  for (const item of items) {
    const r = item.el.getBoundingClientRect();
    const visible = r.bottom > -50 && r.top < vh + 50 && r.right > 0 && r.left < vw && r.width > 0;
    if (!visible || !item.tex) continue;
    // Rise into view the first time it is well inside the window.
    if (!item.revealed && r.top < vh * 0.88) {
      item.revealed = true;
      gsap.to(item.reveal, { v: 1, duration: 1.8, ease: "power2.inOut" });
    }
    const inside =
      pointer[0] >= r.left && pointer[0] <= r.right && pointer[1] >= r.top && pointer[1] <= r.bottom;
    item.hoverTarget = inside ? 1 : 0;
    if (inside) item.target = [(pointer[0] - r.left) / r.width, (pointer[1] - r.top) / r.height];
    item.hover += (item.hoverTarget - item.hover) * 0.07;
    item.mouse[0] += (item.target[0] - item.mouse[0]) * 0.14;
    item.mouse[1] += (item.target[1] - item.mouse[1]) * 0.14;

    gl.bindTexture(gl.TEXTURE_2D, item.tex);
    gl.uniform4f(program.uniform("uRect"), r.left, r.top, r.width, r.height);
    gl.uniform1f(program.uniform("uBend"), Math.max(-48, Math.min(48, -speed * 1.6)));
    gl.uniform2f(program.uniform("uSize"), r.width, r.height);
    gl.uniform2f(program.uniform("uImage"), item.natural[0], item.natural[1]);
    gl.uniform2f(program.uniform("uMouse"), item.mouse[0], item.mouse[1]);
    gl.uniform1f(program.uniform("uHover"), item.hover);
    gl.uniform1f(program.uniform("uReveal"), item.reveal.v);
    plane.draw();
  }
}

const tick = (time: number) => frame(time);
const onPointer = (e: PointerEvent) => {
  pointer = [e.clientX, e.clientY];
};
const onLeave = () => {
  pointer = [-1e4, -1e4];
};

/** Start the shared canvas. Returns false when WebGL isn't there. */
export function startImages(el: HTMLCanvasElement) {
  if (started) return !!gl;
  const ctx = el.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: true });
  if (!ctx) return false;
  try {
    program = createProgram(ctx, VS, FS);
  } catch {
    return false;
  }
  gl = ctx;
  canvas = el;
  plane = createPlaneGrid(ctx, 24, 12);
  started = true;
  document.documentElement.setAttribute("data-gl", "");
  for (const p of pending) add(p.el, p.img);
  pending.clear();
  gsap.ticker.add(tick);
  window.addEventListener("pointermove", onPointer, { passive: true });
  document.documentElement.addEventListener("pointerleave", onLeave);
  return true;
}

export function stopImages() {
  gsap.ticker.remove(tick);
  window.removeEventListener("pointermove", onPointer);
  document.documentElement.removeEventListener("pointerleave", onLeave);
  document.documentElement.removeAttribute("data-gl");
  for (const item of items) {
    if (item.tex && gl) gl.deleteTexture(item.tex);
    pending.add({ el: item.el, img: item.img });
    delete item.el.dataset.glState;
  }
  items.clear();
  plane?.dispose();
  if (gl && program) gl.deleteProgram(program.program);
  gl = null;
  canvas = null;
  program = null;
  plane = null;
  started = false;
}
