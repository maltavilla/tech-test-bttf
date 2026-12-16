# 0008. Signaler les titres proches de la saga

Statut : acceptée, 2026-12-16

## Contexte

Un titre mal saisi (« Back to the Futur 2 ») ou absent du catalogue (« Back to the Future 4 ») est facturé comme un autre film, comme le veut l'énoncé. Il s'affichait avec le même badge gris qu'un vrai autre film : rien n'attirait l'œil du vendeur, qui pouvait encaisser 20 € au lieu de 15 € et faire perdre la remise au client.

## Décision

Une ligne non reconnue est « à vérifier » si elle contient « Back to the Future », « BTTF » ou le titre français « Retour vers le futur », ou si deux fautes de frappe au plus la séparent d'un titre reconnu (distance de Levenshtein, sans la casse, les espaces ni la ponctuation). Elle reste facturée comme un autre film, avec un badge rouge « À vérifier » et un avertissement sous le détail.

## Conséquences

Le vendeur voit le doute avant d'encaisser et corrige la saisie. Le calcul ne devine rien : un titre non reconnu n'entre jamais dans la remise. Au-delà de deux fautes, un titre n'est plus signalé ; « Bambi », à trois modifications d'un titre reconnu, ne l'est pas. Suggérer la correction (« vouliez-vous dire… ? ») reste une évolution proposée.
