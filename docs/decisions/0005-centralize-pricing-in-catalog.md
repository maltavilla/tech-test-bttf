# 0005. Centraliser les prix et les paliers dans catalog.ts

Statut : acceptée, 2026-12-11

## Contexte

L'énoncé ne dit pas qui fait évoluer les prix. Hypothèse : des changements rares, faits par l'équipe technique.

## Décision

Les volets, les prix et les paliers de remise sont regroupés dans `src/pricing/catalog.ts`. Les paliers sont une table (nombre de volets différents → pourcentage), pas des conditions dans le calcul.

## Conséquences

Changer un prix, ajouter un volet ou un palier revient à modifier une ligne de ce fichier, sans toucher au calcul. Chaque changement passe par un commit et un déploiement. Si le client veut gérer ses prix lui-même, une interface d'administration est proposée comme évolution.
