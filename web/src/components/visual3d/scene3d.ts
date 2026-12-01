// three.js engine for step-by-step 3-D explanations (types in src/lib/visual3d.ts). Loaded only in the browser,
// only when a 3-D explanation is opened. Between steps every object with the same id is tweened (moves, turns,
// folds, flips, fades); new objects fade in and removed ones fade out; the camera glides to the step's view.
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { VIEWS, type Camera, type Obj, type Step, type FaceName } from "@/lib/visual3d";

const INK = "#1f2340";
const ANIM = new Set(["pos", "rot", "angle", "opacity", "at", "spin", "flipX", "flipY", "yaw", "foldX", "foldY", "points", "from", "to", "size"]);
const structKey = (o: Obj) => JSON.stringify(Object.fromEntries(Object.entries(o).filter(([k]) => !ANIM.has(k))));
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const rad = THREE.MathUtils.degToRad;

function lerpVal(a: unknown, b: unknown, t: number): unknown {
  if (typeof a === "number" && typeof b === "number") return a + (b - a) * t;
  if (Array.isArray(a) && Array.isArray(b) && a.length === b.length) return b.map((v, i) => lerpVal(a[i], v, t));
  return b;
}
function lerpObj(a: Obj, b: Obj, t: number): Obj {
  const out: Record<string, unknown> = { ...b };
  for (const k of Object.keys(b)) if (ANIM.has(k) && k in a) out[k] = lerpVal((a as Record<string, unknown>)[k], (b as Record<string, unknown>)[k], t);
  if (!("opacity" in b) && "opacity" in a) out.opacity = lerpVal((a as { opacity?: number }).opacity, 1, t);
  return out as Obj;
}

function canvasTexture(draw: (c: CanvasRenderingContext2D, w: number, h: number) => void, w = 256, h = 256) {
  const cv = document.createElement("canvas");
  cv.width = w; cv.height = h;
  draw(cv.getContext("2d")!, w, h);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}
const textTex = (text: string, color = INK, bg = "rgba(0,0,0,0)", bold = true, cw = 256, mirror = false) => canvasTexture((c, w, h) => {
  c.fillStyle = bg; c.fillRect(0, 0, w, h);
  if (mirror) { c.translate(w, h); c.rotate(Math.PI); }
  c.fillStyle = color; c.textAlign = "center"; c.textBaseline = "middle";
  let size = 150; c.font = `${bold ? "800" : "600"} ${size}px Inter, Nunito, system-ui, sans-serif`;
  while (c.measureText(text).width > w * 0.9 && size > 20) { size -= 6; c.font = `${bold ? "800" : "600"} ${size}px Inter, system-ui, sans-serif`; }
  c.fillText(text, w / 2, h / 2 + size * 0.04);
}, cw, 256);
const PIPS: Record<number, [number, number][]> = { 1: [[.5, .5]], 2: [[.27, .27], [.73, .73]], 3: [[.25, .25], [.5, .5], [.75, .75]], 4: [[.27, .27], [.73, .27], [.27, .73], [.73, .73]], 5: [[.25, .25], [.75, .25], [.5, .5], [.25, .75], [.75, .75]], 6: [[.27, .22], [.73, .22], [.27, .5], [.73, .5], [.27, .78], [.73, .78]] };
const pipTex = (n: number) => canvasTexture((c, w, h) => {
  c.fillStyle = "#f8fafc"; c.fillRect(0, 0, w, h); c.fillStyle = "#e11d48";
  for (const [x, y] of PIPS[n] ?? []) { c.beginPath(); c.arc(x * w, y * h, w * 0.085, 0, Math.PI * 2); c.fill(); }
});
// BoxGeometry material order: +x, -x, +y, -y, +z, -z
const FACE_ORDER: FaceName[] = ["right", "left", "top", "bottom", "front", "back"];

