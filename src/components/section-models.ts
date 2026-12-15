import { createFrameLimit } from "@/lib/frame-limit";
import * as T from "three";

const ink = "#171515";
const cream = "#fff6db";
const lime = "#a3e635";
const pink = "#ff90e8";
const blue = "#7dd3fc";
const purple = "#c4b5fd";
const gold = "#fde047";
const orange = "#fdba74";

function makeModel(id: string) {
  const group = new T.Group();
  const cube = new T.BoxGeometry();
  const border = new T.MeshBasicMaterial({ color: ink, side: T.BackSide });
  const palette = new Map<string, T.MeshLambertMaterial>();

  function part(
    geometry: T.BufferGeometry,
    color: string,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    stroke = 0.075,
  ) {
    if (!palette.has(color)) palette.set(color, new T.MeshLambertMaterial({ color }));
    const mesh = new T.Mesh(geometry, palette.get(color)!);
    mesh.position.set(x, y, z);
    mesh.scale.set(w, h, d);
    if (stroke) {
      const edge = new T.Mesh(geometry, border);
      edge.scale.set(1 + stroke / w, 1 + stroke / h, 1 + stroke / d);
      mesh.add(edge);
    }
    group.add(mesh);
    return mesh;
  }
  function box(color: string, x: number, y: number, z: number, w: number, h: number, d: number, angle = 0) {
    const mesh = part(cube, color, x, y, z, w, h, d, color === ink ? 0 : 0.085);
    mesh.rotation.z = angle;
    return mesh;
  }
  function line(x: number, y: number, z: number, w: number, angle = 0) {
    box(ink, x, y, z, w, 0.068, 0.055, angle);
  }
  switch (id) {
    case "01": {
      // Developer ID
      box(lime, 0, 0, 0, 2.32, 1.66, 0.28);
      box(ink, 0, 0.68, 0.15, 0.61, 0.12, 0.04);
      box(cream, -0.53, -0.08, 0.16, 0.95, 1.13, 0.065);
      box(ink, -0.53, 0.07, 0.21, 0.37, 0.38, 0.07);
      box(ink, -0.53, -0.41, 0.21, 0.68, 0.32, 0.07);
      for (const x of [-0.61, -0.45]) box(lime, x, 0.09, 0.255, 0.062, 0.07, 0.035);
      for (let i = 0; i < 3; i++) line(0.54, 0.24 - i * 0.28, 0.165, i === 2 ? 0.48 : 0.76);
      break;
    }
    case "02": {
      // Processor
      for (let i = -2; i <= 2; i++) {
        box(cream, 0, i * 0.35, 0, 2.57, 0.15, 0.16);
        box(cream, i * 0.35, 0, 0, 0.15, 2.57, 0.16);
      }
      box(ink, 0, 0, 0, 1.95, 1.95, 0.4);
      box(blue, 0, 0, 0.22, 1.58, 1.58, 0.23);
      for (const side of [-1, 1]) {
        line(side * 0.44, 0.13, 0.35, 0.42, side * -0.76);
        line(side * 0.44, -0.13, 0.35, 0.42, side * 0.76);
      }
      line(0, 0, 0.35, 0.86, 1.25);
      break;
    }
    case "03": {
      // Source folder
      box(orange, 0, 0, -0.31, 2.34, 1.65, 0.15);
      box(orange, -0.64, 0.91, -0.31, 1.05, 0.33, 0.15);
      box(cream, 0, 0.09, 0, 2.1, 1.57, 0.19, -0.08);
      box(gold, 0, -0.14, 0.34, 2.37, 1.44, 0.15).rotation.x = 0.2;
      line(-0.62, -0.02, 0.5, 0.4, -0.68);
      line(-0.62, -0.27, 0.46, 0.4, 0.68);
      line(-0.15, -0.38, 0.445, 0.46);
      break;
    }
    case "04": {
      // Briefcase
      box(ink, 0, 0.87, 0, 1.03, 0.56, 0.24);
      box(cream, 0, 0.89, 0, 0.66, 0.22, 0.27);
      box(pink, 0, -0.13, 0, 2.39, 1.65, 0.68);
      box(ink, 0, 0.05, 0.35, 2.38, 0.085, 0.06);
      for (const side of [-1, 1]) {
        box(ink, side * 0.74, -0.13, 0.35, 0.15, 1.64, 0.05);
        box(gold, side * 0.74, 0.05, 0.42, 0.31, 0.4, 0.08);
      }
      break;
    }
    case "05": {
      // Textbooks
      [purple, cream, purple].forEach((color, i) => {
        const y = (i - 1) * 0.55;
        const x = i === 1 ? 0.12 : -0.12;
        box(color, x, y, 0, 2.02, 0.46, 1.6);
        box(cream, x + 0.09, y, 0.814, 1.8, 0.25, 0.045);
        line(x + 0.2, y, 0.85, 1.4);
      });
      box(pink, 0.44, 0.53, 0.88, 0.23, 0.51, 0.05);
      break;
    }
    case "06": {
      // Trophy
      for (const side of [-1, 1]) {
        part(new T.TorusGeometry(0.36, 0.095, 8, 24), orange, side * 0.73, 0.55, 0, 1, 1, 1);
      }
      part(new T.CylinderGeometry(0.84, 0.35, 1.16, 12), gold, 0, 0.49, 0, 1, 1, 1);
      box(gold, 0, -0.34, 0, 0.36, 0.58, 0.36);
      box(ink, 0, -0.84, 0, 1.52, 0.44, 1);
      box(orange, 0, -0.84, 0.51, 0.89, 0.22, 0.05);
      break;
    }
    case "07": {
      // Mail
      box(lime, 0, 0, 0, 2.42, 1.63, 0.32);
      for (const side of [-1, 1]) {
        line(side * 0.59, 0.31, 0.18, 1.51, side * 0.65);
        line(side * 0.77, -0.48, 0.18, 1.02, side * -0.65);
      }
      box(pink, 0, -0.14, 0.26, 0.42, 0.42, 0.14, Math.PI / 4);
      break;
    }
  }
  return group;
}

