# Profile terminal port

Replace the hand-written markdown profile README with the aytordev terminal-profile generator, configured with jvegaf's own data.
Reference clone (read-only source of truth): `~/Code/github-readme/aytordev`.
Branch: `feat/terminal-profile` (based on `main`; push, PR and merge are the user's decisions).

## Specs

- **S1** — User request, verbatim: "quiero que me refactorices mi github readme que esta en este repo, para que quede igual que el de aytordev que he clonado en ~/Code/github-readme/aytordev"
- **S2** — Chosen scope, verbatim from the selected option: "Copio src/, package.json, terminal_profile.yml con TUS datos (Rust, CAMcraft, dubme, harmony…) y el README de una línea. Suma el workflow de auto-update del SVG. ~10k líneas vendorizadas, con la licencia de aytordev incluida."
- **S3** — `terminal_profile.yml` carries jvegaf's data: owner `jvegaf` / "Jose Vega"; positioning Rust · Python · CNC · local AI; projects `camcraft`, `dubme`, `harmony`, `Moji`, `crate`; stack `rust, java, nodejs, aws, bash, linux, fastapi, git, github`; contact `github @jvegaf`. Facts not evidenced in the current README or in jvegaf's public GitHub API are omitted, never invented.
- **S4** — `README.md` has the same shape as aytordev's: `<div align="center">` with `<img src="profile.svg" alt="Terminal Profile" width="800">` and nothing else.
- **S5** — `.github/workflows/update-profile.yml` regenerates and commits `profile.svg` automatically, adapted to `jvegaf/jvegaf`, and documents the one secret it needs by name only.
- **S6** — The vendored code keeps its license/attribution file and the repo states where the app came from.
- **S7** — Verification: `pnpm install`, `pnpm test`, `pnpm lint` and `pnpm build` all exit 0 and `pnpm build` writes a well-formed `profile.svg`.

## Tasks

- **T1** — Vendor the generator app at the repo root (`src/`, `package.json`, `pnpm-lock.yaml`, `tsconfig.json`, `vitest.config.ts`, `biome.json`, `.gitignore`) and get `pnpm install && pnpm test && pnpm lint` green. Specs: S1, S2, S7. Commit `5c37663`.
- **T2** — Author `terminal_profile.yml` with jvegaf's data. Specs: S3. Commit: config slice.
- **T3** — Run `pnpm build` and commit the generated `profile.svg`. Specs: S3, S7. Commit: config slice.
- **T4** — Add `.github/workflows/update-profile.yml`. Specs: S5. Commit: config slice.
- **T5** — Replace `README.md` with the one-liner and add the attribution/license notice. Specs: S4, S6. Commit `5c37663` (attribution) + config slice (README).
- **T6** — Fix the render defects found in the first PNG review: grey placeholder dots, `Terminal: unknown`, ~150 px of dead canvas. Specs: S3, S7. Folded into T2/T7.
- **T7** — Extend the vendored icon registry with the eight brands jvegaf uses, resolve the `Bash`/`AWS` labels by alias, and give the four brand marks that are invisible on the dark theme their legible variant. Specs: S3, S7. Commit `2c1557c`.
- **T8** — Settle the neofetch system block from evidence: single terminal value, shell from jvegaf's Nix configuration. Specs: S3. Commit: config slice.
- **T9** — Apply the independent verifier's findings: make `NOTICE.md` state the real local deltas, fix the DST-only cron comment, and pin the committed artifacts with regression probes. Specs: S3, S4, S6, S7. Commit `eb3b860`.

## Log

- **L1** — "quiero que me refactorices mi github readme que esta en este repo, para que quede igual que el de aytordev que he clonado en ~/Code/github-readme/aytordev"
- **L2** — Scope decision by the user: full port of the generator including the auto-update workflow (option 1 of 3).
- **L3** — Evidence: aytordev `README.md` is 89 bytes and only embeds `profile.svg`; the visual result comes from `src/` (137 files, ~10.2k TS lines) driven by `terminal_profile.yml` (schema v2, `profile_mode: story-driven`).
- **L4** — Evidence: `jvegaf/jvegaf` is the profile repo (`main`, plus an `output` branch used by the snake workflow); working tree was clean and `README.md` is the only prose artifact.
- **L5** — Slice boundary: the vendoring commit is ~10.4k authored lines of untouched upstream code, far past the ~400-line review slice. It is one commit on purpose (a mechanical copy cannot be sliced meaningfully); the delivery shape (single PR vs. chained) is the user's call. Only the `name` field, one lint regex and `.gitignore` differ from upstream.
- **L6** — Decision: `src/index.ts` reads `process.env.GITHUB_TOKEN` and silently falls back to a mock adapter that renders "Mock User". CI therefore always exports it; `README.md` still only embeds `profile.svg`, and the requirement is documented by name only in the workflow comment.
- **L7** — Decision (parent): brand icons keep the official Simple Icons path data and hex, but `rust #000000`, `java #000000` and `github #181717` are invisible on the Kanagawa background `#1F1F28`, and AWS ships `#232F3E` (its surface colour). `DARK_THEME_COLOR_OVERRIDES` supplies each brand's own legible variant (`#FFFFFF`, `#5382A1`, `#FFFFFF`, and AWS's primary `#FF9900`) and a test pins those four rendered colours so an upstream bump cannot silently re-darken them. No global luminance rule: the vendored `express` entry is `#000000` upstream and out of scope.
- **L8** — Evidence: the shell is `zsh`, not `bash` — `users.defaultUserShell = pkgs.zsh` in nixconf, `programs.bash.enable = false` in nix-config, zsh modules in nixos-config/nixdots/nixconfig. The terminal is stated as `ghostty` by decision, but the evidence is not exclusive: kitty is enabled in nearly every current config and is the only emulator module in the most recently updated Nix repo.
- **L9** — Known drift: `featured_repos.source: "pinned"` renders jvegaf's actual GitHub pins (LagunaLink-be, LagunaLink-fe, mixduino), not the projects named in S3; those appear in the journey and the tech stack. Changing the pins on GitHub is the only way to change that panel.
- **L10** — Not verified: emoji glyphs render as tofu in this machine's `rsvg-convert` output (pre-existing font gap, present before any change); GitHub's renderer is the real target. `dimensions.height: 850` leaves ~27 px of slack, so one extra content line would be clipped by the viewport.
- **L11** — Independent verification (`gentle-ai-verify`) returned PASS on S1-S7, with the local delta set exactly as intended (three `src/` files plus the `package.json` name and `.gitignore`) and no committed secrets. Its findings became T9 and commit `eb3b860`; the probes pin the committed yml, README and SVG so the cron cannot break them silently.
- **L12** — Native review (`review-3bf95812d8e92d51`, tier high, lens `review-risk` only because the provider rejected the three-lens set as `lenses-invalid`): approved on the last admitted event and acknowledged, authority burned. The vendoring commit `5c37663` was deliberately outside that candidate so the review covered the authored diff (1229 lines).
- **L13** — Not fixed, left to the owner: the vendored tmux bar prints hardcoded `CPU 12%` / `RAM 17GB/96 GB` (upstream behaviour, identical in the reference render), and the SVG embeds the wall clock, so the daily cron will normally commit every day. Both are reference behaviour, not regressions.
