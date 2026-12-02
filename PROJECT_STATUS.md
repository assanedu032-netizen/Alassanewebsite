# PROJECT_STATUS.md — Avancement des missions

> Dernière mise à jour : 2 décembre 2026.
> Statuts : EN COURS · CORRECTION · VALIDATION · ATTENTE ALASSANE · TERMINÉ.

## Missions

| N° | Intitulé | Statut | Détail |
| --- | --- | --- | --- |
| 00 | Prise de connaissance de l'organisation | TERMINÉ | Règlement lu, aucune modification. |
| 01 | Audit complet du site existant (fond + forme) | TERMINÉ | Rapport remis à Dola. Notes de Claude : exhaustivité 7, fiabilité 8, clarté 8 (sous le seuil de 9, limites expliquées). |
| 02 | Corrections urgentes et mise à jour de la documentation | VALIDATION | Voir ci-dessous. |

### Mission 02 — Demandé / Réalisé / Testé / Validé

| Élément demandé | Réalisé | Testé | Validé |
| --- | --- | --- | --- |
| Catégorie de l'article « résistance mentale » : `Mental` → `Mindset` | Oui | Oui — `npm run build` : 14 pages, 0 erreur ; `astro check` : 0 erreur | Non |
| Débordement du bouton « S'inscrire » du pied de page | Oui — formulaire du pied de page empilé à toutes les largeurs, champ `min-w-0` | Oui — 50 combinaisons page × largeur (390, 768, 1024, 1280, 1440 px) : plus aucun défilement horizontal causé par le pied de page ; contrôle visuel à 1024 et 1440 px | Non |
| `CLAUDE.md` à jour | Oui (police, tarifs, pages, blog, boutons d'achat, schémas, formulaires) | Relecture | Non |
| `README.md` à jour | Oui | Relecture | Non |
| 4 fichiers de suivi | Oui | Relecture | Non |

Limites de test : Chromium uniquement (Firefox et Safari non testés) ; polices Google non
chargées pendant les mesures (polices de secours) ; site en ligne non vérifiable depuis
l'environnement de travail.

**Point bloquant avant « TERMINÉ » :** les corrections sont sur la branche de travail
`claude/alassane-coaching-astro-K52VA`, pas encore sur `main`. Tant qu'elles ne sont pas
fusionnées dans `main`, Netlify ne publie rien de nouveau. La fusion (pull request) attend
une demande explicite d'Alassane ou de Dola.

## Volontairement non traité (mission 02)

- Titre « PERSONNELLEMENT » de la page Contact en mobile : à confirmer avec la vraie police
  Oswald avant toute correction (le seul défilement horizontal restant dans les mesures).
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

## À venir (issu de l'audit, forme — à prioriser par Dola)

- Contrastes de certains textes (or sur blanc/crème, gris clairs) sous 4,5:1.
- Zones tactiles trop petites en mobile (liens du menu et du pied de page, questions FAQ).
- Page 404 dédiée.
- Prix codés en dur dans le JSON-LD de `/livre` : les lire depuis `site.ts`.
- Factorisation : icône Instagram (3 copies), classes de champs de formulaire (10 copies).
- Nettoyage : CSS inutilisé (`.fade-up`, `.btn-soon`, `.stat-xxl`, `.gold-line`), images
  inutilisées (`alassane-action-1/2`, `og-default.svg`), PNG source de 10 Mo du mockup du livre.
- Titres SEO jusqu'à 95 caractères et descriptions jusqu'à 204 (coupés par Google).
- Mesure Lighthouse sur le site réel (jamais exécutée).
- Message de confirmation après inscription à la newsletter.
- Garde-fou de build contre les erreurs de contenu.
