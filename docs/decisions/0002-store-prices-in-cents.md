# 0002. Stocker les prix en centimes

Statut : acceptée, 2026-12-11

## Contexte

En JavaScript, les nombres à virgule donnent des erreurs d'arrondi : `0.1 + 0.2` vaut `0.30000000000000004`. Un total de caisse doit être juste au centime.

## Décision

Tous les montants sont des entiers en centimes, typés avec l'alias `Cents`. Un DVD de la saga vaut 1500. La conversion en euros se fait uniquement à l'affichage, avec `Intl.NumberFormat` en `fr-FR`.

## Conséquences

Les additions et les multiplications restent exactes. Le seul calcul qui peut produire une fraction de centime, la remise, est arrondi explicitement ([ADR 0004](0004-round-discount-to-nearest-cent.md)).