function mat(color: string, opts: Partial<THREE.MeshStandardMaterialParameters> = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.75, metalness: 0, ...opts });
}
function edges(geom: THREE.BufferGeometry, color = INK) {
  return new THREE.LineSegments(new THREE.EdgesGeometry(geom, 20), new THREE.LineBasicMaterial({ color }));
}

type Node = { obj: Obj; cur?: Obj; group: THREE.Object3D; key: string };

export class Scene3D {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera: THREE.PerspectiveCamera;
  private controls: OrbitControls;
  private nodes = new Map<string, Node>();
  private frames = new Map<string, THREE.Group>(); // panel hinge frames, for children
  private root = new THREE.Group();
  private raf = 0;
  private tween: { from: Map<string, Obj>; to: Map<string, Obj>; start: number; dur: number; camFrom: [THREE.Vector3, THREE.Vector3]; camTo: [THREE.Vector3, THREE.Vector3] } | null = null;
  private ro: ResizeObserver;
  private pulse = 0;

  constructor(private el: HTMLElement, private reduced = false) {
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    this.renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    el.appendChild(this.renderer.domElement);
    this.renderer.domElement.style.touchAction = "none";
    this.camera = new THREE.PerspectiveCamera(32, 1, 0.05, 200);
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.enablePan = false;
    // Like the books' drawings: tops lightest, fronts a little darker, right sides darkest.
    this.scene.add(new THREE.HemisphereLight("#ffffff", "#c9cede", 1.55));
    const sun = new THREE.DirectionalLight("#ffffff", 1.35);
    sun.position.set(-3, 10, 6);
    this.scene.add(sun);
    const fill = new THREE.DirectionalLight("#ffffff", 0.45);
    fill.position.set(4, -3, 5);
    this.scene.add(fill);
    this.scene.add(this.root);
    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(el);
    this.resize();
    const loop = (now: number) => { this.raf = requestAnimationFrame(loop); this.frame(now); };
    this.raf = requestAnimationFrame(loop);
  }

  dispose() {
    cancelAnimationFrame(this.raf);
    this.ro.disconnect();
    this.controls.dispose();
    this.root.traverse((o) => { const m = o as THREE.Mesh; m.geometry?.dispose(); const mm = m.material; (Array.isArray(mm) ? mm : mm ? [mm] : []).forEach((x) => { (x as THREE.MeshBasicMaterial).map?.dispose(); x.dispose(); }); });
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }

