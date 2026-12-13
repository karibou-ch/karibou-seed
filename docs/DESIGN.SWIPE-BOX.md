# Swipe box

Bloc `kng-product-swipe` sur la home. Le contrat des thèmes est `docs/themes.md`. Ce fichier décrit seulement la boîte : en-tête, grille, et d'où viennent les produits.

`DESIGN.md` n'est pas dans le dépôt. Ce fichier est à côté de `docs/themes.md`.

## 1. Place sur la home

Sous le calendrier, avant la recherche.

1. **À table** si `pageOptions.home.pinned.active !== false` (ancien booléen `home.pinned` accepté). En-tête `light`, classe `boost theme-gradient`.
2. **Sélection de saison** si la page n'est pas minimale et qu'un thème actif existe. En-tête `strong`, classe `theme`.

Les deux sont le même composant. Le mode change avec les inputs.

## 2. D'où vient le thème

`GET /v1/categories`, entrées `type: "theme"`, `active !== false`.

`pageOptions.themas === false` coupe toute la liste. `themesFilter` (virgule, point-virgule ou deux-points) limite aux slugs nommés.

Vitrine : `home !== false`, triées par `weight`. S'il n'y en a aucune, le carrousel prend les thèmes actifs quand même : le corpus envoie encore `home: false` tant que le manifeste n'a pas le drapeau. Un thème explicitement hors vitrine reste un item de menu, pas une deuxième rangée de swipes.

Le thème affiché est le dernier choisi dans la session, s'il est encore dans cette liste, sinon le premier.

## 3. En-tête

| Variante | Quand | Rendu |
| --- | --- | --- |
| `light` | À table, et tout mode sans thème | Titre, pas de halo |
| `strong` | Thème, ou défaut dès qu'un thème est passé | Halo, eyebrow, description sur une ligne |

Eyebrow par défaut : « Sélection de saison ». La description vient de l'input, sinon de `theme.description`, balises retirées, une ligne tronquée.

À droite, desktop `>= 600px` : pilule « Tout voir sur {{ theme.name }} ». Sous `600px`, la même pilule passe sous la grille, pleine largeur.

## 4. Produits du thème

Même corpus que la page thème : `findByCategory(slug)` avec `available`, `status`, `when` du jour de livraison, et `hub`.

Ce n'est pas une recherche sur le nom. `/v1/products/category/:slug` avec le slug du thème ne liste pas les produits classés dans Fruits ou Boulangerie. L'ordre renvoyé (section, épinglé, rang) sert à couper la grille. Ensuite, si `orderBy` vaut `category` (défaut), les cartes visibles sont triées par `categories.weight` puis `belong.weight`.

Nombre de cartes : `6` dès `900px`, `4` entre `600` et `899px`, `4` sous `600px`. Un redimensionnement recoupe la liste déjà chargée.

## 5. Grille et autres thèmes

Grille `.kng-layout-card.theme-grid` : 6 colonnes, 4, puis 2 sous `600px`.

« Explorer aussi » liste les autres thèmes de la vitrine, triés par `weight`. Un clic émet `themeSelect` si la home écoute, et le bloc recharge sur place. Sinon navigation vers `/store/:store/home/category/:slug`.

Le CTA principal suit le même lien.

## 6. Visibilité

Le bloc thème ne prend pas la classe `hide` quand la réponse est vide ou pas encore arrivée. Le titre et les pilules restent. Une liste vide est un échec de chargement, pas une absence de thème.

Les autres modes (boost, discount, pinned, mailchimp, popular) se masquent s'il y a moins de 4 produits. Ils passent par `select`, pas par le slug du thème.

## 7. À table

Titre et sous-titre lus dans `pageOptions.home.pinned`, avec repli sur l'ancien `pageOptions.pinned`. Libellé de secours : « À table! ».
