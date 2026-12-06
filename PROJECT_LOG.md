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
  Pull request #7 ouverte puis fusionnée dans `main` (commit `255bf49`) sur autorisation
  explicite d'Alassane. `main` extrait proprement et compilé : 14 pages, 0 erreur. Déploiement
  Netlify non vérifiable depuis l'environnement : à confirmer par Alassane.

### 3 décembre — Mission 03 (forme), branche de travail locale
- **Cadre (Dola)** : travail local sur une branche issue de `main`, aucune pull request sans
  autorisation, aucun changement de contenu, de texte ou d'offre. La branche
  `claude/alassane-coaching-astro-K52VA` (déjà fusionnée) a été relancée depuis `main`.
- **Méthode** : référence mesurée avant toute modification (scanner de contrastes sur pixels
  réels, scanner de zones tactiles, 28 captures), puis une étape = un commit = une preuve.
  Le premier scanner ignorait les couleurs à transparence de Tailwind 4 : corrigé avant usage.
- **Nettoyage** : CSS mort retiré (`.btn-soon`, `.stat-xxl`, `.gold-line`, `.prose`, `.fade-up`),
  classe `.field` commune, prix du JSON-LD lus depuis la config. Prouvé sans effet visuel.
- **SEO** : titres ≤ 60 et descriptions 70–155 caractères ; doublon « Alassane Coaching · Alassane
  Coaching » corrigé (Bilan, Contact) ; `seoTitle` / `seoDescription` facultatifs pour les articles
  afin de ne pas altérer le texte affiché. Texte visible identique sur les 14 pages.
- **Page 404** : `noindex`, sans canonical, hors sitemap ; option `noindex` ajoutée au gabarit.
  Texte nouveau à relire par Alassane.
- **Contrastes** : décision de garder l'or de marque `#C5A44E` pour les fonds sombres et les
  boutons, et d'ajouter deux variantes pour le fond clair (`gold-ink` `#836820`, `gold-dark`
  `#A98A3C`) plutôt que d'assombrir la marque partout. 294 + 43 échecs → 0.
- **Zones tactiles** : agrandies par padding et marge négative, sans déplacer le contenu.
  282 + 14 + 6 cibles sous 44 px → 0. Icône Instagram unifiée (un composant, un dessin).
- **Non touché, volontairement** : titre Contact mobile, images d'Alassane non utilisées, contenu.
- Dossier de validation visuelle Avant/Après (19 comparaisons, vraies polices Oswald/Inter).
  Mesure avec vraies polices : le titre Contact mobile ne déborde pas (artefact des polices de
  secours) ; plus aucun débordement sur 50 combinaisons.
