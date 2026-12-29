(() => {
  // ===== 1. OMNIWHEEL KINEMATICS SIMULATOR =====
  const canvas = document.getElementById('omniCanvas');
  const ctx = canvas.getContext('2d');
  const joystick = document.getElementById('joystick');
  const knob = document.getElementById('joyKnob');
  const rotSlider = document.getElementById('rotSlider');
  const rotVal = document.getElementById('rotVal');
  const blePacket = document.getElementById('blePacket');

  const input = { vx: 0, vy: 0, w: 0 };
  const wheelAngles = [0, 0, 0];

  function computeWheels(vx, vy, w) {
    // Exact formulas from docs/cinematica.md
    return [
      -0.5 * vx + 0.866 * vy + w,
      -0.5 * vx - 0.866 * vy + w,
      1.0 * vx + 0.0 * vy + w,
    ];
  }

  function updateReadouts(wheels) {
    wheels.forEach((v, i) => {
      const idx = i + 1;
      document.getElementById(`w${idx}Val`).textContent = v.toFixed(2);
      const bar = document.getElementById(`w${idx}Bar`);
      const pct = Math.min(50, Math.abs(v) * 32);
      bar.style.width = `${pct}%`;
      bar.style.left = v >= 0 ? '50%' : `${50 - pct}%`;
      bar.style.background = v >= 0 ? '#22d3ee' : '#f59e0b';
    });
    blePacket.textContent = `"${input.vx.toFixed(2)},${input.vy.toFixed(2)},${input.w.toFixed(2)}"`;
    rotVal.textContent = input.w.toFixed(2);
  }

  function drawRobot() {
    const w = canvas.width;
    const h = canvas.height;
    const cx = w / 2;
    const cy = h / 2;
    const R = 104;
    const wheels = computeWheels(input.vx, input.vy, input.w);

    ctx.clearRect(0, 0, w, h);

    // Subtle polar grid
    ctx.save();
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.09)';
    ctx.lineWidth = 1;
    [55, 104, 152].forEach((r) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    });
    ctx.beginPath();
    ctx.moveTo(cx - 170, cy);
    ctx.lineTo(cx + 170, cy);
    ctx.moveTo(cx, cy - 170);
    ctx.lineTo(cx, cy + 170);
    ctx.stroke();
    ctx.restore();

    // Chassis circle
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(245, 158, 11, 0.55)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Front marker
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(cx, cy - R + 16, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 3 omniwheels at 30°, 150°, 270°
    const degs = [30, 150, 270];
    degs.forEach((deg, i) => {
      const rad = (deg * Math.PI) / 180;
      const wx = cx + Math.sin(rad) * R;
      const wy = cy - Math.cos(rad) * R;
      const spd = wheels[i];
      wheelAngles[i] += spd * 0.08;

      ctx.save();
      ctx.translate(wx, wy);
      ctx.rotate(rad);

      // Wheel body
      ctx.fillStyle = '#1e293b';
      ctx.strokeStyle = Math.abs(spd) > 0.04 ? (spd > 0 ? '#22d3ee' : '#f59e0b') : '#64748b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-24, -10, 48, 20, 5);
      ctx.fill();
      ctx.stroke();

      // Animated rollers
      ctx.fillStyle = Math.abs(spd) > 0.04 ? (spd > 0 ? '#22d3ee' : '#f59e0b') : '#475569';
      for (let k = -2; k <= 2; k++) {
        const offset = (((wheelAngles[i] * 6) % 10) + 10) % 10;
        const rx = k * 9 + offset - 5;
        if (rx > -20 && rx < 20) {
          ctx.fillRect(rx - 1.5, -7, 3, 14);
        }
      }

      // Direction arrow
      if (Math.abs(spd) > 0.05) {
        const len = Math.sign(spd) * Math.min(48, 16 + Math.abs(spd) * 28);
        ctx.strokeStyle = spd > 0 ? '#22d3ee' : '#f59e0b';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(0, -20);
        ctx.lineTo(len, -20);
        ctx.stroke();
      }
      ctx.restore();
    });

    // Net translation vector
    const mag = Math.hypot(input.vx, input.vy);
    if (mag > 0.04) {
      const tx = cx + input.vx * 78;
      const ty = cy - input.vy * 78;
      ctx.save();
      ctx.strokeStyle = '#34d399';
      ctx.fillStyle = '#34d399';
      ctx.lineWidth = 3;
      ctx.shadowColor = '#34d399';
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(tx, ty);
      ctx.stroke();
      const ang = Math.atan2(ty - cy, tx - cx);
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(tx - 10 * Math.cos(ang - 0.45), ty - 10 * Math.sin(ang - 0.45));
      ctx.lineTo(tx - 10 * Math.cos(ang + 0.45), ty - 10 * Math.sin(ang + 0.45));
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // Center hub
    ctx.beginPath();
    ctx.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx.fillStyle = '#0f172a';
    ctx.fill();
    ctx.strokeStyle = '#34d399';
    ctx.lineWidth = 2;
    ctx.stroke();

    updateReadouts(wheels);
    requestAnimationFrame(drawRobot);
  }

  function setJoystickVisual(vx, vy) {
    const maxR = 46;
    knob.style.left = `${50 + (vx * maxR * 100) / 132}%`;
    knob.style.top = `${50 - (vy * maxR * 100) / 132}%`;
  }

  let dragging = false;
  function handleJoy(e) {
    const rect = joystick.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    const maxR = rect.width * 0.36;
    const dist = Math.hypot(dx, dy);
    const scale = dist > maxR ? maxR / dist : 1;
    input.vx = (dx * scale) / maxR;
    input.vy = -(dy * scale) / maxR;
    setJoystickVisual(input.vx, input.vy);
  }

  joystick.addEventListener('pointerdown', (e) => {
    dragging = true;
    joystick.setPointerCapture(e.pointerId);
    handleJoy(e);
  });
  joystick.addEventListener('pointermove', (e) => {
    if (dragging) handleJoy(e);
  });
  joystick.addEventListener('pointerup', () => {
    dragging = false;
  });

  rotSlider.addEventListener('input', () => {
    input.w = parseFloat(rotSlider.value);
  });

  document.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [vx, vy, w] = btn.dataset.preset.split(',').map(Number);
      input.vx = vx;
      input.vy = vy;
      input.w = w;
      rotSlider.value = String(w);
      setJoystickVisual(vx, vy);
    });
  });

  drawRobot();

  // ===== 2. BOM TABLE & FILTER =====
  const bomItems = [
    ['electronica', 'Raspberry Pi Pico 2 W', 'RP2350 con Wi-Fi, BLE y bloques PIO para control preciso de motores.', '1', '$7 – $10'],
    ['electronica', 'Driver de motor L298N', 'Puente H dual (se usan 3 de los 4 canales disponibles).', '2', '$3 – $5'],
    ['electronica', 'Regulador LM2596', 'Step-down para bajar 7.4V a 5V seguros en VSYS.', '1', '$1 – $2'],
    ['electronica', 'Baterías 18650 (2S)', 'Iones de litio en serie (7.4V nominales).', '2', '$6 – $10'],
    ['electronica', 'Portapilas 18650 2S', 'Soporte para las dos celdas en serie.', '1', '$1'],
    ['electronica', 'Interruptor general', 'Encendido y apagado físico del robot.', '1', '$1'],
    ['electronica', 'Módulo Step-Down USB', 'Salida dedicada 5V 2A/3A para cargar el smartphone.', '1', '$2 – $3'],
    ['electronica', 'Cable USB plano / 90°', 'Conexión corta y limpia al móvil sin estorbar.', '1', '$3 – $5'],
    ['carga', 'Receptor Qi 5V', 'Bobina inalámbrica estándar (5V 1A–2A).', '1', '$4 – $6'],
    ['carga', 'Cargador Boost 2S (5V → 8.4V)', 'Tipo HX-2S / CR8262 para recargar el pack desde Qi.', '1', '$2 – $4'],
    ['mecanica', 'Motores DC con encoder', 'N20 o JGA25 con encoder de cuadratura para PIO.', '3', '$15 – $25'],
    ['mecanica', 'Ruedas Omniwheels', 'Omnidireccionales (ej. 48 mm) para los 3 ejes.', '3', '$6 – $10'],
    ['mecanica', 'Chasis circular 3D', 'Acrílico, MDF o STL impreso desde 3d_models/.', '1', 'Variable'],
    ['mecanica', 'Soporte móvil horizontal', 'Apaisado para menor centro de gravedad y mejor FOV.', '1', '$2 – $5'],
  ];

  const bomBody = document.getElementById('bomBody');
  function renderBom(cat = 'all') {
    const rows = bomItems.filter((item) => cat === 'all' || item[0] === cat);
    bomBody.innerHTML = rows
      .map(
        ([, name, desc, qty, price]) =>
          `<tr><td><strong>${name}</strong></td><td class="desc">${desc}</td><td class="mono">${qty}</td><td class="mono">${price}</td></tr>`
      )
      .join('');
  }
  renderBom();

  document.getElementById('bomFilters').addEventListener('click', (e) => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    document.querySelectorAll('#bomFilters .chip').forEach((c) => c.classList.remove('active'));
    btn.classList.add('active');
    renderBom(btn.dataset.cat);
  });

  // ===== 3. LIGHTBOX =====
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbCap = document.getElementById('lbCap');
  document.querySelectorAll('.g-card').forEach((card) => {
    card.addEventListener('click', () => {
      lbImg.src = card.dataset.img;
      lbCap.textContent = card.dataset.cap;
      lb.classList.remove('hidden');
    });
  });
  const closeLb = () => lb.classList.add('hidden');
  document.getElementById('lbClose').addEventListener('click', closeLb);
  lb.addEventListener('click', (e) => {
    if (e.target === lb) closeLb();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLb();
  });
})();
