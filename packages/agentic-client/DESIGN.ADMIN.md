# Admin & Réglages — Design System

Étend [DESIGN.md](DESIGN.md). Implémentation : `src/app/style.admin.scss` (importé dans `src/styles.scss`), `src/app/kng-config/` et `src/app/kng-config-mcp/`.

## Positionnement

Le thème admin est une couche de présentation standard pour les vues de réglages et d’administration, inspirée des panneaux de configuration **Cursor / VS Code** :

- **Topbar fixe** avec titre, recherche globale et fermeture ;
- **Rail de navigation à gauche** organisé en groupes ;
- **Panneau principal scrollable** dont le contenu est centré et borné en largeur ;
- **Cartes de réglages** plates regroupant des lignes libellé/description + contrôle.

Ce n’est pas un second design system : `style.admin.scss` ne redéfinit ni la palette, ni la typographie, ni le zoom d’Edgar. Il pose une couche sémantique locale (`--admin-*`) et des classes utilitaires (`.admin-*`) au-dessus des tokens Shoelace décrits dans [DESIGN.md](DESIGN.md).

**Modes de montage :**
- **Tiroir latéral** (`sl-drawer.admin-drawer`) : usage actuel dans `kng-config` (`placement="start"`, `no-header`, sans changement d’URL, largeur `.config-drawer { --size: max(600px, 66.666vw); }`).
- **Vue autonome ou contenu de dialogue** : un simple conteneur `<div class="admin">` suffit (ex. édition d’une mémoire dans `sl-dialog.memory-dialog`, ou page de réglages dédiée dans une autre application).

## Système de tokens

Tous les tokens `--admin-*` sont définis sur `.admin, sl-drawer.admin-drawer` et basculent automatiquement sous `.sl-theme-dark` (posé sur `body` par `ThemeService`). Aucune couleur brute (`hex`, `rgb` hors `color-mix` sur un token Shoelace) n’est utilisée. Pour les valeurs HSL de la rampe hue 213 et les échelles de base, voir [DESIGN.md](DESIGN.md).

### Géométrie et densité (toutes × `--size-factor`)

| Token | Défaut (Compact) | Confort (`.admin.is-comfort`) | Rôle |
| --- | --- | --- | --- |
| `--admin-control-height` | `calc(2rem * var(--size-factor))` | `calc(2.5rem * var(--size-factor))` | Hauteur unifiée des contrôles et diamètre d’avatar / swatch |
| `--admin-bar-height` | `calc(3rem * var(--size-factor))` | idem | Hauteur de `.admin-topbar` |
| `--admin-nav-width` | `calc(15rem * var(--size-factor))` | idem | Largeur du rail `.admin-nav` |
| `--admin-content-max` | `calc(45rem * var(--size-factor))` | idem | Largeur maximale de `.admin-content` |

### Surfaces, texte, marque, sémantique et choix

| Catégorie | Token | Clair (`.sl-theme-light`) | Sombre (`.sl-theme-dark`) | Usage principal |
| --- | --- | --- | --- | --- |
| **Surfaces** | `--admin-surface-lowered` | `--sl-color-neutral-50` | `--sl-color-neutral-0` | Fond du tiroir et de `.admin-main` | <!-- pragma: allowlist secret -->
| | `--admin-surface-default` | `--sl-color-neutral-0` | `--sl-color-neutral-50` | Topbar, `.admin-nav`, `.admin-card`, `.admin-quick-card` |
| | `--admin-surface-border` | `--sl-color-neutral-200` | `--sl-color-neutral-300` | Filets `1px` entre zones, cartes et lignes |
| **Texte** | `--admin-text` | `--sl-color-neutral-900` | `--sl-color-neutral-900` | Texte principal (rampe inversée en sombre) |
| | `--admin-text-quiet` | `--sl-color-neutral-600` | `--sl-color-neutral-700` | Descriptions, groupes de nav, icônes, en-têtes discrets, états vides |
| **Marque** | `--admin-brand-pale` | `--sl-color-primary-50` | `--sl-color-primary-100` | Fond d’item de nav actif, fond d’`.admin-avatar` |
| | `--admin-brand` | `--sl-color-primary-600` | `--sl-color-primary-700` | Filet actif `2px` de nav, icône d’avatar, statut `brand` |
| | `--admin-brand-solid` | `--sl-color-primary-600` | `--sl-color-primary-600` | Bouton primaire d’`.admin-page-head`, `.admin-brand-swatch` |
| | `--admin-on-brand` | `--sl-color-neutral-0` | `--sl-color-neutral-0` | Texte sur `--admin-brand-solid` |
| **Sémantique** | `--admin-danger` | `--sl-color-danger-600` | `--sl-color-danger-600` | Statut `danger`, `.admin-menu-danger` |
| | `--admin-warning` | `--sl-color-warning-700` | `--sl-color-warning-600` | Statut `warning` |
| | `--admin-success` | `--sl-color-success-700` | `--sl-color-success-600` | Statut `success` |
| **Choix** | `--admin-choice` | `--sl-color-primary-600` | `--sl-color-primary-700` | Filet `.is-selected::before`, texte `.admin-modified` |
| | `--admin-choice-pale` | `--sl-color-primary-50` | `--sl-color-primary-100` | Fond `.is-selected`, fond `.admin-modified` |
| | `--admin-on-choice` | `--sl-color-neutral-0` | `--sl-color-neutral-0` | Texte contrasté sur une surface de choix |

