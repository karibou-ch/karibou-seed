# Swipe box

Bloc `kng-product-swipe` sur la home, tel qu'il est après la PR 128 sur `cursor/theme-catalog-listing-272d`. Le contrat des thèmes est `docs/themes.md`.

`DESIGN.md` n'est pas dans le dépôt. Ce fichier est à côté de `docs/themes.md`.

Les styles sont dans `src/app/kng-product/product-swipe.component.scss`. La home ne fait que poser la boîte et annuler son padding.

## 1. Place

Sous le calendrier, avant la recherche.

1. **À table** : `headerVariant="light"`, classes `boost theme-gradient`.
2. **Sélection de saison** si `isThemas`, page non minimale, et un thème `active !== false` et `home !== false`. `headerVariant="strong"`, classe `theme`.

## 2. Hôte

- Bloc, `min-height: 17.5rem`, `overflow: hidden`, marge `1.25rem auto`, padding `1rem`.
- Filet bas `0.0625rem` en `--mdc-theme-primary-light`.
- Sous `600px` : largeur `calc(100% - 2rem)`, marge `1rem auto`, `min-height: fit-content`, padding `0`.
- Sombre : fond `--mdc-theme-secondary-dark`, texte `--mdc-theme-secondary-dark-text`, rayon `0.875rem`, plus de bordure.
- `.theme`, ou hôte qui contient `.selected.header-strong` : padding `0`, pas de filet, fond transparent.

La home, sous `899px`, donne à tout `kng-product-swipe` un padding `1rem` et une largeur `calc(100% - 2rem)`. `.theme` repasse à `padding: 0`, y compris sous `899px`. `.boost` a un fond `--mdc-theme-secondary-light`, padding `1rem`, largeur `calc(100% - 2rem)`, et un rayon `1rem` dès `899px`.

## 3. Carte `.selected`

Colonne, défilement tactile.

### Bandeau commun `.swipe-header`

Relatif, pleine largeur, `box-sizing: border-box`, aligné à gauche, marge basse `1.25rem`.

- `.swipe-eyebrow` : `11px`, graisse `600`, interligne `1.2`, approche `0.08em`, capitales, marge basse `0.375rem`, couleur `--mdc-theme-text-secondary-on-background`.
- `.swipe-header__row` : flex, centré verticalement, `space-between`, gap `1rem`.
- `h2.title` : police `--mdc-theme-font`, graisse `600`, `1.75rem`, interligne `1.15`, marge `0`, couleur `--mdc-theme-text-primary-on-background` (repli `rgba(0, 0, 0, 0.87)`). Sombre : `--mdc-theme-primary-dark-text`.
- `.swipe-description` : `14px`, interligne `1.4`, marge haute `0.5rem`, couleur secondaire, une ligne (`nowrap` + ellipse).

### Pilule `.swipe-cta`

Flex, centré, gap `0.5rem`, hauteur `40px`, padding `0 20px`, rayon `999px`. Bord et fond `--mdc-theme-primary-light`, texte `--mdc-theme-primary`, `0.9375rem`, graisse `600`. Transition `150ms` sur fond, transform et ombre.

- Survol : fond `--mdc-theme-primary`, texte `--mdc-theme-primary-text`.
- `:focus-visible` : contour `2px` `--mdc-theme-primary`, décalé de `2px`.
- Sombre : fond blanc à `12%`, bord blanc à `24%`, texte `--mdc-theme-primary-dark-text`. Survol fond `22%`. Focus blanc.
- `.swipe-cta__arrow` : `1.05em`.
- `.swipe-cta--desktop` : masqué sous `600px`.
- `.swipe-footer` : masqué, puis bloc sous `600px` avec marge haute `1rem`.
- `.swipe-cta--mobile` : largeur `100%`.

### Explorer aussi

