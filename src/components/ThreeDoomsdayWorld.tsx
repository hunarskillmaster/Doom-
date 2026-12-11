import {useEffect, useRef, useState} from 'react';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';

interface ThreeDoomsdayWorldProps {
  zenMode?: boolean;
}

const _vec3 = new THREE.Vector3();
const _quat = new THREE.Quaternion();
const _scale = new THREE.Vector3();
const _euler = new THREE.Euler();
const _mat4 = new THREE.Matrix4();

function detectSoftwareWebGL(): boolean {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createStainedGlassTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(256, 460, 20, 256, 460, 520);
    grad.addColorStop(0, '#6ee7b7');
    grad.addColorStop(0.35, '#10b981');
    grad.addColorStop(0.75, '#065f46');
    grad.addColorStop(1, '#041d15');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 1024);

    // Leadwork gothic mullions & diamond glazing
    ctx.strokeStyle = '#06100d';
    ctx.lineWidth = 8;
    for (let y = 0; y <= 1024; y += 64) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y);
      ctx.stroke();
    }
    for (let x = 0; x <= 512; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 1024);
      ctx.stroke();
    }
    ctx.lineWidth = 5;
    for (let i = -512; i < 1024; i += 96) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + 512, 1024);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(512 - i, 0);
      ctx.lineTo(-i, 1024);
      ctx.stroke();
    }

    // Rose lancet oculus
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(256, 260, 128, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(256, 260, 72, 0, Math.PI * 2);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

function createFloorGridTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#070b0d';
    ctx.fillRect(0, 0, 512, 512);
    ctx.strokeStyle = 'rgba(16, 185, 129, 0.22)';
    ctx.lineWidth = 2;
    for (let i = 0; i <= 512; i += 64) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 512);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(512, i);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(52, 211, 153, 0.42)';
    ctx.lineWidth = 3;
    ctx.strokeRect(1, 1, 510, 510);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(14, 14);
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

function createGothicArchShape(width: number, height: number): THREE.Shape {
  const outer = new THREE.Shape();
  const hw = width / 2;
  outer.moveTo(-hw, 0);
  outer.lineTo(-hw, height * 0.62);
  outer.quadraticCurveTo(-hw * 0.72, height * 0.92, 0, height);
  outer.quadraticCurveTo(hw * 0.72, height * 0.92, hw, height * 0.62);
  outer.lineTo(hw, 0);
  outer.closePath();

  const inner = new THREE.Path();
  const iw = hw * 0.74;
  inner.moveTo(-iw, 0.2);
  inner.lineTo(-iw, height * 0.6);
  inner.quadraticCurveTo(-iw * 0.72, height * 0.86, 0, height * 0.91);
  inner.quadraticCurveTo(iw * 0.72, height * 0.86, iw, height * 0.6);
  inner.lineTo(iw, 0.2);
  inner.closePath();
  outer.holes.push(inner);
  return outer;
}