- **Décision (Dola, sur délégation d'Alassane)** : validation de la teinte bronze `#836820`, de la
  page 404 avec son texte actuel, des contrastes, zones tactiles, SEO et nettoyage.
- Branche poussée, **PR #8 ouverte vers `main`** (sur instruction de Dola). Fusion volontairement
  différée : attendre que le domaine soit accessible et que le déploiement de la mission 02 soit
  confirmé en ligne.
- **PR #8 fusionnée dans `main`** (`d5313d1`) sur instruction de Dola. `main` extrait et compilé :
  15 pages, 0 erreur ; contenu identique à la branche.
- **Découverte (accès Netlify)** : la production est branchée sur `K52VA`, pas sur `main`. Les pushs de
  `K52VA` (dont ceux des missions 02 et 03) ont été publiés immédiatement. Mes affirmations précédentes
  (« main intact », « rien n'est en ligne ») étaient inexactes : corrigées ici. Aucun formulaire
  n'est détecté par Netlify. Décisions proposées : production → `main` ; activer les formulaires.

### 4 décembre — Mission 04 (nouveaux textes)
- **Contestation (Claude → Dola)** d'une première version des textes : faux témoignages et faux avis,
  « 100 sportifs » au lieu de 900+, 4 programmes sur 6 aux noms modifiés, App Store annoncé sans lien,
  offre Athletic Master (297 €, garantie) non confirmée. Rien n'a été appliqué.
- **Décisions d'Alassane (via Dola)** : webinaire = capture d'email vers systeme.io ; Athletic Master retiré ;
  Athletik Hub bientôt sur les stores ; aucun faux témoignage ; 900+ ; « Dieu est grand… » différé ;
  Nanterre retiré ; vraies preuves conservées.
- **Application** sur la branche locale `claude/mission-04-textes` (non poussée, car la production suit
  `K52VA`). Lien systeme.io et liens des stores absents : réglages vides dans `site.ts`, boutons
  repliés sur `/inscription` et « Bientôt disponible ». Nouvelle page `/inscription` et formulaire `inscription`.
- **Mission 05 (forme, instruction de Dola)** : chiffres de À propos aérés sans changer un libellé, voile
  sur la photo, icônes sur « Ce que je propose », bouton final plus visible, boutons « Bientôt disponible »
  inactifs. Lien systeme.io fourni (`alassanendiayepro1.systeme.io/inscription-7a5d7e23`) intégré partout,
  nouvel onglet ; formulaire temporaire `inscription` supprimé. Aucun texte modifié (comparaison automatique).
  Branche locale, non poussée.
- **Mission 06 (Dola)** : web-app conservée et mise en avant (« Accès immédiat à la version web »), bloc stores
  intitulé « Bientôt sur les stores ». Seule la page `/application` change. Branche locale, non poussée.

### Mission 07 — Élévation du site (4 décembre)
- Instruction reçue avec des textes à intégrer et des recommandations de design (références : Garage Strength, The Pressure Code,
  Tim Grover). **Forme** appliquée et vérifiée ; **textes** non appliqués (contradictions avec les références officielles et les
  décisions d'Alassane, voir `PROJECT_STATUS.md`). Animation au défilement et bloc « Me contacter » écartés avec justification.
- Branche poussée et PR **brouillon** ouverte vers `main` pour obtenir un aperçu Netlify, à la demande d'Alassane. Non fusionnée.
- **Textes Mission 07 appliqués (réponses d'Alassane via Dola)** : accueil (accroche, constat, appel final « Parlons de ton projet »
  → /contact), À propos (« Qui suis-je ? », « Ma vision »), Athletik Hub (nouveau H1/sous-titre, pastilles « Bientôt
  disponible — Téléchargement gratuit »), Livre (phrase d'accroche), Inscription (« Restez informé… », bouton systeme.io direct,
  mention de confidentialité). Aucune section ajoutée ; description « 90 jours / 8 territoires » non reprise.
  Contrôles : 70 phrases validées présentes, 0 mention interdite, contraste 0 échec, zones tactiles 0, 0 débordement (60 combinaisons).
  PR #9 mise à jour, non fusionnée.
- **Ajustements demandés par Dola/Alassane** : bouton d'accueil « Découvrir l'accompagnement gratuit » ; ancien bloc « Tu veux aller plus loin ? »
  rétabli (avant l'appel final) ; ancienne accroche « Basketteur, volleyeur, sauteur… » rétablie en ligne sous le sous-titre du héros
  (le nouveau titre validé reste le H1). « Communauté » / « contenus exclusifs » de l'app confirmés réels : conservés.

### Mission 08 — Page Athletik Hub (4 décembre)
- Page `/application` seule modifiée : 6 captures réelles de l'app (Suivi, Programmes, Builder, Nutrition, TITAN, Journal) intégrées
  dans des cadres de téléphone (`PhoneMockup.astro`), en alternance sur ordinateur, empilées sur mobile. Barre d'état et barre Android
  rognées, images en WebP (`src/assets/app/`). Introduction et textes existants conservés.
- Bloc « Disponible gratuitement » mis en évidence (« Téléchargement gratuit / Inscription gratuite »), pastilles « Bientôt disponible »
  inchangées, aucun lien de store. Quiz non touché. Pas de capture « Accueil » reçue : la section d'ouverture présente les Programmes.

### Mission 10 — Section « Coach de performance » (4 décembre)
- Sur `/application`, l'image `app-hero.jpg` (trois téléphones, texte illisible) est remplacée par deux colonnes : titre blanc
  « Ton coach de performance » + « Un coach disponible 24h/24 pour amplifier tes résultats », et une seule capture (TITAN) dans un cadre
  de téléphone. Boutons, en-tête, bloc « Bientôt disponible » et autres sections inchangés ; image inutilisée supprimée.
- Mission 09 (copywriting) : contestée par Claude (textes « actuels » introuvables sur 4 pages, conflits avec les validations de la Mission 07,
  promesses non confirmées) ; en attente de réponse de Dola / Alassane.

### Mission 09 — Copywriting « résultats » (4 décembre)
- Décisions Dola/Alassane : on remplace uniquement les phrases qui existent ; si le texte d'origine est introuvable ou déjà modifié (Mission 07), on saute.
  « Pas d'abonnement, pas d'engagement » et « en 30 secondes » confirmés.
- Appliqué sur `/application` : sous-titre, paragraphe, légendes Programmes / Suivi / TITAN / Nutrition / Builder, section basse.
- Non appliqué (textes d'origine introuvables) : accueil, livre, À propos, inscription. Texte comparé à `main` : seule `/application` change.
- Mission 11 prévue : visibilité des boutons d'appel à l'action (CTA) sur toutes les pages.

### Mission 11 — Visibilité des boutons (4 décembre)
- `/application` : boutons principaux plus grands (hauteur mini 56 px, texte en gras), pleine largeur sur mobile, texte centré, plus d'espace autour.
  Classe `.btn-cta` ajoutée (utilisée uniquement sur cette page). Couleurs et emplacements inchangés.
- Libellés : « Télécharger gratuitement » écarté (le bouton ouvre la version web, pas un téléchargement). Libellés confirmés par Alassane :
  « 🚀 Commencer maintenant » (principal) et « 📖 Découvrir le livre » (secondaire), sur `/application` uniquement.

### 5 décembre — Intro « Qui suis-je ? » (À propos)
- Intro « Qui suis-je ? » : une première version « problème d'abord » (seau percé) a été appliquée puis remplacée, sur instruction de Dola,
  par un texte à la première personne (« Je suis Alassane Ndiaye, coach certifié ISSA… », 56 → 88 cm, 900+ athlètes, « Mon engagement… »).
  Reste de la page inchangé. Le seau percé n'est donc plus sur le site.
- Décisions Dola/Alassane notées : contact et bilan restent sur Netlify Forms (activation par Alassane) ; newsletter et quiz vers Systeme.io
  (sans Tally pour l'instant) ; quiz : 4 objectifs (détente / puissance / progresser sans se blesser / bien démarrer), e-mail optionnel
  (« Recevoir des conseils par e-mail »), lien `athletikfondation.netlify.app`. Athletik Master non mentionné. Quiz à développer après fusion de cette PR.

### 5 décembre — Quiz Athletik Hub (popup)
- Objectifs et correspondances validés par Alassane (détente → Vertical Dunk, puissance → EXPLOSE+, sans blessure → Triphasique, bases → Microtraining / SHRED Explose).
- Parcours final (instruction Dola/Alassane) : 3 questions → étape e-mail facultative (case « Recevoir des conseils par e-mail », bouton « Passer cette étape »)
  → page « C'est prêt ! » avec « 🚀 Accéder à mon programme » vers athletikfondation.netlify.app. Aucun nom de programme affiché ; le profil suggéré est
  seulement enregistré avec le contact. Plus de mention « 3 jours ». Elite Athlete n'est pas suggéré. Formulaire caché `quiz-lead` complété (temps, consentement).
- Décision de coûts : regrouper les changements, une seule mise en ligne à la fin.

### 6 décembre — Quiz : titre et textes (lot en aperçu)
- Titre du popup agrandi et centré ; nouvelle introduction ; mentions de confidentialité et de désinscription dans l'étape e-mail ; nouvelle page de fin
  (« Bienvenue sur la bonne voie », bouton « 🚀 Découvrir mon programme »). Formulaire e-mail inchangé (Tally plus tard).
- La PR #20 étant déjà fusionnée, ces changements passent par une nouvelle PR vers la branche de production, en aperçu, sans fusion avant validation.
- En pause (consigne Dola) : copywriting des autres pages, blog, branche Netlify (on garde `K52VA`), Tally, liens stores, Systeme.io, mentions légales.
  Prochain lot : `/bilan` (« Accès gratuit à l'application »).

