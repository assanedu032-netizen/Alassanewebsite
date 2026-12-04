# Alassane Coaching

Site vitrine + blog (français) pour vendre le livre **« Les Secrets de la Détente
Verticale »** et convertir vers **Athletik Hub**. Construit en **Astro + Tailwind**,
hébergé sur **Netlify** : https://alassanecoaching.com

> La source de vérité du projet est [`CLAUDE.md`](./CLAUDE.md) (stack, identité,
> prix, programmes, règles de contenu). En cas de doute, il prime.
> Organisation du travail : [`AGENTS.md`](./AGENTS.md) · contexte : [`PROJECT_CONTEXT.md`](./PROJECT_CONTEXT.md)
> · avancement : [`PROJECT_STATUS.md`](./PROJECT_STATUS.md) · historique : [`PROJECT_LOG.md`](./PROJECT_LOG.md).

## Stack

- **Astro 5** (SSG) — pages `.astro`, blog en content collections Markdown
- **Tailwind CSS v4** (via `@tailwindcss/vite`) — couleurs/polices en variables (`src/styles/global.css`)
- **React 19** (îlots Astro) — uniquement le popup quiz Athletik Hub
- **Netlify** — hébergement, déploiement automatique, Netlify Forms (4 formulaires)

## Démarrage

Node 22 (voir `netlify.toml`).

```bash
npm install
npm run dev      # serveur de dev sur http://localhost:4321
npm run build    # build de production dans /dist
npm run preview  # prévisualise le build
npx astro check  # vérification des types
```

## Structure

```
src/
├── assets/            # photos et mockups (optimisés en WebP au build)
├── components/        # Navbar, Footer, Newsletter, VideoEmbed, quiz/QuizPopup.tsx
├── config/site.ts     # liens, réseaux, prix, lien Amazon, 6 programmes (source unique)
├── content/blog/      # articles Markdown (6 publiés)
├── content.config.ts  # schéma de la collection blog (catégories autorisées)
├── layouts/           # BaseLayout (SEO/OG/JSON-LD réutilisable)
├── pages/             # voir tableau ci-dessous
└── styles/global.css  # @theme : navy #1B2A4A, or #C5A44E, crème #F5F3EE, Oswald + Inter
public/                # favicon, images de partage (OG), robots.txt
```

## Pages

| URL | Rôle |
| --- | --- |
| `/` | Accueil — hook, problème, méthode, histoire, livre, Athletik Hub, vidéo, newsletter |
| `/livre` | Page de vente principale → achat Amazon |
| `/application` | Athletik Hub, l'application incluse avec le livre |
| `/a-propos` | Storytelling & crédibilité |
| `/bilan` | Réservation d'un bilan athlétique gratuit |
| `/contact` | Formulaire Netlify + FAQ + réseaux |
| `/inscription` | Capture d'email « être prévenu » (ou lien systeme.io) |
| `/blog` | Liste des articles publiés |
| `/blog/[slug]` | Article (généré depuis `src/content/blog/`) |
| `/mentions-legales` | Mentions légales (à compléter) |

## Ajouter un article de blog

1. Créer un fichier `.md` dans `src/content/blog/` avec le front-matter : `title`,
   `description`, `date`, `category`, `readingTime` (facultatif), `draft` (facultatif).
   Si `title` dépasse 60 caractères ou `description` 155, ajouter `seoTitle` /
   `seoDescription` (facultatifs) : ils ne servent que pour le `<title>` et la meta description,
   le texte affiché reste `title` / `description`.
2. `category` doit être l'une de : `Entraînement`, `Nutrition`, `Science`, `Mindset`,
   `Témoignages`. Toute autre valeur fait **échouer le build** (et donc le déploiement).
3. Lancer `npm run build` avant de pousser.

## Accessibilité et SEO

- Contrastes WCAG AA : petit texte doré sur fond clair = `text-gold-ink` ; prix et grands titres = `text-gold-dark` ; textes secondaires `text-navy/70` minimum (`text-cream/60` sur fond sombre).
- Zones tactiles ≥ 44 px sur mobile pour les liens et boutons autonomes.
- Titres ≤ 60 caractères, descriptions 70–155 caractères. Page `404` en `noindex`.

## Formulaires (Netlify Forms)

`contact`, `bilan`, `newsletter`, `quiz-lead`, `inscription` — tous avec honeypot anti-spam. Netlify les
détecte au build (`data-netlify="true"`).

## Liens à renseigner

Dans `src/config/site.ts` : `COMMUNITY_URL` (inscription systeme.io) et `STORE_LINKS`
(App Store, Google Play). Vides = boutons d'inscription vers `/inscription`, boutons des stores
« Bientôt disponible ».

## À compléter (TODO)

Voir [`PROJECT_STATUS.md`](./PROJECT_STATUS.md) pour la liste à jour (décisions en attente
d'Alassane, liens YouTube/TikTok, email pro, mentions légales, intégration newsletter).

## Déploiement Netlify

Le fichier [`netlify.toml`](./netlify.toml) configure le build (`npm run build` → `dist`),
les en-têtes de sécurité et le cache des assets. Un build en échec n'est pas publié : le site
reste alors sur le dernier déploiement réussi.