**Principe de contraste clair / sombre :**
- En **clair**, les cartes (`--admin-surface-default` = `neutral-0`) se détachent en blanc pur sur une toile légèrement teintée (`--admin-surface-lowered` = `neutral-50`).
- En **sombre**, la hiérarchie s’inverse proprement : la toile recule sur `neutral-0` et les cartes s’élèvent sur `neutral-50`, séparées par des filets `neutral-300`.
- Le chrome reste neutre ; la teinte de marque reste concentrée sur l’item actif, l’action primaire d’en-tête et la pastille `.admin-brand-swatch`.
- Les tokens `--admin-choice*` sont séparés de `--admin-brand*` afin de pouvoir distinguer sélection/brouillon et identité de marque si une application hôte le souhaite.

## Densité, typographie et layout

### Densité : Compact vs Confort

- **Compact** (défaut) : `--admin-control-height` vaut `2rem × --size-factor` (32 px à zoom 1), adapté aux réglages denses sur desktop.
- **Confort** (`.admin.is-comfort`) : passe `--admin-control-height` à `2.5rem × --size-factor` (40 px à zoom 1), adapté au tactile ou aux vues moins denses.
- Les conteneurs `.admin-topbar`, `.admin-setting:not(.admin-setting-stack)` et `.admin-inline` remappent localement `--sl-input-height-small` et `--sl-input-height-medium` sur `var(--admin-control-height)` : tous les contrôles d’une ligne (`sl-input`, `sl-select`, `sl-button`) s’alignent automatiquement à la même hauteur.

### Typographie

`.admin` applique `system-ui, ui-sans-serif, -apple-system, sans-serif`, `font-size: var(--sl-font-size-small)` et `line-height: var(--sl-line-height-dense)` (tous les tokens portent déjà `--size-factor`).

| Rôle | Sélecteur | Taille / Graisse |
| --- | --- | --- |
| Titre de section / page | `.admin-page-head h1` | `--sl-font-size-x-large` / `bold` / `dense` |
| Titre topbar, libellé de réglage, titre de ligne | `.admin-topbar-title`, `.admin-setting-label`, `.admin-navlist-title`, `.admin-quick-card strong` | `--sl-font-size-small` / `semibold` |
| Descriptions, sous-titres, statuts, tabs, `th`, `.admin-modified` | `.admin-setting-desc`, `.admin-section-head`, `.admin-status`, `.admin-quiet`, `.admin-modified` | `--sl-font-size-x-small` (`semibold` sur statut / modifié / `th`) |
| Groupe de navigation | `.admin-nav-group` | `--sl-font-size-2x-small` / `semibold` / `uppercase` (`letter-spacing: 0.04em`) |

### Anatomie du shell (`.admin`)

- `sl-drawer.admin-drawer` *(optionnel — `::part(body)` flex colonne, `padding: 0`, `overflow: hidden`)*
  - `.admin` *(`container-name: admin`, `container-type: inline-size`, flex colonne)*
    - `header.admin-topbar` : `sl-icon-button.admin-nav-toggle` *(masqué > `56.25rem`)*, `h1.admin-topbar-title`, `sl-input.admin-search` *(`margin-left: auto`, `max-width: 18rem × zoom`)*, `sl-icon-button` *(fermer — respecte `closeLocked`)*
    - `.admin-shell` *(grille `var(--admin-nav-width) minmax(0, 1fr)`)*
      - `button.admin-nav-backdrop` *(affiché si nav ouverte ≤ `56.25rem`)*
      - `nav.admin-nav` *(optionnel `.is-open` — scroll indépendant, bordure droite `1px`)*
      - `.admin-main` *(scroll indépendant, padding `large / medium / 2x-large`)* <!-- pragma: allowlist secret -->
        - `.admin-content` *(`width: 100%`, `max-width: var(--admin-content-max)`, centré)*

