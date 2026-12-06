# CLAUDE.md — Contexte projet Alassane Coaching

> Ce fichier est la **source de vérité** du projet. En cas de doute, il prime sur tout
> autre fichier. Toute décision listée ici est **figée** : ne pas la remettre en question
> ni l'inventer autrement.
>
> **Mise à jour du 2 décembre 2026 (mission 02)** : police, tarifs, pages, blog et boutons
> d'achat alignés sur le site réel (valeurs confirmées par l'audit de la mission 01).
> Le fond (offre, chiffres clés, textes) n'a pas été modifié. Les points en attente de
> décision d'Alassane sont listés dans `PROJECT_STATUS.md`.

---

## 1. Le projet en une phrase

Site vitrine + blog en **français**, dont le but n°1 est de **vendre le livre
« Les Secrets de la Détente Verticale »** et de convertir les visiteurs vers
**Athletik Hub** (application 100 % gratuite).

Le site doit **vendre, rassurer et créer de la confiance** — pas seulement être beau.

---

## 2. Stack technique (FIGÉE)

| Outil | Rôle |
| --- | --- |
| **Astro** | Framework principal (SSG). Pages en `.astro`, blog en content collections Markdown. |
| **Netlify** | Hébergement + CI/CD + **Netlify Forms** pour le formulaire de contact. |
| **React (îlots Astro)** | UNIQUEMENT pour l'interactif : popup quiz Athletik Hub, formulaire. Pas ailleurs. |
| **Tailwind CSS** | Styling. Couleurs de marque en variables (voir §4). |

Contraintes : **français uniquement**, responsive mobile-first, rapide, code clair et
réutilisable, **Lighthouse 90+** visé sur toutes les catégories. Pas de code inutile.

> ⚠️ Il existe un ancien export Figma Make en **React/Vite** (dossier séparé). Il sert
> **uniquement de référence visuelle**. Ne pas l'importer ni le compiler. On reconstruit en Astro.

---

## 3. Arborescence (9 pages + 6 articles de blog)

| Page | URL | Objectif |
| --- | --- | --- |
| Accueil | `/` | Hook, problème, méthode, histoire, livre, Athletik Hub, vidéo, newsletter + popup quiz |
| Le Livre | `/livre` | **Page de vente principale** → achat Amazon |
| Athletik Hub | `/application` | Présenter l'application incluse avec le livre |
| À propos | `/a-propos` | Storytelling, crédibilité, confiance |
| Réserver un bilan | `/bilan` | Formulaire de bilan athlétique gratuit (Netlify Forms) |
| Blog | `/blog` | Liste des articles publiés (6) |
| Article | `/blog/[slug]` | Template dynamique, généré depuis `src/content/blog/` |
| Contact | `/contact` | Formulaire Netlify + réseaux + FAQ |
| Mentions légales | `/mentions-legales` | Obligations légales (à compléter par Alassane) |
| Inscription | `/inscription` | Page « être prévenu » : bouton vers l'inscription systeme.io (nouvel onglet) |
| Page introuvable | `404` | Page d'erreur personnalisée (noindex, hors sitemap) |

Composants globaux : **Navbar** (logo gauche, 7 liens, icône Instagram — YouTube dès que le
lien existe —, CTA or « Acheter le livre », hamburger mobile) et **Footer** (logo + baseline,
navigation, liens livre, réseaux, newsletter, mentions légales, © 2026).

---

## 4. Identité visuelle (FIGÉE)

| Élément | Valeur |
| --- | --- |
| Couleur primaire | **Navy `#1B2A4A`** — fonds sombres, titres, navbar |
| Couleur secondaire | **Or `#C5A44E`** — accents, CTA, liens |
| Fond clair | Blanc `#FFFFFF` / Crème `#F5F3EE` (alternance de sections) |
| Police titres | **Oswald** (condensée) — H1/H2 en majuscules italiques, H3/H4 en casse normale |
| Police corps | **Inter** (sans-serif) — paragraphes, boutons |

> Note typo : la spec initiale prévoyait Georgia. Les titres sont passés à Oswald à la
> demande d'Alassane (style « broadcast sportif », proche de la couverture du livre).
> Oswald n'existe pas en italique : le navigateur simule l'oblique.

> Variantes dérivées pour l'accessibilité (contrastes WCAG AA) : **`gold-ink` `#836820`** pour le
> petit texte doré sur fond clair, **`gold-dark` `#A98A3C`** pour les prix et grands titres sur fond
> clair. L'or de marque `#C5A44E` reste réservé aux fonds sombres et aux boutons.

