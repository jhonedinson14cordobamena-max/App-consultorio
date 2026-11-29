/*
 * Scene3D: escenario 3D ambiental real (Three.js) para "Vive la Historia".
 *
 * No es un motor de combate ni personajes 3D animados realistas: es un
 * escenario tridimensional (cielo, niebla, suelo, partículas) que cambia
 * de color y comportamiento según el "mood" de la escena (ver js/music.js),
 * más una presencia simbólica (una esfera-núcleo con una malla y un anillo,
 * no un personaje humano) que representa al protagonista de la historia.
 *
 * Si Three.js no cargó (sin internet, CDN bloqueado, etc.) o el navegador
 * no soporta WebGL, el juego sigue funcionando exactamente igual: el
 * "escenario" simplemente no se muestra.
 */
(function () {
  const STORAGE_KEY = "triviaVisualsEnabled";

  const MOOD_SCENES = {
    peace: { sky: 0x9fd8e8, fog: 0xbfe6f0, ground: 0x6b8f71, ambient: 0.95, particle: "dust" },
    awe: { sky: 0x2b2a5e, fog: 0x3a3876, ground: 0x4a4178, ambient: 0.75, particle: "stars" },
    tension: { sky: 0x3a2020, fog: 0x4a2626, ground: 0x332020, ambient: 0.55, particle: "embers" },
    sorrow: { sky: 0x25303a, fog: 0x344049, ground: 0x2e3a40, ambient: 0.5, particle: "rain" },
    triumph: { sky: 0xf2b134, fog: 0xffe2a0, ground: 0xc79a3a, ambient: 1.15, particle: "rays" },
    courage: { sky: 0x1f3a52, fog: 0x2c4f6c, ground: 0x33506b, ambient: 0.85, particle: "embers" },
    mystery: { sky: 0x1a1430, fog: 0x241a40, ground: 0x241b3a, ambient: 0.6, particle: "stars" },
  };

  const PARTICLE_KINDS = {
    dust: { vy: 0.05, driftXZ: 0.05, twinkle: false, wrap: "bottom", color: 0xfff6d9 },
    stars: { vy: 0.0, driftXZ: 0.01, twinkle: true, wrap: "none", color: 0xffffff },
    embers: { vy: 0.35, driftXZ: 0.12, twinkle: true, wrap: "bottom", color: 0xff8f4d },
    rain: { vy: -1.4, driftXZ: 0.02, twinkle: false, wrap: "top", color: 0xaecbe0 },
    rays: { vy: 0.22, driftXZ: 0.18, twinkle: false, wrap: "bottom", color: 0xfff2c2 },
  };

  let canvasEl = null;
  let renderer = null;
  let scene = null;
  let camera = null;
  let clock = null;
  let rafId = null;
  let supported = false;
  let enabled = true;

  let ambientLight = null;
  let dirLight = null;
  let groundMesh = null;
  let groundMat = null;
  let particles = null;
  let particleMat = null;
  let particlePositions = null;
  let particlePhases = null;
  let particleCount = 0;

  let figureGroup = null;
  let figureBaseY = 0.3;

  const current = {
    sky: null,
    fog: null,
    ground: null,
    particleColor: null,
    ambient: 0.8,
    vy: 0,
    driftXZ: 0.05,
  };
  const target = {
    sky: null,
    fog: null,
    ground: null,
    particleColor: null,
    ambient: 0.8,
    vy: 0,
    driftXZ: 0.05,
    twinkle: false,
    wrap: "bottom",
  };

  function loadEnabledPref() {
    try {
      const v = localStorage.getItem(STORAGE_KEY);
      return v === null ? true : v === "1";
    } catch (e) {
      return true;
    }
  }

  function saveEnabledPref(v) {
    try {
      localStorage.setItem(STORAGE_KEY, v ? "1" : "0");
    } catch (e) {
      /* ignora almacenamiento no disponible */
    }
  }

  function supportsWebGL() {
    if (typeof window === "undefined" || !window.THREE) return false;
    try {
      const c = document.createElement("canvas");
      return !!(c.getContext("webgl") || c.getContext("experimental-webgl"));
    } catch (e) {
      return false;
    }
  }

  function hashHue(str) {
    let h = 0;
    for (let i = 0; i < str.length; i++) {
      h = (h * 31 + str.charCodeAt(i)) % 360;
    }
    return h;
  }

  function buildFigure() {
    const group = new THREE.Group();

    const core = new THREE.Mesh(
      new THREE.SphereGeometry(0.4, 24, 24),
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: 0xffffff,
        emissiveIntensity: 0.5,
        roughness: 0.4,
        metalness: 0.1,
      })
    );
    group.add(core);

    const shell = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.72, 1),
      new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true, transparent: true, opacity: 0.55 })
    );
    group.add(shell);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.05, 0.025, 8, 48),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.7 })
    );
    ring.rotation.x = Math.PI / 2.3;
    group.add(ring);

    group.position.y = figureBaseY;
    group.userData = { core, shell, ring };
    return group;
  }

  function buildParticles() {
    particleCount = 220;
    particlePositions = new Float32Array(particleCount * 3);
    particlePhases = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      const idx = i * 3;
      particlePositions[idx] = (Math.random() - 0.5) * 7;
      particlePositions[idx + 1] = Math.random() * 3.4 - 1;
      particlePositions[idx + 2] = (Math.random() - 0.5) * 7;
      particlePhases[i] = Math.random() * Math.PI * 2;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    particleMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.05,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.8,
      depthWrite: false,
    });
    particles = new THREE.Points(geometry, particleMat);
    return particles;
  }

  function init(canvas) {
    canvasEl = canvas;
    enabled = loadEnabledPref();
    supported = supportsWebGL();
    if (!supported || !canvas) return;

    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));

      scene = new THREE.Scene();
      scene.background = new THREE.Color(0x2b2a5e);
      scene.fog = new THREE.Fog(0x3a3876, 3, 11);

      camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
      camera.position.set(0, 1.3, 5.2);

      ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
      scene.add(ambientLight);
      dirLight = new THREE.DirectionalLight(0xfff3d6, 1);
      dirLight.position.set(2, 4, 3);
      scene.add(dirLight);

      groundMat = new THREE.MeshStandardMaterial({ color: 0x4a4178, roughness: 1 });
      groundMesh = new THREE.Mesh(new THREE.CircleGeometry(6, 32), groundMat);
      groundMesh.rotation.x = -Math.PI / 2;
      groundMesh.position.y = -0.9;
      scene.add(groundMesh);

      figureGroup = buildFigure();
      scene.add(figureGroup);

      scene.add(buildParticles());

      current.sky = scene.background.clone();
      current.fog = scene.fog.color.clone();
      current.ground = groundMat.color.clone();
      current.particleColor = particleMat.color.clone();
      current.ambient = ambientLight.intensity;
      current.vy = 0;
      current.driftXZ = 0.05;

      clock = new THREE.Clock();
      window.addEventListener("resize", onResize);
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) pauseLoop();
        else if (enabled) startLoop();
      });

      onResize();
      setMood("awe");
      if (enabled) startLoop();
    } catch (e) {
      supported = false;
      // eslint-disable-next-line no-console
      console.warn("Scene3D no pudo inicializarse:", e);
    }
  }

  function setMood(moodKey) {
    if (!supported) return;
    const cfg = MOOD_SCENES[moodKey] || MOOD_SCENES.awe;
    const kind = PARTICLE_KINDS[cfg.particle] || PARTICLE_KINDS.stars;
    target.sky = new THREE.Color(cfg.sky);
    target.fog = new THREE.Color(cfg.fog);
    target.ground = new THREE.Color(cfg.ground);
    target.particleColor = new THREE.Color(kind.color);
    target.ambient = cfg.ambient;
    target.vy = kind.vy;
    target.driftXZ = kind.driftXZ;
    target.twinkle = kind.twinkle;
    target.wrap = kind.wrap;
  }

  function setFigureForExperience(def) {
    if (!supported || !figureGroup) return;
    const seed = (def && (def.character || def.id)) || "biblia";
    const hue = hashHue(String(seed));
    const color = new THREE.Color();
    color.setHSL(hue / 360, 0.55, 0.62);
    const { core, shell, ring } = figureGroup.userData;
    core.material.color.copy(color);
    core.material.emissive.copy(color).multiplyScalar(0.5);
    shell.material.color.copy(color);
    ring.material.color.copy(color);
  }

  function updateParticles(delta, elapsed) {
    if (!particles) return;
    const pos = particlePositions;
    const wrap = target.wrap;
    for (let i = 0; i < particleCount; i++) {
      const idx = i * 3;
      pos[idx + 1] += current.vy * delta;
      pos[idx] += Math.sin(elapsed * 0.3 + particlePhases[i]) * current.driftXZ * delta;
      pos[idx + 2] += Math.cos(elapsed * 0.25 + particlePhases[i]) * current.driftXZ * delta;

      if (wrap === "bottom" && pos[idx + 1] > 2.4) pos[idx + 1] = -1.0;
      if (wrap === "top" && pos[idx + 1] < -1.0) pos[idx + 1] = 2.4;
    }
    particles.geometry.attributes.position.needsUpdate = true;
    particleMat.opacity = target.twinkle ? 0.7 + Math.sin(elapsed * 2.2) * 0.2 : 0.8;
  }

  function animate() {
    rafId = requestAnimationFrame(animate);
    const delta = Math.min(clock.getDelta(), 0.1);
    const elapsed = clock.elapsedTime;
    const ease = Math.min(1, delta * 1.6);

    if (target.sky) current.sky.lerp(target.sky, ease);
    if (target.fog) current.fog.lerp(target.fog, ease);
    if (target.ground) current.ground.lerp(target.ground, ease);
    if (target.particleColor) current.particleColor.lerp(target.particleColor, ease);
    current.ambient += (target.ambient - current.ambient) * ease;
    current.vy += (target.vy - current.vy) * ease;
    current.driftXZ += (target.driftXZ - current.driftXZ) * ease;

    scene.background.copy(current.sky);
    scene.fog.color.copy(current.fog);
    groundMat.color.copy(current.ground);
    particleMat.color.copy(current.particleColor);
    ambientLight.intensity = current.ambient;

    updateParticles(delta, elapsed);

    camera.position.x = Math.sin(elapsed * 0.06) * 5.2;
    camera.position.z = Math.cos(elapsed * 0.06) * 5.2;
    camera.position.y = 1.3 + Math.sin(elapsed * 0.1) * 0.15;
    camera.lookAt(0, 0.3, 0);

    if (figureGroup) {
      figureGroup.rotation.y += delta * 0.25;
      figureGroup.position.y = figureBaseY + Math.sin(elapsed * 1.3) * 0.08;
      figureGroup.userData.ring.rotation.z += delta * 0.4;
      figureGroup.userData.shell.rotation.y -= delta * 0.15;
    }

    renderer.render(scene, camera);
  }

  function onResize() {
    if (!supported || !canvasEl || !renderer) return;
    const w = canvasEl.clientWidth || 1;
    const h = canvasEl.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  function startLoop() {
    if (!supported || rafId) return;
    if (clock) clock.start();
    animate();
  }

  function pauseLoop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function stop() {
    pauseLoop();
  }

  function setEnabled(v) {
    enabled = !!v;
    saveEnabledPref(enabled);
    if (!supported || !canvasEl) return;
    canvasEl.parentElement.style.display = enabled ? "" : "none";
    if (enabled) startLoop();
    else pauseLoop();
  }

  function isEnabled() {
    return enabled;
  }

  function toggleEnabled() {
    setEnabled(!enabled);
    return enabled;
  }

  function isSupported() {
    return supported;
  }

  window.Scene3D = {
    init,
    setMood,
    setFigureForExperience,
    start: startLoop,
    stop,
    resize: onResize,
    setEnabled,
    isEnabled,
    toggleEnabled,
    isSupported,
  };
})();
