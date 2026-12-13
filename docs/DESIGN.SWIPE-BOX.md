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

Grille `.kng-layout-card.swipe-grid` : une seule rangée qui défile. La largeur d'une carte est calculée sur le conteneur (`100cqi`), pas sur la fenêtre : 6 cartes dès `900px`, 4 entre `600` et `899px`, 2 sous `600px`.

« Explorer aussi » liste les autres thèmes de la vitrine, triés par `weight`. Un clic émet `themeSelect` si la home écoute, et le bloc recharge sur place. Sinon navigation vers `/store/:store/home/category/:slug`.

Le CTA principal suit le même lien.

## 8. Styles

Source : `src/app/kng-product/product-swipe.component.scss`. Les trois couleurs de la boîte vivent dans `:root` (`src/styles/styles.scss`) :

| Jeton | Rôle | Valeur |
| --- | --- | --- |
| `--kng-swipe-surface` | Fond de la carte et du pied mobile | `color-mix(in srgb, var(--mdc-theme-primary) 4%, #fbf8f3)` |
| `--kng-swipe-header` | Fond du bandeau `strong`, couleur du titre en `light` | `color-mix(in srgb, var(--mdc-theme-primary) 58%, #160c0f)` |
| `--kng-swipe-on-header` | Texte posé sur le bandeau `strong` | `#ffffff` |

`color-mix` n'a pas de repli fixe ici. Les autres couleurs passent par les jetons du thème (`--mdc-theme-primary`, `--mdc-theme-primary-light`, `--mdc-theme-primary-text`, `--mdc-theme-appbar`, `--mdc-theme-appbar-text`) avec un repli `@supports` quand la teinte est mélangée.

### Hôte `kng-product-swipe`

- Bloc, `min-height: 17.5rem`, `overflow: hidden`, marge `1.25rem auto`, padding `1rem`, filet bas `0.0625rem` en `--mdc-theme-primary-light`, fond `--kng-swipe-surface`.
- Sous `600px` : largeur `calc(100% - 2rem)`, marge `1rem auto`, `min-height: fit-content`, padding `0`.
- Sombre : fond `--mdc-theme-secondary-dark`, texte `--mdc-theme-secondary-dark-text`, rayon `0.875rem`, plus de bordure.
- `.theme`, ou hôte qui contient `.selected.header-strong` ou `.selected.header-light` : padding `0`, pas de filet, fond transparent, marge `0.75rem auto 0`.

La home (`kng-home.component.scss`) recouvre `.boost` et `.theme` : fond transparent, padding `0`, largeur `100%`, même marge, y compris sous `899px` où le reste des swipes reprend `padding: 1rem` et `width: calc(100% - 2rem)`.

### Carte `.selected`

Colonne, défilement tactile. Les deux variantes partagent le même rayon et la même bordure. Seul le bandeau change de couleur.

- `.header-light` et `.header-strong` : rayon `18px`, `overflow: hidden`, bord `1px` `--mdc-theme-primary-light`, ou `color-mix(in srgb, var(--mdc-theme-primary) 14%, transparent)` si `color-mix` existe. Sombre : `rgba(255, 255, 255, 0.12)`.

### Bandeau `.swipe-header`

- Relatif, pleine largeur, `box-sizing: border-box`, aligné à gauche, marge basse `0`, `overflow: hidden`.
- Padding : `24px 28px`, `20px` entre `600` et `899px`, `16px` sous `600px`.

### Titre, sourcil, description

- `.swipe-eyebrow` : `11px`, graisse `600`, interligne `1.2`, approche `0.08em`, capitales, marge basse `0.375rem`, couleur `--mdc-theme-text-secondary-on-background`.
- `h2.title` : police `--mdc-theme-font`, graisse `700`, couleur `--kng-swipe-header`, `2.25rem`, interligne `1.15`, marge `0`. `2.5rem` dès `1200px`, `1.75rem` sous `600px`.
- `.swipe-description` : `14px`, interligne `1.4`, marge haute `0.5rem`, couleur secondaire, une ligne (`nowrap` + ellipse).

### Pilule `.swipe-cta`

- Flex, centré, gap `0.5rem`, hauteur `40px`, padding `0 20px`, rayon `999px`.
- Bord et fond `--mdc-theme-primary-light`, texte `--mdc-theme-primary`, `0.9375rem`, graisse `600`.
- Survol : fond `--mdc-theme-primary`, texte `--mdc-theme-primary-text`.
- `:focus-visible` : contour `2px` `--mdc-theme-primary`, décalé de `2px`.
- Transition `150ms` sur fond, transform et ombre.
- Sombre : fond `rgba(255, 255, 255, 0.12)`, bord `rgba(255, 255, 255, 0.24)`, texte `--mdc-theme-primary-dark-text`. Survol `0.22`. Focus blanc.
- `.swipe-cta__arrow` : `1.05em`.
- `.swipe-cta--desktop` : masqué sous `600px`.
- `.swipe-footer` : masqué, puis bloc sous `600px`, padding `0 16px 16px`, fond `--kng-swipe-surface`.
- `.swipe-cta--mobile` : largeur `100%`.

