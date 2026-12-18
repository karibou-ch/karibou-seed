# Pages design

Canon : `pages/edgar-v1-ea13dd65.html`.
Sœur business-stack : `pages/james-v1-a1e2f3.html` (même tokens, trajectoires v1, social hors menu).
Audience : direction / client PRSA. Français. Une page HTML autonome, CSS dans le `<style>`.

Pas `packages/agentic-client`. Pas Shoelace. Pas Cursor canvas. Pas de dark mode.

## Voix

- Assistant, pas chatbot. Phrase courte. Fait nommé (connecteur, Rule, geste).
- Query en citation (`.q`). 🌶️ = Killer App (demande simple et pratique). Légende en haut : `🌶️ Killer Apps, les demandes simples et pratiques`.
- Comparatif honnête : ✨ là où ChatGPT / Copilot gagne (UI, image, PDF).
- Verbes = action SI. Sans verbe, rien n'est vérifié.
- Interdit : jargon (gouvernance, moteur, file unique), gap-first, slogan vide, numéro de téléphone inventé.

## Tokens

```css
--bg: #f3f1ea;
--ink: #161410;
--muted: #5c574e;
--line: #c9c2b3;
--paper: #fbfaf6;
--head: #e8e3d6;
--accent: #2c2620;
--ok: #1f4a36;
--fill: #2c2620;
--fill2: #8a7d68;
```

Papier, encre, une accent. Pas de gradient, pas d'ombre, pas de couleur vive hors 🌶️ / ✨.

Nuit (`html.night`, bouton **Nuit** / `?nuit`) : mêmes rôles, papier inversé.

```css
--bg: #161410;
--ink: #f3f1ea;
--muted: #a39c90;
--line: #3d3830;
--paper: #1f1c17;
--head: #2a261f;
--accent: #e8e3d6;
--ok: #8fbfa4;
--fill: #e8e3d6;
--fill2: #8a7d68;
--zebra: #1a1814;
--track: #2a261f;
```

## Type

- Corps : Georgia / Iowan / Palatino, 17px, line-height 1.55.
- Meta, nav, verbes, thead, barres, figcaption : `ui-sans-serif`.
- `h1` 2.35rem / 500. `h2` 1.45rem. `h3` 1.05rem.
- `.lede` 1.15rem. `.note` muted 0.92rem.
- Liens : underline `--line`, couleur `--accent`.

## Layout

- `main` max 74rem, padding 3.25rem 1.5rem 5rem. <!-- pragma: allowlist secret -->
- Prose : `.narrow` 40rem (header, argument, footer).
- Tableaux et barres : pleine largeur du `main`. <!-- pragma: allowlist secret -->
- `section` margin-top 3.4rem.
- < 800px : `h1` 1.8rem, barres en colonne, tableaux scroll-x.
- Print : fond blanc, nav cachée, `break-inside: avoid` sur section.

## Primitives

| Classe | Usage |
|---|---|
| `.meta` | Ligne haute : destinataire · date |
| `.lede` | Accroche. Claim fort : `.lede` + `<strong>` |
| `.note` | Source, réserve, légende |
| `.verb` | Chip verbe d'action |
| `.cmp` | Tableau papier, thead uppercase, zebra `#f2efe6` |
| `.act` | Première colonne geste, 24 %, weight 500 |
| `.q` | Citation, bord gauche accent, italique muted |
| `.ka` | 🌶️ devant une Killer App |
| `.legend-ka` | Note 🌶️ sous la nav |
| `.conn` | Ligne connecteurs sous le h3 service |
| `.bars` / `.bar` / `.track` / `.fill` | Autonomie. `.fill.soft` = partiel |
| `figure` | SVG `public/diagrams/*`, figcaption source |

Colonnes type service : Geste · Déjà là · Autonomie · Demander ainsi.

## Squelette

1. Header `.narrow` : meta, h1, lede, note, nav, légende 🌶️
2. Écart produit (vs ChatGPT / Copilot) + tableau `.cmp` 4 colonnes
3. Comment parler : contraste sans action / avec action, chips verbes, 2–3 `.q` 🌶️
4. Guardian : claim Entreprise Grade, BASE / a-i.swiss, figure
5. Productivité : barres autonomie + heures
6. Catalogue fonctions (ce qu'Edgar retourne déjà)
7. Un tableau par service + connecteurs
8. Formation : besoin principal + dispo collaborateurs
9. Footer contact court

Chiffres : `docs/0.ROADMAP.md`. Postes : `0.ORGANIGRAMME.*.md`. Positionnement : `docs/0.MARKET.md`. Guardian : `packages/agentic-server/docs/5.AGENT.BASE.md`.

Liens depuis `pages/` : `../docs/…`, `../public/diagrams/…`, `../packages/agentic-server/docs/…`.