### Responsive par container query (`@container admin`)

Le passage en mise en page étroite dépend de la largeur du conteneur `.admin` (`@container admin (max-width: 56.25rem)`, soit 900 px à zoom 1), **pas** de la largeur de la fenêtre. Le comportement reste ainsi identique dans un tiroir étroit, un dialogue ou un petit écran :

- `.admin-nav-toggle` apparaît (`inline-flex`) dans la topbar.
- `.admin-shell` passe en colonne unique (`minmax(0, 1fr)`).
- `.admin-nav` sort du flux (`position: absolute; z-index: 2; transform: translateX(-105%)`) et glisse dans la vue avec `.is-open` (`transform: none`).
- `.admin-nav-backdrop` (`z-index: 1`, voile `color-mix(in srgb, var(--sl-color-neutral-1000) 32%, transparent)`) couvre `.admin-main` et referme le menu au clic. <!-- pragma: allowlist secret -->
- `.admin-setting:not(.admin-setting-stack)` bascule en colonne (`flex-direction: column; align-items: stretch`) et `.admin-setting-control` passe en `width: 100%`.
- `.admin-quick` passe de 2 colonnes à 1 colonne.

## Composants et patterns

### Navigation latérale

- `.admin-nav-group` : titre de catégorie discret (`Discussion`, `Application`).
- `.admin-nav-item` : bouton pleine largeur avec `sl-icon` (`--admin-text-quiet`) + libellé.
- `.admin-nav-item.is-active` : fond `--admin-brand-pale` et barre verticale gauche `2px` (`::before`, `--admin-brand`, rayon pilule).

### En-têtes et cartes de réglages

- `.admin-page-head` : flex espace-entre en tête d’`.admin-content` (`h1` + paragraphe descriptif à gauche, bouton primaire ou groupe d’actions à droite). Le `sl-button[variant="primary"]` y force `--admin-brand-solid` / `--admin-on-brand`.
- `.admin-section-head` : intertitre discret au-dessus d’une carte.
- `.admin-card` : surface `--admin-surface-default`, bordure `1px --admin-surface-border`, rayon `--sl-border-radius-x-large`, `overflow: hidden`. Variante `.admin-card.is-danger` (`--sl-color-danger-50` / `--sl-color-danger-300`) pour les zones destructives.

### Lignes de réglage et contrôles Shoelace

- `.admin-setting` : ligne flex espace-entre avec filet inférieur `1px` (retiré sur `:last-child`) :
  - `.admin-setting-copy` (`min-width: 0`) : `.admin-setting-label` + `.admin-setting-desc` (optionnel).
  - `.admin-setting-control` (`flex: 0 1 calc(16rem * var(--size-factor))`) : le contrôle Shoelace.
- `.admin-setting.admin-setting-stack` : empile libellé et contrôle en pleine largeur pour les valeurs longues (`sl-textarea`, champs `array`).
- **Primitives Shoelace utilisées** (toujours `size="small"`, héritent de `--admin-control-height`) :
  - `sl-input` : texte, nombres, mots de passe/secrets (`type="password"`, `placeholder="Défini"` si déjà enregistré), champs verrouillés (`[readonly]`), et recherche topbar (`.admin-search`, `pill clearable` + `sl-icon[slot="prefix"]`).
  - `sl-select` : **toujours avec l’attribut `hoist`** à l’intérieur d’une `.admin-card` (`overflow: hidden`) ou d’un `sl-drawer` pour éviter que la liste ne soit rognée.
  - `sl-switch` : booléens.
  - `sl-textarea` : texte multiligne (`resize="auto"`) dans `.admin-setting-stack`.
  - `sl-button` : `variant="primary"` pour l’action d’enregistrement principale, défaut pour les actions secondaires (`Ajouter`, `Se connecter` OAuth), `variant="text"` pour `Annuler` / `Retirer`.
  - `sl-dropdown` (**avec `hoist`**) + `sl-menu` + `sl-menu-item` (`.admin-menu-danger` pour les actions destructives).

