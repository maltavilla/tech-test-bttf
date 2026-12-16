# 0007. Reconnaître les titres des boîtiers et la forme courte

Statut : acceptée, 2026-12-16. Remplace l'[ADR 0003](0003-recognize-only-back-to-the-future-n.md).

## Contexte

L'énoncé écrit ses exemples « Back to the Future 1 », « Back to the Future 2 », « Back to the Future 3 ». Les boîtiers portent d'autres titres : « Back to the Future », « Back to the Future Part II » et « Back to the Future Part III ». Au comptoir, le vendeur peut aussi recopier le boîtier ou taper la forme courte usuelle, « BTTF 2 ». La règle de l'ADR 0003 ne reconnaissait que « Back to the Future N » : ces titres étaient facturés comme d'autres films, 20 € au lieu de 15 € et hors remise.

## Décision

Chaque ligne non vide est un film ; les lignes vides sont ignorées et il n'y a pas de quantité (« 2x ») : un DVD acheté deux fois s'écrit sur deux lignes. Une ligne est un volet de la saga si elle vaut « Back to the Future N » ou « BTTF N », où N est le numéro d'un volet du catalogue, en chiffres (2) ou en chiffres romains (II), précédé ou non de « Part » comme sur les boîtiers. « Back to the Future » seul est le premier volet, dont le boîtier ne porte pas de numéro. La casse, les espaces et la ponctuation ne comptent pas. Toute autre ligne est un autre film à 20 €.

## Conséquences

Les exemples de l'énoncé, les titres des boîtiers et la forme courte se saisissent tels quels : un test reprend les cinq exemples écrits comme dans l'énoncé. Le titre français (« Retour vers le futur 2 ») et les fautes de frappe restent des autres films à 20 €, et le détail ligne par ligne le montre au vendeur.
