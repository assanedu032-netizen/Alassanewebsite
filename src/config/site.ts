/**
 * Configuration globale du site Alassane Coaching.
 * Source unique pour les liens, réseaux, prix et infos de marque.
 * Voir CLAUDE.md §5, §6, §11.
 */

export const SITE = {
  name: 'Alassane Coaching',
  baseline: 'Coach en performance athlétique',
  description:
    "Les Secrets de la Détente Verticale : le livre et l'application Athletik Hub pour comprendre la science de l'explosivité et construire une vraie détente verticale.",
  url: 'https://alassanecoaching.com',
  locale: 'fr_FR',
  author: 'Alassane Ndiaye',
} as const;

export const NAV_LINKS = [
  { label: 'Accueil', href: '/' },
  { label: 'Le Livre', href: '/livre' },
  { label: 'Athletik Hub', href: '/application' },
  { label: 'Blog', href: '/blog' },
  { label: 'Réserver un bilan', href: '/bilan' },
  { label: 'À propos', href: '/a-propos' },
  { label: 'Contact', href: '/contact' },
] as const;

export const SOCIALS = {
  instagram: 'https://www.instagram.com/alassanecoaching',
  // TODO: liens YouTube et TikTok à fournir
  youtube: '#',
  tiktok: '#',
} as const;

/** Lien vers l'application Athletik Hub (à intégrer où tu veux). */
export const ATHLETIK_HUB_URL = 'https://athletikfondation.netlify.app/';

/**
 * Lien d'inscription systeme.io (communauté, webinaires, sortie de l'app).
 * À renseigner avec le vrai lien. Tant qu'il est vide, les boutons d'inscription
 * renvoient vers la page /inscription (capture d'email Netlify).
 */
export const COMMUNITY_URL: string = '';
export const communityHref = COMMUNITY_URL || '/inscription';
/** Lien externe : nouvel onglet. Lien interne (/inscription) : aucun attribut. */
export const communityAttrs: { target?: string; rel?: string } = COMMUNITY_URL
  ? { target: '_blank', rel: 'noopener noreferrer' }
  : {};

/** Liens App Store / Google Play. Vides = bouton « Bientôt disponible » non cliquable. */
export const STORE_LINKS: { appStore: string; playStore: string } = {
  appStore: '',
  playStore: '',
};

export const BOOK = {
  title: 'Les Secrets de la Détente Verticale',
  pages: 378,
  parts: 4,
  programs: 6,
  priceKindle: '9,69 €',
  pricePaper: '35,95 €',
  amazon: 'https://amzn.eu/d/092iFpv4',
} as const;

/** Les 6 programmes Athletik Hub (FIGÉ — CLAUDE.md §6) */
export const PROGRAMS = [
  {
    id: 'elite-athlete',
    name: 'Elite Athlete',
    tagline: 'Athlètes confirmés qui veulent aller chercher leurs limites',
  },
  {
    id: 'vertical-dunk',
    name: 'Vertical Dunk',
    tagline: "Un seul objectif : t'amener à dunker",
  },
  {
    id: 'triphasique',
    name: 'Triphasique',
    tagline: '3 phases progressives, détente complète et durable',
  },
  {
    id: 'shred-explose',
    name: 'SHRED Explose',
    tagline: 'La fondation explosive pour bien démarrer',
  },
  {
    id: 'microtraining',
    name: 'Microtraining',
    tagline: 'Haute intensité, peu de temps, zéro compromis',
  },
  {
    id: 'explose-plus',
    name: 'EXPLOSE+',
    tagline: 'Puissance maximale pour athlètes avancés',
  },
] as const;
