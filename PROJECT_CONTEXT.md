# PROJECT_CONTEXT.md — Contexte du projet Alassane Coaching

> Résumé du contexte. Détail technique et règles de contenu : `CLAUDE.md` (source de vérité).
> Dernière mise à jour : 2 décembre 2026.

## Vision et objectifs

- **Propriétaire :** Alassane Ndiaye, coach en détente verticale et explosivité, auteur.
- **Site :** vitrine + blog en **français**, https://alassanecoaching.com.
- **Objectif n°1 :** vendre le livre **« Les Secrets de la Détente Verticale »** (Amazon).
- **Objectif n°2 :** convertir les visiteurs vers **Athletik Hub** et capter des emails
  (newsletter, quiz, bilan gratuit).
- Le site doit **vendre, rassurer et créer de la confiance**.
- **Cible :** basketteurs, volleyeurs, athlètes explosifs ; coachs et préparateurs physiques.
- **Angle central :** « Un livre. Une app. Un système complet pour construire ta détente
  verticale. » Structure récurrente BEFORE / AFTER / BRIDGE.

## Références officielles (le « fond » — voir `AGENTS.md` §4.1)

À ne modifier qu'avec l'accord d'Alassane.

- **Le livre :** 378 pages · 4 parties · 6 programmes · 1 application incluse.
  Parties : Science du saut · Les Méthodes (méthode MENER, calcul du NPI) · Les 6 programmes ·
  Ressources.
- **Les 6 programmes Athletik Hub :** Elite Athlete · Vertical Dunk · Triphasique ·
  SHRED Explose · Microtraining · EXPLOSE+.
- **Données réelles utilisables :** 56 cm → 88 cm de détente (progression personnelle sur
  4 ans) · 10 000 € investis en formations · certification ISSA · formation privée aux
  États-Unis avec des coachs NBA/NFL · 900+ athlètes testés (challenge +7 cm).
- **Prix et achat :** Kindle 9,69 € · Papier 35,95 € (Athletik Hub inclus) · lien Amazon
  `https://amzn.eu/d/092iFpv4` (confirmation en attente, voir `PROJECT_STATUS.md`).
- **Règles de contenu :** pas de faux témoignage ni de fausse preuve · photos réelles
  uniquement (aucune stock photo) · vidéos réelles uniquement · français uniquement.
- **Non transmis à Claude Code à ce jour :** l'avatar client détaillé et d'éventuels autres
  documents donnés à Dola. Ne pas les supposer.

## Identité visuelle (voir `CLAUDE.md` §4)

- Navy `#1B2A4A` (primaire) · Or `#C5A44E` (secondaire) · Crème `#F5F3EE` / Blanc.
- Titres : **Oswald** (H1/H2 en majuscules italiques) · Corps : **Inter**.
- Couleurs et polices définies une seule fois dans `src/styles/global.css`.
- Inspirations évoquées par Alassane : Garage Strength, The Pressure Code (sans copier).

## Stack et exploitation

- Astro 5 (SSG) · Tailwind CSS 4 · React 19 (un seul îlot : le quiz) · Netlify (hébergement,
  déploiement automatique, Netlify Forms).
- Dépôt GitHub : `assanedu032-netizen/Alassanewebsite`. `main` est la branche déployée.
- Application Athletik Hub : https://athletikfondation.netlify.app/
- Domaine : `alassanecoaching.com` (acheté chez Namecheap, DNS vers Netlify). Ancien
  sous-domaine Netlify : `aquamarine-sfogliatella-c50b7e.netlify.app`.
- Instagram : @alassanecoaching. YouTube, TikTok, email pro : à fournir.
- Formulaires Netlify : `contact`, `bilan`, `newsletter`, `quiz-lead`.

## Contraintes

- Mobile-first, rapide, Lighthouse 90+ visé (non encore mesuré).
- Un build en échec n'est pas déployé : toujours lancer `npm run build` avant de pousser.
- Les catégories d'article autorisées sont définies dans `src/content.config.ts`.
- Mentions légales : informations personnelles (SIRET, adresse, RGPD) à fournir par Alassane.
