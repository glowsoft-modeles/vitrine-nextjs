# Page de présentation (Next.js)

Une page d'accueil et une page de contact pour présenter une activité : accroche, services, démarche, témoignages, coordonnées et horaires. « Atelier Rivage » est une entreprise imaginaire, là pour montrer un site rempli.

Modèle de départ Bastide (`vitrine-nextjs`), écrit par Glowsoft. Il se construit et se déploie sans modification.

## Le personnaliser

- **Le texte** : tout est dans `contenu.ts` (nom, phrases, services, chiffres, témoignages, adresse, horaires). Les pages n'ont pas à être touchées.
- **Les couleurs et les polices** : en tête de `app/globals.css` (`--accent`, `--fond`, `--titres`…).
- **Les pages** : `app/page.tsx` (accueil) et `app/contact/page.tsx`. Une nouvelle page = un dossier dans `app/` avec un `page.tsx`.

À votre IA, vous pouvez dire par exemple : « Remplace Atelier Rivage par ma boulangerie, avec mes horaires et mon adresse. »

## Variables

Aucune variable requise.
