# 0001. Utiliser Vite plutôt que Next.js

Statut : acceptée, 2026-12-11

## Contexte

L'utilisateur est le vendeur de la boutique, derrière son comptoir. L'application est un outil interne de caisse : pas de référencement, pas de rendu serveur, une seule page.

## Décision

Application monopage React, construite avec Vite.

## Conséquences

Configuration minimale et démarrage instantané. Le build produit des fichiers statiques, que n'importe quel hébergement statique peut servir, sans serveur applicatif. Une vitrine publique référencée serait un autre besoin, à cadrer séparément.
