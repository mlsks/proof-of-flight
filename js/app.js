/* ============================================================================
 * PROOF OF FLIGHT — Application 100 % Vanilla JavaScript (Zéro framework)
 * Routes par hash compatibles GitHub Pages et ouverture directe `file://`
 * ============================================================================ */
(function () {
  var CFG = window.POF_CONFIG;
  var DATA = window.POF_DATA;
  var AUDIO = window.POF_AUDIO;
  var HERO = window.POF_HERO;
  var PREVIEWS = window.POF_PREVIEWS;

  var appEl = document.getElementById('app');
  var cleanupHero = null;

  var state = {
    zeroG: false,
    audioOn: false,
    showcaseCategory: 'Toutes',
    showcaseSurface: 'Toutes',
    simIndex: 0,
    simVisibleSteps: 6,
    profileId: DATA.onboarding.profiles[0].id,
    promptProject: DATA.onboarding.promptProjects[0].id,
    promptStyle: DATA.onboarding.promptStyles[0].id,
    promptGuidance: DATA.onboarding.promptGuidance[0].id,
    glossaryQuery: '',
    quizAnswers: {},
    checklist: loadJson('pof-checklist', {}),
    activeSystemId: DATA.systems[0].id,
    activeMissionId: DATA.instrumentMissions[0].id,
    clipTab: 'lyrics',
    clipStartSec: 0,
  };

  /* --------------------------------------------------------------------------
   * Utilitaires de sécurité & persistance
   * -------------------------------------------------------------------------- */
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function loadJson(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function saveJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {}
  }

  function clickSound(kind) {
    AUDIO.play(kind || 'detent', state.audioOn);
  }

  var toastEl = null;
  var toastTimer = null;
  function showToast(msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast-banner';
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.setAttribute('data-visible', 'true');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.setAttribute('data-visible', 'false');
    }, 2200);
  }

  function copyText(text, label) {
    clickSound('confirm');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () {
          showToast(label || 'COPIÉ DANS LE PRESSE-PAPIERS');
        },
        function () {
          fallbackCopy(text, label);
        },
      );
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(label || 'COPIÉ DANS LE PRESSE-PAPIERS');
    } catch (e) {
      showToast('COPIE MANUELLE REQUISE');
    }
    document.body.removeChild(ta);
  }

  /* --------------------------------------------------------------------------
   * Thème Clair/Sombre (Modern Web Guidance : meta color-scheme + 2 états)
   * -------------------------------------------------------------------------- */
  var schemeMeta = document.querySelector('meta[name="color-scheme"]');
  var themeLabelEl = document.getElementById('theme-label');

  function getSystemScheme() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }

  function getStoredScheme() {
    try {
      var v = localStorage.getItem('pof-color-scheme');
      return v === 'light' || v === 'dark' ? v : null;
    } catch (e) {
      return null;
    }
  }

  function getRenderedScheme() {
    return getStoredScheme() || getSystemScheme();
  }

  function syncThemeUI() {
    var stored = getStoredScheme();
    if (schemeMeta) schemeMeta.content = stored || 'light dark';
    var rendered = getRenderedScheme();
    if (themeLabelEl) {
      themeLabelEl.textContent = rendered === 'dark' ? 'GRAPHITE' : 'ARCHIVE';
    }
  }

  function toggleTheme() {
    clickSound('switch');
    var target = getRenderedScheme() === 'dark' ? 'light' : 'dark';
    var sys = getSystemScheme();
    try {
      if (target === sys) {
        localStorage.removeItem('pof-color-scheme');
      } else {
        localStorage.setItem('pof-color-scheme', target);
      }
    } catch (e) {}
    if (schemeMeta) {
      schemeMeta.content = target === sys ? 'light dark' : target;
    }
    syncThemeUI();
    showToast(target === 'dark' ? 'MODE GRAPHITE FUMÉ ACTIVÉ' : 'MODE ARCHIVE CLAIR ACTIVÉ');
  }

  window.addEventListener('storage', function (ev) {
    if (ev.key === 'pof-color-scheme') syncThemeUI();
  });
  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', syncThemeUI);
  }

  /* --------------------------------------------------------------------------
   * Rendu Markdown sécurisé (pour les journaux de vol)
   * -------------------------------------------------------------------------- */
  function renderMarkdown(md) {
    var lines = String(md || '').replace(/\r\n/g, '\n').split('\n');
    var html = [];
    var inCode = false;
    var codeBuf = [];
    var inList = false;

    function inlineFmt(text) {
      return esc(text)
        .replace(/`([^`]+)`/g, '<code>$1</code>')
        .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    }

    function closeList() {
      if (inList) {
        html.push('</ul>');
        inList = false;
      }
    }

    for (var i = 0; i < lines.length; i++) {
      var line = lines[i];
      if (line.trim().startsWith('```')) {
        closeList();
        if (!inCode) {
          inCode = true;
          codeBuf = [];
        } else {
          html.push('<pre class="code-block"><code>' + esc(codeBuf.join('\n')) + '</code></pre>');
          inCode = false;
        }
        continue;
      }
      if (inCode) {
        codeBuf.push(line);
        continue;
      }
      if (!line.trim()) {
        closeList();
        continue;
      }
      if (line.startsWith('## ')) {
        closeList();
        html.push('<h2>' + inlineFmt(line.slice(3)) + '</h2>');
      } else if (line.startsWith('### ')) {
        closeList();
        html.push('<h3>' + inlineFmt(line.slice(4)) + '</h3>');
      } else if (line.startsWith('> ')) {
        closeList();
        html.push('<blockquote>' + inlineFmt(line.slice(2)) + '</blockquote>');
      } else if (/^[-*] /.test(line.trim())) {
        if (!inList) {
          html.push('<ul>');
          inList = true;
        }
        html.push('<li>' + inlineFmt(line.trim().slice(2)) + '</li>');
      } else {
        closeList();
        html.push('<p>' + inlineFmt(line) + '</p>');
      }
    }
    closeList();
    return '<div class="md-body">' + html.join('') + '</div>';
  }

  /* --------------------------------------------------------------------------
   * Composant réutilisable : Carte Planche de Laboratoire
   * -------------------------------------------------------------------------- */
  function renderPlateCardHTML(plate) {
    return (
      '<article class="lab-plate plate-card zero-g-item">' +
      '<div class="plate-head">' +
      '<span>PLANCHE ' +
      esc(plate.number) +
      ' // ' +
      esc(plate.category) +
      '</span>' +
      (plate.beginnerFriendly ? '<span class="mono-tag mono-tag-signal">DÉBUTANT</span>' : '<span>' + esc(plate.surfaces[0]) + '</span>') +
      '</div>' +
      PREVIEWS.renderPreviewHTML(plate.demoKind) +
      '<div class="plate-body">' +
      '<h3 class="plate-title">' +
      esc(plate.title) +
      '</h3>' +
      '<p class="muted-copy">' +
      esc(plate.tagline) +
      '</p>' +
      '<div class="plate-metrics">' +
      '<div><span>VOL</span><strong>' +
      esc(plate.metrics.flightTime) +
      '</strong></div>' +
      '<div><span>AUTONOMIE</span><strong>' +
      esc(plate.metrics.autonomy) +
      '</strong></div>' +
      '<div><span>PRIMITIVES</span><strong>' +
      esc(plate.metrics.primitives) +
      '</strong></div>' +
      '</div>' +
      '<div class="plate-actions">' +
      '<a href="#/showcase/' +
      esc(plate.slug) +
      '" class="btn-signal btn-sm">VOIR LA FICHE →</a>' +
      '<button type="button" class="btn-instrument btn-sm" data-copy-prompt="' +
      esc(plate.id) +
      '">COPIER PROMPT</button>' +
      '</div>' +
      '</div>' +
      '</article>'
    );
  }

  /* --------------------------------------------------------------------------
   * Simulateur de Vol Agentique (Accueil)
   * -------------------------------------------------------------------------- */
  function renderSimulatorHTML() {
    var sc = DATA.simulatorScenarios[state.simIndex] || DATA.simulatorScenarios[0];
    var tabs = DATA.simulatorScenarios
      .map(function (item, idx) {
        return (
          '<button type="button" class="btn-instrument btn-sm" data-sim-tab="' +
          idx +
          '" data-active="' +
          (idx === state.simIndex ? 'true' : 'false') +
          '">' +
          esc(item.code) +
          ' · ' +
          esc(item.command) +
          '</button>'
        );
      })
      .join('');

    var events = sc.events
      .slice(0, state.simVisibleSteps)
      .map(function (ev) {
        var tagCls =
          ev.status === 'VÉRIFIÉ' ? 'mono-tag mono-tag-ok' : ev.kind === 'prompt' ? 'mono-tag mono-tag-signal' : 'mono-tag';
        return (
          '<div class="sim-event">' +
          '<span class="font-mono" style="font-size:0.72rem;color:var(--ink-muted);">' +
          esc(ev.timestamp) +
          '</span>' +
          '<div><div class="font-mono" style="font-size:0.7rem;font-weight:700;letter-spacing:0.06em;margin-bottom:0.2rem;">' +
          esc(ev.label) +
          '</div><div class="muted-copy">' +
          esc(ev.payload) +
          '</div></div>' +
          '<span class="' +
          tagCls +
          '">' +
          esc(ev.status) +
          '</span>' +
          '</div>'
        );
      })
      .join('');

    return (
      '<div class="lab-plate">' +
      '<div class="plate-pad" style="border-bottom:1px solid var(--rule-hairline);">' +
      '<div class="filter-bar" style="margin-bottom:1rem;">' +
      tabs +
      '</div>' +
      '<div class="preview-row" style="flex-wrap:wrap;gap:0.75rem;">' +
      '<div>' +
      '<div class="eyebrow"><span class="signal-badge">' +
      esc(sc.surface) +
      '</span><span>' +
      esc(sc.title) +
      '</span></div>' +
      '<p class="muted-copy" style="margin-top:0.45rem;">' +
      esc(sc.summary) +
      '</p>' +
      '</div>' +
      '<div class="hero-actions">' +
      '<button type="button" class="btn-signal btn-sm" id="btn-sim-replay">REJOUER LE VOL</button>' +
      '<button type="button" class="btn-instrument btn-sm" data-copy-text="' +
      esc(sc.prompt) +
      '">COPIER LE PROMPT</button>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '<div id="sim-events-list">' +
      events +
      '</div>' +
      '<div class="plate-head" style="border-top:1px solid var(--rule-hairline);border-bottom:0;">' +
      '<span>RÉSULTAT : ' +
      esc(sc.resultStats.filesTouched) +
      ' · ' +
      esc(sc.resultStats.toolsRun) +
      '</span>' +
      '<span>TEMPS DE VOL : ' +
      esc(sc.resultStats.elapsed) +
      '</span>' +
      '</div>' +
      '</div>'
    );
  }

  /* --------------------------------------------------------------------------
   * PAGE 00 : ACCUEIL (#/)
   * -------------------------------------------------------------------------- */
  function renderHome() {
    var featured = DATA.plates.filter(function (p) {
      return p.featured;
    }).slice(0, 6);

    appEl.innerHTML =
      '<section class="hero-grid">' +
      '<div class="lab-plate plate-pad hero-panel">' +
      '<div>' +
      '<div class="eyebrow"><span class="telemetry-dot"></span><span>MANUEL DE VOL COMMUNAUTAIRE // ZÉRO JARGON</span></div>' +
      '<h1 class="hero-h1">Votre premier vol <span class="hero-accent">sans gravité</span> avec Antigravity.</h1>' +
      '<p class="lead-copy">Un guide clair en français et un laboratoire interactif pour comprendre ce que vous pouvez construire avec Google Antigravity — même si vous n’avez jamais écrit une ligne de code.</p>' +
      '</div>' +
      '<div class="hero-actions">' +
      '<a href="#/start" class="btn-signal">DÉMARRER LE PARCOURS DÉBUTANT →</a>' +
      '<a href="#/showcase" class="btn-instrument">EXPLORER LES 10 PLANCHES</a>' +
      '<a href="#/clip" class="btn-instrument">VOIR LE CLIP OFFICIEL</a>' +
      '</div>' +
      '<div class="hero-stats">' +
      '<div><div class="stat-val">10</div><div class="stat-lbl">Planches Interactives</div></div>' +
      '<div><div class="stat-val">08</div><div class="stat-lbl">Systèmes de Vol</div></div>' +
      '<div><div class="stat-val">100%</div><div class="stat-lbl">HTML · CSS · JS Pur</div></div>' +
      '</div>' +
      '</div>' +
      '<div class="lab-plate orbital-frame">' +
      '<div class="orbital-bar"><span>GYROSCOPE ORBITAL // CANVAS 2D</span><span id="hero-telemetry">1.00 G // CALIBRÉ</span></div>' +
      '<div class="orbital-canvas-wrap"><canvas id="orbital-hero-canvas" aria-label="Gyroscope orbital interactif"></canvas></div>' +
      '</div>' +
      '</section>' +
      '<section class="section-block">' +
      '<div class="section-bar">' +
      '<div><div class="eyebrow"><span class="signal-badge">FILM OFFICIEL</span><span>PROJECTION CINÉMA // 100 % GÉNÉRÉ PAR CODE</span></div><h2 class="section-heading">' +
      esc(CFG.clip.title) +
      '</h2></div>' +
      '<a href="#/clip" class="btn-instrument btn-sm">PAGE CLIP &amp; CHAPITRES →</a>' +
      '</div>' +
      '<div class="split-wide">' +
      PREVIEWS.renderHybridClipHTML({ startSec: 0 }) +
      '<div class="lab-plate plate-pad" style="display:flex;flex-direction:column;gap:0.9rem;">' +
      '<div class="eyebrow">FICHE DE VOL DU CLIP</div>' +
      '<p class="muted-copy">' +
      esc(CFG.clip.subtitle) +
      '</p>' +
      '<div class="mono-tag">DURÉE : ' +
      esc(CFG.clip.duration) +
      ' · ' +
      esc(CFG.clip.bpm) +
      '</div>' +
      '<div class="mono-tag">SYNCHRO VOCALE : DEMUCS + MMS_FA (20 MS)</div>' +
      '<div class="mono-tag">FAÇADE YOUTUBE-NOCOOKIE (ZÉRO TRACKER)</div>' +
      '<a href="#/clip" class="btn-signal btn-sm" style="margin-top:0.35rem;">OUVRIR LES 10 CHAPITRES &amp; PAROLES →</a>' +
      '</div>' +
      '</div>' +
      '</section>' +
      '<section class="section-block">' +
      '<div class="section-bar">' +
      '<div><div class="eyebrow">SIMULATEUR EN DIRECT</div><h2 class="section-heading">Voir un agent travailler étape par étape</h2></div>' +
      '<a href="#/learn" class="btn-instrument btn-sm">EXPLORER LES SYSTÈMES →</a>' +
      '</div>' +
      '<div id="home-simulator">' +
      renderSimulatorHTML() +
      '</div>' +
      '</section>' +
      '<section class="section-block">' +
      '<div class="section-bar">' +
      '<div><div class="eyebrow">SÉLECTION DU LABORATOIRE</div><h2 class="section-heading">Ce que vous pouvez construire</h2></div>' +
      '<a href="#/showcase" class="btn-signal btn-sm">TOUTES LES 10 PLANCHES →</a>' +
      '</div>' +
      '<div class="grid-3">' +
      featured.map(renderPlateCardHTML).join('') +
      '</div>' +
      '</section>';

    cleanupHero = HERO.mount(
      document.getElementById('orbital-hero-canvas'),
      document.getElementById('hero-telemetry'),
    );
    PREVIEWS.mountPlatePreviews(appEl, clickSound);
    bindSimulatorEvents();
  }

  function bindSimulatorEvents() {
    var wrap = document.getElementById('home-simulator');
    if (!wrap) return;
    wrap.querySelectorAll('[data-sim-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        clickSound('switch');
        state.simIndex = Number(btn.getAttribute('data-sim-tab'));
        state.simVisibleSteps = DATA.simulatorScenarios[state.simIndex].events.length;
        wrap.innerHTML = renderSimulatorHTML();
        bindSimulatorEvents();
      });
    });
    var replayBtn = document.getElementById('btn-sim-replay');
    if (replayBtn) {
      replayBtn.addEventListener('click', function () {
        clickSound('confirm');
        var total = DATA.simulatorScenarios[state.simIndex].events.length;
        state.simVisibleSteps = 1;
        wrap.innerHTML = renderSimulatorHTML();
        bindSimulatorEvents();
        var stepTimer = setInterval(function () {
          state.simVisibleSteps += 1;
          var currentWrap = document.getElementById('home-simulator');
          if (!currentWrap || state.simVisibleSteps > total) {
            clearInterval(stepTimer);
            return;
          }
          currentWrap.innerHTML = renderSimulatorHTML();
          bindSimulatorEvents();
        }, 380);
      });
    }
  }

  /* --------------------------------------------------------------------------
   * PAGE 01 : DÉBUTER — École du Premier Vol (#/start)
   * -------------------------------------------------------------------------- */
  function buildBeginnerPrompt() {
    var proj = DATA.onboarding.promptProjects.find(function (x) { return x.id === state.promptProject; }) || DATA.onboarding.promptProjects[0];
    var sty = DATA.onboarding.promptStyles.find(function (x) { return x.id === state.promptStyle; }) || DATA.onboarding.promptStyles[0];
    var guid = DATA.onboarding.promptGuidance.find(function (x) { return x.id === state.promptGuidance; }) || DATA.onboarding.promptGuidance[0];
    return guid.fragment + ' ' + proj.fragment + ' ' + sty.fragment;
  }

  function renderStart() {
    var ob = DATA.onboarding;
    var activeProfile = ob.profiles.find(function (p) { return p.id === state.profileId; }) || ob.profiles[0];
    var doneCount = ob.checklist.filter(function (c) { return !!state.checklist[c.id]; }).length;
    var filteredGlossary = ob.glossary.filter(function (g) {
      if (!state.glossaryQuery.trim()) return true;
      var q = state.glossaryQuery.toLowerCase();
      return (
        g.term.toLowerCase().includes(q) ||
        g.analogy.toLowerCase().includes(q) ||
        g.plainExplanation.toLowerCase().includes(q)
      );
    });

    var generatedPrompt = buildBeginnerPrompt();

    appEl.innerHTML =
      '<header class="page-header">' +
      '<div>' +
      '<div class="eyebrow"><span class="signal-badge">SECTION 01</span><span>ÉCOLE DU PREMIER VOL // ZÉRO JARGON</span></div>' +
      '<h1 class="page-title">Débuter avec Antigravity</h1>' +
      '<p class="lead-copy">Jamais codé ? Aucun souci. Comprenez en 5 minutes la différence entre un chat classique et un véritable copilote qui crée, teste et corrige vos projets à vos côtés.</p>' +
      '</div>' +
      '<div class="mono-tag mono-tag-ok">CHECKLIST : ' +
      doneCount +
      ' / ' +
      ob.checklist.length +
      ' ÉTAPES</div>' +
      '</header>' +
      /* 1. Chat classique vs Antigravity */
      '<section>' +
      '<div class="section-bar"><div><div class="eyebrow">ÉTAPE 01 // COMPRENDRE LA DIFFÉRENCE</div><h2 class="section-heading">Chat IA classique vs Copilote Antigravity</h2></div></div>' +
      '<div class="grid-2">' +
      ob.chatVsAgent
        .map(function (row) {
          return (
            '<article class="lab-plate plate-pad">' +
            '<div class="eyebrow" style="margin-bottom:0.65rem;"><span class="signal-badge">ÉTAPE ' +
            esc(row.step) +
            '</span><span>' +
            esc(row.label) +
            '</span></div>' +
            '<div style="display:flex;flex-direction:column;gap:0.75rem;">' +
            '<div style="padding:0.75rem;border:1px solid var(--rule-hairline);background:var(--surface-inset);">' +
            '<div class="font-mono" style="font-size:0.66rem;color:var(--ink-muted);margin-bottom:0.25rem;">CHAT CLASSIQUE</div>' +
            '<p class="muted-copy">' +
            esc(row.classicChat) +
            '</p>' +
            '</div>' +
            '<div style="padding:0.75rem;border:1px solid var(--signal);background:var(--signal-soft);">' +
            '<div class="font-mono" style="font-size:0.66rem;color:var(--signal-text);font-weight:700;margin-bottom:0.25rem;">GOOGLE ANTIGRAVITY</div>' +
            '<p class="muted-copy" style="color:var(--ink-primary);">' +
            esc(row.antigravity) +
            '</p>' +
            '</div>' +
            '</div>' +
            '</article>'
          );
        })
        .join('') +
      '</div>' +
      '</section>' +
      /* 2. Choisir sa porte d'entrée selon son profil */
      '<section class="section-block">' +
      '<div class="section-bar"><div><div class="eyebrow">ÉTAPE 02 // CHOISIR VOTRE PORTE D’ENTRÉE</div><h2 class="section-heading">Quel est votre profil ?</h2></div></div>' +
      '<div class="filter-bar">' +
      ob.profiles
        .map(function (p) {
          return (
            '<button type="button" class="btn-instrument btn-sm" data-profile="' +
            esc(p.id) +
            '" data-active="' +
            (p.id === activeProfile.id ? 'true' : 'false') +
            '">' +
            esc(p.badge) +
            ' · ' +
            esc(p.recommendedSurface) +
            '</button>'
          );
        })
        .join('') +
      '</div>' +
      '<div class="lab-plate plate-pad">' +
      '<div class="eyebrow"><span class="signal-badge">RECOMMANDÉ</span><span>' +
      esc(activeProfile.recommendedSurface) +
      '</span></div>' +
      '<h3 style="margin:0.5rem 0 0.4rem;font-size:1.25rem;">' +
      esc(activeProfile.title) +
      '</h3>' +
      '<p class="muted-copy">' +
      esc(activeProfile.description) +
      '</p>' +
      '<ul style="margin:0.85rem 0;padding-left:1.2rem;line-height:1.65;color:var(--ink-secondary);">' +
      activeProfile.why.map(function (w) { return '<li>' + esc(w) + '</li>'; }).join('') +
      '</ul>' +
      '<div class="preview-terminal">PREMIÈRE ACTION : ' +
      esc(activeProfile.firstAction) +
      '</div>' +
      '</div>' +
      '</section>' +
      /* 3. Atelier premier prompt */
      '<section class="section-block">' +
      '<div class="section-bar"><div><div class="eyebrow">ÉTAPE 03 // ATELIER PRATIQUE</div><h2 class="section-heading">Composez votre premier prompt en 3 clics</h2></div></div>' +
      '<div class="lab-plate plate-pad" style="display:flex;flex-direction:column;gap:1.15rem;">' +
      '<div>' +
      '<div class="eyebrow" style="margin-bottom:0.45rem;">1. QUE VOULEZ-VOUS CRÉER ?</div>' +
      '<div class="filter-bar" style="margin:0;">' +
      ob.promptProjects
        .map(function (x) {
          return (
            '<button type="button" class="btn-instrument btn-sm" data-p-proj="' +
            esc(x.id) +
            '" data-active="' +
            (x.id === state.promptProject ? 'true' : 'false') +
            '">' +
            esc(x.label) +
            '</button>'
          );
        })
        .join('') +
      '</div>' +
      '</div>' +
      '<div>' +
      '<div class="eyebrow" style="margin-bottom:0.45rem;">2. QUEL STYLE VISUEL ?</div>' +
      '<div class="filter-bar" style="margin:0;">' +
      ob.promptStyles
        .map(function (x) {
          return (
            '<button type="button" class="btn-instrument btn-sm" data-p-style="' +
            esc(x.id) +
            '" data-active="' +
            (x.id === state.promptStyle ? 'true' : 'false') +
            '">' +
            esc(x.label) +
            '</button>'
          );
        })
        .join('') +
      '</div>' +
      '</div>' +
      '<div>' +
      '<div class="eyebrow" style="margin-bottom:0.45rem;">3. COMMENT L’AGENT DOIT-IL VOUS GUIDER ?</div>' +
      '<div class="filter-bar" style="margin:0;">' +
      ob.promptGuidance
        .map(function (x) {
          return (
            '<button type="button" class="btn-instrument btn-sm" data-p-guid="' +
            esc(x.id) +
            '" data-active="' +
            (x.id === state.promptGuidance ? 'true' : 'false') +
            '">' +
            esc(x.label) +
            '</button>'
          );
        })
        .join('') +
      '</div>' +
      '</div>' +
      '<pre class="code-block" style="white-space:pre-wrap;">' +
      esc(generatedPrompt) +
      '</pre>' +
      '<div><button type="button" class="btn-signal" data-copy-text="' +
      esc(generatedPrompt) +
      '">COPIER CE PROMPT PRÊT À L’EMPLOI</button></div>' +
      '</div>' +
      '</section>' +
      /* 4. Décodeur Zéro Jargon */
      '<section class="section-block">' +
      '<div class="section-bar">' +
      '<div><div class="eyebrow">ÉTAPE 04 // DÉCODEUR ZÉRO JARGON</div><h2 class="section-heading">Les 8 mots clés expliqués simplement</h2></div>' +
      '<input id="glossary-filter" type="search" class="dialog-search-input" style="max-width:300px;" placeholder="Filtrer un mot (skill, mcp, hook…)" value="' +
      esc(state.glossaryQuery) +
      '" />' +
      '</div>' +
      '<div class="grid-2">' +
      filteredGlossary
        .map(function (g) {
          return (
            '<article class="lab-plate plate-pad">' +
            '<div class="preview-row" style="margin-bottom:0.5rem;"><span class="signal-badge">' +
            esc(g.code) +
            '</span><span class="font-mono" style="font-size:0.7rem;color:var(--ink-muted);">' +
            esc(g.analogy) +
            '</span></div>' +
            '<h3 class="plate-title" style="margin-bottom:0.45rem;">' +
            esc(g.term) +
            '</h3>' +
            '<p class="muted-copy">' +
            esc(g.plainExplanation) +
            '</p>' +
            '<p class="font-mono" style="margin:0.65rem 0 0;font-size:0.72rem;color:var(--signal-text);">' +
            esc(g.example) +
            '</p>' +
            '</article>'
          );
        })
        .join('') +
      '</div>' +
      '</section>' +
      /* 5. Quiz & Checklist Premier Vol */
      '<section class="section-block grid-2">' +
      '<div>' +
      '<div class="section-bar"><div><div class="eyebrow">ÉTAPE 05 // QUIZ RAPIDE</div><h2 class="section-heading">Vérifiez vos réflexes</h2></div></div>' +
      '<div style="display:flex;flex-direction:column;gap:1rem;">' +
      ob.quiz
        .map(function (q, qIdx) {
          var chosenId = state.quizAnswers[q.id];
          var chosenOpt = q.options.find(function (o) { return o.id === chosenId; });
          return (
            '<article class="lab-plate plate-pad">' +
            '<div class="eyebrow">QUESTION 0' +
            (qIdx + 1) +
            '</div>' +
            '<p style="margin:0.45rem 0 0.75rem;font-weight:600;line-height:1.45;">' +
            esc(q.question) +
            '</p>' +
            '<div class="filter-bar" style="margin-bottom:0.5rem;">' +
            q.options
              .map(function (opt) {
                return (
                  '<button type="button" class="btn-instrument btn-sm" data-quiz="' +
                  esc(q.id) +
                  '" data-opt="' +
                  esc(opt.id) +
                  '" data-active="' +
                  (chosenId === opt.id ? 'true' : 'false') +
                  '">' +
                  esc(opt.label) +
                  '</button>'
                );
              })
              .join('') +
            '</div>' +
            (chosenOpt
              ? '<p class="muted-copy" style="color:' +
                (chosenOpt.correct ? 'var(--ok)' : 'var(--signal-text)') +
                ';font-weight:500;">' +
                esc(chosenOpt.feedback) +
                '</p>'
              : '') +
            '</article>'
          );
        })
        .join('') +
      '</div>' +
      '</div>' +
      '<div>' +
      '<div class="section-bar"><div><div class="eyebrow">ÉTAPE 06 // CHECKLIST SAUVEGARDÉE</div><h2 class="section-heading">Votre premier décollage</h2></div></div>' +
      '<div style="display:flex;flex-direction:column;gap:0.75rem;">' +
      ob.checklist
        .map(function (chk) {
          var done = !!state.checklist[chk.id];
          return (
            '<button type="button" class="check-row" style="width:100%;text-align:left;" data-chk="' +
            esc(chk.id) +
            '" data-done="' +
            (done ? 'true' : 'false') +
            '">' +
            '<span class="check-box">' +
            (done ? '✓' : esc(chk.step)) +
            '</span>' +
            '<span><strong style="display:block;margin-bottom:0.2rem;">' +
            esc(chk.title) +
            '</strong><span class="muted-copy">' +
            esc(chk.detail) +
            '</span></span>' +
            '</button>'
          );
        })
        .join('') +
      '</div>' +
      '</div>' +
      '</section>';

    appEl.querySelectorAll('[data-profile]').forEach(function (b) {
      b.addEventListener('click', function () {
        clickSound('switch');
        state.profileId = b.getAttribute('data-profile');
        renderStart();
      });
    });
    appEl.querySelectorAll('[data-p-proj]').forEach(function (b) {
      b.addEventListener('click', function () {
        clickSound('detent');
        state.promptProject = b.getAttribute('data-p-proj');
        renderStart();
      });
    });
    appEl.querySelectorAll('[data-p-style]').forEach(function (b) {
      b.addEventListener('click', function () {
        clickSound('detent');
        state.promptStyle = b.getAttribute('data-p-style');
        renderStart();
      });
    });
    appEl.querySelectorAll('[data-p-guid]').forEach(function (b) {
      b.addEventListener('click', function () {
        clickSound('detent');
        state.promptGuidance = b.getAttribute('data-p-guid');
        renderStart();
      });
    });
    var glosInput = document.getElementById('glossary-filter');
    if (glosInput) {
      glosInput.addEventListener('input', function () {
        state.glossaryQuery = glosInput.value;
        var pos = glosInput.selectionStart || glosInput.value.length;
        renderStart();
        var next = document.getElementById('glossary-filter');
        if (next) {
          next.focus();
          next.setSelectionRange(pos, pos);
        }
      });
    }
    appEl.querySelectorAll('[data-quiz]').forEach(function (b) {
      b.addEventListener('click', function () {
        clickSound('flip');
        state.quizAnswers[b.getAttribute('data-quiz')] = b.getAttribute('data-opt');
        renderStart();
      });
    });
    appEl.querySelectorAll('[data-chk]').forEach(function (b) {
      b.addEventListener('click', function () {
        clickSound('confirm');
        var id = b.getAttribute('data-chk');
        state.checklist[id] = !state.checklist[id];
        saveJson('pof-checklist', state.checklist);
        renderStart();
      });
    });
  }

  /* --------------------------------------------------------------------------
   * PAGE 02 : LABO — Les 10 Planches (#/showcase) & Fiche (#/showcase/:slug)
   * -------------------------------------------------------------------------- */
  function renderShowcase() {
    var cats = ['Toutes'].concat(DATA.plateCategories || []);
    var surfs = ['Toutes'].concat(DATA.plateSurfaces || []);
    var filtered = DATA.plates.filter(function (p) {
      var okCat = state.showcaseCategory === 'Toutes' || p.category === state.showcaseCategory;
      var okSurf = state.showcaseSurface === 'Toutes' || p.surfaces.indexOf(state.showcaseSurface) !== -1;
      return okCat && okSurf;
    });

    appEl.innerHTML =
      '<header class="page-header">' +
      '<div>' +
      '<div class="eyebrow"><span class="signal-badge">SECTION 02</span><span>LABORATOIRE INTERACTIF // 10 PLANCHES</span></div>' +
      '<h1 class="page-title">Ce qu’on peut bâtir avec Antigravity</h1>' +
      '<p class="lead-copy">Chaque planche illustre un cas d’usage concret avec son aperçu interactif en direct, son prompt de départ copiable et sa séquence d’orchestration.</p>' +
      '</div>' +
      '<div class="mono-tag">' +
      filtered.length +
      ' / ' +
      DATA.plates.length +
      ' PLANCHES AFFICHÉES</div>' +
      '</header>' +
      '<div class="lab-plate plate-pad" style="margin-bottom:1.5rem;">' +
      '<div class="eyebrow" style="margin-bottom:0.5rem;">FILTRER PAR CATÉGORIE</div>' +
      '<div class="filter-bar">' +
      cats
        .map(function (c) {
          return (
            '<button type="button" class="btn-instrument btn-sm" data-cat="' +
            esc(c) +
            '" data-active="' +
            (state.showcaseCategory === c ? 'true' : 'false') +
            '">' +
            esc(c) +
            '</button>'
          );
        })
        .join('') +
      '</div>' +
      '<div class="eyebrow" style="margin-bottom:0.5rem;">FILTRER PAR SURFACE</div>' +
      '<div class="filter-bar" style="margin-bottom:0;">' +
      surfs
        .map(function (s) {
          return (
            '<button type="button" class="btn-instrument btn-sm" data-surf="' +
            esc(s) +
            '" data-active="' +
            (state.showcaseSurface === s ? 'true' : 'false') +
            '">' +
            esc(s) +
            '</button>'
          );
        })
        .join('') +
      '</div>' +
      '</div>' +
      '<div class="grid-2">' +
      filtered.map(renderPlateCardHTML).join('') +
      '</div>';

    PREVIEWS.mountPlatePreviews(appEl, clickSound);
    appEl.querySelectorAll('[data-cat]').forEach(function (b) {
      b.addEventListener('click', function () {
        clickSound('switch');
        state.showcaseCategory = b.getAttribute('data-cat');
        renderShowcase();
      });
    });
    appEl.querySelectorAll('[data-surf]').forEach(function (b) {
      b.addEventListener('click', function () {
        clickSound('switch');
        state.showcaseSurface = b.getAttribute('data-surf');
        renderShowcase();
      });
    });
  }

  function renderPlateDetail(slug) {
    var plate = DATA.plates.find(function (p) { return p.slug === slug; });
    if (!plate) {
      renderShowcase();
      return;
    }

    appEl.innerHTML =
      '<div style="margin-bottom:1.25rem;"><a href="#/showcase" class="btn-instrument btn-sm">← RETOUR AU LABO (10)</a></div>' +
      '<header class="page-header">' +
      '<div>' +
      '<div class="eyebrow"><span class="signal-badge">PLANCHE ' +
      esc(plate.number) +
      '</span><span>' +
      esc(plate.category) +
      '</span></div>' +
      '<h1 class="page-title">' +
      esc(plate.title) +
      '</h1>' +
      '<p class="lead-copy">' +
      esc(plate.summary) +
      '</p>' +
      '</div>' +
      '<div class="hero-actions">' +
      plate.surfaces.map(function (s) { return '<span class="mono-tag">' + esc(s) + '</span>'; }).join('') +
      '</div>' +
      '</header>' +
      '<div class="split-wide">' +
      '<div style="display:flex;flex-direction:column;gap:1.25rem;">' +
      '<div class="lab-plate">' +
      PREVIEWS.renderPreviewHTML(plate.demoKind) +
      '</div>' +
      '<div class="lab-plate plate-pad">' +
      '<div class="preview-row" style="margin-bottom:0.75rem;"><span class="eyebrow">PROMPT DE DÉPART REPRODUCTIBLE</span><button type="button" class="btn-signal btn-sm" data-copy-text="' +
      esc(plate.starterPrompt) +
      '">COPIER LE PROMPT</button></div>' +
      '<pre class="code-block" style="white-space:pre-wrap;">' +
      esc(plate.starterPrompt) +
      '</pre>' +
      '</div>' +
      '<div class="lab-plate plate-pad">' +
      '<div class="eyebrow" style="margin-bottom:0.8rem;">SÉQUENCE D’ORCHESTRATION AGENT</div>' +
      plate.workflow
        .map(function (w) {
          return (
            '<div class="sim-event">' +
            '<span class="signal-badge">' +
            esc(w.step) +
            '</span>' +
            '<div><strong class="font-mono" style="font-size:0.74rem;">' +
            esc(w.actor) +
            '</strong><p class="muted-copy" style="margin-top:0.2rem;">' +
            esc(w.detail) +
            '</p></div>' +
            '<code class="mono-tag">' +
            esc(w.command) +
            '</code>' +
            '</div>'
          );
        })
        .join('') +
      '</div>' +
      '</div>' +
      '<aside style="display:flex;flex-direction:column;gap:1.25rem;">' +
      '<div class="lab-plate plate-pad">' +
      '<div class="eyebrow" style="margin-bottom:0.65rem;">NOTES D’ARCHITECTURE</div>' +
      '<ul style="margin:0;padding-left:1.15rem;line-height:1.65;color:var(--ink-secondary);">' +
      plate.architectureNotes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') +
      '</ul>' +
      '</div>' +
      '<div class="lab-plate plate-pad">' +
      '<div class="eyebrow" style="margin-bottom:0.65rem;">CHECKLIST DE REPRODUCTION</div>' +
      '<ol style="margin:0;padding-left:1.2rem;line-height:1.65;color:var(--ink-secondary);">' +
      plate.reproChecklist.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') +
      '</ol>' +
      '</div>' +
      '</aside>' +
      '</div>';

    PREVIEWS.mountPlatePreviews(appEl, clickSound);
  }

  /* --------------------------------------------------------------------------
   * PAGE 03 : SYSTÈMES DE VOL (#/learn)
   * -------------------------------------------------------------------------- */
  function renderLearn() {
    var activeSys = DATA.systems.find(function (s) { return s.id === state.activeSystemId; }) || DATA.systems[0];
    var activeMission = DATA.instrumentMissions.find(function (m) { return m.id === state.activeMissionId; }) || DATA.instrumentMissions[0];

    appEl.innerHTML =
      '<header class="page-header">' +
      '<div>' +
      '<div class="eyebrow"><span class="signal-badge">SECTION 03</span><span>MANUEL TECHNIQUE // 4 SURFACES &amp; 8 SYSTÈMES</span></div>' +
      '<h1 class="page-title">Systèmes de Vol Antigravity</h1>' +
      '<p class="lead-copy">App 2.0, IDE, CLI `agy`, SDK Python, Règles, Skills, MCP, Hooks et Sous-agents : chaque pièce expliquée avec son rôle exact et un exemple prêt à copier.</p>' +
      '</div>' +
      '</header>' +
      '<section>' +
      '<div class="section-bar"><div><div class="eyebrow">LES 4 SURFACES D’EXÉCUTION</div><h2 class="section-heading">Où piloter vos agents</h2></div></div>' +
      '<div class="grid-2">' +
      DATA.surfaces
        .map(function (s) {
          return (
            '<article class="lab-plate plate-pad">' +
            '<div class="preview-row" style="margin-bottom:0.5rem;"><span class="signal-badge">' +
            esc(s.code) +
            '</span><code class="mono-tag">' +
            esc(s.launchCmd) +
            '</code></div>' +
            '<h3 class="plate-title">' +
            esc(s.name) +
            '</h3>' +
            '<p class="muted-copy" style="margin:0.45rem 0 0.75rem;">' +
            esc(s.tagline) +
            '</p>' +
            '<ul style="margin:0;padding-left:1.15rem;line-height:1.6;color:var(--ink-secondary);font-size:0.86rem;">' +
            s.highlights.map(function (h) { return '<li>' + esc(h) + '</li>'; }).join('') +
            '</ul>' +
            '</article>'
          );
        })
        .join('') +
      '</div>' +
      '</section>' +
      '<section class="section-block">' +
      '<div class="section-bar"><div><div class="eyebrow">SÉLECTEUR D’INSTRUMENT</div><h2 class="section-heading">Quelle primitive choisir pour votre besoin ?</h2></div></div>' +
      '<div class="filter-bar">' +
      DATA.instrumentMissions
        .map(function (m) {
          return (
            '<button type="button" class="btn-instrument btn-sm" data-mission="' +
            esc(m.id) +
            '" data-active="' +
            (m.id === activeMission.id ? 'true' : 'false') +
            '">' +
            esc(m.label) +
            '</button>'
          );
        })
        .join('') +
      '</div>' +
      '<div class="lab-plate plate-pad">' +
      '<div class="eyebrow"><span class="signal-badge">' +
      esc(activeMission.recommendedSurface) +
      '</span><span>' +
      esc(activeMission.starterCommand) +
      '</span></div>' +
      '<p class="lead-copy" style="margin-top:0.55rem;">' +
      esc(activeMission.rationale) +
      '</p>' +
      '<div class="filter-bar" style="margin:0.85rem 0 0;">' +
      activeMission.recommendedPrimitives.map(function (pr) { return '<span class="mono-tag mono-tag-signal">' + esc(pr) + '</span>'; }).join('') +
      '</div>' +
      '</div>' +
      '</section>' +
      '<section class="section-block">' +
      '<div class="section-bar"><div><div class="eyebrow">ARCHITECTURE DE PERSONNALISATION</div><h2 class="section-heading">Les 8 couches du système</h2></div></div>' +
      '<div class="filter-bar">' +
      DATA.systems
        .map(function (sys) {
          return (
            '<button type="button" class="btn-instrument btn-sm" data-sys="' +
            esc(sys.id) +
            '" data-active="' +
            (sys.id === activeSys.id ? 'true' : 'false') +
            '">' +
            esc(sys.index) +
            ' · ' +
            esc(sys.name) +
            '</button>'
          );
        })
        .join('') +
      '</div>' +
      '<div class="lab-plate plate-pad" style="display:flex;flex-direction:column;gap:1rem;">' +
      '<div class="preview-row" style="flex-wrap:wrap;">' +
      '<div class="eyebrow"><span class="signal-badge">' +
      esc(activeSys.index) +
      '</span><span>' +
      esc(activeSys.shortLabel) +
      '</span></div>' +
      '<span class="mono-tag">' +
      esc(activeSys.location) +
      '</span>' +
      '</div>' +
      '<h3 style="margin:0;font-size:1.45rem;">' +
      esc(activeSys.name) +
      ' — <span style="color:var(--signal-text);">' +
      esc(activeSys.analogy) +
      '</span></h3>' +
      '<p class="muted-copy">' +
      esc(activeSys.role) +
      '</p>' +
      '<div class="grid-2">' +
      '<div style="padding:0.85rem;border:1px solid var(--ok);background:var(--ok-soft);"><div class="font-mono" style="font-size:0.68rem;color:var(--ok);font-weight:700;">QUAND L’UTILISER</div><p class="muted-copy" style="margin-top:0.3rem;color:var(--ink-primary);">' +
      esc(activeSys.whenToUse) +
      '</p></div>' +
      '<div style="padding:0.85rem;border:1px solid var(--rule-hairline);background:var(--surface-inset);"><div class="font-mono" style="font-size:0.68rem;color:var(--ink-muted);font-weight:700;">NE PAS UTILISER POUR</div><p class="muted-copy" style="margin-top:0.3rem;">' +
      esc(activeSys.notFor) +
      '</p></div>' +
      '</div>' +
      '<ul style="margin:0;padding-left:1.2rem;line-height:1.65;color:var(--ink-secondary);">' +
      activeSys.keyFacts.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') +
      '</ul>' +
      '<div>' +
      '<div class="preview-row" style="margin-bottom:0.45rem;"><code class="mono-tag">' +
      esc(activeSys.snippetFilename) +
      '</code><button type="button" class="btn-signal btn-sm" data-copy-text="' +
      esc(activeSys.snippet) +
      '">COPIER L’EXEMPLE</button></div>' +
      '<pre class="code-block">' +
      esc(activeSys.snippet) +
      '</pre>' +
      '</div>' +
      '</div>' +
      '</section>';

    appEl.querySelectorAll('[data-mission]').forEach(function (b) {
      b.addEventListener('click', function () {
        clickSound('switch');
        state.activeMissionId = b.getAttribute('data-mission');
        var m = DATA.instrumentMissions.find(function (x) { return x.id === state.activeMissionId; });
        if (m && m.targetSystemId) state.activeSystemId = m.targetSystemId;
        renderLearn();
      });
    });
    appEl.querySelectorAll('[data-sys]').forEach(function (b) {
      b.addEventListener('click', function () {
        clickSound('switch');
        state.activeSystemId = b.getAttribute('data-sys');
        renderLearn();
      });
    });
  }

  /* --------------------------------------------------------------------------
   * PAGE 04 : JOURNAUX DE VOL (#/builds & #/builds/:slug)
   * -------------------------------------------------------------------------- */
  function renderBuilds() {
    appEl.innerHTML =
      '<header class="page-header">' +
      '<div>' +
      '<div class="eyebrow"><span class="signal-badge">SECTION 04</span><span>ARCHIVES // JOURNAUX DE VOL</span></div>' +
      '<h1 class="page-title">Retours d’expérience réels</h1>' +
      '<p class="lead-copy">Chaque journal documente un vrai chantier construit avec Antigravity : objectifs, outils activés, problèmes rencontrés et preuves vérifiées.</p>' +
      '</div>' +
      '<div class="mono-tag">' +
      DATA.builds.length +
      ' JOURNAUX ARCHIVÉS</div>' +
      '</header>' +
      '<div class="grid-2">' +
      DATA.builds
        .map(function (b) {
          return (
            '<article class="lab-plate plate-pad" style="display:flex;flex-direction:column;gap:0.75rem;">' +
            '<div class="preview-row">' +
            '<span class="signal-badge">JOURNAL ' +
            esc(b.meta.number) +
            '</span>' +
            '<span class="mono-tag mono-tag-ok">' +
            esc(b.meta.status) +
            '</span>' +
            '</div>' +
            '<h2 style="margin:0;font-size:1.25rem;line-height:1.22;">' +
            esc(b.meta.title) +
            '</h2>' +
            '<p class="muted-copy">' +
            esc(b.meta.subtitle) +
            '</p>' +
            '<div class="preview-row" style="font-size:0.68rem;color:var(--ink-muted);border-top:1px solid var(--rule-hairline);padding-top:0.65rem;">' +
            '<span>' +
            esc(b.meta.date) +
            ' · ' +
            esc(b.meta.duration) +
            '</span>' +
            '<span>' +
            esc(b.meta.category) +
            '</span>' +
            '</div>' +
            '<div style="margin-top:auto;"><a href="#/builds/' +
            esc(b.meta.slug) +
            '" class="btn-signal btn-sm">LIRE LE JOURNAL COMPLET →</a></div>' +
            '</article>'
          );
        })
        .join('') +
      '</div>';
  }

  function renderBuildDetail(slug) {
    var entry = DATA.builds.find(function (b) { return b.meta.slug === slug; });
    if (!entry) {
      renderBuilds();
      return;
    }

    appEl.innerHTML =
      '<div style="margin-bottom:1.25rem;"><a href="#/builds" class="btn-instrument btn-sm">← RETOUR AUX JOURNAUX</a></div>' +
      '<header class="page-header">' +
      '<div>' +
      '<div class="eyebrow"><span class="signal-badge">JOURNAL ' +
      esc(entry.meta.number) +
      '</span><span>' +
      esc(entry.meta.date) +
      ' · ' +
      esc(entry.meta.duration) +
      '</span></div>' +
      '<h1 class="page-title">' +
      esc(entry.meta.title) +
      '</h1>' +
      '<p class="lead-copy">' +
      esc(entry.meta.subtitle) +
      '</p>' +
      '</div>' +
      '<span class="mono-tag mono-tag-ok">' +
      esc(entry.meta.status) +
      '</span>' +
      '</header>' +
      '<div class="split-wide">' +
      '<article class="lab-plate plate-pad">' +
      renderMarkdown(entry.body) +
      '</article>' +
      '<aside style="display:flex;flex-direction:column;gap:1.25rem;">' +
      '<div class="lab-plate">' +
      PREVIEWS.renderPreviewHTML(entry.meta.demoKind) +
      '</div>' +
      (entry.meta.starterPrompt
        ? '<div class="lab-plate plate-pad"><div class="eyebrow" style="margin-bottom:0.55rem;">PROMPT D’ORIGINE</div><pre class="code-block" style="white-space:pre-wrap;">' +
          esc(entry.meta.starterPrompt) +
          '</pre><button type="button" class="btn-signal btn-sm" style="margin-top:0.65rem;" data-copy-text="' +
          esc(entry.meta.starterPrompt) +
          '">COPIER LE PROMPT</button></div>'
        : '') +
      '</aside>' +
      '</div>';

    PREVIEWS.mountPlatePreviews(appEl, clickSound);
  }

  /* --------------------------------------------------------------------------
   * PAGE 05 : CLIP PROMOTIONNEL (#/clip)
   * -------------------------------------------------------------------------- */
  function renderClip() {
    var hasYt = !!(CFG.clip.youtubeId && CFG.clip.youtubeId.trim());
    var chaptersHtml = DATA.clipChapters
      .map(function (ch) {
        return (
          '<button type="button" class="chapter-btn" data-chapter-sec="' +
          ch.sec +
          '" data-active="' +
          (state.clipStartSec === ch.sec ? 'true' : 'false') +
          '">' +
          '<span class="font-mono" style="font-weight:700;color:var(--signal-text);">' +
          esc(ch.time) +
          '</span>' +
          '<span><strong style="display:block;font-size:0.88rem;">' +
          esc(ch.title) +
          '</strong><span class="muted-copy" style="font-size:0.78rem;">' +
          esc(ch.desc) +
          '</span></span>' +
          '<span class="mono-tag">' +
          esc(ch.palette) +
          '</span>' +
          '</button>'
        );
      })
      .join('');

    var tabBody =
      state.clipTab === 'lyrics'
        ? '<div class="grid-2">' +
          DATA.clipLyrics
            .map(function (blk) {
              return (
                '<article class="lab-plate plate-pad">' +
                '<div class="eyebrow" style="margin-bottom:0.55rem;"><span class="signal-badge">' +
                esc(blk.section) +
                '</span></div>' +
                '<div style="display:flex;flex-direction:column;gap:0.25rem;line-height:1.65;">' +
                blk.lines.map(function (l) { return '<div>' + esc(l) + '</div>'; }).join('') +
                '</div>' +
                '</article>'
              );
            })
            .join('') +
          '</div>'
        : '<div class="grid-2">' +
          '<article class="lab-plate plate-pad"><div class="eyebrow">01 · ALIGNEMENT VOCAL (RTX 4090)</div><h3 class="plate-title" style="margin:0.45rem 0;">Demucs + Meta MMS_FA (20 ms)</h3><p class="muted-copy">Isolation complète de la piste vocale puis alignement forcé mot à mot de toutes les 65 lignes, y compris le décompte exact 03 / 02 / 01 et la synchro de l’oscilloscope vocal.</p></article>' +
          '<article class="lab-plate plate-pad"><div class="eyebrow">02 · ARTEFACT 3D PROCÉDURAL</div><h3 class="plate-title" style="margin:0.45rem 0;">Blender 5.3 Cycles OptiX</h3><p class="muted-copy">Gyroscope à 4 anneaux et obturateur mécanique Braun générés intégralement par script Python et rendus sur GPU RTX 4090 (24 Go VRAM).</p></article>' +
          '<article class="lab-plate plate-pad"><div class="eyebrow">03 · COMPOSITION VIDÉO PAR CODE</div><h3 class="plate-title" style="margin:0.45rem 0;">HyperFrames 1080p @ 30 FPS</h3><p class="muted-copy">10 sous-compositions HTML/Canvas/GSAP déterministes alternant Archive Clair et Graphite Fumé avec flash aérospatial #FF4D00 sur chaque drop.</p></article>' +
          '<article class="lab-plate plate-pad"><div class="eyebrow">04 · INTÉGRATION YOUTUBE &amp; GITHUB</div><h3 class="plate-title" style="margin:0.45rem 0;">Façade youtube-nocookie.com</h3><p class="muted-copy">Carton final placé dans le tiers supérieur (zone de sécurité écrans de fin YouTube) et lecture YouTube activée par une seule ligne dans <code>config.js</code>.</p></article>' +
          '</div>';

    appEl.innerHTML =
      '<header class="page-header">' +
      '<div>' +
      '<div class="eyebrow"><span class="signal-badge">SECTION 05</span><span>FILM PROMOTIONNEL // 100 % GÉNÉRÉ PAR CODE</span></div>' +
      '<h1 class="page-title">' +
      esc(CFG.clip.title) +
      '</h1>' +
      '<p class="lead-copy">' +
      esc(CFG.clip.subtitle) +
      '</p>' +
      '</div>' +
      '<div class="mono-tag">' +
      esc(CFG.clip.duration) +
      ' · ' +
      esc(CFG.clip.resolution) +
      '</div>' +
      '</header>' +
      '<div class="split-wide">' +
      '<div id="clip-main-player">' +
      PREVIEWS.renderHybridClipHTML({ startSec: state.clipStartSec }) +
      '</div>' +
      '<div class="lab-plate plate-pad">' +
      '<div class="eyebrow" style="margin-bottom:0.75rem;">10 CHAPITRES SYNCHRONISÉS</div>' +
      '<div style="display:flex;flex-direction:column;gap:0.45rem;max-height:430px;overflow-y:auto;overflow-x:hidden;" class="mono-scroll">' +
      chaptersHtml +
      '</div>' +
      '</div>' +
      '</div>' +
      '<section class="section-block">' +
      '<div class="filter-bar">' +
      '<button type="button" class="btn-instrument" data-clip-tab="lyrics" data-active="' +
      (state.clipTab === 'lyrics' ? 'true' : 'false') +
      '">PAROLES COMPLÈTES</button>' +
      '<button type="button" class="btn-instrument" data-clip-tab="pipeline" data-active="' +
      (state.clipTab === 'pipeline' ? 'true' : 'false') +
      '">PIPELINE TECHNIQUE (CODE)</button>' +
      '</div>' +
      tabBody +
      '</section>';

    PREVIEWS.mountHybridClips(appEl, clickSound);

    appEl.querySelectorAll('[data-chapter-sec]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        clickSound('switch');
        state.clipStartSec = Number(btn.getAttribute('data-chapter-sec') || 0);
        if (hasYt) {
          var host = document.getElementById('clip-main-player');
          host.innerHTML = PREVIEWS.renderHybridClipHTML({ startSec: state.clipStartSec });
          PREVIEWS.mountHybridClips(host, clickSound);
          var launchBtn = host.querySelector('[data-clip-launch]');
          if (launchBtn) launchBtn.click();
        } else {
          showToast('CHAPITRE ' + btn.querySelector('.font-mono').textContent + ' — AJOUTEZ YOUTUBEID DANS CONFIG.JS');
        }
        appEl.querySelectorAll('[data-chapter-sec]').forEach(function (other) {
          other.setAttribute('data-active', other === btn ? 'true' : 'false');
        });
      });
    });

    appEl.querySelectorAll('[data-clip-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        clickSound('switch');
        state.clipTab = btn.getAttribute('data-clip-tab');
        renderClip();
      });
    });
  }

  /* --------------------------------------------------------------------------
   * Routeur Hash (#/, #/start, #/showcase, #/showcase/:slug, #/learn, #/builds, #/clip)
   * -------------------------------------------------------------------------- */
  function parseRoute() {
    var raw = window.location.hash.replace(/^#/, '') || '/';
    if (!raw.startsWith('/')) raw = '/' + raw;
    return raw;
  }

  function renderRoute() {
    if (cleanupHero) {
      cleanupHero();
      cleanupHero = null;
    }

    var route = parseRoute();
    var baseRoute = '/' + (route.split('/')[1] || '');

    document.querySelectorAll('.nav-tab').forEach(function (link) {
      var target = link.getAttribute('data-route');
      if (target === baseRoute) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });

    if (route === '/' || route === '') {
      renderHome();
    } else if (route === '/start') {
      renderStart();
    } else if (route === '/showcase') {
      renderShowcase();
    } else if (route.startsWith('/showcase/')) {
      renderPlateDetail(route.slice('/showcase/'.length));
    } else if (route === '/learn') {
      renderLearn();
    } else if (route === '/builds') {
      renderBuilds();
    } else if (route.startsWith('/builds/')) {
      renderBuildDetail(route.slice('/builds/'.length));
    } else if (route === '/clip') {
      renderClip();
    } else {
      renderHome();
    }

    // Bind generic copy buttons across any active view
    appEl.querySelectorAll('[data-copy-text]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        copyText(btn.getAttribute('data-copy-text'));
      });
    });
    appEl.querySelectorAll('[data-copy-prompt]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var pid = btn.getAttribute('data-copy-prompt');
        var p = DATA.plates.find(function (x) { return x.id === pid; });
        if (p) copyText(p.starterPrompt, 'PROMPT PLANCHE ' + p.number + ' COPIÉ');
      });
    });

    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  /* --------------------------------------------------------------------------
   * Modale Index de Vol (⌘K) — <dialog closedby="any"> + Fallback Safari
   * -------------------------------------------------------------------------- */
  var indexDialog = document.getElementById('flight-index-dialog');
  var indexInput = document.getElementById('index-search-input');
  var indexResults = document.getElementById('index-results');
  var indexCount = document.getElementById('index-count');
  var activeResultIdx = 0;

  var allSearchItems = (function buildIndex() {
    var items = [
      { kind: 'PAGE', title: 'Accueil — Poste de pilotage', sub: 'Gyroscope, clip et simulateur', href: '#/' },
      { kind: 'PAGE', title: 'Débuter — École du Premier Vol', sub: 'Guide zéro jargon, quiz et atelier prompt', href: '#/start' },
      { kind: 'PAGE', title: 'Labo — Les 10 Planches interactives', sub: 'Cas concrets reproductibles', href: '#/showcase' },
      { kind: 'PAGE', title: 'Systèmes — App 2.0, IDE, CLI, SDK, Skills, MCP', sub: 'Manuel technique complet', href: '#/learn' },
      { kind: 'PAGE', title: 'Journaux de vol', sub: '4 chantiers documentés', href: '#/builds' },
      { kind: 'PAGE', title: 'Clip officiel — Premier Vol (Sans Gravité)', sub: 'Lecteur YouTube & 10 chapitres', href: '#/clip' },
    ];
    DATA.plates.forEach(function (p) {
      items.push({
        kind: 'PLANCHE ' + p.number,
        title: p.title,
        sub: p.tagline,
        href: '#/showcase/' + p.slug,
      });
    });
    DATA.systems.forEach(function (s) {
      items.push({
        kind: s.index,
        title: s.name,
        sub: s.analogy,
        href: '#/learn',
        sysId: s.id,
      });
    });
    DATA.builds.forEach(function (b) {
      items.push({
        kind: 'JOURNAL ' + b.meta.number,
        title: b.meta.title,
        sub: b.meta.subtitle,
        href: '#/builds/' + b.meta.slug,
      });
    });
    return items;
  })();

  function renderIndexResults(query) {
    var q = String(query || '').trim().toLowerCase();
    var matches = allSearchItems.filter(function (it) {
      if (!q) return true;
      return (
        it.title.toLowerCase().includes(q) ||
        it.sub.toLowerCase().includes(q) ||
        it.kind.toLowerCase().includes(q)
      );
    });
    activeResultIdx = 0;
    indexCount.textContent = matches.length + ' RÉSULTAT' + (matches.length > 1 ? 'S' : '');

    if (!matches.length) {
      indexResults.innerHTML =
        '<div class="plate-pad muted-copy">Aucun élément ne correspond à « ' + esc(q) + ' ».</div>';
      return;
    }

    indexResults.innerHTML = matches
      .map(function (it, idx) {
        return (
          '<button type="button" class="dialog-item" role="option" aria-selected="' +
          (idx === 0 ? 'true' : 'false') +
          '" data-idx-href="' +
          esc(it.href) +
          '" data-idx-sys="' +
          esc(it.sysId || '') +
          '">' +
          '<span><strong style="display:block;font-size:0.9rem;">' +
          esc(it.title) +
          '</strong><span class="muted-copy" style="font-size:0.78rem;">' +
          esc(it.sub) +
          '</span></span>' +
          '<span class="mono-tag">' +
          esc(it.kind) +
          '</span>' +
          '</button>'
        );
      })
      .join('');

    indexResults.querySelectorAll('.dialog-item').forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectIndexItem(btn);
      });
    });
  }

  function selectIndexItem(btn) {
    if (!btn) return;
    clickSound('confirm');
    var sysId = btn.getAttribute('data-idx-sys');
    if (sysId) state.activeSystemId = sysId;
    var href = btn.getAttribute('data-idx-href');
    indexDialog.close();
    if (window.location.hash === href) {
      renderRoute();
    } else {
      window.location.hash = href;
    }
  }

  function openFlightIndex() {
    clickSound('switch');
    indexInput.value = '';
    renderIndexResults('');
    if (!indexDialog.open) indexDialog.showModal();
    indexInput.focus();
  }

  // Fallback obligatoire Modern Web Guidance pour Safari (sans support `closedby="any"`)
  if (indexDialog && !('closedBy' in HTMLDialogElement.prototype)) {
    indexDialog.addEventListener('click', function (ev) {
      if (ev.target !== indexDialog) return;
      var rect = indexDialog.getBoundingClientRect();
      var inside =
        rect.top <= ev.clientY &&
        ev.clientY <= rect.top + rect.height &&
        rect.left <= ev.clientX &&
        ev.clientX <= rect.left + rect.width;
      if (!inside) indexDialog.close();
    });
  }

  /* --------------------------------------------------------------------------
   * Initialisation Globale
   * -------------------------------------------------------------------------- */
  function hydrateColophon() {
    document.getElementById('colophon-disclaimer').textContent = CFG.disclaimer;
    document.getElementById('spec-typo').textContent = CFG.colophonSpecs.typography;
    document.getElementById('spec-palette').textContent = CFG.colophonSpecs.palette;
    document.getElementById('spec-standards').textContent = CFG.colophonSpecs.standards;
    document.getElementById('creator-label').textContent = CFG.creator.label;
    document.getElementById('creator-name').textContent = CFG.creator.name + ' · ' + CFG.creator.handle;
    document.getElementById('creator-role').textContent = CFG.creator.role;
    document.getElementById('creator-links').innerHTML = CFG.creator.links
      .map(function (l) {
        return (
          '<a href="' +
          esc(l.href) +
          '" target="_blank" rel="noopener noreferrer" class="btn-instrument btn-sm">' +
          esc(l.label) +
          ' ↗</a>'
        );
      })
      .join('');
  }

  document.getElementById('btn-theme').addEventListener('click', toggleTheme);

  var btnZeroG = document.getElementById('btn-zerog');
  var zeroGLabel = document.getElementById('zerog-label');
  btnZeroG.addEventListener('click', function () {
    clickSound('switch');
    state.zeroG = !state.zeroG;
    document.documentElement.dataset.zeroG = state.zeroG ? 'true' : 'false';
    btnZeroG.setAttribute('data-active', state.zeroG ? 'true' : 'false');
    btnZeroG.setAttribute('aria-pressed', state.zeroG ? 'true' : 'false');
    zeroGLabel.textContent = state.zeroG ? '0.00 G' : '1.00 G';
    showToast(state.zeroG ? 'MICROGRAVITÉ 0.00 G ACTIVÉE' : 'GRAVITÉ NOMINALE 1.00 G');
  });

  var btnAudio = document.getElementById('btn-audio');
  var audioLabel = document.getElementById('audio-label');
  btnAudio.addEventListener('click', function () {
    state.audioOn = !state.audioOn;
    btnAudio.setAttribute('data-active', state.audioOn ? 'true' : 'false');
    btnAudio.setAttribute('aria-pressed', state.audioOn ? 'true' : 'false');
    audioLabel.textContent = state.audioOn ? 'SON ON' : 'SON OFF';
    if (state.audioOn) AUDIO.play('confirm', true);
    showToast(state.audioOn ? 'CLICS MÉCANIQUES ACTIVÉS' : 'SON COUPÉ');
  });

  document.getElementById('btn-index').addEventListener('click', openFlightIndex);
  document.getElementById('btn-close-index').addEventListener('click', function () {
    clickSound('detent');
    indexDialog.close();
  });

  indexInput.addEventListener('input', function () {
    renderIndexResults(indexInput.value);
  });

  indexInput.addEventListener('keydown', function (ev) {
    var items = indexResults.querySelectorAll('.dialog-item');
    if (!items.length) return;
    if (ev.key === 'ArrowDown') {
      ev.preventDefault();
      activeResultIdx = (activeResultIdx + 1) % items.length;
    } else if (ev.key === 'ArrowUp') {
      ev.preventDefault();
      activeResultIdx = (activeResultIdx - 1 + items.length) % items.length;
    } else if (ev.key === 'Enter') {
      ev.preventDefault();
      selectIndexItem(items[activeResultIdx]);
      return;
    } else {
      return;
    }
    items.forEach(function (el, i) {
      el.setAttribute('aria-selected', i === activeResultIdx ? 'true' : 'false');
      if (i === activeResultIdx) el.scrollIntoView({ block: 'nearest' });
    });
  });

  window.addEventListener('keydown', function (ev) {
    if ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === 'k') {
      ev.preventDefault();
      if (indexDialog.open) indexDialog.close();
      else openFlightIndex();
    }
  });

  window.addEventListener('hashchange', renderRoute);

  syncThemeUI();
  hydrateColophon();
  renderRoute();
})();