### Listes navigables (Navlist), badges et pastilles

Utilisé dans `kng-config` pour la liste des mémoires :

- `.admin-navlist` / `.admin-navlist-row` : liste à séparateurs `1px`, composée d’un bouton principal `.admin-navlist-main` et d’un menu contextuel optionnel (`sl-dropdown`). <!-- pragma: allowlist secret -->
- `.admin-navlist-main.is-selected` : fond `--admin-choice-pale` + filet gauche `2px` en `--admin-choice`. <!-- pragma: allowlist secret -->
- `.admin-avatar` : pastille circulaire (`width/height: var(--admin-control-height)`, fond `--admin-brand-pale`, icône `--admin-brand`).
- `.admin-navlist-copy` → `.admin-navlist-line` (`.admin-navlist-title` + `.admin-status`) + `.admin-navlist-desc` + `.admin-chevron`.
- `.admin-status` : indicateur compact icône + texte (`x-small` semibold), coloré uniquement via l’attribut `data-tone="success" | "warning" | "brand" | "danger"`.
- `.admin-brand-swatch` : pastille circulaire (`--admin-control-height`, bordure `--admin-surface-border`, fond `--admin-brand-solid`) réservée à l’affichage d’une teinte de marque locale.

### Dialogues d’édition associés

`sl-dialog.memory-dialog` (`--width: min(40rem, calc(100vw - 2rem))`, pied `.dialog-actions` aligné à droite) réutilise `<div class="admin">` avec `.admin-modified`, `.admin-card` et `.admin-setting` pour garder le même langage visuel qu’un panneau principal.

### Primitives complémentaires prêtes dans `style.admin.scss`

Déjà stylées en tokens Shoelace pour les futurs écrans admin (non encore toutes consommées par `kng-config`) :

| Classe | Rôle |
| --- | --- |
| `.admin-inline` | Alignement horizontal de `sl-button`, `sl-input`, `sl-select` à `--admin-control-height` |
| `.admin-tabs` / `.admin-pills` | Barre d’onglets ou de filtres pilules (`button.is-active` en `neutral-200` ou `neutral-950`/`neutral-0`) |
| `.admin-table` | Tableau interne léger (`th` quiet `x-small`, cellules séparées par `--admin-surface-border`) |
| `.admin-checks` / `.admin-check` | Liste verticale de cases à cocher ou points de contrôle |
| `.admin-quick` / `.admin-quick-card` | Grille de cartes de raccourcis (2 colonnes, 1 colonne sous `56.25rem`) |
| `.admin-overview`, `.admin-lang`, `.admin-quiet` | Grille d’aperçu, sélecteur aligné à droite, texte secondaire utilitaire |

## États et comportements

- **Focus clavier** : `.admin button:focus-visible` et `.admin sl-icon-button:focus-visible` appliquent `outline: var(--sl-focus-ring); outline-offset: 2px;`. Les composants `sl-input` / `sl-select` / `sl-button` conservent le focus ring Shoelace.
- **Actif vs sélectionné** : la navigation courante utilise `.is-active` (`--admin-brand-*`) ; la sélection d’un élément de liste ou un état modifié utilise `.is-selected` / `.admin-modified` (`--admin-choice-*`).
- **Modifications non enregistrées (dirty)** : bandeau `.admin-modified` (« Modifié ») en tête de section et bouton `Enregistrer` activé uniquement quand le formulaire est modifié et valide (`[disabled]`, `[loading]` pendant le `PUT`).
- **Secrets** : les champs secrets ne sont jamais renvoyés en clair ; `placeholder="Défini"` indique qu’une valeur existe déjà, laisser vide la conserve.
- **Validation et erreurs** : validation locale via `[attr.data-invalid]` sur `sl-input` / `sl-textarea` (ex. titre ≥ 10 car., contenu ≥ 20 car.) et désactivation de la sauvegarde. Les erreurs serveur, le chargement et les états vides s’affichent via `.admin-empty`.
- **Recherche et filtrage** : le champ `.admin-search` filtre la section affichée (mémoires par titre, groupes/champs d’application par libellé, description ou chemin, serveurs MCP par `id`/`url` tout en conservant les fiches nouvellement créées). Distinguer explicitement l’état vide initial (« Aucune mémoire… » / « Aucune connexion ») d’un filtre sans correspondance (« Aucun résultat »).
- **Verrouillage de fermeture (`closeLocked`)** :
  - Géré par `KngBusApp` (`ui.closeLocks`, `lockClose(owner)` / `unlockClose(owner)`, signal `bus.ui.closeLocked()`).
  - Quand un flux critique est en cours (ex. popup OAuth MCP avec le verrou `'mcp-oauth'`), le bouton `x-lg` est désactivé (`[disabled]="closeLocked()"`) et `(sl-request-close)` bloque la fermeture (`event.preventDefault()`).
  - **Règle Shoelace** : les événements `sl-request-close` et `sl-after-hide` des `sl-select` et `sl-dropdown` enfants remontent jusqu’au `sl-drawer` parent. Toujours filtrer `if (event.target !== event.currentTarget) return;`.

