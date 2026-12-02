# PROJECT_LOG.md — Historique des décisions et modifications

> Les entrées jusqu'au 31 août 2026 sont reconstituées à partir de l'historique git du
> dépôt (dates et messages de commit réels). Les entrées suivantes sont consignées au fil de
> l'eau. Le détail de chaque commit : `git log`.

## 2026

### 30 mai — Construction initiale
- Création du site Astro + Tailwind (pages, composants, popup quiz, blog en collections).
- Intégration des mockups réels du livre ; image de partage (OG) en PNG ; correction du
  message de confirmation du formulaire contact.
- Design : essais de typographie — Georgia (spec) → Bebas Neue → **Oswald italique
  majuscules** (style « broadcast sportif »). Motif de chevrons dorés puis **retiré** sur
  demande d'Alassane.
- Stratégie photos « type-forward » : portrait net conservé, captures floues retirées ;
  bande photo terrain en haut de l'accueil.
- Ajout de la page **Réserver un bilan** et de la vidéo de présentation.

### 31 mai — SEO et domaine
- Domaine officiel `alassanecoaching.com` configuré (canonical, sitemap, OG).
- Page **Application** (Athletik Hub), menu enrichi, 3 premiers articles de blog.
- SEO de marque (title/description accueil, `Organization`, `Person`). Articles : H1 distinct
  du title SEO (champ `heading`).
- Redirection 301 de l'ancien sous-domaine Netlify ajoutée puis **retirée temporairement**.

### 1er–5 juin — Design et mockups
- Accueil desktop centré, conteneur élargi de 1152 px à 1400 px.
- Mockups Athletik Hub intégrés puis harmonisés avec le navy du site.
- Or réaligné sur la couverture du livre : `#E3BC4A` → **`#C5A44E`** (valeur d'origine).

### 20–28 juillet — Achat, lead magnet, corrections
- 20/07 : boutons d'achat reliés à la fiche Amazon (fin du mode « Bientôt disponible »).
- 22/07 : capture d'email dans le quiz, FAQ et réassurance sur `/livre`, 2 articles de plus.
- 27/07 : lien Athletik Hub enregistré dans la config. **Suppression de l'animation
  d'apparition au scroll**, qui rendait le contenu invisible. Police du quiz alignée sur Oswald.
- 28/07 : « site complet » — prix Amazon, Athletik Hub, copywriting V1, améliorations UX.

### 8–31 août — Refonte du contenu (commits présents sur `main`, absents de la branche de travail)
- 08/08 : copywriting resserré, sections non essentielles supprimées (« minimalisme »).
- 22/08 : refonte de l'accueil (copywriting premium, narration de conversion).
- 31/08 : article « résistance mentale » (PR #6) avec `category: "Mental"`, catégorie
  absente du schéma → **le build de `main` échoue à partir de ce commit**.

### 2 décembre — Organisation Dola & Claude Code
- Mise en place du règlement de fonctionnement (`AGENTS.md`). Dola pilote, Claude Code
  exécute, Alassane décide du fond.
- **Mission 01 (audit)** : état des lieux complet sans modification. Constats principaux :
  build de `main` en échec, débordement horizontal du pied de page, contrastes insuffisants,
  mentions légales incomplètes, `CLAUDE.md`/`README.md` périmés, 9 décisions de fond en attente.
- **Décision (Dola, sur recommandation de Claude)** : corriger l'article avec `Mindset`
  (catégorie déjà prévue par la spec) plutôt que d'ajouter une catégorie au schéma.
- **Mission 02** : branche de travail mise à niveau sur `origin/main` (conflits sur
  accueil, livre et à propos résolus en reprenant la version de `main`, la version
  précédente restant dans l'historique) ; catégorie corrigée ; pied de page corrigé ;
  `CLAUDE.md` et `README.md` mis à jour ; création des 4 fichiers de suivi.
  Fusion dans `main` : en attente (voir `PROJECT_STATUS.md`).