  private resize() {
    const w = this.el.clientWidth || 300;
    const h = this.el.clientHeight || 300;
    this.renderer.setSize(w, h, false);
    this.renderer.domElement.style.width = "100%";
    this.renderer.domElement.style.height = "100%";
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  /** Shows a step: animated from the current scene unless `instant`. */
  show(step: Step, instant = false) {
    const to = new Map(step.objects.map((o) => [o.id, o]));
    const from = new Map<string, Obj>();
    for (const [id, n] of this.nodes) from.set(id, n.cur ?? n.obj);
    this.stepIds = new Set(to.keys());
    // build or rebuild nodes for the target state (parents before children)
    const ordered = [...step.objects].sort((a, b) => depth(a, to) - depth(b, to));
    for (const o of ordered) {
      const n = this.nodes.get(o.id);
      if (!n || n.key !== structKey(o)) {
        if (n) this.remove(o.id);
        this.add(o);
        if (!from.has(o.id)) from.set(o.id, { ...o, opacity: 0 } as Obj);
      }
    }
    for (const [id, o] of from) if (!to.has(id)) to.set(id, { ...o, opacity: 0 } as Obj);
    // where the camera should end up: fit the final scene
    for (const [id, o] of to) this.apply(id, o);
    const camTo = this.cameraFor(step.camera);
    for (const [id, o] of from) if (this.nodes.has(id)) this.apply(id, o);
    const dur = instant || this.reduced ? 0 : 1100;
    this.tween = { from, to, start: performance.now(), dur, camFrom: [this.camera.position.clone(), this.controls.target.clone()], camTo };
    if (!this.nodes.size || instant) this.tween.camFrom = camTo;
  }

  /** Puts the camera back on the step's view after the student has turned the model. */
  resetView(step: Step) {
    const camTo = this.cameraFor(step.camera);
    this.tween = { from: new Map(), to: new Map(), start: performance.now(), dur: this.reduced ? 0 : 600, camFrom: [this.camera.position.clone(), this.controls.target.clone()], camTo };
  }

  snapshot() { return this.renderer.domElement.toDataURL("image/png"); }

  private cameraFor(c: Camera = {}): [THREE.Vector3, THREE.Vector3] {
    // fit the solid things, not the floating labels
    const box = new THREE.Box3();
    this.root.updateMatrixWorld(true);
    this.root.traverse((x) => {
      if (!(x as THREE.Mesh).isMesh && !(x as THREE.Sprite).isSprite) return;
      let vis = x.visible;
      x.traverseAncestors((a) => { if (!a.visible) vis = false; });
      if (!vis) return;
      // labels count by their centre, so they stay on screen without shrinking the model
      if ((x as THREE.Sprite).isSprite) box.expandByPoint(x.getWorldPosition(new THREE.Vector3()));
      else box.expandByObject(x);
    });
    const centre = c.target ? new THREE.Vector3(...c.target) : box.isEmpty() ? new THREE.Vector3() : box.getCenter(new THREE.Vector3());
    const size = box.isEmpty() ? 3 : box.getSize(new THREE.Vector3()).length();
    const v = c.view ? VIEWS[c.view] : VIEWS.iso;
    const yaw = rad(c.yaw ?? v.yaw);
    const pitch = rad(c.pitch ?? v.pitch);
    // fit the bounding sphere into the narrower of the two viewing angles (wide boxes: height, phones: width)
    const vHalf = rad(this.camera.fov / 2);
    const hHalf = Math.atan(Math.tan(vHalf) * this.camera.aspect);
    const dir = new THREE.Vector3(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch));
    let dist = (size / 2 / Math.sin(Math.min(vHalf, hHalf))) * 1.02;
    if (!box.isEmpty()) {
      // fit what the camera actually sees: the box corners measured along the screen's right and up directions
      const right = new THREE.Vector3(0, 1, 0).cross(dir).normalize();
      if (right.lengthSq() < 1e-6) right.set(1, 0, 0);
      const up = dir.clone().cross(right).normalize();
      let ex = 0, ey = 0, ez = 0;
      for (const x of [box.min.x, box.max.x]) for (const y of [box.min.y, box.max.y]) for (const z of [box.min.z, box.max.z]) {
        const p = new THREE.Vector3(x, y, z).sub(centre);
        ex = Math.max(ex, Math.abs(p.dot(right))); ey = Math.max(ey, Math.abs(p.dot(up))); ez = Math.max(ez, Math.abs(p.dot(dir)));
      }
      dist = Math.max(ex / Math.tan(hHalf), ey / Math.tan(vHalf)) * 1.18 + ez * 0.5;
    }
    dist /= c.zoom ?? 1;
    const pos = dir.multiplyScalar(dist).add(centre);
    return [pos, centre];
  }

  private frame(now: number) {
    this.pulse = now / 1000;
    const tw = this.tween;
    if (tw) {
      const t = tw.dur ? Math.min(1, (now - tw.start) / tw.dur) : 1;
      const e = ease(t);
      for (const [id, o] of tw.to) {
        const a = tw.from.get(id) ?? o;
        if (this.nodes.has(id)) this.apply(id, lerpObj(a, o, e));
      }
      this.camera.position.lerpVectors(tw.camFrom[0], tw.camTo[0], e);
      this.controls.target.lerpVectors(tw.camFrom[1], tw.camTo[1], e);
      if (t >= 1) {
        for (const id of [...this.nodes.keys()]) if (!this.stepIds.has(id)) this.remove(id);
        for (const [id, o] of tw.to) { const n = this.nodes.get(id); if (n) n.obj = o; }
        this.tween = null;
      }
    }
    // glowing objects pulse gently
    for (const n of this.nodes.values()) if (n.obj.glow) n.group.traverse((x) => { const m = (x as THREE.Mesh).material as THREE.MeshStandardMaterial; if (m && "emissiveIntensity" in m) m.emissiveIntensity = 0.25 + 0.2 * Math.sin(this.pulse * 4); });
    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  }