// One small WebGL surface supplies every heading. Each 2D canvas retains
// its last frame so idle and offscreen objects need no rendering.
export function mountModels(canvases: HTMLCanvasElement[]) {
  const surface = document.createElement("canvas");
  const gl = surface.getContext("webgl2", { alpha: true, antialias: true });
  if (!gl) return;
  const renderer = new T.WebGLRenderer({ canvas: surface, context: gl, alpha: true, antialias: true });
  const compact = matchMedia("(max-width: 639px)");
  function resize() {
    const size = compact.matches ? 128 : 256;
    renderer.setSize(size, size, false);
    for (const canvas of canvases) canvas.width = canvas.height = size;
  }
  resize();
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-1.8, 1.8, 1.8, -1.8, 0.1, 20);
  camera.position.z = 8;
  const sun = new T.DirectionalLight(0xffffff, 2.1);
  sun.position.set(-3, 6, 5);
  scene.add(sun, new T.AmbientLight(0xffffff, 1.95));
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const controller = new AbortController();
  const options = { signal: controller.signal };
  compact.addEventListener("change", resize, options);
  const cleanups = canvases.map((canvas) => {
    const ctx = canvas.getContext("2d")!;
    const model = makeModel(canvas.dataset.sectionArt!);
    const frameDue = createFrameLimit();
    const home = -0.46;
    let target = home,
      pitch = 0.32,
      frame = 0,
      last = 0,
      visible = false;
    model.rotation.set(pitch, home, -0.12);
    function draw(now: number) {
      frame = 0;
      if (!visible) return;
      if (!motion.matches && !frameDue(now, 60)) {
        schedule();
        return;
      }
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const r = model.rotation;
      r.y = motion.matches ? home : T.MathUtils.damp(r.y, target, 10, dt);
      r.x = motion.matches ? 0.32 : T.MathUtils.damp(r.x, pitch, 10, dt);
      scene.add(model);
      renderer.render(scene, camera);
      scene.remove(model);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(surface, 0, 0);
      if (!motion.matches && Math.abs(r.y - target) + Math.abs(r.x - pitch) > 0.002) schedule();
    }
    function schedule() {
      if (!frame && visible) frame = requestAnimationFrame(draw);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) {
        model.rotation.y = home - 0.62;
        schedule();
      }
    });
    canvas.dataset.ready = "";
    observer.observe(canvas);
    canvas.addEventListener(
      "pointermove",
      (event) => {
        const bounds = canvas.getBoundingClientRect();
        target = home + 1.45 * ((event.clientX - bounds.left) / bounds.width - 0.5);
        pitch = 0.32 + 0.85 * ((event.clientY - bounds.top) / bounds.height - 0.5);
        schedule();
      },
      options,
    );
    canvas.addEventListener(
      "pointerleave",
      () => {
        target = home;
        pitch = 0.32;
        schedule();
      },
      options,
    );
    compact.addEventListener("change", schedule, options);
    motion.addEventListener("change", schedule, options);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      delete canvas.dataset.ready;
      model.traverse((child) => {
        if (child instanceof T.Mesh) {
          child.geometry.dispose();
          child.material.dispose();
        }
      });
    };
  });
  return () => {
    controller.abort();
    cleanups.forEach((cleanup) => cleanup());
    renderer.dispose();
  };
}