### Explorer aussi

- `.swipe-explore` : flex, centré, gap `0.625rem`, marge haute `0.875rem`. Sous `600px` : colonne, aligné à gauche, gap `0.5rem`.
- `.swipe-explore__label` : `12px`, graisse `500`, couleur secondaire, pas de retour à la ligne.
- `.swipe-explore__pills` : flex, retour à la ligne, gap `0.5rem`. Sous `600px` : une ligne qui défile, fondu à droite (`mask-image` de `#000` à `88%` vers transparent), scrollbar masquée, padding droit `1.5rem`.
- `.swipe-pill` : hauteur `30px`, padding `0 12px`, rayon `999px`, fond transparent, bord `--mdc-theme-primary-light`, texte `--mdc-theme-text-primary-on-background`, `12.5px`, graisse `500`. Survol : fond `--mdc-theme-primary-light`. Focus comme le CTA.

### Corps `.content`

- Padding `20px 28px 24px`, `20px` entre `600` et `899px`, `16px` sous `600px`.
- Fond `--kng-swipe-surface`. Défilement horizontal, scrollbar masquée. `container-type: inline-size` pour que `cqi` mesure la carte, pas la fenêtre.

### Grille `.kng-layout-card.swipe-grid`

Une rangée, flux en colonnes, largeur `max-content`, au moins `100%`, cartes étirées, gap `14px` (`12px` sous `600px`).

- `>= 900px` : `grid-auto-columns: calc((100cqi - 70px) / 6)`.
- `600–899px` : `calc((100cqi - 42px) / 4)`.
- `< 600px` : `calc((100cqi - 12px) / 2)`.

### Bandeau `light` (À table)

- Fond `--mdc-theme-appbar`, texte `--mdc-theme-appbar-text`.
- Titre, sourcil et label « Explorer aussi » : `--mdc-theme-appbar-text`.
- Description : même encre, ou `color-mix(... 72%, transparent)` si supporté.
- Pilule thème : texte et bord `--mdc-theme-appbar-text` (bord à `28%` si `color-mix`). Survol : fond et bord `--mdc-theme-appbar-text`, texte `--mdc-theme-appbar`.
- CTA : fond `--mdc-theme-appbar-text`, texte `--mdc-theme-appbar`, bord transparent. Survol : fond `--mdc-theme-primary`, texte `--mdc-theme-primary-text`.

### Bandeau `strong` (saison)

- Fond `--kng-swipe-header`, texte `--kng-swipe-on-header`.
- `.swipe-header__decor` : calque absolu, `inset: 0`, sans pointer. Deux halos radiaux, blanc à `14%` (centre `92% 14%`, jusqu'à `42%`) et `#f5e2c4` à `12%` (centre `78% 0%`, jusqu'à `36%`).
- Sourcil, ligne de titre, description et explorer passent au-dessus (`z-index: 1`).
- Sourcil : `#f5e2c4`, ou `color-mix(in srgb, #f5e2c4 85%, white)`.
- Titre : `--kng-swipe-on-header`. Description : `rgba(255, 255, 255, 0.82)`. Label explorer : `rgba(255, 255, 255, 0.7)`.
- CTA : fond blanc, texte `--mdc-theme-primary`, ou `color-mix(in srgb, var(--mdc-theme-primary) 70%, #160c0f)`. Survol : fond blanc à `92%`. Focus : contour blanc. Sombre : fond blanc à `94%`, survol blanc plein.
- Pilules : fond blanc à `12%`, bord blanc à `28%`, texte blanc. Survol fond `22%`. Focus contour blanc.
- CTA mobile : bord `--mdc-theme-primary-light`, ou `color-mix(... primary 18%, transparent)`. Focus `--mdc-theme-primary`, blanc en sombre.

## 6. Visibilité

Le bloc thème ne prend pas la classe `hide` quand la réponse est vide ou pas encore arrivée. Le titre et les pilules restent. Une liste vide est un échec de chargement, pas une absence de thème.

Les autres modes (boost, discount, pinned, mailchimp, popular) se masquent s'il y a moins de 4 produits. Ils passent par `select`, pas par le slug du thème.

## 7. À table

Titre et sous-titre lus dans `pageOptions.home.pinned`, avec repli sur l'ancien `pageOptions.pinned`. Libellé de secours : « À table! ».
