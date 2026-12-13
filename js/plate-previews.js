/* PROOF OF FLIGHT — Aperçus interactifs codés en direct pour les 10 Planches (pur JS) */
(function () {
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderHybridClipHTML(opts) {
    var cfg = window.POF_CONFIG.clip;
    var startSec = (opts && opts.startSec) || 0;
    var compact = !!(opts && opts.compact);
    var playerId = 'clip-' + Math.random().toString(36).slice(2, 8);
    var hasYt = !!(cfg.youtubeId && cfg.youtubeId.trim());
    var poster = cfg.thumbnailSrc || cfg.posterSrc;

    return (
      '<div class="clip-shell" data-hybrid-clip="' +
      playerId +
      '" data-start="' +
      startSec +
      '">' +
      '<div class="clip-stage">' +
      '<img src="' +
      esc(poster) +
      '" alt="Affiche du clip ' +
      esc(cfg.title) +
      '" loading="lazy" />' +
      '<div class="clip-scrim">' +
      '<div class="preview-row" style="color:#F0EFEA;">' +
      '<span class="signal-badge">' +
      (hasYt ? 'YOUTUBE NO-COOKIE' : 'PRÊT YOUTUBE') +
      '</span>' +
      '<span>' +
      esc(cfg.duration) +
      ' · ' +
      esc(cfg.bpm) +
      '</span>' +
      '</div>' +
      '<div class="clip-play-center">' +
      (hasYt
        ? '<button type="button" class="clip-play-btn" data-clip-launch aria-label="Lire le clip sur YouTube">▶</button>' +
          '<div class="font-mono" style="font-size:0.72rem;letter-spacing:0.09em;text-transform:uppercase;color:#F0EFEA;">CLIC POUR CHARGER YOUTUBE-NOCOOKIE</div>'
        : '<div class="clip-pending-box">' +
          '<div class="font-mono" style="font-size:0.72rem;color:#FF7438;font-weight:700;letter-spacing:0.08em;margin-bottom:0.35rem;">FAÇADE YOUTUBE PRÊTE (ZÉRO TRACKER)</div>' +
          '<p style="margin:0;font-size:' +
          (compact ? '0.76rem' : '0.84rem') +
          ';line-height:1.45;color:#F0EFEA;">Dès que le clip est publié sur YouTube, collez son identifiant dans <code>config.js</code> (<code>youtubeId</code>) pour activer la lecture HD instantanée.</p>' +
          '</div>') +
      '</div>' +
      '<div class="preview-row" style="color:rgba(240,239,234,0.78);">' +
      '<span>' +
      esc(cfg.title) +
      '</span>' +
      '<span>' +
      esc(cfg.resolution) +
      '</span>' +
      '</div>' +
      '</div>' +
      '</div>' +
      (compact
        ? ''
        : '<div class="clip-caption-bar">' +
          '<span>SOURCE : ' +
          (hasYt ? 'YOUTUBE-NOCOOKIE.COM (ID ' + esc(cfg.youtubeId) + ')' : 'EN ATTENTE DE YOUTUBEID DANS CONFIG.JS') +
          '</span>' +
          '<span>100 % GÉNÉRÉ PAR CODE · BLENDER + HYPERFRAMES</span>' +
          '</div>') +
      '</div>'
    );
  }

  function mountHybridClips(container, onInteraction) {
    var cfg = window.POF_CONFIG.clip;
    var shells = container.querySelectorAll('[data-hybrid-clip]');
    shells.forEach(function (shell) {
      var btn = shell.querySelector('[data-clip-launch]');
      if (!btn || !cfg.youtubeId) return;
      btn.addEventListener('click', function () {
        if (onInteraction) onInteraction('confirm');
        var start = Number(shell.getAttribute('data-start') || 0);
        var stage = shell.querySelector('.clip-stage');
        var url =
          'https://www.youtube-nocookie.com/embed/' +
          encodeURIComponent(cfg.youtubeId.trim()) +
          '?autoplay=1&rel=0&modestbranding=1' +
          (start > 0 ? '&start=' + Math.floor(start) : '');
        stage.innerHTML =
          '<iframe src="' +
          url +
          '" title="' +
          esc(cfg.title) +
          '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>';
      });
    });
  }

  function renderPreviewHTML(demoKind) {
    switch (demoKind) {
      case 'telemetry-extension':
        return (
          '<div class="plate-preview-box" data-demo="telemetry-extension">' +
          '<div class="preview-row"><span>CHROME SIDE PANEL // MV3</span><button type="button" class="btn-instrument btn-sm" data-demo-action>MESURER</button></div>' +
          '<div class="mini-meter-row"><span style="width:60px;">LCP</span><div class="mini-meter-track"><div class="mini-meter-fill" data-m="lcp" style="width:28%;"></div></div><span data-v="lcp">0.72s</span></div>' +
          '<div class="mini-meter-row"><span style="width:60px;">CONTRAST</span><div class="mini-meter-track"><div class="mini-meter-fill" data-m="aa" style="width:94%;"></div></div><span data-v="aa">12.4:1</span></div>' +
          '<div class="mini-meter-row"><span style="width:60px;">LATENCE</span><div class="mini-meter-track"><div class="mini-meter-fill" data-m="net" style="width:22%;"></div></div><span data-v="net">18 ms</span></div>' +
          '</div>'
        );

      case 'browser-qa-drone':
        return (
          '<div class="plate-preview-box" data-demo="browser-qa-drone">' +
          '<div class="preview-row"><span>SOUS-AGENT /BROWSER</span><button type="button" class="btn-instrument btn-sm" data-demo-action>LANCER PASS</button></div>' +
          '<div class="preview-terminal" data-qa-log>&gt; [PASS] /start · 1440×900 · 0 err console<br>&gt; [PASS] Mode Graphite · light-dark() OK<br>&gt; [PASS] Mobile 390px · 0px overflow</div>' +
          '</div>'
        );

      case 'mcp-app-inspector':
        return (
          '<div class="plate-preview-box" data-demo="mcp-app-inspector">' +
          '<div class="preview-row"><span>MCP APP // UI://SCHEMA</span><button type="button" class="btn-instrument btn-sm" data-demo-action>INSPECTER TABLE</button></div>' +
          '<div class="preview-terminal" data-mcp-out>TABLE missions (id PK, status, created_at)<br>└─ FK → telemetry_events (indexée · 0.4ms)</div>' +
          '</div>'
        );

      case 'swarm-orchestrator':
        return (
          '<div class="plate-preview-box" data-demo="swarm-orchestrator">' +
          '<div class="preview-row"><span>ESSAIM /TEAMWORK ×3</span><button type="button" class="btn-instrument btn-sm" data-demo-action>SIMULER LOT</button></div>' +
          '<div class="mini-meter-row"><span style="width:68px;">WORKER-1</span><div class="mini-meter-track"><div class="mini-meter-fill" data-w="1" style="width:100%;"></div></div><span>FUSIONNÉ</span></div>' +
          '<div class="mini-meter-row"><span style="width:68px;">WORKER-2</span><div class="mini-meter-track"><div class="mini-meter-fill" data-w="2" style="width:82%;"></div></div><span>TESTS OK</span></div>' +
          '<div class="mini-meter-row"><span style="width:68px;">WORKER-3</span><div class="mini-meter-track"><div class="mini-meter-fill" data-w="3" style="width:94%;"></div></div><span>VERIFIÉ</span></div>' +
          '</div>'
        );

      case 'gpu-shader-lab':
        return (
          '<div class="plate-preview-box" data-demo="gpu-shader-lab">' +
          '<div class="preview-row"><span>GPU RTX 4090 // ADA SM 8.9</span><button type="button" class="btn-instrument btn-sm" data-demo-action>BENCH FP16</button></div>' +
          '<div class="preview-terminal" data-gpu-out>CUDA:0 · RTX 4090 (24 Go VRAM)<br>Débit : 343 fps NVENC · 0 fallback CPU</div>' +
          '</div>'
        );

      case 'cron-sidecar-radar':
        return (
          '<div class="plate-preview-box" data-demo="cron-sidecar-radar">' +
          '<div class="preview-row"><span>AUTOMATION /SCHEDULE</span><button type="button" class="btn-instrument btn-sm" data-demo-action>PING VEILLE</button></div>' +
          '<div class="preview-terminal" data-cron-out>CRON 0 8 * * 1-5 · Prochain vol : 08:00<br>Dernier rapport : 3 PR triées · 0 alerte</div>' +
          '</div>'
        );

      case 'sdk-stream-bench':
        return (
          '<div class="plate-preview-box" data-demo="sdk-stream-bench">' +
          '<div class="preview-row"><span>SDK PYTHON // STREAM</span><button type="button" class="btn-instrument btn-sm" data-demo-action>EXÉCUTER</button></div>' +
          '<div class="preview-terminal" data-sdk-out>async with Agent(config) as agent:<br>  [thought] Lecture package.json...<br>  [tool] audit_deps → 0 vulnérabilité</div>' +
          '</div>'
        );

      case 'kinetic-motion-rig':
        return (
          '<div class="plate-preview-box" style="padding:0;border-bottom:1px solid var(--rule-hairline);">' +
          renderHybridClipHTML({ compact: true }) +
          '</div>'
        );

      case 'hooks-safety-gate':
        return (
          '<div class="plate-preview-box" data-demo="hooks-safety-gate">' +
          '<div class="preview-row"><span>GARDE-FOU /HOOKS</span><button type="button" class="btn-instrument btn-sm" data-demo-action>TESTER RÈGLE</button></div>' +
          '<div class="preview-terminal" data-hook-out>PreToolUse(run_command) : rm -rf / → BLOQUÉ<br>PreToolUse(write_file) : .env → CONFIRMATION</div>' +
          '</div>'
        );

      default:
        return (
          '<div class="plate-preview-box" data-demo="fullstack-schema-grid">' +
          '<div class="preview-row"><span>SCHÉMA FULL-STACK</span><button type="button" class="btn-instrument btn-sm" data-demo-action>VALIDER BUILD</button></div>' +
          '<div class="preview-terminal" data-fs-out>HTML5 + CSS3 light-dark() + Vanilla JS<br>Zéro build · Prêt GitHub Pages · 0 erreur</div>' +
          '</div>'
        );
    }
  }

  function mountPlatePreviews(container, onClickAudio) {
    mountHybridClips(container, onClickAudio);

    container.querySelectorAll('[data-demo]').forEach(function (box) {
      var kind = box.getAttribute('data-demo');
      var btn = box.querySelector('[data-demo-action]');
      if (!btn) return;
      var step = 0;

      btn.addEventListener('click', function () {
        step += 1;
        if (onClickAudio) onClickAudio('detent');

        if (kind === 'telemetry-extension') {
          var lcp = (0.58 + (step % 4) * 0.11).toFixed(2);
          var net = 12 + (step % 5) * 6;
          box.querySelector('[data-m="lcp"]').style.width = Math.min(95, Number(lcp) * 42) + '%';
          box.querySelector('[data-v="lcp"]').textContent = lcp + 's';
          box.querySelector('[data-m="net"]').style.width = Math.min(95, net * 2) + '%';
          box.querySelector('[data-v="net"]').textContent = net + ' ms';
        } else if (kind === 'browser-qa-drone') {
          var views = [
            '&gt; [PASS] /clip · Façade YouTube · 0 tracker<br>&gt; [PASS] Modale ⌘K · closedby="any" OK<br>&gt; [PASS] 0 erreur console · 0 échec réseau',
            '&gt; [PASS] /start · Checklist 4/4 persistée<br>&gt; [PASS] /showcase · 10 planches actives<br>&gt; [PASS] Mobile 390px · 0px débordement',
          ];
          box.querySelector('[data-qa-log]').innerHTML = views[step % views.length];
        } else if (kind === 'mcp-app-inspector') {
          var tables = [
            'TABLE agents_runs (run_id PK, duration_ms)<br>└─ 48 lignes · index btree · 0.2ms',
            'TABLE flight_logs (slug PK, status, date)<br>└─ 4 journaux vérifiés · 0.1ms',
          ];
          box.querySelector('[data-mcp-out]').innerHTML = tables[step % tables.length];
        } else if (kind === 'swarm-orchestrator') {
          box.querySelector('[data-w="1"]').style.width = 60 + ((step * 17) % 41) + '%';
          box.querySelector('[data-w="2"]').style.width = 70 + ((step * 23) % 31) + '%';
          box.querySelector('[data-w="3"]').style.width = 75 + ((step * 13) % 26) + '%';
        } else if (kind === 'gpu-shader-lab') {
          var fps = 328 + (step % 6) * 5;
          box.querySelector('[data-gpu-out]').innerHTML =
            'CUDA:0 · RTX 4090 (24 Go VRAM) · Passe #' + step + '<br>Débit : ' + fps + ' fps NVENC · Temp : 54 °C';
        } else if (kind === 'cron-sidecar-radar') {
          box.querySelector('[data-cron-out]').innerHTML =
            'PING #' + step + ' OK · Latence 24 ms<br>Statut : toutes les tâches planifiées nominales';
        } else if (kind === 'sdk-stream-bench') {
          box.querySelector('[data-sdk-out]').innerHTML =
            'Run #' + step + ' · 1 240 tokens streamés en 1.8s<br>[output] Audit terminé — code sortie 0';
        } else if (kind === 'hooks-safety-gate') {
          box.querySelector('[data-hook-out]').innerHTML =
            'Vérification #' + step + ' : politique strict-guard ACTIVE<br>Commandes destructrices interceptées avant exécution';
        } else if (kind === 'fullstack-schema-grid') {
          box.querySelector('[data-fs-out]').innerHTML =
            'Vérification #' + step + ' : HTML/CSS/JS pur validé<br>Poids dépôt : &lt; 0.5 Mo · Prêt pour GitHub Pages';
        }
      });
    });
  }

  window.POF_PREVIEWS = {
    renderHybridClipHTML: renderHybridClipHTML,
    mountHybridClips: mountHybridClips,
    renderPreviewHTML: renderPreviewHTML,
    mountPlatePreviews: mountPlatePreviews,
  };
})();
