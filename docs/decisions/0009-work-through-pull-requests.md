# 0009. Passer par des pull requests

Statut : acceptée, 2026-12-16

## Contexte

Jusqu'à la version 1.1.0, le mainteneur poussait directement sur `main`, et la CI vérifiait le code une fois publié. Le projet doit poser les bases du travail d'une équipe : relecture, historique lisible, `main` toujours vert.

## Décision

Après la version 1.1.0, personne ne pousse directement sur `main`. Chaque changement part d'une branche courte et passe par une pull request, qui suit le modèle de `.github/pull_request_template.md`. La fusion attend la CI verte sur Node 22, 24 et 26, sur une branche à jour avec `main`. Avec un seul mainteneur, l'approbation n'est pas obligatoire. Elle le deviendra dès qu'un deuxième développeur rejoindra le projet, avec une règle de protection de `main` dans les réglages du dépôt : ni push direct, ni push forcé, ni suppression, administrateurs compris.

## Conséquences

Rien n'arrive sur `main` sans CI verte, et chaque changement a sa page de discussion. Un changement demande quelques minutes de plus. Tant que le projet n'a qu'un mainteneur, GitHub n'impose pas ces règles : c'est à lui de les suivre.
