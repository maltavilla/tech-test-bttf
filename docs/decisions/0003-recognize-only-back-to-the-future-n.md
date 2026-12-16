# 0003. Ne reconnaître que « Back to the Future N »

Statut : acceptée le 2026-12-11, remplacée par l'[ADR 0007](0007-recognize-box-titles-and-short-form.md) le 2026-12-16

## Contexte

Le vendeur tape les titres à la main. L'énoncé écrit « Back to the Future 1 », mais d'autres formes sont possibles : « BTTF 1 », chiffres romains (« Back to the Future II »), titre français (« Retour vers le futur 2 »).

## Décision

Une ligne est un volet de la saga si elle vaut « Back to the Future N », N étant le numéro d'un volet du catalogue. La casse et les espaces en trop sont ignorés. Toute autre ligne non vide est un autre film à 20 €, comme le prévoit l'énoncé.

## Conséquences

La règle est simple et prévisible. Une autre forme est facturée 20 € : le détail ligne par ligne permet au vendeur de le voir et de corriger sa saisie. Accepter d'autres formes est proposé comme évolution.