Définir ces couleurs/polices en variables Tailwind/CSS dès le départ — ne JAMAIS coder une
couleur de marque en dur dans un composant.

---

## 5. Le livre & l'offre (FIGÉ)

- **Titre :** Les Secrets de la Détente Verticale
- **Format :** 378 pages · 4 parties · 6 programmes · 1 application incluse
- **Prix :** Kindle **9,69 €** · Papier **35,95 €** (Athletik Hub inclus dans les deux)
  — source unique : `src/config/site.ts` (`BOOK`).
- **Boutons d'achat :** liens Amazon actifs (plus de mode « Bientôt disponible »). Un seul
  lien (`https://amzn.eu/d/092iFpv4`) sert pour les deux formats ; sa confirmation par
  Alassane est en attente (voir `PROJECT_STATUS.md`).

### Les 4 parties du livre
1. **Science du saut** — les 8 lois de la détente, anatomie/biomécanique/physiologie, triple extension, pliométrie, force/puissance/mobilité, nutrition/récupération/blessures.
2. **Les Méthodes** — la méthode **MENER**, le calcul du **NPI** (Niveau de Performance Individuel), création de programme sur mesure, tests & profils athlétiques.
3. **Les 6 Programmes** (voir §6).
4. **Ressources** — conseils de coach, annexes, glossaire, bibliographie scientifique.

---

## 6. Les 6 programmes Athletik Hub (FIGÉ)

1. **Elite Athlete** — athlètes confirmés qui veulent aller chercher leurs limites
2. **Vertical Dunk** — un seul objectif : t'amener à dunker
3. **Triphasique** — 3 phases progressives, détente complète et durable
4. **SHRED Explose** — la fondation explosive pour bien démarrer
5. **Microtraining** — haute intensité, peu de temps, zéro compromis
6. **EXPLOSE+** — puissance maximale pour athlètes avancés

---

## 7. Règles de contenu (IMPORTANT)

- **Blog : 6 articles publiés** (content collection Markdown dans `src/content/blog/`,
  template `/blog/[slug]`). Catégories autorisées par le schéma (`src/content.config.ts`) :
  Entraînement, Nutrition, Science, Mindset, Témoignages. Une catégorie hors de cette liste
  fait échouer le build. Pas d'article fictif : seuls de vrais articles sont publiés.
- **Vidéos :** composant réutilisable `VideoEmbed` (placeholder propre si aucun ID YouTube).
  Une vidéo de présentation (ID `i2_HPT3Catc`) est intégrée sur l'accueil et sur `/bilan`
  (confirmation de l'origine par Alassane en attente). **Aucune vidéo fictive affichée.**
- **Pas de fausses preuves ni faux témoignages.** Les chiffres ci-dessous sont les vraies
  données d'Alassane et peuvent être utilisés :
  - 56 cm → 88 cm (progression personnelle sur 4 ans)
  - 10 000 € investis en formations
  - Certification **ISSA**
  - Formation privée aux **États-Unis avec des coachs NBA/NFL**
  - 900+ athlètes testés (challenge +7 cm)
- **Décisions de contenu d'Alassane (3 décembre 2026, transmises par Dola) :** aucun témoignage ni
  avis tant qu'il n'y en a pas de vrais ; **Athletic Master** non présenté (aucun prix, garantie ni
  contenu) ; l'histoire « Nanterre / détection » est retirée du site ; les vraies preuves (10 000 €,
  4 ans, ISSA, États-Unis, NBA/NFL, 900+) sont conservées ; Athletik Hub sera sur App Store et
  Play Store (boutons « Bientôt disponible » en attendant les liens) ; la phrase « Dieu est grand… »
  n'est pas publiée tant qu'Alassane ne l'a pas confirmée.
  **Mission 07 (4 décembre)** : l'application est 100 % gratuite (pastilles « Bientôt disponible — Téléchargement
  gratuit », aucun lien de store cliquable) ; aucune section ajoutée ; pas de description « 90 jours / 8 territoires » ;
  mention « Confidentialité garantie — je ne partage jamais tes informations. » conservée.
