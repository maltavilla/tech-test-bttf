# Calculateur de prix DVD « Back to the Future »

Outil de caisse pour une boutique de DVD : le vendeur saisit le panier, un titre par ligne, et lit le prix à encaisser, remise de la saga comprise.

## Démarrer

Prérequis : Node 26 (version fixée dans `.nvmrc`).

```sh
git clone https://github.com/maltavilla/tech-test-bttf.git
cd tech-test-bttf
nvm use
npm install
npm run dev
```

| Commande         | Rôle                                                          |
| ---------------- | ------------------------------------------------------------- |
| `npm run dev`    | Serveur de développement sur http://localhost:5173            |
| `npm test`       | Tests (Vitest)                                                |
| `npm run lint`   | ESLint, puis vérification du format avec Prettier             |
| `npm run format` | Formate tout le projet avec Prettier                          |
| `npm run build`  | Vérification des types, puis build de production dans `dist/` |

La CI GitHub Actions lance lint, tests et build à chaque push.

## Règles métier

1. **Séparer** le panier : DVD « Back to the Future » d'un côté, autres films de l'autre.
2. **Compter les volets différents** de la saga. Un doublon ne compte qu'une fois.
3. **Choisir la remise** : 1 volet, 0 % ; 2 volets différents, 10 % ; 3 volets différents, 20 %. Elle s'applique à tous les DVD de la saga du panier, doublons compris.
4. **Total** = DVD de la saga à 15 € moins la remise, plus les autres films à 20 € chacun.

Exemple : Back to the Future 1, 2 et 3, plus La chèvre, donne 15 × 3 × 0,8 + 20 = 56 €.

## Décisions et hypothèses

Chaque décision importante a sa fiche dans [`docs/decisions/`](docs/decisions/) : contexte, décision, conséquences.

### Décisions produit

- **Titres reconnus** : « Back to the Future N » et « BTTF N », la forme courte, en chiffres ou en chiffres romains, avec ou sans « Part » comme sur les boîtiers ; « Back to the Future » seul est le volet 1. Le titre français (« Retour vers le futur 2 ») est facturé comme autre film, et le détail ligne par ligne le montre au vendeur. [ADR 0007](docs/decisions/0007-recognize-box-titles-and-short-form.md)
- **Majuscules, espaces et ponctuation** : sans effet. Le vendeur n'est pas pénalisé par sa frappe.
- **Lignes vides** : ignorées.
- **Titre inconnu** (faute de frappe, « Back to the Future 4 ») : autre film à 20 €, comme le prévoit l'énoncé, avec un badge gris dans le détail.
- **Quantités** : un film par ligne, pas de syntaxe « 2x ».
- **Panier vide** : 0 €.
- **Affichage** : « 36,00 € » plutôt que « 36 », avec le détail du calcul, car un total peut ne pas être entier (40,50 €).
- **Arrondi** : la remise est arrondie au centime le plus proche, une seule fois, sur le sous-total de la saga ; un demi-centime profite au client. [ADR 0004](docs/decisions/0004-round-discount-to-nearest-cent.md)

### Décisions techniques

- **Vite plutôt que Next.js** : outil interne sur une seule page, sans référencement ni rendu serveur. [ADR 0001](docs/decisions/0001-use-vite-instead-of-nextjs.md)
- **Prix en centimes** : tous les montants sont des entiers, convertis en euros seulement à l'affichage, pour éviter les erreurs d'arrondi des nombres à virgule. [ADR 0002](docs/decisions/0002-store-prices-in-cents.md)
- **Prix et paliers dans `catalog.ts`** : un changement de tarif se fait en une ligne, sans toucher au calcul. [ADR 0005](docs/decisions/0005-centralize-pricing-in-catalog.md)
- **Tailwind CSS** : un écran sobre, stylé avec la palette par défaut, sans feuille de style maison. [ADR 0006](docs/decisions/0006-style-with-tailwind.md)

## Structure du projet

```
src/
├── pricing/              # logique métier pure, sans React
│   ├── catalog.ts        # volets, prix, paliers de remise
│   ├── parse-cart.ts     # texte saisi → liste de films typés
│   └── compute-price.ts  # films → détail du prix, en centimes
├── format-price.ts       # centimes → « 40,50 € »
├── App.tsx               # saisie du panier et détail du prix
├── styles.css            # importe Tailwind
└── main.tsx              # point d'entrée
docs/decisions/           # une fiche par décision (ADR)
```

Les tests sont à côté du code qu'ils vérifient (`*.test.ts`, `*.test.tsx`). Le code est en anglais, la documentation et l'interface en français.

## Faire évoluer

Tout se passe dans [`src/pricing/catalog.ts`](src/pricing/catalog.ts).

- **Changer un prix** : modifier `SAGA_DVD_PRICE` ou `OTHER_MOVIE_PRICE`, en centimes (12 € s'écrit `1200`).
- **Ajouter un volet** : ajouter son numéro dans `SAGA_EPISODES`, par exemple `[1, 2, 3, 4]`.
- **Ajouter un palier** : ajouter une ligne dans `DISCOUNT_TIERS`, par exemple `{ differentEpisodes: 4, percent: 30 }`. Sans nouveau palier, un panier de 4 volets différents garde la meilleure remise atteinte (20 %).

Les tests reprennent les exemples du client avec les tarifs actuels : après un changement de règle, certains échouent, et c'est voulu. On les met à jour avec les nouveaux exemples du client.

## Comment j'ai travaillé

- **Cadrage** : j'ai relevé les zones floues de l'énoncé et tranché chaque point. Les décisions sont écrites dans les ADR et dans [`CONTRIBUTING.md`](CONTRIBUTING.md).
- **Tests** : écrits avant le code, à partir des exemples du client et des cas limites. Chaque test a été vérifié en cassant volontairement le code qu'il protège, pour s'assurer qu'il peut échouer.
- **Relecture** : tout le code et les tests sont relus avant la livraison.

## Évolutions proposées

Proposées au client, non construites :

- Interface d'administration des prix et des remises, si le client veut les gérer lui-même.
- Reconnaissance du titre français : « Retour vers le futur ».
- Suggestion de correction pour un titre inconnu (« vouliez-vous dire… ? »).
- Saisie par scan de code-barres.
- Historique des ventes.

## Contribuer

- **Commits** : un sujet par commit, au format Conventional Commits (`feat`, `fix`, `test`, `docs`, `chore`, `refactor`), titre en anglais à l'impératif et de moins de 72 caractères.
- **Tests** : `npm test`. Un test vérifie un seul comportement, décrit dans son nom. Avant de le garder, cassez le code qu'il protège et vérifiez qu'il échoue.
- **Avant de pousser** : `npm run lint`, `npm test` et `npm run build` doivent passer.
- **Nouvelle décision** : une fiche numérotée dans `docs/decisions/`, au même format que les autres, puis un résumé dans ce README et dans la section 7 de `CONTRIBUTING.md`.
- **Changement de comportement** : une ligne dans le [`CHANGELOG.md`](CHANGELOG.md).

## Licence

[MIT](LICENSE)
