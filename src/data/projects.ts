/**
 * Source unique des projets. L'ordre (`order`) et les domaines sont impératifs :
 * ils pilotent la page d'accueil, les filtres, la navigation précédent/suivant et les pages détail.
 * Chaque chiffre provient d'un document consultable dans le dépôt GitHub indiqué (`links`).
 * Les notes de vérification ne sont PAS ici : elles sont dans VERIFICATION_PRIVEE.md (hors site).
 */

export type DomainId = 'data-science' | 'ai-engineering' | 'optimisation' | 'simulation' | 'web';

export interface Domain {
  id: DomainId;
  number: string;
  label: string;
}

export const domains: Domain[] = [
  { id: 'data-science', number: '01', label: 'Data Science' },
  { id: 'ai-engineering', number: '02', label: 'AI Engineering' },
  { id: 'optimisation', number: '03', label: 'Recherche opérationnelle et optimisation combinatoire' },
  { id: 'simulation', number: '04', label: 'Modélisation et simulation multi-agents' },
  { id: 'web', number: '05', label: 'Développement web' },
];

export type Series = 'a' | 'b';

export interface Bar {
  label: string;
  /** Valeur numérique pour la longueur de la barre. */
  value: number;
  /** Valeur écrite, toujours affichée. */
  text: string;
  series: Series;
}

export interface BarGroup {
  title: string;
  note?: string;
  /** Maximum de l'échelle de ce groupe. */
  max: number;
  axis: string[];
  bars: Bar[];
}

export interface Segment {
  label: string;
  text: string;
  value: number;
  series: Series | 'muted';
}

export type Visual =
  | {
      kind: 'bars';
      title: string;
      legend: { series: Series; label: string }[];
      /** Toutes les barres partagent la même échelle : l'axe n'est dessiné qu'une fois, sous le dernier groupe. */
      sharedAxis?: boolean;
      groups: BarGroup[];
      footnote?: string;
      alt?: string;
    }
  | { kind: 'split'; title: string; total: string; segments: Segment[]; footnote?: string }
  | { kind: 'flow'; title: string; steps: { label: string; detail: string }[] }
  | { kind: 'expressions'; title: string; items: { expr: string; result: string; note: string }[] }
  | { kind: 'image'; title: string; src: string; alt: string; width: number; height: number; pixelated?: boolean };

export interface Table {
  caption: string;
  head: string[];
  rows: string[][];
  note?: string;
}

export interface ProjectLink {
  label: string;
  href: string;
  kind: 'code' | 'repo' | 'report' | 'demo';
}

export interface Project {
  slug: string;
  order: number;
  domain: DomainId;
  /** « Étude » pour un travail universitaire abouti, « Projet » sinon. */
  status: 'Étude' | 'Projet';
  featured?: boolean;
  compact?: boolean;
  title: string;
  question: string;
  cardResult: string;
  tools: string[];
  authors: string[];
  period: string;
  setting: string;
  cta: 'Explorer l’étude' | 'Voir le projet';
  summary: [string, string, string];
  context: string[];
  data: string[];
  method: string[];
  contribution: string;
  cardVisual: Visual;
  detailVisual: Visual;
  visualCaption: string;
  tables?: Table[];
  result: string[];
  limits: string[];
  links: ProjectLink[];
  seo: { title: string; description: string };
}

const GH = 'https://github.com/yste9';

