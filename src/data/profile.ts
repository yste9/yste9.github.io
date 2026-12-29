/**
 * Profil, expériences, formation et compétences : source unique, vérifiée sur le CV local
 * (CV local). Aucune donnée n'est lue depuis GitHub à l'exécution.
 *
 * Pour changer le CV public : modifier `cv` (ou remplacer public/cv/ si une version PDF publique est ajoutée).
 */

export const profile = {
  /** Nom d'affichage tel qu'il figure sur le CV. */
  fullName: 'Yannick Stéphane Assi',
  shortName: 'Yannick Stéphane Assi',
  initials: 'YA',
  positioning: 'Data Science & AI Engineering',
  intro:
    'Chez Arkéa Capital, en alternance, je travaille sur la qualité des données financières et l’automatisation des reportings. Mes projets universitaires explorent aussi la prédiction du risque et la vision par ordinateur.',
  location: 'Brest · Angers, France',
} as const;

export const contacts = {
  email: 'ystephaneassi@gmail.com',
  linkedin: 'https://www.linkedin.com/in/yannick-assi',
  github: 'https://github.com/yste9',
} as const;

export interface Achievement {
  title: string;
  text: string;
  tools?: string[];
}

export interface Experience {
  role: string;
  org: string;
  orgNote?: string;
  period: string;
  place: string;
  status?: string;
  achievements: Achievement[];
}

export const experiences: Experience[] = [
  {
    role: 'BI Data Analyst · Assistant Reporting & Data',
    org: 'Arkéa Capital',
    orgNote: 'Groupe Crédit Mutuel Arkéa',
    period: 'Septembre 2025 – Août 2027',
    place: 'Brest, France',
    status: 'En alternance, en cours',
    achievements: [
      {
        title: 'Fiabiliser les données sources',
        text: 'Contrôle et mise à jour des données de participations et d’opérations financières, détection des informations manquantes et correction des incohérences, pour que les reportings automatisés reposent sur des chiffres sûrs.',
        tools: ['SAP BusinessObjects'],
      },
      {
        title: 'Automatiser les reportings financiers',
        text: 'Conception des reportings de deux fonds, couvrant 19 et 16 participations : indicateurs, tableaux, graphiques et fiches de participation, à partir de requêtes Web Intelligence et de maquettes définies avec la Conformité.',
        tools: ['SAP BusinessObjects', 'Web Intelligence'],
      },
      {
        title: 'Générer des fiches de participation',
        text: 'Adaptation de scripts Google Apps Script pour produire 80 fiches de participation à partir des données extraites, avec des contrôles de cohérence après génération.',
        tools: ['Google Apps Script'],
      },
    ],
  },
];

export interface Education {
  title: string;
  school: string;
  period: string;
  note?: string;
}

export const education: Education[] = [
  {
    title: 'Master MIASHS · Ingénierie Décisionnelle et Data Science',
    school: 'Université Catholique de l’Ouest · Institut de Mathématiques Appliquées (IMA), Angers',
    period: 'Septembre 2025 – Juin 2027',
    note: 'En cours',
  },
  {
    title: 'Master Finance et Gestion de Patrimoine',
    school: 'Brest Business School, Brest',
    period: 'Septembre 2022 – Juin 2025',
    note: 'Diplôme obtenu',
  },
  {
    title: 'Licence MIASHS · Parcours Mathématiques-Économie',
    school: 'Université de Bretagne Occidentale, Brest',
    period: 'Septembre 2021 – Juin 2022',
    note: 'Diplôme obtenu',
  },
  {
    title: 'Licence Mathématiques-Informatique · Spécialité Actuariat',
    school: 'Université Félix Houphouët-Boigny · UFR Mathématique-Informatique, Abidjan (Côte d’Ivoire)',
    period: 'Septembre 2017 – Juillet 2020',
    note: 'Diplôme obtenu',
  },
];

export interface SkillGroup {
  name: string;
  description: string;
  /** Où la compétence est mobilisée : libellé + lien interne (slug projet) ou ancre. */
  evidence: { label: string; href: string }[];
}

export const skillGroups: SkillGroup[] = [
  {
    name: 'Extraction, préparation et contrôle des données',
    description: 'Requêtes, nettoyage, encodage, normalisation, détection des valeurs manquantes.',
    evidence: [
      { label: 'Mission Arkéa Capital', href: '#experience' },
      { label: 'Intention d’achat en ligne', href: 'projets/intention-achat-ecommerce/' },
      { label: 'Risque de défaut de crédit', href: 'projets/risque-defaut-credit/' },
    ],
  },
  {
    name: 'Automatisation, indicateurs et visualisation',
    description: 'Reportings, tableaux de bord, fiches générées par script, contrôles de cohérence.',
    evidence: [{ label: 'Mission Arkéa Capital', href: '#experience' }],
  },
  {
    name: 'Analyse, classification et Machine Learning',
    description: 'Comparaison de modèles, lecture critique des métriques, vision par ordinateur.',
    evidence: [
      { label: 'Intention d’achat en ligne', href: 'projets/intention-achat-ecommerce/' },
      { label: 'Risque de défaut de crédit', href: 'projets/risque-defaut-credit/' },
      { label: 'Segmentation U-Net', href: 'projets/segmentation-visage-unet/' },
    ],
  },
  {
    name: 'Optimisation et modélisation',
    description: 'Programmation linéaire en nombres entiers, heuristiques, simulation multi-agents.',
    evidence: [
      { label: 'Flotte de véhicules autonomes', href: 'projets/flotte-vehicules-autonomes/' },
      { label: 'Simulations NetLogo', href: 'projets/comportements-collectifs-netlogo/' },
    ],
  },
];

/** Outils listés sur le CV (sans jauge de maîtrise). */
export const tools = ['SAP BusinessObjects', 'R', 'Python', 'SQL', 'Java', 'Power BI', 'SAS', 'VBA Excel'] as const;

export const languages = [{ name: 'Anglais', level: 'B2' }] as const;

/** Synthèse publique du CV : éléments vérifiés uniquement (pas de téléphone, pas de ciblage d'employeur). */
export const cv = {
  title: 'Synthèse du parcours',
  about:
    'Data Analyst en alternance chez Arkéa Capital, spécialisé dans l’extraction, la fiabilisation et l’automatisation des données financières. Double formation en finance et en ingénierie décisionnelle & data science, avec des compétences en SQL, Python, statistiques et Business Intelligence.',
  academicProjects: [
    {
      title: 'Classification de données e-commerce · apprentissage automatique',
      period: 'Février 2026',
      text: 'Préparation des données (nettoyage, encodage, normalisation) et comparaison de modèles de classification.',
    },
    {
      title: 'Conception et exploitation d’une base de données relationnelle · SQL',
      period: 'Février 2026',
      text: 'Modélisation conceptuelle et logique (MERISE, UML), création de tables sous Oracle SQL avec clés et contraintes d’intégrité.',
    },
  ],
} as const;
