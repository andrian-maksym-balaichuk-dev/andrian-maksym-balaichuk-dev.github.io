// Illustrative 3D scene: Dijkstra on a random graph. No map or product data.
import * as THREE from 'three';
import { shortestPath } from './graph.js';

const COLS = 13, ROWS = 10;
const IDLE = new THREE.Color('#2b3d63'), SEEN = new THREE.Color('#7aa8ff'), END = new THREE.Color('#ffffff');

export function mountRouteScene(host) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  host.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  camera.position.set(0, 8.5, 10.5);
  camera.lookAt(0, -0.4, 0);
  const world = new THREE.Group();
  scene.add(world);

  const points = [], links = [];
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const x = c - (COLS - 1) / 2 + (Math.random() - 0.5) * 0.5;
    const z = r - (ROWS - 1) / 2 + (Math.random() - 0.5) * 0.5;
    points.push(new THREE.Vector3(x, Math.sin(x * 0.7) * Math.cos(z * 0.8) * 0.55, z));
    links.push([]);
  }
  const edges = [];
  const join = (a, b) => {
    const cost = points[a].distanceTo(points[b]) * (1 + Math.random() * 1.5);
    links[a].push([b, cost]); links[b].push([a, cost]);
    edges.push(points[a], points[b]);
  };
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const i = r * COLS + c;
    if (c + 1 < COLS && Math.random() > 0.08) join(i, i + 1);
    if (r + 1 < ROWS && Math.random() > 0.12) join(i, i + COLS);
    if (c + 1 < COLS && r + 1 < ROWS && Math.random() > 0.8) join(i, i + COLS + 1);
  }
  world.add(new THREE.LineSegments(
    new THREE.BufferGeometry().setFromPoints(edges),
    new THREE.LineBasicMaterial({ color: '#3b5690', transparent: true, opacity: 0.55 }),
  ));

  const dot = new THREE.SphereGeometry(0.075, 10, 10);
  const nodes = points.map((p) => {
    const mesh = new THREE.Mesh(dot, new THREE.MeshBasicMaterial({ color: IDLE }));
    mesh.position.copy(p);
    world.add(mesh);
    return mesh;
  });
  const pathMaterial = new THREE.MeshBasicMaterial({ color: '#b58cff' });
  const car = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 16), new THREE.MeshBasicMaterial({ color: END }));
  world.add(car);

  let route, curve, tube, born = 0;
  const next = (now) => {
    born = now;
    do {
      const start = Math.floor(Math.random() * ROWS) * COLS + Math.floor(Math.random() * 3);
      const goal = Math.floor(Math.random() * ROWS) * COLS + COLS - 1 - Math.floor(Math.random() * 3);
      route = { start, goal, ...shortestPath(links, start, goal) };
    } while (route.path.length < 2);
    nodes.forEach((n) => { n.material.color.copy(IDLE); n.scale.setScalar(1); });
    for (const i of [route.start, route.goal]) { nodes[i].material.color.copy(END); nodes[i].scale.setScalar(2.2); }
    if (tube) { world.remove(tube); tube.geometry.dispose(); }
    curve = new THREE.CurvePath();
    route.path.slice(1).forEach((to, k) => curve.add(new THREE.LineCurve3(points[route.path[k]], points[to])));
    tube = new THREE.Mesh(new THREE.TubeGeometry(curve, route.path.length * 12, 0.07, 8), pathMaterial);
    world.add(tube);
  };

  // drag to turn
  let drag = null, turn = 0;
  const el = renderer.domElement;
  el.style.cursor = 'grab';
  el.style.touchAction = 'pan-y';
  el.addEventListener('pointerdown', (e) => { drag = e.clientX; el.setPointerCapture(e.pointerId); });
  el.addEventListener('pointermove', (e) => { if (drag !== null) { turn += (e.clientX - drag) * 0.008; drag = e.clientX; } });
  el.addEventListener('pointerup', () => { drag = null; });

  const frame = (now) => {
    if (!route || now - born > 7000) next(now);
    const age = now - born;
    // 0-2.4s the search spreads, 2.4-4.2s the route is drawn, then a marker drives it
    const seen = Math.floor(Math.min(1, age / 2400) * route.visited.length);
    for (let k = 0; k < seen; k++) {
      const i = route.visited[k];
      if (i !== route.start && i !== route.goal) nodes[i].material.color.copy(SEEN);
    }
    const drawn = Math.min(1, Math.max(0, (age - 2400) / 1800));
    tube.geometry.setDrawRange(0, Math.floor((tube.geometry.index.count * drawn) / 48) * 48);
    car.visible = age > 4200;
    if (car.visible) car.position.copy(curve.getPointAt(Math.min(1, (age - 4200) / 2400)));
    world.rotation.y = turn + Math.sin(now / 5000) * 0.22;
    renderer.render(scene, camera);
  };

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = host;
    if (!w || !h) return;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  const sizes = new ResizeObserver(resize);
  sizes.observe(host);
  resize();
  // no rendering while the hero is off screen
  const seenOnScreen = new IntersectionObserver(([e]) => renderer.setAnimationLoop(e.isIntersecting ? frame : null));
  seenOnScreen.observe(host);

  return () => {
    sizes.disconnect(); seenOnScreen.disconnect();
    renderer.setAnimationLoop(null);
    scene.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); });
    renderer.dispose();
    el.remove();
  };
}
