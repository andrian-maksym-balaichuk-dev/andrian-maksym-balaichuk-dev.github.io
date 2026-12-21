// Illustrative 3D scene: route search on a random graph. No map or product data.
import * as THREE from 'three';
import { shortestPath } from './graph.js';

const COLS = 13, ROWS = 10, TOTAL = COLS * ROWS;
const IDLE = new THREE.Color('#2b3d63'), SEEN = new THREE.Color('#7aa8ff'), END = new THREE.Color('#ffffff');

const glow = () => {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  const fill = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  fill.addColorStop(0, 'rgba(255,255,255,1)');
  fill.addColorStop(0.35, 'rgba(160,140,255,0.55)');
  fill.addColorStop(1, 'rgba(160,140,255,0)');
  g.fillStyle = fill;
  g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
};

const letter = (text) => {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  g.fillStyle = '#ffffff';
  g.font = '700 44px sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(text, 32, 34);
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), depthTest: false }));
  sprite.scale.setScalar(0.9);
  return sprite;
};

export function mountRouteScene(host, onStats) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  host.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  const world = new THREE.Group();
  scene.add(world);

  const points = [];
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const x = c - (COLS - 1) / 2 + (Math.random() - 0.5) * 0.5;
    const z = r - (ROWS - 1) / 2 + (Math.random() - 0.5) * 0.5;
    points.push(new THREE.Vector3(x, Math.sin(x * 0.7) * Math.cos(z * 0.8) * 0.55, z));
  }
  // every road is open to cars; some are closed to trucks
  const roads = { car: points.map(() => []), truck: points.map(() => []) };
  const open = [], closed = [];
  const join = (a, b) => {
    const cost = points[a].distanceTo(points[b]) * (1 + Math.random() * 0.5);
    const noTrucks = Math.random() < 0.16;
    for (const kind of noTrucks ? ['car'] : ['car', 'truck']) {
      roads[kind][a].push([b, cost]);
      roads[kind][b].push([a, cost]);
    }
    (noTrucks ? closed : open).push(points[a], points[b]);
  };
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const i = r * COLS + c;
    if (c + 1 < COLS && Math.random() > 0.05) join(i, i + 1);
    if (r + 1 < ROWS && Math.random() > 0.08) join(i, i + COLS);
    if (c + 1 < COLS && r + 1 < ROWS && Math.random() > 0.8) join(i, i + COLS + 1);
  }
  const lines = (list, color, opacity) => new THREE.LineSegments(
    new THREE.BufferGeometry().setFromPoints(list),
    new THREE.LineBasicMaterial({ color, transparent: true, opacity }),
  );
  const restricted = lines(closed, '#3b5690', 0.55);
  world.add(lines(open, '#3b5690', 0.55), restricted);

  // search tree, revealed one edge at a time
  const tree = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: '#8fd3ff' }));
  world.add(tree);

  const dot = new THREE.SphereGeometry(0.075, 10, 10);
  const nodes = points.map((p, i) => {
    const mesh = new THREE.Mesh(dot, new THREE.MeshBasicMaterial({ color: IDLE }));
    mesh.position.copy(p);
    mesh.userData.index = i;
    world.add(mesh);
    return mesh;
  });
  const halo = glow();
  const sprite = (size) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: halo, depthWrite: false, blending: THREE.AdditiveBlending }));
    s.scale.setScalar(size);
    world.add(s);
    return s;
  };
  const car = sprite(1.3), startGlow = sprite(1.1), goalGlow = sprite(1.1);
  const A = letter('A'), B = letter('B');
  world.add(A, B);
  const pathMaterial = new THREE.MeshBasicMaterial({ color: '#b58cff' });

  let options = { algorithm: 'dijkstra', vehicle: 'car' };
  let start = 0, goal = TOTAL - 1, route, curve, tube, born = 0, phase = '';

  const search = (algorithm) => {
    const estimate = algorithm === 'astar' ? (i) => points[i].distanceTo(points[goal]) : undefined;
    return shortestPath(roads[options.vehicle], start, goal, estimate);
  };
  const report = () => onStats({
    phase,
    visited: { dijkstra: search('dijkstra').visited.length, astar: search('astar').visited.length },
    hops: Math.max(0, route.path.length - 1),
    cost: route.cost,
    total: TOTAL,
  });
  const run = () => {
    born = performance.now();
    route = search(options.algorithm);
    restricted.material.color.set(options.vehicle === 'truck' ? '#ff6b7a' : '#3b5690');
    nodes.forEach((n) => { n.material.color.copy(IDLE); n.scale.setScalar(1); });
    for (const i of [start, goal]) { nodes[i].material.color.copy(END); nodes[i].scale.setScalar(1.8); }
    startGlow.position.copy(points[start]);
    goalGlow.position.copy(points[goal]);
    A.position.copy(points[start]).y += 0.75;
    B.position.copy(points[goal]).y += 0.75;
    const edges = route.visited.filter((i) => route.prev[i] >= 0).flatMap((i) => [points[route.prev[i]], points[i]]);
    tree.geometry.dispose();
    tree.geometry = new THREE.BufferGeometry().setFromPoints(edges);
    if (tube) { world.remove(tube); tube.geometry.dispose(); tube = null; }
    curve = null;
    if (route.path.length > 1) {
      curve = new THREE.CurvePath();
      route.path.slice(1).forEach((to, k) => curve.add(new THREE.LineCurve3(points[route.path[k]], points[to])));
      tube = new THREE.Mesh(new THREE.TubeGeometry(curve, route.path.length * 12, 0.08, 8), pathMaterial);
      world.add(tube);
    }
    phase = 'searching';
    report();
  };
  const newTrip = () => {
    for (let tries = 0; tries < 20; tries++) {
      start = Math.floor(Math.random() * ROWS) * COLS + Math.floor(Math.random() * 3);
      goal = Math.floor(Math.random() * ROWS) * COLS + COLS - 1 - Math.floor(Math.random() * 3);
      if (search('dijkstra').path.length > 1) break;
    }
    run();
  };

  // drag to turn, click a node to send the route there
  let drag = null, moved = 0, turn = 0;
  const el = renderer.domElement;
  const ray = new THREE.Raycaster();
  el.style.cursor = 'grab';
  el.style.touchAction = 'pan-y';
  el.addEventListener('pointerdown', (e) => { drag = e.clientX; moved = 0; el.setPointerCapture(e.pointerId); });
  el.addEventListener('pointermove', (e) => {
    if (drag === null) return;
    moved += Math.abs(e.clientX - drag);
    turn += (e.clientX - drag) * 0.008;
    drag = e.clientX;
  });
  el.addEventListener('pointerup', (e) => {
    drag = null;
    if (moved > 4) return;
    const box = el.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2(
      ((e.clientX - box.left) / box.width) * 2 - 1, -((e.clientY - box.top) / box.height) * 2 + 1,
    ), camera);
    // the node nearest to the click ray, so small dots are easy to hit
    const near = nodes
      .map((n) => [ray.ray.distanceSqToPoint(n.getWorldPosition(new THREE.Vector3())), n.userData.index])
      .sort((a, b) => a[0] - b[0])[0];
    if (near[0] < 0.4 && near[1] !== start) { goal = near[1]; run(); }
  });

  const frame = () => {
    const now = performance.now();
    if (now - born > 9000) newTrip();
    const age = now - born;
    // 0-2.8s the search spreads, then the route is drawn, then a marker drives it
    const seen = Math.ceil(Math.min(1, age / 2800) * route.visited.length);
    for (let k = 0; k < seen; k++) {
      const i = route.visited[k];
      if (i !== start && i !== goal) nodes[i].material.color.copy(SEEN);
    }
    tree.geometry.setDrawRange(0, Math.max(0, seen - 1) * 2);
    tree.material.transparent = true;
    tree.material.opacity = age > 2800 ? 0.35 : 0.9;
    if (tube) {
      const drawn = Math.min(1, Math.max(0, (age - 2800) / 1600));
      tube.geometry.setDrawRange(0, Math.floor((tube.geometry.index.count * drawn) / 48) * 48);
    }
    car.visible = !!curve && age > 4400;
    if (car.visible) car.position.copy(curve.getPointAt(Math.min(1, (age - 4400) / 3600)));
    goalGlow.scale.setScalar(1.1 + Math.sin(now / 220) * 0.25);
    const step = age < 2800 ? 'searching' : !curve ? 'no route' : age < 4400 ? 'route found' : 'driving';
    if (step !== phase) { phase = step; report(); }
    world.rotation.y = turn + Math.sin(now / 6000) * 0.18;
    renderer.render(scene, camera);
  };

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = host;
    if (!w || !h) return;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    // pull back until the whole grid fits the width
    const distance = 7.6 / (Math.tan(THREE.MathUtils.degToRad(20)) * Math.min(w / h, 1.5));
    camera.position.set(0, 0.63, 0.78).multiplyScalar(distance);
    camera.lookAt(0, -0.3, 0);
    camera.updateProjectionMatrix();
  };
  const sizes = new ResizeObserver(resize);
  sizes.observe(host);
  resize();
  newTrip();
  // no rendering while the hero is off screen
  const seenOnScreen = new IntersectionObserver(([e]) => renderer.setAnimationLoop(e.isIntersecting ? frame : null));
  seenOnScreen.observe(host);

  return {
    set(next) { options = next; run(); },
    dispose() {
      sizes.disconnect(); seenOnScreen.disconnect();
      renderer.setAnimationLoop(null);
      scene.traverse((o) => { o.geometry?.dispose(); o.material?.map?.dispose(); o.material?.dispose(); });
      renderer.dispose();
      el.remove();
    },
  };
}
