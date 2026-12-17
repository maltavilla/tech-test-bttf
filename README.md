# Calculateur de prix DVD « Back to the Future »

Outil de caisse pour une boutique de DVD : le vendeur saisit le panier, un titre par ligne, et lit le prix à encaisser, remise de la saga comprise.

## Démarrer

Prérequis : Node.js 22 (22.22 ou plus), 24 (24.15 ou plus) ou 26. La version de référence, 26, est fixée dans `.nvmrc` : avec [nvm](https://github.com/nvm-sh/nvm), `nvm install` l'installe si besoin et l'active.

```sh
git clone https://github.com/maltavilla/tech-test-bttf.git
cd tech-test-bttf
nvm install
npm ci
npm run dev
```

`npm ci` installe exactement les versions de `package-lock.json`.

| Commande         | Rôle                                                          |
| ---------------- | ------------------------------------------------------------- |
| `npm run dev`    | Serveur de développement sur http://localhost:5173            |
| `npm test`       | Tests (Vitest)                                                |
| `npm run lint`   | ESLint, puis vérification du format avec Prettier             |
| `npm run format` | Formate tout le projet avec Prettier                          |
| `npm run build`  | Vérification des types, puis build de production dans `dist/` |

La CI GitHub Actions lance lint, tests et build sur Node 22, 24 et 26 à chaque pull request et à chaque push sur `main`.

## Utiliser

Saisissez un film par ligne, comme dans les exemples de l'énoncé :

```text
Back to the Future 1
Back to the Future 2
Back to the Future 3
La chèvre
```

Le détail ligne par ligne et le total, ici 56,00 €, se mettent à jour pendant la frappe.

- **Titres de la saga** : le numéro du volet s'écrit en chiffres ou en chiffres romains, avec ou sans « Part » comme sur les boîtiers (« Back to the Future Part II »), et la forme courte « BTTF 2 » est acceptée. « Back to the Future » seul est le premier volet. La casse, les espaces et la ponctuation ne comptent pas. Détail : [ADR 0007](docs/decisions/0007-recognize-box-titles-and-short-form.md).
- **Lignes à vérifier** : un titre proche de la saga mais non reconnu (« Back to the Futur 2 », « Retour vers le futur 2 ») est facturé comme un autre film et marqué « À vérifier ». Corrigez la saisie s'il s'agit d'un volet. Détail : [ADR 0008](docs/decisions/0008-flag-lines-to-check.md).
- **Nouveau client** : le bouton vide le panier et remet le curseur dans la saisie.

## Règles métier

1. **Séparer** le panier : DVD « Back to the Future » d'un côté, autres films de l'autre.
2. **Compter les volets différents** de la saga. Un doublon ne compte qu'une fois.
3. **Choisir la remise** : 1 volet, 0 % ; 2 volets différents, 10 % ; 3 volets différents, 20 %. Elle s'applique à tous les DVD de la saga du panier, doublons compris.
4. **Total** = DVD de la saga à 15 € moins la remise, plus les autres films à 20 € chacun.

Exemple : Back to the Future 1, 2 et 3, plus La chèvre, donne 15 × 3 × 0,8 + 20 = 56 €.

## Décisions

Chaque décision a sa fiche dans [`docs/decisions/`](docs/decisions/) : contexte, décision, conséquences. C'est la seule source : ce README et `CONTRIBUTING.md` y renvoient sans la recopier.

- [0001. Utiliser Vite plutôt que Next.js](docs/decisions/0001-use-vite-instead-of-nextjs.md)
- [0002. Stocker les prix en centimes](docs/decisions/0002-store-prices-in-cents.md)
- [0003. Ne reconnaître que « Back to the Future N »](docs/decisions/0003-recognize-only-back-to-the-future-n.md), remplacée par la 0007
- [0004. Arrondir la remise au centime le plus proche](docs/decisions/0004-round-discount-to-nearest-cent.md)
- [0005. Centraliser les prix et les paliers dans catalog.ts](docs/decisions/0005-centralize-pricing-in-catalog.md)
- [0006. Styler l'interface avec Tailwind CSS](docs/decisions/0006-style-with-tailwind.md)
- [0007. Reconnaître les titres des boîtiers et la forme courte](docs/decisions/0007-recognize-box-titles-and-short-form.md)
- [0008. Signaler les titres proches de la saga](docs/decisions/0008-flag-lines-to-check.md)
- [0009. Passer par des pull requests](docs/decisions/0009-work-through-pull-requests.md)

## Structure du projet

```
src/
├── pricing/              # logique métier pure, sans React
│   ├── catalog.ts        # types Movie et Cents, volets, prix, paliers de remise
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

- **Changer un prix** : modifier `SAGA_DVD_PRICE` ou `OTHER_MOVIE_PRICE`, en centimes (12 € s'écrit `cents(1200)`).
- **Ajouter un volet** : ajouter son numéro dans `SAGA_EPISODES`, par exemple `[1, 2, 3, 4]`.
- **Ajouter un palier** : ajouter une ligne dans `DISCOUNT_TIERS`, par exemple `{ differentEpisodes: 4, percent: 30 }`. Sans nouveau palier, un panier de 4 volets différents garde la meilleure remise atteinte (20 %).

Les tests reprennent les exemples du client avec les tarifs actuels : après un changement de règle, certains échouent, et c'est voulu. On les met à jour avec les nouveaux exemples du client.

## Comment j'ai travaillé

- **Cadrage** : j'ai relevé les zones floues de l'énoncé et tranché chaque point. Les décisions sont écrites dans les ADR.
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

Le contexte, l'énoncé cité mot pour mot et toutes les règles de travail sont dans [`CONTRIBUTING.md`](CONTRIBUTING.md). L'essentiel :

- **Branches** : pas de push direct sur `main`. Chaque changement part d'une branche courte et passe par une pull request, qui suit le [modèle](.github/pull_request_template.md). La fusion attend la CI verte.
- **Commits** : un sujet par commit, au format Conventional Commits (`feat`, `fix`, `test`, `docs`, `chore`, `refactor`), titre en anglais à l'impératif et de moins de 72 caractères.
- **Tests** : `npm test`. Un test vérifie un seul comportement, décrit dans son nom. Avant de le garder, cassez le code qu'il protège et vérifiez qu'il échoue.
- **Avant de pousser** : `npm run lint`, `npm test` et `npm run build` doivent passer.
- **Nouvelle décision** : une fiche numérotée dans `docs/decisions/`, au même format que les autres, puis un lien dans la section « Décisions » de ce README. Une décision qui change donne une nouvelle fiche ; l'ancienne reste, marquée « remplacée ».
- **Changement de comportement** : une ligne dans le [`CHANGELOG.md`](CHANGELOG.md).

## Droits

Code réalisé pour le client, la boutique de DVD. Les droits d'utilisation relèvent du contrat passé avec lui : ce dépôt n'accorde aucune licence de réutilisation.
