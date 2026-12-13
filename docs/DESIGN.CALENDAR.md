# DESIGN.md — Bloc Calendrier & changement de marché (`kng-calendar`, V1)

Branche : `cursor/themes-home-menu-a06a`
Fichiers :
- `src/app/common/kng-calendar/kng-calendar.component.html`
- `src/app/common/kng-calendar/kng-calendar.component.scss`
- `src/app/kng-home/kng-home.component.scss` (plus d'override interne sur `kng-calendar`)
Tokens globaux : `src/styles/styles.scss`

## 1. Layout & alignement avec `.home-links`

`.calendar-container` : `width: 100%; box-sizing: border-box; padding: 0; display: flex; flex-wrap: wrap; gap: 12px; align-items: stretch;`

Sous 900 px, la largeur `calc(100% - 2rem)` est sur `:host` du calendrier, comme `.home-links`. La home n'ajoute pas de `padding` : avec la largeur déjà réduite, ce padding décale le calendrier par rapport aux cartes. La home ne force plus le fond, ni la taille des cellules.

- **Titre (`h3`)** : `width: 100%; font-size: 1.25rem; font-weight: 600; line-height: 1.25; color: var(--mdc-theme-text-primary-on-background); margin: 16px 0 4px;`
- **Carte jours (`.calendar`)** :
  - `flex: 1 1 auto; min-width: 0; box-sizing: border-box; margin: 0;`
  - `border-radius: 16px; padding: 10px 12px; overflow-x: auto;` scrollbar masquée (`scrollbar-width: none`).
  - Fond : `var(--mdc-theme-colormix)`.
  - Bordure : `1px solid var(--mdc-theme-primary-light)`, puis `color-mix(in srgb, var(--mdc-theme-ink) 8%, transparent)`.
- **Carte changement de marché (`.switch-hub`)** :
  - `flex: 0 1 auto; min-width: 320px; max-width: 44%; box-sizing: border-box; margin: 0;`
  - `display: flex; align-items: center; justify-content: space-between; gap: 14px;`
  - `border-radius: 16px; padding: 10px 14px; background-color: var(--mdc-theme-surface, #ffffff);`
  - Bordure : `1px solid var(--mdc-theme-primary-light)`, puis `color-mix(in srgb, var(--mdc-theme-ink) 11%, transparent)`.
  - Même hauteur que `.calendar` via `align-items: stretch`.
  - `width`, `min-height`, `margin` et `flex-wrap` sont repris ici pour passer devant `.kng-boxed`.

## 2. Cellules de jour (`.calendar .list .element`)

Ce sont des `<button type="button">`.

- `.list` : `display: flex; flex-wrap: nowrap; gap: 6px; width: 100%; align-items: stretch;`
- **Jour disponible** : `52×56px`, `flex: 0 0 auto`, `border-radius: 12px`, `padding: 6px 4px`, fond `var(--mdc-theme-surface, #ffffff)`.
  - Bordure : `var(--mdc-theme-primary-light)`, puis `color-mix(in srgb, var(--mdc-theme-ink) 9%, transparent)`.
  - Le jour et le numéro sont séparés, pour que les sept cellules s'empilent pareil : `.ei_Title` = `EEE`, `.ei_Copy` = `d`. Les deux : `margin: 0; padding: 0; font-size: 0.85rem; font-weight: 600; line-height: 1.25; color: var(--mdc-theme-text-primary-on-background);`
  - `transition: background-color .18s ease, border-color .18s ease, color .18s ease, box-shadow .18s ease;`
- **Hover** (`:hover:not(.disabled):not(.selected):not(.last-minute)`) : fond `color-mix(in srgb, var(--mdc-theme-primary) 9%, #ffffff)`, bordure `color-mix(in srgb, var(--mdc-theme-primary) 45%, transparent)`, texte `var(--mdc-theme-primary)`. Sans `color-mix` : fond `var(--mdc-theme-primary-light)`, bordure `var(--mdc-theme-primary)`.
- **Sélectionné (`.selected`)** : fond `var(--mdc-theme-secondary)`, bordure `transparent`, texte `var(--mdc-theme-secondary-text)` en `600`, ombre `0 2px 6px color-mix(in srgb, var(--mdc-theme-secondary) 28%, transparent)`.
- **Indisponible (`.disabled` / `:disabled`)** : fond et bordure `transparent`, `cursor: default`, texte `var(--mdc-theme-text-hint-on-background)` à `opacity: 0.55`.
- **Last-minute (`.last-minute`)** : `width: auto; min-width: 4.5rem; height: 56px; padding: 6px 12px; margin-left: auto; border-radius: 12px;`, fond `#ffffff`, bordure `1px dashed var(--mdc-theme-primary-medium)`, texte `var(--mdc-theme-primary)`.

## 3. Carte « Changer de marché » (`.switch-hub`)

- `.label` : `flex: 1 1 auto; min-width: 0; padding: 0; margin: 0; font-size: 0.875rem; line-height: 1.3; color: var(--mdc-theme-text-secondary-on-background);`
- `button.goto` : pilule `height: 38px; padding: 0 16px; border-radius: 999px;`. Fond `var(--mdc-theme-colormix)`, bordure `color-mix(in srgb, var(--mdc-theme-primary) 25%, transparent)` (sinon `var(--mdc-theme-primary-light)`), texte `var(--mdc-theme-primary)` en `0.875rem` / `600`.
- Hover du bouton : fond et bordure `var(--mdc-theme-primary)`, texte `var(--mdc-theme-primary-text)`.
- Le bouton est `type="button"`, sans caractère invisible dans le libellé. `:focus-visible` : `outline: 2px solid var(--mdc-theme-primary); outline-offset: 2px;`.

## 4. Responsive (599 / 899 px) & mode sombre

- **≥ 900 px** : `.calendar` et `.switch-hub` sur une ligne, même hauteur.
- **< 900 px** : les deux passent à `flex: 1 1 100%; max-width: 100%; min-width: 0;`. L'ancien seuil `768px` n'est plus utilisé.
- **`prefers-color-scheme: dark`** :
  - `.calendar` : fond `color-mix(in srgb, var(--mdc-theme-primary) 14%, #181818)`, bordure `rgba(255, 255, 255, 0.10)`.
  - Jour disponible : fond `#222624`, bordure `rgba(255, 255, 255, 0.10)`, texte `var(--mdc-theme-appbar-text)`.
  - Jour indisponible : même texte clair, l'opacité `0.55` reste.
  - Hover d'un jour disponible : `color-mix(in srgb, var(--mdc-theme-primary) 18%, #222624)`, pour ne pas repeindre la cellule en blanc.
  - `.switch-hub` : fond `#181818`, bordure `rgba(255, 255, 255, 0.12)`, label `color-mix(in srgb, var(--mdc-theme-appbar-text) 72%, transparent)`.

## 5. Accessibilité

Les jours sont des boutons :

```html
<button type="button" class="element"
  [disabled]="!isDayAvailable(day)"
  [attr.aria-pressed]="day.equalsDate(currentShippingDay) ? 'true' : 'false'">
```

`:focus-visible` : `outline: 2px solid var(--mdc-theme-primary); outline-offset: 2px;`

Le créneau last-minute est le même type de bouton, avec `aria-pressed` sur la sélection.

Au chargement, le calendrier ne décale plus de `80px`. Il ne défile que si le jour sélectionné dépasse du cadre.
