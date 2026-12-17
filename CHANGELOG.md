# Journal des modifications

Les évolutions notables du projet sont notées ici.

Le format suit [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/) et le projet utilise le [versionnage sémantique](https://semver.org/lang/fr/).

## [Non publié]

## [1.1.0] - 2026-12-17

### Ajouté

- Bouton « Nouveau client » : il vide le panier et remet le curseur dans la saisie. Le curseur y est aussi à l'ouverture de la page.
- Sous le libellé du panier, une aide donne des exemples de titres à saisir : « Back to the Future 1 », « Back to the Future Part II », « La chèvre ».
- Les titres proches de la saga mais non reconnus (faute de frappe, volet absent du catalogue, titre français) sont marqués « À vérifier », avec un avertissement sous le détail. Ils restent facturés comme d'autres films.

### Modifié

- La CI tourne aussi sur chaque pull request. Après cette version, les changements passent par des pull requests.
- La licence MIT est retirée : les droits sur ce code relèvent du contrat avec le client.
- Sur téléphone, le total reste visible en bas de l'écran ; il était sous le détail, hors de l'écran. Les lecteurs d'écran l'annoncent quand il change.
- Le projet tourne sur Node 22, 24 et 26, et plus seulement sur Node 26 ; la CI vérifie les trois versions.

### Corrigé

- Les colonnes du détail ne bougent plus pendant la saisie ; un titre long passe à la ligne.
- Les titres des boîtiers (« Back to the Future Part II »), la forme courte « BTTF 1 », les chiffres romains et la ponctuation (« B.T.T.F. 3 ») sont reconnus comme des volets de la saga. Ils étaient facturés comme d'autres films à 20 €.

## [1.0.0] - 2026-12-16

### Ajouté

- Lecture du panier : un titre par ligne, lignes vides ignorées, casse et espaces en trop sans effet. Seul « Back to the Future N » est reconnu comme un volet de la saga ; tout autre titre est un autre film.
- Calcul du prix : 15 € par DVD de la saga, remise de 10 % sur tous ces DVD avec 2 volets différents et de 20 % avec 3 volets, 20 € par autre film. Montants en centimes, remise arrondie au centime le plus proche.
- Écran de caisse : le prix se met à jour pendant la saisie. Chaque ligne affiche le titre compris, sa catégorie et son prix, puis viennent le sous-total de la saga, la remise, les autres films et le total en euros.
