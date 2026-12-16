# 0004. Arrondir la remise au centime le plus proche

Statut : acceptée, 2026-12-11

## Contexte

À 15 €, les remises de 10 % et 20 % tombent toujours sur un nombre entier de centimes. Si un prix change, ce n'est plus le cas : 10 % de 2 volets à 12,99 € font 259,8 centimes.

## Décision

La remise est calculée sur le sous-total de la saga, puis arrondie une seule fois au centime le plus proche. Un demi-centime est arrondi au centime supérieur, en faveur du client.

## Conséquences

Le total reste un entier en centimes, quel que soit le prix. Un seul arrondi par commande, donc pas d'écart qui s'accumule ligne par ligne. Un test couvre ce cas.
