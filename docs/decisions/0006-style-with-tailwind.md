# 0006. Styler l'interface avec Tailwind CSS

Statut : acceptée, 2026-12-11

## Contexte

L'écran est un outil interne de caisse : il doit être clair et soigné, sans identité visuelle forte. L'équipe qui reprendra le projet doit pouvoir le modifier sans apprendre une feuille de style maison.

## Décision

Tailwind CSS, branché sur Vite par son plugin officiel. Les classes utilitaires sont écrites directement dans `App.tsx`, `styles.css` ne fait qu'importer Tailwind. Pas de thème personnalisé : la palette et les espacements par défaut suffisent, avec une seule couleur d'accent.

## Conséquences

Le style se lit à côté du balisage et reste cohérent sans règles CSS à maintenir. Deux dépendances de développement en plus (`tailwindcss`, `@tailwindcss/vite`). Les classes allongent un peu le JSX.
