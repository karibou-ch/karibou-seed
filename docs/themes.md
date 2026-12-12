# Thématiques sur la vitrine

Page consommateur. Le contrat API est `karibou-api.wiki/8.0-[NEW]-Thematiques-produits.md`. Cette page ne redit pas le tri ni la blacklist.

## 1. Déclencheur

`GET /v1/categories` renvoie des entrées `type: "theme"` avec `slug`, `name`, `description`, `weight`, `home`.

## 2. Opérations

1. `home !== false` : le thème est une vitrine (puces de recherche, cartes Home). Lien `/store/:store/home/theme/:slug`.
2. `home === false` : le thème n'est pas sur la vitrine. Il est un item du menu catégories, même lien.
3. La route `theme/:theme` charge la liste produit avec `theme`, `available`, `status` et `when` du jour de livraison. Ces filtres ne sont pas retirés.
4. L'API renvoie déjà l'ordre : phares (`featured`) d'abord. L'écran ne retrie pas par `stats.score`.

`attributes.home` et `attributes.boost` ne servent pas à marquer un phare de thème.

## 3. Finalité

Un thème de fête visible tout de suite, ou rangé dans le menu s'il ne doit pas occuper la Home.

## 4. ACL

Lecture publique. Retirer un produit du thème reste l'action admin déjà branchée sur `themeDelete`.

## 5. Edge cases

- Thème absent de la config : pas d'entrée menu, pas de vitrine.
- Produit en rupture : l'API ne le renvoie pas quand `instock` est demandé. Le menu ne le réaffiche pas.
- Ancien thème sans champ `home` : traité comme vitrine (`home !== false`).

## 6. Tests

Ouvrir `/store/:store/home/theme/la-table-de-noel` : la requête produit contient `theme`, `available` et `when`. Un thème `home: false` apparaît dans le menu et pas dans les puces de la Home.

## 7. WARNING

Le bloc vitrine des thèmes dans `kng-home.component.html` est encore commenté. Le menu et la route `theme/:theme` sont le chemin actif.

## 8. Exemple

```ts
this.options.theme = slug;
this.options.available = true;
this.options.status = true;
this.options.when = when.toISOString();
this.$product.select(this.options);
```
