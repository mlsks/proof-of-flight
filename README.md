# PROOF OF FLIGHT — Vitrine Indépendante Google Antigravity (Pur HTML / CSS / JS)

Version **100 % statique en pur HTML5, CSS3 et JavaScript vanilla** — zéro React, zéro Vite, zéro `node_modules`, zéro étape de compilation.

## Aperçu immédiat en local

Double-cliquez directement sur `index.html` (ou lancez n'importe quel petit serveur statique) : tout fonctionne hors-ligne grâce au routage par hash (`#/start`, `#/showcase`, `#/learn`, `#/builds`, `#/clip`).

## Connecter le clip vidéo YouTube (1 ligne)

1. Publiez votre vidéo master (`videos/premier-vol/renders/premier-vol.mp4`) sur YouTube avec la vignette `assets/youtube-thumbnail.jpg`.
2. Ouvrez `config.js` et renseignez votre identifiant YouTube :
   ```js
   youtubeId: 'VOTRE_ID_YOUTUBE',
   ```
3. Le lecteur bascule automatiquement sur une façade `youtube-nocookie.com` chargée uniquement au clic (zéro tracker au repos, chapitres cliquables synchronisés).

## Publier sur GitHub Pages

```bash
git init -b main
git add .
git commit -m "Initial commit: PROOF OF FLIGHT (pur HTML/CSS/JS)"
git remote add origin https://github.com/<VOTRE-COMPTE>/<VOTRE-DEPOT>.git
git push -u origin main
```

Ensuite, dans votre dépôt GitHub : **Settings → Pages → Source : Deploy from a branch → Branch : `main` / `(root)` → Save**. Votre site sera en ligne en ~30 secondes !
