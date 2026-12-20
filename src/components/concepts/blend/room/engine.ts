import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { EXPERIENCE } from "../../copy";
import { STATION_IDS, type StationId } from "./stations";

export interface EngineOpts {
  canvas: HTMLCanvasElement;
  reduced: boolean;
  coarse: boolean;
  onNear(id: StationId | null): void;
  onOpen(id: StationId): void;
  onFound(found: StationId[]): void;
  onAllFound(): void;
  onHover(on: boolean): void;
  onGrab(on: boolean): void;
  onAgent(done: boolean): void;
  /** every frame: where each object's label and the player are on screen, in canvas pixels */
  onTrack?(t: TrackInfo): void;
}

export interface TrackInfo {
  pts: Record<StationId, { x: number; y: number }>;
  player: { x: number; y: number; wx: number; wz: number; face: number };
}

export interface Engine {
  dispose(): void;
  goTo(id: StationId): void;
  interactNearest(): void;
  ring(): void;
  confirmAgent(): void;
  setPaused(p: boolean, focus?: StationId): void;
  closeStation(id: StationId): void;
}

const C = {
  ink: 0x1d0f1f,
  plum: 0x3d2044,
  plumDark: 0x2b1632,
  plumLight: 0x58305f,
  lac: 0xd9442f,
  lacDeep: 0x9c2e1f,
  bone: 0xf3ece1,
  boneDim: 0xd6cdc0,
  signal: 0xf2d447,
  pink: 0xe9a3b8,
};

const BOUNDS = { x0: -7.4, x1: 7.4, z0: -5.35, z1: 5.5 };
const PR = 0.42; // player radius

type Rect = { x0: number; x1: number; z0: number; z1: number };
const COLLIDERS: Rect[] = [
  { x0: -3.15, x1: 0.35, z0: -5.8, z1: -4.35 }, // desk
  { x0: -6.25, x1: -2.95, z0: 1.65, z1: 2.8 }, // agent bench
  { x0: 5.6, x1: 7.2, z0: -1.2, z1: 0.0 }, // cabinet
  { x0: 3.4, x1: 5.0, z0: 2.6, z1: 4.2 }, // phone table
  { x0: 4.62, x1: 5.38, z0: -5.1, z1: -4.3 }, // bell pedestal
  { x0: -3.65, x1: -3.15, z0: -5.45, z1: -4.95 }, // lamp
  { x0: 6.75, x1: 7.45, z0: -3.75, z1: -3.05 }, // mail post
];

export const ROOM_BOUNDS = BOUNDS;
export const STAND: Record<StationId, [number, number]> = {
  dashboard: [-1.4, -3.3],
  alerts: [5.0, -3.5],
  agent: [-4.6, 3.75],
  erd: [-6.2, -1.2],
  training: [-5.2, -4.4],
  poster: [2.2, -4.4],
  experience: [6.4, 1.3],
  contact: [4.2, 4.7],
  about: [-6.3, -4.7],
};

/** where each object's name tag hangs in the room (x, y, z) */
const LABEL: Record<StationId, [number, number, number]> = {
  dashboard: [-1.4, 1.5, -4.4],
  alerts: [5.0, 2.45, -4.7],
  agent: [-4.6, 2.0, 2.2],
  erd: [-7.6, 1.55, -1.2],
  training: [-5.2, 2.35, -5.8],
  poster: [2.2, 2.75, -5.8],
  experience: [6.4, 2.95, -0.6],
  contact: [4.2, 1.75, 3.4],
  about: [-7.6, 2.5, -4.7],
};

type Toy = { mesh: THREE.Object3D; x: number; z: number; vx: number; vz: number; r: number; y: number; spin: number };

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

