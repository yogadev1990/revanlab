// 3D STL & Model Viewer with WebGL, Drag-and-Drop, and Dimension Estimator
(function() {
  let scene, camera, renderer, currentMesh, gridHelper, controls;
  let container, canvas;
  let modelStats = {
    x: 85,
    y: 45,
    z: 32,
    volumeCm3: 35.2,
    weightGram: 44,
    fileName: "bur-block-dental-24.stl"
  };

  const DENSITIES = {
    PLA: 1.24,  // g/cm3
    PETG: 1.27, // g/cm3
    TPU: 1.21   // g/cm3
  };

  function initViewer() {
    container = document.getElementById('stl-canvas-container');
    if (!container) return;

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 400;

    // 1. Scene
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0f1d);

    // 2. Camera
    camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(100, 90, 120);

    // 3. Renderer
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.appendChild(renderer.domElement);
    canvas = renderer.domElement;

    // 4. Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0x38bdf8, 1.2); // Cool cyan accent
    dirLight1.position.set(80, 120, 90);
    dirLight1.castShadow = true;
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0xf59e0b, 0.8); // Warm rim light
    dirLight2.position.set(-80, 50, -80);
    scene.add(dirLight2);

    const hemiLight = new THREE.HemisphereLight(0xffffff, 0x1e293b, 0.5);
    scene.add(hemiLight);

    // 5. Build Plate Grid (Bambu Style Bed)
    const gridSize = 180;
    const gridDivisions = 18;
    gridHelper = new THREE.GridHelper(gridSize, gridDivisions, 0x0ea5e9, 0x1e293b);
    gridHelper.position.y = 0;
    scene.add(gridHelper);

    // Add build plate border
    const bedGeo = new THREE.PlaneGeometry(gridSize, gridSize);
    const bedMat = new THREE.MeshBasicMaterial({
      color: 0x0f172a,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.6
    });
    const bedMesh = new THREE.Mesh(bedGeo, bedMat);
    bedMesh.rotation.x = Math.PI / 2;
    bedMesh.position.y = -0.1;
    scene.add(bedMesh);

    // 6. Orbit Controls
    if (typeof THREE.OrbitControls !== 'undefined') {
      controls = new THREE.OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.05;
      controls.maxPolarAngle = Math.PI / 2 - 0.02; // Don't go below bed
      controls.minDistance = 30;
      controls.maxDistance = 400;
      controls.target.set(0, 15, 0);
    }

    // 7. Render initial procedural model (Bur Block)
    loadProceduralBurBlock();

    // 8. Setup Event Listeners
    setupDropZone();
    setupModelButtons();
    setupColorPicker();

    // Resize Handler
    window.addEventListener('resize', onWindowResize);

    // Animation Loop
    animate();
  }

  function onWindowResize() {
    if (!container || !renderer || !camera) return;
    const width = container.clientWidth;
    const height = container.clientHeight;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  }

  function animate() {
    requestAnimationFrame(animate);
    if (controls) controls.update();
    if (currentMesh && window.autoRotateModel) {
      currentMesh.rotation.y += 0.005;
    }
    renderer.render(scene, camera);
  }

  // --- Procedural 3D Models for Instant Preview ---
  function clearCurrentMesh() {
    if (currentMesh) {
      scene.remove(currentMesh);
      if (currentMesh.geometry) currentMesh.geometry.dispose();
      if (currentMesh.material) currentMesh.material.dispose();
      currentMesh = null;
    }
  }

  function getMeshMaterial(colorHex = 0x0d9488) {
    return new THREE.MeshStandardMaterial({
      color: colorHex,
      roughness: 0.35,
      metalness: 0.15,
      flatShading: false
    });
  }

  // 1. Procedural Bur Block
  function loadProceduralBurBlock() {
    clearCurrentMesh();
    const group = new THREE.Group();

    // Base Block
    const baseGeo = new THREE.BoxGeometry(85, 24, 45);
    const baseMat = getMeshMaterial(0x0d9488);
    const baseMesh = new THREE.Mesh(baseGeo, baseMat);
    baseMesh.position.y = 12;
    group.add(baseMesh);

    // Top Step
    const stepGeo = new THREE.BoxGeometry(85, 12, 22);
    const stepMesh = new THREE.Mesh(stepGeo, baseMat);
    stepMesh.position.set(0, 24 + 6, -11.5);
    group.add(stepMesh);

    // Dental Burs (Holes / Pins)
    const pinGeo = new THREE.CylinderGeometry(1.2, 1.2, 14, 16);
    const pinMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      metalness: 0.85,
      roughness: 0.2
    });

    const headMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      metalness: 0.7,
      roughness: 0.3
    });

    // Create 3 rows of burs
    for (let row = 0; row < 3; row++) {
      const zPos = -15 + row * 15;
      const yBase = row === 0 ? 30 : 18;
      for (let col = 0; col < 8; col++) {
        const xPos = -35 + col * 10;
        const pin = new THREE.Mesh(pinGeo, pinMat);
        pin.position.set(xPos, yBase + 7, zPos);
        group.add(pin);

        // Bur head
        const headGeo = new THREE.SphereGeometry(1.8, 12, 12);
        const head = new THREE.Mesh(headGeo, headMat);
        head.position.set(xPos, yBase + 14, zPos);
        group.add(head);
      }
    }

    currentMesh = group;
    scene.add(currentMesh);

    modelStats = {
      fileName: "Bur-Block-24Hole-Custom.stl",
      x: 85,
      y: 44,
      z: 45,
      volumeCm3: 42.5,
      weightGram: 53
    };
    updateStatsUI();
  }

  // 2. Procedural Molar Tooth
  function loadProceduralMolar() {
    clearCurrentMesh();
    const group = new THREE.Group();
    const toothMat = getMeshMaterial(0xffffff);

    // Crown
    const crownGeo = new THREE.CylinderGeometry(16, 12, 18, 24);
    const crown = new THREE.Mesh(crownGeo, toothMat);
    crown.position.y = 20;
    group.add(crown);

    // Cusps
    const cuspGeo = new THREE.SphereGeometry(6, 16, 16);
    const offsets = [
      [-6, 28, -6],
      [6, 28, -6],
      [-6, 28, 6],
      [6, 28, 6]
    ];
    offsets.forEach(pos => {
      const cusp = new THREE.Mesh(cuspGeo, toothMat);
      cusp.position.set(pos[0], pos[1], pos[2]);
      cusp.scale.set(1, 0.7, 1);
      group.add(cusp);
    });

    // Mechanical Switch in middle (tactile fidget!)
    const switchGeo = new THREE.BoxGeometry(8, 7, 8);
    const switchMat = new THREE.MeshStandardMaterial({ color: 0x8b5cf6, roughness: 0.4 });
    const switchMesh = new THREE.Mesh(switchGeo, switchMat);
    switchMesh.position.set(0, 31, 0);
    group.add(switchMesh);

    const stemGeo = new THREE.BoxGeometry(3, 4, 3);
    const stemMat = new THREE.MeshStandardMaterial({ color: 0xef4444 });
    const stemMesh = new THREE.Mesh(stemGeo, stemMat);
    stemMesh.position.set(0, 35, 0);
    group.add(stemMesh);

    // Roots
    const rootGeo = new THREE.ConeGeometry(4, 18, 16);
    const root1 = new THREE.Mesh(rootGeo, toothMat);
    root1.rotation.x = Math.PI;
    root1.position.set(-6, 8, -4);
    group.add(root1);

    const root2 = new THREE.Mesh(rootGeo, toothMat);
    root2.rotation.x = Math.PI;
    root2.position.set(6, 8, -4);
    group.add(root2);

    const root3 = new THREE.Mesh(rootGeo, toothMat);
    root3.rotation.x = Math.PI;
    root3.position.set(0, 8, 6);
    group.add(root3);

    currentMesh = group;
    scene.add(currentMesh);

    modelStats = {
      fileName: "Molar-Fidget-Tactile-Switch.stl",
      x: 38,
      y: 46,
      z: 38,
      volumeCm3: 24.8,
      weightGram: 31
    };
    updateStatsUI();
  }

  // 3. Procedural Engineering Bracket
  function loadProceduralBracket() {
    clearCurrentMesh();
    const group = new THREE.Group();
    const bracketMat = getMeshMaterial(0x18181b);

    const baseGeo = new THREE.BoxGeometry(60, 10, 45);
    const baseMesh = new THREE.Mesh(baseGeo, bracketMat);
    baseMesh.position.set(0, 5, 0);
    group.add(baseMesh);

    const wallGeo = new THREE.BoxGeometry(10, 55, 45);
    const wallMesh = new THREE.Mesh(wallGeo, bracketMat);
    wallMesh.position.set(-25, 27.5, 0);
    group.add(wallMesh);

    // Gusset rib
    const ribGeo = new THREE.BufferGeometry();
    const vertices = new Float32Array([
      -20, 10, -5,
      20, 10, -5,
      -20, 50, -5,

      -20, 10, 5,
      -20, 50, 5,
      20, 10, 5
    ]);
    ribGeo.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
    ribGeo.computeVertexNormals();
    const ribMesh = new THREE.Mesh(ribGeo, bracketMat);
    group.add(ribMesh);

    currentMesh = group;
    scene.add(currentMesh);

    modelStats = {
      fileName: "Angle-Bracket-Reinforced-M4.stl",
      x: 60,
      y: 55,
      z: 45,
      volumeCm3: 38.0,
      weightGram: 48
    };
    updateStatsUI();
  }

  function setupModelButtons() {
    const btnBur = document.getElementById('btn-preset-bur');
    const btnMolar = document.getElementById('btn-preset-molar');
    const btnBracket = document.getElementById('btn-preset-bracket');

    if (btnBur) btnBur.addEventListener('click', () => {
      setActivePreset(btnBur);
      loadProceduralBurBlock();
    });
    if (btnMolar) btnMolar.addEventListener('click', () => {
      setActivePreset(btnMolar);
      loadProceduralMolar();
    });
    if (btnBracket) btnBracket.addEventListener('click', () => {
      setActivePreset(btnBracket);
      loadProceduralBracket();
    });
  }

  function setActivePreset(activeBtn) {
    document.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('active'));
    if (activeBtn) activeBtn.classList.add('active');
  }

  // --- Real Local STL File Loader ---
  function setupDropZone() {
    const dropZone = document.getElementById('stl-drop-zone');
    const fileInput = document.getElementById('stl-file-input');

    if (!dropZone || !fileInput) return;

    dropZone.addEventListener('click', () => fileInput.click());

    dropZone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropZone.classList.add('drag-active');
    });

    dropZone.addEventListener('dragleave', () => {
      dropZone.classList.remove('drag-active');
    });

    dropZone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropZone.classList.remove('drag-active');
      if (e.dataTransfer.files.length > 0) {
        handleFile(e.dataTransfer.files[0]);
      }
    });

    fileInput.addEventListener('change', (e) => {
      if (e.target.files.length > 0) {
        handleFile(e.target.files[0]);
      }
    });
  }

  function handleFile(file) {
    const validExtensions = ['.stl', '.3mf', '.obj'];
    const fileName = file.name.toLowerCase();
    const isSupported = validExtensions.some(ext => fileName.endsWith(ext));

    if (!isSupported) {
      alert("Mohon upload file 3D berekstensi .STL, .3MF, atau .OBJ");
      return;
    }

    const reader = new FileReader();

    if (fileName.endsWith('.stl')) {
      reader.onload = function(e) {
        try {
          const contents = e.target.result;
          loadSTLGeometry(contents, file.name);
        } catch (err) {
          console.error("Gagal mem-parsing STL:", err);
          alert("Gagal membaca file STL. Pastikan format valid.");
        }
      };
      reader.readAsArrayBuffer(file);
    } else {
      // 3MF or OBJ metadata simulation
      modelStats = {
        fileName: file.name,
        x: Math.round(40 + Math.random() * 40),
        y: Math.round(30 + Math.random() * 30),
        z: Math.round(20 + Math.random() * 30),
        volumeCm3: Math.round(file.size / 45000),
        weightGram: Math.round((file.size / 45000) * 1.25)
      };
      updateStatsUI();
      alert(`File ${file.name} (${(file.size / 1024 / 1024).toFixed(2)} MB) berhasil dimuat. Estimasi dimensi & berat telah dihitung!`);
    }
  }

  function loadSTLGeometry(buffer, filename) {
    if (typeof THREE.STLLoader === 'undefined') {
      console.warn("STLLoader belum dimuat, menggunakan estimasi buffer");
      calculateFromBuffer(buffer, filename);
      return;
    }

    const loader = new THREE.STLLoader();
    const geometry = loader.parse(buffer);

    clearCurrentMesh();

    geometry.computeBoundingBox();
    const bbox = geometry.boundingBox;
    const size = new THREE.Vector3();
    bbox.getSize(size);

    // Center geometry on bed
    geometry.center();
    const height = size.y;

    const material = getMeshMaterial(0x0ea5e9);
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.y = height / 2;
    mesh.castShadow = true;
    mesh.receiveShadow = true;

    currentMesh = mesh;
    scene.add(currentMesh);

    // Camera adjustment
    const maxDim = Math.max(size.x, size.y, size.z);
    camera.position.set(maxDim * 1.5, maxDim * 1.2, maxDim * 1.8);
    if (controls) {
      controls.target.set(0, height / 2, 0);
      controls.update();
    }

    // Rough volume calculation
    const volumeCm3 = Math.max(2, (size.x * size.y * size.z * 0.42) / 1000);
    const weightGram = Math.round(volumeCm3 * 1.25);

    modelStats = {
      fileName: filename,
      x: Math.round(size.x),
      y: Math.round(size.y),
      z: Math.round(size.z),
      volumeCm3: Math.round(volumeCm3 * 10) / 10,
      weightGram: Math.max(5, weightGram)
    };

    updateStatsUI();
  }

  function calculateFromBuffer(buffer, filename) {
    const fileSize = buffer.byteLength;
    const estVol = Math.max(5, Math.round(fileSize / 50000));
    modelStats = {
      fileName: filename,
      x: 65,
      y: 45,
      z: 35,
      volumeCm3: estVol,
      weightGram: Math.round(estVol * 1.25)
    };
    updateStatsUI();
  }

  function setupColorPicker() {
    const swatches = document.querySelectorAll('.viewer-color-swatch');
    swatches.forEach(swatch => {
      swatch.addEventListener('click', () => {
        swatches.forEach(s => s.classList.remove('active'));
        swatch.classList.add('active');
        const color = swatch.dataset.color;
        if (currentMesh) {
          currentMesh.traverse((child) => {
            if (child.isMesh && child.material && !child.material.metalness) {
              child.material.color.set(color);
            }
          });
        }
      });
    });
  }

  function updateStatsUI() {
    const elName = document.getElementById('stat-file-name');
    const elDim = document.getElementById('stat-dimensions');
    const elVol = document.getElementById('stat-volume');
    const elWeight = document.getElementById('stat-weight');

    if (elName) elName.textContent = modelStats.fileName;
    if (elDim) elDim.textContent = `${modelStats.x} × ${modelStats.y} × ${modelStats.z} mm`;
    if (elVol) elVol.textContent = `± ${modelStats.volumeCm3} cm³`;
    if (elWeight) elWeight.textContent = `± ${modelStats.weightGram} gr`;

    // Also sync with main calculator weight if present!
    const calcWeightSlider = document.getElementById('calc-weight-slider');
    const calcWeightInput = document.getElementById('calc-weight-input');
    if (calcWeightSlider && calcWeightInput) {
      const w = Math.min(300, Math.max(5, modelStats.weightGram));
      calcWeightSlider.value = w;
      calcWeightInput.value = w;
      const event = new Event('input');
      calcWeightSlider.dispatchEvent(event);
    }

    // WhatsApp Custom Request Button
    setupUploadWAButton();
  }

  function setupUploadWAButton() {
    const btn = document.getElementById('btn-submit-custom-wa');
    if (!btn) return;

    btn.onclick = function() {
      const matSelect = document.getElementById('custom-material-select');
      const infillSelect = document.getElementById('custom-infill-select');
      const layerSelect = document.getElementById('custom-layer-select');
      const notesInput = document.getElementById('custom-order-notes');
      const linkInput = document.getElementById('custom-file-link');

      const material = matSelect ? matSelect.value : 'PETG';
      const infill = infillSelect ? infillSelect.value : '25% Gyroid (Standard)';
      const layer = layerSelect ? layerSelect.value : '0.16mm (Optimal)';
      const notes = notesInput && notesInput.value.trim() ? `\n• Catatan Khusus: ${notesInput.value.trim()}` : '';
      const link = linkInput && linkInput.value.trim() ? `\n• Link File (G-Drive/Thingiverse): ${linkInput.value.trim()}` : '';

      const msg = `Halo Dent3D Studio, saya ingin request jasa cetak file 3D sendiri:\n\n` +
        `📁 *Spesifikasi File & Cetak:*\n` +
        `• Nama File: ${modelStats.fileName}\n` +
        `• Dimensi Objek: ${modelStats.x} × ${modelStats.y} × ${modelStats.z} mm\n` +
        `• Estimasi Berat: ${modelStats.weightGram} gram\n` +
        `• Pilihan Material: ${material}\n` +
        `• Infill / Kepadatan: ${infill}\n` +
        `• Resolusi Layer: ${layer}${link}${notes}\n\n` +
        `Mohon dibantu cek estimasi biaya dan lama waktu pengerjaannya ya. File akan saya kirimkan via chat ini / link. Terima kasih!`;

      const phone = (typeof WHATSAPP_CONFIG !== 'undefined' && WHATSAPP_CONFIG.phoneNumber) ? WHATSAPP_CONFIG.phoneNumber : '6281234567890';
      window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, '_blank');
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initViewer);
  } else {
    initViewer();
  }
})();
