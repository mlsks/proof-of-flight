// PROOF OF FLIGHT — Données éditoriales complètes (pur JS, zéro dépendance)
window.POF_DATA = {
  "plates": [
    {
      "id": "plate-01",
      "number": "01",
      "slug": "orbital-devtools-extension",
      "title": "Extension Chrome DevTools Orbitale",
      "tagline": "Panneau latéral Chrome Manifest V3 analysant latence réseau et accessibilité en direct.",
      "summary": "Une extension navigateur Manifest V3 générée avec le skill chrome-extensions d'Antigravity. Elle affiche en temps réel la latence réseau, les ratios de contraste et la hiérarchie DOM directement dans le panneau latéral de Chrome, sans surcharge inutile.",
      "category": "Apps Web & Extensions",
      "surfaces": [
        "IDE",
        "App 2.0"
      ],
      "capabilities": [
        "Skills",
        "Règles",
        "Navigateur"
      ],
      "demoKind": "telemetry-extension",
      "featured": true,
      "beginnerFriendly": true,
      "metrics": {
        "flightTime": "22 MIN",
        "autonomy": "92% AGENT",
        "primitives": "SKILL + /BROWSER"
      },
      "starterPrompt": "Utilise le skill chrome-extensions pour créer une extension Chrome Manifest V3 en TypeScript avec Side Panel qui mesure en direct la latence réseau de l'onglet actif, la hiérarchie des titres et le contraste des couleurs. Vérifie le build et teste-la sur localhost avec /browser.",
      "slashCommands": [
        "/plan",
        "/browser"
      ],
      "workflow": [
        {
          "step": "01",
          "actor": "CHARGEMENT SKILL",
          "detail": "Active chrome-extensions SKILL.md pour respecter le manifeste MV3 et les règles de sécurité.",
          "command": "read SKILL.md"
        },
        {
          "step": "02",
          "actor": "ARCHITECTURE",
          "detail": "Génère un bus de messages typé entre le content script, le service worker et le panneau latéral.",
          "command": "/plan"
        },
        {
          "step": "03",
          "actor": "COMPILATION",
          "detail": "Compile le bundle MV3 avec CSP stricte et des permissions minimales.",
          "command": "pnpm build"
        },
        {
          "step": "04",
          "actor": "CONTRÔLE EN VOL",
          "detail": "Lance le sous-agent navigateur pour valider la télémétrie sur des pages réelles.",
          "command": "/browser verify side-panel"
        }
      ],
      "architectureNotes": [
        "S’appuie sur chrome.sidePanel et PerformanceObserver pour limiter au strict minimum les permissions demandées.",
        "Une règle d’espace de travail (.agents/rules/mv3-security.md) interdit eval() et impose une CSP stricte.",
        "Inclut un export JSON de télémétrie prêt pour les contrôles de non-régression en CI."
      ],
      "reproChecklist": [
        "Activez le skill chrome-extensions dans votre dossier projet ou ~/.gemini/config/skills/.",
        "Lancez /plan avant de coder pour valider les permissions du manifeste.",
        "Chargez dist/ dans chrome://extensions puis auditez la page avec /browser."
      ]
    },
    {
      "id": "plate-02",
      "number": "02",
      "slug": "autonomous-release-qa-drone",
      "title": "Drone QA Navigateur Autonome",
      "tagline": "Sous-agent navigateur exécutant tests visuels, audit console et captures WebM avant mise en ligne.",
      "summary": "Délègue la vérification complète d'un site web au sous-agent navigateur d'Antigravity. Il parcourt les parcours critiques, inspecte les erreurs console et réseau, lance Lighthouse et archive les preuves visuelles.",
      "category": "Navigateur & Automations",
      "surfaces": [
        "App 2.0",
        "IDE"
      ],
      "capabilities": [
        "Navigateur",
        "Sous-agents",
        "Règles"
      ],
      "demoKind": "browser-qa-drone",
      "featured": true,
      "beginnerFriendly": true,
      "metrics": {
        "flightTime": "04 MIN / TEST",
        "autonomy": "100% AUTONOME",
        "primitives": "/BROWSER + SOUS-AGENT"
      },
      "starterPrompt": "/browser Ouvre http://localhost:4173, parcours toutes les pages en version ordinateur et mobile, teste le mode sombre, vérifie qu'il n'y a aucune erreur console ou réseau 4xx/5xx et résume tes preuves avec captures d'écran.",
      "slashCommands": [
        "/browser",
        "/goal"
      ],
      "workflow": [
        {
          "step": "01",
          "actor": "DÉPLOIEMENT",
          "detail": "Lance le sous-agent navigateur intégré d'App 2.0 ou pilote Chrome via Chrome DevTools MCP.",
          "command": "/browser http://localhost:4173"
        },
        {
          "step": "02",
          "actor": "NAVIGATION",
          "detail": "Clique les boutons interactifs, ouvre les modales et teste le parcours clavier.",
          "command": "clics + clavier"
        },
        {
          "step": "03",
          "actor": "TÉLÉMÉTRIE",
          "detail": "Relevé des logs console, codes HTTP, débordements mobiles et temps de chargement.",
          "command": "audit console & réseau"
        },
        {
          "step": "04",
          "actor": "CERTIFICATION",
          "detail": "Retourne un rapport détaillé et corrige automatiquement les défauts détectés.",
          "command": "0 erreur confirmé"
        }
      ],
      "architectureNotes": [
        "Antigravity App v2.30+ intègre un navigateur latéral prêt à l'emploi avec onglets parallèles et reprise de connexion.",
        "Antigravity IDE pilote votre Google Chrome local via Chrome DevTools MCP avec enregistrement vidéo WebM.",
        "La liste blanche navigateur (Browser Allowlist) cantonne l'agent aux seuls domaines autorisés."
      ],
      "reproChecklist": [
        "Démarrez votre serveur local (par exemple pnpm preview).",
        "Dans l'App Antigravity, demandez la vérification directement ; dans l'IDE, préfixez avec /browser.",
        "Autorisez localhost dans les règles navigateur pour un test fluide et sécurisé."
      ]
    },
    {
      "id": "plate-03",
      "number": "03",
      "slug": "live-sql-mcp-app",
      "title": "MCP App Schéma & Requêtes SQL",
      "tagline": "Interface interactive ui:// affichant schémas et plans de requêtes directement dans le chat.",
      "summary": "Associe un serveur MCP local à une ressource HTML interactive ui://. Dès que l'agent inspecte une base de données ou optimise une requête, Antigravity ouvre un véritable explorateur graphique dans le panneau latéral.",
      "category": "Plugins, Skills & MCP",
      "surfaces": [
        "App 2.0",
        "CLI",
        "IDE"
      ],
      "capabilities": [
        "MCP",
        "MCP Apps",
        "Plugins"
      ],
      "demoKind": "mcp-app-inspector",
      "featured": true,
      "metrics": {
        "flightTime": "35 MIN",
        "autonomy": "88% AGENT",
        "primitives": "MCP + UI:// APP"
      },
      "starterPrompt": "Utilise le skill mcp-app-development pour créer un serveur MCP TypeScript exposant les outils inspect_schema et explain_query reliés à une vue interactive ui:// en panneau latéral, avec un manifeste plugin.json prêt pour agy plugin validate.",
      "slashCommands": [
        "/mcp",
        "/plugin"
      ],
      "workflow": [
        {
          "step": "01",
          "actor": "CONTRAT OUTILS",
          "detail": "Définit les outils JSON Schema retournant du texte pour la CLI et une URI ui:// pour l’App.",
          "command": "mcp-app-development"
        },
        {
          "step": "02",
          "actor": "INTERFACE UI://",
          "detail": "Construit une vue HTML légère synchronisée avec le thème clair/sombre de l’hôte.",
          "command": "ui://schema-workbench"
        },
        {
          "step": "03",
          "actor": "ENREGISTREMENT",
          "detail": "Déclare le serveur stdio dans ~/.gemini/config/mcp_config.json ou dans le plugin.",
          "command": "agy mcp add schema-lab -- node dist/server.js"
        },
        {
          "step": "04",
          "actor": "VALIDATION",
          "detail": "Valide le paquet via agy plugin validate et teste le rendu en direct dans l'App.",
          "command": "agy plugin validate ."
        }
      ],
      "architectureNotes": [
        "Dégradation élégante : la CLI exécute les mêmes outils MCP en texte brut tandis qu'App 2.0 affiche le panneau ui://.",
        "Les outils sont préfixés <nom-plugin>_<nom-serveur> pour éviter tout conflit.",
        "Compatible avec les serveurs locaux stdio comme avec les endpoints distants Streamable HTTP (OAuth 2.0)."
      ],
      "reproChecklist": [
        "Consultez le skill intégré mcp-app-development avant d’écrire vos handlers.",
        "Vérifiez la connexion avec `agy mcp list` ou le panneau interactif `/mcp`.",
        "Empaquetez le tout avec `plugin.json` pour le partager en un clic."
      ]
    },
    {
      "id": "plate-04",
      "number": "04",
      "slug": "multi-agent-refactor-swarm",
      "title": "Essaim Multi-Agents de Refonte",
      "tagline": "Coordinateur + agents en parallèle migrant plusieurs modules simultanément sans conflit.",
      "summary": "Orchestre plusieurs agents spécialisés dans des copies de travail isolées : un éclaireur cartographie les dépendances, trois agents migrent les paquets en parallèle et un vérificateur exécute les tests avant fusion.",
      "category": "Essaims & SDK Python",
      "surfaces": [
        "App 2.0",
        "CLI"
      ],
      "capabilities": [
        "Essaims",
        "Sous-agents",
        "Règles"
      ],
      "demoKind": "swarm-orchestrator",
      "featured": true,
      "metrics": {
        "flightTime": "14 MIN",
        "autonomy": "95% PARALLÈLE",
        "primitives": "/TEAMWORK + SOUS-AGENTS"
      },
      "starterPrompt": "/teamwork Migre nos 12 modules REST existants vers des schémas de validation stricts en parallèle. Répartis des lots indépendants sur des agents en espaces isolés, garde un vérificateur qui lance tsc et les tests après chaque lot, puis intègre les diffs validés.",
      "slashCommands": [
        "/teamwork",
        "/plan",
        "/boost"
      ],
      "workflow": [
        {
          "step": "01",
          "actor": "COORDINATEUR",
          "detail": "Cartographie les dépendances et découpe le chantier en lots totalement indépendants.",
          "command": "/teamwork shard-plan"
        },
        {
          "step": "02",
          "actor": "AGENTS ×3",
          "detail": "Lance 3 agents en parallèle dans des espaces share isolés pour éviter toute collision.",
          "command": "workspace: share"
        },
        {
          "step": "03",
          "actor": "VÉRIFICATEUR",
          "detail": "Exécute les vérifications TypeScript et la suite de tests sur chaque lot terminé.",
          "command": "tsc --noEmit && vitest run"
        },
        {
          "step": "04",
          "actor": "INTÉGRATION",
          "detail": "Fusionne proprement les branches validées et produit un bilan complet.",
          "command": "fusion vérifiée"
        }
      ],
      "architectureNotes": [
        "Les agents de lecture partagent l'espace parent sans duplication inutile.",
        "Les agents qui éditent travaillent dans des copies isolées share/branch pour compiler simultanément.",
        "Pour les pipelines déterministes sur 20+ fichiers, un script Python run_workflow permet un pilotage codé."
      ],
      "reproChecklist": [
        "Posez vos conventions communes dans AGENTS.md afin que chaque agent applique exactement les mêmes règles.",
        "Validez les frontières entre fichiers avec /plan avant de paralléliser.",
        "Lancez /teamwork (ou un workflow Python) pour répartir et contrôler le travail."
      ]
    },
    {
      "id": "plate-05",
      "number": "05",
      "slug": "zero-g-spectral-shader-lab",
      "title": "Labo Champ Vectoriel & Shaders GPU",
      "tagline": "Champ gravitationnel interactif au pointeur et pipeline de calcul accéléré sur GPU local.",
      "summary": "Illustre l'ingénierie créative avec Antigravity : champs vectoriels procéduraux fluides, télémétrie en temps réel et scripts de rendu GPU local (WebGL/Canvas dans le navigateur + CUDA/Python sur carte graphique dédiée).",
      "category": "Créatif & GPU Local",
      "surfaces": [
        "IDE",
        "App 2.0"
      ],
      "capabilities": [
        "WebGL / Canvas",
        "GPU Local",
        "Règles"
      ],
      "demoKind": "gpu-shader-lab",
      "featured": true,
      "metrics": {
        "flightTime": "18 MIN",
        "autonomy": "90% AGENT",
        "primitives": "CANVAS + RÈGLE GPU"
      },
      "starterPrompt": "Crée un simulateur interactif de champ vectoriel en apesanteur à 60fps en HTML5 Canvas / WebGL avec puits de gravité qui suit la souris, palette adaptée au thème clair/sombre, bouton pause d'accessibilité et coordonnées en direct.",
      "slashCommands": [
        "/plan",
        "/browser"
      ],
      "workflow": [
        {
          "step": "01",
          "actor": "RÈGLE MATÉRIEL",
          "detail": "Lit la règle matérielle globale pour cibler le GPU dédié et la fluidité 60fps.",
          "command": "AGENTS.md global"
        },
        {
          "step": "02",
          "actor": "MOTEUR SIM",
          "detail": "Code un intégrateur vectoriel réactif au pointeur avec calcul optimisé.",
          "command": "src/sim/field.ts"
        },
        {
          "step": "03",
          "actor": "SYNCHRO THÈME",
          "detail": "Relie les couleurs de tracé aux jetons CSS light-dark() pour le mode Archive et Graphite.",
          "command": "pont light-dark()"
        },
        {
          "step": "04",
          "actor": "ACCESSIBILITÉ",
          "detail": "Ajoute un contrôle Pause/Lecture explicite et respecte prefers-reduced-motion.",
          "command": "WCAG 2.2.2 validé"
        }
      ],
      "architectureNotes": [
        "Aucune image bitmap statique : netteté parfaite sur tous les écrans via mise à l’échelle devicePixelRatio.",
        "Le même workflow se transpose aux pipelines CUDA/PyTorch/WebGPU sur votre GPU local.",
        "Un bouton Pause reste accessible directement sur le cadre pour figer les vecteurs à volonté."
      ],
      "reproChecklist": [
        "Décrivez votre carte graphique dans ~/.gemini/AGENTS.md pour prioriser le GPU local.",
        "Demandez dès le départ le support Retina (DPR) et prefers-reduced-motion.",
        "Inspectez la fluidité et le contraste en mode sombre avec /browser."
      ]
    },
    {
      "id": "plate-06",
      "number": "06",
      "slug": "dawn-briefing-cron-sidecar",
      "title": "Sidecar Briefing Matinal Automatisé",
      "tagline": "Processus de fond supervisé qui synthétise PR, alertes CI et priorités chaque matin à 8h.",
      "summary": "Combine les Sidecars Antigravity (`sidecar.json` avec `builtin: \"schedule\"`) et `/schedule` pour lancer automatiquement un agent chaque jour ouvré, consulter GitHub/CI et préparer un condensé prêt à la lecture.",
      "category": "Navigateur & Automations",
      "surfaces": [
        "App 2.0"
      ],
      "capabilities": [
        "Sidecars",
        "Planification",
        "MCP"
      ],
      "demoKind": "cron-sidecar-radar",
      "featured": false,
      "metrics": {
        "flightTime": "08 MIN CONFIG",
        "autonomy": "DAEMON 24/7",
        "primitives": "SIDECAR + CRON"
      },
      "starterPrompt": "/schedule Chaque jour ouvré à 08h00, rédige un bulletin de vol synthétique listant les pull requests en attente de revue, les pipelines CI en échec et les alertes de dépendances critiques avec leurs liens directs.",
      "slashCommands": [
        "/schedule",
        "/mcp"
      ],
      "workflow": [
        {
          "step": "01",
          "actor": "FICHE SIDECAR",
          "detail": "Crée ~/.gemini/config/sidecars/dawn-brief/sidecar.json avec builtin: \"schedule\".",
          "command": "0 8 * * 1-5"
        },
        {
          "step": "02",
          "actor": "ACTIVATION",
          "detail": "Active le sidecar et le lie à un projet précis dans ~/.gemini/config/config.json.",
          "command": "enabled: true"
        },
        {
          "step": "03",
          "actor": "DÉCLENCHEMENT",
          "detail": "Antigravity supervise le processus et ouvre une session via agentapi new-conversation.",
          "command": "agentapi new-conversation"
        },
        {
          "step": "04",
          "actor": "SYNTHÈSE",
          "detail": "Interroge les outils MCP GitHub/CI et livre un rapport structuré prêt au réveil.",
          "command": "artefact: bulletin.md"
        }
      ],
      "architectureNotes": [
        "Redémarrage automatique géré par Antigravity selon restart_policy (always | on-failure | never).",
        "Peut être distribué à l’intérieur d’un plugin dans plugins/<nom>/sidecars/.",
        "Les données d’exécution sont isolées dans ~/.gemini/antigravity/sidecar_data/<id>/."
      ],
      "reproChecklist": [
        "Placez votre configuration dans ~/.gemini/config/sidecars/<id>/sidecar.json.",
        "Activez l’identifiant du sidecar dans ~/.gemini/config/config.json.",
        "Ou tapez simplement /schedule dans l'App Antigravity pour une création guidée."
      ]
    },
    {
      "id": "plate-07",
      "number": "07",
      "slug": "python-sdk-eval-bench",
      "title": "Banc de Test SDK Python Headless",
      "tagline": "Pipeline Python asynchrone google-antigravity streamant pensées et appels d'outils en direct.",
      "summary": "Intègre les agents Antigravity directement dans vos scripts Python et pipelines CI via le SDK officiel `google-antigravity`. Capture en continu `response.thoughts` et `response.tool_calls` sur des dépôts de test.",
      "category": "Essaims & SDK Python",
      "surfaces": [
        "SDK Python",
        "CLI"
      ],
      "capabilities": [
        "Sous-agents",
        "Hooks",
        "Règles"
      ],
      "demoKind": "sdk-stream-bench",
      "featured": false,
      "metrics": {
        "flightTime": "15 MIN",
        "autonomy": "100% SCRIPTÉ",
        "primitives": "SDK PYTHON + ASYNC"
      },
      "starterPrompt": "Écris un banc d'évaluation asynchrone en Python avec le SDK google-antigravity (Agent, LocalAgentConfig, CapabilitiesConfig) qui exécute une batterie d'audits sur un dépôt, journalise les pensées et tool_calls en JSONL et affiche un tableau de scores.",
      "slashCommands": [
        "/plan",
        "/boost"
      ],
      "workflow": [
        {
          "step": "01",
          "actor": "INSTALLATION",
          "detail": "Installe la wheel officielle incluant le binaire runtime compilé Antigravity.",
          "command": "pip install google-antigravity"
        },
        {
          "step": "02",
          "actor": "CONFIGURATION",
          "detail": "Déclare LocalAgentConfig avec permissions explicites via CapabilitiesConfig().",
          "command": "LocalAgentConfig(...)"
        },
        {
          "step": "03",
          "actor": "STREAMING",
          "detail": "Consomme en temps réel les tokens, pensées et événements ToolCall typés.",
          "command": "async for call in response.tool_calls"
        },
        {
          "step": "04",
          "actor": "MESURE",
          "detail": "Agrège latences, appels d’outils et résultats dans un rapport JSON exportable.",
          "command": "export eval-report.json"
        }
      ],
      "architectureNotes": [
        "Mode lecture seule par défaut pour la sécurité : passez CapabilitiesConfig() uniquement si écriture voulue.",
        "Le gestionnaire `async with Agent(config) as agent:` pilote automatiquement démarrage, hooks et arrêt.",
        "Fournit l’utilitaire `run_interactive_loop(agent)` pour créer un assistant terminal en 5 lignes."
      ],
      "reproChecklist": [
        "Installez le paquet via `pip install google-antigravity` (ou `uv pip install`).",
        "Gardez le mode lecture seule pour les bots d’audit ; n’activez l’écriture qu’en bac à sable.",
        "Journalisez response.thoughts et response.tool_calls pour une observabilité complète."
      ]
    },
    {
      "id": "plate-08",
      "number": "08",
      "slug": "hyperframes-launch-film",
      "title": "Banc Vidéo Programmatique HyperFrames",
      "tagline": "Motion design HTML/GSAP piloté par une horloge unique et exporté en MP4 60fps.",
      "summary": "Transforme du code HTML/CSS/SVG en film de lancement de qualité studio grâce aux skills HyperFrames. Chaque scène suit une timeline GSAP déterministe vérifiable image par image avant encodage vidéo local.",
      "category": "Créatif & GPU Local",
      "surfaces": [
        "App 2.0",
        "CLI"
      ],
      "capabilities": [
        "Skills",
        "WebGL / Canvas",
        "GPU Local"
      ],
      "demoKind": "kinetic-motion-rig",
      "media": {
        "type": "video",
        "src": "/media/premier-vol.mp4",
        "poster": "/media/premier-vol-poster.png",
        "alt": "Clip Premier Vol (Sans Gravité) produit en Blender 5.3 Cycles OptiX + HyperFrames",
        "playOnHover": true
      },
      "featured": true,
      "metrics": {
        "flightTime": "28 MIN",
        "autonomy": "85% AGENT",
        "primitives": "HYPERFRAMES + NVENC"
      },
      "starterPrompt": "Utilise les skills hyperframes et hyperframes-animation pour composer un film de lancement 16:9 de 15 secondes style Manuel de Vol NASA 1975 avec une timeline GSAP déterministe, des planches typographiques cinétiques et des captures de contrôle.",
      "slashCommands": [
        "/plan"
      ],
      "workflow": [
        {
          "step": "01",
          "actor": "STORYBOARD",
          "detail": "Charge hyperframes + hyperframes-core pour caler scènes, rythmes et zones sûres.",
          "command": "read hyperframes/SKILL.md"
        },
        {
          "step": "02",
          "actor": "COMPOSITION",
          "detail": "Construit les pistes HTML pilotées par une horloge GSAP unique en pause.",
          "command": "data-start / data-duration"
        },
        {
          "step": "03",
          "actor": "CONTRÔLE IMAGES",
          "detail": "Extrait des images clés aux transitions pour vérifier alignement et contrastes.",
          "command": "hyperframes check"
        },
        {
          "step": "04",
          "actor": "ENCODAGE",
          "detail": "Exporte le master MP4 1080p60 en tirant parti de l’encodage matériel GPU.",
          "command": "hyperframes render"
        }
      ],
      "architectureNotes": [
        "Tout étant du code web standard, changer un titre ou une couleur se fait en 1 seconde sous Git.",
        "Le registre HyperFrames propose plus de 450 blocs prêts à l’emploi (titres, graphiques, caméras, transitions).",
        "Les clips WebM/MP4 produits s’intègrent directement dans les emplacements média de ce site."
      ],
      "reproChecklist": [
        "Activez les skills HyperFrames et vérifiez la présence de la CLI `hyperframes`.",
        "Synchronisez toutes les animations sur une timeline unique pour un rendu 100% reproductible.",
        "Déposez le clip généré dans `public/media/` pour l’afficher sur n’importe quelle planche."
      ]
    },
    {
      "id": "plate-09",
      "number": "09",
      "slug": "hooks-safety-gate-pack",
      "title": "Pack Garde-Fous Lifecycle Hooks",
      "tagline": "Filtres PreToolUse et formateurs PostToolUse appliqués automatiquement à chaque action.",
      "summary": "Un kit portable `.agents/hooks.json` couplé à des règles ciblées `.agents/rules/*.md` (`trigger: glob`) qui intercepte les commandes risquées avant exécution et lance automatiquement les vérifications après chaque édition.",
      "category": "Plugins, Skills & MCP",
      "surfaces": [
        "App 2.0",
        "IDE",
        "CLI"
      ],
      "capabilities": [
        "Hooks",
        "Règles",
        "Plugins"
      ],
      "demoKind": "hooks-safety-gate",
      "featured": false,
      "metrics": {
        "flightTime": "12 MIN",
        "autonomy": "100% GARANTI",
        "primitives": "HOOKS.JSON + RÈGLES"
      },
      "starterPrompt": "Crée une configuration .agents/hooks.json contenant un garde-fou PreToolUse analysant les commandes run_command contre les motifs destructifs, un hook PostToolUse lançant le lint/typecheck après édition, et des règles ciblées dans .agents/rules/.",
      "slashCommands": [
        "/hooks",
        "/plugin"
      ],
      "workflow": [
        {
          "step": "01",
          "actor": "PRÉ-CONTRÔLE",
          "detail": "PreToolUse inspecte chaque commande shell proposée avant qu’elle ne s’exécute.",
          "command": "PreToolUse: run_command"
        },
        {
          "step": "02",
          "actor": "RÈGLES GLOB",
          "detail": "Charge .agents/rules/sql-safety.md uniquement quand l’agent touche *.sql.",
          "command": "trigger: glob"
        },
        {
          "step": "03",
          "actor": "POST-ÉDITION",
          "detail": "PostToolUse exécute instantanément le formateur et l’analyse statique après écriture.",
          "command": "PostToolUse: edit_file"
        },
        {
          "step": "04",
          "actor": "AUDIT",
          "detail": "Inspecte tous les hooks actifs (projet, globaux et plugins) depuis la CLI.",
          "command": "/hooks"
        }
      ],
      "architectureNotes": [
        "Un seul format `.agents/hooks.json` fonctionne identiquement sur App 2.0, IDE, CLI et extensions.",
        "Six événements disponibles : SessionStart, PreToolUse, PostToolUse, PreInvocation, PostInvocation, Stop.",
        "Empaquetable dans un plugin pour déployer les mêmes garde-fous sur toute une équipe."
      ],
      "reproChecklist": [
        "Déposez vos hooks projet dans `.agents/hooks.json` ou globaux dans `~/.gemini/config/hooks.json`.",
        "Configurez un `timeout` court (ex: 10s) pour garder la boucle agent ultra réactive.",
        "Lancez `/hooks` dans `agy` pour vérifier que chaque garde-fou est bien chargé."
      ]
    },
    {
      "id": "plate-10",
      "number": "10",
      "slug": "local-first-flight-workbench",
      "title": "Atelier Web Complet de A à Z",
      "tagline": "Site complet Vite + TypeScript conçu du cadrage /grill-me jusqu'à la recette /browser.",
      "summary": "Démontre la cadence idéale d'un projet complet avec Antigravity : entretien de cadrage structuré (`/grill-me`), validation du plan d'architecture (`/plan`), développement propre et vérification visuelle réelle (`/browser`).",
      "category": "Apps Web & Extensions",
      "surfaces": [
        "App 2.0",
        "IDE",
        "CLI"
      ],
      "capabilities": [
        "Skills",
        "Règles",
        "MCP",
        "Navigateur"
      ],
      "demoKind": "fullstack-schema-grid",
      "featured": false,
      "beginnerFriendly": true,
      "metrics": {
        "flightTime": "40 MIN",
        "autonomy": "90% AGENT",
        "primitives": "/GRILL-ME → /BROWSER"
      },
      "starterPrompt": "/grill-me Je veux créer un site web moderne et rapide avec filtrage instantané, palette de recherche clavier, mode clair/sombre soigné et contenu facile à enrichir en Markdown. Pose-moi tes questions une par une avant de coder.",
      "slashCommands": [
        "/grill-me",
        "/plan",
        "/browser"
      ],
      "workflow": [
        {
          "step": "01",
          "actor": "CADRAGE",
          "detail": "Clarifie objectifs, design, interactivité et architecture une décision à la fois.",
          "command": "/grill-me"
        },
        {
          "step": "02",
          "actor": "PLAN DE VOL",
          "detail": "Rédige un artefact de spécification complet validé avant toute écriture de code.",
          "command": "/plan"
        },
        {
          "step": "03",
          "actor": "CONSTRUCTION",
          "detail": "Applique les standards web modernes, installe avec pnpm et compile en TypeScript strict.",
          "command": "pnpm build"
        },
        {
          "step": "04",
          "actor": "RECETTE LIVE",
          "detail": "Ouvre l’aperçu local dans le navigateur et vérifie toutes les pages sur ordinateur et mobile.",
          "command": "/browser verify"
        }
      ],
      "architectureNotes": [
        "Lever les ambiguïtés dès le début avec /grill-me évite les retours arrière coûteux en cours de route.",
        "Utiliser les primitives natives du web (<dialog>, CSS light-dark()) garde le site léger et accessible.",
        "C’est exactement le processus qui a donné naissance à PROOF OF FLIGHT (voir Journal 01)."
      ],
      "reproChecklist": [
        "Démarrez tout projet ambitieux par `/grill-me` pour aligner vos idées avec l’agent.",
        "Stockez vos préférences durables (langue, style, matériel) dans votre fichier de règles.",
        "Clôturez chaque session par un build de production et une vérification réelle via `/browser`."
      ]
    }
  ],
  "plateCategories": [
    "Apps Web & Extensions",
    "Navigateur & Automations",
    "Plugins, Skills & MCP",
    "Essaims & SDK Python",
    "Créatif & GPU Local"
  ],
  "plateSurfaces": [
    "App 2.0",
    "IDE",
    "CLI",
    "SDK Python"
  ],
  "surfaces": [
    {
      "id": "App 2.0",
      "code": "SURF-01",
      "name": "Antigravity 2.0 (Application)",
      "tagline": "Poste de pilotage bureau pour lancer et superviser des agents sans ouvrir d'éditeur de code.",
      "bestFor": "Idéal pour débuter, gérer plusieurs projets en parallèle, utiliser le navigateur intégré, les MCP Apps (ui://) et les tâches planifiées.",
      "highlights": [
        "Navigateur latéral intégré (v2.30+) prêt à l'emploi avec onglets parallèles",
        "Panneau auxiliaire : Sous-agents, Artefacts, Fichiers modifiés et Terminaux",
        "Marketplace intégré pour installer plugins, skills et MCP Apps en un clic",
        "Contrôles de permissions globaux et par projet (Sandbox, Internet, Fichiers)"
      ],
      "launchCmd": "Application Bureau (macOS / Windows / Linux)"
    },
    {
      "id": "IDE",
      "code": "SURF-02",
      "name": "Antigravity IDE",
      "tagline": "Éditeur de code IA combinant saisie prédictive Tab, édition en ligne et mode Agent.",
      "bestFor": "Idéal si vous aimez garder les mains sur le code avec des diffs visuels, des Code Lenses et la vérification /browser dans Chrome.",
      "highlights": [
        "Antigravity Tab : Supercomplete multi-lignes, Tab-to-Jump & Tab-to-Import",
        "Commande en ligne (Ctrl+I / Cmd+I) pour modifier précisément un bloc sélectionné",
        "Mode Agent & Mode Planification avec aperçu rouge/vert des changements",
        "Découverte automatique des règles, skills, hooks et plugins du dossier .agents/"
      ],
      "launchCmd": "Antigravity IDE / Extensions VS Code & JetBrains"
    },
    {
      "id": "CLI",
      "code": "SURF-03",
      "name": "Antigravity CLI (agy)",
      "tagline": "Interface terminal ultra-légère et scriptable pour la vitesse pure et les sessions SSH.",
      "bestFor": "Sessions rapides dans le terminal, gestion directe des plugins/MCP/hooks et lancement d’agents personnalisés.",
      "highlights": [
        "Gestionnaires interactifs dans le terminal : /mcp, /plugin, /hooks, /agents",
        "Commandes directes : `agy mcp add`, `agy plugin validate`, `agy --agent`",
        "Synchronisation automatique des plugins avec l'application bureau",
        "Configuration claire via ~/.gemini/antigravity-cli/settings.json"
      ],
      "launchCmd": "agy"
    },
    {
      "id": "SDK Python",
      "code": "SURF-04",
      "name": "SDK Python Antigravity",
      "tagline": "Moteur d’agent asynchrone programmable pour scripts Python, évaluations et pipelines CI.",
      "bestFor": "Intégrer un agent autonome dans vos scripts d’automatisation, tests d’évaluation ou outils métier sur mesure.",
      "highlights": [
        "Cycle de vie géré par un simple `async with Agent(config) as agent:`",
        "Mode lecture seule sécurisé par défaut ; écriture opt-in via `CapabilitiesConfig()`",
        "Flux en direct des tokens, pensées (`response.thoughts`) et outils (`response.tool_calls`)",
        "Utilitaire intégré `run_interactive_loop(agent)` pour créer un assistant terminal"
      ],
      "launchCmd": "pip install google-antigravity"
    }
  ],
  "systems": [
    {
      "id": "rules",
      "index": "SYS-01",
      "name": "Règles (Rules)",
      "shortLabel": "Standards & Invariants",
      "analogy": "Le règlement intérieur permanent du projet",
      "role": "Consignes durables, standards de code et contraintes architecturales injectés automatiquement dans le contexte de l’agent.",
      "surfaces": [
        "App 2.0",
        "IDE",
        "CLI"
      ],
      "location": "AGENTS.md · GEMINI.md · .agents/rules/*.md · ~/.gemini/config/rules/*.md",
      "whenToUse": "Choisissez une Règle pour les consignes permanentes ou liées à certains fichiers (« Toujours répondre en français », « Toujours utiliser pnpm »).",
      "notFor": "Les recettes multi-étapes accompagnées de scripts — préférez un Skill.",
      "keyFacts": [
        "AGENTS.md et GEMINI.md sont toujours actifs (always_on) sans aucun en-tête YAML requis.",
        "Les règles modulaires dans .agents/rules/*.md utilisent un en-tête YAML avec `trigger` : always_on | model_decision | glob | manual.",
        "Supporte l’inclusion de fichiers via `@[Libellé](chemin/relatif.md)` en retirant automatiquement leur en-tête.",
        "Les règles s’accumulent proprement depuis la racine du dépôt et votre dossier global ~/.gemini/."
      ],
      "snippetFilename": ".agents/rules/typescript-strict.md",
      "snippetLanguage": "markdown",
      "snippet": "---\ntrigger: glob\nglobs: \"*.ts, *.tsx\"\ndescription: \"Conventions TypeScript strictes et règles d'accessibilité UI.\"\n---\n\n# Garde-fous Interface TypeScript\n\n1. Privilégier des types explicites plutôt que `any`.\n2. Utiliser l'élément natif `<dialog>` pour les modales sans bloquer le scroll sur `body`.\n3. Respecter les jetons partagés dans @[Jetons Design](../../docs/tokens.md).",
      "docUrl": "https://antigravity.google/docs/rules"
    },
    {
      "id": "skills",
      "index": "SYS-02",
      "name": "Skills (Compétences)",
      "shortLabel": "Fiches Recettes Progressives",
      "analogy": "Un classeur de fiches recettes consultées uniquement quand il faut",
      "role": "Dossiers réutilisables (`SKILL.md` + `references/` + `scripts/`) conformes au standard ouvert Agent Skills.",
      "surfaces": [
        "App 2.0",
        "IDE",
        "CLI"
      ],
      "location": ".agents/skills/<nom-skill>/SKILL.md · ~/.gemini/config/skills/",
      "whenToUse": "Choisissez un Skill pour enseigner une méthode complète en plusieurs étapes, une checklist métier ou des scripts prêts à exécuter.",
      "notFor": "De courtes consignes générales valables à chaque message — utilisez plutôt une Règle.",
      "keyFacts": [
        "Divulgation progressive : l’agent ne lit que le nom et la description au départ, puis ouvre SKILL.md uniquement si la tâche correspond.",
        "Déportez les gros tableaux dans `references/` et les commandes répétitives dans `scripts/`.",
        "Partage un budget global de 20 000 tokens : gardez `description` concis et ajoutez des déclencheurs négatifs (« Ne pas utiliser pour… »).",
        "Peut être appelé manuellement à tout moment avec `/<nom-du-skill>` ou activé automatiquement par contexte."
      ],
      "snippetFilename": ".agents/skills/audit-mise-en-ligne/SKILL.md",
      "snippetLanguage": "markdown",
      "snippet": "---\nname: audit-mise-en-ligne\ndescription: Vérifie TypeScript, le build de production et les pages clés dans le navigateur avant mise en ligne. Ne pas utiliser pour écrire des tests unitaires.\n---\n\n# Protocole de Contrôle Avant Mise en Ligne\n\n1. Exécuter `pnpm typecheck` et `pnpm build` avec 0 erreur.\n2. Lancer `scripts/check-bundle.mjs` pour contrôler la taille des fichiers.\n3. Ouvrir l'aperçu local et vérifier l'affichage ordinateur et mobile via `/browser`.",
      "docUrl": "https://antigravity.google/docs/skills"
    },
    {
      "id": "hooks",
      "index": "SYS-03",
      "name": "Lifecycle Hooks",
      "shortLabel": "Garde-Fous Déterministes",
      "analogy": "Un disjoncteur automatique qui vérifie avant et après chaque action",
      "role": "Scripts ou commandes shell déclenchés de façon garantie à des moments précis de la boucle d’exécution d’Antigravity.",
      "surfaces": [
        "App 2.0",
        "IDE",
        "CLI"
      ],
      "location": ".agents/hooks.json · ~/.gemini/config/hooks.json",
      "whenToUse": "Choisissez un Hook dès qu’un contrôle doit s’exécuter à 100% sans exception : bloquer une commande dangereuse ou formater un fichier juste après écriture.",
      "notFor": "Des recommandations subjectives qui demandent du discernement — utilisez une Règle.",
      "keyFacts": [
        "Six événements gérés : SessionStart, PreToolUse, PostToolUse, PreInvocation, PostInvocation et Stop.",
        "Ciblez précisément un outil grâce à `matcher` (par exemple `run_command` ou les outils d’édition).",
        "Inspectez tous les hooks actifs depuis la CLI avec la commande `/hooks`.",
        "Désactivez temporairement un hook via `\"enabled\": false` sans effacer sa configuration."
      ],
      "snippetFilename": ".agents/hooks.json",
      "snippetLanguage": "json",
      "snippet": "{\n  \"garde-fou-commandes\": {\n    \"PreToolUse\": [\n      {\n        \"matcher\": \"run_command\",\n        \"hooks\": [\n          {\n            \"type\": \"command\",\n            \"command\": \"./scripts/safety-check.sh\",\n            \"timeout\": 10\n          }\n        ]\n      }\n    ]\n  },\n  \"formatage-auto\": {\n    \"PostToolUse\": [\n      {\n        \"matcher\": \"edit_file\",\n        \"hooks\": [\n          { \"type\": \"command\", \"command\": \"pnpm prettier --write\", \"timeout\": 15 }\n        ]\n      }\n    ]\n  }\n}",
      "docUrl": "https://antigravity.google/docs/hooks"
    },
    {
      "id": "plugins",
      "index": "SYS-04",
      "name": "Plugins & Marketplace",
      "shortLabel": "Boîtes à Outils Versionnées",
      "analogy": "Une valise prête à l’emploi regroupant tous les outils d’un métier",
      "role": "Paquets uniques réunissant Skills, serveurs MCP, Sous-agents personnalisés, Règles et Hooks en une seule installation.",
      "surfaces": [
        "App 2.0",
        "IDE",
        "CLI"
      ],
      "location": ".agents/plugins/ · ~/.gemini/config/plugins/ · Marketplace",
      "whenToUse": "Choisissez un Plugin pour installer une intégration partenaire (Figma, Supabase, Stripe, Notion) ou partager votre propre boîte à outils.",
      "notFor": "Un petit ajustement isolé qui ne concerne qu’un seul projet personnel.",
      "keyFacts": [
        "Un plugin peut embarquer ensemble les 5 briques : Skills, MCP, Agents personnalisés, Règles et Hooks.",
        "Installation en un clic dans le Marketplace ou via `/plugin install <nom>@antigravity-plugins-official`.",
        "Validez vos propres plugins localement avec `agy plugin validate`.",
        "Lancez directement un agent fourni par un plugin avec `agy --agent <nom-agent>`."
      ],
      "snippetFilename": "terminal // CLI agy",
      "snippetLanguage": "bash",
      "snippet": "# Installer un plugin partenaire ou local\n/plugin install supabase@antigravity-plugins-partners\n/plugin install ./mon-plugin-vol\n\n# Valider votre manifeste de plugin avant partage\nagy plugin validate ./mon-plugin-vol\n\n# Démarrer une session avec un agent spécialisé d'un plugin\nagy agents\nagy --agent auditeur-securite",
      "docUrl": "https://antigravity.google/docs/plugins"
    },
    {
      "id": "mcp",
      "index": "SYS-05",
      "name": "MCP & MCP Apps",
      "shortLabel": "Outils Vivants + Vues ui://",
      "analogy": "La prise USB universelle qui connecte l’agent à vos vrais outils",
      "role": "Protocole standard (Model Context Protocol) reliant Antigravity à vos bases de données, API, services cloud et panneaux HTML interactifs `ui://`.",
      "surfaces": [
        "App 2.0",
        "IDE",
        "CLI"
      ],
      "location": "~/.gemini/config/mcp_config.json · /mcp · agy mcp",
      "whenToUse": "Choisissez MCP pour donner accès à des données vivantes (schéma SQL, tickets, calendrier) — ajoutez une MCP App quand une interface graphique aide l’humain.",
      "notFor": "De simples instructions textuelles déjà très bien couvertes par un Skill.",
      "keyFacts": [
        "Prend en charge les serveurs locaux `stdio` et distants Streamable HTTP avec OAuth 2.0 ou en-têtes API.",
        "Les MCP Apps associent un outil à une vue HTML `ui://` affichée dans le chat ou dans le panneau latéral.",
        "Sur la CLI (sans fenêtre graphique), les mêmes outils fonctionnent automatiquement via leur sortie texte.",
        "Pilotez connexions et authentifications OAuth avec `/mcp` ou `agy mcp add`."
      ],
      "snippetFilename": "terminal // agy mcp",
      "snippetLanguage": "bash",
      "snippet": "# Ajouter un serveur MCP local stdio\nagy mcp add -e GITHUB_PERSONAL_ACCESS_TOKEN=ghp_xxx github \\\n  -- npx -y @modelcontextprotocol/server-github\n\n# Ajouter un serveur MCP distant en Streamable HTTP\nagy mcp add --type http \\\n  -H \"Authorization: Bearer VOTRE_JETON\" \\\n  telemetry-api https://api.example.com/mcp/\n\n# Lister les serveurs MCP connectés et leur état\nagy mcp list",
      "docUrl": "https://antigravity.google/docs/mcp"
    },
    {
      "id": "swarms",
      "index": "SYS-06",
      "name": "Sous-agents, Essaims & SDK",
      "shortLabel": "Orchestration en Parallèle",
      "analogy": "Une équipe de spécialistes travaillant en même temps sans se gêner",
      "role": "Délègue les recherches longues, les grosses migrations ou les vérifications à des agents parallèles en espaces isolés ou à des scripts Python.",
      "surfaces": [
        "App 2.0",
        "CLI",
        "SDK Python"
      ],
      "location": "/teamwork · run_workflow · pip install google-antigravity",
      "whenToUse": "Choisissez Sous-agents/Essaims quand un projet se découpe en tâches indépendantes ; choisissez le SDK Python pour automatiser en CI.",
      "notFor": "Une modification rapide sur un seul fichier où un agent unique va plus vite.",
      "keyFacts": [
        "Les sous-agents tournent en arrière-plan et notifient automatiquement l’agent principal dès qu’ils ont fini.",
        "Les espaces isolés `share` / `branch` laissent plusieurs agents modifier et compiler sans conflit.",
        "Le SDK Python expose `Agent`, `LocalAgentConfig`, `CapabilitiesConfig`, `response.thoughts` et `response.tool_calls`.",
        "Le SDK démarre en lecture seule tant que vous n’accordez pas explicitement les droits d’écriture."
      ],
      "snippetFilename": "eval_harness.py // SDK Python",
      "snippetLanguage": "python",
      "snippet": "import asyncio\nfrom google.antigravity import Agent, LocalAgentConfig, CapabilitiesConfig\n\nasync def main():\n    config = LocalAgentConfig(\n        system_instructions=\"Audite les composants TypeScript pour détecter les problèmes d'accessibilité.\",\n        capabilities=CapabilitiesConfig(),\n    )\n    async with Agent(config) as agent:\n        response = await agent.chat(\"Inspecte src/components et liste les contrastes insuffisants.\")\n        async for call in response.tool_calls:\n            print(f\"[OUTIL] {call.name} -> {call.args}\")\n        async for token in response:\n            print(token, end=\"\", flush=True)\n\nasyncio.run(main())",
      "docUrl": "https://github.com/google-antigravity/antigravity-sdk-python"
    },
    {
      "id": "browser",
      "index": "SYS-07",
      "name": "Automatisation Navigateur",
      "shortLabel": "Tests Visuels & Actions Web",
      "analogy": "Les yeux et les mains de l’agent pour vérifier son site comme un humain",
      "role": "Sous-agent navigateur qui ouvre vos pages réelles, clique, remplit des formulaires, lit la console/réseau et capture des preuves visuelles.",
      "surfaces": [
        "App 2.0",
        "IDE"
      ],
      "location": "Navigateur intégré App 2.0 · IDE /browser (Chrome DevTools MCP)",
      "whenToUse": "Utilisez le navigateur pour tester visuellement un site local, vérifier le rendu mobile/sombre ou automatiser un parcours web interactif.",
      "notFor": "Lire une page de documentation statique où une simple recherche web suffit.",
      "keyFacts": [
        "Antigravity App (v2.30+) embarque un navigateur intégré sans configuration, avec onglets parallèles et reprise de connexion.",
        "Antigravity IDE pilote votre Google Chrome local (v144+) via Chrome DevTools MCP dès que vous tapez `/browser`.",
        "Inspecte erreurs console, requêtes réseau échouées, audits Lighthouse, captures et vidéos WebM.",
        "Encadré par une liste blanche de domaines et une politique d’exécution JavaScript dédiée."
      ],
      "snippetFilename": "chat // mission /browser",
      "snippetLanguage": "text",
      "snippet": "/browser Ouvre http://localhost:4173 et effectue un contrôle complet :\n1. Vérifie l'accueil, /start, /showcase, /learn et /builds avec 0 erreur console.\n2. Active le mode sombre Graphite et contrôle les contrastes des planches.\n3. Ouvre l'Index de Vol (⌘K), tape \"MCP\" et vérifie la navigation clavier.\n4. Enregistre des captures écran sur ordinateur et mobile.",
      "docUrl": "https://antigravity.google/docs/ide/browser"
    },
    {
      "id": "sidecars",
      "index": "SYS-08",
      "name": "Sidecars & Planification",
      "shortLabel": "Tâches de Fond Autonomes",
      "analogy": "Un pilote automatique qui se réveille à heure fixe",
      "role": "Processus de fond supervisés et tâches cron récurrentes pilotés automatiquement par l’application Antigravity.",
      "surfaces": [
        "App 2.0"
      ],
      "location": "~/.gemini/config/sidecars/<id>/sidecar.json · /schedule",
      "whenToUse": "Choisissez les Sidecars & `/schedule` pour les résumés matinaux, surveillances périodiques ou traitements automatiques réguliers.",
      "notFor": "Une session interactive ponctuelle lancée manuellement dans le chat.",
      "keyFacts": [
        "Accepte une commande personnalisée (`command`) ou le planificateur intégré (`builtin: \"schedule\"`).",
        "Déclenche des conversations autonomes via `agentapi new-conversation` sur un horaire cron standard.",
        "Redémarrage supervisé configurable (`always` | `on-failure` | `never`).",
        "Activation explicite et sécurisée dans `~/.gemini/config/config.json` avec choix du `projectId`."
      ],
      "snippetFilename": "~/.gemini/config/sidecars/briefing-matin/sidecar.json",
      "snippetLanguage": "json",
      "snippet": "{\n  \"display_name\": \"Briefing Matinal PR & CI\",\n  \"description\": \"Synthèse chaque matin de semaine à 08h00 des revues entrantes.\",\n  \"builtin\": \"schedule\",\n  \"args\": [\n    \"0 8 * * 1-5\",\n    \"agentapi\",\n    \"new-conversation\",\n    \"Résume les pull requests en attente et les pipelines CI en échec.\"\n  ],\n  \"restart_policy\": \"always\"\n}",
      "docUrl": "https://antigravity.google/docs/sidecars"
    }
  ],
  "instrumentMissions": [
    {
      "id": "mission-rules",
      "label": "Imposer des conventions durables à tout un projet",
      "detail": "Faire en sorte que l'agent respecte toujours votre langue, votre style et vos contraintes.",
      "recommendedSurface": "App 2.0 / IDE / CLI",
      "recommendedPrimitives": [
        "AGENTS.md",
        ".agents/rules/*.md (glob / model_decision)"
      ],
      "starterCommand": "Créer AGENTS.md + .agents/rules/standards.md",
      "rationale": "Les Règles injectent automatiquement vos standards à chaque tour (ou sur certains types de fichiers) sans avoir à les répéter dans vos prompts.",
      "targetSystemId": "rules"
    },
    {
      "id": "mission-workflow",
      "label": "Enseigner une méthode complète réutilisable",
      "detail": "Donner à l'agent un mode opératoire détaillé avec documentation et scripts d'aide.",
      "recommendedSurface": "App 2.0 / IDE / CLI",
      "recommendedPrimitives": [
        "Skills (SKILL.md)",
        "references/ + scripts/"
      ],
      "starterCommand": ".agents/skills/<nom>/SKILL.md",
      "rationale": "Les Skills utilisent la divulgation progressive : seuls leur nom et résumé pèsent en mémoire, le guide complet n'est lu qu'au besoin.",
      "targetSystemId": "skills"
    },
    {
      "id": "mission-gate",
      "label": "Bloquer les commandes risquées ou formater automatiquement après édition",
      "detail": "Mettre en place des garde-fous techniques infaillibles autour des actions de l’agent.",
      "recommendedSurface": "App 2.0 / IDE / CLI",
      "recommendedPrimitives": [
        "Lifecycle Hooks (PreToolUse / PostToolUse)"
      ],
      "starterCommand": ".agents/hooks.json  →  contrôler avec /hooks",
      "rationale": "Les Hooks exécutent de vrais scripts shell avant ou après un outil : le contrôle est garanti mécaniquement à 100%.",
      "targetSystemId": "hooks"
    },
    {
      "id": "mission-external",
      "label": "Connecter une base de données, une API ou un panneau interactif",
      "detail": "Donner accès à des données en direct et afficher une vue graphique dans le chat.",
      "recommendedSurface": "App 2.0 (ui://) & CLI (sortie texte)",
      "recommendedPrimitives": [
        "Serveur MCP",
        "MCP Apps (ui://)",
        "Plugin"
      ],
      "starterCommand": "agy mcp add <nom> -- <commande>",
      "rationale": "MCP fournit des outils structurés ; ajouter une ressource ui:// transforme le résultat en tableau de bord interactif dans l'App.",
      "targetSystemId": "mcp"
    },
    {
      "id": "mission-qa",
      "label": "Vérifier visuellement mon site dans un vrai navigateur",
      "detail": "Tester clics, mode sombre, erreurs console et affichage mobile automatiquement.",
      "recommendedSurface": "Navigateur intégré App 2.0 ou IDE /browser",
      "recommendedPrimitives": [
        "Sous-agent Navigateur",
        "Chrome DevTools MCP"
      ],
      "starterCommand": "/browser Vérifie http://localhost:4173 sur ordinateur et mobile",
      "rationale": "L'agent contrôle un vrai navigateur et observe le rendu réel au lieu de deviner à partir du code HTML brut.",
      "targetSystemId": "browser"
    },
    {
      "id": "mission-parallel",
      "label": "Paralléliser un gros chantier ou piloter des agents en Python",
      "detail": "Faire travailler plusieurs agents en même temps ou intégrer Antigravity en CI.",
      "recommendedSurface": "Essaims App 2.0 / SDK Python",
      "recommendedPrimitives": [
        "/teamwork",
        "Espaces isolés share",
        "SDK google-antigravity"
      ],
      "starterCommand": "/teamwork  ou  pip install google-antigravity",
      "rationale": "Les espaces isolés suppriment les conflits entre agents parallèles, tandis que le SDK Python apporte le streaming typé à vos scripts.",
      "targetSystemId": "swarms"
    },
    {
      "id": "mission-cron",
      "label": "Lancer un résumé ou une veille automatique à heure fixe",
      "detail": "Réveiller un agent chaque matin ou faire tourner un observateur en tâche de fond.",
      "recommendedSurface": "Antigravity 2.0 (Application)",
      "recommendedPrimitives": [
        "Sidecars (sidecar.json)",
        "/schedule"
      ],
      "starterCommand": "/schedule \"0 8 * * 1-5\"  ou  sidecar.json",
      "rationale": "Les Sidecars tournent sous la supervision directe d'Antigravity avec politique de redémarrage et déclenchement cron.",
      "targetSystemId": "sidecars"
    }
  ],
  "simulatorScenarios": [
    {
      "id": "sim-grill-plan",
      "code": "VOL-01",
      "title": "Cadrage Guidé → Site Complet",
      "command": "/grill-me",
      "surface": "App 2.0",
      "prompt": "/grill-me Je veux créer un site vitrine sur Google Antigravity avec un design manuel de vol NASA 1975 et un parcours débutant.",
      "summary": "Clarifie les objectifs, le design, les démos et l'architecture une question à la fois avant d'écrire la première ligne de code.",
      "resultStats": {
        "filesTouched": "30 FICHIERS",
        "toolsRun": "19 APPELS",
        "elapsed": "04m 18s"
      },
      "events": [
        {
          "id": "e1",
          "timestamp": "T+00.2s",
          "kind": "prompt",
          "label": "COMMANDE UTILISATEUR",
          "payload": "/grill-me Construire une vitrine Google Antigravity avec parcours débutant et esthétique NASA 1975.",
          "status": "OK"
        },
        {
          "id": "e2",
          "timestamp": "T+01.1s",
          "kind": "thought",
          "label": "ARBRE DE DÉCISIONS",
          "payload": "Inspection du dossier vide et du guide Antigravity. Résolution dans l'ordre : public → pages → visuels → stack technique.",
          "status": "OK"
        },
        {
          "id": "e3",
          "timestamp": "T+04.8s",
          "kind": "tool",
          "label": "SKILLS & DOCS",
          "payload": "read_file(modern-web-guidance/SKILL.md) · récupération des docs officielles antigravity.google/*.md.",
          "status": "OK"
        },
        {
          "id": "e4",
          "timestamp": "T+09.4s",
          "kind": "artifact",
          "label": "ARTEFACT PLAN DE VOL",
          "payload": "Création de design_blueprint.md avec carte des routes, jetons light-dark() et plan de test → Approuvé.",
          "status": "VÉRIFIÉ"
        },
        {
          "id": "e5",
          "timestamp": "T+18.6s",
          "kind": "tool",
          "label": "CONSTRUCTION & BUILD",
          "payload": "pnpm install (Vite 6 + React 19 + TS + Tailwind v4) → planches en direct + journaux Markdown → tsc PASS.",
          "status": "OK"
        },
        {
          "id": "e6",
          "timestamp": "T+24.0s",
          "kind": "output",
          "label": "VOL CERTIFIÉ",
          "payload": "Build dist/ compilé sans erreur. Aperçu en ligne sur localhost:4173 avec 0 erreur console en mode Archive et Graphite.",
          "status": "VÉRIFIÉ"
        }
      ]
    },
    {
      "id": "sim-browser-qa",
      "code": "VOL-02",
      "title": "Contrôle Visuel Navigateur",
      "command": "/browser",
      "surface": "IDE",
      "prompt": "/browser Inspecte http://localhost:4173 sur ordinateur et mobile, teste le mode sombre, la fenêtre ⌘K et confirme 0 erreur console.",
      "summary": "Délègue la recette complète au sous-agent navigateur qui clique, vérifie la console et capture de vraies preuves écran.",
      "resultStats": {
        "filesTouched": "01 CORRECTIF",
        "toolsRun": "11 APPELS",
        "elapsed": "01m 12s"
      },
      "events": [
        {
          "id": "b1",
          "timestamp": "T+00.3s",
          "kind": "prompt",
          "label": "COMMANDE UTILISATEUR",
          "payload": "/browser Audite toutes les routes, le mode sombre, la modale <dialog> et les grilles mobiles.",
          "status": "OK"
        },
        {
          "id": "b2",
          "timestamp": "T+01.4s",
          "kind": "subagent",
          "label": "SOUS-AGENT NAVIGATEUR",
          "payload": "invoke_subagent(type=\"browser\", role=\"Inspecteur QA Visuel\") → connecté en 1440×900.",
          "status": "ACTIF"
        },
        {
          "id": "b3",
          "timestamp": "T+06.2s",
          "kind": "tool",
          "label": "PARCOURS & THÈMES",
          "payload": "Visite de /, /start, /showcase, /learn, /builds. Bascule GRAPHITE & 0.00G. Synchro meta color-scheme confirmée.",
          "status": "OK"
        },
        {
          "id": "b4",
          "timestamp": "T+11.5s",
          "kind": "tool",
          "label": "CONSOLE & RÉSEAU",
          "payload": "Erreurs console : 0 · Requêtes en échec : 0 · Débordement à 390px : 0px · Fermeture Échap modale : PASS.",
          "status": "VÉRIFIÉ"
        },
        {
          "id": "b5",
          "timestamp": "T+15.0s",
          "kind": "output",
          "label": "RAPPORT QA SIGNÉ",
          "payload": "Toutes les pages et les 10 planches interactives validées visuellement avec captures archivées.",
          "status": "VÉRIFIÉ"
        }
      ]
    },
    {
      "id": "sim-swarm",
      "code": "VOL-03",
      "title": "Essaim Multi-Agents Parallèle",
      "command": "/teamwork",
      "surface": "App 2.0",
      "prompt": "/teamwork Migre 12 modules API vers une validation stricte avec 3 agents en parallèle et un vérificateur de tests dédié.",
      "summary": "Répartit une refonte sur des copies isolées pour éditer et compiler en parallèle pendant qu’un vérificateur contrôle chaque lot.",
      "resultStats": {
        "filesTouched": "36 FICHIERS",
        "toolsRun": "42 APPELS",
        "elapsed": "03m 04s"
      },
      "events": [
        {
          "id": "s1",
          "timestamp": "T+00.2s",
          "kind": "prompt",
          "label": "COMMANDE UTILISATEUR",
          "payload": "/teamwork Migrer 12 modules REST vers des schémas stricts en parallèle avec tests automatiques.",
          "status": "OK"
        },
        {
          "id": "s2",
          "timestamp": "T+02.0s",
          "kind": "thought",
          "label": "DÉCOUPAGE PAR LOTS",
          "payload": "3 lots disjoints : auth/* (4), facturation/* (4), télémétrie/* (4) + 1 agent vérificateur dédié.",
          "status": "OK"
        },
        {
          "id": "s3",
          "timestamp": "T+04.5s",
          "kind": "subagent",
          "label": "AGENTS PARALLÈLES ×3",
          "payload": "Lancement de worker-1, worker-2 et worker-3 dans workspace:\"share\" — zéro conflit de build.",
          "status": "ACTIF"
        },
        {
          "id": "s4",
          "timestamp": "T+14.8s",
          "kind": "subagent",
          "label": "AGENT VÉRIFICATEUR",
          "payload": "tsc --noEmit + 148 tests exécutés. 1 cas limite détecté dans webhooks.ts → corrigé immédiatement.",
          "status": "OK"
        },
        {
          "id": "s5",
          "timestamp": "T+19.2s",
          "kind": "output",
          "label": "ESSAIM INTÉGRÉ",
          "payload": "Les 3 branches validées sont fusionnées proprement. 148/148 tests verts, 0 erreur de typage.",
          "status": "VÉRIFIÉ"
        }
      ]
    },
    {
      "id": "sim-mcp-app",
      "code": "VOL-04",
      "title": "MCP App Interactive (ui://)",
      "command": "/mcp",
      "surface": "App 2.0",
      "prompt": "Construis un serveur MCP avec une vue interactive ui:// de schéma SQL et valide-le comme plugin Antigravity portable.",
      "summary": "Relie un serveur MCP local à une ressource HTML ui:// pour afficher des tableaux de bord interactifs directement dans le chat.",
      "resultStats": {
        "filesTouched": "09 FICHIERS",
        "toolsRun": "14 APPELS",
        "elapsed": "02m 41s"
      },
      "events": [
        {
          "id": "m1",
          "timestamp": "T+00.3s",
          "kind": "prompt",
          "label": "DEMANDE DE BUILD",
          "payload": "Créer une MCP App exposant inspect_schema et explain_query avec graphe interactif ui://.",
          "status": "OK"
        },
        {
          "id": "m2",
          "timestamp": "T+01.9s",
          "kind": "tool",
          "label": "ACTIVATION SKILL",
          "payload": "Lecture de mcp-app-development SKILL.md → contrat ui:// et pont de thème vérifiés.",
          "status": "OK"
        },
        {
          "id": "m3",
          "timestamp": "T+08.4s",
          "kind": "tool",
          "label": "SERVEUR + VUE UI",
          "payload": "Création de src/server.ts (stdio JSON-RPC) + vue ui://workbench avec sortie texte pour la CLI.",
          "status": "OK"
        },
        {
          "id": "m4",
          "timestamp": "T+12.7s",
          "kind": "tool",
          "label": "VALIDATION PLUGIN",
          "payload": "agy plugin validate ./schema-mcp-plugin → manifeste OK, 2 outils, 1 ressource ui://, 0 alerte.",
          "status": "VÉRIFIÉ"
        },
        {
          "id": "m5",
          "timestamp": "T+14.1s",
          "kind": "output",
          "label": "APP CONNECTÉE",
          "payload": "Connectée via /mcp. L'interrogation d'un schéma ouvre désormais un graphe interactif dans le panneau latéral.",
          "status": "VÉRIFIÉ"
        }
      ]
    },
    {
      "id": "sim-python-sdk",
      "code": "VOL-05",
      "title": "Pipeline SDK Python Asynchrone",
      "command": "google-antigravity",
      "surface": "SDK Python",
      "prompt": "Lance un banc d'audit headless en SDK Python sur 5 dépôts en enregistrant les pensées et appels d'outils en JSONL.",
      "summary": "Embarque le moteur Antigravity directement dans Python via `Agent(LocalAgentConfig(...))` avec permissions explicites.",
      "resultStats": {
        "filesTouched": "03 FICHIERS",
        "toolsRun": "08 APPELS",
        "elapsed": "00m 54s"
      },
      "events": [
        {
          "id": "p1",
          "timestamp": "T+00.1s",
          "kind": "prompt",
          "label": "PIPELINE PYTHON",
          "payload": "async with Agent(LocalAgentConfig(capabilities=CapabilitiesConfig())) as agent:",
          "status": "OK"
        },
        {
          "id": "p2",
          "timestamp": "T+00.9s",
          "kind": "thought",
          "label": "RESPONSE.THOUGHTS",
          "payload": "[Réflexion] Analyse des manifestes à la recherche de dépendances vulnérables ou APIs obsolètes…",
          "status": "OK"
        },
        {
          "id": "p3",
          "timestamp": "T+03.6s",
          "kind": "tool",
          "label": "RESPONSE.TOOL_CALLS",
          "payload": "[Outil] read_file(\"package.json\") · [Outil] run_command(\"pnpm audit --json\")",
          "status": "OK"
        },
        {
          "id": "p4",
          "timestamp": "T+07.2s",
          "kind": "artifact",
          "label": "EXPORT TÉLÉMÉTRIE",
          "payload": "1 420 tokens + 8 événements ToolCall typés enregistrés dans artifacts/eval-trace.jsonl.",
          "status": "VÉRIFIÉ"
        },
        {
          "id": "p5",
          "timestamp": "T+08.0s",
          "kind": "output",
          "label": "CODE SORTIE 0",
          "payload": "Fermeture asynchrone propre. Prêt pour GitHub Actions ou vos traitements locaux sur GPU.",
          "status": "VÉRIFIÉ"
        }
      ]
    }
  ],
  "onboarding": {
    "chatVsAgent": [
      {
        "step": "01",
        "label": "Démarrer le projet",
        "classicChat": "Le chat génère des blocs de code dans sa fenêtre. Vous devez créer chaque dossier et copier-coller chaque fichier à la main.",
        "antigravity": "Antigravity crée directement les dossiers, écrit tous les fichiers dans votre espace et installe les outils nécessaires."
      },
      {
        "step": "02",
        "label": "Clarifier votre idée",
        "classicChat": "Si votre demande est un peu floue, le chat devine au hasard et produit souvent quelque chose qui ne correspond pas à votre besoin.",
        "antigravity": "Avec /grill-me ou /plan, l'agent vous pose des questions simples une par une, résume un plan clair et attend votre feu vert."
      },
      {
        "step": "03",
        "label": "Tester que ça marche",
        "classicChat": "Vous devez lancer le site vous-même, tomber sur une erreur incompréhensible, la copier dans le chat et recommencer 10 fois.",
        "antigravity": "Antigravity compile le projet, ouvre votre site dans un vrai navigateur (/browser), repère les erreurs console et les corrige tout seul."
      },
      {
        "step": "04",
        "label": "Se souvenir de vos préférences",
        "classicChat": "À chaque nouvelle conversation, il faut réexpliquer votre langue, votre style et vos règles depuis zéro.",
        "antigravity": "Vos Règles (AGENTS.md) et Skills (SKILL.md) restent mémorisés dans votre projet et s'appliquent automatiquement."
      }
    ],
    "profiles": [
      {
        "id": "non-coder",
        "badge": "PROFIL 01",
        "title": "Je débute totalement (aucune expérience en code)",
        "description": "Je veux discuter en français normal, voir le résultat visuellement et éviter les écrans noirs intimidants.",
        "recommendedSurface": "Antigravity 2.0 (Application Bureau)",
        "why": [
          "Interface visuelle claire centrée sur la conversation : aucun éditeur de code compliqué à maîtriser.",
          "Navigateur intégré directement à côté du chat pour voir votre site prendre vie en direct.",
          "Contrôles de sécurité simples : l'agent vous demande confirmation avant toute action sensible."
        ],
        "firstAction": "Ouvrez un dossier vide dans Antigravity 2.0 et commencez votre phrase par /grill-me."
      },
      {
        "id": "curious-maker",
        "badge": "PROFIL 02",
        "title": "Je bricole un peu / j’utilise déjà VS Code",
        "description": "Je veux apprendre en regardant le code généré, pouvoir retoucher une ligne moi-même et comprendre ce que fait l'agent.",
        "recommendedSurface": "Antigravity IDE",
        "why": [
          "Retrouvez vos repères d'éditeur de code avec des aperçus rouge/vert très lisibles de chaque modification.",
          "Mode Tab pour compléter vos lignes plus vite + panneau latéral Agent pour les gros chantiers.",
          "Tapez /browser dans le panneau pour tester votre site dans votre propre Chrome local."
        ],
        "firstAction": "Ouvrez votre dossier projet dans Antigravity IDE et lancez un /plan dans le panneau Agent."
      },
      {
        "id": "terminal-fan",
        "badge": "PROFIL 03",
        "title": "J’aime la rapidité du terminal",
        "description": "Je travaille souvent en ligne de commande ou sur serveur distant et je veux un assistant léger et instantané.",
        "recommendedSurface": "Antigravity CLI (agy)",
        "why": [
          "Se lance en une seconde avec la commande `agy` directement depuis votre dossier.",
          "Commandes intégrées très pratiques : `/mcp`, `/plugin`, `/hooks` et `/agents`.",
          "Partage exactement les mêmes plugins et règles que l'application bureau."
        ],
        "firstAction": "Tapez `agy` dans votre dossier de travail puis `/help` pour découvrir les commandes."
      },
      {
        "id": "automator",
        "badge": "PROFIL 04",
        "title": "Je veux automatiser des scripts ou des analyses",
        "description": "Je veux intégrer un agent autonome dans des scripts Python ou des tâches récurrentes sans intervention manuelle.",
        "recommendedSurface": "SDK Python & Sidecars",
        "why": [
          "Le SDK `google-antigravity` s'installe avec `pip install google-antigravity` et démarre en lecture seule sécurisée.",
          "Permet d'écouter en direct les pensées et les appels d'outils de l'agent depuis Python.",
          "Les Sidecars et `/schedule` réveillent automatiquement un agent à heure fixe dans App 2.0."
        ],
        "firstAction": "Essayez `/schedule` dans App 2.0 ou inspectez l'extrait SDK Python dans la section Systèmes."
      }
    ],
    "promptProjects": [
      {
        "id": "portfolio",
        "label": "Un site portfolio personnel",
        "fragment": "créer un site vitrine personnel pour présenter mon parcours, mes projets et un moyen de me contacter",
        "tip": "Donner un objectif concret aide l'agent à structurer immédiatement les bonnes sections."
      },
      {
        "id": "reading-log",
        "label": "Un carnet de livres / films",
        "fragment": "créer une petite application web pour noter les livres et films que j’aime, avec filtres par genre et recherche rapide (sauvegardée en local dans le navigateur)",
        "tip": "Préciser \"sauvegardé en local\" évite d’avoir besoin d’un serveur ou d’une base de données compliquée."
      },
      {
        "id": "budget",
        "label": "Un tableau de suivi de budget",
        "fragment": "créer un outil clair pour suivre mes dépenses mensuelles par catégorie avec graphiques visuels et export CSV",
        "tip": "Mentionner les fonctionnalités clés (graphiques + export) donne un critère de réussite mesurable."
      },
      {
        "id": "mini-game",
        "label": "Un mini-jeu web de réflexe",
        "fragment": "créer un mini-jeu web fun et jouable au clavier ou sur téléphone avec score, chronomètre et records locaux",
        "tip": "Un mini-jeu est l’un des meilleurs premiers tests pour voir la puissance créative d’Antigravity."
      },
      {
        "id": "extension",
        "label": "Une petite extension Chrome",
        "fragment": "créer une extension Chrome simple (Manifest V3) qui affiche un bloc-notes rapide dans le panneau latéral du navigateur",
        "tip": "Antigravity dispose d'un skill spécialisé pour construire des extensions Chrome propres dès le premier essai."
      }
    ],
    "promptStyles": [
      {
        "id": "clean-light",
        "label": "Épuré & lumineux",
        "fragment": "avec un design très lisible, aéré, clair par défaut et un mode sombre en option",
        "tip": "Préciser la lisibilité évite les interfaces surchargées."
      },
      {
        "id": "modern-dark",
        "label": "Moderne sombre",
        "fragment": "avec une ambiance sombre élégante, des contrastes nets et une belle typographie moderne",
        "tip": "Indiquer l'ambiance visuelle évite d'obtenir un thème générique."
      },
      {
        "id": "playful",
        "label": "Coloré & chaleureux",
        "fragment": "avec une esthétique chaleureuse, des touches de couleurs vives et des micro-animations douces",
        "tip": "Un adjectif précis guide immédiatement les couleurs et les boutons."
      },
      {
        "id": "flight-manual",
        "label": "Manuel technique NASA",
        "fragment": "dans un style manuel technique 1975 avec grille fine, badges numérotés et typographie monospace soignée",
        "tip": "Les références d'esthétique concrètes produisent les rendus les plus mémorables."
      }
    ],
    "promptGuidance": [
      {
        "id": "grill-me",
        "label": "Guide-moi pas à pas (/grill-me) — Recommandé",
        "fragment": "/grill-me",
        "tip": "/grill-me demande à l'agent de vous interviewer une question simple à la fois avant de toucher au code."
      },
      {
        "id": "plan",
        "label": "Montre-moi un plan d’abord (/plan)",
        "fragment": "/plan",
        "tip": "/plan rédige une feuille de route lisible que vous validez avant que l'agent ne lance la construction."
      },
      {
        "id": "build-verify",
        "label": "Construis et vérifie dans le navigateur (/browser)",
        "fragment": "",
        "tip": "Demander une vérification /browser à la fin force l'agent à ouvrir son site et corriger les bugs visuels."
      }
    ],
    "glossary": [
      {
        "id": "j-skill",
        "term": "Skill (SKILL.md)",
        "code": "RECETTE",
        "analogy": "Une fiche recette dans un classeur",
        "plainExplanation": "Au lieu de répéter un long mode d'emploi à chaque conversation, vous rangez la méthode dans un dossier Skill. L'agent ne la lit que lorsqu'il en a besoin.",
        "example": "Exemple : le skill « chrome-extensions » explique étape par étape comment créer une extension Chrome fiable.",
        "systemId": "skills"
      },
      {
        "id": "j-rule",
        "term": "Règle (AGENTS.md)",
        "code": "RÈGLEMENT",
        "analogy": "Le règlement intérieur permanent",
        "plainExplanation": "Un fichier texte tout simple où vous notez vos exigences permanentes. Antigravity le lit automatiquement sans que vous ayez à y penser.",
        "example": "Exemple : « Réponds toujours en français clair et explique les termes techniques simplement. »",
        "systemId": "rules"
      },
      {
        "id": "j-mcp",
        "term": "MCP (Model Context Protocol)",
        "code": "PRISE USB",
        "analogy": "Une prise USB universelle pour vos outils",
        "plainExplanation": "Un standard ouvert qui branche Antigravity à vos vrais logiciels : Notion, Figma, Supabase, Stripe, Google Drive ou une base de données locale.",
        "example": "Exemple : au lieu de copier votre schéma de table à la main, l'agent le lit en direct via MCP.",
        "systemId": "mcp"
      },
      {
        "id": "j-mcp-app",
        "term": "MCP App (ui://)",
        "code": "ÉCRAN LIVE",
        "analogy": "Un mini tableau de bord qui s’ouvre dans le chat",
        "plainExplanation": "Une extension de MCP qui permet à un outil d'afficher de vrais boutons, graphiques ou tableaux interactifs directement dans la fenêtre Antigravity.",
        "example": "Exemple : un explorateur visuel de base de données intégré dans le panneau latéral.",
        "systemId": "mcp"
      },
      {
        "id": "j-browser",
        "term": "Navigateur (/browser)",
        "code": "YEUX + MAINS",
        "analogy": "Les yeux et les mains de l’agent sur le web",
        "plainExplanation": "L'agent ouvre réellement votre site dans un navigateur, clique sur les boutons, teste la version mobile et lit les messages d'erreur cachés.",
        "example": "Exemple : vérifier que le mode sombre reste lisible et qu'aucun bouton ne déborde sur téléphone.",
        "systemId": "browser"
      },
      {
        "id": "j-subagent",
        "term": "Sous-agent & Essaim (/teamwork)",
        "code": "ÉQUIPE",
        "analogy": "Des spécialistes qui travaillent en parallèle",
        "plainExplanation": "Plutôt qu'un seul agent qui fait tout à la suite, Antigravity peut déléguer plusieurs tâches indépendantes en même temps puis assembler le résultat.",
        "example": "Exemple : un agent cherche la doc, deux autres construisent deux pages, un dernier vérifie les tests.",
        "systemId": "swarms"
      },
      {
        "id": "j-hook",
        "term": "Lifecycle Hook (hooks.json)",
        "code": "GARDE-FOU",
        "analogy": "Un disjoncteur de sécurité automatique",
        "plainExplanation": "Une petite vérification automatique qui s'exécute mécaniquement avant ou après une action de l'agent — impossible à oublier.",
        "example": "Exemple : bloquer toute commande dangereuse ou reformater automatiquement chaque fichier modifié.",
        "systemId": "hooks"
      },
      {
        "id": "j-sidecar",
        "term": "Sidecar & /schedule",
        "code": "RÉVEIL AUTO",
        "analogy": "Un pilote automatique à heure fixe",
        "plainExplanation": "Permet à Antigravity de lancer tout seul une mission récurrente (tous les matins, chaque lundi…) même quand vous ne tapez rien.",
        "example": "Exemple : préparer chaque matin à 8h un résumé clair de vos tâches ou projets en cours.",
        "systemId": "sidecars"
      }
    ],
    "quiz": [
      {
        "id": "q1",
        "question": "Vous avez une idée de site mais vous ne savez pas encore tout détailler. Quelle commande est idéale pour que l’agent vous guide question par question ?",
        "options": [
          {
            "id": "a",
            "label": "/grill-me",
            "correct": true,
            "feedback": "Exact ! /grill-me lance un entretien structuré une question à la fois (avec recommandation à chaque étape) pour clarifier votre projet sans stress."
          },
          {
            "id": "b",
            "label": "/hooks",
            "correct": false,
            "feedback": "Presque ! /hooks sert à inspecter les scripts garde-fous techniques. Pour être guidé question par question, utilisez /grill-me."
          },
          {
            "id": "c",
            "label": "/schedule",
            "correct": false,
            "feedback": "/schedule sert à programmer une tâche répétitive à heure fixe. Pour clarifier une idée dès le départ, choisissez /grill-me."
          }
        ]
      },
      {
        "id": "q2",
        "question": "Vous voulez qu’Antigravity réponde toujours en français et garde le même style visuel dans tout votre projet. Quel outil est fait pour ça ?",
        "options": [
          {
            "id": "a",
            "label": "Un serveur MCP distant",
            "correct": false,
            "feedback": "MCP sert à connecter des outils externes (bases de données, APIs). Pour des consignes permanentes de projet, utilisez une Règle (AGENTS.md)."
          },
          {
            "id": "b",
            "label": "Une Règle (AGENTS.md)",
            "correct": true,
            "feedback": "Parfait ! AGENTS.md est le règlement intérieur permanent de votre projet : Antigravity le suit automatiquement à chaque échange."
          },
          {
            "id": "c",
            "label": "Un Sidecar cron",
            "correct": false,
            "feedback": "Les Sidecars gèrent les tâches automatiques en arrière-plan. Vos consignes durables vont dans une Règle (AGENTS.md)."
          }
        ]
      },
      {
        "id": "q3",
        "question": "Votre site est construit ! Comment demander à Antigravity de vérifier lui-même que les boutons, le mode sombre et le mobile fonctionnent vraiment ?",
        "options": [
          {
            "id": "a",
            "label": "En lui demandant de deviner à partir du texte HTML",
            "correct": false,
            "feedback": "Pas besoin de deviner : Antigravity peut ouvrir le site dans un vrai navigateur pour le voir et cliquer dessus !"
          },
          {
            "id": "b",
            "label": "Avec le sous-agent Navigateur (/browser)",
            "correct": true,
            "feedback": "Bravo ! Le sous-agent navigateur ouvre la page réelle, teste les interactions, lit les erreurs console et confirme que tout fonctionne."
          },
          {
            "id": "c",
            "label": "En installant le SDK Python",
            "correct": false,
            "feedback": "Le SDK Python sert aux scripts automatisés. Pour tester visuellement un site web, /browser est l'outil direct."
          }
        ]
      }
    ],
    "checklist": [
      {
        "id": "chk-1",
        "step": "01",
        "title": "Créer un dossier vide dédié à votre essai",
        "detail": "Ex : MesProjets/mon-premier-vol — ainsi l’agent travaille dans un espace propre et isolé."
      },
      {
        "id": "chk-2",
        "step": "02",
        "title": "Ouvrir ce dossier dans Antigravity 2.0 (ou Antigravity IDE)",
        "detail": "Choisissez le mode d'autorisation par défaut : l'agent vous demandera votre avis avant les commandes importantes."
      },
      {
        "id": "chk-3",
        "step": "03",
        "title": "Coller le prompt fabriqué au Module 03 ci-dessus",
        "detail": "Répondez tranquillement aux questions proposées par l'agent, puis validez le plan qu'il vous résume."
      },
      {
        "id": "chk-4",
        "step": "04",
        "title": "Lancer la vérification visuelle avec /browser",
        "detail": "Demandez-lui d'ouvrir le site sur ordinateur et sur mobile pour contrôler qu'il n'y a aucune erreur."
      }
    ]
  },
  "builds": [
    {
      "meta": {
        "number": "01",
        "slug": "proof-of-flight",
        "title": "PROOF OF FLIGHT — Méta-Construction",
        "subtitle": "Comment cette vitrine indépendante Google Antigravity et son école Premier Vol ont été conçues à partir d'un dossier vide.",
        "date": "2026-12-11",
        "status": "VOL CERTIFIÉ",
        "category": "Apps Web & Extensions",
        "surfaces": [
          "App 2.0",
          "IDE"
        ],
        "capabilities": [
          "Skills",
          "Règles",
          "Navigateur",
          "WebGL / Canvas"
        ],
        "duration": "01 SESSION",
        "demoKind": "fullstack-schema-grid",
        "isTemplateSpecimen": false,
        "starterPrompt": "/grill-me Je veux créer un site sur Antigravity et toutes les choses cool qu'on peut construire avec, traduit en français et doté d'un super onboarding pour débutants."
      },
      "body": "## Objectif de la Mission\n\nConstruire une vitrine indépendante et claire autour de Google Antigravity qui *prouve* ce que la plateforme sait faire — non pas par des slogans creux, mais par des micro-démos interactives codées en direct, un parcours d'initiation sans jargon pour les débutants, et des journaux de vol reproductibles.\n\nCette fiche (`JOURNAL 01`) raconte exactement comment le site que vous explorez a été conçu.\n\n## Séquence de Vol\n\n1. **Entretien de Cadrage (`/grill-me`)** : Chaque décision a été tranchée une par une — structure multi-pages, catégories de la vitrine, direction visuelle Manuel de Vol NASA 1975 × Dieter Rams, visuels 100% live code avec emplacements média prêts à l'emploi, et formats Markdown + TypeScript.\n2. **Vérification Docs & Standards Web** : Consultation des skills `antigravity-guide` et `modern-web-guidance`, plus récupération des docs `.md` officielles sur `antigravity.google` afin que chaque commande CLI, schéma `hooks.json`, `sidecar.json` et extrait SDK Python soit rigoureusement exact.\n3. **Système Visuel & Parcours Premier Vol** : Palette CSS `light-dark()` synchronisée avec `<meta name=\"color-scheme\">` (blanc archive `#F4F3EE` et mode sombre Graphite Fumé), grille millimétrée suisse `1px`, accent Orange Aérospatial `#FF4D00`, et école d'initiation interactive `/start` avec constructeur de prompt sans jargon.\n4. **Recette en Direct dans le Navigateur** : Contrôle sur ordinateur et mobile, test du mode sombre, fermeture instantanée à la touche Échap de la fenêtre `<dialog>` (`⌘K`) et vérification `0 erreur console`.\n\n## Ajouter Vos Propres Projets\n\nPour documenter votre prochaine réalisation Antigravity ici, ajoutez un fichier `.md` dans `src/content/builds/` (par exemple `05-mon-projet.md`) en reprenant cet en-tête YAML.\n\n> Déposez n'importe quel fichier `.mp4`, `.webm` ou `.png` dans `public/media/` puis renseignez `mediaType` et `mediaSrc` dans l'en-tête pour remplacer automatiquement l'aperçu codé par votre propre vidéo ou capture.\n\n```yaml\n---\nnumber: \"05\"\nslug: \"mon-prochain-projet\"\ntitle: \"Mon Projet Antigravity\"\nsubtitle: \"Résumé en une phrase de ce que ce projet prouve.\"\ndate: \"2026-12-15\"\nstatus: \"VOL CERTIFIÉ\"\ncategory: \"Apps Web & Extensions\"\nsurfaces: [\"App 2.0\", \"CLI\"]\ncapabilities: [\"Skills\", \"MCP\"]\nduration: \"45 MIN\"\ndemoKind: \"telemetry-extension\"\nmediaType: \"video\"\nmediaSrc: \"/media/ma-demo.mp4\"\nmediaAlt: \"Capture vidéo de mon projet\"\nstarterPrompt: \"Le prompt exact qui a lancé ce projet...\"\n---\n```\n\n## Notes de Vérification\n\n- Typage TypeScript strict (`pnpm typecheck`) et compilation Vite (`pnpm build`) validés avec 0 erreur.\n- Inspection réelle sur navigateur validant toutes les pages, le mode sombre Graphite, la modale native `<dialog>`, le mode `ZERO-G` et l'affichage mobile."
    },
    {
      "meta": {
        "number": "02",
        "slug": "browser-qa-flight-recorder",
        "title": "Enregistreur de Recette Navigateur Autonome",
        "subtitle": "Spécimen modifiable : tester toutes les pages, vérifier 0 erreur console et archiver des preuves vidéo avec /browser.",
        "date": "2026-12-09",
        "status": "SPÉCIMEN DE TERRAIN",
        "category": "Navigateur & Automations",
        "surfaces": [
          "App 2.0",
          "IDE"
        ],
        "capabilities": [
          "Navigateur",
          "Sous-agents",
          "Règles"
        ],
        "duration": "14 MIN",
        "demoKind": "browser-qa-drone",
        "isTemplateSpecimen": true,
        "starterPrompt": "/browser Audite http://localhost:4173 sur ordinateur et mobile, teste chaque bouton interactif, vérifie 0 erreur console et capture des preuves visuelles."
      },
      "body": "## Présentation du Spécimen\n\n*Ceci est un exemple de journal fourni pour illustrer le format — remplacez-le quand vous voulez par l'un de vos projets en modifiant `src/content/builds/02-browser-qa-flight-recorder.md`.*\n\nPlutôt que d'écrire des scripts de test fragiles qui cassent à chaque changement visuel, Antigravity confie la vérification visuelle à son **Sous-agent Navigateur** : il ouvre votre vrai site, clique comme un utilisateur réel, lit les erreurs console/réseau et capture des preuves écran.\n\n## Architecture de Mission\n\n- **Liste Blanche Origines** : La liste blanche navigateur est restreinte à `localhost` et aux environnements de pré-production afin d'encadrer strictement chaque test.\n- **Double Balayage Écran** : Passage ordinateur (`1440×900`) et mobile (`390×844`) contrôlant les débordements horizontaux, le focus clavier et les contrastes en mode sombre.\n- **Télémétrie Consolidée** : Collecte des logs console, statuts HTTP et captures d'écran dans un rapport de contrôle structuré.\n\n## À Retenir\n\n```text\n/browser Ouvre http://localhost:4173, active le mode Graphite, ouvre l'Index de Vol ⌘K,\ntape \"MCP\", appuie sur Entrée et confirme la navigation vers la fiche MCP avec 0 erreur console.\n```\n\nAssocier un vrai navigateur à la boucle d'édition transforme la recette visuelle en réflexe automatique à la fin de chaque session."
    },
    {
      "meta": {
        "number": "03",
        "slug": "mcp-telemetry-workbench",
        "title": "MCP App Interactive Schéma & Télémétrie",
        "subtitle": "Spécimen modifiable : transformer un simple outil MCP texte en panneau graphique ui:// directement dans le chat.",
        "date": "2026-12-06",
        "status": "SPÉCIMEN DE TERRAIN",
        "category": "Plugins, Skills & MCP",
        "surfaces": [
          "App 2.0",
          "CLI"
        ],
        "capabilities": [
          "MCP",
          "MCP Apps",
          "Plugins",
          "Skills"
        ],
        "duration": "38 MIN",
        "demoKind": "mcp-app-inspector",
        "isTemplateSpecimen": true,
        "starterPrompt": "Utilise mcp-app-development pour créer un serveur MCP stdio exposant inspect_schema et explain_query reliés à une vue interactive ui:// en panneau latéral."
      },
      "body": "## Présentation du Spécimen\n\n*Spécimen de départ stocké dans `src/content/builds/03-mcp-telemetry-workbench.md` — personnalisez-le avec votre propre serveur MCP ou plugin.*\n\nUn outil MCP classique renvoie du texte ou du JSON au modèle. Une **MCP App** va plus loin : l'outil pointe vers une ressource HTML `ui://` servie par le même serveur MCP, ce qui permet à Antigravity App d'afficher une interface graphique interactive directement dans la conversation ou le panneau latéral, tandis que la CLI lit proprement la sortie texte.\n\n## Points Clés de Réalisation\n\n1. **Contrat Double Surface** : Chaque outil retourne un résumé texte exploitable par la CLI et l'agent, accompagné d'une URI `ui://workbench/schema` pour l'interface graphique.\n2. **Enregistrement Rapide** : Ajouté en une ligne via `agy mcp add` et vérifié en direct dans le gestionnaire `/mcp`.\n3. **Empaquetage Plugin** : Serveur MCP, skill d'optimisation SQL (`SKILL.md`) et règles lecture seule réunis dans un seul plugin validé par `agy plugin validate`.\n\n```bash\n# Enregistrer et contrôler le serveur MCP local\nagy mcp add schema-workbench -- node ./dist/server.js\nagy mcp list\n```\n\n## Pourquoi C'est Puissant\n\nVous ne quittez plus la conversation pour consulter un schéma de base de données, un plan de requête ou un tableau de bord : l'agent fait apparaître l'instrument exact dont vous avez besoin au bon moment."
    },
    {
      "meta": {
        "number": "04",
        "slug": "local-gpu-hyperframes-pipeline",
        "title": "Pipeline Vidéo HyperFrames & GPU Local",
        "subtitle": "Spécimen modifiable : composer un film de lancement en HTML/GSAP et l'encoder localement sur carte graphique dédiée.",
        "date": "2026-12-03",
        "status": "SPÉCIMEN DE TERRAIN",
        "category": "Créatif & GPU Local",
        "surfaces": [
          "App 2.0",
          "IDE",
          "CLI"
        ],
        "capabilities": [
          "Skills",
          "GPU Local",
          "WebGL / Canvas",
          "Règles"
        ],
        "duration": "32 MIN",
        "demoKind": "kinetic-motion-rig",
        "isTemplateSpecimen": true,
        "starterPrompt": "Utilise les skills hyperframes et hyperframes-animation pour composer un film de lancement 15s style Manuel de Vol NASA avec timeline GSAP déterministe et export matériel GPU."
      },
      "body": "## Présentation du Spécimen\n\n*Spécimen de départ situé dans `src/content/builds/04-local-gpu-hyperframes-pipeline.md` — remplacez-le par vos propres expérimentations IA locales, shaders ou vidéos HyperFrames.*\n\nLorsque votre profil matériel est déclaré dans votre règle globale Antigravity (`~/.gemini/AGENTS.md`), l'agent privilégie automatiquement l'accélération matérielle de votre GPU local (CUDA, WebGPU, NVENC) avant de se rabattre sur le CPU ou des services payants.\n\n## Étapes du Pipeline\n\n- **Horloge Unique Déterministe** : Tous les cartons typographiques, tracés de grille et compteurs sont codés en HTML/CSS/SVG sur une timeline GSAP unique en pause afin de garantir un rendu identique image par image.\n- **Vérification d'Images Clés** : Extraction d'instantanés précis (`0.5s`, `4.2s`, `9.8s`, `14.5s`) pour contrôler alignements et contrastes avant le rendu complet.\n- **Export Matériel Local** : Encodage MP4 60fps en local et génération d'un extrait WebM léger prêt à être déposé dans l'emplacement média de n'importe quelle Planche de ce site.\n\n> Comme toute la vidéo est du code, corriger un texte, un chiffre ou une couleur prend dix secondes et un ré-encodage éclair."
    }
  ],
  "clipChapters": [
    {
      "id": "intro",
      "code": "01",
      "time": "00:00",
      "sec": 0,
      "title": "Intro Radio",
      "desc": "Calibration de la grille suisse et signal radio 1975",
      "palette": "ARCHIVE"
    },
    {
      "id": "verse1",
      "code": "02",
      "time": "00:16",
      "sec": 16,
      "title": "Couplet 01 — Le Carnet & le Jargon",
      "desc": "Idées en attente face au mur de code obscur",
      "palette": "ARCHIVE"
    },
    {
      "id": "pre1",
      "code": "03",
      "time": "00:32",
      "sec": 32,
      "title": "Pré-refrain 01 — 3 · 2 · 1",
      "desc": "Obturateur macro 3D Braun + flash #FF4D00 au drop",
      "palette": "LANCEMENT"
    },
    {
      "id": "ch1",
      "code": "04",
      "time": "00:48",
      "sec": 48,
      "title": "Refrain 01 — Premier Vol",
      "desc": "Gyroscope 4 anneaux Cycles OptiX + typo cinétique",
      "palette": "GRAPHITE"
    },
    {
      "id": "verse2",
      "code": "05",
      "time": "01:20",
      "sec": 80,
      "title": "Couplet 02 — Le Copilote en Action",
      "desc": "Plan clair, assemblage et vérification /browser",
      "palette": "ARCHIVE"
    },
    {
      "id": "pre2",
      "code": "06",
      "time": "01:36",
      "sec": 96,
      "title": "Pré-refrain 02 — Volets Mécaniques",
      "desc": "Montée sur la piste et second décollage",
      "palette": "LANCEMENT"
    },
    {
      "id": "ch2",
      "code": "07",
      "time": "01:52",
      "sec": 112,
      "title": "Refrain 02 — Sans Gravité",
      "desc": "Télémétrie multi-bandes et orbite pleine puissance",
      "palette": "GRAPHITE"
    },
    {
      "id": "bridge",
      "code": "08",
      "time": "02:23",
      "sec": 143,
      "title": "Pont Zéro-G — Vue Éclatée 3D",
      "desc": "Microgravité : un site, un jeu, un carnet secret",
      "palette": "ZÉRO-G"
    },
    {
      "id": "final",
      "code": "09",
      "time": "02:58",
      "sec": 178,
      "title": "Refrain Final — Apothéose",
      "desc": "Énergie maximale, rayons orbitaux et chœurs vocoder",
      "palette": "GRAPHITE"
    },
    {
      "id": "outro",
      "code": "10",
      "time": "03:29",
      "sec": 209,
      "title": "Outro — En Orbite",
      "desc": "Réassemblage 3D et carton final calibré YouTube",
      "palette": "ORBITE"
    }
  ],
  "clipLyrics": [
    {
      "section": "INTRO RADIO",
      "lines": [
        "Proof of Flight… Numéro zéro-un…",
        "Zéro jargon… Prêt pour le premier vol"
      ]
    },
    {
      "section": "COUPLET 01",
      "lines": [
        "J'avais des idées plein la tête",
        "Des sites, des jeux dans mes carnets",
        "Mais dès qu'un écran s'allumait",
        "Tout ce langage m'arrêtait",
        "Des lignes bizarres, des mots obscurs",
        "On croit toujours que c'est trop dur",
        "Alors on range ses envies",
        "On remet ça à une autre vie"
      ]
    },
    {
      "section": "PRÉ-REFRAIN 01",
      "lines": [
        "Mais aujourd'hui la porte s'ouvre",
        "Plus besoin d'être un ingénieur",
        "Tu dis ton rêve en mots tout simples",
        "Et tout s'éclaire en un quart d'heure",
        "Trois… deux… un…"
      ]
    },
    {
      "section": "REFRAIN",
      "lines": [
        "Bienvenue dans Antigravity",
        "Lâche le poids, viens voir la magie",
        "De ton idée jusqu'à l'écran",
        "Tout décolle en quelques instants",
        "C'est ton Premier Vol, sans gravité",
        "Pas de jargon pour t'arrêter",
        "Juste tes mots, juste ton envie",
        "Tout prend vie… dans Antigravity",
        "Premier Vol… sans gravité"
      ]
    },
    {
      "section": "COUPLET 02",
      "lines": [
        "Avant tu copiais des morceaux",
        "Et ça cassait dès le départ",
        "Ici ton copilote t'écoute",
        "Te pose des questions sans brouillard",
        "Il trace un plan clair devant toi",
        "Assemble tout pièce après pièce",
        "Il ouvre même le navigateur",
        "Teste chaque clic et chaque promesse"
      ]
    },
    {
      "section": "PONT ZÉRO-G",
      "lines": [
        "Un site pour montrer ce que tu fais…",
        "Un petit jeu, un carnet secret…",
        "Tout ce qui dormait dans ta tête",
        "Maintenant c'est vrai, la piste est prête",
        "Pas besoin de tout comprendre hier",
        "On apprend simple, on apprend clair",
        "Rejoins l'école du Premier Vol",
        "Regarde ton idée quitter le sol"
      ]
    },
    {
      "section": "OUTRO",
      "lines": [
        "Zéro jargon, cent pour cent vie…",
        "Ton Premier Vol commence ici",
        "Proof of Flight… en orbite"
      ]
    }
  ]
};
