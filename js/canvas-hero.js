/* PROOF OF FLIGHT — Gyroscope Orbital Canvas 2D interactif (zéro dépendance) */
(function () {
  function mountOrbitalCanvas(canvas, telemetryEl) {
    if (!canvas) return function () {};
    var ctx = canvas.getContext('2d');
    if (!ctx) return function () {};

    var rafId = 0;
    var pointer = { x: 0, y: 0, active: false };
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var t = 0;

    function resize() {
      var rect = canvas.parentElement.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(240, Math.floor(rect.width * dpr));
      canvas.height = Math.max(240, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function onMove(ev) {
      var rect = canvas.getBoundingClientRect();
      pointer.x = ((ev.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      pointer.y = ((ev.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
      pointer.active = true;
    }

    function onLeave() {
      pointer.active = false;
    }

    function draw() {
      var w = canvas.clientWidth || 380;
      var h = canvas.clientHeight || 320;
      var styles = getComputedStyle(document.documentElement);
      var ink = styles.getPropertyValue('--ink-primary').trim() || '#111111';
      var muted = styles.getPropertyValue('--ink-muted').trim() || '#66655F';
      var signal = styles.getPropertyValue('--signal').trim() || '#FF4D00';
      var zeroG = document.documentElement.dataset.zeroG === 'true';

      ctx.clearRect(0, 0, w, h);

      var cx = w * 0.5 + (pointer.active ? pointer.x * 12 : 0);
      var cy = h * 0.5 + (pointer.active ? pointer.y * 10 : 0);
      var baseR = Math.min(w, h) * 0.34;

      // Crosshair axes
      ctx.save();
      ctx.strokeStyle = muted;
      ctx.globalAlpha = 0.22;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(16, cy);
      ctx.lineTo(w - 16, cy);
      ctx.moveTo(cx, 16);
      ctx.lineTo(cx, h - 16);
      ctx.stroke();
      ctx.restore();

      // Concentric calibrated rings
      var speed = zeroG ? 0.018 : 0.009;
      if (!reduced) t += speed;

      var rings = [
        { rx: baseR * 1.18, ry: baseR * 0.44, rot: -0.35 + t * 0.65, color: ink, alpha: 0.32, width: 1.2 },
        { rx: baseR * 1.0, ry: baseR * 0.94, rot: t * 0.35, color: ink, alpha: 0.48, width: 1.5 },
        { rx: baseR * 0.86, ry: baseR * 0.34, rot: 0.55 - t * 0.9, color: signal, alpha: 0.88, width: 2 },
        { rx: baseR * 0.56, ry: baseR * 0.56, rot: -t * 0.5, color: ink, alpha: 0.65, width: 1.2 },
      ];

      for (var i = 0; i < rings.length; i++) {
        var r = rings[i];
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(r.rot + (pointer.active ? pointer.x * 0.16 * (i + 1) : 0));
        ctx.strokeStyle = r.color;
        ctx.globalAlpha = r.alpha;
        ctx.lineWidth = r.width;
        ctx.beginPath();
        ctx.ellipse(0, 0, r.rx, r.ry, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Orbiting telemetry node
        var ang = t * (1.2 + i * 0.45) + i * 1.7;
        var nx = Math.cos(ang) * r.rx;
        var ny = Math.sin(ang) * r.ry;
        ctx.fillStyle = i === 2 ? signal : ink;
        ctx.globalAlpha = 0.95;
        ctx.beginPath();
        ctx.arc(nx, ny, i === 2 ? 4.2 : 2.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Aerospace Orange core
      var pulse = zeroG ? Math.sin(t * 2.5) * 3.5 : Math.sin(t * 1.4) * 1.6;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.fillStyle = signal;
      ctx.beginPath();
      ctx.arc(0, 0, 15 + pulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, 0, 23 + pulse * 0.7, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Technical corner annotations
      ctx.save();
      ctx.fillStyle = muted;
      ctx.font = '600 10px "IBM Plex Mono", monospace';
      ctx.fillText('GYRO // 4 ANNEAUX', 12, 20);
      ctx.fillText(zeroG ? 'MODE 0.00 G' : 'MODE 1.00 G', 12, h - 12);
      ctx.fillText('AZ ' + String(Math.round((t * 57.3) % 360)).padStart(3, '0') + '°', w - 62, h - 12);
      ctx.restore();

      if (telemetryEl) {
        telemetryEl.textContent =
          (zeroG ? '0.00 G // APESANTEUR' : '1.00 G // CALIBRÉ') +
          ' · AZ ' +
          String(Math.round((t * 57.3) % 360)).padStart(3, '0') +
          '°';
      }

      if (!reduced) {
        rafId = requestAnimationFrame(draw);
      }
    }

    resize();
    window.addEventListener('resize', resize);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerleave', onLeave);
    draw();

    return function cleanup() {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
    };
  }

  window.POF_HERO = { mount: mountOrbitalCanvas };
})();
