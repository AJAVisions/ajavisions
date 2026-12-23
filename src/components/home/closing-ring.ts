/**
 * The 3D ring in the closing panel: caption-free frames from the videos on curved panels,
 * seen as the front of a wide, slowly turning ring.
 *
 * Adapted from the "Gallery" component in ThreeUI Community (MIT licence, copyright 2026 Meng To,
 * https://github.com/MengTo/threeui): curved cylinder panels on a turning group. Rebuilt here with
 * AJA Visions' own frames, a wider and flatter ring, and panels that fade out before they turn away.
 *
 * This file is only downloaded on computers, just before the closing panel scrolls into view
 * (see site-footer.tsx). Everything else keeps the flat fan of three stills.
 */
import {
  CylinderGeometry,
  Group,
  Mesh,
  PerspectiveCamera,
  SRGBColorSpace,
  Scene,
  ShaderMaterial,
  TextureLoader,
  WebGLRenderer,
  type Texture,
} from "three";
import { clamp, smooth } from "@/lib/scroll";

/* Sizes are in panel widths: one panel is 1 wide and 16/9 tall. */
const TALL = 16 / 9;
/** Radius of the ring. Larger is flatter, so the side panels stay easier to read. */
const RADIUS = 3.4;
/** Angle from one panel to the next, leaving a small gap between them. */
const STEP = 1.12 / RADIUS;
/** A panel is fully shown up to this many steps from the middle, then fades until GONE. With these
 *  numbers at least three panels are always fully shown, the outer ones turned no more than about
 *  28 degrees, and a panel has faded to nothing by 38 degrees. None is ever seen side-on. */
const FULL = 1.5;
const GONE = 2;
/** The ring rests with three panels facing you, then glides round by one. Seconds for one rest and glide. */
const CYCLE = 5.4;
/** The share of each cycle spent resting. */
const REST = 0.55;
/** Steps the ring turns as the panel scrolls into place. A whole number, so it settles with a panel in the middle. */
const SCROLL_TURN = 2;
const FOV = 18;
/** Room around a panel for its shadow, in panel widths. */
const PAD = 0.4;

const vertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const roundedBox = /* glsl */ `
  float roundedBox(vec2 p, vec2 halfSize, float r) {
    vec2 q = abs(p) - halfSize + r;
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }
`;

/** A frame with rounded corners that dims a touch as it turns away. */
const panelFragment = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uAlpha;
  uniform float uAngle;
  uniform float uArc;
  varying vec2 vUv;
  ${roundedBox}
  void main() {
    vec2 size = vec2(1.0, ${TALL.toFixed(5)});
    float d = roundedBox((vUv - 0.5) * size, size * 0.5, 0.085);
    float edge = fwidth(d);
    float inside = 1.0 - smoothstep(-edge, edge, d);
    float turned = abs(uAngle + (vUv.x - 0.5) * uArc);
    vec3 colour = texture2D(uMap, vUv, -0.6).rgb * (1.0 - 0.2 * smoothstep(0.0, 0.7, turned));
    gl_FragColor = vec4(colour, inside * uAlpha);
    #include <colorspace_fragment>
  }
`;

/** A soft warm shadow under each panel, matching the shadow on the flat stills. */
const shadowFragment = /* glsl */ `
  uniform float uAlpha;
  varying vec2 vUv;
  ${roundedBox}
  void main() {
    vec2 size = vec2(${(1 + PAD * 2).toFixed(5)}, ${(TALL + PAD * 2).toFixed(5)});
    vec2 p = (vUv - 0.5) * size + vec2(0.0, 0.17);
    float d = roundedBox(p, vec2(0.37, ${(TALL / 2 - 0.13).toFixed(5)}), 0.1);
    float soft = 1.0 - smoothstep(-0.06, 0.34, d);
    gl_FragColor = vec4(0.0612, 0.0168, 0.0, 0.48 * soft * soft * uAlpha);
    #include <colorspace_fragment>
  }