export function ThreeDoomsdayWorld({zenMode = false}: ThreeDoomsdayWorldProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const zenRef = useRef(zenMode);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    zenRef.current = zenMode;
  }, [zenMode]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setContextLost(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2),
    );
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#040809');
    scene.fog = new THREE.FogExp2('#040809', 0.032);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(
      48,
      window.innerWidth / Math.max(window.innerHeight, 1),
      0.1,
      140,
    );
    camera.position.set(0, 3.8, 17);

    // Three-Point + Sanctuary Lighting
    const hemiLight = new THREE.HemisphereLight('#2dd4bf', '#091114', 0.65);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#d1fae5', 1.9);
    keyLight.position.set(8, 14, 12);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 2;
      keyLight.shadow.camera.far = 45;
      keyLight.shadow.camera.left = -16;
      keyLight.shadow.camera.right = 16;
      keyLight.shadow.camera.top = 16;
      keyLight.shadow.camera.bottom = -16;
      keyLight.shadow.bias = -0.0005;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#10b981', 1.45);
    rimLight.position.set(-10, 6, -16);
    scene.add(rimLight);

    const sanctuaryGlow = new THREE.PointLight('#10b981', 4.5, 36, 1.5);
    sanctuaryGlow.position.set(0, 4.5, -9);
    scene.add(sanctuaryGlow);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const glassTex = createStainedGlassTexture(maxAniso);
    const floorTex = createFloorGridTexture(maxAniso);

    const disposables: {dispose: () => void}[] = [glassTex, floorTex, envTex];

    // Grounded Tactical Floor & Stepped Dais
    const floorGeo = new THREE.PlaneGeometry(86, 86, 1, 1);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: floorTex,
      roughness: 0.72,
      metalness: 0.25,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -3.2;
    floor.receiveShadow = !isSoftwareGl;
    scene.add(floor);
    disposables.push(floorGeo, floorMat);

    const daisGeo = new THREE.CylinderGeometry(6.8, 7.6, 0.36, 48);
    const daisMat = new THREE.MeshStandardMaterial({
      color: '#11191d',
      roughness: 0.42,
      metalness: 0.78,
    });
    const dais = new THREE.Mesh(daisGeo, daisMat);
    dais.position.set(0, -3.02, -6.5);
    scene.add(dais);
    disposables.push(daisGeo, daisMat);

    const daisRingGeo = new THREE.RingGeometry(6.1, 6.32, 64);
    const daisRingMat = new THREE.MeshBasicMaterial({
      color: '#34d399',
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.5,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    const daisRing = new THREE.Mesh(daisRingGeo, daisRingMat);
    daisRing.rotation.x = -Math.PI / 2;
    daisRing.position.set(0, -2.82, -6.5);
    scene.add(daisRing);
    disposables.push(daisRingGeo, daisRingMat);

    // Backlit Gothic Cathedral Bays (Latverian Sanctuary)
    const cathedralGroup = new THREE.Group();
    const stoneMat = new THREE.MeshStandardMaterial({
      color: '#161f22',
      roughness: 0.68,
      metalness: 0.48,
    });
    const windowMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      map: glassTex,
      emissive: new THREE.Color('#10b981'),
      emissiveMap: glassTex,
      emissiveIntensity: 1.35,
      roughness: 0.22,
      metalness: 0.1,
    });
    const archShape = createGothicArchShape(4.4, 10.6);
    const archGeo = new THREE.ExtrudeGeometry(archShape, {
      depth: 0.7,
      bevelEnabled: true,
      bevelThickness: 0.1,
      bevelSize: 0.08,
      bevelSegments: 2,
    });
    const glassPaneGeo = new THREE.PlaneGeometry(3.4, 9.6);
    const pillarGeo = new THREE.BoxGeometry(0.62, 11.4, 0.9);
    disposables.push(stoneMat, windowMat, archGeo, glassPaneGeo, pillarGeo);

    const bayPositions = [-10.4, -5.2, 0, 5.2, 10.4];
    bayPositions.forEach((xPos, idx) => {
      const bay = new THREE.Group();
      const zCurve = Math.abs(idx - 2) * 1.15 - 14.5;
      bay.position.set(xPos, -3.2, zCurve);
      bay.rotation.y = -(xPos * 0.032);

      const arch = new THREE.Mesh(archGeo, stoneMat);
      arch.position.z = -0.35;
      bay.add(arch);

      const pane = new THREE.Mesh(glassPaneGeo, windowMat);
      pane.position.set(0, 5.0, -0.18);
      bay.add(pane);

      const leftPillar = new THREE.Mesh(pillarGeo, stoneMat);
      leftPillar.position.set(-2.35, 5.7, 0);
      bay.add(leftPillar);

      if (idx === bayPositions.length - 1) {
        const rightPillar = new THREE.Mesh(pillarGeo, stoneMat);
        rightPillar.position.set(2.35, 5.7, 0);
        bay.add(rightPillar);
      }

      cathedralGroup.add(bay);
    });
    scene.add(cathedralGroup);

    // Overhead Multiverse Gyroscope & Singularity Core (Composite Group)
    const gyroGroup = new THREE.Group();
    gyroGroup.position.set(0, 3.3, -6.5);
    const brassRingMat = new THREE.MeshStandardMaterial({
      color: '#4b685f',
      roughness: 0.24,
      metalness: 0.92,
    });
    const emeraldRingMat = new THREE.MeshStandardMaterial({
      color: '#0d9488',
      emissive: new THREE.Color('#10b981'),
      emissiveIntensity: 0.65,
      roughness: 0.28,
      metalness: 0.85,
    });
    const ringGeo1 = new THREE.TorusGeometry(4.2, 0.075, 16, 72);
    const ringGeo2 = new THREE.TorusGeometry(3.45, 0.06, 16, 64);
    const ringGeo3 = new THREE.TorusGeometry(2.65, 0.05, 16, 56);
    const coreGeo = new THREE.IcosahedronGeometry(0.68, 2);
    const coreMat = new THREE.MeshStandardMaterial({
      color: '#6ee7b7',
      emissive: new THREE.Color('#10b981'),
      emissiveIntensity: 1.5,
      roughness: 0.15,
      metalness: 0.75,
    });

    const ring1 = new THREE.Mesh(ringGeo1, brassRingMat);
    const ring2 = new THREE.Mesh(ringGeo2, emeraldRingMat);
    const ring3 = new THREE.Mesh(ringGeo3, brassRingMat);
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    ring1.rotation.set(0.35, 0.2, 0);
    ring2.rotation.set(-0.6, 0.5, 0.2);
    ring3.rotation.set(0.9, -0.35, 0.4);
    gyroGroup.add(ring1, ring2, ring3, coreMesh);
    scene.add(gyroGroup);
    disposables.push(
      brassRingMat,
      emeraldRingMat,
      ringGeo1,
      ringGeo2,
      ringGeo3,
      coreGeo,
      coreMat,
    );

    // Instanced Emerald Rift Shards (170 instances)
    const shardCount = 170;
    const shardGeo = new THREE.OctahedronGeometry(0.11, 0);
    const shardMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      emissive: new THREE.Color('#059669'),
      emissiveIntensity: 0.85,
      roughness: 0.25,
      metalness: 0.7,
    });
    const shards = new THREE.InstancedMesh(shardGeo, shardMat, shardCount);
    shards.frustumCulled = false;

    const shardData = Array.from({length: shardCount}, (_, i) => {
      const angle = (i / shardCount) * Math.PI * 2 + (i % 7) * 0.4;
      const radius = 5.5 + (i % 13) * 1.35;
      const yBase = ((i % 19) - 9) * 0.95;
      const speed = 0.06 + (i % 5) * 0.02;
      const s = 0.75 + (i % 6) * 0.16;
      return {angle, radius, yBase, speed, s};
    });

    const palette = [
      new THREE.Color('#34d399'),
      new THREE.Color('#10b981'),
      new THREE.Color('#6ee7b7'),
      new THREE.Color('#2dd4bf'),
    ];
    for (let i = 0; i < shardCount; i++) {
      shards.setColorAt(i, palette[i % palette.length]);
    }
    if (shards.instanceColor) shards.instanceColor.needsUpdate = true;
    scene.add(shards);
    disposables.push(shardGeo, shardMat);

    // Procedural 3D Emerald Lightning Arcs (activated during Doom surges)
    const lightningGroup = new THREE.Group();
    const lightningMat = new THREE.LineBasicMaterial({
      color: '#a7f3d0',
      transparent: true,
      opacity: 0,
    });
    const boltSeeds = [
      [-6.8, 8.8, -11.5],
      [6.4, 9.2, -11.2],
      [0.2, 9.6, -12.8],
    ];
    boltSeeds.forEach(([bx, by, bz], bIdx) => {
      const pts: THREE.Vector3[] = [];
      let cx = bx;
      let cy = by;
      let cz = bz;
      for (let seg = 0; seg < 8; seg++) {
        pts.push(new THREE.Vector3(cx, cy, cz));
        cx += ((seg + bIdx) % 2 === 0 ? 1 : -1) * (0.45 + (seg % 3) * 0.22);
        cy -= 1.15;
        cz += (seg % 2 === 0 ? 0.25 : -0.25);
      }
      const boltGeo = new THREE.BufferGeometry().setFromPoints(pts);
      const boltLine = new THREE.Line(boltGeo, lightningMat);
      lightningGroup.add(boltLine);
      disposables.push(boltGeo);
    });
    lightningGroup.visible = false;
    scene.add(lightningGroup);
    disposables.push(lightningMat);

    // Input Tracking (Scroll + Pointer Parallax + Lightning Surge)
    let scrollProgress = 0;
    let pointerX = 0;
    let pointerY = 0;
    let camX = 0;
    let camY = 3.8;
    let camZ = 17;
    let lightningEnergy = 0;

    const onLightningSurge = () => {
      lightningEnergy = 1.0;
    };
    const updateScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1,
      );
      scrollProgress = THREE.MathUtils.clamp(window.scrollY / maxScroll, 0, 1);
    };
    const onPointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      pointerY = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    };
    const onResize = () => {
      const w = window.innerWidth;
      const h = Math.max(window.innerHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };

    window.addEventListener('doom-lightning-surge', onLightningSurge);
    window.addEventListener('scroll', updateScroll, {passive: true});
    window.addEventListener('pointermove', onPointerMove, {passive: true});
    window.addEventListener('resize', onResize, {passive: true});
    updateScroll();

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const onContextRestored = () => {
      setContextLost(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let disposed = false;
    let frameId = 0;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const tick = () => {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      if (lightningEnergy > 0.01) {
        lightningEnergy = THREE.MathUtils.damp(lightningEnergy, 0, 2.6, dt);
        const flicker = Math.max(0, Math.sin(elapsed * 42) * 0.45 + 0.55);
        const intensityBoost = lightningEnergy * flicker;
        lightningGroup.visible = intensityBoost > 0.12;
        lightningMat.opacity = Math.min(0.95, intensityBoost * 1.15);
        sanctuaryGlow.intensity = 4.5 + intensityBoost * 15;
        rimLight.intensity = 1.45 + intensityBoost * 4.2;
      } else {
        lightningGroup.visible = false;
        lightningMat.opacity = 0;
        sanctuaryGlow.intensity = 4.5 + Math.sin(elapsed * 1.4) * 0.45;
        rimLight.intensity = 1.45;
      }

      if (!prefersReducedMotion) {
        ring1.rotation.z += dt * 0.18;
        ring2.rotation.x -= dt * 0.24;
        ring3.rotation.y += dt * 0.31;
        coreMesh.rotation.y += dt * 0.45;
        coreMesh.rotation.x += dt * 0.22;

        for (let i = 0; i < shardCount; i++) {
          const d = shardData[i];
          const a = d.angle + elapsed * d.speed;
          _vec3.set(
            Math.cos(a) * d.radius,
            d.yBase + Math.sin(elapsed * 0.8 + i) * 0.45,
            Math.sin(a) * d.radius - 6.5,
          );
          _euler.set(elapsed * 0.5 + i, elapsed * 0.7 + i, 0);
          _quat.setFromEuler(_euler);
          _scale.setScalar(d.s);
          _mat4.compose(_vec3, _quat, _scale);
          shards.setMatrixAt(i, _mat4);
        }
        shards.instanceMatrix.needsUpdate = true;
      } else {
        for (let i = 0; i < shardCount; i++) {
          const d = shardData[i];
          _vec3.set(
            Math.cos(d.angle) * d.radius,
            d.yBase,
            Math.sin(d.angle) * d.radius - 6.5,
          );
          _euler.set(0.4, d.angle, 0);
          _quat.setFromEuler(_euler);
          _scale.setScalar(d.s);
          _mat4.compose(_vec3, _quat, _scale);
          shards.setMatrixAt(i, _mat4);
        }
        shards.instanceMatrix.needsUpdate = true;
      }

      const isZen = zenRef.current;
      const targetX = pointerX * (isZen ? 3.1 : 1.45) + Math.sin(scrollProgress * Math.PI) * 2.2;
      const targetY = (isZen ? 3.0 : 3.7) - scrollProgress * 2.1 - pointerY * (isZen ? 1.3 : 0.7);
      const targetZ = (isZen ? 12.2 : 16.8) - scrollProgress * 5.2;

      camX = THREE.MathUtils.damp(camX, targetX, 4.2, dt);
      camY = THREE.MathUtils.damp(camY, targetY, 4.2, dt);
      camZ = THREE.MathUtils.damp(camZ, targetZ, 4.2, dt);

      camera.position.set(camX, camY, camZ);
      camera.lookAt(0, 1.4 - scrollProgress * 1.1, -7.2);

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('doom-lightning-surge', onLightningSurge);
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (contextLost) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 doom-nebula-bg doom-grid-bg pointer-events-none"
      />
    );
  }

  return (
    <div
      ref={mountRef}
      data-testid="three-world-canvas"
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}
