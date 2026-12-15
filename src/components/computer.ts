import { createFrameLimit } from "@/lib/frame-limit";
import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { skills } from "@/lib/data";

const ink = "#131310";
const paper = "#f5e9ca";
const green = "#a3e635";
const pink = "#ff90e8";
const blue = "#7dd3fc";
const yellow = "#fde047";

function texture(width: number, height: number) {
  const surface = document.createElement("canvas");
  surface.width = width;
  surface.height = height;
  const map = new T.CanvasTexture(surface);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  return { map, ctx: surface.getContext("2d")! };
}

function drawScreen(ctx: CanvasRenderingContext2D, index: number) {
  ctx.fillStyle = "#142622";
  ctx.fillRect(0, 0, 900, 660);
  ctx.fillStyle = green;
  ctx.shadowColor = "#a3e63566";
  ctx.shadowBlur = 16;
  ctx.textAlign = "center";
  const stack = skills[index - 1];
  if (stack) {
    ctx.font = "bold 58px monospace";
    ctx.fillText("$ ls ./" + stack.group.split(" ")[0].toLowerCase(), 450, 125);
    ctx.font = "bold 51px monospace";
    ctx.fillStyle = "#e3ffb6";
    for (let i = 0; i < stack.items.length; i += 2) {
      ctx.fillText(stack.items.slice(i, i + 2).join("   "), 450, 245 + i * 51);
    }
  } else {
    const pixels = ["  #  # #  #  ", " #   # #   # ", "#           #", " #   # #   # ", "  #   #   #  "];
    pixels.forEach((row, y) =>
      [...row].forEach((pixel, x) => {
        if (pixel === "#") ctx.fillRect(125 + x * 50, 122 + y * 50, 50, 50);
      }),
    );
    ctx.font = "bold 76px monospace";
    ctx.fillText("Hello, World!_", 450, 535);
  }
  ctx.shadowBlur = 0;
  ctx.fillStyle = "#0002";
  for (let i = 0; i < 660; i += 8) ctx.fillRect(0, i, 900, 3);
}