- `.swipe-explore` : flex, centré, gap `0.625rem`, marge haute `0.875rem`. Sous `600px` : colonne, aligné à gauche, gap `0.5rem`.
- `.swipe-explore__label` : `12px`, graisse `500`, couleur secondaire, pas de retour à la ligne.
- `.swipe-explore__pills` : flex, retour à la ligne, gap `0.5rem`. Sous `600px` : une ligne qui défile, padding droit `1.5rem`, scrollbar masquée, fondu à droite (`mask-image` de `#000` à `88%` vers transparent).
- `.swipe-pill` : hauteur `30px`, padding `0 12px`, rayon `999px`, fond transparent, bord `--mdc-theme-primary-light`, texte `--mdc-theme-text-primary-on-background`, `12.5px`, graisse `500`. Survol : fond `--mdc-theme-primary-light`. Focus comme le CTA.

### Corps `.content`

Marge basse `-1rem`, défilement horizontal, scrollbar masquée. Pas de padding tant que la variante `strong` ne le pose pas.

## 4. Variante `strong`

Rayon `18px`, `overflow: hidden`, bord `1px` `--mdc-theme-primary-light`, ou `color-mix(in srgb, var(--mdc-theme-primary) 14%, transparent)` si `color-mix` existe. Sombre : bord blanc à `12%`.

### Bandeau

Marge basse `0`, padding `24px 28px`, `overflow: hidden`, texte blanc. Fond `--mdc-theme-primary`, ou `color-mix(in srgb, var(--mdc-theme-primary) 58%, #160c0f)`. Sombre : même primary, ou `color-mix(... 42%, #0e0a0c)`. Padding `20px` entre `600` et `899px`, `16px` sous `600px`.

`.swipe-header__decor` : calque absolu, `inset: 0`, sans pointer. Halo blanc à `14%` (centre `92% 14%`, jusqu'à `42%`) et halo `#f5e2c4` à `12%` (centre `78% 0%`, jusqu'à `36%`).

Sourcil, ligne de titre, description et explorer passent au-dessus (`z-index: 1`).

- Sourcil : `#f5e2c4`, ou `color-mix(in srgb, #f5e2c4 85%, white)`.
- Titre : blanc, graisse `700`, `2.25rem`. `2.5rem` dès `1200px`, `1.75rem` sous `600px`.
- Description : `rgba(255, 255, 255, 0.82)`.
- Label explorer : `rgba(255, 255, 255, 0.7)`.

### CTA sur fond fort

Bord transparent, fond blanc, texte `--mdc-theme-primary`, ou `color-mix(in srgb, var(--mdc-theme-primary) 70%, #160c0f)`. Survol : fond blanc à `92%`. Focus : contour blanc. Sombre : fond blanc à `94%`, survol blanc plein.

Le CTA mobile reprend un bord `--mdc-theme-primary-light`, ou `color-mix(... primary 18%, transparent)`. Focus `--mdc-theme-primary`, blanc en sombre.

### Pilules sur fond fort

Fond blanc à `12%`, bord blanc à `28%`, texte blanc. Survol fond `22%`. Focus contour blanc.

### Corps sur fond fort

Marge basse `0`, padding `20px 28px 24px`, `20px` entre `600` et `899px`, `16px` sous `600px`. Fond `--mdc-theme-background-container`, ou `color-mix(in srgb, var(--mdc-theme-primary) 4%, #fbf8f3)`. Sombre : `--mdc-theme-secondary-dark`, ou `color-mix(... primary 10%, #181818)`.

### Grille `.kng-layout-card.theme-grid`

- `>= 900px` : `repeat(6, minmax(0, 1fr))`, gap `14px`.
- `600–899px` : 4 colonnes, gap `14px`.
- `< 600px` : 2 colonnes, gap `12px`.

## 5. Variante `light`

Pas de carte forte : le bandeau commun reste sans halo, sans fond primary, sans décor. Le boost de la home pose seulement le fond `--mdc-theme-secondary-light` sur l'hôte.
