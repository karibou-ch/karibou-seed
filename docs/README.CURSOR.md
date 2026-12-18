# README.CURSOR.md

Cursor sur karibou-seed. Tu donnes un but et une preuve. L'agent suit `verify.mdc`.

La boutique est Angular. Les services viennent de `kng2-core`. L'API est `karibou-api`. Ce dépôt n'héberge pas Edgar.

## 0. Une fois

```
/add-plugin pstack
/setup-pstack
```

La preuve est `.cursor/skills/verify-karibou-seed/`. Doctor : `.cursor/skills/verify-karibou-seed/scripts/doctor.sh`.

Il n'y a pas de carte `features/` importée : la carte Edgar ne décrit pas cette boutique. Le driver est le spec à côté du composant, ou l'écran sur `:4200`.

## 1. Chaque chat

1. But + preuve. Ne pas lister les skills.
2. « Fini » sans le spec nommé, ou sans le flux cliqué quand le changement est un écran, n'est pas fini.

## 2. Quoi taper

| Situation | Commande |
| --- | --- |
| Écran ou composant | `/poteto-mode <but>. preuve = verify.mdc + verify-this` |
| Bug | le spec du composant, rouge d'abord |
| Question, ne pas coder | le dire. Ne pas éditer. |
| Service partagé | le correctif est dans `kng2-core`, pas une copie ici |
| Route HTTP | la preuve est le mocha de `karibou-api` |
| Prudence de code | `CLAUDE.mdc`, sur demande |

## 3. Preuve

| Driver | Commande | Fini quand |
| --- | --- | --- |
| Spec | `NODE_OPTIONS=--openssl-legacy-provider npx ng test --watch=false --browsers=ChromeHeadless --include=<src/app/….spec.ts>` | ce `it` passe, exit 0 |
| Écran | `npm start` si `:4200` est libre, puis `http://localhost:4200/` | le flux est cliqué |

Jamais `npm test`. Jamais `127.0.0.1`. Node 20 (`.nvmrc`). Doctor avant Karma.

`pages/DESIGN.md` et `packages/agentic-client/DESIGN.md` décrivent les pages et le client Edgar. Le thème de la boutique est `.cursor/rules/karibou-design.mdc`.
