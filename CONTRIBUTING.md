# Contribuer au calculateur de prix DVD « Back to the Future »

Ce fichier fixe le contexte et les règles du projet. Toute nouvelle décision fait l'objet d'une ADR dans `docs/decisions/`, seule source des décisions (section 7).

## 1. Contexte

- **Client** : une boutique de DVD qui vend la saga « Back to the Future » avec une remise par lot.
- **Utilisateur** : le vendeur, derrière son comptoir. Il saisit le panier du client et lit le total à encaisser.
- **Produit** : un outil interne de caisse, sur une seule page.

## 2. Énoncé

Texte reçu, cité mot pour mot. C'est la référence de toute décision : ne jamais le reformuler.

> **Note avant de commencer : la solution doit être faite comme si elle était réalisée pour un client et doit poser les bonnes bases de travail de votre future équipe. Elle doit être exemplaire.**
>
> L'équipe de production de Back to the Future voudrait remettre au goût du jour sa saga avec une technique marketing imparable :
>
> Revenir dans le passé, en 2000 ! Et passer un deal super smart avec une boutique de vente de DVD (on espère que vous vous rappelez encore ce que c'est...) avec une promo qui déchire :
>
> - Le DVD d'un volet de la saga vaut 15 €
> - Pour l'achat de 2 volets DIFFÉRENTS de la saga, on applique une réduction de 10 % sur l'ensemble des DVDs "Back to the Future" achetés
> - Pour l'achat de 3 volets DIFFÉRENTS de la saga, on applique une réduction de 20 % sur l'ensemble des DVDs "Back to the Future" achetés
>
> La boutique de DVDs vend également d'autres films qui coûtent chacun 20 €.
>
> L'équipe de production vous charge d'écrire une Web App qui aura le comportement suivant :
>
> - On pourra saisir un panier sous forme de texte qui contient le nom des films achetés
> - En sortie, le prix de la commande
>
> Vous êtes libre de montrer le résultat de la manière qui vous convient et cela peut rester très minimaliste, tant qu'il est clair que le programme sait lire le format d'entrée et qu'il suit bien les règles spécifiées. Néanmoins, comme indiqué en début d’énoncé, ce code devra être traité comme si vous l’initiiez pour votre future équipe.
>
> Vous pourrez choisir le langage qui vous paraîtra le plus pertinent (dans lequel vous êtes à l'aise, c'est mieux), et qui devra pouvoir s'exécuter sur Node, une JVM ou Python. Vous vous assurerez que le projet livré permette à quelqu'un ayant le SDK adéquat de lancer, utiliser et maintenir votre programme aisément. En résumé, le code doit être de très bonne qualité.
>
> Lors de l’éventuel entretien, venez avec votre code sur votre PC (pour vous permettre d’avoir un support sur lequel vous avez la main).
>
> **Quelques exemples d’entrées et sortie**
>
> **Exemple n°1**
>
> ```text
> Entrée :
> Back to the Future 1
> Back to the Future 2
> Back to the Future 3
> Sortie :
> 36
> ```
>
> **Exemple n°2**
>
> ```text
> Entrée :
> Back to the Future 1
> Back to the Future 3
> Sortie :
> 27
> ```
>
> **Exemple n°3 :**
>
> ```text
> Entrée :
> Back to the Future 1
> Sortie :
> 15
> ```
>
> **Exemple n°4 :**
>
> ```text
> Entrée :
> Back to the Future 1
> Back to the Future 2
> Back to the Future 3
> Back to the Future 2
> Sortie :
> 48
> Explication : ((15*4)*0.8) = 48
> ```
>
> **Exemple n°5**
>
> ```text
> Entrée :
> Back to the Future 1
> Back to the Future 2
> Back to the Future 3
> La chèvre
> Sortie :
> 56
> Explication : ((15*3)*0.8)+20 = 56
> ```

## 3. Règle d'or

Simple, testé sur les vrais cas limites, facile à modifier, et chaque choix assumé dans une ADR.

- Minimaliste ne veut pas dire bâclé : peu de fichiers et peu d'abstractions, mais une séparation nette en trois blocs (lecture du panier, calcul du prix, affichage).
- Chaque fichier se lit en une minute.
- On construit ce qui est demandé, rien de plus. Ce qui dépasse le besoin va dans la section « Évolutions proposées » du README, pas dans le code.
- Chaque ligne doit pouvoir s'expliquer en moins de 30 secondes. Sinon, elle est trop compliquée.

## 4. Stack

| Choix                       | Pourquoi                                                                                                                      |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| TypeScript 6.0, mode strict | Typage du domaine, tourne sur Node. Pas encore TypeScript 7 : typescript-eslint ne le prend pas en charge.                    |
| React + Vite                | Démarrage instantané, configuration minimale.                                                                                 |
| Vitest                      | Intégré à Vite, rapide.                                                                                                       |
| React Testing Library       | Tests de l'interface, centrés sur le comportement.                                                                            |
| Tailwind CSS                | Style de l'interface en classes utilitaires, palette par défaut. Voir [ADR 0006](docs/decisions/0006-style-with-tailwind.md). |
| ESLint + Prettier           | Style homogène dès le départ. Prettier garde ses réglages par défaut.                                                         |
| GitHub Actions              | CI : lint, format, tests et build à chaque pull request et à chaque push sur `main`.                                          |

Node 26 (LTS) pour développer, fixé par `.nvmrc`. Le champ `engines` du `package.json` accepte aussi Node 22 et 24, les autres versions LTS prises en charge par les dépendances ; la CI vérifie les trois.

Pas de Next.js : [ADR 0001](docs/decisions/0001-use-vite-instead-of-nextjs.md).

Dépendances validées. Aucune autre n'est ajoutée sans validation explicite.

- Application : `react`, `react-dom`.
- Développement : `vite`, `@vitejs/plugin-react`, `typescript`, `@types/react`, `@types/react-dom`, `tailwindcss`, `@tailwindcss/vite`, `vitest`, `jsdom`, `@testing-library/react`, `@testing-library/user-event`, `eslint`, `@eslint/js`, `typescript-eslint`, `eslint-plugin-react-hooks`, `prettier`.

## 5. Structure

```
.
├── CONTRIBUTING.md
├── README.md
├── CHANGELOG.md
├── docs/decisions/           # une ADR par décision importante
├── .nvmrc
├── .github/workflows/ci.yml
├── .github/pull_request_template.md
├── index.html
├── public/favicon.svg        # icône de l'onglet
├── package.json
├── tsconfig.json
├── vite.config.ts            # configure aussi Vitest
├── eslint.config.js
└── src/
    ├── pricing/
    │   ├── catalog.ts        # types Movie et Cents, volets, prix, paliers : seul fichier à modifier
    │   ├── parse-cart.ts     # texte saisi → liste de films typés
    │   ├── parse-cart.test.ts
    │   ├── compute-price.ts  # liste de films → détail du prix, en centimes
    │   ├── compute-price.test.ts
    │   ├── discount-rounding.test.ts  # arrondi de la remise, avec un DVD à 12,99 €
    │   └── brief-examples.test.ts  # exemples de l'énoncé, du texte saisi au total
    ├── format-price.ts       # centimes → « 40,50 € »
    ├── App.tsx               # saisie et affichage du détail
    ├── App.test.tsx
    ├── styles.css            # importe Tailwind
    └── main.tsx
```

- Code en anglais (variables, fonctions, fichiers), messages de commit en anglais.
- Documentation en français (README, ADR, ce fichier) et interface en français : le client et l'équipe sont francophones.
- La logique métier (`src/pricing/`) est pure : aucune dépendance à React, testable seule.

## 6. Logique de calcul

1. **Séparer** le panier : DVD « Back to the Future » d'un côté, autres films de l'autre.
2. **Compter les volets différents** parmi les « Back to the Future » (un doublon ne compte qu'une fois).
3. **Choisir la remise** : 1 volet → 0 %, 2 volets → 10 %, 3 volets → 20 %.
4. **Total** = (nombre de DVD de la saga × 15 €, moins la remise) + (nombre d'autres films × 20 €).

Montants en centimes ([ADR 0002](docs/decisions/0002-store-prices-in-cents.md)), remise arrondie au centime ([ADR 0004](docs/decisions/0004-round-discount-to-nearest-cent.md)), prix et paliers dans `catalog.ts` ([ADR 0005](docs/decisions/0005-centralize-pricing-in-catalog.md)), titres reconnus ([ADR 0007](docs/decisions/0007-recognize-box-titles-and-short-form.md)), titres proches de la saga à vérifier ([ADR 0008](docs/decisions/0008-flag-lines-to-check.md)).

## 7. Décisions

Les décisions sont dans [`docs/decisions/`](docs/decisions/), une ADR par décision, et le README en tient l'index. C'est la seule source : ne pas les recopier ici ni ailleurs. Avant de changer un comportement, lire l'ADR qui le décide ; pour une nouvelle décision, ajouter une ADR.

## 8. Cas de test obligatoires

**Calcul du prix (`compute-price.test.ts`)**

- Les 5 exemples de l'énoncé.
- Panier vide → 0 €.
- Uniquement d'autres films (2 films → 40 €).
- Doublon sans second volet (Back to the Future 1 deux fois → 30 €, aucune remise).
- Deux volets différents avec un doublon (Back to the Future 1 deux fois et Back to the Future 2 → 40,50 €).
- Deux exemplaires de chacun des 3 volets → 72 €.
- Ligne à vérifier → facturée comme autre film, hors remise de la saga.

**Arrondi de la remise (`discount-rounding.test.ts`)**, avec un DVD de la saga à 12,99 €

- Remise arrondie au centime le plus proche, vers le haut comme vers le bas.
- Un demi-centime arrondi en faveur du client.

**Exemples de l'énoncé (`brief-examples.test.ts`)**

- Les 5 exemples saisis comme l'énoncé les écrit (« Back to the Future 1 »), du texte au total.

**Lecture du panier (`parse-cart.test.ts`)**

- Forme courte « BTTF N ».
- Titres des boîtiers : « Back to the Future », « Back to the Future Part II », « Back to the Future Part III ».
- Chiffres romains et ponctuation.
- Majuscules et minuscules.
- Espaces en début, en fin et multiples.
- Lignes vides ignorées.
- Titre proche de la saga → à vérifier : faute de frappe, volet absent du catalogue (« Back to the Future 12 »), « Coffret Back to the Future 1 », « BTTF » seul, titre français.
- Autre titre → autre film, sans signalement, même à trois fautes d'un titre de la saga (« Bambi »).

**Interface (`App.test.tsx`)**

- Panier vide → message « Le panier est vide. ».
- Une aide, reliée au panier pour les lecteurs d'écran, donne des exemples de titres.
- Le curseur est dans le panier à l'ouverture ; « Nouveau client » vide le panier et y remet le curseur.
- Saisir un panier affiche le détail et le bon total, dans une région annoncée aux lecteurs d'écran.
- Un titre proche de la saga affiche « À vérifier » et un avertissement.

## 9. Règles de travail

### Un projet prêt pour une équipe

Une autre équipe doit pouvoir reprendre et faire évoluer le projet. Code, tests, README, ADR et commits doivent rester cohérents et raconter la même chose.

### Façon de travailler

- Avant de coder : proposer un plan court et le faire valider par le mainteneur.
- Après chaque changement : lint, tests et build passent, puis un résumé court de ce qui a changé et pourquoi.
- Chaque changement passe par une branche courte et une pull request vers `main` ([ADR 0009](docs/decisions/0009-work-through-pull-requests.md)) : la CI doit être verte avant la fusion. Pas de réécriture d'un historique déjà publié.

### Commits

- Chaque auteur commite sous son nom, avec son adresse noreply GitHub.
- Un commit = un sujet, et la CI reste verte à chaque commit. Les tests sont commités avec leur implémentation.
- Messages en anglais, au format Conventional Commits (`feat`, `fix`, `test`, `docs`, `chore`, `refactor`).
- Titre court, moins de 72 caractères, à l'impératif : `add cart parser`, pas `added` ni `adds`.
- Si c'est utile, un corps de quelques lignes qui explique le pourquoi. Un commit qui met en œuvre une décision renvoie vers son ADR.

### Décisions

- Une ADR par décision importante, dans `docs/decisions/` : contexte, décision, conséquences, une dizaine de lignes au plus.
- Fichiers numérotés : `0001-use-vite-instead-of-nextjs.md`, `0002-store-prices-in-cents.md`, etc.
- Toute nouvelle décision importante prise en cours de route donne lieu à une nouvelle ADR, ajoutée à l'index « Décisions » du README : un lien, sans résumé.
- Une décision qui change donne une nouvelle ADR, qui dit pourquoi. L'ancienne reste, avec le statut « remplacée par l'ADR 00NN ».

### Versionnage

- Versionnage sémantique dans `package.json`. La version 1.0.0 est la première livraison.
- `CHANGELOG.md` au format Keep a Changelog, mis à jour à chaque changement de comportement.

### Code

- Aucune dépendance ajoutée sans validation explicite.
- Aucune abstraction sans au moins deux usages réels : pas de classe, de factory ni d'injection de dépendances sans besoin.
- Pas de code, de fichier ni de dépendance inutilisés.
- Des noms qui disent ce qu'ils contiennent, pas `data`, `item`, `utils` ou `manager`.
- Commentaires rares et courts, uniquement pour un « pourquoi » non évident, avec renvoi au README ou à une ADR si besoin.

### Tests

- Tests d'abord : écrire ou compléter les tests, les voir échouer, puis implémenter.
- Noms en anglais simple, qui décrivent exactement le cas testé : `returns 0 for an empty cart`, `applies 10% to all saga DVDs when 2 different episodes are in the cart`. Pas de formulation vague ou pompeuse.
- Un test vérifie un seul comportement.
- Les tests vérifient le comportement (entrée et sortie), pas l'implémentation.
- Avant de considérer un test comme valide : casser volontairement le code (pas le test) à l'endroit exact que le test protège, vérifier que le test échoue avec un message qui correspond au cas testé, puis remettre le code en état. Ne jamais commiter la version cassée.

### Types et valeurs

- Les prix sont toujours des entiers en centimes, jamais une chaîne ni un décimal. Le type `Cents`, créé par `cents()`, le rend lisible dans les signatures et refuse un nombre ordinaire, par exemple un montant en euros.
- Le texte saisi devient des données typées dès la lecture du panier. La suite du code ne manipule plus de texte brut.
- La mise en forme en euros se fait uniquement à l'affichage, avec `Intl.NumberFormat` en `fr-FR`.

### Rédaction

- Langage simple et sobre, comme un développeur qui écrit pour son équipe.
- Pas d'emojis ni de phrases de remplissage.
