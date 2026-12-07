import * as THREE from "three";
import type { Formation } from "./formations";

/**
 * The drop. One cloud of particles that is always on screen: the story
 * moves it from one formation to the next, and it never stops moving.
 */

const VS = /* glsl */ `
uniform sampler2D uFrom;
uniform sampler2D uTo;
uniform float uMix;
uniform float uTime;
uniform float uRainFrom;
uniform float uRainTo;
uniform float uSize;
uniform float uPixelRatio;
uniform float uStir;
uniform float uStill;
attribute vec2 aRef;
attribute float aRand;
varying float vAlpha;
varying float vT;

vec3 rainy(vec3 p, float on) {
  float speed = 1.6 + aRand * 2.2;
  float y = mod(p.y - uTime * speed * (1.0 - uStill) + 4.5, 9.0) - 4.5;
  return mix(p, vec3(p.x - (y - p.y) * 0.12, y, p.z), on);
}

vec3 swirl(vec3 p, float t) {
  return vec3(
    sin(p.y * 1.7 + t) + sin(p.z * 2.3 - t * 0.7),
    sin(p.z * 1.9 + t * 1.1) + sin(p.x * 1.3 + t * 0.5),
    sin(p.x * 2.1 + t * 0.9) + sin(p.y * 1.1 - t * 0.6)
  ) * 0.5;
}

void main() {
  vec4 a = texture2D(uFrom, aRef);
  vec4 b = texture2D(uTo, aRef);

  // Each particle leaves at its own moment, so the shape pours rather than jumps.
  float delay = aRand * 0.45;
  float t = clamp((uMix - delay) / 0.55, 0.0, 1.0);
  t = t * t * (3.0 - 2.0 * t);
  vT = t;

  vec3 pa = rainy(a.xyz, uRainFrom);
  vec3 pb = rainy(b.xyz, uRainTo);
  vec3 p = mix(pa, pb, t);

  float travel = sin(t * 3.14159265);
  float clock = uTime * (1.0 - uStill);
  p += swirl(p * 0.55 + aRand * 2.0, clock * 0.6) * (travel * 0.9 + uStir * 0.35);
  // Breathing at rest: the shape is alive, never frozen.
  p += vec3(sin(clock * 0.7 + aRand * 31.0), cos(clock * 0.6 + aRand * 17.0), sin(clock * 0.5 + aRand * 11.0)) * 0.018;

  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float size = uSize * (0.55 + aRand * 0.9);
  gl_PointSize = size * uPixelRatio / -mv.z;
  vAlpha = 0.55 + 0.45 * fract(aRand * 7.31);
}`;

const FS = /* glsl */ `
uniform vec3 uColorFrom;
uniform vec3 uColorTo;
uniform float uOpacity;
varying float vAlpha;
varying float vT;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.05, d);
  vec3 c = mix(uColorFrom, uColorTo, vT);
  gl_FragColor = vec4(c, a * vAlpha * uOpacity);
}`;

export type SceneState = {
  from: number;
  to: number;
  mix: number;
  /** Where the shape sits: x, y offset in view widths/heights, and its turn. */
  offset: [number, number];
  turn: number;
  scale: number;
  bg: THREE.Color;
  colorFrom: THREE.Color;
  colorTo: THREE.Color;
  rainFrom: number;
  rainTo: number;
};

export type StoryScene = {
  /** World width visible at the shape's depth, for sizing text formations. */
  viewWidth: () => number;
  setFormations: (list: Formation[]) => void;
  update: (s: SceneState) => void;
  pointer: (x: number, y: number) => void;
  stir: (v: number) => void;
  resize: () => void;
  start: () => void;
  stop: () => void;
  destroy: () => void;
};

