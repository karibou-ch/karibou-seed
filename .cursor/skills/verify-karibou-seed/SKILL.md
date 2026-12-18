---
name: verify-karibou-seed
description: "Prove karibou-seed behavior with one Karma spec under src/app, or by clicking the screen on http://localhost:4200/. Use when a change needs a named spec instead of a build or a screenshot. Shared services are proved in kng2-core. HTTP routes are proved in karibou-api."
---

# Verify karibou-seed

karibou-seed is the Angular storefront. It calls kng2-core. It does not host Edgar, and it has no feature map imported from pr-assistant.

## Launch

From the repo root. `.nvmrc` is `20`. Source nvm only when `node` is not that major:

```bash
expected="$(tr -d '[:space:]' < .nvmrc)"
actual="$(node -p "process.versions.node.split('.')[0]")"
if [ "$actual" != "$expected" ]; then
  . "$HOME/.nvm/nvm.sh"
  nvm use
fi
NODE_OPTIONS=--openssl-legacy-provider npx ng test --watch=false --browsers=ChromeHeadless --include=<spec>
```

Ready means Karma prints the passing `it` and exits 0. One spec file. Do not run `npm test` (watch mode, whole suite). `npm run build:test` runs every spec. That is not the named proof.

The storefront listens on `http://localhost:4200/` via `npm start` (`NODE_OPTIONS=--openssl-legacy-provider ng serve`). One frontend on that port. Doctor treats the port as busy when either `127.0.0.1` or `::1` is listening. Leave a server this run did not start alone. The page URL stays `localhost`.

Do not start a second copy of a surface this run did not own. Teardown stops only processes this run started. Never `pkill` by name (`ng`, `node`, `chrome`).

## Doctor

```bash
.cursor/skills/verify-karibou-seed/scripts/doctor.sh
```

Read-only. Exit 0 when Node matches `.nvmrc` and no other `ng test` is already using this checkout. The port line is `free`, `busy`, or `unknown`. Start `ng serve` only when it says `free`. `unknown` is not free, and it does not block Karma. A failed doctor (wrong Node, or `ng test` already running) blocks Karma. `nvm` is sourced with nounset and errexit relaxed. Run doctor before every drive.

## Drive

There is no `features/` map in this repo. The Edgar feature map does not apply. Do not generate one.

Name the spec that sits next to the code you changed. The `it` title in that file is the proof. A different `it` does not prove this one.

When the change is a rendered screen, also open `http://localhost:4200/` (never `127.0.0.1`) and click the flow: type, submit, navigate. Check the other route that reads the same cart, user or config state. `npm start` only if port 4200 is free. The default build calls `http://localhost:4000` (`environment.ts`). This repo does not start karibou-api. If nothing answers there, the screen proof is INCONCLUSIVE. A Karma spec does not need that server. Do not take port 4000 if something is already listening.

After an edit, rerun the specs of the same area, still not the whole suite:

| Edit touches | Include |
| --- | --- |
| panier, checkout | `src/app/kng-cart/**/*.spec.ts` |
| calendrier, créneau | `src/app/common/kng-calendar/**/*.spec.ts` |
| produit | `src/app/kng-product/**/*.spec.ts` |
| compte, adresse | `src/app/kng-user/**/*.spec.ts` |
| abonnement, paiement | `src/app/common/kng-subscription*/**/*.spec.ts` |


## Evidence

Write proof under `.cursor/skills/verify-karibou-seed/artifacts/<spec-id>/`. Keep `karma.txt` (stdout and stderr) and `exit.txt` (exit code). Name the spec path and the `it` title in the note you return.

Proof standards:

- Exercise the behavior the screen or the service actually uses. A private helper call is not the proof unless that helper is the change.
- Karma's `progress` reporter does not print a passing `it` title. A failure names the spec.
- A named `it` is proved when that spec is one Karma runs and the run is green. In the file it is a plain `it(`: not `xit`, `it.skip`, or `pending`, not inside `xdescribe`, and not left out by a `fit` or `fdescribe`. Exit 0, one `--include`, `SUCCESS`, and `Executed N of M` with N at least 1. A skipped sibling does not void that `it`. If the log names that spec as failed, it is not proved.
- A screenshot without a click is not proof of a screen.
- `ng build` and lint are not proof.
- Verdict: `VERIFIED | NOT VERIFIED | INCONCLUSIVE`. Missing Chrome is INCONCLUSIVE env. Do not swap the driver to make it green.

## Cleanup

Karma `--watch=false` ends the process it started. If a run is still alive, kill that PID only. Never `pkill node`.

Cleanup does not delete `.cursor/skills/verify-karibou-seed/artifacts/`.