export function createEngine(o: EngineOpts): Engine {
  const { canvas, reduced, coarse } = o;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !coarse, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, coarse ? 1.75 : 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.5, 140);
  const owned: { dispose(): void }[] = [];
  const own = <T extends { dispose(): void }>(x: T): T => {
    owned.push(x);
    return x;
  };

  // ───────── helpers ─────────
  const matCache = new Map<string, THREE.MeshStandardMaterial>();
  const mat = (color: number, rough = 0.78) => {
    const k = `${color}-${rough}`;
    let m = matCache.get(k);
    if (!m) {
      m = own(new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0.02 }));
      matCache.set(k, m);
    }
    return m;
  };
  const shade = <T extends THREE.Object3D>(m: T, cast = true, recv = true): T => {
    m.traverse((c) => {
      if ((c as THREE.Mesh).isMesh) {
        c.castShadow = cast;
        c.receiveShadow = recv;
      }
    });
    return m;
  };
  const rbox = (w: number, h: number, d: number, color: number, r = 0.06) => {
    const g = own(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2 - 0.001, h / 2 - 0.001, d / 2 - 0.001)));
    return shade(new THREE.Mesh(g, mat(color)));
  };
  const box = (w: number, h: number, d: number, color: number) => shade(new THREE.Mesh(own(new THREE.BoxGeometry(w, h, d)), mat(color)));
  const cyl = (rt: number, rb: number, h: number, color: number, seg = 28) => shade(new THREE.Mesh(own(new THREE.CylinderGeometry(rt, rb, h, seg)), mat(color)));
  const at = <T extends THREE.Object3D>(m: T, x: number, y: number, z: number) => {
    m.position.set(x, y, z);
    return m;
  };
  const add = <T extends THREE.Object3D>(parent: THREE.Object3D, m: T) => {
    parent.add(m);
    return m;
  };

  const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const FONT = getComputedStyle(canvas).fontFamily || "system-ui, sans-serif";
  const canvasTex = (w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void) => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const g = c.getContext("2d")!;
    draw(g, w, h);
    const tex = own(new THREE.CanvasTexture(c));
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = maxAniso;
    return { tex, redraw: () => { draw(g, w, h); tex.needsUpdate = true; } };
  };
  const label = (text: string, w: number, h: number, fg = "#1d0f1f", bg: string | null = "#f3ece1", px = 64) => {
    const aspect = w / h;
    let cur = text;
    const { tex, redraw } = canvasTex(512, Math.round(512 / aspect), (g, cw, ch) => {
      g.clearRect(0, 0, cw, ch);
      if (bg) {
        g.fillStyle = bg;
        const r = ch * 0.22;
        g.beginPath();
        g.roundRect(0, 0, cw, ch, r);
        g.fill();
      }
      g.fillStyle = fg;
      g.font = `800 ${px}px ${FONT}`;
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillText(cur, cw / 2, ch / 2 + 2);
    });
    const m = new THREE.Mesh(own(new THREE.PlaneGeometry(w, h)), own(new THREE.MeshBasicMaterial({ map: tex, transparent: true })));
    return { mesh: m, redraw, set: (t: string) => { cur = t; redraw(); } };
  };
  const loader = new THREE.TextureLoader();
  const pic = (url: string) => {
    const t = loader.load(url);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = maxAniso;
    return own(t);
  };
  const frameWith = (url: string, w: number, h: number, depth = 0.14, color = C.ink) => {
    const g = new THREE.Group();
    const f = rbox(w + 0.28, h + 0.28, depth, color, 0.05);
    add(g, f);
    const screen = new THREE.Mesh(own(new THREE.PlaneGeometry(w, h)), own(new THREE.MeshBasicMaterial({ map: pic(url) })));
    screen.position.z = depth / 2 + 0.004;
    add(g, screen);
    return g;
  };
  const hitBox = (w: number, h: number, d: number, id: StationId, x: number, y: number, z: number) => {
    const m = new THREE.Mesh(own(new THREE.BoxGeometry(w, h, d)), own(new THREE.MeshBasicMaterial({ visible: false })));
    m.position.set(x, y, z);
    m.userData.station = id;
    scene.add(m);
    hits.push(m);
    return m;
  };
  const hits: THREE.Mesh[] = [];

  // ───────── lights ─────────
  scene.add(new THREE.HemisphereLight(0xfff0e6, 0x5a3560, 1.35));
  const sun = new THREE.DirectionalLight(0xffe5c0, 2.3);
  sun.position.set(7, 14, 9);
  sun.castShadow = true;
  const sm = coarse ? 1024 : 2048;
  sun.shadow.mapSize.set(sm, sm);
  sun.shadow.camera.left = -13;
  sun.shadow.camera.right = 13;
  sun.shadow.camera.top = 11;
  sun.shadow.camera.bottom = -11;
  sun.shadow.camera.near = 2;
  sun.shadow.camera.far = 40;
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.03;
  sun.shadow.radius = 4;
  scene.add(sun);
  const lampLight = new THREE.PointLight(0xffd36a, 26, 13, 2);
  lampLight.position.set(-3.4, 2.7, -4.4);
  scene.add(lampLight);

  // ───────── room shell ─────────
  const checker = canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = "#33193a";
    g.fillRect(0, 0, w, h);
    g.fillStyle = "#3f2247";
    g.fillRect(0, 0, w / 2, h / 2);
    g.fillRect(w / 2, h / 2, w / 2, h / 2);
  });
  checker.tex.wrapS = checker.tex.wrapT = THREE.RepeatWrapping;
  checker.tex.repeat.set(8, 6);
  const floorTop = own(new THREE.MeshStandardMaterial({ map: checker.tex, roughness: 0.85 }));
  const floorEdge = mat(C.bone, 0.9);
  const floor = new THREE.Mesh(own(new THREE.BoxGeometry(16, 0.7, 12)), [floorEdge, floorEdge, floorTop, floorEdge, floorEdge, floorEdge]);
  floor.position.set(0, -0.35, 0);
  floor.receiveShadow = true;
  scene.add(floor);

  const backWall = at(box(16.6, 6.4, 0.4, C.plum), 0, 3.2, -6.2);
  const leftWall = at(box(0.4, 6.4, 12.6, C.plum), -8.2, 3.2, 0);
  backWall.castShadow = false;
  leftWall.castShadow = false;
  scene.add(backWall, leftWall);
  // wainscot, picture rail, skirting
  for (const [w, h, d, x, y, z, col] of [
    [16, 1.15, 0.08, 0, 0.575, -5.98, C.plumDark],
    [16, 0.14, 0.12, 0, 1.2, -5.95, C.lac],
    [16, 0.16, 0.1, 0, 0.08, -5.95, C.ink],
    [0.08, 1.15, 12, -7.98, 0.575, 0, C.plumDark],
    [0.12, 0.14, 12, -7.95, 1.2, 0, C.lac],
    [0.1, 0.16, 12, -7.95, 0.08, 0, C.ink],
  ] as const) {
    const b = at(box(w, h, d, col), x, y, z);
    b.castShadow = false;
    scene.add(b);
  }

  // rug
  const rugB = new THREE.Mesh(own(new THREE.PlaneGeometry(6.6, 4.2)), mat(C.bone, 0.95));
  rugB.rotation.x = -Math.PI / 2;
  rugB.position.set(0, 0.012, 1.1);
  rugB.receiveShadow = true;
  const rug = new THREE.Mesh(own(new THREE.PlaneGeometry(6.0, 3.6)), mat(C.lac, 0.95));
  rug.rotation.x = -Math.PI / 2;
  rug.position.set(0, 0.018, 1.1);
  rug.receiveShadow = true;
  scene.add(rugB, rug);

  // window with rain on the left wall
  const sky = canvasTex(128, 256, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, "#1a1033");
    gr.addColorStop(1, "#5a2b55");
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);
    g.fillStyle = "rgba(255,226,170,.9)";
    for (let i = 0; i < 9; i++) g.fillRect(8 + (i * 37) % 112, 150 + ((i * 53) % 90), 6, 8);
  });
  const win = new THREE.Group();
  const skyPlane = new THREE.Mesh(own(new THREE.PlaneGeometry(2.6, 2.7)), own(new THREE.MeshBasicMaterial({ map: sky.tex })));
  skyPlane.position.z = 0.0;
  win.add(skyPlane);
  const rain = canvasTex(128, 256, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    g.strokeStyle = "rgba(243,236,225,.55)";
    g.lineWidth = 1.4;
    for (let i = 0; i < 46; i++) {
      const x = Math.random() * w;
      const y = Math.random() * h;
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x - 3, y + 16 + Math.random() * 10);
      g.stroke();
    }
  });
  rain.tex.wrapS = rain.tex.wrapT = THREE.RepeatWrapping;
  const rainPlane = new THREE.Mesh(own(new THREE.PlaneGeometry(2.6, 2.7)), own(new THREE.MeshBasicMaterial({ map: rain.tex, transparent: true })));
  rainPlane.position.z = 0.01;
  win.add(rainPlane);
  for (const [w, h, x, y] of [
    [2.9, 0.16, 0, 1.43],
    [2.9, 0.16, 0, -1.43],
    [0.16, 3.0, -1.38, 0],
    [0.16, 3.0, 1.38, 0],
    [0.1, 2.7, 0, 0],
    [2.6, 0.1, 0, 0.2],
  ] as const) add(win, at(box(w, h, 0.16, C.ink), x, y, 0.06));
  add(win, at(box(3.3, 0.14, 0.4, C.bone), 0, -1.55, 0.18));
  win.position.set(-7.97, 3.3, 3.4);
  win.rotation.y = Math.PI / 2;
  scene.add(win);

  // floor lamp
  const lamp = new THREE.Group();
  add(lamp, at(cyl(0.3, 0.34, 0.1, C.ink), 0, 0.05, 0));
  add(lamp, at(cyl(0.04, 0.04, 2.3, C.ink, 10), 0, 1.2, 0));
  const shadeMesh = new THREE.Mesh(own(new THREE.CylinderGeometry(0.28, 0.46, 0.55, 28, 1, true)), own(new THREE.MeshStandardMaterial({ color: C.signal, emissive: C.signal, emissiveIntensity: 0.9, side: THREE.DoubleSide })));
  shadeMesh.position.y = 2.5;
  lamp.add(shadeMesh);
  lamp.position.set(-3.4, 0, -5.2);
  scene.add(lamp);

  // ───────── stations: floor rings ─────────
  const rings = {} as Record<StationId, THREE.Mesh>;
  const found = new Set<StationId>();
  const ringGeo = own(new THREE.RingGeometry(0.78, 0.98, 48));
  for (const id of STATION_IDS) {
    const m = new THREE.Mesh(ringGeo, own(new THREE.MeshBasicMaterial({ color: C.signal, transparent: true, opacity: 0.9, side: THREE.DoubleSide })));
    m.rotation.x = -Math.PI / 2;
    m.position.set(STAND[id][0], 0.03, STAND[id][1]);
    scene.add(m);
    rings[id] = m;
  }

  // ───────── 1. desk + monitor (dashboard) ─────────
  {
    const g = new THREE.Group();
    add(g, at(rbox(3.4, 0.14, 1.4, C.lacDeep, 0.05), 0, 1.0, 0));
    for (const [x, z] of [[-1.55, -0.55], [1.55, -0.55], [-1.55, 0.55], [1.55, 0.55]] as const) add(g, at(box(0.12, 0.96, 0.12, C.ink), x, 0.5, z));
    add(g, at(rbox(0.9, 0.75, 1.0, C.lac, 0.05), 1.15, 0.55, 0));
    add(g, at(rbox(0.12, 0.3, 0.12, C.ink, 0.03), 0, 1.22, -0.25));
    add(g, at(rbox(2.7, 1.7, 0.14, C.ink, 0.07), 0, 2.15, -0.3));
    const scr = new THREE.Mesh(own(new THREE.PlaneGeometry(2.46, 1.6)), own(new THREE.MeshBasicMaterial({ map: pic("/concepts/pc-dashboard.webp") })));
    scr.position.set(0, 2.15, -0.22);
    add(g, scr);
    add(g, at(rbox(1.1, 0.06, 0.38, C.bone, 0.03), -0.2, 1.1, 0.35));
    add(g, at(cyl(0.12, 0.1, 0.2, C.signal, 20), 1.3, 1.17, 0.35));
    g.position.set(-1.4, 0, -5.0);
    scene.add(g);
    // chair
    const ch = new THREE.Group();
    add(ch, at(cyl(0.42, 0.42, 0.12, C.signal, 24), 0, 0.62, 0));
    add(ch, at(cyl(0.05, 0.05, 0.6, C.ink, 10), 0, 0.3, 0));
    add(ch, at(cyl(0.34, 0.34, 0.06, C.ink, 5), 0, 0.03, 0));
    add(ch, at(rbox(0.8, 0.7, 0.1, C.signal, 0.05), 0, 1.1, -0.42));
    ch.position.set(-1.4, 0, -3.75);
    ch.rotation.y = 0.35;
    scene.add(ch);
    hitBox(3.4, 3.0, 1.6, "dashboard", -1.4, 1.5, -5.0);
  }

  // ───────── 2. alert bell and its receivers ─────────
  const bellGroup = new THREE.Group();
  const bellTop = new THREE.Group();
  const receivers: { mesh: THREE.Object3D; pulse: number; fired: boolean; aim: THREE.Vector3 }[] = [];
  {
    add(bellGroup, at(cyl(0.32, 0.4, 1.0, C.ink, 20), 0, 0.5, 0));
    add(bellGroup, at(cyl(0.2, 0.2, 0.08, C.lac, 20), 0, 1.04, 0));
    const dome = shade(new THREE.Mesh(own(new THREE.SphereGeometry(0.52, 28, 18, 0, Math.PI * 2, 0, Math.PI / 2)), mat(C.signal, 0.35)));
    dome.position.y = -0.04;
    bellTop.add(dome);
    add(bellTop, at(cyl(0.56, 0.56, 0.06, C.signal, 28), 0, -0.04, 0));
    add(bellTop, at(new THREE.Mesh(own(new THREE.SphereGeometry(0.12, 12, 10)), mat(C.ink)), 0, -0.14, 0));
    bellTop.position.y = 1.55;
    bellGroup.add(bellTop);
    bellGroup.position.set(5.0, 0, -4.7);
    scene.add(bellGroup);

    const mk = (m: THREE.Object3D, x: number, y: number, z: number, text: string, ly: number, lz: number, aim: [number, number, number]) => {
      m.position.set(x, y, z);
      scene.add(m);
      const l = label(text, 1.7, 0.4, "#1d0f1f", "#f3ece1", 70);
      l.mesh.position.set(x, ly, lz);
      scene.add(l.mesh);
      receivers.push({ mesh: m, pulse: 0, fired: false, aim: new THREE.Vector3(...aim) });
    };
    // tablet: in the app
    const tab = new THREE.Group();
    add(tab, rbox(1.25, 1.7, 0.12, C.ink, 0.08));
    const ts = canvasTex(256, 340, (g, w, h) => {
      g.fillStyle = "#f3ece1";
      g.fillRect(0, 0, w, h);
      g.fillStyle = "#d9442f";
      g.fillRect(0, 0, w, 60);
      g.fillStyle = "#1d0f1f";
      for (let i = 0; i < 4; i++) g.fillRect(24, 96 + i * 56, i % 2 ? 150 : 200, 14);
      g.fillStyle = "#f2d447";
      g.beginPath();
      g.arc(214, 30, 12, 0, 6.3);
      g.fill();
    });
    const tsp = new THREE.Mesh(own(new THREE.PlaneGeometry(1.08, 1.43)), own(new THREE.MeshBasicMaterial({ map: ts.tex })));
    tsp.position.z = 0.065;
    add(tab, tsp);
    mk(tab, 7.0, 3.1, -5.85, "In the app", 1.78, -5.8, [7.0, 3.1, -5.6]);
    // mailbox: by email
    const mb = new THREE.Group();
    add(mb, at(box(0.12, 1.0, 0.12, C.ink), 0, 0.5, 0));
    add(mb, at(rbox(0.95, 0.62, 1.25, C.lac, 0.1), 0, 1.25, 0));
    add(mb, at(rbox(0.06, 0.42, 0.22, C.signal, 0.02), 0.52, 1.5, -0.3));
    mk(mb, 7.1, 0, -3.4, "By email", 2.25, -3.4, [7.1, 1.3, -3.4]);
    // bubble: Microsoft Teams
    const bub = new THREE.Group();
    add(bub, rbox(1.7, 1.05, 0.2, C.bone, 0.28));
    const tail = shade(new THREE.Mesh(own(new THREE.ConeGeometry(0.2, 0.34, 3)), mat(C.bone)));
    tail.rotation.set(Math.PI, 0, 0.5);
    tail.position.set(-0.45, -0.68, 0);
    bub.add(tail);
    const bt = label("Teams", 1.3, 0.55, "#1d0f1f", null, 120);
    bt.mesh.position.z = 0.115;
    bub.add(bt.mesh);
    mk(bub, 5.5, 4.55, -5.8, "Microsoft Teams", 3.72, -5.75, [5.5, 4.55, -5.55]);
    hitBox(1.3, 2.4, 1.3, "alerts", 5.0, 1.2, -4.7);
  }

  // ───────── 3. agent bench ─────────
  const agent = { state: "waiting" as "waiting" | "working" | "done", t: 0 };
  const turret = new THREE.Group();
  const crate = rbox(0.55, 0.5, 0.55, C.signal, 0.06);
  const agentLabel = label("Proposed change", 2.2, 0.46, "#1d0f1f", "#f3ece1", 62);
  const padLabelTex = canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = "#f2d447";
    g.fillRect(0, 0, w, h);
    g.fillStyle = "#1d0f1f";
    g.font = `800 52px ${FONT}`;
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText("Confirm", w / 2, h / 2 + 2);
  });
  let padMesh: THREE.Mesh;
  {
    const g = new THREE.Group();
    add(g, at(rbox(3.2, 0.16, 1.1, C.bone, 0.05), 0, 0.95, 0));
    for (const x of [-1.4, 1.4]) for (const z of [-0.4, 0.4]) add(g, at(box(0.1, 0.9, 0.1, C.ink), x, 0.45, z));
    // slots
    add(g, at(rbox(0.8, 0.03, 0.8, C.boneDim, 0.02), -1.1, 1.05, 0));
    add(g, at(rbox(0.8, 0.03, 0.8, C.lac, 0.02), 1.1, 1.05, 0));
    add(g, at(cyl(0.3, 0.34, 0.22, C.ink, 24), 0, 1.14, 0));
    turret.position.set(0, 1.25, 0);
    add(turret, at(rbox(0.18, 0.9, 0.18, C.lac, 0.06), 0, 0.45, 0));
    add(turret, at(new THREE.Mesh(own(new THREE.SphereGeometry(0.17, 16, 12)), mat(C.ink)), 0, 0.9, 0));
    add(turret, at(rbox(0.15, 0.15, 1.25, C.lac, 0.05), 0, 0.9, 0.62));
    add(turret, at(rbox(0.1, 0.3, 0.1, C.ink, 0.03), -0.17, 0.82, 1.18));
    add(turret, at(rbox(0.1, 0.3, 0.1, C.ink, 0.03), 0.17, 0.82, 1.18));
    crate.position.set(0, 0.52, 1.18);
    turret.add(crate);
    g.add(turret);
    agentLabel.mesh.position.set(-1.1, 2.9, 0.2);
    g.add(agentLabel.mesh);
    g.position.set(-4.6, 0, 2.2);
    scene.add(g);
    // confirm pad
    padMesh = shade(new THREE.Mesh(own(new THREE.CylinderGeometry(0.62, 0.66, 0.1, 32)), own(new THREE.MeshStandardMaterial({ color: C.ink, roughness: 0.6 }))));
    padMesh.position.set(-4.6, 0.05, 3.75);
    scene.add(padMesh);
    const face = new THREE.Mesh(own(new THREE.CircleGeometry(0.56, 32)), own(new THREE.MeshBasicMaterial({ map: padLabelTex.tex })));
    face.rotation.x = -Math.PI / 2;
    face.position.set(-4.6, 0.106, 3.75);
    scene.add(face);
    padMesh.userData.station = "agent";
    hits.push(padMesh);
    hitBox(3.4, 2.6, 1.4, "agent", -4.6, 1.3, 2.2);
  }

  // ───────── 4. ERD board ─────────
  type ErdNode = { name: string; rows: string[]; x: number; y: number; w: number };
  const erdNodes: ErdNode[] = [
    { name: "users", rows: ["id", "name", "email"], x: 70, y: 90, w: 250 },
    { name: "orders", rows: ["id", "user_id", "total"], x: 420, y: 60, w: 250 },
    { name: "items", rows: ["id", "order_id", "sku"], x: 740, y: 230, w: 240 },
    { name: "payments", rows: ["id", "order_id", "paid_at"], x: 330, y: 380, w: 260 },
  ];
  const erdEdges: [number, number][] = [[0, 1], [1, 2], [1, 3]];
  const NODE_H = (n: ErdNode) => 58 + n.rows.length * 40;
  const erd = canvasTex(1024, 640, (g, w, h) => {
    g.fillStyle = "#1d0f1f";
    g.fillRect(0, 0, w, h);
    g.fillStyle = "rgba(243,236,225,.12)";
    for (let x = 24; x < w; x += 32) for (let y = 24; y < h; y += 32) g.fillRect(x, y, 2, 2);
    g.lineWidth = 4;
    g.strokeStyle = "#f2d447";
    for (const [a, b] of erdEdges) {
      const A = erdNodes[a];
      const B = erdNodes[b];
      const ax = A.x + A.w / 2;
      const ay = A.y + NODE_H(A) / 2;
      const bx = B.x + B.w / 2;
      const by = B.y + NODE_H(B) / 2;
      g.beginPath();
      g.moveTo(ax, ay);
      g.bezierCurveTo((ax + bx) / 2, ay, (ax + bx) / 2, by, bx, by);
      g.stroke();
      g.fillStyle = "#f2d447";
      g.beginPath();
      g.arc(ax, ay, 8, 0, 7);
      g.fill();
      g.beginPath();
      g.arc(bx, by, 8, 0, 7);
      g.fill();
    }
    for (const n of erdNodes) {
      const nh = NODE_H(n);
      g.fillStyle = "#3d2044";
      g.beginPath();
      g.roundRect(n.x, n.y, n.w, nh, 14);
      g.fill();
      g.fillStyle = "#d9442f";
      g.beginPath();
      g.roundRect(n.x, n.y, n.w, 54, [14, 14, 0, 0]);
      g.fill();
      g.fillStyle = "#f3ece1";
      g.font = `800 30px ${FONT}`;
      g.textBaseline = "middle";
      g.textAlign = "left";
      g.fillText(n.name, n.x + 18, n.y + 28);
      g.font = `500 26px ${FONT}`;
      g.fillStyle = "#d6c9d6";
      n.rows.forEach((r, i) => g.fillText(r, n.x + 18, n.y + 54 + 28 + i * 40));
    }
    g.fillStyle = "rgba(243,236,225,.55)";
    g.font = `600 24px ${FONT}`;
    g.textAlign = "right";
    g.fillText("Drag a table", w - 24, h - 26);
  });
  let erdBoard: THREE.Mesh;
  {
    const g = new THREE.Group();
    add(g, rbox(4.5, 2.9, 0.16, C.ink, 0.08));
    erdBoard = new THREE.Mesh(own(new THREE.PlaneGeometry(4.2, 2.625)), own(new THREE.MeshBasicMaterial({ map: erd.tex })));
    erdBoard.position.z = 0.09;
    erdBoard.userData.station = "erd";
    g.add(erdBoard);
    g.position.set(-7.88, 3.0, -1.2);
    g.rotation.y = Math.PI / 2;
    scene.add(g);
    hits.push(erdBoard);
  }

  // ───────── 5, 6, 9. framed screens ─────────
  {
    const tp = frameWith("/concepts/training-portal.webp", 3.2, 2.276);
    tp.position.set(-5.2, 3.55, -5.9);
    scene.add(tp);
    hitBox(3.6, 2.7, 0.6, "training", -5.2, 3.55, -5.7);
    const pm = frameWith("/concepts/poster-maker.webp", 3.2, 1.8);
    pm.position.set(2.2, 3.6, -5.9);
    scene.add(pm);
    hitBox(3.6, 2.3, 0.6, "poster", 2.2, 3.6, -5.7);
    const ab = frameWith("/concepts/portrait.webp", 1.3, 1.3, 0.14, C.lac);
    ab.position.set(-7.88, 3.2, -4.7);
    ab.rotation.y = Math.PI / 2;
    scene.add(ab);
    hitBox(0.6, 1.9, 1.9, "about", -7.7, 3.2, -4.7);
  }

  // ───────── 7. filing cabinet (experience) ─────────
  const drawers: { m: THREE.Object3D; open: number; target: number; delay: number }[] = [];
  {
    const g = new THREE.Group();
    add(g, at(rbox(1.5, 2.7, 1.05, C.lac, 0.06), 0, 1.35, 0));
    // Keep the five-drawer model, leaving any spare labels blank.
    for (let i = 0; i < 5; i++) {
      const d = new THREE.Group();
      add(d, rbox(1.32, 0.44, 0.08, C.lacDeep, 0.04));
      add(d, at(rbox(0.5, 0.06, 0.08, C.bone, 0.02), 0, 0.08, 0.07));
      const l = label(EXPERIENCE[i]?.company ?? "", 1.0, 0.17, "#1d0f1f", "#f3ece1", 46);
      l.mesh.position.set(0, -0.1, 0.05);
      d.add(l.mesh);
      d.position.set(0, 0.32 + i * 0.5, 0.55);
      g.add(d);
      drawers.push({ m: d, open: 0, target: 0, delay: i * 0.12 });
    }
    g.position.set(6.4, 0, -0.6);
    scene.add(g);
    hitBox(1.7, 2.9, 1.3, "experience", 6.4, 1.45, -0.6);
  }

  // ───────── 8. rotary phone (contact) ─────────
  const phone = new THREE.Group();
  {
    const g = new THREE.Group();
    add(g, at(cyl(0.78, 0.78, 0.09, C.bone, 32), 0, 0.82, 0));
    add(g, at(cyl(0.07, 0.07, 0.8, C.ink, 12), 0, 0.4, 0));
    add(g, at(cyl(0.45, 0.5, 0.05, C.ink, 20), 0, 0.03, 0));
    add(phone, at(rbox(0.86, 0.26, 0.64, C.signal, 0.1), 0, 0.14, 0));
    add(phone, at(cyl(0.2, 0.2, 0.06, C.ink, 20), 0, 0.3, 0.02));
    const hs = rbox(0.9, 0.1, 0.17, C.ink, 0.05);
    hs.position.set(0, 0.42, -0.12);
    phone.add(hs);
    add(phone, at(rbox(0.2, 0.2, 0.22, C.ink, 0.06), -0.42, 0.37, -0.12));
    add(phone, at(rbox(0.2, 0.2, 0.22, C.ink, 0.06), 0.42, 0.37, -0.12));
    phone.position.set(0, 0.92, 0);
    g.add(phone);
    g.position.set(4.2, 0, 3.4);
    scene.add(g);
    hitBox(1.7, 1.5, 1.7, "contact", 4.2, 0.9, 3.4);
  }

  // ───────── toys you can push ─────────
  const toys: Toy[] = [];
  {
    const defs: { geo: THREE.BufferGeometry; col: number; r: number; x: number; z: number; y: number }[] = [
      { geo: new THREE.SphereGeometry(0.4, 24, 18), col: C.signal, r: 0.4, x: -0.9, z: 2.0, y: 0.4 },
      { geo: new THREE.SphereGeometry(0.34, 24, 18), col: C.bone, r: 0.34, x: 1.6, z: 0.5, y: 0.34 },
      { geo: new RoundedBoxGeometry(0.62, 0.62, 0.62, 3, 0.09), col: C.pink, r: 0.36, x: 0.4, z: 1.4, y: 0.31 },
      { geo: new RoundedBoxGeometry(0.5, 0.5, 0.5, 3, 0.08), col: C.lacDeep, r: 0.3, x: -2.2, z: 0.7, y: 0.25 },
      { geo: new THREE.CylinderGeometry(0.28, 0.28, 0.55, 20), col: C.bone, r: 0.3, x: 2.7, z: 2.4, y: 0.275 },
      { geo: new THREE.ConeGeometry(0.32, 0.7, 20), col: C.signal, r: 0.3, x: -1.2, z: -1.0, y: 0.35 },
    ];
    for (const d of defs) {
      own(d.geo);
      const m = shade(new THREE.Mesh(d.geo, mat(d.col, 0.55)));
      m.position.set(d.x, d.y, d.z);
      scene.add(m);
      toys.push({ mesh: m, x: d.x, z: d.z, vx: 0, vz: 0, r: d.r, y: d.y, spin: 0 });
    }
  }

  // ───────── confetti ─────────
  const N_CONF = 90;
  const confGeo = own(new THREE.BoxGeometry(0.13, 0.13, 0.03));
  const confMat = own(new THREE.MeshBasicMaterial({ color: 0xffffff }));
  const conf = new THREE.InstancedMesh(confGeo, confMat, N_CONF);
  conf.frustumCulled = false;
  scene.add(conf);
  const cp = Array.from({ length: N_CONF }, () => ({ x: 0, y: -50, z: 0, vx: 0, vy: 0, vz: 0, life: 0, rot: 0, vr: 0 }));
  const confCols = [C.signal, C.lac, C.bone, C.pink].map((c) => new THREE.Color(c));
  let confCursor = 0;
  const burst = (x: number, y: number, z: number, n = 26) => {
    if (reduced) return;
    for (let i = 0; i < n; i++) {
      const idx = confCursor++ % N_CONF;
      const p = cp[idx];
      const a = Math.random() * Math.PI * 2;
      const s = 1.5 + Math.random() * 3.2;
      p.x = x;
      p.y = y;
      p.z = z;
      p.vx = Math.cos(a) * s;
      p.vz = Math.sin(a) * s;
      p.vy = 4 + Math.random() * 4;
      p.life = 1.2 + Math.random() * 0.8;
      p.rot = Math.random() * 6;
      p.vr = (Math.random() - 0.5) * 12;
      conf.setColorAt(idx, confCols[(Math.random() * confCols.length) | 0]);
    }
    if (conf.instanceColor) conf.instanceColor.needsUpdate = true;
  };
  const dummy = new THREE.Object3D();

  // ───────── the little explorer ─────────
  const hero = new THREE.Group();
  const body = new THREE.Group();
  hero.add(body);
  const torso = shade(new THREE.Mesh(own(new THREE.CapsuleGeometry(0.34, 0.42, 6, 18)), mat(C.bone, 0.6)));
  torso.position.y = 0.62;
  body.add(torso);
  const belt = shade(new THREE.Mesh(own(new THREE.TorusGeometry(0.345, 0.05, 8, 24)), mat(C.lac, 0.6)));
  belt.rotation.x = Math.PI / 2;
  belt.position.y = 0.5;
  body.add(belt);
  const headG = new THREE.Group();
  headG.position.y = 1.2;
  body.add(headG);
  const head = shade(new THREE.Mesh(own(new THREE.SphereGeometry(0.4, 24, 18)), mat(C.bone, 0.6)));
  head.scale.set(1.08, 0.92, 1);
  headG.add(head);
  const visor = shade(new THREE.Mesh(own(new THREE.SphereGeometry(0.3, 20, 14, -1.2, 2.4, 0.9, 1.3)), mat(C.ink, 0.25)), false, false);
  visor.position.set(0, -0.02, 0.2);
  visor.scale.set(1.12, 1, 0.9);
  headG.add(visor);
  const eyeMat = own(new THREE.MeshBasicMaterial({ color: C.signal }));
  const eyeGeo = own(new THREE.SphereGeometry(0.055, 10, 8));
  const eyeL = new THREE.Mesh(eyeGeo, eyeMat);
  const eyeR = new THREE.Mesh(eyeGeo, eyeMat);
  eyeL.position.set(-0.13, 0.0, 0.47);
  eyeR.position.set(0.13, 0.0, 0.47);
  headG.add(eyeL, eyeR);
  const antenna = new THREE.Group();
  antenna.position.y = 0.38;
  headG.add(antenna);
  add(antenna, at(cyl(0.018, 0.018, 0.3, C.ink, 8), 0, 0.15, 0));
  const tip = new THREE.Mesh(own(new THREE.SphereGeometry(0.07, 12, 10)), own(new THREE.MeshBasicMaterial({ color: C.lac })));
  tip.position.y = 0.34;
  antenna.add(tip);
  const armL = shade(new THREE.Mesh(own(new THREE.CapsuleGeometry(0.075, 0.22, 4, 10)), mat(C.boneDim, 0.6)));
  const armR = armL.clone();
  armL.position.set(-0.42, 0.62, 0);
  armR.position.set(0.42, 0.62, 0);
  body.add(armL, armR);
  const footL = shade(new THREE.Mesh(own(new THREE.SphereGeometry(0.13, 12, 10)), mat(C.lac, 0.6)));
  const footR = footL.clone();
  footL.scale.set(1, 0.7, 1.4);
  footR.scale.set(1, 0.7, 1.4);
  hero.add(footL, footR);
  scene.add(hero);

  const player = { x: 0, z: 3.6, vx: 0, vz: 0, y: 0, vy: 0, face: Math.PI, walk: 0, squash: 0 };

  // ───────── camera rig ─────────
  const focus = new THREE.Vector3(0, 1.2, -0.4);
  let scale = 1;
  let visW = 20;
  let visH = 11;
  const BASE = new THREE.Vector3(6.2, 11.4, 17.2);
  const fwd = new THREE.Vector3();
  const right = new THREE.Vector3();
  const resize = () => {
    const w = canvas.clientWidth || 1;
    const h = canvas.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // wide screens see the whole room; narrow ones zoom in and follow the player
    const a = w / h;
    scale = a >= 1.6 ? 1 : clamp(Math.pow(1.6 / a, 0.62), 1, 2.0);
    camera.updateProjectionMatrix();
    const dist = BASE.length() * scale;
    visH = 2 * dist * Math.tan((camera.fov * Math.PI) / 360);
    visW = visH * a;
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  const camPos = new THREE.Vector3();
  // when a panel covers part of the screen, slide the picture so the active object stays in the clear part
  let vx = 0;
  let vy = 0;
  let vtx = 0;
  let vty = 0;
  const probe = new THREE.Vector3();
  const aim = (id: StationId | undefined) => {
    vtx = 0;
    vty = 0;
    if (!id) return;
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    probe.set(STAND[id][0], 1.0, STAND[id][1]).project(camera);
    const sx = ((probe.x + 1) / 2) * w + vx;
    const sy = ((1 - probe.y) / 2) * h + vy;
    if (w >= 761) vtx = clamp(sx + 280 - (w - 470), 0, 340);
    else vty = clamp(sy - 0.3 * h, 0, 0.5 * h);
  };
  const updateCamera = (dt: number) => {
    const limX = Math.max(0, 7.6 - visW / 2.6);
    const limZ = Math.max(0, 5.2 - visH / 3.0);
    const tx = clamp(player.x, -limX, limX) * (scale > 1.05 ? 1 : 0.18);
    const tz = clamp(player.z, -limZ - 0.4, limZ) * (scale > 1.05 ? 1 : 0.1) - 0.4;
    const k = reduced ? 1 : 1 - Math.exp(-4 * dt);
    focus.x = lerp(focus.x, tx, k);
    focus.z = lerp(focus.z, tz, k);
    camPos.copy(BASE).multiplyScalar(scale).add(focus);
    if (shakeAmp > 0.001 && !reduced) {
      camPos.x += (Math.random() - 0.5) * shakeAmp;
      camPos.y += (Math.random() - 0.5) * shakeAmp;
    }
    camera.position.copy(camPos);
    camera.lookAt(focus.x, 1.1, focus.z);
    const kv = reduced ? 1 : 1 - Math.exp(-7 * dt);
    const nvx = lerp(vx, vtx, kv);
    const nvy = lerp(vy, vty, kv);
    if (Math.abs(nvx - vx) > 0.01 || Math.abs(nvy - vy) > 0.01) {
      vx = nvx;
      vy = nvy;
      if (vx < 0.5 && vy < 0.5 && vtx === 0 && vty === 0) camera.clearViewOffset();
      else camera.setViewOffset(canvas.clientWidth, canvas.clientHeight, vx, vy, canvas.clientWidth, canvas.clientHeight);
    }
    fwd.set(focus.x - camPos.x, 0, focus.z - camPos.z).normalize();
    right.set(-fwd.z, 0, fwd.x);
  };
  let shakeAmp = 0;

  // ───────── state ─────────
  let paused = false;
  let nearId: StationId | null = null;
  let disposed = false;
  type Target = { x: number; z: number; station: StationId | null; t: number; via: { x: number; z: number }[] };
  let target: Target | null = null;

  // walking routes: go round furniture instead of pushing against it
  const segHits = (ax: number, az: number, bx: number, bz: number, r: Rect) => {
    const inf = PR - 0.05;
    const lo = [r.x0 - inf, r.z0 - inf];
    const hi = [r.x1 + inf, r.z1 + inf];
    const p = [ax, az];
    const q = [bx - ax, bz - az];
    let t0 = 0;
    let t1 = 1;
    for (let i = 0; i < 2; i++) {
      if (Math.abs(q[i]) < 1e-9) {
        if (p[i] < lo[i] || p[i] > hi[i]) return false;
      } else {
        let a = (lo[i] - p[i]) / q[i];
        let b = (hi[i] - p[i]) / q[i];
        if (a > b) [a, b] = [b, a];
        t0 = Math.max(t0, a);
        t1 = Math.min(t1, b);
        if (t0 > t1) return false;
      }
    }
    return true;
  };
  const firstHit = (ax: number, az: number, bx: number, bz: number) => COLLIDERS.find((r) => segHits(ax, az, bx, bz, r));
  const plan = (fx: number, fz: number, tx: number, tz: number, depth = 0): { x: number; z: number }[] => {
    const r = firstHit(fx, fz, tx, tz);
    if (!r || depth > 3) return [{ x: tx, z: tz }];
    const e = PR + 0.28;
    const corners = [
      { x: r.x0 - e, z: r.z0 - e },
      { x: r.x1 + e, z: r.z0 - e },
      { x: r.x0 - e, z: r.z1 + e },
      { x: r.x1 + e, z: r.z1 + e },
    ];
    let best: { x: number; z: number }[] | null = null;
    let bl = Infinity;
    for (const c of corners) {
      if (c.x < BOUNDS.x0 || c.x > BOUNDS.x1 || c.z < BOUNDS.z0 || c.z > BOUNDS.z1) continue;
      if (firstHit(fx, fz, c.x, c.z)) continue;
      const rest = plan(c.x, c.z, tx, tz, depth + 1);
      const pts = [c, ...rest];
      let len = 0;
      let px = fx;
      let pz = fz;
      for (const q of pts) {
        len += Math.hypot(q.x - px, q.z - pz);
        px = q.x;
        pz = q.z;
      }
      if (len < bl) {
        bl = len;
        best = pts;
      }
    }
    return best ?? [{ x: tx, z: tz }];
  };
  const makeTarget = (x: number, z: number, station: StationId | null): Target => {
    const pts = plan(player.x, player.z, x, z);
    return { x, z, station, t: 0, via: pts.slice(0, -1) };
  };
  const keys = new Set<string>();
  let alertT = -1;
  const packets: { m: THREE.Mesh; from: THREE.Vector3; to: THREE.Vector3; idx: number }[] = [];
  {
    const g = own(new RoundedBoxGeometry(0.34, 0.22, 0.05, 2, 0.04));
    const m = mat(C.signal, 0.5);
    for (let i = 0; i < 3; i++) {
      const pm = shade(new THREE.Mesh(g, m), false, false);
      pm.visible = false;
      scene.add(pm);
      packets.push({ m: pm, from: new THREE.Vector3(), to: new THREE.Vector3(), idx: i });
    }
  }
  let party = 0;

  // ───────── actions ─────────
  const setRingFound = (id: StationId) => {
    const m = rings[id].material as THREE.MeshBasicMaterial;
    m.color.set(C.boneDim);
  };
  const ring = () => {
    alertT = 0;
    shakeAmp = 0.12;
    receivers.forEach((r) => (r.fired = false));
    packets.forEach((p, i) => {
      p.from.set(5.0, 2.2, -4.7);
      p.to.copy(receivers[i].aim);
      p.m.visible = true;
    });
  };
  const confirmAgent = () => {
    if (agent.state !== "waiting") return;
    agent.state = "working";
    agent.t = 0;
  };
  const openStation = (id: StationId) => {
    const isNew = !found.has(id);
    if (isNew) {
      found.add(id);
      setRingFound(id);
      burst(STAND[id][0], 1.2, STAND[id][1]);
      o.onFound(Array.from(found));
    }
    if (id === "alerts") ring();
    if (id === "experience") drawers.forEach((d) => (d.target = 1));
    o.onOpen(id);
    if (isNew && found.size === STATION_IDS.length) {
      party = 4;
      o.onAllFound();
    }
  };

  // ───────── input ─────────
  const typing = (t: EventTarget | null) => {
    const el = t as HTMLElement | null;
    return !!el && /^(INPUT|TEXTAREA|SELECT|BUTTON|A)$/.test(el.tagName);
  };
  const GAME = new Set(["arrowup", "arrowdown", "arrowleft", "arrowright", "w", "a", "s", "d", " "]);
  const onKeyDown = (e: KeyboardEvent) => {
    const k = e.key.toLowerCase();
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (k === "e" || k === "enter") {
      if (typing(e.target)) return;
      if (!paused && nearId) {
        e.preventDefault();
        openStation(nearId);
      }
      return;
    }
    if (!GAME.has(k)) return;
    if (typing(e.target) && k === " ") return;
    e.preventDefault();
    if (paused) return;
    if (k === " ") {
      if (player.y <= 0.001) {
        player.vy = 7.2;
        player.squash = -0.25;
      }
      return;
    }
    keys.add(k);
    target = null;
  };
  const onKeyUp = (e: KeyboardEvent) => keys.delete(e.key.toLowerCase());
  const blur = () => keys.clear();

  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const gp = new THREE.Vector3();
  const setNdc = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
  };
  let drag: { node: ErdNode; dx: number; dy: number } | null = null;
  const erdHit = (): { u: number; v: number } | null => {
    const h = ray.intersectObject(erdBoard, false)[0];
    if (!h || !h.uv) return null;
    return { u: h.uv.x * 1024, v: (1 - h.uv.y) * 640 };
  };
  const onDown = (e: PointerEvent) => {
    if (paused) return;
    setNdc(e);
    const eh = erdHit();
    if (eh) {
      for (let i = erdNodes.length - 1; i >= 0; i--) {
        const n = erdNodes[i];
        if (eh.u >= n.x && eh.u <= n.x + n.w && eh.v >= n.y && eh.v <= n.y + NODE_H(n)) {
          drag = { node: n, dx: eh.u - n.x, dy: eh.v - n.y };
          canvas.setPointerCapture(e.pointerId);
          o.onGrab(true);
          erdDirty = true;
          return;
        }
      }
    }
    const hit = ray.intersectObjects(hits, false)[0];
    if (hit) {
      const id = hit.object.userData.station as StationId;
      if (hit.object === padMesh && Math.hypot(player.x - STAND.agent[0], player.z - STAND.agent[1]) < 2.6) {
        confirmAgent();
        o.onOpen("agent");
        return;
      }
      target = makeTarget(STAND[id][0], STAND[id][1], id);
      keys.clear();
      return;
    }
    if (ray.ray.intersectPlane(ground, gp)) {
      target = makeTarget(clamp(gp.x, BOUNDS.x0, BOUNDS.x1), clamp(gp.z, BOUNDS.z0, BOUNDS.z1), null);
      keys.clear();
    }
  };
  let erdDirty = false;
  const onMove = (e: PointerEvent) => {
    setNdc(e);
    if (drag) {
      const eh = erdHit();
      if (eh) {
        drag.node.x = clamp(eh.u - drag.dx, 8, 1024 - drag.node.w - 8);
        drag.node.y = clamp(eh.v - drag.dy, 8, 640 - NODE_H(drag.node) - 8);
        erdDirty = true;
      }
      return;
    }
    if (e.pointerType === "mouse") {
      const hv = ray.intersectObjects(hits, false).length > 0;
      o.onHover(hv);
    }
  };
  const onUp = (e: PointerEvent) => {
    if (drag) {
      drag = null;
      o.onGrab(false);
      if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
    }
  };
  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointercancel", onUp);
  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("keyup", onKeyUp);
  window.addEventListener("blur", blur);

  // ───────── per-frame ─────────
  const collide = (r: Rect) => {
    const cx = clamp(player.x, r.x0, r.x1);
    const cz = clamp(player.z, r.z0, r.z1);
    let dx = player.x - cx;
    let dz = player.z - cz;
    const d = Math.hypot(dx, dz);
    if (d < PR) {
      if (d < 1e-5) {
        // centre is inside the box: push out along the shortest axis
        const l = player.x - r.x0;
        const rr = r.x1 - player.x;
        const t = player.z - r.z0;
        const b = r.z1 - player.z;
        const m = Math.min(l, rr, t, b);
        if (m === l) player.x = r.x0 - PR;
        else if (m === rr) player.x = r.x1 + PR;
        else if (m === t) player.z = r.z0 - PR;
        else player.z = r.z1 + PR;
        return;
      }
      dx /= d;
      dz /= d;
      player.x = cx + dx * PR;
      player.z = cz + dz * PR;
    }
  };

  const track: TrackInfo = {
    pts: Object.fromEntries(STATION_IDS.map((id) => [id, { x: 0, y: 0 }])) as TrackInfo["pts"],
    player: { x: 0, y: 0, wx: 0, wz: 0, face: 0 },
  };
  let last = performance.now();
  let time = 0;
  let frames = 0;
  let mw = canvas.clientWidth;
  let mh = canvas.clientHeight;
  let blink = 3;
  let raf = 0;
  const frame = (now: number) => {
    if (disposed) return;
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    time += dt;
    if (frames++ < 90 && (canvas.clientWidth !== mw || canvas.clientHeight !== mh)) {
      mw = canvas.clientWidth;
      mh = canvas.clientHeight;
      resize();
    }

    // movement
    let ix = 0;
    let iz = 0;
    if (!paused) {
      if (keys.has("arrowleft") || keys.has("a")) ix -= 1;
      if (keys.has("arrowright") || keys.has("d")) ix += 1;
      if (keys.has("arrowup") || keys.has("w")) iz += 1;
      if (keys.has("arrowdown") || keys.has("s")) iz -= 1;
    }
    let mx = 0;
    let mz = 0;
    if (ix || iz) {
      mx = right.x * ix + fwd.x * iz;
      mz = right.z * ix + fwd.z * iz;
      const l = Math.hypot(mx, mz) || 1;
      mx /= l;
      mz /= l;
    } else if (target && !paused) {
      const wp = target.via[0] ?? target;
      const dx = wp.x - player.x;
      const dz = wp.z - player.z;
      const d = Math.hypot(dx, dz);
      target.t += dt;
      if (target.via.length && d < 0.3) {
        target.via.shift();
      } else if (d < 0.16 || target.t > 10) {
        const st = target.station;
        const near = Math.hypot(target.x - player.x, target.z - player.z) < 1.3;
        target = null;
        if (st && near) openStation(st);
      } else {
        mx = dx / d;
        mz = dz / d;
      }
    }
    const SP = 4.9;
    const k = 1 - Math.exp(-14 * dt);
    player.vx = lerp(player.vx, mx * SP, k);
    player.vz = lerp(player.vz, mz * SP, k);
    player.x += player.vx * dt;
    player.z += player.vz * dt;
    player.x = clamp(player.x, BOUNDS.x0, BOUNDS.x1);
    player.z = clamp(player.z, BOUNDS.z0, BOUNDS.z1);
    for (const r of COLLIDERS) collide(r);
    const speed = Math.hypot(player.vx, player.vz);
    if (speed > 0.25) {
      const want = Math.atan2(player.vx, player.vz);
      let df = want - player.face;
      df = Math.atan2(Math.sin(df), Math.cos(df));
      player.face += df * (1 - Math.exp(-14 * dt));
    }
    // jump
    if (player.y > 0 || player.vy > 0) {
      player.vy -= 22 * dt;
      player.y += player.vy * dt;
      if (player.y <= 0) {
        player.y = 0;
        player.vy = 0;
        player.squash = 0.22;
      }
    }
    player.squash = lerp(player.squash, 0, 1 - Math.exp(-10 * dt));
    if (speed > 0.3) player.walk += speed * dt * 2.1;
    const bob = reduced ? 0 : Math.abs(Math.sin(player.walk)) * 0.07 * Math.min(1, speed / 3);
    hero.position.set(player.x, player.y, player.z);
    hero.rotation.y = player.face;
    body.position.y = bob;
    body.scale.set(1 - player.squash * 0.4, 1 + player.squash, 1 - player.squash * 0.4);
    body.rotation.x = reduced ? 0 : Math.min(0.2, speed * 0.035);
    const sw = reduced ? 0 : Math.sin(player.walk) * Math.min(1, speed / 3);
    footL.position.set(-0.17, 0.08 + Math.max(0, sw) * 0.12, 0.05 + sw * 0.22);
    footR.position.set(0.17, 0.08 + Math.max(0, -sw) * 0.12, 0.05 - sw * 0.22);
    armL.rotation.x = sw * 0.9;
    armR.rotation.x = -sw * 0.9;
    if (!reduced) {
      antenna.rotation.z = Math.sin(time * 3) * 0.12 - player.vx * 0.03;
      antenna.rotation.x = Math.sin(time * 2.3) * 0.08;
      (tip.material as THREE.MeshBasicMaterial).color.setHex(Math.sin(time * 5) > 0 ? C.lac : C.signal);
    }
    blink -= dt;
    const bs = blink < 0.12 && blink > 0 ? 0.1 : 1;
    eyeL.scale.y = eyeR.scale.y = bs;
    if (blink < 0) blink = 2.2 + Math.random() * 3;

    // nearest station
    let best: StationId | null = null;
    let bd = 1.75;
    for (const id of STATION_IDS) {
      const d = Math.hypot(player.x - STAND[id][0], player.z - STAND[id][1]);
      if (d < bd) {
        bd = d;
        best = id;
      }
    }
    if (best !== nearId) {
      nearId = best;
      o.onNear(best);
    }

    // station rings pulse
    for (const id of STATION_IDS) {
      const m = rings[id].material as THREE.MeshBasicMaterial;
      const isFound = found.has(id);
      m.opacity = isFound ? 0.35 : reduced ? 0.9 : 0.55 + 0.4 * Math.sin(time * 3 + STAND[id][0]);
      if (!reduced) rings[id].scale.setScalar(isFound ? 1 : 1 + 0.06 * Math.sin(time * 3 + STAND[id][0]));
    }

    // toys
    for (const t of toys) {
      const dx = t.x - player.x;
      const dz = t.z - player.z;
      const d = Math.hypot(dx, dz);
      const min = t.r + PR;
      if (d < min && d > 1e-4) {
        const nx = dx / d;
        const nz = dz / d;
        t.x = player.x + nx * min;
        t.z = player.z + nz * min;
        const push = Math.max(2.4, speed * 1.25);
        t.vx = nx * push;
        t.vz = nz * push;
      }
      t.x += t.vx * dt;
      t.z += t.vz * dt;
      const damp = Math.exp(-2.4 * dt);
      t.vx *= damp;
      t.vz *= damp;
      if (t.x < BOUNDS.x0 + 0.3) {
        t.x = BOUNDS.x0 + 0.3;
        t.vx = Math.abs(t.vx) * 0.6;
      }
      if (t.x > BOUNDS.x1 - 0.3) {
        t.x = BOUNDS.x1 - 0.3;
        t.vx = -Math.abs(t.vx) * 0.6;
      }
      if (t.z < BOUNDS.z0 + 0.3) {
        t.z = BOUNDS.z0 + 0.3;
        t.vz = Math.abs(t.vz) * 0.6;
      }
      if (t.z > BOUNDS.z1 - 0.3) {
        t.z = BOUNDS.z1 - 0.3;
        t.vz = -Math.abs(t.vz) * 0.6;
      }
      for (const r of COLLIDERS) {
        const cx = clamp(t.x, r.x0, r.x1);
        const cz = clamp(t.z, r.z0, r.z1);
        const ddx = t.x - cx;
        const ddz = t.z - cz;
        const dd = Math.hypot(ddx, ddz);
        if (dd < t.r && dd > 1e-5) {
          t.x = cx + (ddx / dd) * t.r;
          t.z = cz + (ddz / dd) * t.r;
          const dot = t.vx * (ddx / dd) + t.vz * (ddz / dd);
          if (dot < 0) {
            t.vx -= 1.6 * dot * (ddx / dd);
            t.vz -= 1.6 * dot * (ddz / dd);
          }
        }
      }
      t.mesh.position.set(t.x, t.y, t.z);
      const sp = Math.hypot(t.vx, t.vz);
      t.spin += sp * dt * 2;
      t.mesh.rotation.y = t.spin * 0.8;
      t.mesh.rotation.z = Math.sin(t.spin) * 0.15 * Math.min(1, sp);
    }
    for (let i = 0; i < toys.length; i++) {
      for (let j = i + 1; j < toys.length; j++) {
        const a = toys[i];
        const b = toys[j];
        const dx = b.x - a.x;
        const dz = b.z - a.z;
        const d = Math.hypot(dx, dz);
        const mind = a.r + b.r;
        if (d < mind && d > 1e-4) {
          const nx = dx / d;
          const nz = dz / d;
          const o2 = (mind - d) / 2;
          a.x -= nx * o2;
          a.z -= nz * o2;
          b.x += nx * o2;
          b.z += nz * o2;
          const rel = (b.vx - a.vx) * nx + (b.vz - a.vz) * nz;
          if (rel < 0) {
            a.vx += nx * rel;
            a.vz += nz * rel;
            b.vx -= nx * rel;
            b.vz -= nz * rel;
          }
        }
      }
    }

    // rain
    if (!reduced) rain.tex.offset.y -= dt * 0.9;

    // bell + packets
    if (alertT >= 0) {
      alertT += dt;
      const a = alertT;
      bellTop.rotation.z = Math.sin(a * 28) * 0.28 * Math.max(0, 1 - a / 1.1);
      packets.forEach((p, i) => {
        const e = clamp((a - 0.25 - i * 0.22) / 1.1, 0, 1);
        if (e > 0 && e < 1) {
          const ee = easeInOut(e);
          p.m.visible = true;
          p.m.position.lerpVectors(p.from, p.to, ee);
          p.m.position.y += Math.sin(Math.PI * ee) * 1.4;
          p.m.rotation.y = ee * 6;
          p.m.rotation.z = Math.sin(ee * 9) * 0.4;
        } else p.m.visible = false;
        if (e >= 1 && !receivers[i].fired) {
          receivers[i].fired = true;
          receivers[i].pulse = 1;
          burst(receivers[i].aim.x, receivers[i].aim.y, receivers[i].aim.z + 0.3, 10);
        }
      });
      if (a > 2.6) {
        alertT = -1;
        bellTop.rotation.z = 0;
        packets.forEach((p) => (p.m.visible = false));
      }
    }
    receivers.forEach((r) => {
      if (r.pulse > 0) {
        r.pulse = Math.max(0, r.pulse - dt * 1.5);
        r.mesh.scale.setScalar(1 + Math.sin((1 - r.pulse) * Math.PI) * 0.22);
        if (r.pulse === 0) r.mesh.scale.setScalar(1);
      }
      if (alertT < 0 && r.pulse === 0) r.fired = false;
    });
    shakeAmp = lerp(shakeAmp, 0, 1 - Math.exp(-6 * dt));

    // agent
    if (agent.state === "waiting") {
      turret.rotation.y = -Math.PI / 2 + (reduced ? 0 : Math.sin(time * 1.4) * 0.05);
      crate.position.y = 0.52 + (reduced ? 0 : Math.sin(time * 2.2) * 0.02);
      const pm = (padMesh.material as THREE.MeshStandardMaterial).color;
      pm.setHex(reduced || Math.sin(time * 4) > 0 ? C.ink : C.lacDeep);
    } else if (agent.state === "working") {
      agent.t += dt;
      const s = clamp(agent.t / 2.4, 0, 1);
      turret.rotation.y = lerp(-Math.PI / 2, Math.PI / 2, easeInOut(clamp(s / 0.8, 0, 1)));
      crate.position.y = lerp(0.52, 0.04, easeOut(clamp((s - 0.78) / 0.22, 0, 1)));
      if (s >= 1) {
        agent.state = "done";
        burst(-3.5, 1.5, 2.2, 22);
        agentLabel.set("Confirmed");
        o.onAgent(true);
      }
    } else {
      turret.rotation.y = lerp(turret.rotation.y, Math.PI / 2 + 0.5, 1 - Math.exp(-3 * dt));
    }

    // drawers
    drawers.forEach((d) => {
      if (d.target === 1) {
        d.delay -= dt;
        if (d.delay <= 0) d.open = Math.min(1, d.open + dt * 3.2);
      } else d.open = Math.max(0, d.open - dt * 3);
      d.m.position.z = 0.55 + easeOut(d.open) * 0.55;
    });

    // phone rings until visited
    if (!found.has("contact") && !reduced) {
      const ph = Math.sin(time * 2.2) > 0.55 ? Math.sin(time * 60) * 0.04 : 0;
      phone.rotation.z = ph;
      phone.position.y = 0.92 + Math.abs(ph) * 0.4;
    } else {
      phone.rotation.z = 0;
    }

    // ERD redraw
    if (erdDirty) {
      erdDirty = false;
      erd.redraw();
    }

    // confetti
    if (party > 0 && !reduced) {
      party -= dt;
      if (Math.random() < 0.5) burst(lerp(-6, 6, Math.random()), 5, lerp(-4, 4, Math.random()), 4);
      lampLight.intensity = 26 + Math.sin(time * 10) * 8;
    }
    for (let i = 0; i < N_CONF; i++) {
      const p = cp[i];
      if (p.life > 0) {
        p.life -= dt;
        p.vy -= 12 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.z += p.vz * dt;
        p.rot += p.vr * dt;
        if (p.y < 0.05) {
          p.y = 0.05;
          p.vy = 0;
          p.vx *= 0.8;
          p.vz *= 0.8;
        }
        dummy.position.set(p.x, p.y, p.z);
        dummy.rotation.set(p.rot, p.rot * 0.7, p.rot * 0.4);
        dummy.scale.setScalar(Math.min(1, p.life * 2));
      } else {
        dummy.position.set(0, -50, 0);
        dummy.scale.setScalar(0);
      }
      dummy.updateMatrix();
      conf.setMatrixAt(i, dummy.matrix);
    }
    conf.instanceMatrix.needsUpdate = true;

    updateCamera(dt);
    renderer.render(scene, camera);

    if (o.onTrack) {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      for (const id of STATION_IDS) {
        const l = LABEL[id];
        probe.set(l[0], l[1], l[2]).project(camera);
        track.pts[id].x = ((probe.x + 1) / 2) * w;
        track.pts[id].y = ((1 - probe.y) / 2) * h;
      }
      probe.set(player.x, 1.0, player.z).project(camera);
      track.player.x = ((probe.x + 1) / 2) * w;
      track.player.y = ((1 - probe.y) / 2) * h;
      track.player.wx = player.x;
      track.player.wz = player.z;
      track.player.face = player.face;
      o.onTrack(track);
    }
  };
  // give instance colours a starting value
  for (let i = 0; i < N_CONF; i++) conf.setColorAt(i, confCols[i % confCols.length]);
  raf = requestAnimationFrame(frame);

  return {
    dispose() {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", blur);
      owned.forEach((x) => x.dispose());
      conf.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
    goTo(id) {
      keys.clear();
      target = makeTarget(STAND[id][0], STAND[id][1], id);
    },
    interactNearest() {
      if (nearId && !paused) openStation(nearId);
    },
    ring,
    confirmAgent,
    setPaused(p, id) {
      paused = p;
      if (p) {
        keys.clear();
        target = null;
        aim(id);
      } else aim(undefined);
    },
    closeStation(id) {
      if (id === "experience") drawers.forEach((d, i) => ((d.target = 0), (d.delay = i * 0.12)));
    },
  };
}