export function createComputer(canvas: HTMLCanvasElement) {
  const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true });
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-5, 5, 5, -5, 0.1, 50);
  camera.position.z = 20;
  const model = new T.Group();
  scene.add(model);
  const outline = new T.MeshBasicMaterial({ color: ink, side: T.BackSide });
  const materials = new Map<string, T.MeshBasicMaterial>();
  const cube = new T.BoxGeometry();
  // Share the unit cube and palette across keys, vents and case details.
  function box(
    parent: T.Object3D,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    color: string,
    stroke = 0,
    radius = 0,
  ) {
    if (!materials.has(color)) materials.set(color, new T.MeshBasicMaterial({ color }));
    const geometry = radius ? new RoundedBoxGeometry(w, h, d, 3, radius) : cube;
    const mesh = new T.Mesh(geometry, materials.get(color)!);
    if (!radius) mesh.scale.set(w, h, d);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    if (stroke) {
      const border = new T.Mesh(geometry, outline);
      border.scale.set(1 + stroke / w, 1 + stroke / h, 1 + stroke / d);
      mesh.add(border);
    }
    return mesh;
  }

  function decal(
    parent: T.Object3D,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    map: T.CanvasTexture,
  ) {
    const plane = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map, transparent: true }));
    plane.position.set(x, y, z);
    parent.add(plane);
    return plane;
  }

  const body = new T.Group();
  model.add(body);
  body.position.set(0, 0.55, -0.68);
  box(body, 0, 0, 0, 5.4, 5, 3.4, "#c5b597", 0.13, 0.085);
  box(body, 0, 0, 1.68, 5.4, 5, 0.12, paper, 0.075, 0.06);
  box(body, 0, 2.5, 0, 5.35, 0.03, 3.34, "#fff7df");
  // Ink seams keep the case legible against both themes.
  box(body, 0, 2.5, 1.71, 5.42, 0.065, 0.075, ink);
  for (const side of [-1, 1]) {
    box(body, side * 2.7, 0, 1.71, 0.065, 5, 0.075, ink);
    box(body, side * 2.7, 2.5, 0, 0.06, 0.065, 3.4, ink);
  }
  for (let i = 0; i < 14; i++) box(body, -1.95 + i * 0.3, 2.52, -0.85, 0.13, 0.02, 0.9, ink);
  for (const side of [-1, 1]) {
    for (let i = 0; i < 11; i++) box(body, side * 2.71, 1.47, -1.2 + i * 0.24, 0.03, 1.24, 0.105, ink);
    const sticker = texture(384, 240);
    sticker.ctx.fillStyle = pink;
    sticker.ctx.fillRect(0, 0, 384, 240);
    sticker.ctx.strokeStyle = ink;
    sticker.ctx.lineWidth = 34;
    sticker.ctx.strokeRect(0, 0, 384, 240);
    sticker.ctx.fillStyle = ink;
    sticker.ctx.font = "bold 155px monospace";
    sticker.ctx.fillText("</>", 52, 169);
    decal(body, side * 2.72, -0.78, 0, 1.85, 1.18, sticker.map).rotation.set(
      0,
      (side * Math.PI) / 2,
      0.18,
      "YXZ",
    );
  }

  box(body, 0, 0.39, 1.76, 4.75, 3.59, 0.13, "#b3a284", 0, 0.06);
  box(body, 0, 0.39, 1.83, 4.55, 3.39, 0.24, ink, 0, 0.12);
  box(body, 0, 0.39, 1.93, 4.34, 3.18, 0.09, "#142622", 0, 0.045);
  const display = texture(900, 660);
  decal(body, 0, 0.39, 1.98, 4.26, 3.12, display.map);
  const label = texture(240, 80);
  label.ctx.fillStyle = ink;
  label.ctx.font = "bold 73px monospace";
  label.ctx.fillText("PK-01", 5, 67);
  decal(body, -1.12, -1.88, 1.76, 1.12, 0.37, label.map);
  box(body, -2.07, -1.88, 1.78, 0.34, 0.34, 0.12, green, 0.09);
  box(body, 1.23, -1.88, 1.76, 2.12, 0.19, 0.05, ink);

  const base = new T.Group();
  model.add(base);
  base.position.set(0, -1.83, 2.64);
  base.rotation.x = 0.095;
  box(base, 0, 0, 0, 5.57, 0.27, 2.09, "#b6a78d", 0.09, 0.06);
  // Render the whole keyboard in two draws, including the ink outlines.
  const keyCount = 35;
  const keys = new T.InstancedMesh(cube, new T.MeshBasicMaterial(), keyCount);
  const borders = new T.InstancedMesh(cube, outline, keyCount);
  base.add(keys, borders);
  const keyTransforms: T.Matrix4[] = [];
  function positionKey(id: number, depth: number) {
    const matrix = keyTransforms[id];
    matrix.elements[13] = 0.21 - depth;
    keys.setMatrixAt(id, matrix);
    const border = matrix.clone();
    for (const axis of [0, 5, 10]) border.elements[axis] += 0.055;
    borders.setMatrixAt(id, border);
    keys.instanceMatrix.needsUpdate = borders.instanceMatrix.needsUpdate = true;
  }
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 10; col++) {
      const space = row === 3 && col === 2;
      const color = space
        ? yellow
        : !row && !col
          ? pink
          : col === 9 && row === 2
            ? green
            : col === 9 && row === 3
              ? blue
              : "#fff9ea";
      const id = keyTransforms.length;
      const matrix = new T.Matrix4().makeScale(space ? 3.125 : 0.455, 0.155, 0.382);
      matrix.setPosition((col - 4.5 + (space ? 2.5 : 0)) * 0.534, 0.21, (row - 1.5) * 0.47);
      keyTransforms.push(matrix);
      keys.setColorAt(id, new T.Color(color));
      positionKey(id, 0);
      if (space) col += 5;
    }
  }
  const mouse = box(model, 3.51, -1.91, 2.54, 0.86, 0.45, 1.32, paper, 0.09, 0.215);
  box(mouse, 0, 0.222, -0.25, 0.07, 0.016, 0.5, ink);
  box(mouse, 0, 0.225, 0, 0.78, 0.016, 0.06, ink);
  box(mouse, 0, 0.235, -0.2, 0.14, 0.1, 0.29, pink, 0.035);
  const wire = new T.CatmullRomCurve3([
    new T.Vector3(3.51, -1.98, 2.1),
    new T.Vector3(3.68, -1.99, 0.85),
    new T.Vector3(4, -2, -0.5),
    new T.Vector3(3.5, -2, -1.34),
    new T.Vector3(2.58, -1.81, -1.4),
  ]);
  model.add(new T.Mesh(new T.TubeGeometry(wire, 32, 0.051, 8), materials.get(ink)));
  const hatch = texture(512, 512);
  hatch.ctx.strokeStyle = "#746952";
  hatch.ctx.lineWidth = 3;
  for (let i = -512; i < 512; i += 12) {
    hatch.ctx.beginPath();
    hatch.ctx.moveTo(i, 0);
    hatch.ctx.lineTo(i + 512, 512);
    hatch.ctx.stroke();
  }
  decal(model, 0.18, -2.15, 0.73, 6, 6.35, hatch.map).rotation.x = -Math.PI / 2;

  const disk = new T.Group();
  scene.add(disk);
  box(disk, 0, 0, 0, 1.12, 1.1, 0.18, blue, 0.08);
  box(disk, 0.06, 0.334, 0.1, 0.66, 0.42, 0.04, paper, 0.04);
  box(disk, 0.22, 0.335, 0.13, 0.125, 0.31, 0.02, ink);
  box(disk, 0, -0.266, 0.1, 0.84, 0.51, 0.04, "#fff9ea", 0.04);
  box(disk, 0, -0.085, 0.13, 0.82, 0.115, 0.02, pink);
  box(disk, 0, -0.27, 0.13, 0.6, 0.035, 0.02, ink);
  box(disk, 0, -0.38, 0.13, 0.6, 0.035, 0.02, ink);
  disk.rotation.set(0.2, 0.42, 0.29);
  const star = new T.Group();
  scene.add(star);
  const shape = new T.Shape();
  shape.moveTo(0, 0.62);
  shape.lineTo(0.14, 0.14);
  shape.lineTo(0.53, 0);
  shape.lineTo(0.14, -0.14);
  shape.lineTo(0, -0.62);
  shape.lineTo(-0.14, -0.14);
  shape.lineTo(-0.53, 0);
  shape.lineTo(-0.14, 0.14);
  shape.closePath();
  const gem = new T.ExtrudeGeometry(shape, { depth: 0.16, bevelEnabled: false });
  star.add(new T.Mesh(gem, new T.MeshBasicMaterial({ color: yellow })));
  const rim = new T.Mesh(gem, outline);
  rim.scale.setScalar(1.23);
  rim.position.z = -0.04;
  star.add(rim);

  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const ray = new T.Raycaster();
  const pointer = new T.Vector2();
  let pitch = 0.35,
    yaw = -0.49,
    spin = 0;
  let frame = 0,
    previous = 0,
    elapsed = 0;
  const frameDue = createFrameLimit();
  let activeUntil = 0;
  let visible = false;
  function interact() {
    // Keep full speed through the damped return and disk spin.
    activeUntil = performance.now() + 700;
  }
  let pressed: number | "mouse" | undefined;
  let depth = 0;
  function depress(value: number) {
    depth = value;
    if (pressed === "mouse") mouse.position.y = -1.91 - value;
    else if (pressed !== undefined) positionKey(pressed, value);
  }
  let release = 0;
  model.rotation.set(pitch, yaw, 0);

  function render(now: number) {
    frame = 0;
    if (!visible || document.hidden) return;
    if (!reduced.matches && !frameDue(now, now < activeUntil ? 60 : 30)) {
      schedule();
      return;
    }
    const dt = Math.min(0.05, (now - previous) / 1000);
    previous = now;
    if (!reduced.matches) elapsed += dt;
    const smooth = (value: number, target: number) =>
      reduced.matches ? target : T.MathUtils.damp(value, target, 12, dt);
    model.rotation.x = smooth(model.rotation.x, pitch);
    model.rotation.y = smooth(model.rotation.y, yaw);
    disk.position.set(-3.86, 3.05 + 0.1 * Math.sin(elapsed * 1.8), 2);
    disk.rotation.y = smooth(disk.rotation.y, 0.42 + spin + 0.18 * Math.sin(elapsed));
    star.position.set(4.01, 2.49 + 0.13 * Math.cos(elapsed * 1.7), 2);
    star.rotation.y = 0.4 * Math.sin(elapsed * 1.7);
    star.rotation.z = -0.14 + 0.11 * Math.cos(elapsed);
    if (pressed !== undefined) {
      depress(smooth(depth, now < release && !reduced.matches ? 0.12 : 0));
      if ((now > release || reduced.matches) && depth < 0.002) {
        depress(0);
        pressed = undefined;
      }
    }
    renderer.render(scene, camera);
    if (!reduced.matches) schedule();
  }
  function schedule() {
    if (visible && !document.hidden && !frame) frame = requestAnimationFrame(render);
  }
  function resize() {
    const maxRatio = matchMedia("(pointer: coarse), (max-width: 640px)").matches ? 1.5 : 2;
    const size = Math.min(1056, Math.round(canvas.clientWidth * Math.min(devicePixelRatio, maxRatio)));
    if (size) renderer.setSize(size, size, false);
    schedule();
  }
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  });
  observer.observe(canvas);
  document.addEventListener("visibilitychange", schedule);
  reduced.addEventListener("change", schedule);
  resize();
  return {
    screen(index: number) {
      if (previous) interact();
      drawScreen(display.ctx, index);
      display.map.needsUpdate = true;
      schedule();
    },
    tilt(x: number, y: number, drag: boolean) {
      if (reduced.matches) return;
      interact();
      yaw = -0.49 + T.MathUtils.clamp(x, -1, 1) * (drag ? 1.18 : 0.22);
      pitch = 0.35 + T.MathUtils.clamp(y, -1, 1) * (drag ? 0.25 : 0.09);
    },
    press(x: number, y: number) {
      pointer.set(x, y);
      ray.setFromCamera(pointer, camera);
      const hit = ray.intersectObjects([disk, mouse, keys])[0];
      if (!reduced.matches) {
        depress(0);
        // A click outside the peripherals animates the space bar.
        pressed = hit && mouse.getObjectById(hit.object.id) ? "mouse" : (hit?.instanceId ?? 32);
        release = performance.now() + 150;
        spin += Math.PI * 2;
      }
      return hit && disk.getObjectById(hit.object.id) ? -1 : 1;
    },
    dispose() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", schedule);
      reduced.removeEventListener("change", schedule);
      keys.dispose();
      borders.dispose();
      scene.traverse((object) => {
        if (object instanceof T.Mesh) {
          object.geometry.dispose();
          object.material.map?.dispose();
          object.material.dispose();
        }
      });
      renderer.dispose();
    },
  };
}
