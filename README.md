# Portfolio · Yannick Stéphane Assi

Vitrine professionnelle en français (Data Science & AI Engineering).
Site **statique** : Astro + TypeScript + CSS avec variables, aucun serveur applicatif, aucun appel à GitHub à l'ouverture.
Polices Inter et Source Serif 4 hébergées localement (aucun service externe).

> État actuel : **version locale à valider**. Rien n'est publié, aucun commit n'est poussé.

## Commandes (PowerShell, depuis VS Code)

Prérequis : Node.js 22 ou plus (installé avec `winget install OpenJS.NodeJS.LTS`). Ouvrir un **nouveau** terminal après l'installation.

```powershell
cd "portfolio"

npm install            # installe les dépendances
npm run dev            # serveur local : http://localhost:4321
npm run check          # vérification des types (astro check)
npm run build          # vérification + compilation de production dans dist/
npm run preview        # sert dist/ pour tester la version compilée
npm run og             # régénère public/og-v2.png (aperçu de partage)
npm run verify         # tests automatisés de rendu (serveur lancé) : 360 / 768 / 1440 px
npm run shots          # captures d'aperçu dans verification/previews/
```

`npm run verify` et `npm run shots` utilisent Microsoft Edge ou Chrome déjà installés (aucun téléchargement de navigateur).

## Structure

| Chemin | Rôle |
| --- | --- |
| `src/data/profile.ts` | Profil, expérience, formation, compétences, outils, synthèse du CV |
| `src/data/projects.ts` | **Source unique des projets** : domaine, ordre, question, auteurs, outils, méthode, résultats, limites, visuels, textes alternatifs, liens |
| `src/components/` | `Visual` (graphiques HTML accessibles), `ProjectCard`, `HeroChart`, `Header`, `Footer` |
| `src/pages/index.astro` | Accueil : hero, projets avec filtres, expérience, formation, contact |
| `src/pages/projets/[slug].astro` | Une page statique par projet (URL stable `/projets/<slug>/`) |
| `src/pages/_cv.astro` | Synthèse du parcours, **désactivée** (fichier préfixé par `_`, non publié). Pour la réactiver : la renommer en `cv.astro` et rajouter les liens dans `Header.astro` et `index.astro` |
| `src/styles/global.css` | Variables de couleur, typographie, composants, impression |
| `public/` | Favicon, aperçu de partage, aperçu NetLogo |

## Ajouter un projet

1. Ouvrir `src/data/projects.ts` et dupliquer une entrée du tableau `projects`.
2. Choisir un `slug` (devient l'URL), un `domain` existant et un `order` : **l'ordre est impératif** et commande la page d'accueil, les filtres et les boutons précédent/suivant.
3. Renseigner tous les champs. Règles éditoriales : une question, un résultat avec son unité et son contexte, une limite, des liens vers de vraies sources. « Voir le code » (`kind: 'code'`) seulement si le code est disponible ; sinon `Voir le dépôt` / `Lire le rapport`.
4. Choisir les visuels : `cardVisual` (carte) et `detailVisual` (page détail). Types disponibles : `bars`, `split`, `flow`, `expressions`, `image`. Ne pas répéter le même graphique dans deux cartes voisines.
5. Pour un nouveau domaine, l'ajouter dans `domains` (les domaines sans projet sont masqués automatiquement).
6. `npm run build` puis `npm run verify`.

## Changer le CV

- **Contenu** : modifier `src/data/profile.ts` (`experiences`, `education`, `skillGroups`, `tools`, `cv`). L’accueil se met à jour ; la page CV est désactivée pour le moment.
- **PDF** : le PDF d'origine contient un téléphone et une mention de candidature ciblée : **ne pas le publier**. Pour proposer un PDF public, en exporter une version neutre, la placer dans `public/cv/` puis ajouter un lien dans `Header.astro` et `index.astro`. La page `/cv/` permet déjà « Imprimer ou enregistrer en PDF » (synthèse sans téléphone).

## Compatibilité GitHub Pages (yste9.github.io)

- Dépôt nommé `yste9.github.io` : le site est servi à la racine, **sans `base`** à configurer. Pour un dépôt de projet, ajouter `base: '/nom-du-depot'` dans `astro.config.mjs` ; tous les liens passent déjà par `src/lib/url.ts`.
- `public/.nojekyll` est présent ; la page `404.html` est générée.
- `.github/workflows/deploy.yml` déploie `dist/` via GitHub Actions (réglage Pages : « Source : GitHub Actions »). Il reste **inactif** tant que le dossier n'est pas poussé.
- Au moment de publier, renseigner `site: 'https://yste9.github.io'` dans `astro.config.mjs` (liens absolus d'aperçu de partage). Aucune URL de production fictive n'est écrite aujourd'hui.

## Accessibilité et performance

Lien d'évitement, navigation clavier, focus visible, contraste WCAG AA, graphiques avec valeurs écrites et légende, `prefers-reduced-motion` respecté, site lisible sans JavaScript. Aucune animation décorative : seules des apparitions et des barres qui se remplissent une fois, désactivées si l'utilisateur le demande.

## Confidentialité

Aucun téléphone, aucune adresse personnelle, aucune capture de référence, aucune copie brute du dossier parent dans `public/` ou `dist/`. Les notes de vérification sont dans `VERIFICATION_PRIVEE.md` (hors build, ignoré par Git).