export const projects: Project[] = [
  /* ───────────────────────── 01 · DATA SCIENCE ───────────────────────── */
  {
    slug: 'intention-achat-ecommerce',
    order: 1,
    domain: 'data-science',
    status: 'Étude',
    featured: true,
    title: 'Prédire l’intention d’achat en ligne',
    question: 'Un modèle qui classe correctement 90 % des sessions sait-il reconnaître les acheteurs ?',
    cardResult:
      'L’arbre de décision retenu classe bien ≈ 90 % des sessions mais ne détecte que ≈ 51 % des acheteurs. La QDA en repère ≈ 67 %, avec 82 % de bonnes classifications.',
    tools: ['R', 'Arbre de décision', 'SVM'],
    authors: ['Yannick Stéphane Assi', 'Guillaume COULON'],
    period: 'Février 2026',
    setting: 'Master MIASHS · Université Catholique de l’Ouest · encadrement : Nisrine Doumiati Jrad',
    cta: 'Explorer l’étude',
    summary: [
      'Six méthodes de classification comparées pour prédire si une session e-commerce aboutit à un achat.',
      'Environ 15 % des sessions sont des achats : l’exactitude globale masque donc la détection des acheteurs.',
      'L’arbre de décision est retenu pour son interprétabilité ; la QDA détecte plus d’acheteurs mais se trompe plus souvent ailleurs.',
    ],
    context: [
      'Étude comparative de classification supervisée binaire sous R : la variable cible Revenue vaut 1 si la session aboutit à un achat, 0 sinon.',
      'La question centrale est métier plus que statistique : sur une base déséquilibrée, un bon score global ne dit pas si les acheteurs sont reconnus.',
    ],
    data: [
      '12 330 sessions de navigation e-commerce (jeu « Online Shoppers Purchasing Intention »), environ 85 % de non-acheteurs et 15 % d’acheteurs.',
      'Variables de pages consultées, de durées, de comportement (taux de rebond, taux de sortie, PageValues) et de contexte (mois, type de visiteur, week-end).',
      'Après filtrage des valeurs extrêmes (quantile 0,99) : 11 768 observations, réparties en 80 % d’apprentissage et 20 % de test.',
    ],
    method: [
      'Transformation des variables qualitatives en variables numériques, puis normalisation des variables quantitatives.',
      'Détection et filtrage des valeurs extrêmes, séparation aléatoire apprentissage / test.',
      'Entraînement et comparaison de LDA, QDA, arbre de décision, SVM linéaire, SVM non linéaire et réseau de neurones.',
      'Critères : exactitude globale, détection des non-acheteurs, détection des acheteurs, généralisation, interprétabilité.',
    ],
    contribution:
      'Étude réalisée à deux par Yannick Stéphane Assi et Guillaume COULON. Le partage précis des tâches n’étant pas documenté, nous présentons le travail comme un travail commun : nous avons préparé les données, comparé les modèles et rédigé l’analyse.',
    cardVisual: {
      kind: 'split',
      title: 'Une base déséquilibrée',
      total: '12 330 sessions',
      segments: [
        { label: 'Sessions sans achat', text: '≈ 85 %', value: 85, series: 'muted' },
        { label: 'Sessions avec achat', text: '≈ 15 %', value: 15, series: 'b' },
      ],
      footnote: 'Avec 85 % de non-acheteurs, un modèle peut bien classer la plupart des sessions sans reconnaître les acheteurs.',
    },
    detailVisual: {
      kind: 'bars',
      title: 'Exactitude globale et acheteurs détectés, par modèle',
      sharedAxis: true,
      legend: [
        { series: 'a', label: 'Sessions bien classées (exactitude globale)' },
        { series: 'b', label: 'Acheteurs détectés (part des acheteurs repérés)' },
      ],
      groups: [
        { title: 'LDA', max: 100, axis: ['0 %', '50 %', '100 %'], bars: [
          { label: 'Sessions bien classées', value: 89, text: '≈ 89 %', series: 'a' },
          { label: 'Acheteurs détectés', value: 42, text: '≈ 42 %', series: 'b' },
        ] },
        { title: 'QDA', max: 100, axis: ['0 %', '50 %', '100 %'], bars: [
          { label: 'Sessions bien classées', value: 82, text: '≈ 82 %', series: 'a' },
          { label: 'Acheteurs détectés', value: 67, text: '≈ 67 %', series: 'b' },
        ] },
        { title: 'Arbre de décision (retenu)', max: 100, axis: ['0 %', '50 %', '100 %'], bars: [
          { label: 'Sessions bien classées', value: 90, text: '≈ 90 %', series: 'a' },
          { label: 'Acheteurs détectés', value: 51, text: '≈ 51 %', series: 'b' },
        ] },
        { title: 'SVM linéaire', max: 100, axis: ['0 %', '50 %', '100 %'], bars: [
          { label: 'Sessions bien classées', value: 89, text: '89 %', series: 'a' },
          { label: 'Acheteurs détectés', value: 40, text: '40 %', series: 'b' },
        ] },
        { title: 'SVM non linéaire', max: 100, axis: ['0 %', '50 %', '100 %'], bars: [
          { label: 'Sessions bien classées', value: 89, text: '89 %', series: 'a' },
          { label: 'Acheteurs détectés', value: 50, text: '50 %', series: 'b' },
        ] },
      ],
      footnote: 'Toutes les barres partagent la même échelle de 0 à 100 %. Valeurs arrondies, rapportées dans la présentation du projet. Le réseau de neurones, très faible dans notre implémentation sous R, n’est pas chiffré.',
    },
    visualCaption:
      'Part des sessions bien classées et part des acheteurs détectés pour cinq des six méthodes, sur le jeu de test.',
    tables: [
      {
        caption: 'Résultats rapportés par méthode',
        head: ['Méthode', 'Sessions bien classées', 'Non-acheteurs détectés', 'Acheteurs détectés'],
        rows: [
          ['LDA', '≈ 89 %', '≈ 97 %', '≈ 42 %'],
          ['QDA', '≈ 82 %', '≈ 87 %', '≈ 67 %'],
          ['Arbre de décision', '≈ 90 %', '≈ 94 %', '≈ 51 %'],
          ['SVM linéaire', '89 %', '97 %', '40 %'],
          ['SVM non linéaire', '89 %', '96 %', '50 %'],
          ['Réseau de neurones', 'Très faible', 'Faible', 'Très faible'],
        ],
        note: 'Source : présentation du projet (février 2026). Les valeurs approchées sont rapportées telles quelles.',
      },
    ],
    result: [
      'Les modèles reconnaissent bien les non-acheteurs, majoritaires, mais peinent sur les acheteurs : exactitude élevée ne signifie pas détection des acheteurs.',
      'L’arbre de décision est retenu comme compromis entre performance, interprétabilité et lecture métier : ≈ 90 % de sessions bien classées, ≈ 51 % des acheteurs détectés. Il met en avant PageValues, le taux de rebond, la durée sur les pages produits, les pages administratives et le mois.',
      'Le choix dépend du coût d’un acheteur manqué : si le manquer coûte plus cher que d’en suspecter un à tort, la QDA (≈ 67 % des acheteurs détectés, ≈ 82 % de sessions bien classées) devient défendable malgré une exactitude plus faible.',
      'Ces résultats décrivent des associations prédictives, pas des relations de cause à effet. Aucun gain commercial n’a été observé ni revendiqué.',
    ],
    limits: [
      'La disponibilité de PageValues au moment où la prédiction serait faite reste à vérifier : si elle n’est connue qu’en fin de session, le modèle ne pourrait pas servir à anticiper un achat.',
      'Le déséquilibre des classes n’est pas traité (pas de rééquilibrage, hyperparamètres peu optimisés). Précision, rappel et F1 ne sont pas calculés dans l’étude.',
      'Le mauvais résultat du réseau de neurones concerne notre implémentation sous R, pas la méthode en général.',
    ],
    links: [
      { label: 'Voir le code', href: `${GH}/ecommerce-classification/blob/main/CR_ASSI_COULON%208%20(1).rmd`, kind: 'code' },
      { label: 'Lire le rapport', href: `${GH}/ecommerce-classification/blob/main/Pr%C3%A9diction%20achat%20en%20e-commerce%202026.pdf`, kind: 'report' },
      { label: 'Voir le dépôt', href: `${GH}/ecommerce-classification`, kind: 'repo' },
    ],
    seo: {
      title: 'Prédire l’intention d’achat en ligne',
      description:
        'Étude de classification sous R : un modèle à 90 % de sessions bien classées détecte-t-il les acheteurs ? Arbre de décision, QDA, SVM comparés.',
    },
  },
  {
    slug: 'risque-defaut-credit',
    order: 2,
    domain: 'data-science',
    status: 'Étude',
    title: 'Estimer le risque de défaut de crédit',
    question: 'Peut-on estimer le risque de défaut d’un dossier à partir du profil de l’emprunteur et de son prêt ?',
    cardResult:
      'Sur 6 516 dossiers de test, l’étude rapporte ≈ 86 % de classifications correctes avec un réseau de neurones 10-4-1. Le taux de détection des défauts n’est pas rapporté.',
    tools: ['Excel', 'JNNET', 'Réseau de neurones'],
    authors: ['Yannick Stéphane Assi'],
    period: 'Février 2026',
    setting: 'Master MIASHS · cours Data Management & Data Mining',
    cta: 'Explorer l’étude',
    summary: [
      'Un réseau de neurones multi-perceptron classe des dossiers de prêt en « défaut » ou « non-défaut ».',
      'Environ 86 % des 6 516 dossiers de test sont correctement classés au seuil utilisé.',
      'Cette exactitude ne dit pas encore combien de défauts sont détectés : c’est la limite à lever avant toute décision de crédit.',
    ],
    context: [
      'Étude de classification supervisée binaire : comment exploiter les données d’un emprunteur et de son prêt pour prédire un défaut et soutenir la décision de crédit ?',
      'Le projet explore un usage d’aide à la décision. Il ne démontre ni réduction de pertes ni amélioration opérationnelle de l’octroi de crédit.',
    ],
    data: [
      'Credit Risk Dataset (Kaggle) : 32 581 observations et 12 variables. Cible loan_status : 0 pour l’absence de défaut, 1 pour un défaut.',
      'Séparation en 26 065 dossiers d’apprentissage (80 %) et 6 516 dossiers de test (20 %).',
    ],
    method: [
      'Imputation par la moyenne des valeurs manquantes (ancienneté professionnelle, taux d’intérêt) et encodage binaire des variables catégorielles.',
      'Réseau multi-perceptron 10 → 4 → 1, activation sigmoïde, algorithme RProp, 150 itérations au maximum, régularisation Elastic Net (0,01).',
      'Erreur d’apprentissage (SSE) ramenée de 1 628 à 719. Le score de sortie, compris entre 0 et 1, est converti en classe selon un seuil.',
      'Évaluation sur les dossiers de test, avec une courbe ROC présentée dans le rapport.',
    ],
    contribution:
      'Étude individuelle de Yannick Stéphane Assi, dans le cadre du cours Data Management & Data Mining : préparation des données sous Excel, paramétrage et entraînement du réseau avec JNNET, évaluation et rapport.',
    cardVisual: {
      kind: 'flow',
      title: 'De la donnée à la décision',
      steps: [
        { label: 'Dossiers de prêt', detail: '32 581 lignes' },
        { label: 'Préparation', detail: 'Imputation, encodage' },
        { label: 'Réseau 10-4-1', detail: 'Score entre 0 et 1' },
        { label: 'Classe', detail: 'Défaut / non-défaut' },
      ],
    },
    detailVisual: {
      kind: 'split',
      title: 'Découpage des dossiers entre apprentissage et test',
      total: '32 581 dossiers',
      segments: [
        { label: 'Apprentissage', text: '26 065 · 80 %', value: 80, series: 'a' },
        { label: 'Test', text: '6 516 · 20 %', value: 20, series: 'b' },
      ],
      footnote: '26 065 + 6 516 = 32 581 dossiers. L’exactitude de ≈ 86 % est mesurée sur les 6 516 dossiers de test.',
    },
    visualCaption: 'Répartition des dossiers : le modèle est évalué uniquement sur des dossiers qu’il n’a pas vus à l’entraînement.',
    result: [
      'Environ 86 % des dossiers de test sont correctement classés, au seuil utilisé dans l’étude (non précisé dans la présentation).',
      'Pour juger l’utilité du modèle, le rappel des défauts est nécessaire : si les défauts sont minoritaires, un modèle qui prédirait presque toujours « pas de défaut » obtiendrait déjà une bonne exactitude sans repérer un seul emprunteur risqué. Aucun taux de détection des défauts n’est déduit ici de l’exactitude seule.',
    ],
    limits: [
      'Ni précision, ni rappel, ni F1, ni AUC ne sont rapportés ; la matrice de confusion et la calibration du score ne sont pas documentées.',
      'Aucune méthode de référence (régression logistique, arbres) n’est comparée au réseau.',
      'Les transformations estimées sur les données, comme la moyenne d’imputation, doivent être calculées sur l’apprentissage seul pour exclure toute fuite d’information : ce point reste à vérifier.',
    ],
    links: [
      { label: 'Lire le rapport', href: `${GH}/credit-risk-prediction/blob/main/Data%20Science%20et%20d%C3%A9cision__.pdf`, kind: 'report' },
      { label: 'Voir le dépôt', href: `${GH}/credit-risk-prediction`, kind: 'repo' },
    ],
    seo: {
      title: 'Estimer le risque de défaut de crédit',
      description:
        'Étude de classification par réseau de neurones : ≈ 86 % de dossiers de crédit bien classés sur 6 516 dossiers de test, et pourquoi le rappel des défauts reste à mesurer.',
    },
  },

  /* ───────────────────────── 02 · AI ENGINEERING ───────────────────────── */
  {
    slug: 'segmentation-visage-unet',
    order: 3,
    domain: 'ai-engineering',
    status: 'Étude',
    title: 'Segmenter un visage pixel par pixel avec U-Net',
    question: 'Un U-Net entraîné sur 20 images peut-il attribuer l’une des neuf classes du visage à chaque pixel ?',
    cardResult:
      'Entre les deux versions du modèle, la proportion de pixels bien classés passe de 70,35 % à 90,88 % (+20,53 points). La mIoU finale est de 0,4912.',
    tools: ['Python', 'PyTorch', 'U-Net'],
    authors: ['Yannick Stéphane Assi'],
    period: 'Mars 2026',
    setting: 'Master MIASHS · Université Catholique de l’Ouest',
    cta: 'Explorer l’étude',
    summary: [
      'Un réseau U-Net attribue une classe à chaque pixel d’un visage, parmi neuf : arrière-plan, cheveux, visage, sourcils, yeux, nez, bouche.',
      'Deux versions sont comparées : la précision par pixel passe de 70,35 % à 90,88 % sur le jeu de test.',
      'La mIoU finale (0,4912) rappelle que les petites régions, comme les sourcils, restent difficiles.',
    ],
    context: [
      'Projet de vision par ordinateur sur le jeu FASSEG : contrairement à une classification d’image entière, la segmentation sémantique produit une prédiction pour chaque pixel.',
      'Le travail est une expérimentation de conception et d’évaluation de modèles de segmentation, menée dans un notebook. Il ne s’agit ni d’une API, ni d’un déploiement.',
    ],
    data: [
      'Jeu FASSEG : 20 images d’apprentissage (entraînement et validation) et 50 images de test, avec leurs masques, soit neuf classes.',
      'Images redimensionnées en 256 × 256 pixels, normalisées et converties en tenseurs PyTorch ; masques redimensionnés au plus proche voisin pour préserver les étiquettes discrètes.',
    ],
    method: [
      'Exploration des couples image / masque et préparation des données.',
      'Version 1 : U-Net simple, perte d’entropie croisée, 10 époques.',
      'Version 2 : U-Net plus profond, normalisation par lots (Batch Normalization), perte pondérée, 40 époques.',
      'Suivi des courbes de perte d’entraînement et de validation, puis évaluation finale sur le jeu de test (précision par pixel et mIoU).',
    ],
    contribution:
      'Projet individuel de Yannick Stéphane Assi : préparation des données, construction et entraînement des deux versions du U-Net, évaluation quantitative et analyse.',
    cardVisual: {
      kind: 'bars',
      title: 'Pixels bien classés sur le jeu de test',
      legend: [{ series: 'a', label: 'Part des pixels dont la classe prédite est la bonne' }],
      groups: [
        {
          title: 'Précision par pixel',
          max: 100,
          axis: ['0 %', '50 %', '100 %'],
          bars: [
            { label: 'U-Net initial · 10 époques', value: 70.35, text: '70,35 %', series: 'a' },
            { label: 'U-Net amélioré · 40 époques', value: 90.88, text: '90,88 %', series: 'a' },
          ],
        },
      ],
      footnote: '+20,53 points de pourcentage entre les deux versions.',
    },
    detailVisual: {
      kind: 'bars',
      title: 'Précision par pixel des deux versions du U-Net',
      legend: [{ series: 'a', label: 'Part des pixels dont la classe prédite est la bonne' }],
      groups: [
        {
          title: 'Précision par pixel, jeu de test (50 images)',
          max: 100,
          axis: ['0 %', '50 %', '100 %'],
          bars: [
            { label: 'U-Net initial · 10 époques', value: 70.35, text: '70,35 %', series: 'a' },
            { label: 'U-Net amélioré · 40 époques', value: 90.88, text: '90,88 %', series: 'a' },
          ],
        },
      ],
      footnote: 'Les deux barres partagent l’échelle de 0 à 100 %. Écart : +20,53 points de pourcentage.',
    },
    visualCaption:
      'Comparaison des deux versions sur la précision par pixel. Aucune image de résultat n’est reproduite ici : les exemples ne sont pas présentés tant que leur réutilisation n’est pas confirmée.',
    tables: [
      {
        caption: 'Deux configurations, deux résultats',
        head: ['Version', 'Architecture', 'Perte', 'Époques', 'Précision par pixel'],
        rows: [
          ['Initiale', 'U-Net simple', 'Entropie croisée', '10', '70,35 %'],
          ['Améliorée', 'U-Net plus profond, Batch Normalization', 'Pondérée', '40', '90,88 %'],
        ],
        note: 'mIoU de la version améliorée : 0,4912.',
      },
    ],
    result: [
      'La précision par pixel progresse de 20,53 points de pourcentage : environ neuf pixels sur dix reçoivent la bonne classe avec la seconde version.',
      'La mIoU (0,4912) mesure, pour chaque classe, le recouvrement entre la région prédite et la région attendue, puis en fait la moyenne. Elle complète la précision par pixel, qu’un grand arrière-plan ou un grand visage peuvent gonfler au détriment des petites régions.',
      'Dans le rapport, les contours du visage, les cheveux, les yeux, le nez et la bouche sont mieux restitués ; des erreurs persistent sur les sourcils et les frontières entre classes.',
    ],
    limits: [
      'Seulement 20 images d’apprentissage.',
      'Plusieurs paramètres changent entre les deux versions : on ne peut pas isoler l’effet de chacun.',
      'Aucune IoU par classe n’est rapportée, et la répartition exacte entraînement / validation reste à documenter dans le code.',
    ],
    links: [
      { label: 'Voir le code', href: `${GH}/Segmentation_Fasseg-/blob/main/Yannick_ASSI___Segmentation_d%27image_FASSEG___.ipynb`, kind: 'code' },
      { label: 'Voir le dépôt', href: `${GH}/Segmentation_Fasseg-`, kind: 'repo' },
    ],
    seo: {
      title: 'Segmenter un visage pixel par pixel avec U-Net',
      description:
        'Segmentation sémantique sous PyTorch : la précision par pixel passe de 70,35 % à 90,88 % entre deux versions de U-Net, mIoU finale de 0,4912.',
    },
  },

  /* ───────────────────────── 03 · RECHERCHE OPÉRATIONNELLE ───────────────────────── */
  {
    slug: 'flotte-vehicules-autonomes',
    order: 4,
    domain: 'optimisation',
    status: 'Étude',
    title: 'Planifier les courses d’une flotte de véhicules autonomes',
    question: 'Comment affecter et ordonnancer des courses pré-réservées entre des véhicules pour maximiser un score sous contraintes horaires ?',
    cardResult:
      'Sur la deuxième instance (10 000 courses), le score passe de 4 692 863 à 5 946 305 (≈ +26,71 %) et le nombre de courses retenues de 845 à 1 704.',
    tools: ['PLNE', 'Heuristiques gloutonnes', 'LNS'],
    authors: ['Yannick Stéphane Assi', 'Hoang Viet Vu'],
    period: 'Année universitaire 2025–2026',
    setting: 'Master MIASHS · Université Catholique de l’Ouest',
    cta: 'Explorer l’étude',
    summary: [
      'Des courses pré-réservées sur une grille de ville doivent être réparties entre des véhicules, avec des fenêtres horaires à respecter.',
      'Sur l’instance de 10 000 courses, une phase d’amélioration fait passer le score de 4 692 863 à 5 946 305.',
      'Score et nombre de courses sont deux indicateurs distincts, et la conclusion se limite aux deux instances testées.',
    ],
    context: [
      'Le problème combine affectation des courses aux véhicules, ordonnancement, respect des fenêtres temporelles, déplacements à vide et maximisation d’un score fait de distances rémunérées et de bonus de départ à l’heure.',
      'Le temps de déplacement est la distance de Manhattan ; tous les véhicules partent de l’intersection (0, 0) ; une course est affectée à un seul véhicule au plus, et il n’est pas obligatoire de les réaliser toutes.',
    ],
    data: [
      'Instance 1 : grille 800 × 1 000, 100 véhicules, 300 courses, bonus 25, horizon 25 000.',
      'Instance 2 : grille 10 000 × 10 000, 400 véhicules, 10 000 courses, bonus 2, horizon 50 000.',
    ],
    method: [
      'Phase 1 : formulation en programmation linéaire en nombres entiers (affectation, chaînage entre courses, dates, rangs, élimination des circuits parasites).',
      'Phase 2 : trois heuristiques constructives (plus proche course faisable, meilleur profit immédiat, glouton pondéré par déplacement à vide et attente) ; un recuit simulé est proposé.',
      'Phase 3 : solution initiale par glouton multi-départs, puis amélioration par Large Neighborhood Search (retirer une partie des courses, puis les réinsérer). La méthode du benchmark diffère donc du recuit simulé de la phase 2.',
    ],
    contribution:
      'Étude réalisée à deux par Yannick Stéphane Assi et Hoang Viet Vu. Le partage des tâches n’est pas détaillé : nous avons formalisé le problème, conçu les heuristiques et mené les tests.',
    cardVisual: {
      kind: 'bars',
      title: 'Deux indicateurs, deux échelles',
      legend: [
        { series: 'a', label: 'Avant amélioration' },
        { series: 'b', label: 'Après amélioration' },
      ],
      groups: [
        {
          title: 'Score total',
          max: 6000000,
          axis: ['0', '3 M', '6 M'],
          bars: [
            { label: 'Solution initiale', value: 4692863, text: '4 692 863', series: 'a' },
            { label: 'Solution finale', value: 5946305, text: '5 946 305', series: 'b' },
          ],
        },
        {
          title: 'Courses retenues sur 10 000',
          max: 10000,
          axis: ['0', '5 000', '10 000'],
          bars: [
            { label: 'Solution initiale', value: 845, text: '845', series: 'a' },
            { label: 'Solution finale', value: 1704, text: '1 704', series: 'b' },
          ],
        },
      ],
      footnote: 'Chaque indicateur a sa propre échelle, à partir de 0.',
    },
    detailVisual: {
      kind: 'bars',
      title: 'Instance 2 : score et courses retenues, avant et après amélioration',
      legend: [
        { series: 'a', label: 'Solution initiale' },
        { series: 'b', label: 'Solution finale' },
      ],
      groups: [
        {
          title: 'Score total (+1 253 442 points, ≈ +26,71 %)',
          max: 6000000,
          axis: ['0', '3 000 000', '6 000 000'],
          bars: [
            { label: 'Solution initiale', value: 4692863, text: '4 692 863', series: 'a' },
            { label: 'Solution finale', value: 5946305, text: '5 946 305', series: 'b' },
          ],
        },
        {
          title: 'Courses retenues, sur les 10 000 proposées (17,04 % à la fin)',
          max: 10000,
          axis: ['0', '5 000', '10 000'],
          bars: [
            { label: 'Solution initiale', value: 845, text: '845', series: 'a' },
            { label: 'Solution finale', value: 1704, text: '1 704', series: 'b' },
          ],
        },
      ],
      footnote: 'Les deux groupes ont des échelles différentes : on ne compare pas des points de score à des nombres de courses.',
    },
    visualCaption:
      'Le score dépend des distances des courses et des bonus ; le nombre de courses retenues n’en est qu’une conséquence. L’objectif est de maximiser le score.',
    tables: [
      {
        caption: 'Benchmark rapporté sur les deux instances',
        head: ['Instance', 'Score initial', 'Score final', 'Courses initiales', 'Courses finales', 'Temps rapporté'],
        rows: [
          ['1 (300 courses)', '176 852', '176 852', '294', '294', '2,13 s'],
          ['2 (10 000 courses)', '4 692 863', '5 946 305', '845', '1 704', '5,056 s'],
        ],
        note: 'Instance 1 : 294 courses sur 300 retenues, aucun gain observé. L’absence d’amélioration ne prouve pas l’optimalité.',
      },
    ],
    result: [
      'Sur l’instance 2, l’amélioration ajoute 1 253 442 points au score (≈ +26,71 %) et double presque le nombre de courses retenues, de 845 à 1 704.',
      'Les deux indicateurs sont distincts : une course retenue en plus ne rapporte pas toujours autant qu’une autre, car les distances et les bonus diffèrent.',
    ],
    limits: [
      'Deux instances seulement : la conclusion ne vaut que pour elles, sans preuve d’optimalité ni résolution exacte par un solveur.',
      'Paramètres complets, graines aléatoires et matériel ne sont pas documentés ; les temps rapportés ne se comparent pas d’une machine à l’autre.',
      'Plusieurs répétitions et un validateur indépendant des solutions seraient nécessaires pour évaluer la stabilité des résultats.',
    ],
    links: [
      { label: 'Lire le rapport', href: `${GH}/Optimisation-Combinatoire/blob/main/Yannick___Viet____Etape_1_et_Etape_2_.pdf`, kind: 'report' },
      { label: 'Voir le dépôt', href: `${GH}/Optimisation-Combinatoire`, kind: 'repo' },
    ],
    seo: {
      title: 'Planifier les courses d’une flotte de véhicules autonomes',
      description:
        'Optimisation combinatoire : affectation de courses sous contraintes horaires, score amélioré de ≈ +26,71 % sur une instance de 10 000 courses.',
    },
  },

  /* ───────────────────────── 04 · SIMULATION MULTI-AGENTS ───────────────────────── */
  {
    slug: 'comportements-collectifs-netlogo',
    order: 5,
    domain: 'simulation',
    status: 'Projet',
    title: 'Observer des comportements collectifs avec NetLogo',
    question: 'Que devient une population de moutons quand des prédateurs apparaissent dans le même monde ?',
    cardResult:
      'Dans le modèle « Predators !!! », sur 100 tours et trois graines, le troupeau compte 70 à 75 moutons avec dix prédateurs, contre 80 à 83 sans prédateur.',
    tools: ['NetLogo 7', 'Simulation multi-agents'],
    authors: ['Yannick Stéphane Assi'],
    period: 'Master 2 MIASHS',
    setting: 'Cours de Pierre Chauvet · collection de dix modèles NetLogo',
    cta: 'Voir le projet',
    summary: [
      'Le dépôt réunit dix modèles NetLogo ; la fiche en détaille un : « Predators !!! », moutons, herbe et prédateurs.',
      'Chaque agent suit une règle individuelle simple ; l’observation porte sur les effectifs au bout de 100 tours.',
      'Seuls les résultats réellement mesurés sont présentés, et les vérifications manuelles restantes sont nommées.',
    ],
    context: [
      'Modèle des pages 37–38 du cours : les moutons mangent l’herbe qui repousse, puis des prédateurs rouges s’ajoutent. Le monde est torique et les populations peuvent fluctuer ou s’éteindre.',
      'La page 37 n’impose pas d’algorithme de chasse : les règles ci-dessous sont des choix de réalisation explicitement documentés dans le dépôt.',
    ],
    data: [
      'Aucune donnée externe : le résultat vient de la simulation elle-même.',
      'Protocole de test : 100 tours, 75 moutons, consommation 8, croissance de l’herbe 1, reproduction 0,001, mortalité naturelle 0,0001 ; avec prédateurs : 10 prédateurs, vision 4, seuil de chasse 30, vitesse 2.',
    ],
    method: [
      'Règle individuelle du prédateur : santé de départ 100, moins 1 par tour. Sous le seuil de chasse, il avance vers le mouton visible le plus proche (rayon de vision réglable) ; sans cible, il explore.',
      'Il mange au plus un mouton présent sur sa case et regagne 50 de santé. Au-dessus du seuil, il se déplace au hasard dans un cône de ±45°. À santé 50 ou plus, il peut se reproduire.',
      'Paramètre que l’on peut faire varier : nombre de prédateurs au départ (0 à 100), rayon de vision (0 à 10), seuil de chasse, vitesse, probabilités de reproduction et de mort.',
      'Validation : chargement et compilation des modèles sous NetLogo 7.0.4 et contrôles automatisés des règles (chasse, gain de santé, reproduction, mortalité).',
    ],
    contribution:
      'Dépôt personnel de Yannick Stéphane Assi contenant les dix modèles, leurs guides, des grilles d’observation et les scripts de validation. Les règles ajoutées au cours sont signalées dans chaque guide.',
    cardVisual: {
      kind: 'image',
      title: 'Aperçu exporté par NetLogo',
      src: 'images/netlogo-predators.png',
      alt: 'Monde torique du modèle Predators : herbe en nuances de vert sur fond sombre, petits points clairs pour les moutons et points rouges pour les prédateurs.',
      width: 510,
      height: 510,
      pixelated: true,
    },
    detailVisual: {
      kind: 'image',
      title: 'Aperçu exporté par NetLogo',
      src: 'images/netlogo-predators.png',
      alt: 'Monde torique du modèle Predators : herbe en nuances de vert sur fond sombre, petits points clairs pour les moutons et points rouges pour les prédateurs.',
      width: 510,
      height: 510,
      pixelated: true,
    },
    visualCaption:
      'Monde du modèle Predators exporté par NetLogo (herbe en vert, prédateurs en rouge). L’aperçu montre le monde, pas l’ensemble des curseurs.',
    tables: [
      {
        caption: 'Effectifs au tick 100 (protocole commun, trois graines)',
        head: ['Modèle', 'Graine', 'Moutons', 'Prédateurs'],
        rows: [
          ['Paisibles moutons', '1711', '82', '—'],
          ['Paisibles moutons', '42', '83', '—'],
          ['Paisibles moutons', '7', '80', '—'],
          ['Predators !!!', '1711', '75', '10'],
          ['Predators !!!', '42', '70', '10'],
          ['Predators !!!', '7', '72', '11'],
        ],
        note: 'Source : documentation de validation du dépôt, exécutions réelles sous NetLogo 7.0.4.',
      },
    ],
    result: [
      'Avec dix prédateurs, le troupeau compte 70 à 75 moutons au tick 100 selon la graine, contre 80 à 83 sans prédateur, pour 75 moutons au départ. Les prédateurs finissent à 10 ou 11.',
      'À chaque tour, les contrôles vérifient que l’herbe reste entre 0 et 100, que la santé des survivants reste positive et plafonnée à 100, et que l’âge n’est jamais négatif.',
    ],
    limits: [
      'Trois graines et 100 tours ne prouvent ni équilibre écologique ni oscillations stables ; l’ordre des phases et le départage des cibles peuvent influencer les résultats.',
      'Validé : le chargement et la compilation sous NetLogo 7.0.4 et les contrôles automatisés. À vérifier manuellement : les clics de souris, les boîtes de dialogue de fichiers et le rendu complet des curseurs.',
    ],
    links: [
      { label: 'Voir le code', href: `${GH}/NetLogo-Simulations/tree/main/modeles/predators/v0`, kind: 'code' },
      { label: 'Voir la validation', href: `${GH}/NetLogo-Simulations/blob/main/documentation/validation-exercices.md`, kind: 'report' },
      { label: 'Voir le dépôt', href: `${GH}/NetLogo-Simulations`, kind: 'repo' },
    ],
    seo: {
      title: 'Observer des comportements collectifs avec NetLogo',
      description:
        'Simulation multi-agents sous NetLogo : règle individuelle des prédateurs, paramètres réglables et effectifs observés sur 100 tours.',
    },
  },

  /* ───────────────────────── 05 · DÉVELOPPEMENT WEB ───────────────────────── */
  {
    slug: 'calculatrice-priorites',
    order: 6,
    domain: 'web',
    status: 'Projet',
    compact: true,
    title: 'Calculatrice web avec gestion des priorités',
    question: 'Comment évaluer une expression saisie, avec ses priorités, sans recourir à eval() ?',
    cardResult:
      '2 + 3 × 4 donne 14 ; saisie au clavier ; messages clairs pour une division par zéro ou une expression invalide.',
    tools: ['HTML', 'CSS', 'JavaScript'],
    authors: ['Yannick Stéphane Assi'],
    period: '2026',
    setting: 'Projet personnel',
    cta: 'Voir le projet',
    summary: [
      'Une calculatrice HTML, CSS et JavaScript sans dépendance ni eval().',
      'Un analyseur d’expressions applique les priorités : 2 + 3 × 4 = 14.',
      'Saisie clavier complète et messages d’erreur pour les expressions invalides.',
    ],
    context: [
      'Petit projet web consacré à une question précise : analyser et évaluer une expression arithmétique soi-même plutôt que de déléguer à eval().',
    ],
    data: ['Aucune donnée : les expressions sont saisies à la main ou au clavier.'],
    method: [
      'Analyseur d’expressions écrit en JavaScript, qui gère les quatre opérations avec priorités, les parenthèses imbriquées, la multiplication implicite, les décimaux, les négatifs et les pourcentages.',
      'Aperçu du résultat pendant la saisie, effacement total ou du dernier caractère, et erreurs explicites (« Division par zéro », « Expression invalide »).',
    ],
    contribution: 'Dépôt personnel de Yannick Stéphane Assi : interface, analyseur d’expressions et saisie clavier réunis dans trois fichiers.',
    cardVisual: {
      kind: 'expressions',
      title: 'Exemples documentés',
      items: [
        { expr: '2 + 3 × 4', result: '14', note: 'la multiplication passe avant l’addition' },
        { expr: '2(3 + 4)', result: '14', note: 'multiplication implicite' },
        { expr: '200 + 10 %', result: '220', note: 'pourcentage' },
      ],
    },
    detailVisual: {
      kind: 'expressions',
      title: 'Exemples documentés dans le dépôt',
      items: [
        { expr: '2 + 3 × 4', result: '14', note: 'la multiplication passe avant l’addition' },
        { expr: '2(3 + 4)', result: '14', note: 'multiplication implicite' },
        { expr: '200 × 10 %', result: '20', note: 'pourcentage d’un facteur' },
        { expr: '200 + 10 %', result: '220', note: 'pourcentage ajouté' },
        { expr: '1 ÷ 0', result: 'Division par zéro', note: 'message d’erreur explicite' },
      ],
    },
    visualCaption: 'Exemples tirés du README du projet ; le code source de l’analyseur est dans le dépôt.',
    result: [
      'L’implémentation (index.html, script.js, style.css) est présente dans le dépôt : un analyseur d’expressions sans eval(), qui lève des erreurs explicites pour les cas invalides.',
    ],
    limits: [
      'Projet compact, sans suite de tests automatisés dans le dépôt : les comportements listés viennent du README.',
    ],
    links: [
      { label: 'Essayer la démo', href: 'https://yste9.github.io/calculatrice/', kind: 'demo' },
      { label: 'Voir le code', href: `${GH}/calculatrice`, kind: 'code' },
    ],
    seo: {
      title: 'Calculatrice web avec gestion des priorités',
      description: 'Calculatrice HTML, CSS et JavaScript sans eval() : priorités des opérations, saisie clavier et erreurs explicites.',
    },
  },
];

export const sortedProjects = [...projects].sort((a, b) => a.order - b.order);

export function domainOf(project: Project): Domain {
  const d = domains.find((x) => x.id === project.domain);
  if (!d) throw new Error(`Domaine inconnu : ${project.domain}`);
  return d;
}

/** Domaines non vides, dans l'ordre imposé. */
export const activeDomains = domains.filter((d) => sortedProjects.some((p) => p.domain === d.id));