- **Photos (vraies, à placer dans `/src/assets/`, optimisées WebP) :**
  - *Portrait pro* → page À propos (hero), section histoire, crédibilité.
  - *Photo action terrain 1* (démonstration d'exercice en extérieur, coaching) → section
    « Mon histoire » accueil ou crédibilité À propos.
  - *Photo action terrain 2* (postures explosives en extérieur) → Hero accueil ou section
    Athletik Hub (énergie, dynamisme).
  - Privilégier ces photos réelles partout où une « image d'athlète en action » est demandée.
    Aucune stock photo.

---

## 8. Lead magnet — Popup Athletik Hub

Popup qui apparaît après quelques secondes sur le site, premium et marketing. Le quiz **qualifie** le
visiteur puis l'envoie vers l'application pour son programme complet : **aucun nom de programme n'est
affiché** dans le popup. L'e-mail est facultatif.

- **Titre :** Quel programme est vraiment fait pour toi ?
- **Corps :** Tu passes ton temps à chercher le bon programme… sans être sûr de faire le bon choix ? Réponds à
  3 questions rapides. Découvre ce qui correspond vraiment à tes objectifs. Et retrouve toute ta progression
  dans Athletik Hub — ton compagnon de progression, toujours avec toi.
- **Questions :** niveau · objectif (4 choix) · temps disponible.
- **Étape e-mail (facultative) :** « Une dernière chose » — e-mail + case « Recevoir des conseils par
  e-mail » (obligatoire pour envoyer) ; mentions « Votre email reste privé et ne sera jamais partagé. » et
  « J'accepte de recevoir des conseils par email. Je peux me désinscrire à tout moment. » ; bouton « Passer
  cette étape ». Envoi vers le formulaire Netlify `quiz-lead` (à remplacer plus tard par Tally / Systeme.io).
- **Page de fin :** « C'est prêt. Bienvenue sur la bonne voie. Ton analyse est prête pour toi. Ouvre Athletik
  Hub et commence à progresser dès aujourd'hui. » + bouton « 🚀 Découvrir mon programme »
  (`ATHLETIK_HUB_URL`, nouvel onglet) + « Ton programme, tes séances, tes progrès — tout au même endroit. »
- **Profil enregistré avec le contact (jamais affiché) — validé par Alassane, 5 décembre 2026 :** détente et
  hauteur de saut → Vertical Dunk ; puissance et explosivité → EXPLOSE+ ; progresser sans me blesser →
  Triphasique ; je débute / bases solides → Microtraining (peu de temps) ou SHRED Explose. Elite Athlete
  n'est pas suggéré.
- **CTA secondaire :** `Continuer ma lecture`
- Composant React (îlot Astro).

---

## 9. Direction copywriting

Ton : **direct, humain, terrain, premium, clair, vendeur sans être agressif.** Phrases
courtes. On sent un coach qui a vécu ce qu'il enseigne, pas une marque froide.

Angle central : **« Un livre. Une app. Un système complet pour construire ta détente verticale. »**

Structure récurrente **BEFORE / AFTER / BRIDGE** :
- *Before* : l'athlète stagne, s'entraîne sans système.
- *After* : il comprend, mesure, progresse, sait quoi faire.
- *Bridge* : le livre + Athletik Hub.

Le copy final, page par page, est fourni dans le prompt principal (`PROMPT-CLAUDE-CODE.md`).

---

## 10. SEO & perf

- Meta `title` + `description` uniques par page · Open Graph + Twitter Card
- Sitemap XML auto (intégration Astro) · images **WebP** + lazy loading
- Schema.org : `WebSite` + `Organization` (accueil), `Book` + `FAQPage` (livre),
  `SoftwareApplication` (application), `Person` (à propos), `BlogPosting` (articles)

---

## 11. Réseaux & contact

- Instagram : **@alassanecoaching**
- YouTube : (lien à fournir) · TikTok : (lien à fournir)
- Email pro : `<!-- TODO: email pro -->`
- Formulaire : Netlify Forms · champs Prénom, Email, Sujet (Commande / Athletik Hub /
  Programme / Autre), Message · message de confirmation après envoi.
- Quatre formulaires Netlify au total : `contact`, `bilan`, `newsletter`, `quiz-lead`.
- Liens dans `src/config/site.ts` : `COMMUNITY_URL` (inscription systeme.io, renseigné : tous les
  boutons « Je m'inscris… » l'ouvrent dans un nouvel onglet) et `STORE_LINKS` (App Store / Google
  Play) : vides tant que les liens n'existent pas, les boutons affichent « Bientôt disponible ».
