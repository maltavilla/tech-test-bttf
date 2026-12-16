# 0002. Stocker les prix en centimes

Statut : acceptée, 2026-12-11

## Contexte

En JavaScript, les nombres à virgule donnent des erreurs d'arrondi : `0.1 + 0.2` vaut `0.30000000000000004`. Un total de caisse doit être juste au centime.

## Décision

Tous les montants sont des entiers en centimes, du type `Cents` : un nombre marqué, créé par `cents()`, qu'un nombre ordinaire ne peut pas remplacer. Un DVD de la saga vaut `cents(1500)`. La conversion en euros se fait uniquement à l'affichage, avec `Intl.NumberFormat` en `fr-FR`, toujours avec les centimes : « 36,00 € » plutôt que « 36 », car un total peut ne pas être entier (40,50 €).

## Conséquences

Les additions et les multiplications restent exactes. Le seul calcul qui peut produire une fraction de centime, la remise, est arrondi explicitement ([ADR 0004](0004-round-discount-to-nearest-cent.md)).
