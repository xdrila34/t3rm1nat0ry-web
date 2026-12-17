import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type { ScrollFrameState } from '@/lib/scrollController';

// Existing project assets placed along the 3D gallery flight path
import heroStudioBg from '@/assets/images/hero_studio_backdrop_1797481678871.jpg';
import fullKitStage from '@/assets/images/t3rminatory_branding_kit_stage_1797482141497.jpg';
import designerPhoto from '@/assets/designer-photo.png';
import celestialBanner from '@/assets/projects/celestial/1080pwallpaperbanner.jpg';
import blakkBanner from '@/assets/projects/blakkghost/banner.jpg';
import blakkWebcam from '@/assets/projects/blakkghost/streaming/WEBCAM.png';
import topoTwitch from '@/assets/projects/folder2/twitch.png';
import gullyBanner from '@/assets/projects/gully/1080pwallpaper.jpg';
import nbkBanner from '@/assets/projects/nbk/1080pWallpaper.jpg';
import porterdubBanner from '@/assets/projects/porter/banner.png';

export interface SceneArtworkItem {
  url: string;
  curveT: number;
  side: -1 | 1;
  offsetX: number;
  offsetY: number;
  width: number;
  height: number;
  yawOffset: number;
  tiltX?: number;
}

export const SCENE_ARTWORKS: SceneArtworkItem[] = [
  { url: heroStudioBg, curveT: 0.08, side: 1, offsetX: 10.2, offsetY: 1.4, width: 8.0, height: 4.5, yawOffset: -0.36 },
  { url: fullKitStage, curveT: 0.17, side: -1, offsetX: 9.8, offsetY: -0.4, width: 7.6, height: 4.28, yawOffset: 0.38 },
  { url: blakkWebcam, curveT: 0.27, side: 1, offsetX: 9.6, offsetY: 1.2, width: 6.4, height: 3.6, yawOffset: -0.34 },
  { url: nbkBanner, curveT: 0.33, side: -1, offsetX: 9.8, offsetY: -0.8, width: 7.2, height: 4.05, yawOffset: 0.35 },
  { url: celestialBanner, curveT: 0.41, side: 1, offsetX: 9.8, offsetY: 0.6, width: 7.2, height: 4.05, yawOffset: -0.32 },
  { url: blakkBanner, curveT: 0.46, side: -1, offsetX: 10.2, offsetY: 0.8, width: 7.2, height: 4.05, yawOffset: 0.34 },
  { url: '/assets/aistudio/banner_f9c35ab7.jpg', curveT: 0.51, side: 1, offsetX: 9.9, offsetY: -0.6, width: 7.2, height: 4.05, yawOffset: -0.35 },
  { url: topoTwitch, curveT: 0.56, side: -1, offsetX: 9.8, offsetY: 0.5, width: 6.8, height: 3.4, yawOffset: 0.33 },
  { url: gullyBanner, curveT: 0.61, side: 1, offsetX: 9.9, offsetY: 0.4, width: 7.2, height: 4.05, yawOffset: -0.33 },
  { url: porterdubBanner, curveT: 0.66, side: -1, offsetX: 9.8, offsetY: -0.5, width: 7.0, height: 3.9, yawOffset: 0.35 },
  { url: designerPhoto, curveT: 0.84, side: 1, offsetX: 9.4, offsetY: 0.5, width: 4.6, height: 4.6, yawOffset: -0.38 },
];

export interface FlyThroughSceneOptions {
  container: HTMLElement;
  isMobile: boolean;
  isSoftwareGl: boolean;
  getScrollState: () => ScrollFrameState;
  onLoadProgress?: (ratio: number) => void;
  onReady?: () => void;
  onContextLost?: () => void;
}

export interface FlyThroughSceneHandle {
  dispose: () => void;
}

// Pre-allocated math helpers at module scope (zero GC in render loop)
const _pos = new THREE.Vector3();
const _look = new THREE.Vector3();
const _tan = new THREE.Vector3();
const _tanNext = new THREE.Vector3();
const _up = new THREE.Vector3(0, 1, 0);
const _right = new THREE.Vector3();
const _localUp = new THREE.Vector3();
const _rollAxis = new THREE.Vector3(0, 0, 1);
const _rollQuat = new THREE.Quaternion();
const _dummy = new THREE.Object3D();
const _mat = new THREE.Matrix4();
const _color = new THREE.Color();

function createParticleTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.28, 'rgba(205,175,255,0.85)');
    grad.addColorStop(0.65, 'rgba(130,56,236,0.22)');
    grad.addColorStop(1, 'rgba(130,56,236,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createCompressedArtworkTexture(
  img: HTMLImageElement,
  maxDim: number,
  anisotropy: number
): THREE.CanvasTexture {
  const naturalW = img.naturalWidth || 512;
  const naturalH = img.naturalHeight || 288;
  const scale = Math.min(1, maxDim / Math.max(naturalW, naturalH));
  const w = Math.max(64, Math.round(naturalW * scale));
  const h = Math.max(64, Math.round(naturalH * scale));

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#0e0b18';
    ctx.fillRect(0, 0, w, h);
    ctx.drawImage(img, 0, 0, w, h);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

function createFallbackArtworkTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 144;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 256, 144);
    grad.addColorStop(0, '#130c24');
    grad.addColorStop(1, '#261347');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 144);
    ctx.strokeStyle = 'rgba(178,130,255,0.35)';
    ctx.lineWidth = 2;
    ctx.strokeRect(8, 8, 240, 128);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createFlyThroughScene(options: FlyThroughSceneOptions): FlyThroughSceneHandle {
  const { container, isMobile, isSoftwareGl, getScrollState, onLoadProgress, onReady, onContextLost } =
    options;

  const scene = new THREE.Scene();
  const fogColor = 0x05030b;
  scene.background = new THREE.Color(fogColor);
  scene.fog = new THREE.FogExp2(fogColor, 0.0155);

  const width = container.clientWidth || window.innerWidth;
  const height = container.clientHeight || window.innerHeight;
  const baseFov = isMobile ? 56 : 50;

  const camera = new THREE.PerspectiveCamera(baseFov, width / height, 0.1, 180);

  const renderer = new THREE.WebGLRenderer({
    antialias: !isSoftwareGl,
    powerPreference: 'high-performance',
    alpha: false,
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.setSize(width, height);
  renderer.setPixelRatio(
    isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2)
  );
  renderer.domElement.style.display = 'block';
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';

  container.innerHTML = '';
  container.appendChild(renderer.domElement);

  // Procedural studio reflections for metallic rings & frames
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = envTarget.texture;
  pmremGenerator.dispose();

  // Balanced 3-point & accent studio lighting
  const hemiLight = new THREE.HemisphereLight(0xc8a2ff, 0x080610, 0.95);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xf6eeff, 1.85);
  keyLight.position.set(12, 18, 16);
  scene.add(keyLight);

  const camBeaconLight = new THREE.PointLight(0x8238ec, 4.5, 42, 1.6);
  scene.add(camBeaconLight);

  // Sweeping S-curve flight path from z = +12 to z = -205
  const curvePoints = [
    new THREE.Vector3(0, 1.6, 12),
    new THREE.Vector3(3.6, 2.5, -18),
    new THREE.Vector3(-4.2, 1.2, -52),
    new THREE.Vector3(4.8, 2.8, -88),
    new THREE.Vector3(-4.6, 1.4, -124),
    new THREE.Vector3(3.5, 2.6, -158),
    new THREE.Vector3(-1.4, 1.8, -186),
    new THREE.Vector3(0, 1.6, -210),
  ];
  const flightCurve = new THREE.CatmullRomCurve3(curvePoints, false, 'catmullrom', 0.45);

  // Architectural Portal Rings (InstancedMesh for low draw calls)
  const ringCount = 15;
  const ringSegments = isMobile ? 44 : 72;
  const ringRadial = isMobile ? 10 : 14;
  const outerRingGeo = new THREE.TorusGeometry(9.2, 0.14, ringRadial, ringSegments);
  const outerRingMat = new THREE.MeshStandardMaterial({
    color: 0x1c182a,
    metalness: 0.92,
    roughness: 0.22,
  });
  const innerTrimGeo = new THREE.TorusGeometry(8.92, 0.045, 8, ringSegments);
  const innerTrimMat = new THREE.MeshBasicMaterial({
    color: 0x9b5cff,
    transparent: true,
    opacity: 0.78,
  });

  const outerRings = new THREE.InstancedMesh(outerRingGeo, outerRingMat, ringCount);
  const innerTrims = new THREE.InstancedMesh(innerTrimGeo, innerTrimMat, ringCount);

  for (let i = 0; i < ringCount; i++) {
    const t = 0.04 + (i / (ringCount - 1)) * 0.93;
    flightCurve.getPointAt(t, _pos);
    flightCurve.getTangentAt(t, _tan).normalize();
    _look.copy(_pos).add(_tan);

    _dummy.position.copy(_pos);
    _dummy.lookAt(_look);
    const scalePulse = i % 3 === 0 ? 1.06 : 0.96;
    _dummy.scale.setScalar(scalePulse);
    _dummy.updateMatrix();
    outerRings.setMatrixAt(i, _dummy.matrix);
    innerTrims.setMatrixAt(i, _dummy.matrix);
  }
  outerRings.instanceMatrix.needsUpdate = true;
  innerTrims.instanceMatrix.needsUpdate = true;
  outerRings.computeBoundingSphere();
  innerTrims.computeBoundingSphere();
  scene.add(outerRings);
  scene.add(innerTrims);

  // Twin sweeping side light-rail guides parallel to the path
  const railLeftPts: THREE.Vector3[] = [];
  const railRightPts: THREE.Vector3[] = [];
  const railSamples = 70;
  for (let i = 0; i <= railSamples; i++) {
    const t = i / railSamples;
    flightCurve.getPointAt(t, _pos);
    flightCurve.getTangentAt(t, _tan).normalize();
    _right.crossVectors(_tan, _up).normalize();
    railLeftPts.push(_pos.clone().addScaledVector(_right, -5.6).add(new THREE.Vector3(0, -3.6, 0)));
    railRightPts.push(_pos.clone().addScaledVector(_right, 5.6).add(new THREE.Vector3(0, -3.6, 0)));
  }
  const railLeftCurve = new THREE.CatmullRomCurve3(railLeftPts);
  const railRightCurve = new THREE.CatmullRomCurve3(railRightPts);
  const railGeoL = new THREE.TubeGeometry(railLeftCurve, isMobile ? 64 : 110, 0.045, 6, false);
  const railGeoR = new THREE.TubeGeometry(railRightCurve, isMobile ? 64 : 110, 0.045, 6, false);
  const railMat = new THREE.MeshBasicMaterial({
    color: 0x7525e0,
    transparent: true,
    opacity: 0.45,
  });
  scene.add(new THREE.Mesh(railGeoL, railMat));
  scene.add(new THREE.Mesh(railGeoR, railMat));

  // Architectural floor grid lines along corridor span
  const gridPositions: number[] = [];
  for (let z = 18; z >= -220; z -= 6) {
    gridPositions.push(-32, -4.4, z, 32, -4.4, z);
  }
  for (let x = -30; x <= 30; x += 5) {
    gridPositions.push(x, -4.4, 18, x, -4.4, -220);
  }
  const floorGridGeo = new THREE.BufferGeometry();
  floorGridGeo.setAttribute('position', new THREE.Float32BufferAttribute(gridPositions, 3));
  const floorGridMat = new THREE.LineBasicMaterial({
    color: 0x4c248f,
    transparent: true,
    opacity: 0.22,
  });
  const floorGrid = new THREE.LineSegments(floorGridGeo, floorGridMat);
  scene.add(floorGrid);

  // Floating geometric obsidian & violet octahedra outside the center reading corridor
  const shardCount = isMobile ? 22 : 44;
  const shardGeo = new THREE.OctahedronGeometry(0.55, 0);
  const shardMat = new THREE.MeshStandardMaterial({
    color: 0x24193d,
    emissive: 0x401688,
    emissiveIntensity: 0.5,
    metalness: 0.85,
    roughness: 0.28,
  });
  const shardsMesh = new THREE.InstancedMesh(shardGeo, shardMat, shardCount);
  const shardMeta: Array<{ base: THREE.Vector3; speed: number; phase: number; scale: number }> = [];

  for (let i = 0; i < shardCount; i++) {
    const t = (i + 0.5) / shardCount;
    flightCurve.getPointAt(t, _pos);
    flightCurve.getTangentAt(t, _tan).normalize();
    _right.crossVectors(_tan, _up).normalize();

    const side = i % 2 === 0 ? 1 : -1;
    const distX = side * (9.5 + ((i * 7) % 10));
    const distY = ((i % 5) - 2) * 2.4;
    const base = _pos.clone().addScaledVector(_right, distX).add(new THREE.Vector3(0, distY, 0));
    const scale = 0.55 + ((i * 13) % 10) * 0.1;

    shardMeta.push({ base, speed: 0.35 + (i % 4) * 0.15, phase: i * 0.8, scale });
    _dummy.position.copy(base);
    _dummy.scale.setScalar(scale);
    _dummy.updateMatrix();
    shardsMesh.setMatrixAt(i, _dummy.matrix);
  }
  shardsMesh.instanceMatrix.needsUpdate = true;
  shardsMesh.frustumCulled = false;
  scene.add(shardsMesh);

  // Ambient floating dust/starfield Points
  const particleCount = isMobile ? 450 : 1200;
  const particleGeo = new THREE.BufferGeometry();
  const particlePos = new Float32Array(particleCount * 3);
  const particleColors = new Float32Array(particleCount * 3);
  const cLight = new THREE.Color(0xf5f5f7);
  const cViolet = new THREE.Color(0x9b5cff);

  for (let i = 0; i < particleCount; i++) {
    const t = Math.random();
    flightCurve.getPointAt(t, _pos);
    const angle = Math.random() * Math.PI * 2;
    const radius = 3.2 + Math.random() * 20;
    particlePos[i * 3] = _pos.x + Math.cos(angle) * radius;
    particlePos[i * 3 + 1] = _pos.y + Math.sin(angle) * (radius * 0.65);
    particlePos[i * 3 + 2] = _pos.z + (Math.random() - 0.5) * 14;

    _color.copy(Math.random() > 0.45 ? cViolet : cLight);
    particleColors[i * 3] = _color.r;
    particleColors[i * 3 + 1] = _color.g;
    particleColors[i * 3 + 2] = _color.b;
  }
  particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePos, 3));
  particleGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

  const particleTex = createParticleTexture();
  const particleMat = new THREE.PointsMaterial({
    size: isMobile ? 0.34 : 0.28,
    map: particleTex,
    vertexColors: true,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const particleField = new THREE.Points(particleGeo, particleMat);
  scene.add(particleField);

  // Framed 3D gallery artworks positioned cleanly along the flanks of the spline
  const artworkGroup = new THREE.Group();
  scene.add(artworkGroup);

  const createdTextures: THREE.Texture[] = [particleTex, envTarget.texture];
  const createdGeos: THREE.BufferGeometry[] = [
    outerRingGeo,
    innerTrimGeo,
    railGeoL,
    railGeoR,
    floorGridGeo,
    shardGeo,
    particleGeo,
  ];
  const createdMats: THREE.Material[] = [
    outerRingMat,
    innerTrimMat,
    railMat,
    floorGridMat,
    shardMat,
    particleMat,
  ];

  const frameBackingMat = new THREE.MeshStandardMaterial({
    color: 0x100d1a,
    metalness: 0.85,
    roughness: 0.28,
  });
  const frameRimMat = new THREE.MeshBasicMaterial({
    color: 0x9b5cff,
    transparent: true,
    opacity: 0.55,
  });
  createdMats.push(frameBackingMat, frameRimMat);

  const maxAniso = Math.min(4, renderer.capabilities.getMaxAnisotropy() || 1);
  const maxTexDim = isMobile ? 384 : 640;

  // Track loading progress across initial artwork set
  let settledCount = 0;
  const totalArtworks = SCENE_ARTWORKS.length;
  let readyFired = false;

  const markSettled = () => {
    settledCount += 1;
    onLoadProgress?.(Math.min(1, settledCount / totalArtworks));
    if (!readyFired && settledCount >= Math.min(4, totalArtworks)) {
      readyFired = true;
      onReady?.();
    }
  };

  // Ensure ready callback always fires within 1200ms even if a network texture stalls
  const readyTimer = window.setTimeout(() => {
    if (!readyFired) {
      readyFired = true;
      onLoadProgress?.(1);
      onReady?.();
    }
  }, 1200);

  const artworkGroups: Array<{ group: THREE.Group; baseY: number; phase: number }> = [];

  SCENE_ARTWORKS.forEach((item, idx) => {
    flightCurve.getPointAt(item.curveT, _pos);
    flightCurve.getTangentAt(item.curveT, _tan).normalize();
    _right.crossVectors(_tan, _up).normalize();

    const frameGroup = new THREE.Group();
    frameGroup.position
      .copy(_pos)
      .addScaledVector(_right, item.side * item.offsetX)
      .add(new THREE.Vector3(0, item.offsetY, 0));

    // Orient toward incoming camera with stylish architectural cant
    _look.copy(_pos).addScaledVector(_tan, -6);
    frameGroup.lookAt(_look);
    frameGroup.rotateY(item.yawOffset * 0.35);

    const backingGeo = new THREE.BoxGeometry(item.width + 0.24, item.height + 0.24, 0.14);
    const backingMesh = new THREE.Mesh(backingGeo, frameBackingMat);
    backingMesh.position.z = -0.09;
    frameGroup.add(backingMesh);

    const rimGeo = new THREE.EdgesGeometry(backingGeo);
    const rimLines = new THREE.LineSegments(rimGeo, frameRimMat);
    rimLines.position.z = -0.09;
    frameGroup.add(rimLines);

    const artGeo = new THREE.PlaneGeometry(item.width, item.height);
    const fallbackTex = createFallbackArtworkTexture();
    const artMat = new THREE.MeshBasicMaterial({
      map: fallbackTex,
      transparent: true,
      opacity: 0.94,
    });
    const artMesh = new THREE.Mesh(artGeo, artMat);
    artMesh.position.z = 0.01;
    frameGroup.add(artMesh);

    createdGeos.push(backingGeo, rimGeo, artGeo);
    createdMats.push(artMat);
    createdTextures.push(fallbackTex);

    artworkGroup.add(frameGroup);
    artworkGroups.push({ group: frameGroup, baseY: frameGroup.position.y, phase: idx * 0.9 });

    // Async load & downscale image cleanly
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.decoding = 'async';
    img.onload = () => {
      if (disposed) return;
      const compressed = createCompressedArtworkTexture(img, maxTexDim, maxAniso);
      createdTextures.push(compressed);
      artMat.map = compressed;
      artMat.needsUpdate = true;
      markSettled();
    };
    img.onerror = () => {
      markSettled();
    };
    img.src = item.url;
  });

  // Pre-compile shaders on hardware GPUs (skip on software WebGL per skill guideline)
  if (!isSoftwareGl) {
    renderer.compile(scene, camera);
  }

  // Initial camera placement at progress = 0
  let currentFov = baseFov;
  let currentRoll = 0;

  const updateCameraFromState = (scrollState: ScrollFrameState, elapsed: number, dt: number) => {
    const t = THREE.MathUtils.clamp(scrollState.progress * 0.96, 0, 0.985);
    const lookT = THREE.MathUtils.clamp(t + 0.045, 0.01, 0.999);

    flightCurve.getPointAt(t, _pos);
    flightCurve.getPointAt(lookT, _look);
    flightCurve.getTangentAt(t, _tan).normalize();
    flightCurve.getTangentAt(lookT, _tanNext).normalize();

    _right.crossVectors(_tan, _up).normalize();
    _localUp.crossVectors(_right, _tan).normalize();

    // Subtle mouse parallax offset perpendicular to flight direction
    const parallaxX = scrollState.mouseX * (isMobile ? 0 : 0.65);
    const parallaxY = -scrollState.mouseY * (isMobile ? 0 : 0.42);
    _pos.addScaledVector(_right, parallaxX).addScaledVector(_localUp, parallaxY);
    _look.addScaledVector(_right, parallaxX * 0.35).addScaledVector(_localUp, parallaxY * 0.35);

    camera.position.copy(_pos);
    camera.lookAt(_look);

    // Subtle bank/roll into turns + mouse lean
    const curveTurn = THREE.MathUtils.clamp((_tan.x - _tanNext.x) * 1.45, -0.1, 0.1);
    const targetRoll = curveTurn - scrollState.mouseX * 0.025;
    currentRoll = THREE.MathUtils.damp(currentRoll, targetRoll, 7, dt);
    _rollQuat.setFromAxisAngle(_rollAxis, currentRoll);
    camera.quaternion.multiply(_rollQuat);

    // Subtle dynamic FOV widening with scroll speed
    const speedBoost = Math.min(6.5, Math.abs(scrollState.velocity) * 24);
    const targetFov = baseFov + speedBoost;
    const nextFov = THREE.MathUtils.damp(currentFov, targetFov, 6.5, dt);
    if (Math.abs(nextFov - currentFov) > 0.01) {
      currentFov = nextFov;
      camera.fov = currentFov;
      camera.updateProjectionMatrix();
    }

    // Move studio beacon light smoothly ahead of camera
    camBeaconLight.position.copy(_pos).addScaledVector(_tan, 9);

    // Animate subtle ambient drift on polyhedra shards
    for (let i = 0; i < shardCount; i++) {
      const m = shardMeta[i];
      _dummy.position.set(
        m.base.x,
        m.base.y + Math.sin(elapsed * m.speed + m.phase) * 0.35,
        m.base.z
      );
      _dummy.rotation.set(elapsed * 0.25 + m.phase, elapsed * 0.32 + m.phase, 0);
      _dummy.scale.setScalar(m.scale);
      _dummy.updateMatrix();
      shardsMesh.setMatrixAt(i, _dummy.matrix);
    }
    shardsMesh.instanceMatrix.needsUpdate = true;

    // Gentle hover levitation on gallery frames
    for (let i = 0; i < artworkGroups.length; i++) {
      const ag = artworkGroups[i];
      ag.group.position.y = ag.baseY + Math.sin(elapsed * 0.65 + ag.phase) * 0.14;
    }

    // Very faint ambient rotation on particle field
    particleField.rotation.z = Math.sin(elapsed * 0.08) * 0.02;
  };

  let disposed = false;
  let frameId = 0;
  let lastNow = performance.now();

  const afterDraw = (cb: () => void) => {
    try {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
        return;
      }
    } catch {
      // Fallback pacing if WebGL1
    }
    frameId = window.setTimeout(cb, 80);
  };

  const renderTick = () => {
    if (disposed) return;
    if (document.visibilityState === 'hidden') {
      frameId = 0;
      return;
    }

    const now = performance.now();
    const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
    lastNow = now;
    const elapsed = now * 0.001;

    updateCameraFromState(getScrollState(), elapsed, dt);
    renderer.render(scene, camera);

    if (isSoftwareGl) {
      afterDraw(renderTick);
    } else {
      frameId = window.requestAnimationFrame(renderTick);
    }
  };

  // Start initial frame
  updateCameraFromState(getScrollState(), 0, 0.016);
  renderer.render(scene, camera);
  if (isSoftwareGl) {
    afterDraw(renderTick);
  } else {
    frameId = window.requestAnimationFrame(renderTick);
  }

  const onResize = () => {
    if (disposed) return;
    const w = container.clientWidth || window.innerWidth;
    const h = container.clientHeight || window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2)
    );
  };

  const onVisibility = () => {
    if (disposed) return;
    if (document.visibilityState === 'hidden') {
      if (frameId) {
        window.cancelAnimationFrame(frameId);
        window.clearTimeout(frameId);
        frameId = 0;
      }
    } else if (!frameId) {
      lastNow = performance.now();
      if (isSoftwareGl) {
        afterDraw(renderTick);
      } else {
        frameId = window.requestAnimationFrame(renderTick);
      }
    }
  };

  const handleContextLost = (e: Event) => {
    e.preventDefault();
    if (frameId) {
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      frameId = 0;
    }
    onContextLost?.();
  };

  const handleContextRestored = () => {
    if (disposed) return;
    lastNow = performance.now();
    if (!frameId) {
      frameId = window.requestAnimationFrame(renderTick);
    }
  };

  window.addEventListener('resize', onResize, { passive: true });
  document.addEventListener('visibilitychange', onVisibility);
  renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
  renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

  const dispose = () => {
    if (disposed) return;
    disposed = true;
    window.clearTimeout(readyTimer);

    if (frameId) {
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      frameId = 0;
    }

    window.removeEventListener('resize', onResize);
    document.removeEventListener('visibilitychange', onVisibility);
    renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

    createdGeos.forEach((g) => g.dispose());
    createdMats.forEach((m) => m.dispose());
    createdTextures.forEach((t) => t.dispose());
    _mat.identity();

    renderer.dispose();
    if (renderer.domElement.parentNode === container) {
      container.removeChild(renderer.domElement);
    }
  };

  return { dispose };
}