  private stepIds = new Set<string>();

  private remove(id: string) {
    const n = this.nodes.get(id);
    if (!n) return;
    n.group.parent?.remove(n.group);
    this.nodes.delete(id);
    this.frames.delete(id);
  }

  private add(o: Obj) {
    const group = this.build(o);
    const parent = o.kind === "panel" && o.parent ? this.frames.get(o.parent) ?? this.root : this.root;
    parent.add(group);
    this.nodes.set(o.id, { obj: o, group, key: structKey(o) });
  }

  private build(o: Obj): THREE.Object3D {
    const g = new THREE.Group();
    const glowMat = (c: string) => mat(c, o.glow ? { emissive: new THREE.Color("#ffb020"), emissiveIntensity: 0.35 } : {});
    switch (o.kind) {
      case "cube": {
        const [sx, sy, sz] = o.size ?? [1, 1, 1];
        const geom = new THREE.BoxGeometry(sx, sy, sz);
        const faceTex = (f: FaceName) => {
          return textTex(o.faceText![f]!, INK, o.faces?.[f] ?? o.color ?? "#ffffff");
        };
        const mats = FACE_ORDER.map((f) => o.faceText?.[f]
          ? new THREE.MeshStandardMaterial({ map: faceTex(f), roughness: 0.8 })
          : glowMat(o.faces?.[f] ?? o.color ?? "#c7d2fe"));
        const mesh = new THREE.Mesh(geom, mats);
        mesh.position.set(sx / 2, sy / 2, sz / 2);
        const e = edges(geom, o.glow ? "#d97706" : INK);
        e.position.copy(mesh.position);
        g.add(mesh, e);
        if (o.label) g.add(sprite(o.label, [sx / 2, sy + 0.45, sz / 2], 0.7));
        break;
      }
      case "die": {
        const s = o.size ?? 1;
        const geom = new THREE.BoxGeometry(s, s, s);
        const mats = FACE_ORDER.map((f) => o.faces[f] ? new THREE.MeshStandardMaterial({ map: pipTex(o.faces[f]!), roughness: 0.8 }) : mat("#f8fafc"));
        const mesh = new THREE.Mesh(geom, mats);
        mesh.position.set(s / 2, s / 2, s / 2);
        const e = edges(geom);
        e.position.copy(mesh.position);
        g.add(mesh, e);
        break;
      }
      case "panel": {
        const frame = new THREE.Group();
        const x0 = o.x0 ?? 0, z0 = o.z0 ?? 0, lift = o.lift ?? 0;
        const geom = new THREE.BoxGeometry(o.w, 0.03, o.h);
        const clear = o.clearPaper ? { transparent: true, opacity: 0.28, depthWrite: false } : {};
        const top = o.clearPaper ? mat(o.color ?? "#f8fafc", clear) : glowMat(o.color ?? "#fde68a");
        const under = mat(o.back ?? o.color ?? "#fde68a", clear);
        const mesh = new THREE.Mesh(geom, [under, under, top, under, under, under]);
        mesh.position.set(x0 + o.w / 2, lift, z0 + o.h / 2);
        const e = edges(geom);
        e.position.copy(mesh.position);
        frame.add(mesh, e);
        const onFace = (m: THREE.Object3D, x: number, z: number, side: 1 | -1) => { m.position.set(x, lift + side * 0.017, z); m.rotation.x = side === 1 ? -Math.PI / 2 : Math.PI / 2; frame.add(m); };
        for (const c of o.cells ?? []) for (const side of [1, -1] as const) onFace(new THREE.Mesh(new THREE.PlaneGeometry(0.98, 0.98), new THREE.MeshBasicMaterial({ color: c.color })), x0 + c.x + 0.5, z0 + c.z + 0.5, side);
        if (o.grid) {
          const pts: THREE.Vector3[] = [];
          for (let i = 1; i < o.w; i++) pts.push(new THREE.Vector3(x0 + i, 0, z0), new THREE.Vector3(x0 + i, 0, z0 + o.h));
          for (let j = 1; j < o.h; j++) pts.push(new THREE.Vector3(x0, 0, z0 + j), new THREE.Vector3(x0 + o.w, 0, z0 + j));
          for (const side of [1, -1]) { const l = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: "#64748b" })); l.position.y = lift + side * 0.018; frame.add(l); }
        }
        for (const [hx, hz] of o.holes ?? []) for (const side of [1, -1] as const) {
          onFace(new THREE.Mesh(new THREE.CircleGeometry(0.2, 28), new THREE.MeshBasicMaterial({ color: INK })), x0 + hx, z0 + hz, side);
          onFace(new THREE.Mesh(new THREE.RingGeometry(0.2, 0.25, 28), new THREE.MeshBasicMaterial({ color: "#ffffff" })), x0 + hx, z0 + hz, side);
        }
        for (const [ax, az, r, a0, sweep] of o.arcs ?? []) for (const side of [1, -1] as const) {
          const disc = new THREE.Mesh(new THREE.CircleGeometry(r, 40, rad(a0), rad(sweep)), new THREE.MeshBasicMaterial({ color: "#ffffff", side: THREE.DoubleSide }));
          disc.position.set(x0 + ax, lift + side * 0.02, z0 + az); disc.rotation.x = -Math.PI / 2; frame.add(disc);
        }
        if (o.text) for (const side of [1, -1] as const) {
          const p = new THREE.Mesh(new THREE.PlaneGeometry(Math.min(o.w, o.h) * 0.8, Math.min(o.w, o.h) * 0.8), new THREE.MeshBasicMaterial({ map: textTex(o.text, o.textColor), transparent: true }));
          onFace(p, x0 + o.w / 2, z0 + o.h / 2, side);
          if (side === -1) p.rotation.z = Math.PI;
        }
        g.add(frame);
        this.frames.set(o.id, frame);
        break;
      }
      case "solid": {
        const [w, h, d] = o.size;
        let geom: THREE.BufferGeometry;
        if (o.shape === "prism") {
          const s = new THREE.Shape([new THREE.Vector2(-w / 2, 0), new THREE.Vector2(w / 2, 0), new THREE.Vector2(0, h)]);
          geom = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }).translate(0, 0, -d / 2);
        } else if (o.shape === "lshape") {
          const s = new THREE.Shape([new THREE.Vector2(-w / 2, 0), new THREE.Vector2(w / 2, 0), new THREE.Vector2(w / 2, h / 2), new THREE.Vector2(0, h / 2), new THREE.Vector2(0, h), new THREE.Vector2(-w / 2, h)]);
          geom = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }).translate(0, 0, -d / 2);
        } else if (o.shape === "pyramid") geom = new THREE.ConeGeometry(w / Math.SQRT2, h, 4, 1).rotateY(Math.PI / 4).translate(0, h / 2, 0);
        else if (o.shape === "cone") geom = new THREE.ConeGeometry(w / 2, h, 48).translate(0, h / 2, 0);
        else if (o.shape === "cylinder") geom = new THREE.CylinderGeometry(w / 2, w / 2, h, 48).translate(0, h / 2, 0);
        else if (o.shape === "pointer") {
          // a flat arrow lying on the floor, pointing to -z ("North" in a top view); turn it with rot [0, angle, 0]
          const s = new THREE.Shape([new THREE.Vector2(0, d / 2), new THREE.Vector2(w / 2, 0), new THREE.Vector2(w / 5, 0), new THREE.Vector2(w / 5, -d / 2), new THREE.Vector2(-w / 5, -d / 2), new THREE.Vector2(-w / 5, 0), new THREE.Vector2(-w / 2, 0)]);
          geom = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false }).rotateX(-Math.PI / 2);
        } else geom = new THREE.SphereGeometry(w / 2, 40, 24).translate(0, w / 2, 0);
        let mesh: THREE.Mesh;
        if (o.shade) {
          // colour every triangle by the direction it faces once the solid is turned
          const flat = geom.toNonIndexed();
          flat.computeVertexNormals();
          const rot = new THREE.Euler(...((o.rot ?? [0, 0, 0]).map(rad) as [number, number, number]));
          const nrm = flat.getAttribute("normal");
          const cols: number[] = [];
          const base = new THREE.Color(o.color ?? "#86efac");
          for (let k = 0; k < nrm.count; k += 3) {
            const n = new THREE.Vector3(nrm.getX(k) + nrm.getX(k + 1) + nrm.getX(k + 2), nrm.getY(k) + nrm.getY(k + 1) + nrm.getY(k + 2), nrm.getZ(k) + nrm.getZ(k + 1) + nrm.getZ(k + 2)).normalize().applyEuler(rot);
            const ax = Math.abs(n.x), ay = Math.abs(n.y), az = Math.abs(n.z);
            const face: FaceName = ay >= ax && ay >= az ? (n.y > 0 ? "top" : "bottom") : ax >= az ? (n.x > 0 ? "right" : "left") : n.z > 0 ? "front" : "back";
            const c = o.shade[face] ? new THREE.Color(o.shade[face]) : base;
            for (let j = 0; j < 3; j++) cols.push(c.r, c.g, c.b);
          }
          flat.setAttribute("color", new THREE.Float32BufferAttribute(cols, 3));
          mesh = new THREE.Mesh(flat, mat("#ffffff", { vertexColors: true, ...(o.glow ? { emissive: new THREE.Color("#ffb020"), emissiveIntensity: 0.35 } : {}) }));
        } else mesh = new THREE.Mesh(geom, glowMat(o.color ?? "#86efac"));
        g.add(mesh, edges(geom, o.glow ? "#d97706" : INK));
        for (const p of o.dots ?? []) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 12), new THREE.MeshBasicMaterial({ color: "#e11d48" })); s.position.set(...p); g.add(s); }
        break;
      }
      case "card": {
        const tex = canvasTexture((c, w, h) => {
          if (!o.clear) { c.fillStyle = o.color ?? "#ffffff"; c.fillRect(0, 0, w, h); }
          for (const sh of o.shapes ?? []) {
            c.beginPath(); sh.pts.forEach(([x, y], k) => (k ? c.lineTo(x * w, y * h) : c.moveTo(x * w, y * h)));
            if (!sh.open) { c.closePath(); c.fillStyle = sh.color ?? "#a5b4fc"; c.fill(); }
            c.strokeStyle = sh.stroke ?? INK; c.lineWidth = sh.width ?? 6; c.lineJoin = "round"; c.lineCap = "round"; c.stroke();
          }
          if (o.grid) {
            const [gc, gr] = o.grid; c.strokeStyle = "#64748b"; c.lineWidth = 4;
            for (let k = 1; k < gc; k++) { c.beginPath(); c.moveTo((k / gc) * w, 0); c.lineTo((k / gc) * w, h); c.stroke(); }
            for (let k = 1; k < gr; k++) { c.beginPath(); c.moveTo(0, (k / gr) * h); c.lineTo(w, (k / gr) * h); c.stroke(); }
          }
          for (const [x, y] of o.dots ?? []) { c.fillStyle = INK; c.beginPath(); c.arc(x * w, y * h, Math.min(w, h) * 0.06, 0, Math.PI * 2); c.fill(); }
          if (o.dial) {
            c.strokeStyle = INK; c.lineWidth = 8; c.beginPath(); c.arc(w / 2, h / 2, w * 0.46, 0, Math.PI * 2); c.stroke();
            c.fillStyle = INK; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `700 ${w * 0.085}px Inter, system-ui, sans-serif`;
            for (let k = 1; k <= 12; k++) { const a = (k / 12) * Math.PI * 2; c.fillText(String(k), w / 2 + Math.sin(a) * w * 0.37, h / 2 - Math.cos(a) * h * 0.37); }
            c.beginPath(); c.arc(w / 2, h / 2, w * 0.025, 0, Math.PI * 2); c.fill();
          }
          if (o.hand) {
            c.strokeStyle = o.ink ?? "#e11d48"; c.lineWidth = w * 0.03; c.lineCap = "round";
            c.beginPath(); c.moveTo(w / 2, h / 2); c.lineTo(w / 2, h * 0.16); c.stroke();
            c.fillStyle = o.ink ?? "#e11d48"; c.beginPath(); c.moveTo(w / 2, h * 0.1); c.lineTo(w * 0.46, h * 0.2); c.lineTo(w * 0.54, h * 0.2); c.closePath(); c.fill();
          }
          if (o.pixels) {
            const rows = o.pixels.length, cols = o.pixels[0].length, cw = w / cols, ch = h / rows;
            o.pixels.forEach((row, r) => [...row].forEach((ch2, k) => { c.fillStyle = ch2 === "#" ? (o.ink ?? INK) : ch2 === "o" ? "#f97316" : "#ffffff"; c.fillRect(k * cw, r * ch, cw, ch); c.strokeStyle = "#94a3b8"; c.lineWidth = 3; c.strokeRect(k * cw, r * ch, cw, ch); }));
          } else if (o.flag) {
            c.strokeStyle = INK; c.lineWidth = w * 0.03; c.beginPath(); c.moveTo(w * 0.3, h * 0.92); c.lineTo(w * 0.3, h * 0.1); c.stroke();
            c.fillStyle = INK; c.beginPath(); c.arc(w * 0.3, h * 0.92, w * 0.035, 0, Math.PI * 2); c.fill();
            c.fillStyle = "#ef4444"; c.beginPath(); c.moveTo(w * 0.3, h * 0.1); c.lineTo(w * 0.8, h * 0.22); c.lineTo(w * 0.3, h * 0.34); c.closePath(); c.fill();
          } else if (o.text) {
            c.fillStyle = o.ink ?? "#4f46e5"; c.textAlign = "center"; c.textBaseline = "middle";
            let size = h * 0.7; c.font = `800 ${size}px Inter, system-ui, sans-serif`;
            while (c.measureText(o.text).width > w * 0.92 && size > 12) { size -= 4; c.font = `800 ${size}px Inter, system-ui, sans-serif`; }
            c.fillText(o.text, w / 2, h / 2);
          }
          if (!o.clear) { c.strokeStyle = "#cbd5e1"; c.lineWidth = 6; c.strokeRect(0, 0, w, h); }
        }, 512, Math.round(512 * (o.h / o.w)));
        const inner = new THREE.Mesh(new THREE.PlaneGeometry(o.w, o.h), new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide, transparent: true }));
        inner.name = "card";
        g.add(inner);
        break;
      }
      case "plane": {
        const mesh = new THREE.Mesh(new THREE.BoxGeometry(o.w, o.h, 0.02), mat(o.color ?? "#93c5fd", { transparent: true, opacity: 0.45 }));
        mesh.position.y = 0;
        g.add(mesh);
        break;
      }
      case "label": g.add(sprite(o.text, [0, 0, 0], o.size ?? 0.6, o.color)); break;
      case "line": {
        const geom = new THREE.BufferGeometry().setFromPoints(o.points.map((p) => new THREE.Vector3(...p)));
        const line = new THREE.Line(geom, o.dashed ? new THREE.LineDashedMaterial({ color: o.color ?? "#e11d48", dashSize: 0.18, gapSize: 0.12 }) : new THREE.LineBasicMaterial({ color: o.color ?? "#e11d48" }));
        line.computeLineDistances();
        line.name = "line";
        g.add(line);
        // a thicker tube so the line is easy to see
        if (o.points.length >= 2 && !o.dashed) {
          const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(o.points.map((p) => new THREE.Vector3(...p)), false, "catmullrom", 0), 64, (o.width ?? 0.05), 8), new THREE.MeshBasicMaterial({ color: o.color ?? "#e11d48" }));
          g.add(tube);
        }
        break;
      }
      case "arrow": {
        const dir = new THREE.Vector3(...o.to).sub(new THREE.Vector3(...o.from));
        g.add(new THREE.ArrowHelper(dir.clone().normalize(), new THREE.Vector3(...o.from), dir.length(), new THREE.Color(o.color ?? "#e11d48").getHex(), 0.3, 0.18));
        break;
      }
    }
    g.traverse((x) => { const m = (x as THREE.Mesh).material; (Array.isArray(m) ? m : m ? [m] : []).forEach((mm) => { mm.userData.baseOpacity = mm.opacity; mm.userData.alphaMap = !!(mm as THREE.MeshBasicMaterial).map && mm.transparent; }); });
    return g;
  }

  private apply(id: string, o: Obj) {
    const n = this.nodes.get(id);
    if (!n) return;
    n.cur = o;
    const g = n.group;
    const op = o.opacity ?? 1;
    g.visible = op > 0.01;
    g.traverse((x) => { const m = (x as THREE.Mesh).material; (Array.isArray(m) ? m : m ? [m] : []).forEach((mm) => { const base = mm.userData.baseOpacity ?? 1; const tr = op < 0.995 || base < 1 || !!mm.userData.alphaMap; if (tr !== mm.transparent) mm.needsUpdate = true; mm.transparent = tr; mm.opacity = base * op; mm.depthWrite = op > 0.98 && base >= 1; }); });
    switch (o.kind) {
      case "cube": case "die": g.position.set(...o.pos); break;
      case "panel": {
        const frame = this.frames.get(id)!;
        frame.position.set(...(o.at ?? [0, 0, 0]));
        frame.rotation.set(0, 0, 0);
        if (o.axis === "x") frame.rotation.x = rad(o.angle ?? 0); else frame.rotation.z = rad(o.angle ?? 0);
        break;
      }
      case "solid": g.position.set(...o.pos); g.rotation.set(...((o.rot ?? [0, 0, 0]).map(rad) as [number, number, number])); break;
      case "card": {
        g.position.set(...o.pos);
        g.rotation.set(0, rad(o.yaw ?? 0), 0);
        const inner = g.getObjectByName("card")!;
        inner.rotation.order = "ZYX";
        inner.rotation.set(rad(o.foldX ?? 0), rad(o.foldY ?? 0), -rad(o.spin ?? 0));
        inner.scale.set(o.flipX ?? 1, o.flipY ?? 1, 1);
        break;
      }
      case "plane": g.position.set(...o.pos); g.rotation.set(...((o.rot ?? [0, 0, 0]).map(rad) as [number, number, number])); break;
      case "label": g.position.set(...o.pos); break;
      case "line": case "arrow": break;
    }
  }
}

function depth(o: Obj, all: Map<string, Obj>): number {
  let d = 0;
  let p = o.kind === "panel" ? o.parent : undefined;
  while (p && d < 20) { d++; const q = all.get(p); p = q && q.kind === "panel" ? q.parent : undefined; }
  return d;
}

function sprite(text: string, pos: [number, number, number], size: number, color = INK) {
  const aspect = Math.max(1, text.length * 0.5);
  const tex = textTex(text, color, "rgba(255,255,255,0.88)", true, Math.round(256 * aspect));
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false }));
  s.scale.set(size * aspect, size, 1);
  s.position.set(...pos);
  s.renderOrder = 10;
  return s;
}