`;

export type Ring = { stop: () => void };

type Options = {
  canvas: HTMLCanvasElement;
  /** The box the flat stills sit in. The ring is centred on it. */
  stage: HTMLElement;
  /** The whole closing panel: used for scroll position and the pointer. */
  panel: HTMLElement;
  /** The words beside the ring, so the panels never run underneath them. */
  text: HTMLElement | null;
  /** Addresses of the frames, one per panel. */
  frames: string[];
  /** Called once the first picture has been drawn. */
  onReady: () => void;
  /** Called if the device turns out too slow, or the graphics card drops out. The ring has already stopped. */
  onGiveUp: () => void;
};

export async function startRing({ canvas, stage, panel, text, frames, onReady, onGiveUp }: Options): Promise<Ring> {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setClearColor(0x000000, 0);
  // If this graphics card cannot build the ring's shaders, give up before anything is shown.
  let broken = false;
  renderer.debug.onShaderError = () => {
    broken = true;
  };

  const scene = new Scene();
  const camera = new PerspectiveCamera(FOV, 1, 0.1, 400);
  /** Leans a little towards the pointer. */
  const rig = new Group();
  /** Centred behind the picture, so the front of the ring sits at the middle of the view. */
  const ring = new Group();
  ring.position.z = -RADIUS;
  rig.add(ring);
  scene.add(rig);

  const arc = 1 / RADIUS;
  const shadowArc = (1 + PAD * 2) / RADIUS;
  const panelShape = new CylinderGeometry(RADIUS, RADIUS, TALL, 24, 1, true, -arc / 2, arc);
  const shadowShape = new CylinderGeometry(RADIUS, RADIUS, TALL + PAD * 2, 8, 1, true, -shadowArc / 2, shadowArc);

  let stopped = false;
  let frame = 0;
  const textures: Texture[] = [];
  type Slot = { panel: Mesh<CylinderGeometry, ShaderMaterial>; shadow: Mesh<CylinderGeometry, ShaderMaterial>; alpha: { value: number }; angle: { value: number } };
  const slots: Slot[] = [];
  const cleanups: (() => void)[] = [];

  const stop = () => {
    if (stopped) return;
    stopped = true;
    cancelAnimationFrame(frame);
    cleanups.forEach((fn) => fn());
    slots.forEach((s) => {
      s.panel.material.dispose();
      s.shadow.material.dispose();
    });
    textures.forEach((t) => t.dispose());
    panelShape.dispose();
    shadowShape.dispose();
    renderer.dispose();
  };

  try {
    const loader = new TextureLoader();
    textures.push(...(await Promise.all(frames.map((src) => loader.loadAsync(src)))));
  } catch (error) {
    stop();
    throw error;
  }
  if (stopped) return { stop };

  const sharpness = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  textures.forEach((texture) => {
    texture.colorSpace = SRGBColorSpace;
    texture.anisotropy = sharpness;
    renderer.initTexture(texture);

    const options = { vertexShader: vertex, transparent: true, depthTest: false, depthWrite: false };
    // Both the frame and its shadow read the same fade value.
    const alpha = { value: 0 };
    const angle = { value: 0 };
    const shadow = new Mesh(shadowShape, new ShaderMaterial({ ...options, fragmentShader: shadowFragment, uniforms: { uAlpha: alpha } }));
    const picture = new Mesh(
      panelShape,
      new ShaderMaterial({
        ...options,
        fragmentShader: panelFragment,
        uniforms: { uMap: { value: texture }, uAlpha: alpha, uAngle: angle, uArc: { value: arc } },
      }),
    );
    // Shadows are drawn first so one panel's shadow never falls across its neighbour.
    shadow.renderOrder = 0;
    picture.renderOrder = 1;
    ring.add(shadow, picture);
    slots.push({ panel: picture, shadow, alpha, angle });
  });

  /** Sizes the canvas to the room available, and sets the camera so one panel is `panelPx` wide. */
  const resize = () => {
    const box = stage.getBoundingClientRect();
    if (!box.width) return;
    const card = box.width / 2.9; // the width of one flat still (see .closing-fan in globals.css)
    // The ring sits in the middle of the free space to the right of the words. A panel that is arriving
    // or leaving may run a little into the page margin, but never under the words.
    const leftEdge = text ? text.getBoundingClientRect().right + 24 : box.left;
    const margin = (stage.parentElement ?? stage).getBoundingClientRect().right - 8;
    const rightEdge = Math.max(box.right, margin, leftEdge + 1);
    const room = rightEdge - leftEdge;
    const panelPx = Math.max(1, Math.min(card * 0.9, room / 4.6));
    const width = Math.round(Math.min(room, panelPx * 5));
    const height = Math.round(panelPx * TALL * 1.5);
    canvas.style.left = `${(leftEdge + rightEdge) / 2 - box.left}px`;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);

    const distance = height / panelPx / (2 * Math.tan((FOV * Math.PI) / 360));
    const lift = 0.12; // the camera sits slightly above, which shows the curve of the ring
    camera.aspect = width / height;
    camera.position.set(0, Math.sin(lift) * distance, Math.cos(lift) * distance);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
  };

  let clock = 0;
  let turned = 0;
  let turnTarget = 0;
  const lean = { x: 0, y: 0, toX: 0, toY: 0 };

  const draw = (seconds: number) => {
    clock += seconds;
    const cycle = clock / CYCLE;
    const drift = Math.floor(cycle) + smooth(smooth(clamp(((cycle % 1) - REST) / (1 - REST))));
    const ease = 1 - Math.exp(-seconds * 5);
    turned += (turnTarget - turned) * ease;
    lean.x += (lean.toX - lean.x) * ease;
    lean.y += (lean.toY - lean.y) * ease;
    // A slow sway keeps the ring alive while it rests.
    rig.rotation.set(lean.y * 0.03, lean.x * 0.05 + Math.sin(clock * 0.7) * 0.018, 0);

    const count = slots.length;
    slots.forEach((slot, i) => {
      // Where this panel sits, in steps from the middle. Panels leaving one side come back on the other while unseen.
      const place = ((((i - drift - turned + count / 2) % count) + count) % count) - count / 2;
      slot.alpha.value = 1 - smooth(clamp((Math.abs(place) - FULL) / (GONE - FULL)));
      slot.angle.value = place * STEP;
      slot.panel.visible = slot.shadow.visible = slot.alpha.value > 0.002;
      slot.panel.rotation.y = slot.shadow.rotation.y = slot.angle.value;
    });
    renderer.render(scene, camera);
  };

  /* Only draw while the closing panel is on screen and the tab is in front. */
  let onScreen = false;
  let last = 0;
  const timings: number[] = [];
  let skipped = 0;
  const tick = (now: number) => {
    frame = 0;
    if (stopped || !onScreen || document.hidden) return;
    const gap = last ? now - last : 16;
    last = now;
    // Watch the first second or so. If the device cannot keep up, hand back to the flat stills.
    if (timings.length < 40 && ++skipped > 8) {
      timings.push(gap);
      if (timings.length === 40 && ([...timings].sort((a, b) => a - b)[20] ?? 0) > 42) {
        stop();
        onGiveUp();
        return;
      }
    }
    draw(Math.min(gap, 50) / 1000);
    frame = requestAnimationFrame(tick);
  };
  const wake = () => {
    if (frame || stopped || !onScreen || document.hidden) return;
    last = 0;
    frame = requestAnimationFrame(tick);
  };

  const watch = new IntersectionObserver(([entry]) => {
    onScreen = entry?.isIntersecting ?? false;
    wake();
  });
  watch.observe(panel);
  cleanups.push(() => watch.disconnect());

  const sizes = new ResizeObserver(() => {
    resize();
    if (!frame) draw(0);
  });
  sizes.observe(stage);
  if (text) sizes.observe(text);
  cleanups.push(() => sizes.disconnect());

  const listen = <K extends keyof WindowEventMap>(target: Window | Document | HTMLElement, type: K | "visibilitychange" | "webglcontextlost", fn: (e: Event) => void) => {
    target.addEventListener(type, fn, { passive: true });
    cleanups.push(() => target.removeEventListener(type, fn));
  };
  listen(window, "scroll", () => {
    const vh = window.innerHeight;
    turnTarget = SCROLL_TURN * clamp((vh - panel.getBoundingClientRect().top) / vh);
  });
  listen(window, "resize", () => {
    resize();
    if (!frame) draw(0);
  });
  listen(document, "visibilitychange", wake);
  listen(panel, "pointermove", (e) => {
    const { clientX, clientY } = e as PointerEvent;
    lean.toX = clamp((clientX / window.innerWidth) * 2 - 1, -1, 1);
    lean.toY = clamp((clientY / window.innerHeight) * 2 - 1, -1, 1);
  });
  listen(panel, "pointerleave", () => {
    lean.toX = lean.toY = 0;
  });
  listen(canvas, "webglcontextlost", () => {
    stop();
    onGiveUp();
  });

  resize();
  const vh = window.innerHeight;
  turned = turnTarget = SCROLL_TURN * clamp((vh - panel.getBoundingClientRect().top) / vh);
  draw(0);
  if (broken) {
    stop();
    throw new Error("The ring could not be drawn on this device");
  }
  onReady();

  return { stop };
}
