# PLEDIS GROUP — Site Web Corporate

Site vitrine one-page pour **PLEDIS GROUP**, écosystème industriel et technologique en Côte d'Ivoire.

## Structure

| Section | Contenu |
|---------|---------|
| Hero | Vidéo de fond, titre impactant, CTAs |
| Manifeste | Citation du PDG Dr Hermann Thibaut BONG BIKE |
| 10 Pôles | Cartes interactives des filiales |
| Pourquoi PLEDIS | Synergie 360°, sourcing direct, conformité |
| CTA Final | Contact & brochure PDF |

## Assets à ajouter

Placez vos fichiers dans le dossier `assets/` :

- `hero-bg.mp4` — Vidéo HD en boucle (serres, panneaux solaires, BTP, tech, livraisons)
- `hero-poster.jpg` — Image de fallback avant chargement vidéo
- `brochure-corporate.pdf` — Brochure corporate téléchargeable

## Lancement local

Ouvrez `index.html` dans un navigateur, ou servez avec un serveur local :

```bash
npx serve .
```

## Personnalisation

- **Couleurs** : variables CSS dans `styles.css` (`:root`)
- **Contact** : modifier `contact@pledisgroup.ci` dans `index.html`
- **Vidéo** : remplacer `assets/hero-bg.mp4`

## Technologies

- HTML5 sémantique
- CSS3 (Grid, Flexbox, animations)
- JavaScript vanilla (navigation, cartes interactives, scroll reveal)
