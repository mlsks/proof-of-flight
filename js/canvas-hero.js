/* ============================================================================
 * PROOF OF FLIGHT — Schéma Orbital Interactif des 4 Surfaces (Canvas 2D pur)
 * Fidèle à 100 % à OrbitalHeroCanvas : couleurs résolues (Clair/Graphite),
 * 4 nœuds étiquetés (APP 2.0, AGY IDE, CLI // AGY, SDK PYTHON), vecteurs
 * pointillés, viseur pointeur, boutons FIGER / ZERO-G et télémétrie en direct.
 * ============================================================================ */
(function () {
  function isDarkTheme() {
    var meta = document.querySelector('meta[name="color-scheme"]');
    var content = meta ? meta.getAttribute('content') : 'light dark';
    if (content === 'dark') return true;
    if (content === 'light') return false;
    return !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  }

  function renderOrbitalFrameHTML() {
    var zeroG = document.documentElement.dataset.zeroG === 'true';
    return (
      '<div class="lab-plate orbital-frame" id="orbital-hero-frame">' +
      '<div class="orbital-bar">' +
      '<div class="orbital-bar-left">' +
      '<span class="signal-badge">FIG 00</span>' +
      '<span class="orbital-bar-title">TÉLÉMÉTRIE SURFACES</span>' +
      '</div>' +
      '<div class="orbital-bar-actions">' +
      '<button type="button" id="btn-hero-pause" class="btn-instrument btn-xs" aria-label="Mettre en pause le schéma orbital">FIGER</button>' +
      '<button type="button" id="btn-hero-zerog" class="btn-instrument btn-xs" data-active="' +
      (zeroG ? 'true' : 'false') +
      '">' +
      (zeroG ? '0.00 G' : 'ZERO-G') +
      '</button>' +
      '</div>' +
      '</div>' +
      '<div class="orbital-canvas-wrap">' +
      '<canvas id="orbital-hero-canvas" aria-label="Schéma orbital interactif des quatre surfaces Google Antigravity : App 2.0, IDE, CLI et SDK Python"></canvas>' +
      '</div>' +
      '<div class="orbital-footer">' +
      '<span>APOGÉE <strong id="tel-apo">412.4 KM</strong></span>' +
      '<span>INCLINAISON <strong id="tel-inc">51.6°</strong></span>' +
      '<span>ΔV POINTEUR <strong id="tel-vec" class="tel-signal">0.00</strong></span>' +
      '<span>GRAVITÉ <strong id="tel-grav" class="' +
      (zeroG ? 'tel-signal' : '') +
      '">' +
      (zeroG ? '0.00 G' : '1.00 G') +
      '</strong></span>' +
      '</div>' +
      '</div>'
    );
  }

  function mountOrbitalCanvas(opts) {
    var frame = document.getElementById('orbital-hero-frame');
    var canvas = document.getElementById('orbital-hero-canvas');
    if (!frame || !canvas) return function () {};
    var ctx = canvas.getContext('2d');
    if (!ctx) return function () {};

    var btnPause = document.getElementById('btn-hero-pause');
    var btnZeroG = document.getElementById('btn-hero-zerog');
    var telApo = document.getElementById('tel-apo');
    var telInc = document.getElementById('tel-inc');
    var telVec = document.getElementById('tel-vec');
    var telGrav = document.getElementById('tel-grav');

    var reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    var paused = false;
    var pointer = { x: 0.5, y: 0.5, active: false };
    var t = 1.2;
    var rafId = 0;

    var nodes = [
      { label: 'APP 2.0', rx: 0.36, ry: 0.24, speed: 0.42, phase: 0.3, tilt: -0.22 },
      { label: 'AGY IDE', rx: 0.29, ry: 0.17, speed: -0.58, phase: 2.1, tilt: 0.26 },
      { label: 'CLI // AGY', rx: 0.42, ry: 0.3, speed: 0.28, phase: 4.0, tilt: 0.12 },
      { label: 'SDK PYTHON', rx: 0.21, ry: 0.21, speed: 0.72, phase: 5.1, tilt: -0.35 },
    ];

    function syncZeroGReadout() {
      var zg = document.documentElement.dataset.zeroG === 'true';
      if (btnZeroG) {
        btnZeroG.setAttribute('data-active', zg ? 'true' : 'false');
        btnZeroG.textContent = zg ? '0.00 G' : 'ZERO-G';
      }
      if (telGrav) {
        telGrav.textContent = zg ? '0.00 G' : '1.00 G';
        telGrav.className = zg ? 'tel-signal' : '';
      }
    }

    function drawFrame() {
      var rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var targetW = Math.floor(rect.width * dpr);
      var targetH = Math.floor(rect.height * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, rect.width, rect.height);

      var dark = isDarkTheme();
      var zeroG = document.documentElement.dataset.zeroG === 'true';
      syncZeroGReadout();

      // Explicit resolved hex/rgba colors (Canvas 2D does not parse CSS `light-dark()`)
      var ink = dark ? '#F0EFEA' : '#111111';
      var faint = dark ? 'rgba(240,239,234,0.14)' : 'rgba(17,17,17,0.13)';
      var mid = dark ? 'rgba(240,239,234,0.42)' : 'rgba(17,17,17,0.38)';
      var signal = dark ? '#FF5812' : '#FF4D00';
      var canvasBg = dark ? '#181A1F' : '#FAF9F5';

      var w = rect.width;
      var h = rect.height;
      var px = pointer.active ? (pointer.x - 0.5) * (zeroG ? 42 : 18) : 0;
      var py = pointer.active ? (pointer.y - 0.5) * (zeroG ? 32 : 14) : 0;
      var cx = w * 0.5 + px * 0.35;
      var cy = h * 0.5 + py * 0.35;

      // Crosshair axes + 28px calibration ticks
      ctx.strokeStyle = faint;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, cy);
      ctx.lineTo(w, cy);
      ctx.moveTo(cx, 0);
      ctx.lineTo(cx, h);
      ctx.stroke();

      for (var x = 24; x < w; x += 28) {
        ctx.beginPath();
        ctx.moveTo(x, cy - 3);
        ctx.lineTo(x, cy + 3);
        ctx.stroke();
      }
      for (var y = 24; y < h; y += 28) {
        ctx.beginPath();
        ctx.moveTo(cx - 3, y);
        ctx.lineTo(cx + 3, y);
        ctx.stroke();
      }

      // 3 concentric calibration rings (middle dashed)
      var minDim = Math.min(w, h);
      var fracs = [0.18, 0.34, 0.47];
      for (var fi = 0; fi < fracs.length; fi++) {
        ctx.strokeStyle = faint;
        ctx.setLineDash(fracs[fi] === 0.34 ? [4, 4] : []);
        ctx.beginPath();
        ctx.arc(cx, cy, minDim * fracs[fi], 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // 4 inclined elliptical surface orbits
      var satPositions = [];
      for (var i = 0; i < nodes.length; i++) {
        var node = nodes[i];
        var rx = w * node.rx * (zeroG ? 1.04 : 1);
        var ry = h * node.ry * (zeroG ? 1.08 : 1);
        var tilt = node.tilt + (zeroG ? Math.sin(t * 0.5 + i) * 0.09 : 0);

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(tilt);
        ctx.strokeStyle = i === 0 ? mid : faint;
        ctx.lineWidth = i === 0 ? 1.25 : 1;
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        var angle = node.phase + t * node.speed * (zeroG ? 1.35 : 1);
        var lx = Math.cos(angle) * rx;
        var ly = Math.sin(angle) * ry;
        var cosT = Math.cos(tilt);
        var sinT = Math.sin(tilt);
        satPositions.push({
          x: cx + lx * cosT - ly * sinT,
          y: cy + lx * sinT + ly * cosT,
          label: node.label,
        });
      }

      // Dashed aerospace orange telemetry polygon connecting the 4 surfaces
      ctx.strokeStyle = signal;
      ctx.globalAlpha = zeroG ? 0.58 : 0.32;
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      for (var p = 0; p < satPositions.length; p++) {
        var next = satPositions[(p + 1) % satPositions.length];
        ctx.moveTo(satPositions[p].x, satPositions[p].y);
        ctx.lineTo(next.x, next.y);
      }
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;

      // Central calibrated datum housing + Aerospace Orange core
      ctx.fillStyle = canvasBg;
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(cx, cy, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = signal;
      ctx.beginPath();
      ctx.arc(cx, cy, zeroG ? 5.8 : 4.4, 0, Math.PI * 2);
      ctx.fill();

      // Pointer targeting vector & reticle
      if (pointer.active) {
        var mx = pointer.x * w;
        var my = pointer.y * h;
        ctx.strokeStyle = signal;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(mx, my);
        ctx.stroke();
        ctx.strokeRect(mx - 6, my - 6, 12, 12);
      }

      // Labeled surface nodes (`01 APP 2.0`, `02 AGY IDE`, `03 CLI // AGY`, `04 SDK PYTHON`)
      ctx.font = '600 10px "IBM Plex Mono", monospace';
      for (var s = 0; s < satPositions.length; s++) {
        var sat = satPositions[s];
        ctx.fillStyle = s === 0 || zeroG ? signal : ink;
        ctx.beginPath();
        ctx.arc(sat.x, sat.y, 4.2, 0, Math.PI * 2);
        ctx.fill();

        var tagText = '0' + (s + 1) + ' ' + sat.label;
        var textW = ctx.measureText(tagText).width;
        var boxW = textW + 10;
        var boxH = 18;
        // Keep label neatly inside canvas edges
        var boxX = sat.x + 10;
        if (boxX + boxW > w - 6) boxX = sat.x - boxW - 10;
        var boxY = Math.max(6, Math.min(h - boxH - 6, sat.y - 9));

        ctx.fillStyle = canvasBg;
        ctx.strokeStyle = s === 0 ? signal : mid;
        ctx.lineWidth = 1;
        ctx.fillRect(boxX, boxY, boxW, boxH);
        ctx.strokeRect(boxX, boxY, boxW, boxH);

        ctx.fillStyle = ink;
        ctx.fillText(tagText, boxX + 5, boxY + 12);
      }
    }

    function tick() {
      drawFrame();
      if (!paused && !reduced) {
        t += 0.012;
        rafId = requestAnimationFrame(tick);
      }
    }

    function onPointerMove(ev) {
      var rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      var nx = Math.max(0.04, Math.min(0.96, (ev.clientX - rect.left) / rect.width));
      var ny = Math.max(0.04, Math.min(0.96, (ev.clientY - rect.top) / rect.height));
      pointer.x = nx;
      pointer.y = ny;
      pointer.active = true;
      if (telApo) telApo.textContent = (380 + nx * 84).toFixed(1) + ' KM';
      if (telInc) telInc.textContent = (42 + ny * 26).toFixed(1) + '°';
      if (telVec) telVec.textContent = Math.hypot(nx - 0.5, ny - 0.5).toFixed(2);
      if (paused || reduced) drawFrame();
    }

    function onPointerLeave() {
      pointer.active = false;
      if (paused || reduced) drawFrame();
    }

    function onPauseClick() {
      if (opts && opts.onClick) opts.onClick('detent');
      paused = !paused;
      if (btnPause) {
        btnPause.textContent = paused ? 'LANCER' : 'FIGER';
        btnPause.setAttribute('data-active', paused ? 'true' : 'false');
      }
      cancelAnimationFrame(rafId);
      if (!paused && !reduced) tick();
      else drawFrame();
    }

    function onZeroGClick() {
      if (opts && opts.onToggleZeroG) opts.onToggleZeroG();
      syncZeroGReadout();
      if (paused || reduced) drawFrame();
    }

    function onResize() {
      drawFrame();
    }

    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerleave', onPointerLeave);
    if (btnPause) btnPause.addEventListener('click', onPauseClick);
    if (btnZeroG) btnZeroG.addEventListener('click', onZeroGClick);
    window.addEventListener('resize', onResize);

    // Re-draw cleanly if theme or zero-G changes while paused
    var observer = new MutationObserver(function () {
      syncZeroGReadout();
      if (paused || reduced) drawFrame();
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-zero-g'] });
    var metaEl = document.querySelector('meta[name="color-scheme"]');
    if (metaEl) observer.observe(metaEl, { attributes: true, attributeFilter: ['content'] });

    tick();

    return function cleanup() {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      if (btnPause) btnPause.removeEventListener('click', onPauseClick);
      if (btnZeroG) btnZeroG.removeEventListener('click', onZeroGClick);
      window.removeEventListener('resize', onResize);
    };
  }

  window.POF_HERO = {
    renderHTML: renderOrbitalFrameHTML,
    mount: mountOrbitalCanvas,
  };
})();