export function createStoryScene(
  canvas: HTMLCanvasElement,
  count: number,
  opts: { reduced: boolean },
): StoryScene | null {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: "high-performance" });
  } catch {
    return null;
  }
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(dpr);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.set(0, 0, 10);

  const side = Math.ceil(Math.sqrt(count));
  const refs = new Float32Array(count * 2);
  const rands = new Float32Array(count);
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    refs[i * 2] = ((i % side) + 0.5) / side;
    refs[i * 2 + 1] = (Math.floor(i / side) + 0.5) / side;
    rands[i] = Math.random();
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("aRef", new THREE.BufferAttribute(refs, 2));
  geometry.setAttribute("aRand", new THREE.BufferAttribute(rands, 1));
  // The shader moves everything; never cull the cloud by its stale bounds.
  geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e4);

  const blank = new THREE.DataTexture(new Float32Array(side * side * 4), side, side, THREE.RGBAFormat, THREE.FloatType);
  blank.needsUpdate = true;

  const uniforms = {
    uFrom: { value: blank as THREE.Texture },
    uTo: { value: blank as THREE.Texture },
    uMix: { value: 0 },
    uTime: { value: 0 },
    uRainFrom: { value: 1 },
    uRainTo: { value: 0 },
    uSize: { value: 26 },
    uPixelRatio: { value: dpr },
    uStir: { value: 0 },
    uStill: { value: opts.reduced ? 1 : 0 },
    uColorFrom: { value: new THREE.Color("#efe8da") },
    uColorTo: { value: new THREE.Color("#efe8da") },
    uOpacity: { value: 0.9 },
  };
  const material = new THREE.ShaderMaterial({
    vertexShader: VS,
    fragmentShader: FS,
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const points = new THREE.Points(geometry, material);
  const group = new THREE.Group();
  group.add(points);
  scene.add(group);

  let textures: THREE.DataTexture[] = [];
  const target = { x: 0, y: 0, turn: 0, scale: 1 };
  const current = { x: 0, y: 0, turn: 0, scale: 1 };
  const look = { x: 0, y: 0 };
  const lookNow = { x: 0, y: 0 };
  let stirTarget = 0;

  const viewHeight = () => 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  const viewWidth = () => viewHeight() * camera.aspect;

  const resize = () => {
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Narrow screens: step back so the shapes still fit.
    camera.position.z = camera.aspect < 0.8 ? 10 / Math.max(0.5, camera.aspect / 0.8) : 10;
    camera.updateProjectionMatrix();
    uniforms.uSize.value = (w < 700 ? 30 : 26) * (camera.position.z / 10);
  };
  resize();

  const clock = new THREE.Clock();
  let raf = 0;
  let running = false;
  const frame = () => {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, clock.getDelta());
    uniforms.uTime.value += dt;
    const k = 1 - Math.pow(0.001, dt);
    current.x += (target.x - current.x) * k * 0.9;
    current.y += (target.y - current.y) * k * 0.9;
    current.turn += (target.turn - current.turn) * k * 0.9;
    current.scale += (target.scale - current.scale) * k * 0.9;
    lookNow.x += (look.x - lookNow.x) * k * 0.4;
    lookNow.y += (look.y - lookNow.y) * k * 0.4;
    uniforms.uStir.value += (stirTarget - uniforms.uStir.value) * k * 0.5;
    stirTarget *= 0.92;

    place();
    renderer.render(scene, camera);
  };

  function place() {
    group.position.set(current.x * viewWidth(), current.y * viewHeight(), 0);
    group.scale.setScalar(current.scale);
    group.rotation.set(lookNow.y * 0.18, current.turn + lookNow.x * 0.32, 0);
  }

  return {
    viewWidth,
    setFormations(list) {
      textures.forEach((t) => t.dispose());
      textures = list.map((f) => {
        const data = new Float32Array(side * side * 4);
        data.set(f.subarray(0, Math.min(f.length, data.length)));
        const t = new THREE.DataTexture(data, side, side, THREE.RGBAFormat, THREE.FloatType);
        t.minFilter = THREE.NearestFilter;
        t.magFilter = THREE.NearestFilter;
        t.needsUpdate = true;
        return t;
      });
    },
    update(s) {
      if (!textures.length) return;
      uniforms.uFrom.value = textures[s.from];
      uniforms.uTo.value = textures[s.to];
      uniforms.uMix.value = s.mix;
      uniforms.uRainFrom.value = s.rainFrom;
      uniforms.uRainTo.value = s.rainTo;
      uniforms.uColorFrom.value.copy(s.colorFrom);
      uniforms.uColorTo.value.copy(s.colorTo);
      renderer.setClearColor(s.bg, 1);
      target.x = s.offset[0];
      target.y = s.offset[1];
      target.turn = s.turn;
      target.scale = s.scale;
      if (!running) {
        Object.assign(current, target);
        place();
        renderer.render(scene, camera);
      }
    },
    pointer(x, y) {
      look.x = x;
      look.y = y;
    },
    stir(v) {
      stirTarget = Math.min(1.5, Math.max(stirTarget, Math.abs(v)));
    },
    resize,
    start() {
      if (running || opts.reduced) return;
      running = true;
      clock.getDelta();
      raf = requestAnimationFrame(frame);
    },
    stop() {
      running = false;
      cancelAnimationFrame(raf);
    },
    destroy() {
      cancelAnimationFrame(raf);
      running = false;
      textures.forEach((t) => t.dispose());
      blank.dispose();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    },
  };
}
