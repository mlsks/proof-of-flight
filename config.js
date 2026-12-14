/* ============================================================================
 * PROOF OF FLIGHT — Configuration Centrale (100 % pur JavaScript)
 *
 * POUR CONNECTER VOTRE CLIP YOUTUBE :
 *   Remplacez simplement `youtubeId: ''` ci-dessous par l'identifiant YouTube
 *   de votre vidéo (ex. 'dQw4w9WgXcQ' pour https://youtu.be/dQw4w9WgXcQ).
 *   Le lecteur hybride bascule alors automatiquement vers une façade légère
 *   `youtube-nocookie.com` chargée uniquement au clic (zéro tracker au repos).
 * ============================================================================ */

window.POF_CONFIG = {
  title: 'PROOF OF FLIGHT',
  subtitle: 'Vitrine Indépendante Google Antigravity',
  issue: 'NUMÉRO 01',
  programCode: 'AGY-EXP // 2026',
  statusLabel: 'PRÊT AU VOL',
  repositoryUrl: 'https://antigravity.google/docs',
  clip: {
    title: 'Premier Vol (Sans Gravité)',
    subtitle:
      'Clip promotionnel 100 % généré par code : analyse vocale isolée RTX 4090, artefact 3D Blender Cycles OptiX et composition HyperFrames synchronisée au mot près.',
    duration: '03:53',
    bpm: '120 BPM',
    resolution: '1920×1080 · 30 FPS',
    posterSrc: 'assets/premier-vol-poster.jpg',
    thumbnailSrc: 'assets/youtube-thumbnail.jpg',
    // 👇 Renseignez votre ID YouTube ici dès que le clip est en ligne :
    youtubeId: 'em1uHpl-RoU',
  },
  creator: {
    label: 'CURATION PAR',
    name: 'FLIGHT TEST LAB',
    handle: '@flighttestlab',
    role: 'Bâtisseur indépendant Antigravity & archiviste de systèmes',
    links: [
      { label: 'GITHUB', href: 'https://github.com/google-antigravity' },
      { label: 'DOCS AGY', href: 'https://antigravity.google/docs' },
      { label: 'SDK PYTHON', href: 'https://github.com/google-antigravity/antigravity-sdk-python' },
    ],
  },
  disclaimer:
    "Vitrine communautaire indépendante, guide d'initiation et journal de vol personnel. Site non affilié et non sponsorisé par Google. Les noms de produits, commandes CLI et interfaces SDK Antigravity proviennent de la documentation publique.",
  colophonSpecs: {
    typography: 'POPPINS (TITRAGE GÉOMÉTRIQUE) + IBM PLEX MONO (TÉLÉMÉTRIE)',
    palette: 'ARCHIVE #F4F3EE / CARBONE #111111 / ORANGE AÉROSPATIAL #FF4D00',
    standards: 'MANUEL GRAPHIQUE NASA 1975 × LABORATOIRE DE PRÉCISION DIETER RAMS · PUR HTML/CSS/JS',
  },
};
