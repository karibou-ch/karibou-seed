# DESIGN.md — Cartes d'univers « Marché / Collectivités / Buffets » (V1 · Option 2, révisé)

Branche : `cursor/themes-home-menu-a06a`
Fichiers : `src/app/kng-home/kng-home.component.{html,ts,scss}`
Tokens globaux : `src/styles/styles.scss`

Les règles de carte vivent sous `.home-links .home-link-card`. `li.home-link-card` dans `.menu-on-left` garde ses propres règles.

## 1. Grille & alignement bord à bord

`div.home-header figure`, à partir de `768px` :

```scss
margin: 1rem 0 1rem .25rem;
```

Le `5px` à droite (`margin: 1rem 5px`) décalait le message d'en-tête par rapport aux cartes et à `kng-calendar`.

`.home-links` :

```scss
box-sizing: border-box;
display: grid;
gap: 12px;
width: 100%;
margin: 16px auto 4px;
padding: 0;
```

- `[data-count="2"]` : `grid-template-columns: repeat(2, minmax(0, 1fr));`
- `[data-count="3"]` : `grid-template-columns: repeat(3, minmax(0, 1fr));`

## 2. Anatomie d'une carte (`.home-links .home-link-card`)

```scss
border-radius: 16px;
padding: 12px 14px;
min-height: 64px;
gap: 12px;
box-sizing: border-box;
transition: border-color .18s ease, background-color .18s ease, box-shadow .18s ease;
```

Pastille `.home-link-badge` : `40px × 40px`, cercle, centrée, `flex-shrink: 0`.

L'icône `.material-symbols-outlined` : `20px × 20px`, `line-height: 1`, `font-variation-settings: 'FILL' 0, 'wght' 500, 'GRAD' 0, 'opsz' 20`.

Textes `.home-link-copy` :

- `h3` : `1rem` / `600` / `line-height: 1.25` / `margin: 0`. Une ligne, ellipse.
- `.label` : `0.875rem` / `400` / `line-height: 1.25` / `margin-top: 2px`. Une ligne, ellipse.

Indicateur `.home-link-state` :

- Actif (`.is-current`) : cercle `24px`, icône `check` `16px`, `font-variation-settings: 'FILL' 0, 'wght' 600, 'GRAD' 0, 'opsz' 20`.
- Inactif : `arrow_forward` `18px`, `transition: transform .18s ease, color .18s ease`. Au hover, `translateX(3px)`.

## 3. Tokens & couleurs

| Élément | Valeur |
|---|---|
| Carte inactive — fond | `var(--mdc-theme-surface, #ffffff)` |
| Carte inactive — bordure | `1px solid var(--mdc-theme-primary-light)`, puis `color-mix(in srgb, var(--mdc-theme-ink) 11%, transparent)` |
| Carte inactive — hover | fond `color-mix(in srgb, var(--mdc-theme-colormix) 45%, #ffffff)`, bordure `color-mix(in srgb, var(--mdc-theme-primary) 35%, transparent)`. Sans `color-mix` : fond `var(--mdc-theme-primary-light)`, bordure `var(--mdc-theme-primary-medium)`. |
| Carte active (`.current`) — fond | `var(--mdc-theme-colormix)` |
| Carte active — bordure | `1.5px solid var(--mdc-theme-primary)`, puis `color-mix(in srgb, var(--mdc-theme-primary) 55%, transparent)` et `box-shadow: 0 1px 3px color-mix(in srgb, var(--mdc-theme-primary) 10%, transparent)` |
| Titre / sous-titre / flèche | `var(--mdc-theme-text-primary-on-background)` / `var(--mdc-theme-text-secondary-on-background)` / `var(--mdc-theme-text-icon-on-background)`. Hover de la flèche : `var(--mdc-theme-primary)`. |
| Coche active | fond `var(--mdc-theme-primary)`, icône `var(--mdc-theme-primary-text)` |

Les pastilles sont mélangées sur `#ffffff`, jamais sur `--mdc-theme-colormix`.

| Sélecteur | `--badge-bg` | `--badge-fg` |
|---|---|---|
| `.home-link-market` | `var(--mdc-theme-primary-light)`, puis `color-mix(in srgb, var(--mdc-theme-primary) 11%, #ffffff)`. Sur `.current` : `#ffffff`. | `var(--mdc-theme-primary)` |
| `.home-link-institution`, `.home-link-school` | `#faf3de`, puis `color-mix(in srgb, var(--mdc-theme-status-highlight) 22%, #fff8ec)` | `var(--mdc-theme-ink)`, puis `color-mix(in oklch, var(--mdc-theme-status-highlight) 38%, var(--mdc-theme-ink))` |
| `.home-link-business`, `.home-link-buffet` | `#f6e8ec`, puis `color-mix(in srgb, var(--mdc-theme-secondary) 11%, #ffffff)` | `var(--mdc-theme-secondary)` |

## 4. Responsive (599 / 899 px) & mode sombre

**< 900px** : `.home-links` en `gap: 8px` et `width: calc(100% - 2rem)`, y compris sous 600 px, pour garder la même marge que l'en-tête et les listes produit.

**600–899px** : cartes en `padding: 10px 12px`. Pastille `34px`.

**< 600px** : la grille reste en colonnes égales (`data-count`). Le contenu de la carte s'empile et se centre (`flex-direction: column`, `gap: 6px`, `padding: 10px 8px`). Pastille `36px`. `h3` à `0.85rem`, `max-width: 100%`. `.home-link-copy` en `width: 100%` et `max-width: 100%` pour que l'ellipse tienne dans la colonne. `.label` et la flèche masqués. La coche active est en `position: absolute` (coin haut droit) pour que les trois pastilles restent alignées.

**`prefers-color-scheme: dark`** :

Les tokens de texte globaux restent ceux du fond clair. Sur ces cartes sombres, le texte est donc forcé :

- Titre : `var(--mdc-theme-appbar-text)`.
- Sous-titre et flèche : `color-mix(in srgb, var(--mdc-theme-appbar-text) 72%, transparent)` (sinon `rgba(255, 255, 255, 0.72)`).
- Carte inactive : fond `#181818`, bordure `rgba(255, 255, 255, 0.12)`.
- Carte active : fond `color-mix(in srgb, var(--mdc-theme-primary) 22%, #181818)`, bordure `color-mix(in srgb, var(--mdc-theme-primary) 60%, transparent)`. Pas d'ombre (l'ombre claire ne suit pas). La coche garde `primary` / `primary-text`.
- Hover inactif : même formule que le clair, mélangée sur `#181818` — fond `color-mix(in srgb, var(--mdc-theme-colormix) 45%, #181818)`, bordure `color-mix(in srgb, var(--mdc-theme-primary) 35%, transparent)`. Sans `color-mix` : fond `#222222`, bordure `rgba(255, 255, 255, 0.2)`.