## Règles d’usage et garde-fous

### À faire
- Envelopper toute vue admin dans `.admin` (et ajouter `.admin-drawer` sur le `sl-drawer` hôte) pour activer les tokens `--admin-*` et la container query `admin`.
- Utiliser exclusivement les tokens `--admin-*` et `--sl-*` (jamais de couleur en dur ni de `[style.color]` / `[style.background]`).
- Ajouter `hoist` sur les `sl-select` et `sl-dropdown` placés dans `.admin-card` ou `sl-drawer`.
- Passer par `.is-comfort` pour relâcher la densité plutôt que de fixer des hauteurs `px` par composant.
- Garder une hiérarchie simple : un seul bouton primaire par vue (dans `.admin-page-head`), libellés et descriptions en français, courts et directs.
- Vérifier chaque écran en clair et sombre (`.sl-theme-dark`), avec `--size-factor` (0.7–1.3) et de part et d’autre du seuil `56.25rem`.

### À éviter
- Ne pas dupliquer `style.admin.scss` dans les SCSS de composants ni remplacer `--sl-color-*` globalement depuis un écran admin.
- Ne pas écrire de `@media (max-width: ...)` pour le layout interne admin : utiliser `@container admin`.
- Ne pas remultiplier les tokens `--sl-spacing-*` ou `--sl-font-size-*` par `--size-factor` (ils l’incluent déjà).
- Ne pas utiliser d’emojis comme icônes ou badges d’état (utiliser `sl-icon` + `.admin-status[data-tone]`).
- Ne pas oublier le garde `event.target !== event.currentTarget` sur les événements de fermeture d’un `sl-drawer`.

### Portabilité vers d’autres applications (ex. Karibou)

`style.admin.scss` est volontairement découplé du shell 3 colonnes d’Edgar :

1. **Prérequis uniques** : les tokens Shoelace standard (`--sl-color-neutral-*`, `--sl-color-primary-*`, `--sl-color-danger|warning|success-*`, `--sl-spacing-*`, `--sl-font-*`, `--sl-border-radius-*`, `--sl-focus-ring`, `--size-factor`) et la classe `.sl-theme-dark` sur un ancêtre pour le mode sombre.
2. **Adaptation de marque** : la feuille hérite automatiquement de `--sl-color-primary-*` de l’application hôte. Pour ajuster finement la marque ou la sélection sans toucher au layout, surcharger uniquement `--admin-brand*` ou `--admin-choice*` sur `.admin`.
3. **Intégration libre** : la même feuille fonctionne telle quelle dans un `sl-drawer.admin-drawer`, un `sl-dialog` ou une route plein écran (`<div class="admin">`), grâce à `@container admin`.

## Écarts et limites connus

- **`.dialog-actions`** : utilisé dans `kng-config-mcp.component.html` (en-tête et pied de carte), mais défini dans `style.admin.scss` uniquement sous `.memory-dialog .dialog-actions` — prévoir une classe `.admin-*` dédiée ou un utilitaire partagé si l’usage s’étend.
- **États `:hover`** : `style.admin.scss` ne stylise pas encore de `:hover` dédié sur `.admin-nav-item`, `.admin-navlist-main` ni `.admin-quick-card` (seuls `.is-active`, `.is-selected` et `:focus-visible` ont un traitement visuel). <!-- pragma: allowlist secret -->
- **Messages d’erreur** : `kng-config` et `kng-config-mcp` affichent aujourd’hui les erreurs dans `.admin-empty` (style discret neutre) plutôt que dans un bandeau d’alerte `danger`.
