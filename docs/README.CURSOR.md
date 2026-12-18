# README.CURSOR.md

Cursor sur karibou-seed. Pas de skill verify, pas de doctor, pas de pstack.

La boutique est Angular. Les services viennent de `kng2-core`. L'API est `karibou-api`.

Prudence de code : `.cursor/rules/CLAUDE.mdc`, sur demande.

Un spec, quand il en faut un :

```bash
NODE_OPTIONS=--openssl-legacy-provider npx ng test --watch=false --browsers=ChromeHeadless --include=<src/app/….spec.ts>
```

Jamais `npm test`. Jamais `127.0.0.1` dans la barre d'adresse. Node 20 (`.nvmrc`).

`pages/DESIGN.md` et `packages/agentic-client/DESIGN.md` décrivent les pages et le client Edgar. Le thème de la boutique est `.cursor/rules/karibou-design.mdc`.
