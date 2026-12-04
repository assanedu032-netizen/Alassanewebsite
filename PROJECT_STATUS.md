# PROJECT_STATUS.md — Avancement des missions

> Dernière mise à jour : 3 décembre 2026 (après fusion de la PR #8 et lecture de Netlify).
> Statuts : EN COURS · CORRECTION · VALIDATION · ATTENTE ALASSANE · TERMINÉ.

## Missions

| N° | Intitulé | Statut | Détail |
| --- | --- | --- | --- |
| 00 | Prise de connaissance de l'organisation | TERMINÉ | Règlement lu, aucune modification. |
| 01 | Audit complet du site existant (fond + forme) | TERMINÉ | Rapport remis à Dola. Notes de Claude : exhaustivité 7, fiabilité 8, clarté 8 (sous le seuil de 9, limites expliquées). |
| 02 | Corrections urgentes et mise à jour de la documentation | TERMINÉ (code) | Fusionnée dans `main` (PR #7, `255bf49`). Publiée en production via la branche `K52VA` (voir « Constat Netlify »). |
| 03 | Forme : contrastes, zones tactiles, page 404, nettoyage, titres SEO | TERMINÉ (code) | Validée par Dola (délégation d'Alassane). **PR #8 fusionnée dans `main`** (`d5313d1`, 3 décembre). En production depuis le push de la branche `K52VA` (3 décembre, 09:44 puis 10:43). |
| 04 | Nouveaux textes validés (accueil, à propos, Athletik Hub, livre, inscription) | VALIDATION | Appliqués sur la branche locale `claude/mission-04-textes`, **non poussée** (la production suit `K52VA` : un push serait publié). Voir ci-dessous. |
| 05 | Forme de À propos, boutons « Bientôt disponible », lien systeme.io | VALIDATION | Fait et testé sur la branche locale `claude/mission-04-textes`, **non poussée**. Aucun texte modifié. Voir ci-dessous. |
| 06 | Athletik Hub : accès web mis en avant, « Bientôt sur les stores » | VALIDATION | Fait sur la branche locale, **non poussée**. 3 textes modifiés sur `/application` (instruction de Dola). |
| 07 | Élévation du site : forme + nouveaux textes | ATTENTE ALASSANE | **Forme appliquée** (espacement, titres, texte 16 px mobile). **Nouveaux textes NON appliqués** : plusieurs points à clarifier (voir ci-dessous). Aperçu Netlify via PR brouillon. |

### Mission 03 — Demandé / Réalisé / Testé / Validé

Branche de travail : `claude/alassane-coaching-astro-K52VA`, repartie de `main` (6 commits, poussée). Pull request : https://github.com/assanedu032-netizen/Alassanewebsite/pull/8 (ouverte, **non fusionnée**).

| Élément demandé | Réalisé | Testé | Validé |
| --- | --- | --- | --- |
| Contrastes de lecture (WCAG AA) | Oui — jeton `gold-ink`, textes `navy/70` et `cream/60` minimum, prix en `gold-dark`, dégradé de la bande photo renforcé, placeholders | Oui — mesure sur pixels réels : 294 échecs (fond uni) + 43 (image/dégradé/placeholders) → **0** ; 3 344 + 44 + 32 éléments mesurés, 14 pages × ordinateur et mobile | Non |
| Zones tactiles mobiles ≥ 44 px | Oui — menu, pied de page, liens d'articles, FAQ, CTA d'articles, popup quiz (3 écrans) | Oui — 282 + 14 (menu ouvert) + 6 (quiz) cibles sous 44 px → **0** ; zone hors pied de page pixel-identique, seuls le hamburger (2 px) et les CTA d'articles (1 px) bougent | Non |
| Page 404 personnalisée | Oui — `noindex`, sans canonical, hors sitemap | Oui — réponse HTTP 404 simulée, rendu ordinateur et mobile, sitemap toujours à 14 URL | Non |
| Nettoyage du code | Oui — 5 blocs de CSS mort supprimés ; classe `.field` (10 copies) ; composant `InstagramIcon` (3 copies) ; prix du JSON-LD lus depuis `site.ts` | Oui — étape de nettoyage : 28 captures **identiques au pixel** et JSON-LD identique | Non |
| Titres et descriptions SEO | Oui — 14 pages dans les seuils (titre ≤ 60, description 70–155) ; doublon de marque corrigé sur Bilan et Contact ; champs `seoTitle` / `seoDescription` pour les articles | Oui — **texte visible identique** à la référence sur les 14 pages | Non |

Vérifications finales sur le build propre : `npm run build` 15 pages (14 + 404), `astro check` 0 erreur, 0 lien
interne cassé, 10 blocs JSON-LD valides, 0 débordement horizontal (50 combinaisons) sauf le titre
Contact en mobile (volontairement non corrigé).

Limites de test : Chromium uniquement (Firefox et Safari non testés) ; polices Google non chargées
pendant les mesures (polices de secours) ; site en ligne non vérifiable depuis l'environnement ; Lighthouse
non exécuté.

**Validé par Dola (délégation d'Alassane) :** teinte bronze, page 404 avec son texte actuel, contrastes, zones tactiles, SEO, nettoyage. Dossier de comparaison Avant/Après remis (19 images).

**Changements visibles concernés :**
- L'or des étiquettes de section, des petits liens et des prix devient plus **bronze** sur fond clair
  (`#836820` / `#A98A3C` au lieu de `#C5A44E`) pour respecter les contrastes. L'or de marque reste sur
  fonds sombres et boutons.
- La bande photo de l'accueil est un peu plus sombre en bas ; l'icône Instagram du pied de page et du
  menu mobile reprend le dessin « contour » de la barre de navigation.
- Texte nouveau, à relire : contenu de la page 404 (« Cette page n'existe pas. … »).
- Chiffres décoratifs « 01–06 » de la section méthode : plus visibles (opacité 25 % → 60 %) pour atteindre 3:1.

### Mission 04 — Demandé / Réalisé / Testé / Validé

| Élément demandé | Réalisé | Testé | Validé |
| --- | --- | --- | --- |
| Textes de l'accueil (blocs 1 à 5) | Oui — accroche en titre, histoire sans Nanterre, Athletik Hub « Bientôt disponible », livre, communauté | Oui — chaque phrase validée présente mot pour mot dans le site compilé | Non |
| Page À propos (blocs 1 à 5) | Oui — vraies preuves conservées (10 000 €, 4 ans, ISSA, USA, NBA/NFL) ; « Recalé à 14 ans » retiré des meta | Oui (idem) | Non |
| Page Athletik Hub (blocs 1 à 3) | Oui — boutons App Store / Google Play « Bientôt disponible » ; 6 programmes officiels conservés | Oui (idem) | Non |
| Page Le Livre (blocs 1 à 3) | Oui | Oui (idem) | Non |
| Page /inscription | Créée — formulaire email (Netlify) tant que le lien systeme.io manque | Oui (idem) | Non |
| Exclusions respectées | Aucun témoignage, aucun Athletic Master / prix / garantie, aucun « Nanterre », « 900+ » partout | Oui — 0 mention interdite sur 16 pages | Non |

Non-régression sur 16 pages : contrastes 0 échec, zones tactiles 0, 0 lien cassé, SEO dans les seuils, 15 URL au sitemap.

**À fournir par Alassane (rien n'est inventé en attendant) :**
1. ~~Lien d'inscription systeme.io~~ — **reçu et intégré** (mission 05).
2. Les liens **App Store** et **Google Play** quand ils existent (`STORE_LINKS`).
3. ~~Garder le lien web-app à côté de « Bientôt disponible » ?~~ — **décidé par Dola : oui**, accès web bien visible en premier (mission 06).
4. ~~Texte « C'est noté. »~~ — **sans objet** : le formulaire temporaire est supprimé (mission 05).

**Choix de mise en forme (à valider) :** les émojis des textes ne sont pas repris (le site utilise des icônes) ; le bandeau « Pour basketteurs · volleyeurs · athlètes explosifs » et la carte « 56 → 88 cm » de l'accueil sont conservés ; les sections non remplacées (problème, méthode, FAQ, 6 programmes, etc.) restent en place.

### Mission 05 — Demandé / Réalisé / Testé / Validé

| Élément demandé | Réalisé | Testé | Validé |
| --- | --- | --- | --- |
| « Le parcours en données » : même contenu, 2 lignes de 3, plus aéré | Oui — plus de boîtes, séparateurs discrets, chiffres sur une ligne ; **mêmes 6 libellés** | Oui — captures ordinateur et mobile | Non |
| Photo et intro : voile léger, photo rapprochée | Oui — voile dégradé, colonnes resserrées, titre équilibré (plus de mot isolé) | Oui | Non |
| « Ce que je propose » : icônes, espacements | Oui — 3 icônes simples, cartes plus aérées | Oui | Non |
| Bouton final plus visible | Oui — plus grand, ombre, pleine largeur sur mobile | Oui | Non |
| Boutons « Bientôt disponible » clairement inactifs | Oui — contour en pointillés, fond léger, curseur « interdit » | Oui | Non |
| Lien systeme.io sur tous les boutons d'inscription, nouvel onglet, formulaire temporaire supprimé | Oui — 5 boutons (accueil, À propos ×2, Athletik Hub, Inscription) ; formulaire `inscription` supprimé | Oui — 5/5 en nouvel onglet, 0 lien `/inscription` restant ; **lien non testé en ligne** (domaine bloqué depuis l'environnement) | Non |

**Preuve « aucun texte modifié » :** texte visible comparé page par page avant/après : identique sur 14 pages ;
seule `/inscription` diffère, uniquement par la suppression du formulaire (« C'est noté. », champ email).
47/47 phrases validées toujours présentes. Contrastes 0 échec, zones tactiles 0, 0 débordement.

### Mission 06 — Athletik Hub (instruction de Dola)

Textes modifiés sur `/application`, et seulement eux : les deux boutons web-app (haut et bas de page, même lien)
passent de « Accéder à l'application » à **« Accès immédiat à la version web »** ; le titre du bloc stores passe de
« L'application arrive bientôt sur App Store et Play Store. » à **« Bientôt sur les stores »**. Boutons App Store /
Google Play inchangés (inactifs). Vérifié : 10/10 phrases attendues, 0 autre page modifiée, contrastes 0 échec, zones tactiles 0.

### Mission 07 — Élévation du site (instruction de Dola, relayée par Alassane)

**Appliqué (forme, sans changer un texte ni une couleur) :** sections plus espacées (`py-32` dès sm), cartes plus aérées
(`p-8`), titres de section plus grands sur ordinateur (`lg:text-5xl`), titres équilibrés (plus de mot isolé), texte courant
de lecture à 16 px sur mobile. Vérifié : texte visible identique sur 15/15 pages, contrastes 0 échec, zones tactiles 0,
0 débordement (60 combinaisons).

**Déjà présent, rien à faire :** menu flouté au défilement, boutons ≥ 44 px, survol avec élévation de 2 px, cartes arrondies
avec ombre légère, alternance de fonds.

**Non appliqué — textes (à clarifier avant toute action) :**
1. 9 des « anciens » textes cités n'existent pas sur le site ; seuls « En savoir plus », « Mon parcours » et « S'inscrire » existent.
2. « 90 jours / 8 territoires / missions » décrit le livre alors que le livre vendu est *Les Secrets de la Détente Verticale*
   (4 parties, 6 programmes) ; « Athletik Master » est un autre produit, non présenté sur le site (décision d'Alassane).
3. « Télécharge l'application gratuitement », « App Store / Play Store » : aucun lien de store n'existe ; gratuité non confirmée.
4. « Confidentialité garantie — je ne partage jamais tes informations » : engagement juridique non vérifié (systeme.io traite les données).
5. « 3 piliers » et « Section Solution » sont de **nouvelles sections** alors que la consigne interdit d'en ajouter.
6. « Qui suis-je ? » remplace l'histoire validée et ses preuves (10 000 €, 4 ans, ISSA, NBA/NFL).
7. Le champ « Ton adresse email » exige un formulaire : il a été supprimé (mission 05) au profit du lien systeme.io.

**Non appliqué — forme :** animation d'apparition au défilement (elle avait rendu du contenu invisible en juillet) ; bloc
« Me contacter » du pied de page (aucun email professionnel disponible).

## Constat Netlify (3 décembre, lecture seule via l'accès Netlify)

- **La production suit la branche `claude/alassane-coaching-astro-K52VA`, pas `main`.** Les déploiements
  « production » récents sont tous issus de `K52VA` (3 déc. 09:44 et 10:43, état « ready », publiés sur
  `alassanecoaching.com`). Aucun déploiement de `main` n'apparaît.
- Conséquence : **chaque push sur `K52VA` met le site en ligne immédiatement**. Les modifications des
  missions 02 et 03 sont donc en ligne depuis leurs pushs respectifs, avant les validations. Les
  affirmations « rien n'est en ligne tant que la PR n'est pas fusionnée » étaient fausses.
- Le contenu de production est identique à celui de `main` (la PR #8 n'a fait que fusionner la même
  arborescence). Rien à re-déployer pour ça.
- L'échec de build de `main` (catégorie « Mental ») n'avait donc pas d'effet sur le site en ligne.
- **Aucun formulaire détecté par Netlify** (liste vide, `forms: not enabled`) : les 4 formulaires
  (`contact`, `bilan`, `newsletter`, `quiz-lead`) ne sont probablement pas collectés. À corriger en priorité.
- Non vérifiable depuis l'environnement : l'ouverture des pages en ligne (domaine et `netlify.app` bloqués).

**Décisions à prendre (Dola / Alassane, dans l'interface Netlify) :**
1. Passer la branche de production de `K52VA` à `main` (Site configuration → Build & deploy → Branches).
2. Activer la détection des formulaires (Site configuration → Forms), puis relancer un déploiement et
   tester un envoi.

## Volontairement non traité

- Titre « PERSONNELLEMENT » de la page Contact en mobile : à confirmer avec la vraie police
  Oswald avant toute correction.
- Images `alassane-action-1.jpg` / `alassane-action-2.jpg` (non utilisées) et `og-default.svg` (source
  de l'image de partage) : **conservées**, ce sont des fichiers d'Alassane / des références ; suppression
  à décider par lui.
- Systeme.io, App Store, Google Play, YouTube, TikTok, email pro : attente de décision.
- Mentions légales : données personnelles à fournir par Alassane.
- Contenu, textes et offres : non modifiés.

## Décisions en attente d'Alassane (le fond)

1. « 10 ans de terrain et de recherche » (accueil, blog) vs 4 ans dans les références : quel chiffre ?
2. « 900+ athlètes » : formulations différentes selon les pages (testés, coachés, évalués, accompagnés) — laquelle retenir ?
3. Offre « 3 jours gratuits » : existe-t-elle, comment est-elle délivrée, et où doit mener le dernier bouton du quiz (aujourd'hui `/livre`) ?
4. Lien Amazon unique `amzn.eu/d/092iFpv4` pour Kindle et papier : confirmer, ainsi que les prix.
5. Promesses « accès par email dans les minutes », « livraison internationale », « Athletik Hub inclus » : exactes ?
6. Mentions légales : SIRET, statut, adresse, politique RGPD.
7. Systeme.io, App Store, Google Play : à ajouter ou pas prévu ?
8. Email pro, YouTube, TikTok : liens à fournir. Vidéo YouTube `i2_HPT3Catc` : à confirmer.
9. Branche `claude/alassane-coaching-astro-d6n3ki` (son contenu est strictement identique à `main` — vérifié —, seuls les identifiants de commits diffèrent ; la supprimer ne fait perdre aucun travail) : supprimer ou garder ?

## À venir

- Mesure Lighthouse sur le site réel (jamais exécutée).
- Message de confirmation après inscription à la newsletter.
- Garde-fou de build contre les erreurs de contenu (ex. vérification avant déploiement).
- Poids du dépôt : PNG source de 10 Mo du mockup du livre.
- Titre Contact mobile : confirmation avec Oswald réel.
- Tests Firefox / Safari et sur vrai téléphone.

## Mission 07 — textes appliqués (4 décembre)
- Appliqués d'après les 7 réponses d'Alassane : accueil, À propos, Athletik Hub, Livre, Inscription (voir PROJECT_LOG.md).
- Non repris : « 90 jours / 8 territoires », sections « 3 piliers » / « Solution », formulaire de capture (bouton systeme.io direct).
- **Points à confirmer par Alassane** : « Télécharge l'application gratuitement » alors que les stores sont « Bientôt disponible »
  (la version web est, elle, disponible) ; « communauté » et « contenus exclusifs » dans l'app (à vérifier) ; bouton d'accueil
  « Faire mon bilan gratuit » devenu « Découvrir l'accompagnement » (perd « gratuit », facile à rétablir) ; ancien bloc communauté
  de l'accueil et accroche « Basketteur, volleyeur… » retirés ; page de politique de confidentialité = mission ultérieure.
- Toujours en attente : production Netlify → `main`, détection des formulaires, aperçu de PR, liens stores, email pro/YouTube/TikTok,
  mentions légales (SIRET/RGPD), lien systeme.io à tester en ligne.

